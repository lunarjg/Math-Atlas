// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fa03.lax.ch04.q01": {
    "source": [
      "실수 유클리드 공간 \\(\\mathbb R^2\\)에서 \\(f(t,0)=3t\\)인 연속 선형 범함수의 노름 보존 연장의 노름은?",
      "부분공간에서 노름은 \\(3\\)이며 Hahn–Banach 연장은 이를 보존한다.",
      "\\(1\\)",
      "\\(3\\)",
      "\\(4\\)",
      "\\(9\\)"
    ],
    "en": [
      "In real Euclidean \\(\\mathbb R^2\\), what is the norm of a norm-preserving extension of the continuous linear functional \\(f(t,0)=3t\\)?",
      "The norm on the subspace is \\(3\\), which a Hahn–Banach extension preserves.",
      "\\(1\\)",
      "\\(3\\)",
      "\\(4\\)",
      "\\(9\\)"
    ]
  },
  "fa03.lax.ch04.q02": {
    "source": [
      "실수 노름공간 \\(X\\)의 닫힌 진부분공간 \\(M\\)과 \\(x\\notin M\\)에 대해 항상 가능한 것은?",
      "몫공간에서 \\(x+M\\)을 분리하는 연속 선형 범함수를 Hahn–Banach로 얻는다.",
      "모든 연속 선형 범함수가 \\(x\\)에서 소멸",
      "\\(M\\)이 조밀함",
      "\\(M\\)에서 소멸하고 \\(x\\)에서 1인 연속 선형 범함수 존재",
      "\\(X\\)가 유한차원임"
    ],
    "en": [
      "For a closed proper subspace \\(M\\) of a real normed space \\(X\\) and \\(x\\notin M\\), what is always possible?",
      "Hahn–Banach gives a continuous linear functional separating \\(x+M\\) from zero in the quotient.",
      "Every continuous linear functional vanishes at \\(x\\)",
      "\\(M\\) is dense",
      "A continuous linear functional vanishing on \\(M\\) and equal to 1 at \\(x\\) exists",
      "\\(X\\) is finite-dimensional"
    ]
  },
  "fa03.lax.ch04.q03": {
    "source": [
      "복소 노름공간에서 연속 실수 선형 범함수 \\(u\\)를 실수부로 갖는 복소 선형 범함수를 주는 공식은?",
      "복소 선형성은 허수부가 \\(-u(ix)\\)임을 강제한다.",
      "\\(u(x)-iu(ix)\\)",
      "\\(u(x)+iu(ix)\\)",
      "\\(iu(x)\\)",
      "\\(u(ix)-iu(x)\\)"
    ],
    "en": [
      "On a complex normed space, which complex-linear functional has real part equal to the continuous real-linear functional \\(u\\)?",
      "Complex linearity forces the imaginary part to be \\(-u(ix)\\).",
      "\\(u(x)-iu(ix)\\)",
      "\\(u(x)+iu(ix)\\)",
      "\\(iu(x)\\)",
      "\\(u(ix)-iu(x)\\)"
    ]
  },
  "fa03.lax.ch04.q04": {
    "source": [
      "실수 \\(\\ell^1_2\\)에서 \\(M=\\{(t,t):t\\in\\mathbb R\\}\\)까지 점 \\((7,1)\\)의 거리를 구하라. 답은 정수로 입력하라.",
      "삼각부등식으로 \\(|7-t|+|1-t|\\ge6\\)이고 \\(t=1\\)에서 등호이다."
    ],
    "en": [
      "In real \\(\\ell^1_2\\), find the distance from \\((7,1)\\) to \\(M=\\{(t,t):t\\in\\mathbb R\\}\\). Enter an integer.",
      "The triangle inequality gives \\(|7-t|+|1-t|\\ge6\\), with equality at \\(t=1\\)."
    ]
  },
  "fa03.lax.ch04.q05": {
    "source": [
      "실수 노름공간의 조밀한 선형 부분공간에서 소멸하는 연속 선형 범함수는 영 범함수이다.",
      "연속성으로 폐포 전체에서 소멸한다.",
      "참",
      "거짓"
    ],
    "en": [
      "A continuous linear functional on a real normed space that vanishes on a dense linear subspace is zero.",
      "Continuity implies vanishing on the entire closure.",
      "True",
      "False"
    ]
  },
  "fa03.lax.ch04.q06": {
    "source": [
      "실수 \\(\\ell^\\infty_3\\)의 부분공간 \\(M=\\{(s,t,s+t):s,t\\in\\mathbb R\\}\\)에서 \\(f(s,t,s+t)=3s+t\\)라 하자. \\(f\\)의 모든 노름 보존 연장 \\(F(x)=ax_1+bx_2+cx_3\\)의 계수 \\((a,b,c)\\)는?",
      "연장 조건은 \\((a,b,c)=(3-c,1-c,c)\\)이다. 쌍대 노름은 \\(|3-c|+|1-c|+|c|\\)이며, \\(|3-c|+|c|\\ge3\\)이므로 \\(c=1\\)에서만 최솟값 3을 달성한다. Hahn–Banach 정리에 의해 이 최솟값이 제한 범함수의 노름이다.",
      "\\((3,1,0)\\)만",
      "\\(0\\le c\\le3\\)인 모든 \\((3-c,1-c,c)\\)",
      "\\((0,-2,3)\\)만",
      "\\((2,0,1)\\)만"
    ],
    "en": [
      "In real \\(\\ell^\\infty_3\\), take \\(M=\\{(s,t,s+t):s,t\\in\\mathbb R\\}\\) and \\(f(s,t,s+t)=3s+t\\). What are the coefficients \\((a,b,c)\\) of all norm-preserving extensions \\(F(x)=ax_1+bx_2+cx_3\\) of \\(f\\)?",
      "An extension has coefficients \\((3-c,1-c,c)\\). Its dual norm is \\(|3-c|+|1-c|+|c|\\). Since \\(|3-c|+|c|\\ge3\\), the minimum 3 is attained only at \\(c=1\\). By Hahn–Banach the minimum equals the norm of the restricted functional.",
      "Only \\((3,1,0)\\)",
      "All \\((3-c,1-c,c)\\) with \\(0\\le c\\le3\\)",
      "Only \\((0,-2,3)\\)",
      "Only \\((2,0,1)\\)"
    ]
  },
  "fa03.lax.ch04.q07": {
    "source": [
      "실수 유클리드 평면의 서로소 닫힌 볼록집합 \\(A=\\{(x,y):y\\ge e^x\\}\\), \\(B=\\{(x,0):x\\in\\mathbb R\\}\\)에 대한 옳은 설명은?",
      "\\(y>0\\)은 \\(A\\)에서, \\(y=0\\)은 \\(B\\)에서 성립한다. 두 집합의 거리가 0이므로 양의 균일 간격은 불가능하다.",
      "선형 분리가 불가능하다",
      "한쪽에서 엄격한 선형 분리는 가능하지만 양의 균일 간격은 불가능하다",
      "두 집합의 거리는 1이다",
      "양의 균일 간격으로 분리 가능하다"
    ],
    "en": [
      "Which statement holds for the disjoint closed convex sets \\(A=\\{(x,y):y\\ge e^x\\}\\) and \\(B=\\{(x,0):x\\in\\mathbb R\\}\\) in the real Euclidean plane?",
      "\\(y>0\\) holds on \\(A\\), while \\(y=0\\) holds on \\(B\\). Their distance is zero, ruling out a positive uniform gap.",
      "Linear separation is impossible",
      "Linear separation strict on one side is possible but a positive uniform gap is impossible",
      "The distance between the sets is 1",
      "Separation with a positive uniform gap is possible"
    ]
  },
  "fa03.lax.ch04.q08": {
    "source": [
      "복소 \\(\\ell^1_3\\)에서 \\(M=\\{(z,w,z+w):z,w\\in\\mathbb C\\}\\)이고 \\(f(z,w,z+w)=4z+(2+4i)w\\)이다. \\(f\\)의 노름을 보존하는 연장 범함수 \\(F\\)에 대해 \\(2\\|F\\|\\)를 구하라. 답은 정수로 입력하라.",
      "연장 계수는 \\((4-c,2+4i-c,c)\\)이고 쌍대 노름은 \\(c\\)에서 세 점 \\(0,4,2+4i\\)까지 거리의 최댓값이다. 세 점의 외심 \\(c_0=2+3i/2\\)에서 그 거리는 모두 \\(5/2\\)이다. \\(c_0\\)는 각각 가중치 \\(5/16,5/16,3/8\\)인 세 점의 볼록결합이므로, 임의의 \\(c\\)에서 거리 제곱들의 같은 가중평균은 \\(25/4+|c-c_0|^2\\)이다. 따라서 최댓값은 \\(5/2\\)보다 작을 수 없고 \\(c=c_0\\)에서 달성된다. Hahn–Banach 정리로 최소 연장 노름은 제한 범함수의 노름과 같다. 답은 5이다."
    ],
    "en": [
      "In complex \\(\\ell^1_3\\), let \\(M=\\{(z,w,z+w):z,w\\in\\mathbb C\\}\\) and \\(f(z,w,z+w)=4z+(2+4i)w\\). For a norm-preserving extension \\(F\\) of \\(f\\), find \\(2\\|F\\|\\). Enter an integer.",
      "An extension has coefficients \\((4-c,2+4i-c,c)\\); its dual norm is the maximum distance from \\(c\\) to \\(0,4,2+4i\\). The circumcenter \\(c_0=2+3i/2\\) is at distance \\(5/2\\) from all three points and is their convex combination with weights \\(5/16,5/16,3/8\\). For any \\(c\\), the weighted mean of the squared distances is \\(25/4+|c-c_0|^2\\), so the maximum distance cannot be below \\(5/2\\). Equality occurs at \\(c_0\\), and Hahn–Banach identifies this minimum extension norm with the original norm. The answer is 5."
    ]
  },
  "fa03.lax.ch04.q09": {
    "source": [
      "실수 \\(\\ell^1_4\\)에서 \\(M=\\operatorname{span}\\{(1,1,0,0),(0,0,1,-1)\\}\\)라 하자. \\(F\\)는 \\(M\\)에서 소멸하고 \\(F(1,0,1,0)=6,\\ F(1,0,0,1)=6,\\ F(1,0,-1,0)=2\\)를 만족한다. 연속 선형 범함수 \\(F\\)의 노름을 구하라. 답은 정수로 입력하라.",
      "\\(M\\) 위에서의 소멸 조건으로 계수는 \\((a,-a,b,b)\\)이다. 첫 두 값은 같은 제약 \\(a+b=6\\)을 주고 세 번째 값은 \\(a-b=2\\)를 준다. \\((a,b)=(4,2)\\)이고 쌍대 노름은 계수 절댓값의 최댓값 \\(4\\)이다."
    ],
    "en": [
      "In real \\(\\ell^1_4\\), let \\(M=\\operatorname{span}\\{(1,1,0,0),(0,0,1,-1)\\}\\). A continuous linear functional \\(F\\) vanishes on \\(M\\) and satisfies \\(F(1,0,1,0)=6,\\ F(1,0,0,1)=6,\\ F(1,0,-1,0)=2\\). Find \\(\\|F\\|\\). Enter an integer.",
      "Vanishing on \\(M\\) forces coefficients \\((a,-a,b,b)\\). The first two evaluations both impose \\(a+b=6\\); the third gives \\(a-b=2\\). Thus \\((a,b)=(4,2)\\), and the dual norm is the maximum absolute coefficient, 4."
    ]
  },
  "fa03.lax.ch09.q01": {
    "source": [
      "실수 \\(\\ell^1_4\\)의 연속 쌍대에서 계수 \\((2,-5,1,3)\\)인 범함수의 노름은?",
      "쌍대 노름은 최대 절댓값이다.",
      "\\(2\\)",
      "\\(3\\)",
      "\\(5\\)",
      "\\(11\\)"
    ],
    "en": [
      "In the continuous dual of real \\(\\ell^1_4\\), what is the norm of the functional with coefficients \\((2,-5,1,3)\\)?",
      "The dual norm is the maximum absolute coefficient.",
      "\\(2\\)",
      "\\(3\\)",
      "\\(5\\)",
      "\\(11\\)"
    ]
  },
  "fa03.lax.ch09.q02": {
    "source": [
      "실수 Banach 공간 \\(X\\)에서 정준 사상 \\(J:X\\to X^{**}\\)이 전사라는 조건의 이름은?",
      "정준 사상의 전사성이 반사성의 정의이다.",
      "반사성",
      "분리 가능성",
      "균등 볼록성",
      "유한차원성"
    ],
    "en": [
      "For a real Banach space \\(X\\), what is the name of the condition that the canonical map \\(J:X\\to X^{**}\\) is surjective?",
      "Surjectivity of the canonical map defines reflexivity.",
      "Reflexivity",
      "Separability",
      "Uniform convexity",
      "Finite dimensionality"
    ]
  },
  "fa03.lax.ch09.q03": {
    "source": [
      "복소 Banach 공간 \\(X\\)의 유계 선형 연산자 \\(T:X\\to X\\)에 대해 연속 쌍대의 전치 \\(T^*f=f\\circ T\\)의 핵은?",
      "\\(f\\circ T=0\\)은 치역 전체에서 \\(f\\)가 소멸한다는 뜻이다.",
      "\\((\\ker T)^\\perp\\)",
      "\\((\\operatorname{ran}T)^\\perp\\)",
      "\\(X^*\\)",
      "\\(\\operatorname{ran}T^*\\)"
    ],
    "en": [
      "For a bounded linear operator \\(T:X\\to X\\) on a complex Banach space, what is the kernel of the continuous-dual transpose \\(T^*f=f\\circ T\\)?",
      "The condition \\(f\\circ T=0\\) means that \\(f\\) vanishes on the entire range.",
      "\\((\\ker T)^\\perp\\)",
      "\\((\\operatorname{ran}T)^\\perp\\)",
      "\\(X^*\\)",
      "\\(\\operatorname{ran}T^*\\)"
    ]
  },
  "fa03.lax.ch09.q04": {
    "source": [
      "실수 \\(\\mathbb R^5\\)에서 \\(M\\)이 독립인 두 벡터로 생성된다. 연속 쌍대에서 소멸자 \\(M^\\perp\\)의 차원은? 답은 정수로 입력하라.",
      "두 독립 선형 조건을 부과하므로 차원은 \\(5-2=3\\)이다."
    ],
    "en": [
      "In real \\(\\mathbb R^5\\), let \\(M\\) be spanned by two independent vectors. What is the dimension of its annihilator \\(M^\\perp\\) in the continuous dual? Enter an integer.",
      "Two independent linear constraints give dimension \\(5-2=3\\)."
    ]
  },
  "fa03.lax.ch09.q05": {
    "source": [
      "실수 Banach 공간에서 약수렴하는 모든 수열은 노름 수렴한다.",
      "실수 \\(\\ell^2\\)의 표준 단위벡터는 약하게 0으로 수렴하지만 노름은 항상 1이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every weakly convergent sequence in a real Banach space converges in norm.",
      "The standard unit vectors of real \\(\\ell^2\\) converge weakly to zero but always have norm 1.",
      "True",
      "False"
    ]
  },
  "fa03.lax.ch09.q06": {
    "source": [
      "실수 Banach 공간 사이의 유계 선형 사상 \\(T:X\\to Y\\)에서 연속 쌍대 전치 \\(T^*\\)가 단사이나 \\(T\\)는 전사가 아닌 예는?",
      "\\(\\ell^1\\hookrightarrow\\ell^2\\)의 치역은 유한 지지 수열을 포함하여 조밀하지만 전사가 아니다. 조밀성으로 전치는 단사이다. 예를 들어 \\((1/n)_n\\)은 \\(\\ell^2\\)에 속하지만 \\(\\ell^1\\)에 속하지 않는다.",
      "\\(0:\\mathbb R\\to\\mathbb R\\)",
      "\\(I:\\ell^2\\to\\ell^2\\)",
      "\\(\\ell^1\\hookrightarrow\\ell^2\\)",
      "\\(t\\mapsto(t,0):\\mathbb R\\to\\mathbb R^2\\)"
    ],
    "en": [
      "Which bounded linear map \\(T:X\\to Y\\) between real Banach spaces has injective continuous-dual transpose \\(T^*\\) but is not surjective?",
      "The inclusion \\(\\ell^1\\hookrightarrow\\ell^2\\) has dense range because it contains finitely supported sequences, but is not surjective. Density gives injectivity of the transpose. For example, \\((1/n)_n\\) belongs to \\(\\ell^2\\) but not to \\(\\ell^1\\).",
      "\\(0:\\mathbb R\\to\\mathbb R\\)",
      "\\(I:\\ell^2\\to\\ell^2\\)",
      "\\(\\ell^1\\hookrightarrow\\ell^2\\)",
      "\\(t\\mapsto(t,0):\\mathbb R\\to\\mathbb R^2\\)"
    ]
  },
  "fa03.lax.ch09.q07": {
    "source": [
      "실수 \\(\\ell^\\infty=(\\ell^1)^*\\)에서 \\(M=c_{00}\\)를 유한 지지 열의 공간이라 하자. \\(M\\)의 노름 폐포와 약별 \\(\\sigma(\\ell^\\infty,\\ell^1)\\) 폐포는 각각 무엇인가?",
      "유한 절단으로 균등 근사되는 열은 정확히 \\(c_0\\)의 열이다. 한편 \\(x\\in\\ell^\\infty\\)의 절단 \\(x^{(n)}\\)과 \\(a\\in\\ell^1\\)의 쌍대 쌍에 대해 \\(|\\langle x-x^{(n)},a\\rangle|\\le\\|x\\|_\\infty\\sum_{k>n}|a_k|\\to0\\)이다. 따라서 모든 \\(x\\)가 약별 극한으로 나타난다.",
      "\\(c_0,\\ c_0\\)",
      "\\(\\ell^\\infty,\\ \\ell^\\infty\\)",
      "\\(c_{00},\\ c_0\\)",
      "\\(c_0,\\ \\ell^\\infty\\)"
    ],
    "en": [
      "In real \\(\\ell^\\infty=(\\ell^1)^*\\), let \\(M=c_{00}\\) be the finitely supported sequences. What are its norm closure and its weak-* \\(\\sigma(\\ell^\\infty,\\ell^1)\\) closure, respectively?",
      "The uniform limits of finite truncations are precisely the sequences in \\(c_0\\). For any \\(x\\in\\ell^\\infty\\), its truncations satisfy \\(|\\langle x-x^{(n)},a\\rangle|\\le\\|x\\|_\\infty\\sum_{k>n}|a_k|\\to0\\) for every \\(a\\in\\ell^1\\). Thus each \\(x\\) is a weak-* limit.",
      "\\(c_0,\\ c_0\\)",
      "\\(\\ell^\\infty,\\ \\ell^\\infty\\)",
      "\\(c_{00},\\ c_0\\)",
      "\\(c_0,\\ \\ell^\\infty\\)"
    ]
  },
  "fa03.lax.ch09.q08": {
    "source": [
      "실수 \\(\\ell^\\infty_4\\)에서 \\(M=\\{x:x_1+x_2+x_3=0,\\ x_1-x_2+x_4=0\\}\\)이다. \\(p=(10,2,0,0)\\)에 대해 몫노름 \\(\\|p+M\\|\\)을 구하라. 답은 정수로 입력하라.",
      "두 제약의 합인 범함수 \\(2x_1+x_3+x_4\\)는 \\(M\\)에서 소멸하고 쌍대 노름이 4이며 \\(p\\)에서 20이다. 따라서 몫노름은 5 이상이다. \\(q=(5,2,5,5)\\)는 두 제약의 값이 각각 \\(12,8\\)로 \\(p\\)와 같고 최대 노름이 5여서 하계를 달성한다."
    ],
    "en": [
      "In real \\(\\ell^\\infty_4\\), let \\(M=\\{x:x_1+x_2+x_3=0,\\ x_1-x_2+x_4=0\\}\\). For \\(p=(10,2,0,0)\\), find the quotient norm \\(\\|p+M\\|\\). Enter an integer.",
      "The sum of the two constraints is the functional \\(2x_1+x_3+x_4\\), which vanishes on \\(M\\), has dual norm 4, and takes value 20 at \\(p\\). This gives a lower bound 5. The vector \\(q=(5,2,5,5)\\) has the same two constraint values \\(12,8\\) as \\(p\\), and its maximum norm 5 attains the bound."
    ]
  },
  "fa03.lax.ch09.q09": {
    "source": [
      "실수 \\(H=\\ell^2(\\mathbb N)\\)에서 \\(S\\)는 오른쪽 이동이다. \\(T:H\\to H\\oplus\\mathbb R\\)를 \\(Tx=(S^3x,x_1+x_4)\\)로 정의하자. 연속 쌍대를 취한 전치 \\(T^*\\)의 영공간 차원은? 답은 정수로 입력하라.",
      "Riesz 표현으로 쌍대 원소를 \\((y,a)\\)로 나타내면 \\(T^*(y,a)=(S^*)^3y+a(e_1+e_4)\\)이다. 영이 되려면 \\(y_4=y_7=-a\\)이고 그 외 \\(j\\ge4\\)인 \\(y_j\\)는 모두 0이어야 한다. \\(y_1,y_2,y_3,a\\)가 자유로워 차원은 4이다."
    ],
    "en": [
      "Let \\(S\\) be the right shift on real \\(H=\\ell^2(\\mathbb N)\\), and set \\(T:H\\to H\\oplus\\mathbb R\\) by \\(Tx=(S^3x,x_1+x_4)\\). What is the dimension of the kernel of the continuous-dual transpose \\(T^*\\)? Enter an integer.",
      "Using Riesz representation, write a dual element as \\((y,a)\\). Then \\(T^*(y,a)=(S^*)^3y+a(e_1+e_4)\\), where \\(S^*\\) is the left shift. The kernel imposes \\(y_4=y_7=-a\\) and all other \\(y_j=0\\) for \\(j\\ge4\\). The free parameters \\(y_1,y_2,y_3,a\\) give dimension 4."
    ]
  }
});
