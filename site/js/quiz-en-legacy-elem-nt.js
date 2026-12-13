// English presentation for earlier elem-nt questions, consolidated from translation PRs.
'use strict';
MA.quizEnglish.register({
  "ant.padic.abs": {
    "source": [
      "5-adic absolute value ∣25∣₅는?",
      "정의는 p^(−v_p(x))이다."
    ],
    "en": [
      "What is the 5-adic absolute value \\(\\lvert25\\rvert_5\\)?",
      "The definition is \\(p^{-v_p(x)}\\)."
    ]
  },
  "ant.padic.complete": {
    "source": [
      "ℚₚ는 어떤 norm에 대한 ℚ의 completion인가?",
      "p-adic metric의 완비화이다.",
      "p-adic absolute value",
      "일반 절댓값",
      "trivial norm"
    ],
    "en": [
      "With respect to which norm is \\(\\mathbb Q_p\\) the completion of \\(\\mathbb Q\\)?",
      "It is the completion with respect to the \\(p\\)-adic metric.",
      "The \\(p\\)-adic absolute value",
      "The usual absolute value",
      "The trivial norm"
    ]
  },
  "ant.padic.converge": {
    "source": [
      "ℚ₃에서 수열 3ⁿ의 극한은?",
      "norm 3⁻ⁿ이 0으로 간다."
    ],
    "en": [
      "What is the limit of the sequence \\(3^n\\) in \\(\\mathbb Q_3\\)?",
      "Its norm \\(3^{-n}\\) tends to zero."
    ]
  },
  "ant.padic.distance": {
    "source": [
      "v_p(x)≠v_p(y)인 비영 x,y에 대해 v_p(x+y)는?",
      "서로 다른 valuation이면 낮은 차수 항이 상쇄되지 않는다.",
      "min(v_p(x),v_p(y))",
      "max(v_p(x),v_p(y)) 항상",
      "두 값의 합"
    ],
    "en": [
      "For nonzero \\(x,y\\) with \\(v_p(x)\\ne v_p(y)\\), what is \\(v_p(x+y)\\)?",
      "When the valuations differ, the term of lower valuation cannot cancel.",
      "\\(\\min(v_p(x),v_p(y))\\)",
      "Always \\(\\max(v_p(x),v_p(y))\\)",
      "The sum of the two valuations"
    ]
  },
  "ant.padic.residue": {
    "source": [
      "ℤ₇/7ℤ₇의 원소 수는?",
      "residue field는 F₇이다."
    ],
    "en": [
      "How many elements does \\(\\mathbb Z_7/7\\mathbb Z_7\\) have?",
      "The residue field is \\(\\mathbb F_7\\)."
    ]
  },
  "ant.padic.series": {
    "source": [
      "ℚ₅에서 Σ_(n≥0)5ⁿ의 합은?",
      "5ⁿ→0이므로 기하급수 합 1/(1−5)이다."
    ],
    "en": [
      "What is the sum of \\(\\sum_{n\\ge0}5^n\\) in \\(\\mathbb Q_5\\)?",
      "Since \\(5^n\\to0\\), the geometric series has sum \\(1/(1-5)\\)."
    ]
  },
  "ant.padic.ultra": {
    "source": [
      "p-adic norm의 ultrametric inequality는?",
      "v_p(x+y)≥min(v_p(x),v_p(y))이다.",
      "∣x+y∣ₚ≤max(∣x∣ₚ,∣y∣ₚ)",
      "∣x+y∣ₚ≥∣x∣ₚ+∣y∣ₚ 항상",
      "∣x+y∣ₚ=0 항상"
    ],
    "en": [
      "What is the ultrametric inequality for the \\(p\\)-adic absolute value?",
      "\\(v_p(x+y)\\ge\\min(v_p(x),v_p(y))\\).",
      "\\(\\lvert x+y\\rvert_p\\le\\max(\\lvert x\\rvert_p,\\lvert y\\rvert_p)\\)",
      "Always \\(\\lvert x+y\\rvert_p\\ge\\lvert x\\rvert_p+\\lvert y\\rvert_p\\)",
      "Always \\(\\lvert x+y\\rvert_p=0\\)"
    ]
  },
  "ant.padic.unit": {
    "source": [
      "ℤₚ에서 unit인 원소의 valuation은?",
      "maximal ideal pℤₚ 밖의 원소이다."
    ],
    "en": [
      "What is the valuation of a unit in \\(\\mathbb Z_p\\)?",
      "It lies outside the maximal ideal \\(p\\mathbb Z_p\\)."
    ]
  },
  "ant.padic.val": {
    "source": [
      "v₃(81/10)의 값은?",
      "81=3⁴이고 10은 3과 서로소이다."
    ],
    "en": [
      "What is \\(v_3(81/10)\\)?",
      "\\(81=3^4\\), and 10 is relatively prime to 3."
    ]
  },
  "ant.padic.valneg": {
    "source": [
      "v₂(3/32)의 값은?",
      "분모가 2⁵이다."
    ],
    "en": [
      "What is \\(v_2(3/32)\\)?",
      "The denominator is \\(2^5\\)."
    ]
  },
  "nt.congruence.cancel": {
    "source": [
      "6x≡6y (mod 15)이면 반드시?",
      "5∣2(x−y)이므로 5∣x−y이다.",
      "x≡y (mod 5)",
      "x≡y (mod 15)",
      "x≡y (mod 2)"
    ],
    "en": [
      "If \\(6x\\equiv6y\\pmod{15}\\), what must hold?",
      "Since \\(5\\mid2(x-y)\\), we have \\(5\\mid x-y\\).",
      "\\(x\\equiv y\\pmod5\\).",
      "\\(x\\equiv y\\pmod{15}\\).",
      "\\(x\\equiv y\\pmod2\\)."
    ]
  },
  "nt.congruence.crt": {
    "source": [
      "x≡2 (mod 3), x≡3 (mod 5)를 만족하는 최소 비음 정수는?",
      "8은 두 합동을 만족하며 mod 15에서 유일하다."
    ],
    "en": [
      "Find the least nonnegative integer satisfying \\(x\\equiv2\\pmod3\\) and \\(x\\equiv3\\pmod5\\).",
      "\\(8\\) satisfies both congruences, and the solution is unique modulo \\(15\\)."
    ]
  },
  "nt.congruence.crt3": {
    "source": [
      "x≡1 mod 2,x≡2 mod 3,x≡3 mod 5인 최소 비음 정수는?",
      "x≡8 mod 15이고 홀수인 최소 대표는 23이다."
    ],
    "en": [
      "Find the least nonnegative integer satisfying \\(x\\equiv1\\pmod2,\\ x\\equiv2\\pmod3,\\ x\\equiv3\\pmod5\\).",
      "We have \\(x\\equiv8\\pmod{15}\\), and the least nonnegative odd representative is \\(23\\)."
    ]
  },
  "nt.congruence.exist": {
    "source": [
      "ax≡b (mod n), n>0의 정수해 존재 조건은?",
      "ax+ny=b인 정수해의 존재 조건이다.",
      "gcd(a,n)∣b",
      "n∣a 항상",
      "gcd(a,b)=1 항상"
    ],
    "en": [
      "For \\(n>0\\), when does \\(ax\\equiv b\\pmod n\\) have an integer solution?",
      "This is the solvability condition for \\(ax+ny=b\\) in integers.",
      "\\(\\gcd(a,n)\\mid b\\).",
      "\\(n\\mid a\\) always.",
      "\\(\\gcd(a,b)=1\\) always."
    ]
  },
  "nt.congruence.inverse": {
    "source": [
      "mod 17에서 5의 곱셈 역원의 최소 비음 대표는?",
      "5·7=35≡1 mod 17이다."
    ],
    "en": [
      "What is the least nonnegative representative of the multiplicative inverse of \\(5\\) modulo \\(17\\)?",
      "\\(5\\cdot7=35\\equiv1\\pmod{17}\\)."
    ]
  },
  "nt.congruence.inverse2": {
    "source": [
      "mod 26에서 7의 곱셈 역원의 최소 비음 대표는?",
      "7·15≡1이다."
    ],
    "en": [
      "What is the least nonnegative representative of the multiplicative inverse of \\(7\\) modulo \\(26\\)?",
      "\\(7\\cdot15\\equiv1\\pmod{26}\\)."
    ]
  },
  "nt.congruence.linear": {
    "source": [
      "0≤x<12인 정수 중 8x≡4 (mod 12)의 해 집합은?",
      "2x≡1 mod 3이므로 x≡2 mod 3이다."
    ],
    "en": [
      "Find the set of integers \\(0\\le x<12\\) satisfying \\(8x\\equiv4\\pmod{12}\\).",
      "The congruence reduces to \\(2x\\equiv1\\pmod3\\), so \\(x\\equiv2\\pmod3\\)."
    ]
  },
  "nt.congruence.noncoprime": {
    "source": [
      "x≡1 (mod 6), x≡3 (mod 4)의 최소 비음 해는?",
      "mod 2에서 일치하고 7이 해이며 mod 12에서 유일하다."
    ],
    "en": [
      "Find the least nonnegative solution of \\(x\\equiv1\\pmod6\\) and \\(x\\equiv3\\pmod4\\).",
      "The conditions agree modulo \\(2\\), and \\(7\\) is a solution unique modulo \\(12\\)."
    ]
  },
  "nt.congruence.none": {
    "source": [
      "6x≡5 mod 9의 서로 다른 mod 9 해 개수는?",
      "gcd(6,9)=3이 5를 나누지 않는다."
    ],
    "en": [
      "How many distinct solutions modulo \\(9\\) does \\(6x\\equiv5\\pmod9\\) have?",
      "\\(\\gcd(6,9)=3\\) does not divide \\(5\\)."
    ]
  },
  "nt.congruence.order": {
    "source": [
      "2의 mod 9 곱셈 위수는?",
      "2³≡−1,2⁶≡1이다."
    ],
    "en": [
      "What is the multiplicative order of \\(2\\) modulo \\(9\\)?",
      "\\(2^3\\equiv-1\\) and \\(2^6\\equiv1\\pmod9\\)."
    ]
  },
  "nt.congruence.square": {
    "source": [
      "0≤x<8에서 x²≡1 (mod 8)의 해 집합은?",
      "홀수의 제곱은 mod 8에서 1이고 짝수의 제곱은 0 또는 4이다."
    ],
    "en": [
      "Find the set of solutions of \\(x^2\\equiv1\\pmod8\\) with \\(0\\le x<8\\).",
      "Odd squares are congruent to \\(1\\) modulo \\(8\\), while even squares are congruent to \\(0\\) or \\(4\\)."
    ]
  },
  "nt.congruence.square3": {
    "source": [
      "0≤x<15에서 x²≡1 mod 15인 정수들의 집합은?",
      "mod 3,5의 ±1을 CRT로 결합한다."
    ],
    "en": [
      "Find the set of integers \\(0\\le x<15\\) satisfying \\(x^2\\equiv1\\pmod{15}\\).",
      "Combine the choices \\(\\pm1\\) modulo \\(3\\) and \\(5\\) using the Chinese remainder theorem."
    ]
  },
  "nt.congruence.units": {
    "source": [
      "ℤ/nℤ (n≥2)에서 [a]가 가역일 필요충분조건은?",
      "Bézout 항등식이 역원을 제공한다.",
      "gcd(a,n)=1",
      "a가 소수이다",
      "a가 n의 약수이다"
    ],
    "en": [
      "When is \\([a]\\) a unit in \\(\\mathbb Z/n\\mathbb Z\\), where \\(n\\ge2\\)?",
      "Bézout's identity supplies an inverse.",
      "\\(\\gcd(a,n)=1\\).",
      "\\(a\\) is prime.",
      "\\(a\\) is a divisor of \\(n\\)."
    ]
  },
  "nt.divisibility.bezout": {
    "source": [
      "정수 a,b가 동시에 0이 아닐 때 gcd(a,b)=d이면?",
      "Bézout 항등식이다.",
      "d=ax+by인 정수 x,y가 존재한다",
      "d=ab이다",
      "d=a+b이다"
    ],
    "en": [
      "Let \\(a,b\\) be integers, not both zero, and let \\(d=\\gcd(a,b)\\). Which statement holds?",
      "This is Bézout's identity.",
      "There exist integers \\(x,y\\) such that \\(d=ax+by\\).",
      "\\(d=ab\\).",
      "\\(d=a+b\\)."
    ]
  },
  "nt.divisibility.euclid": {
    "source": [
      "gcd(252,198)을 입력하라.",
      "252=198+54, 198=3·54+36, 54=36+18이다."
    ],
    "en": [
      "Enter \\(\\gcd(252,198)\\).",
      "The Euclidean algorithm gives \\(252=198+54,\\ 198=3\\cdot54+36,\\ 54=36+18\\)."
    ]
  },
  "nt.divisibility.lcm": {
    "source": [
      "양의 정수 a,b의 gcd가 6이고 lcm이 180이면 ab는?",
      "gcd(a,b)lcm(a,b)=ab이다."
    ],
    "en": [
      "Positive integers \\(a,b\\) have gcd \\(6\\) and lcm \\(180\\). What is \\(ab\\)?",
      "\\(\\gcd(a,b)\\operatorname{lcm}(a,b)=ab\\)."
    ]
  },
  "nt.divisibility.lemma": {
    "source": [
      "소수 p가 정수 ab를 나누면?",
      "Euclid 보조정리이다.",
      "p∣a 또는 p∣b",
      "p∣a와 p∣b 모두",
      "p∣a+b 항상"
    ],
    "en": [
      "If a prime \\(p\\) divides the product of integers \\(ab\\), what follows?",
      "This is Euclid's lemma.",
      "\\(p\\mid a\\) or \\(p\\mid b\\).",
      "\\(p\\mid a\\) and \\(p\\mid b\\).",
      "\\(p\\mid a+b\\) always."
    ]
  },
  "nt.divisibility.linear": {
    "source": [
      "14x+21y=10에 정수해가 존재하는가?",
      "gcd(14,21)=7이 10을 나누지 않는다.",
      "존재하지 않는다",
      "유일하게 존재한다",
      "무한히 많다"
    ],
    "en": [
      "Does \\(14x+21y=10\\) have an integer solution?",
      "\\(\\gcd(14,21)=7\\) does not divide \\(10\\).",
      "No solution exists.",
      "There is a unique solution.",
      "There are infinitely many solutions."
    ]
  },
  "nt.divisibility.prime": {
    "source": [
      "소수 p>3에 대해 가능한 mod 6 나머지의 집합은?",
      "2와 3의 배수인 나머지 0,2,3,4를 제외한다."
    ],
    "en": [
      "What is the set of possible residues modulo \\(6\\) of a prime \\(p>3\\)?",
      "Exclude the residues \\(0,2,3,4\\), which are divisible by \\(2\\) or \\(3\\)."
    ]
  },
  "nt.divisibility.unique": {
    "source": [
      "정수 n>1의 소인수분해에 관한 산술의 기본정리는?",
      "존재성과 유일성을 보장한다.",
      "인수의 순서를 제외하면 유일하다",
      "모든 소인수는 서로 달라야 한다",
      "모든 지수는 1이다"
    ],
    "en": [
      "What does the fundamental theorem of arithmetic say about the prime factorization of an integer \\(n>1\\)?",
      "The theorem guarantees existence and uniqueness.",
      "It is unique up to the order of the factors.",
      "All prime factors must be distinct.",
      "All exponents are \\(1\\)."
    ]
  },
  "nt.divisibility.valuation": {
    "source": [
      "100!의 소인수 5의 지수를 입력하라.",
      "Legendre 공식으로 ⌊100/5⌋+⌊100/25⌋=24이다."
    ],
    "en": [
      "Enter the exponent of the prime \\(5\\) in the prime factorization of \\(100!\\).",
      "Legendre's formula gives \\(\\lfloor100/5\\rfloor+\\lfloor100/25\\rfloor=24\\)."
    ]
  },
  "nt.fermat.all": {
    "source": [
      "소수 p와 임의의 정수 a에 대해 항상 성립하는 합동식은?",
      "p∣a인 경우도 포함하는 Fermat 소정리이다.",
      "a^p≡a (mod p)",
      "a^(p−1)≡1 (mod p) 항상",
      "a^p≡0 (mod p) 항상"
    ],
    "en": [
      "Which congruence holds for every prime \\(p\\) and every integer \\(a\\)?",
      "This form of Fermat's little theorem also covers the case \\(p\\mid a\\).",
      "\\(a^p\\equiv a\\pmod p\\).",
      "\\(a^{p-1}\\equiv1\\pmod p\\) always.",
      "\\(a^p\\equiv0\\pmod p\\) always."
    ]
  },
  "nt.fermat.converse": {
    "source": [
      "2^(n−1)≡1 (mod n), n>2이면 n은 반드시 소수인가?",
      "341=11·31이고 2¹⁰−1=3·341이다.",
      "아니다: n=341이 반례이다",
      "그렇다",
      "짝수일 때만 그렇다"
    ],
    "en": [
      "If \\(n>2\\) and \\(2^{n-1}\\equiv1\\pmod n\\), must \\(n\\) be prime?",
      "\\(341=11\\cdot31\\) and \\(2^{10}-1=3\\cdot341\\).",
      "No: \\(n=341\\) is a counterexample.",
      "Yes.",
      "Only if \\(n\\) is even."
    ]
  },
  "nt.fermat.inverse": {
    "source": [
      "p∤a인 a의 mod p 역원으로 사용할 수 있는 것은?",
      "a·a^(p−2)≡1이다.",
      "a^(p−2)",
      "a^p 항상",
      "a^(p−1) 항상"
    ],
    "en": [
      "Which expression gives the inverse of \\(a\\) modulo a prime \\(p\\) when \\(p\\nmid a\\)?",
      "\\(a\\cdot a^{p-2}\\equiv1\\pmod p\\).",
      "\\(a^{p-2}\\).",
      "\\(a^p\\) always.",
      "\\(a^{p-1}\\) always."
    ]
  },
  "nt.fermat.order": {
    "source": [
      "mod 13에서 가역원 a의 곱셈 위수로 불가능한 것은?",
      "위수는 12의 약수이다.",
      "5",
      "4",
      "6"
    ],
    "en": [
      "Which cannot be the multiplicative order of a unit \\(a\\) modulo \\(13\\)?",
      "The order must divide \\(12\\).",
      "\\(5\\)",
      "\\(4\\)",
      "\\(6\\)"
    ]
  },
  "nt.fermat.power": {
    "source": [
      "2¹⁰⁰의 mod 7 최소 비음 나머지는?",
      "2³≡1이며 100≡1 mod 3이다."
    ],
    "en": [
      "What is the least nonnegative residue of \\(2^{100}\\) modulo \\(7\\)?",
      "\\(2^3\\equiv1\\pmod7\\) and \\(100\\equiv1\\pmod3\\)."
    ]
  },
  "nt.fermat.self": {
    "source": [
      "소수 p>2일 때 Fₚ의 단위원 중 자기 자신의 역원인 것은?",
      "x²=1은 (x−1)(x+1)=0과 동치이다.",
      "1과 −1",
      "1만",
      "모든 단위원"
    ],
    "en": [
      "For a prime \\(p>2\\), which units in \\(\\mathbb F_p\\) are their own inverses?",
      "\\(x^2=1\\) is equivalent to \\((x-1)(x+1)=0\\).",
      "\\(1\\) and \\(-1\\).",
      "Only \\(1\\).",
      "All units."
    ]
  },
  "nt.fermat.theorem": {
    "source": [
      "소수 p와 p∤a인 정수 a에 대해 Fermat 소정리는?",
      "Fₚ의 곱셈군 위수 p−1에 Lagrange 정리를 적용한다.",
      "a^(p−1)≡1 (mod p)",
      "a^p≡1 (mod p) 항상",
      "a^(p−1)≡0 (mod p)"
    ],
    "en": [
      "What does Fermat's little theorem say for a prime \\(p\\) and an integer \\(a\\) with \\(p\\nmid a\\)?",
      "Apply Lagrange's theorem to the multiplicative group of \\(\\mathbb F_p\\), which has order \\(p-1\\).",
      "\\(a^{p-1}\\equiv1\\pmod p\\).",
      "\\(a^p\\equiv1\\pmod p\\) always.",
      "\\(a^{p-1}\\equiv0\\pmod p\\)."
    ]
  },
  "nt.fermat.wilson": {
    "source": [
      "10!의 mod 11 최소 비음 나머지는?",
      "Wilson 정리에 의해 10!≡−1 mod 11이다."
    ],
    "en": [
      "What is the least nonnegative residue of \\(10!\\) modulo \\(11\\)?",
      "Wilson's theorem gives \\(10!\\equiv-1\\pmod{11}\\)."
    ]
  },
  "nt.functions.dirichlet": {
    "source": [
      "Dirichlet convolution (μ*1)(n)의 값은 n>1에서?",
      "Möbius inversion identity이다."
    ],
    "en": [
      "What is the Dirichlet convolution \\((\\mu*1)(n)\\) for \\(n>1\\)?",
      "This is the Möbius inversion identity."
    ]
  },
  "nt.functions.divisor-sum": {
    "source": [
      "소수 p=3에서 σ(3⁴)의 값은?",
      "1+3+9+27+81=121이다."
    ],
    "en": [
      "What is \\(\\sigma(3^4)\\), where \\(3\\) is prime?",
      "\\(1+3+9+27+81=121\\)."
    ]
  },
  "nt.functions.divisors": {
    "source": [
      "360의 양의 약수 개수는?",
      "360=2³·3²·5이므로 (3+1)(2+1)(1+1)=24이다."
    ],
    "en": [
      "How many positive divisors does \\(360\\) have?",
      "Since \\(360=2^3\\cdot3^2\\cdot5\\), the number is \\((3+1)(2+1)(1+1)=24\\)."
    ]
  },
  "nt.functions.euler": {
    "source": [
      "n≥2, gcd(a,n)=1일 때 Euler 정리는?",
      "단위원군의 위수는 φ(n)이다.",
      "a^φ(n)≡1 (mod n)",
      "a^n≡1 (mod n) 항상",
      "a^φ(n)≡0 (mod n)"
    ],
    "en": [
      "What does Euler's theorem say when \\(n\\ge2\\) and \\(\\gcd(a,n)=1\\)?",
      "The group of units has order \\(\\varphi(n)\\).",
      "\\(a^{\\varphi(n)}\\equiv1\\pmod n\\).",
      "\\(a^n\\equiv1\\pmod n\\) always.",
      "\\(a^{\\varphi(n)}\\equiv0\\pmod n\\)."
    ]
  },
  "nt.functions.mobius": {
    "source": [
      "Möbius 함수 μ(30)의 값은?",
      "30은 서로 다른 세 소수의 곱이다."
    ],
    "en": [
      "What is the value of the Möbius function \\(\\mu(30)\\)?",
      "\\(30\\) is a product of three distinct primes."
    ]
  },
  "nt.functions.mobius-inv": {
    "source": [
      "F(n)=Σ_(d∣n)f(d)일 때 Möbius inversion 식은?",
      "μ*1=ε이다.",
      "f(n)=Σ_(d∣n)μ(d)F(n/d)",
      "f(n)=Σ_(d∣n)F(d) 항상",
      "f(n)=μ(n)F(n) 항상"
    ],
    "en": [
      "If \\(F(n)=\\sum_{d\\mid n}f(d)\\), what is the Möbius inversion formula?",
      "\\(\\mu*1=\\varepsilon\\).",
      "\\(f(n)=\\sum_{d\\mid n}\\mu(d)F(n/d)\\).",
      "\\(f(n)=\\sum_{d\\mid n}F(d)\\) always.",
      "\\(f(n)=\\mu(n)F(n)\\) always."
    ]
  },
  "nt.functions.mobius-zero": {
    "source": [
      "Möbius 함수 μ(12)의 값은?",
      "12는 2²의 배수이다."
    ],
    "en": [
      "What is the value of the Möbius function \\(\\mu(12)\\)?",
      "\\(12\\) is divisible by \\(2^2\\)."
    ]
  },
  "nt.functions.multiplicative": {
    "source": [
      "산술함수 f가 multiplicative라는 조건은?",
      "서로소인 인수에 대해 곱셈성을 요구한다.",
      "f(1)=1이고 gcd(m,n)=1이면 f(mn)=f(m)f(n)",
      "모든 m,n에서 f(m+n)=f(m)+f(n)",
      "모든 n에서 f(n)=1"
    ],
    "en": [
      "What does it mean for an arithmetic function \\(f\\) to be multiplicative?",
      "Multiplicativity is required for relatively prime arguments.",
      "\\(f(1)=1\\), and \\(f(mn)=f(m)f(n)\\) whenever \\(\\gcd(m,n)=1\\).",
      "\\(f(m+n)=f(m)+f(n)\\) for all \\(m,n\\).",
      "\\(f(n)=1\\) for all \\(n\\)."
    ]
  },
  "nt.functions.phi": {
    "source": [
      "Euler totient φ(72)는?",
      "72=2³·3²이고 72(1−1/2)(1−1/3)=24이다."
    ],
    "en": [
      "What is Euler's totient \\(\\varphi(72)\\)?",
      "Since \\(72=2^3\\cdot3^2\\), we obtain \\(72(1-1/2)(1-1/3)=24\\)."
    ]
  },
  "nt.functions.phi-primepower": {
    "source": [
      "φ(125)의 값은?",
      "125−25=100이다."
    ],
    "en": [
      "What is \\(\\varphi(125)\\)?",
      "\\(125-25=100\\)."
    ]
  },
  "nt.functions.sigma": {
    "source": [
      "28의 양의 약수의 합은?",
      "(1+2+4)(1+7)=56이다."
    ],
    "en": [
      "What is the sum of the positive divisors of \\(28\\)?",
      "\\((1+2+4)(1+7)=56\\)."
    ]
  },
  "nt.functions.sumphi": {
    "source": [
      "Σ_(d∣18) φ(d)의 값은?",
      "C₁₈의 원소들을 위수별로 분류하면 된다."
    ],
    "en": [
      "What is the value of \\(\\sum_{d\\mid18}\\varphi(d)\\)?",
      "Partition the elements of \\(C_{18}\\) according to their orders."
    ]
  },
  "nt.functions.tau": {
    "source": [
      "양의 완전제곱수의 양의 약수 개수는 항상?",
      "√n만 짝이 없다.",
      "홀수",
      "짝수",
      "소수"
    ],
    "en": [
      "The number of positive divisors of a positive perfect square is always what?",
      "Only \\(\\sqrt n\\) is unpaired.",
      "Odd.",
      "Even.",
      "Prime."
    ]
  },
  "nt.quadratic.count": {
    "source": [
      "Fₚ× (p는 홀수 소수)에서 제곱 원소 개수는?",
      "제곱 준동형의 핵이 {±1}이다.",
      "(p−1)/2",
      "p−1",
      "p/2"
    ],
    "en": [
      "How many squares are there in \\(\\mathbb F_p^\\times\\) for an odd prime \\(p\\)?",
      "The kernel of the squaring homomorphism is \\(\\{\\pm1\\}\\).",
      "\\((p-1)/2\\)",
      "\\(p-1\\)",
      "\\(p/2\\)"
    ]
  },
  "nt.quadratic.criterion": {
    "source": [
      "홀수 소수 p와 p∤a에 대한 Euler criterion은?",
      "Fₚ×의 순환군 구조로 증명한다.",
      "a^((p−1)/2)≡(a/p) (mod p)",
      "a^p≡(a/p) (mod p)",
      "a^(p−1)≡(a/p) (mod p)"
    ],
    "en": [
      "What is Euler's criterion for an odd prime \\(p\\) and \\(p\\nmid a\\)?",
      "It follows from the cyclic structure of \\(\\mathbb F_p^\\times\\).",
      "\\(a^{(p-1)/2}\\equiv\\left(\\frac ap\\right)\\pmod p\\).",
      "\\(a^p\\equiv\\left(\\frac ap\\right)\\pmod p\\).",
      "\\(a^{p-1}\\equiv\\left(\\frac ap\\right)\\pmod p\\)."
    ]
  },
  "nt.quadratic.legendre": {
    "source": [
      "Legendre symbol (−1/7)의 값은?",
      "(−1/p)=(−1)^((p−1)/2)이다."
    ],
    "en": [
      "What is the Legendre symbol \\(\\left(\\frac{-1}{7}\\right)\\)?",
      "\\(\\left(\\frac{-1}{p}\\right)=(-1)^{(p-1)/2}\\)."
    ]
  },
  "nt.quadratic.reciprocity": {
    "source": [
      "서로 다른 홀수 소수 p,q가 모두 3 mod 4이면 (p/q)(q/p)는?",
      "이차상호법칙의 부호 지수가 홀수이다."
    ],
    "en": [
      "If distinct odd primes \\(p,q\\) are both congruent to \\(3\\) modulo \\(4\\), what is \\(\\left(\\frac pq\\right)\\left(\\frac qp\\right)\\)?",
      "The sign exponent in quadratic reciprocity is odd."
    ]
  },
  "nt.quadratic.residue": {
    "source": [
      "mod 7의 비영 이차잉여 집합은?",
      "1²,2²,3²의 나머지가 1,4,2이다."
    ],
    "en": [
      "What is the set of nonzero quadratic residues modulo \\(7\\)?",
      "The squares \\(1^2,2^2,3^2\\) have residues \\(1,4,2\\), respectively."
    ]
  },
  "nt.quadratic.roots": {
    "source": [
      "홀수 소수 p에서 비영 이차잉여 a에 대한 x²=a의 Fₚ 내 해 개수는?",
      "한 해 x와 −x가 서로 다르고 이차식은 최대 두 근을 가진다."
    ],
    "en": [
      "For an odd prime \\(p\\) and a nonzero quadratic residue \\(a\\), how many solutions does \\(x^2=a\\) have in \\(\\mathbb F_p\\)?",
      "A root \\(x\\) and its negative \\(-x\\) are distinct, and a quadratic has at most two roots."
    ]
  },
  "nt.quadratic.three": {
    "source": [
      "Legendre symbol (3/11)은?",
      "5²≡3 mod 11이다."
    ],
    "en": [
      "What is the Legendre symbol \\(\\left(\\frac3{11}\\right)\\)?",
      "\\(5^2\\equiv3\\pmod{11}\\)."
    ]
  },
  "nt.quadratic.two": {
    "source": [
      "Legendre symbol (2/17)의 값은?",
      "17≡1 mod 8이다."
    ],
    "en": [
      "What is the Legendre symbol \\(\\left(\\frac{2}{17}\\right)\\)?",
      "\\(17\\equiv1\\pmod8\\)."
    ]
  }
});
