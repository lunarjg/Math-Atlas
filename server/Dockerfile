FROM node:24-bookworm-slim
WORKDIR /opt/math-atlas
COPY --chown=node:node site/ ./site/
COPY tools/vendor_katex.mjs ./tools/vendor_katex.mjs
# The server builds the question banks from site/ in memory when it starts.
COPY tools/bank-sources.cjs tools/build-banks.cjs ./tools/
RUN node tools/vendor_katex.mjs
COPY --chown=node:node server/index.mjs server/storage.mjs server/library.mjs server/levels.mjs ./server/
RUN mkdir -p /var/lib/math-atlas && chown node:node /var/lib/math-atlas
ENV NODE_ENV=production HOST=0.0.0.0 PORT=3000 ATLAS_DB=/var/lib/math-atlas/accounts.sqlite
USER node
EXPOSE 3000
CMD ["node", "server/index.mjs"]
