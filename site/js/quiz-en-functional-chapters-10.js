// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fa10.megginson.ch02.q01": {
    "source": [
      "\\(\\ell^2\\)의 표준기저 \\(e_n\\)의 약극한은?",
      "모든 \\(y\\in\\ell^2\\)에 대해 \\(y_n\\to0\\)이다.",
      "0",
      "1",
      "\\(e_1\\)",
      "\\(e_2\\)"
    ],
    "en": [
      "What is the weak limit of the standard basis \\(e_n\\) in \\(\\ell^2\\)?",
      "For every \\(y\\in\\ell^2\\), \\(y_n\\to0\\).",
      "0",
      "1",
      "\\(e_1\\)",
      "\\(e_2\\)"
    ]
  },
  "fa10.megginson.ch02.q02": {
    "source": [
      "\\(C[0,1]^*\\)에서 \\(\\delta_{1/n}\\)의 약별 극한은?",
      "모든 연속함수 f에 대해 \\(f(1/n)\\to f(0)\\)이다.",
      "\\(0\\)",
      "\\(\\delta_0\\)",
      "\\(\\delta_1\\)",
      "\\(2\\delta_0\\)"
    ],
    "en": [
      "What is the weak* limit of \\(\\delta_{1/n}\\) in \\(C[0,1]^*\\)?",
      "For every continuous f, \\(f(1/n)\\to f(0)\\).",
      "\\(0\\)",
      "\\(\\delta_0\\)",
      "\\(\\delta_1\\)",
      "\\(2\\delta_0\\)"
    ]
  },
  "fa10.megginson.ch02.q03": {
    "source": [
      "\\(\\mathbb R^3\\)에서 \\(x_n=(2+1/n,-3,4)\\)의 약극한에 함수 \\(f(x)=x_1+2x_2-x_3\\)를 적용한 값은? 답은 정수로 입력하라.",
      "유한차원에서 약수렴과 노름수렴은 같으므로 \\(2-6-4=-8\\)이다."
    ],
    "en": [
      "In \\(\\mathbb R^3\\), evaluate \\(f(x)=x_1+2x_2-x_3\\) at the weak limit of \\(x_n=(2+1/n,-3,4)\\). Enter an integer.",
      "Weak and norm convergence agree in finite dimensions, giving \\(2-6-4=-8\\)."
    ]
  },
  "fa10.megginson.ch02.q04": {
    "source": [
      "\\(\\ell^1=(c_0)^*\\)에서 \\(a_n=3e_1-5e_{n+1}\\)의 약별 극한의 노름은? 답은 정수로 입력하라.",
      "모든 \\(x\\in c_0\\)에 대해 \\(3x_1-5x_{n+1}\\to3x_1\\)이므로 극한은 \\(3e_1\\)이다."
    ],
    "en": [
      "Find the norm of the weak* limit of \\(a_n=3e_1-5e_{n+1}\\) in \\(\\ell^1=(c_0)^*\\). Enter an integer.",
      "For every \\(x\\in c_0\\), \\(3x_1-5x_{n+1}\\to3x_1\\), so the limit is \\(3e_1\\)."
    ]
  },
  "fa10.megginson.ch02.q05": {
    "source": [
      "\\(\\ell^1\\)의 표준기저는 약하게 0으로 수렴한다.",
      "상수 1 수열이 정의하는 유계 선형함수는 모든 기저벡터에서 1이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The standard basis of \\(\\ell^1\\) converges weakly to zero.",
      "The bounded functional defined by the constant one sequence takes value one on every basis vector.",
      "True",
      "False"
    ]
  },
  "fa10.megginson.ch02.q06": {
    "source": [
      "\\(c_0\\)에서 \\(s_n=\\sum_{k=1}^n e_k\\)의 성질은?",
      "쌍대공간은 \\(\\ell^1\\)이므로 모든 쌍대값은 수렴하지만 좌표별 극한인 상수 1 수열은 \\(c_0\\)에 없다.",
      "약 Cauchy이지만 약수렴하지 않는다.",
      "약수렴한다.",
      "약 Cauchy가 아니다.",
      "노름에 대해 Cauchy이다."
    ],
    "en": [
      "Which describes \\(s_n=\\sum_{k=1}^n e_k\\) in \\(c_0\\)?",
      "All dual evaluations converge since the dual is \\(\\ell^1\\), but the coordinatewise limit is the constant one sequence outside \\(c_0\\).",
      "Weakly Cauchy but not weakly convergent.",
      "Weakly convergent.",
      "Not weakly Cauchy.",
      "Cauchy in norm."
    ]
  },
  "fa10.megginson.ch02.q07": {
    "source": [
      "\\(\\ell^2\\)에서 단위구면의 약위상 폐포는?",
      "닫힌 단위공은 약닫힘이다. 내부의 x에 대해 x에 직교하는 정규직교열 \\(v_n\\)을 택하면 \\(x+\\sqrt{1-\\|x\\|^2}v_n\\)이 구면에서 x로 약수렴한다.",
      "단위구면",
      "열린 단위공",
      "닫힌 단위공",
      "전체 공간"
    ],
    "en": [
      "What is the weak closure of the unit sphere in \\(\\ell^2\\)?",
      "The closed ball is weakly closed. For an interior point x, choose an orthonormal sequence \\(v_n\\) orthogonal to x; \\(x+\\sqrt{1-\\|x\\|^2}v_n\\) lies on the sphere and converges weakly to x.",
      "The unit sphere",
      "The open unit ball",
      "The closed unit ball",
      "The whole space"
    ]
  },
  "fa10.megginson.ch02.q08": {
    "source": [
      "처음 \\(n\\)개 항이 0이고 나머지가 1인 수열 \\(u_n\\)을 \\(\\ell^\\infty=(\\ell^1)^*\\)의 원소로 본다. 옳은 설명은?",
      "\\(\\ell^1\\)과의 쌍대값은 0으로 가지만 수렴수열 공간의 극한 함수는 Hahn–Banach로 확장되며 모든 \\(u_n\\)에서 1이다. 좌표함수 때문에 다른 약극한도 불가능하다.",
      "0으로 약수렴한다.",
      "0으로 약별수렴하지만 약수렴하지 않는다.",
      "0으로 노름수렴한다.",
      "약별수렴하지 않는다."
    ],
    "en": [
      "Let \\(u_n\\in\\ell^\\infty=(\\ell^1)^*\\) have its first \\(n\\) entries zero and all remaining entries one. Which statement is true?",
      "Pairings with \\(\\ell^1\\) tend to zero, but the limit functional on convergent sequences extends by Hahn–Banach and equals one on every \\(u_n\\). Coordinate evaluations rule out any other weak limit.",
      "It converges weakly to zero.",
      "It converges weak* to zero but does not converge weakly.",
      "It converges to zero in norm.",
      "It does not converge weak*."
    ]
  },
  "fa10.megginson.ch02.q09": {
    "source": [
      "실수 \\(\\ell^2\\)에서 \\(x_n\\rightharpoonup x\\), \\(\\|x_n\\|=5\\), \\(\\|x\\|=3\\)이다. \\(\\lim_n\\|2x_n-x\\|^2\\)를 구하라. 답은 정수로 입력하라.",
      "약수렴으로 \\(\\langle x_n,x\\rangle\\to9\\). 제곱노름을 전개하면 \\(100-36+9=73\\)이다."
    ],
    "en": [
      "In real \\(\\ell^2\\), suppose \\(x_n\\rightharpoonup x\\), \\(\\|x_n\\|=5\\), and \\(\\|x\\|=3\\). Find \\(\\lim_n\\|2x_n-x\\|^2\\). Enter an integer.",
      "Weak convergence gives \\(\\langle x_n,x\\rangle\\to9\\). Expanding the squared norm gives \\(100-36+9=73\\)."
    ]
  },
  "fa10.megginson.ch03.q01": {
    "source": [
      "\\(\\ell^2\\)에서 \\(Te_n=(-1)^n e_n\\)인 대각연산자의 노름은?",
      "모든 벡터의 노름을 보존한다.",
      "0",
      "1",
      "2",
      "3"
    ],
    "en": [
      "What is the norm of the diagonal operator \\(Te_n=(-1)^n e_n\\) on \\(\\ell^2\\)?",
      "It preserves the norm of every vector.",
      "0",
      "1",
      "2",
      "3"
    ]
  },
  "fa10.megginson.ch03.q02": {
    "source": [
      "\\(C[0,1]\\)에 sup 노름을 주고 \\(Tf(x)=\\int_0^x f(t)dt\\)라 하자. 연산자 노름은?",
      "적분 부등식으로 상계 1, 상수함수 1로 달성한다.",
      "0",
      "2",
      "1",
      "3"
    ],
    "en": [
      "Equip \\(C[0,1]\\) with the sup norm and let \\(Tf(x)=\\int_0^x f(t)dt\\). What is the operator norm?",
      "The integral inequality gives the upper bound one, attained by the constant function one.",
      "0",
      "2",
      "1",
      "3"
    ]
  },
  "fa10.megginson.ch03.q03": {
    "source": [
      "\\(T:\\mathbb R^4\\to\\mathbb R^2\\), \\(T(a,b,c,d)=(a+b,c-d)\\)의 핵 차원은? 답은 정수로 입력하라.",
      "전사이므로 계수-퇴화차원 정리에 의해 \\(4-2=2\\)."
    ],
    "en": [
      "Find the kernel dimension of \\(T:\\mathbb R^4\\to\\mathbb R^2\\), \\(T(a,b,c,d)=(a+b,c-d)\\). Enter an integer.",
      "The map is surjective, so rank-nullity gives \\(4-2=2\\)."
    ]
  },
  "fa10.megginson.ch03.q04": {
    "source": [
      "\\(\\mathbb R^2\\)에 최대노름을 주고 \\(T(x,y)=(2x-3y,x+y)\\)라 하자. 연산자 노름은? 답은 정수로 입력하라.",
      "최대 절댓값 행합은 5이며 \\((1,-1)\\)에서 달성된다."
    ],
    "en": [
      "Give \\(\\mathbb R^2\\) the max norm and let \\(T(x,y)=(2x-3y,x+y)\\). Find the operator norm. Enter an integer.",
      "The maximum absolute row sum is five, attained at \\((1,-1)\\)."
    ]
  },
  "fa10.megginson.ch03.q05": {
    "source": [
      "다항식 공간에 \\([0,1]\\) 위 sup 노름을 주면 미분 연산자는 유계이다.",
      "\\(x^n\\)의 노름은 1이고 도함수의 노름은 n이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Differentiation is bounded on the polynomial space equipped with the sup norm on \\([0,1]\\).",
      "The norm of \\(x^n\\) is one, while its derivative has norm n.",
      "True",
      "False"
    ]
  },
  "fa10.megginson.ch03.q06": {
    "source": [
      "\\(\\ell^2\\)에서 \\(Tx=(x_n/n)_n\\)이라 하자. 옳은 설명은?",
      "유한지지 수열은 치역에 있지만 \\((1/n)_n\\)은 원상이 상수 1이어야 하므로 치역에 없다.",
      "\\(T\\)의 치역은 전체 공간이다.",
      "\\(T\\)의 치역은 조밀하지만 닫혀 있지 않다.",
      "\\(T\\)의 핵은 무한차원이다.",
      "\\(T\\)는 비유계이다."
    ],
    "en": [
      "On \\(\\ell^2\\), let \\(Tx=(x_n/n)_n\\). Which statement is true?",
      "All finitely supported sequences lie in the range, but \\((1/n)_n\\) does not, since its preimage would be the constant one sequence.",
      "The range of \\(T\\) is the whole space.",
      "The range of \\(T\\) is dense but not closed.",
      "The kernel of \\(T\\) is infinite-dimensional.",
      "\\(T\\) is unbounded."
    ]
  },
  "fa10.megginson.ch03.q07": {
    "source": [
      "유한 지지 수열의 공간 \\(c_{00}\\)에 상한 노름을 주고 \\(T_nx=nx_n\\)이라 하자. 옳은 설명은?",
      "각 x는 유한지지이므로 점별 유계이나 \\(\\|T_n\\|=n\\)이다. 공간의 불완비성 때문에 균등유계성 정리를 적용할 수 없다.",
      "점별 유계이고 연산자 노름이 균등유계이다.",
      "점별 유계가 아니다.",
      "각 연산자가 비유계이다.",
      "점별 유계이지만 연산자 노름이 균등유계가 아니다."
    ],
    "en": [
      "Equip the space \\(c_{00}\\) of finitely supported sequences with the supremum norm and set \\(T_nx=nx_n\\). Which statement is true?",
      "Each x has finite support, so pointwise boundedness holds, but \\(\\|T_n\\|=n\\). Incompleteness prevents application of the uniform boundedness theorem.",
      "Pointwise bounded and uniformly bounded in operator norm.",
      "Not pointwise bounded.",
      "Each operator is unbounded.",
      "Pointwise bounded but not uniformly bounded in operator norm."
    ]
  },
  "fa10.megginson.ch03.q08": {
    "source": [
      "\\(\\ell^2\\)의 오른쪽 이동 \\(S\\)와 왼쪽 이동 \\(L\\)에 대한 설명으로 옳은 것은?",
      "\\(LS\\)는 모든 좌표를 복원하지만 \\(SL\\)은 첫 좌표를 지운다. 차이는 첫 좌표로의 사영이다.",
      "\\(SL=I\\)이다.",
      "\\(LS=I\\)이고 \\(I-SL\\)의 계수(rank)는 1이다.",
      "두 연산자는 서로 역연산자이다.",
      "\\(S\\)는 전사이다."
    ],
    "en": [
      "For the right shift \\(S\\) and the left shift \\(L\\) on \\(\\ell^2\\), which statement is true?",
      "\\(LS\\) restores every coordinate, whereas \\(SL\\) deletes the first coordinate. The difference is projection onto the first coordinate.",
      "\\(SL=I\\).",
      "\\(LS=I\\) and \\(I-SL\\) has rank one.",
      "They are mutual inverses.",
      "\\(S\\) is surjective."
    ]
  },
  "fa10.megginson.ch03.q09": {
    "source": [
      "\\(\\ell^2\\)에서 \\(P_n\\)을 처음 n개 좌표로의 직교사영이라 하자. \\(A_n=5I-7P_n\\)이고 A는 강연산자 극한이다. \\(\\lim_n\\|A_n\\|^2-\\|A\\|^2\\)는? 답은 정수로 입력하라.",
      "\\(P_nx\\to x\\)이므로 \\(A=-2I\\). 두 직교 부분공간에서 배율은 -2와 5이므로 \\(\\|A_n\\|=5\\). 따라서 \\(25-4=21\\)."
    ],
    "en": [
      "Let \\(P_n\\) project orthogonally onto the first n coordinates of \\(\\ell^2\\). Set \\(A_n=5I-7P_n\\), and let A be the strong operator limit. Find \\(\\lim_n\\|A_n\\|^2-\\|A\\|^2\\). Enter an integer.",
      "Since \\(P_nx\\to x\\), \\(A=-2I\\). The two orthogonal summands have multipliers -2 and 5, so \\(\\|A_n\\|=5\\). Thus \\(25-4=21\\)."
    ]
  }
});
