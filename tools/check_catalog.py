"""Rebuild the tracked catalog and compare text outputs and logical SQLite contents."""
import shutil
import sqlite3
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DB = "math-books.sqlite"
TEXT = ("books.csv", "chapter-xp.csv", "catalog.json", "index.html", "site/catalog.js")
TABLES = ("eras", "categories", "books", "book_categories", "chapters", "roads", "search")


def snapshot(path):
    with sqlite3.connect(path.as_uri() + "?mode=ro", uri=True) as con:
        if con.execute("PRAGMA integrity_check").fetchall() != [("ok",)]:
            raise RuntimeError(f"Corrupt database: {path}")
        if con.execute("PRAGMA foreign_key_check").fetchall():
            raise RuntimeError(f"Invalid foreign keys: {path}")
        result = {}
        for table in TABLES:
            schema = con.execute(
                "SELECT sql FROM sqlite_master WHERE name=?", (table,)
            ).fetchone()
            if schema is None:
                raise RuntimeError(f"Missing table: {table}")
            # Sort by all columns to compare row multisets without relying on physical layout.
            cursor = con.execute(f'SELECT * FROM "{table}"')
            columns = tuple(item[0] for item in cursor.description)
            order = ",".join(str(i + 1) for i in range(len(columns)))
            rows = con.execute(f'SELECT * FROM "{table}" ORDER BY {order}').fetchall()
            result[table] = (schema[0], columns, rows)
        return result


def main():
    with tempfile.TemporaryDirectory(prefix="atlas-catalog-") as tmp:
        backup = Path(tmp)
        for name in (*TEXT, DB):
            dest = backup / name
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(ROOT / name, dest)
        try:
            subprocess.run([sys.executable, "build.py"], cwd=ROOT, check=True)
            differences = [name for name in TEXT if (ROOT / name).read_bytes() != (backup / name).read_bytes()]
            before, after = snapshot(backup / DB), snapshot(ROOT / DB)
            differences.extend(f"{DB}:{name}" for name in TABLES if before[name] != after[name])
            if differences:
                raise SystemExit("Stale generated files: " + ", ".join(differences) + ". Run python3 build.py and commit the outputs.")
            print("PASS generated catalog text and SQLite schema/rows")
        finally:
            # A local validation run must not leave modified generated artifacts.
            for name in (*TEXT, DB):
                shutil.copyfile(backup / name, ROOT / name)


if __name__ == "__main__":
    main()
