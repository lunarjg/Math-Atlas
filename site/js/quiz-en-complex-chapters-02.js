// English presentation for the Conway chapter battles.
'use strict';
MA.quizEnglish.register({
  "complex-conway-02.ch09.q01": {
    "source": [
      "\\(z=1\\)에서 값이 0인 로그의 싹을 원점 주위를 반시계 방향으로 한 바퀴 도는 닫힌 경로를 따라 해석적으로 연장한다. \\(z=1\\)에 돌아왔을 때 값은?",
      "변화량은 \\(\\int dz/z=2\\pi i\\)이다.",
      "0",
      "\\(2\\pi i\\)",
      "\\(-2\\pi i\\)",
      "\\(\\pi i\\)"
    ],
    "en": [
      "Continue the logarithm germ with value zero at \\(1\\) once counterclockwise around the origin. What is its final value?",
      "The increment is \\(\\int dz/z=2\\pi i\\).",
      "0",
      "\\(2\\pi i\\)",
      "\\(-2\\pi i\\)",
      "\\(\\pi i\\)"
    ]
  },
  "complex-conway-02.ch09.q02": {
    "source": [
      "\\(z^{1/3}\\)의 싹이 원점 주위의 양의 방향 순환을 반복할 때 처음으로 원래 싹에 돌아오는 양의 순환 횟수는?",
      "한 순환마다 \\(e^{2\\pi i/3}\\)을 곱하므로 3회가 필요하다."
    ],
    "en": [
      "What is the least positive number of counterclockwise circuits around zero that returns a germ of \\(z^{1/3}\\) to itself?",
      "Each circuit multiplies the germ by \\(e^{2\\pi i/3}\\), which has order 3."
    ]
  },
  "complex-conway-02.ch09.q03": {
    "source": [
      "\\(\\mathbb C\\setminus\\{0\\}\\)에서 전역 정칙 제곱근을 갖는 함수는?",
      "\\(z^2e^z=(ze^{z/2})^2\\)이다. 나머지는 원점에서 홀수 감김수를 갖거나 단순 영점을 갖는다.",
      "\\(z\\)",
      "\\(1/z\\)",
      "\\(z^2e^z\\)",
      "\\(z-1\\)"
    ],
    "en": [
      "Which function admits a global holomorphic square root on \\(\\mathbb C\\setminus\\{0\\}\\)?",
      "\\(z^2e^z=(ze^{z/2})^2\\). The others have odd winding around zero or a simple zero.",
      "\\(z\\)",
      "\\(1/z\\)",
      "\\(z^2e^z\\)",
      "\\(z-1\\)"
    ]
  },
  "complex-conway-02.ch09.q04": {
    "source": [
      "열린 단위원판의 위쪽 절반에서 정칙인 함수가 실수 지름의 내부까지 연속이고 그 위에서 실수값을 가지면, 열린 단위원판 전체로 정칙하게 연장된다.",
      "슈바르츠 반사 원리에 따라 아래쪽 절반에서 \\(F(z)=\\overline{f(\\overline z)}\\)로 정의하면 두 함수의 경곗값이 일치하고, 실수 지름을 가로질러 정칙하게 이어진다.",
      "참",
      "거짓"
    ],
    "en": [
      "A function holomorphic on the upper half of the open unit disk is continuous up to the interior of its real diameter and is real-valued there. Then it extends holomorphically to the whole open disk.",
      "By the Schwarz reflection principle, defining \\(F(z)=\\overline{f(\\overline z)}\\) on the lower half matches the real boundary values and gives a holomorphic extension across the diameter.",
      "True",
      "False"
    ]
  },
  "complex-conway-02.ch09.q05": {
    "source": [
      "\\(w^2=z\\)의 리만 곡면에서 \\(w=0\\) 근방의 국소 좌표로 적절한 것은?",
      "곡면은 \\(w\\mapsto(w^2,w)\\)로 매개화된다. \\(z=w^2\\), \\(w^3\\), \\(w^4\\)는 모두 원점 근방에서 단사가 아니다.",
      "\\(w\\)",
      "\\(z\\)",
      "\\(w^3\\)",
      "\\(w^4\\)"
    ],
    "en": [
      "Which is a valid local coordinate near \\(w=0\\) on the Riemann surface \\(w^2=z\\)?",
      "The surface is parametrized by \\(w\\mapsto(w^2,w)\\). None of \\(z=w^2\\), \\(w^3\\), or \\(w^4\\) is injective on a neighborhood of zero.",
      "\\(w\\)",
      "\\(z\\)",
      "\\(w^3\\)",
      "\\(w^4\\)"
    ]
  },
  "complex-conway-02.ch09.q06": {
    "source": [
      "\\(\\mathbb C\\setminus\\{0,1\\}\\)에서 \\(\\sqrt z+\\sqrt{z-1}\\)의 한 싹을 해석적으로 연장한다. 서로 다른 네 싹 중 원점과 1을 각각 한 번 감는 합성 경로의 반복으로 도달 가능한 싹은 처음 싹을 포함해 몇 개인가?",
      "두 제곱근의 부호가 동시에 바뀐다. 이 변환은 항등이 아니며 제곱하면 항등이다."
    ],
    "en": [
      "Continue a germ of \\(\\sqrt z+\\sqrt{z-1}\\) on \\(\\mathbb C\\setminus\\{0,1\\}\\). Of its four distinct germs, how many are reachable, including the initial germ, by repeating a loop winding once around each puncture?",
      "Both square roots change sign. This transformation is nontrivial and its square is the identity."
    ]
  },
  "complex-conway-02.ch09.q07": {
    "source": [
      "\\(D=\\{1<|z|<2\\}\\)에서 영점 없는 정칙 함수 \\(f\\)가 \\(\\int_{|z|=3/2}f^\\prime/f\\,dz=6\\pi i\\)를 만족한다 (적분 방향은 반시계 방향). 전역 정칙 \\(n\\)제곱근이 존재하는 양의 정수 \\(n\\)의 집합은?",
      "\\(f\\)가 생성 루프를 따라 그리는 곡선의 원점에 대한 감김수는 \\(\\frac{1}{2\\pi i}\\int f^\\prime/f\\,dz=3\\)이다. 정칙 \\(n\\)제곱근의 모노드로미가 자명할 필요충분조건은 \\(n\\mid 3\\)이다.",
      "1만",
      "1, 2",
      "모든 양의 정수",
      "1, 3"
    ],
    "en": [
      "Let \\(f\\) be zero-free and holomorphic on \\(D=\\{1<|z|<2\\}\\), with \\(\\int_{|z|=3/2}f^\\prime/f\\,dz=6\\pi i\\) counterclockwise. For which positive integers \\(n\\) does a global holomorphic \\(n\\)th root exist?",
      "The image under \\(f\\) of a generating loop has winding number \\(\\frac{1}{2\\pi i}\\int f^\\prime/f\\,dz=3\\) about zero. A local holomorphic \\(n\\)th root has trivial monodromy exactly when \\(n\\mid 3\\), so precisely \\(n=1,3\\) work.",
      "1 only",
      "1, 2",
      "All positive integers",
      "1, 3"
    ]
  },
  "complex-conway-02.ch09.q08": {
    "source": [
      "\\(w^2=z(z-1)(z-2)\\)의 매끄러운 콤팩트 리만 곡면의 종수는?",
      "2겹 피복은 세 유한 단순 영점과 무한대에서 분기한다. Riemann–Hurwitz에 의해 \\(2g-2=-4+4=0\\)이다."
    ],
    "en": [
      "What is the genus of the smooth compact Riemann surface of \\(w^2=z(z-1)(z-2)\\)?",
      "The double cover branches at the three simple finite zeros and at infinity. Riemann–Hurwitz gives \\(2g-2=-4+4=0\\)."
    ]
  },
  "complex-conway-02.ch09.q09": {
    "source": [
      "\\(\\log z\\)의 싹을 \\(z=1\\)에서 시작해 \\(\\mathbb C\\setminus\\{0\\}\\)의 모든 경로를 따라 해석적으로 연장한다. 얻어지는 리만 곡면과 사영의 올바른 모형은?",
      "모든 로그 값은 \\(w\\)로 매개화되고 사영은 \\(e^w\\)이다. 지수함수는 전사 국소 쌍정칙 피복이며 평면은 단순연결이다.",
      "\\(\\mathbb C^*,w\\mapsto w^2\\)",
      "\\(\\mathbb C,w\\mapsto e^w\\)",
      "\\(\\mathbb C,w\\mapsto w\\)",
      "\\(\\mathbb C^*,w\\mapsto 1/w\\)"
    ],
    "en": [
      "Continue a logarithm germ from \\(z=1\\) along all paths in \\(\\mathbb C\\setminus\\{0\\}\\). Which model gives its Riemann surface and projection?",
      "All logarithm values are parametrized by \\(w\\), with projection \\(e^w\\). The exponential is a surjective locally biholomorphic covering and the plane is simply connected.",
      "\\(\\mathbb C^*,w\\mapsto w^2\\)",
      "\\(\\mathbb C,w\\mapsto e^w\\)",
      "\\(\\mathbb C,w\\mapsto w\\)",
      "\\(\\mathbb C^*,w\\mapsto 1/w\\)"
    ]
  },
  "complex-conway-02.ch11.q01": {
    "source": [
      "\\(f(z)=e^{z^3-2z}\\)의 성장 차수는?",
      "\\(\\log M(r)\\le r^3+2r\\)이고 양의 실축에서 \\(\\log M(r)\\ge r^3-2r\\)이다. 따라서 차수는 3이다."
    ],
    "en": [
      "What is the order of growth of \\(f(z)=e^{z^3-2z}\\)?",
      "\\(\\log M(r)\\le r^3+2r\\), while the positive real axis gives \\(\\log M(r)\\ge r^3-2r\\). Hence the order is 3."
    ]
  },
  "complex-conway-02.ch11.q02": {
    "source": [
      "\\(f(z)=(e^z-1)^2/z\\)의 원점 제거 가능 특이점을 메웠을 때 원점 영점의 중복도는?",
      "\\(e^z-1=z+O(z^2)\\)이므로 \\(f(z)=z+O(z^2)\\)이다.",
      "0",
      "2",
      "1",
      "3"
    ],
    "en": [
      "After removing the removable singularity at zero of \\(f(z)=(e^z-1)^2/z\\), what is the multiplicity of its zero at zero?",
      "Since \\(e^z-1=z+O(z^2)\\), we have \\(f(z)=z+O(z^2)\\).",
      "0",
      "2",
      "1",
      "3"
    ]
  },
  "complex-conway-02.ch11.q03": {
    "source": [
      "전해석함수 \\(f\\)가 어떤 \\(C>0\\)에 대해 모든 \\(z\\in\\mathbb C\\)에서 \\(|f(z)|\\le C(1+|z|^{5/2})\\)를 만족한다. 가능한 가장 큰 다항식 차수는?",
      "Cauchy 추정으로 3차 이상 Taylor 계수는 반지름을 무한대로 보내면 0이다. \\(z^2\\)가 상계를 달성한다.",
      "2",
      "3",
      "5",
      "유한 상계 없음"
    ],
    "en": [
      "An entire function \\(f\\) satisfies \\(|f(z)|\\le C(1+|z|^{5/2})\\) for all \\(z\\in\\mathbb C\\), for some \\(C>0\\). What is its largest possible degree as a polynomial?",
      "Cauchy estimates force all Taylor coefficients of degree at least 3 to vanish as the radius tends to infinity. The function \\(z^2\\) attains the bound.",
      "2",
      "3",
      "5",
      "No finite bound"
    ]
  },
  "complex-conway-02.ch11.q04": {
    "source": [
      "영점이 무한히 많은 전해석함수는 반드시 무한 성장 차수를 갖는다.",
      "\\(\\sin z\\)는 무한히 많은 영점을 가지지만 성장 차수는 1이다.",
      "참",
      "거짓"
    ],
    "en": [
      "An entire function with infinitely many zeros necessarily has infinite order.",
      "The function \\(\\sin z\\) has infinitely many zeros but order 1.",
      "True",
      "False"
    ]
  },
  "complex-conway-02.ch11.q05": {
    "source": [
      "양의 정수 전체를 정확히 단순 영점으로 갖는 정준곱을 만들 때 필요한 최소 비음수 기본인자 종수는?",
      "\\(\\sum 1/n\\)은 발산하고 \\(\\sum 1/n^2\\)은 수렴하므로 종수 1의 기본인자가 필요충분하다.",
      "0",
      "1",
      "2",
      "3"
    ],
    "en": [
      "What is the least nonnegative elementary-factor genus needed for a canonical product whose zeros are exactly the positive integers, all simple?",
      "The series \\(\\sum 1/n\\) diverges whereas \\(\\sum 1/n^2\\) converges, so genus 1 elementary factors are necessary and sufficient.",
      "0",
      "1",
      "2",
      "3"
    ]
  },
  "complex-conway-02.ch11.q06": {
    "source": [
      "영점이 없고 성장 차수가 정확히 2인 전해석함수 \\(f\\)에 대해 \\(f^\\prime/f\\)의 다항식 차수에 1을 더한 값은?",
      "Hadamard 인수분해로 \\(f=e^P\\)이고 \\(P\\)의 차수는 정확히 2이다. 따라서 \\(f^\\prime/f=P^\\prime\\)의 차수는 1이다."
    ],
    "en": [
      "For a zero-free entire function \\(f\\) of order exactly 2, what is one plus the polynomial degree of \\(f^\\prime/f\\)?",
      "Hadamard factorization gives \\(f=e^P\\) with \\(P\\) of degree exactly 2. Thus \\(f^\\prime/f=P^\\prime\\) has degree 1."
    ]
  },
  "complex-conway-02.ch11.q07": {
    "source": [
      "전해석함수의 영점이 정확히 \\(n^2\\) (양의 정수 \\(n\\))이며 모두 단순하다. 가능한 최소 성장 차수는?",
      "영점 수렴 지수는 1/2이므로 차수는 그 이상이다. \\(\\prod_{n\\ge1}(1-z/n^2)\\)는 차수 1/2인 정준곱이다.",
      "0",
      "1",
      "2",
      "\\(1/2\\)"
    ],
    "en": [
      "An entire function has precisely the simple zeros \\(n^2\\) for positive integers \\(n\\). What is its least possible order?",
      "The exponent of convergence is 1/2, a lower bound for the order. The canonical product \\(\\prod_{n\\ge1}(1-z/n^2)\\) has order 1/2.",
      "0",
      "1",
      "2",
      "\\(1/2\\)"
    ]
  },
  "complex-conway-02.ch11.q08": {
    "source": [
      "성장 차수가 1 이하인 전해석함수 \\(f\\)의 영점은 0과 1뿐이며 중복도는 각각 1과 3이다. \\(f^\\prime(2)/f(2)=0\\)이다. \\(6f^\\prime(3)/f(3)\\)의 값은?",
      "Hadamard 인수분해로 \\(f=z(z-1)^3e^{az+b}\\)이다. 로그 미분은 \\(1/z+3/(z-1)+a\\)이고 2에서 0이므로 \\(a=-7/2\\)이다. 3에서의 값은 \\(-5/3\\)이므로 6배는 -10이다."
    ],
    "en": [
      "An entire function \\(f\\) of order at most 1 has only the zeros 0 and 1, of multiplicities 1 and 3. Suppose \\(f^\\prime(2)/f(2)=0\\). What is \\(6f^\\prime(3)/f(3)\\)?",
      "Hadamard factorization gives \\(f=z(z-1)^3e^{az+b}\\). Its logarithmic derivative is \\(1/z+3/(z-1)+a\\), which vanishes at 2, so \\(a=-7/2\\). At 3 it equals \\(-5/3\\), giving -10 after multiplication by 6."
    ]
  },
  "complex-conway-02.ch11.q09": {
    "source": [
      "성장 차수가 1 이하인 전해석함수 \\(f\\)가 \\(\\sin z\\)와 정확히 같은 영점 및 중복도를 갖고 홀함수이며 \\(f^\\prime(0)=2\\)이다. 가능한 함수는?",
      "Hadamard 인수분해로 \\(f=e^{az+b}\\sin z\\)이다. 홀성은 \\(e^{az}=e^{-az}\\)를 강제하여 \\(a=0\\)이고 미분 조건은 \\(e^b=2\\)를 준다.",
      "\\(2e^z\\sin z\\)",
      "\\(\\sin(2z)\\)",
      "\\(2\\sin z\\)",
      "\\(2e^{z^2}\\sin z\\)"
    ],
    "en": [
      "An entire function \\(f\\) of order at most 1 has exactly the zeros and multiplicities of \\(\\sin z\\), is odd, and satisfies \\(f^\\prime(0)=2\\). Which function is possible?",
      "Hadamard factorization gives \\(f=e^{az+b}\\sin z\\). Oddness forces \\(e^{az}=e^{-az}\\), hence \\(a=0\\), and the derivative condition gives \\(e^b=2\\).",
      "\\(2e^z\\sin z\\)",
      "\\(\\sin(2z)\\)",
      "\\(2\\sin z\\)",
      "\\(2e^{z^2}\\sin z\\)"
    ]
  }
});
