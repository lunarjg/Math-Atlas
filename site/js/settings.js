// Apply saved preferences before the map or its stylesheet is loaded.
'use strict';
(() => {
  const atlas = window.MA = window.MA || {};
  const key = 'math-atlas-settings-v1';
  let saved;
  try { saved = JSON.parse(localStorage.getItem(key)); } catch {}
  const media = matchMedia('(prefers-color-scheme: dark)');
  const prefs = {
    language: saved?.language === 'en' ? 'en' : 'ko',
    mathTerms: saved?.mathTerms === 'en' ? 'en' : 'ko',
    questionLanguage: saved?.questionLanguage === 'en' ? 'en' : 'ko',
    theme: ['light', 'dark'].includes(saved?.theme) ? saved.theme : 'system',
  };
  function apply() {
    document.documentElement.lang = prefs.language;
    document.documentElement.dataset.mathTerms = prefs.mathTerms;
    document.documentElement.dataset.theme = prefs.theme === 'system'
      ? (media.matches ? 'dark' : 'light') : prefs.theme;
  }
  function set(name, value) {
    const choices = { language: ['ko', 'en'], mathTerms: ['ko', 'en'], questionLanguage: ['ko', 'en'], theme: ['system', 'light', 'dark'] };
    if (!choices[name]?.includes(value)) return;
    prefs[name] = value;
    apply();
    try { localStorage.setItem(key, JSON.stringify(prefs)); } catch {}
  }
  const t = (ko, en) => prefs.language === 'en' ? en : ko;
  // Conservative display-only glossary. Longer phrases win; original grading is unchanged.
  const glossary = {
    "대수적 위상수학": "algebraic topology",
    "점집합 위상수학": "point-set topology",
    "기하적 위상수학": "geometric topology",
    "미분 위상수학": "differential topology",
    "대수기하학": "algebraic geometry",
    "미분기하학": "differential geometry",
    "리만 기하학": "Riemannian geometry",
    "심플렉틱 기하학": "symplectic geometry",
    "가환대수학": "commutative algebra",
    "호몰로지 대수학": "homological algebra",
    "선형대수학": "linear algebra",
    "추상대수학": "abstract algebra",
    "복소해석학": "complex analysis",
    "실해석학": "real analysis",
    "함수해석학": "functional analysis",
    "측도론": "measure theory",
    "푸리에 해석": "Fourier analysis",
    "정규 부분군": "normal subgroup",
    "정규부분군": "normal subgroup",
    "순환 부분군": "cyclic subgroup",
    "순환부분군": "cyclic subgroup",
    "부분군": "subgroup",
    "순환군": "cyclic group",
    "가환군": "abelian group",
    "아벨군": "abelian group",
    "유한군": "finite group",
    "대칭군": "symmetric group",
    "교대군": "alternating group",
    "기본군": "fundamental group",
    "몫군": "quotient group",
    "자유군": "free group",
    "군 준동형": "group homomorphism",
    "군 동형": "group isomorphism",
    "동형사상": "isomorphism",
    "준동형사상": "homomorphism",
    "준동형": "homomorphism",
    "군 작용": "group action",
    "군작용": "group action",
    "켤레류": "conjugacy class",
    "정역": "integral domain",
    "유클리드 정역": "Euclidean domain",
    "주 아이디얼 정역": "principal ideal domain",
    "유일 인수분해 정역": "unique factorization domain",
    "소 아이디얼": "prime ideal",
    "극대 아이디얼": "maximal ideal",
    "주 아이디얼": "principal ideal",
    "아이디얼": "ideal",
    "다항식환": "polynomial ring",
    "몫환": "quotient ring",
    "가환환": "commutative ring",
    "체의 확대": "field extension",
    "갈루아 확대": "Galois extension",
    "갈루아 군": "Galois group",
    "분해체": "splitting field",
    "최소다항식": "minimal polynomial",
    "기약다항식": "irreducible polynomial",
    "벡터 공간": "vector space",
    "벡터공간": "vector space",
    "부분공간": "subspace",
    "선형 독립": "linear independence",
    "선형독립": "linear independence",
    "선형 종속": "linear dependence",
    "선형종속": "linear dependence",
    "선형 변환": "linear transformation",
    "선형변환": "linear transformation",
    "선형사상": "linear map",
    "고유값": "eigenvalue",
    "고윳값": "eigenvalue",
    "고유벡터": "eigenvector",
    "고유공간": "eigenspace",
    "특성다항식": "characteristic polynomial",
    "특성 다항식": "characteristic polynomial",
    "조르당 표준형": "Jordan canonical form",
    "내적공간": "inner product space",
    "정규직교기저": "orthonormal basis",
    "직교기저": "orthogonal basis",
    "행렬식": "determinant",
    "단위행렬": "identity matrix",
    "역행렬": "inverse matrix",
    "대각행렬": "diagonal matrix",
    "위상 공간": "topological space",
    "위상공간": "topological space",
    "거리공간": "metric space",
    "하우스도르프 공간": "Hausdorff space",
    "하우스도르프공간": "Hausdorff space",
    "연결 공간": "connected space",
    "연결공간": "connected space",
    "경로 연결": "path-connected",
    "콤팩트 공간": "compact space",
    "콤팩트공간": "compact space",
    "콤팩트성": "compactness",
    "컴팩트성": "compactness",
    "연결성": "connectedness",
    "열린집합": "open set",
    "열린 집합": "open set",
    "닫힌집합": "closed set",
    "닫힌 집합": "closed set",
    "공집합": "empty set",
    "부분집합": "subset",
    "교집합": "intersection",
    "합집합": "union",
    "멱집합": "power set",
    "몫공간": "quotient space",
    "곱공간": "product space",
    "부분공간 위상": "subspace topology",
    "위상동형": "homeomorphism",
    "호모토피 동치": "homotopy equivalence",
    "변형 수축": "deformation retract",
    "피복공간": "covering space",
    "호모토피": "homotopy",
    "호몰로지": "homology",
    "코호몰로지": "cohomology",
    "정확열": "exact sequence",
    "완전열": "exact sequence",
    "사슬복합체": "chain complex",
    "연속함수": "continuous function",
    "연속 함수": "continuous function",
    "균등연속": "uniform continuity",
    "균등 연속": "uniform continuity",
    "균등수렴": "uniform convergence",
    "균등 수렴": "uniform convergence",
    "점별수렴": "pointwise convergence",
    "코시 수열": "Cauchy sequence",
    "코시수열": "Cauchy sequence",
    "완비공간": "complete space",
    "바나흐 공간": "Banach space",
    "힐베르트 공간": "Hilbert space",
    "르베그 측도": "Lebesgue measure",
    "르베그 적분": "Lebesgue integral",
    "리만 적분": "Riemann integral",
    "측도가능": "measurable",
    "시그마 대수": "sigma-algebra",
    "정칙함수": "holomorphic function",
    "정칙 함수": "holomorphic function",
    "해석함수": "analytic function",
    "조화함수": "harmonic function",
    "조화 함수": "harmonic function",
    "멱급수": "power series",
    "테일러 급수": "Taylor series",
    "로랑 급수": "Laurent series",
    "고립 특이점": "isolated singularity",
    "유수 정리": "residue theorem",
    "코시 적분 공식": "Cauchy integral formula",
    "평균값 정리": "mean value theorem",
    "중간값 정리": "intermediate value theorem",
    "역함수 정리": "inverse function theorem",
    "암함수 정리": "implicit function theorem",
    "편미분방정식": "partial differential equation",
    "상미분방정식": "ordinary differential equation",
    "미분방정식": "differential equation",
    "라플라스 변환": "Laplace transform",
    "확률변수": "random variable",
    "확률 변수": "random variable",
    "조건부 확률": "conditional probability",
    "기댓값": "expectation",
    "확률분포": "probability distribution",
    "정규분포": "normal distribution",
    "중심극한정리": "central limit theorem",
    "큰 수의 법칙": "law of large numbers",
    "최대공약수": "greatest common divisor",
    "최소공배수": "least common multiple",
    "소인수분해": "prime factorization",
    "오일러 피 함수": "Euler totient function",
    "중국인의 나머지 정리": "Chinese remainder theorem",
    "페르마 소정리": "Fermat’s little theorem",
    "유한체": "finite field",
    "수체": "number field",
    "대수적 정수": "algebraic integer",
    "접공간": "tangent space",
    "접다발": "tangent bundle",
    "벡터다발": "vector bundle",
    "벡터 번들": "vector bundle",
    "특성류": "characteristic class",
    "리 군": "Lie group",
    "리 대수": "Lie algebra",
    "단사함수": "injective function",
    "전사함수": "surjective function",
    "전단사함수": "bijective function",
    "단사사상": "injection",
    "전사사상": "surjection",
    "전단사": "bijection",
    "필요충분조건": "necessary and sufficient condition",
    "수학적 귀납법": "mathematical induction",
    "반례": "counterexample"
  };
  const terms = new RegExp(Object.keys(glossary).sort((a,b) => b.length-a.length).join('|'), 'g');
  const englishMath = () => prefs.mathTerms === 'en';
  function math(text) {
    return englishMath() && typeof text === 'string' ? text.replace(terms, term => glossary[term]) : text;
  }
  function field(region) {
    return region ? (englishMath() ? region.en || region.ko : t(region.ko || region.en, region.en || region.ko)) : '';
  }
  function question(q) {
    if (!q) return q;
    if (prefs.questionLanguage === 'en') {
      if (q.language === 'en') return q;
      const tr = atlas.questionTranslations?.[q.id];
      if (tr && typeof tr.prompt === 'string' && typeof tr.why === 'string') {
        // Translate by the original value, not the shuffled position. Never change grading.
        const translated = value => Object.hasOwn(tr.options || {}, value) ? tr.options[value] : undefined;
        const choices = q.choices.map(translated);
        if (choices.every(x => typeof x === 'string' && x.length) &&
            new Set(choices).size === choices.length &&
            (q.written || typeof translated(q.answer) === 'string')) {
          return { ...q, language: 'en', prompt: tr.prompt, why: tr.why, choices,
            answer: q.written ? q.answer : translated(q.answer) };
        }
      }
    }
    if (!englishMath() || q.language === 'en') return q;
    const choices = q.choices.map(math);
    // Distinct original options must never become identical displayed options.
    if (new Set(choices).size !== choices.length) return q;
    return { ...q, prompt: math(q.prompt), choices, why: math(q.why), answer: q.written ? q.answer : math(q.answer) };
  }
  atlas.lang = { t, field, math, englishMath, question };
  atlas.settings = { prefs, set, apply, media };
  apply();
})();
