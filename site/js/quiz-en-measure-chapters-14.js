// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "me14.bogachev.ch03.q01": {
    "source": [
      "르베그 측도 \\(\\lambda\\)를 \\([1,4]\\)에 제한한 측도의 전체 질량은?",
      "구간 길이는 3이다.",
      "1",
      "3",
      "4",
      "5"
    ],
    "en": [
      "What is the total mass of Lebesgue measure \\(\\lambda\\) restricted to \\([1,4]\\)?",
      "The interval has length 3.",
      "1",
      "3",
      "4",
      "5"
    ]
  },
  "me14.bogachev.ch03.q02": {
    "source": [
      "\\(\\mu=2\\delta_0+3\\delta_1\\)이고 \\(f(x)=1\\)이면 밀어낸 측도는?",
      "두 원자의 질량이 1에 합쳐진다.",
      "\\(2\\delta_1\\)",
      "\\(3\\delta_1\\)",
      "\\(5\\delta_1\\)",
      "\\(5\\delta_0\\)"
    ],
    "en": [
      "If \\(\\mu=2\\delta_0+3\\delta_1\\) and \\(f(x)=1\\), what is the pushforward measure?",
      "Both atomic masses accumulate at 1.",
      "\\(2\\delta_1\\)",
      "\\(3\\delta_1\\)",
      "\\(5\\delta_1\\)",
      "\\(5\\delta_0\\)"
    ]
  },
  "me14.bogachev.ch03.q03": {
    "source": [
      "\\(\\mu=\\delta_1+4\\delta_3\\)일 때 \\(\\int x^2\\,d\\mu\\)는? 정수로 답하라.",
      "\\(1+4\\cdot9=37\\)이다."
    ],
    "en": [
      "For \\(\\mu=\\delta_1+4\\delta_3\\), compute \\(\\int x^2\\,d\\mu\\). Enter an integer.",
      "The integral is \\(1+4\\cdot9=37\\)."
    ]
  },
  "me14.bogachev.ch03.q04": {
    "source": [
      "\\(A=\\{(x,y)\\in[0,1]^2:y<x\\}\\)의 \\(x=1/4\\) 단면의 르베그 측도는?",
      "단면은 \\([0,1/4)\\)이다.",
      "1/4",
      "1/2",
      "3/4",
      "1"
    ],
    "en": [
      "What is the Lebesgue measure of the section at \\(x=1/4\\) of \\(A=\\{(x,y)\\in[0,1]^2:y<x\\}\\)?",
      "The section is \\([0,1/4)\\).",
      "1/4",
      "1/2",
      "3/4",
      "1"
    ]
  },
  "me14.bogachev.ch03.q05": {
    "source": [
      "유한 측도 \\(\\mu\\)와 음이 아닌 가측 함수 \\(f\\)에 대해 \\(f\\mu\\)는 항상 유한 측도이다.",
      "반례: \\((0,1)\\)의 르베그 측도와 \\(f(x)=1/x\\)는 무한 적분을 준다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a finite measure \\(\\mu\\) and a nonnegative measurable function \\(f\\), the measure \\(f\\mu\\) is always finite.",
      "Counterexample: Lebesgue measure on \\((0,1)\\) and \\(f(x)=1/x\\) give an infinite integral.",
      "True",
      "False"
    ]
  },
  "me14.bogachev.ch03.q06": {
    "source": [
      "\\(N\\subset[0,1]\\)이 보렐 영집합이고 \\(S\\subset N\\)이 비보렐 집합이다. \\(A=\\{0\\}\\times S\\)에 대한 옳은 설명은? 곱측도는 보렐 르베그 측도의 곱이다.",
      "보렐 영집합 \\(\\{0\\}\\times N\\)의 부분집합이므로 완비화에서 가측이다. 그러나 0에서의 단면이 비보렐이므로 원래 곱 시그마 대수에는 속하지 않는다.",
      "원래 곱 시그마 대수에 속한다",
      "완비화에서도 비가측이다",
      "완비화에서만 가측이다",
      "양의 곱측도를 가진다"
    ],
    "en": [
      "Let \\(N\\subset[0,1]\\) be a Borel null set and \\(S\\subset N\\) non-Borel. Which statement about \\(A=\\{0\\}\\times S\\) is correct? Use the product of Borel Lebesgue measures.",
      "It is measurable in the completion as a subset of the Borel null set \\(\\{0\\}\\times N\\). Its section at 0 is non-Borel, so it is not in the original product sigma-algebra.",
      "It belongs to the original product sigma-algebra",
      "It is nonmeasurable even in the completion",
      "It is measurable in the completion but not in the original product sigma-algebra",
      "It has positive product measure"
    ]
  },
  "me14.bogachev.ch03.q07": {
    "source": [
      "집합 \\(X=\\{1,2,3\\}\\)에서 \\(\\mu\\)의 각 점 질량은 순서대로 \\(2,1,3\\)이다. \\(K(i,\\cdot)=\\delta_i+i\\delta_0\\)를 적분하여 \\(\\nu(B)=\\int K(i,B)\\,d\\mu(i)\\)를 얻은 뒤, \\(\\nu\\)를 \\(D=\\{0,1,2\\}\\)에 제한하고 확률측도 \\(Q\\)로 정규화한다. \\(16\\int (1+y)\\,dQ(y)\\)를 정수로 구하라.",
      "0의 질량은 \\(2+2+9=13\\)이고, 1과 2의 질량은 각각 2와 1이다. 제한한 측도의 총질량은 16이므로 \\(16\\int(1+y)\\,dQ(y)=13+2\\cdot2+3\\cdot1=20\\)이다."
    ],
    "en": [
      "On \\(X=\\{1,2,3\\}\\) let \\(\\mu\\) have point masses \\(2,1,3\\), respectively. Integrate the kernel \\(K(i,\\cdot)=\\delta_i+i\\delta_0\\) to obtain \\(\\nu(B)=\\int K(i,B)\\,d\\mu(i)\\), then restrict \\(\\nu\\) to \\(D=\\{0,1,2\\}\\) and normalize it to a probability \\(Q\\). Compute the integer \\(16\\int (1+y)\\,dQ(y)\\).",
      "The mass at 0 is \\(2+2+9=13\\), and the masses at 1 and 2 are 2 and 1, respectively. The restriction has mass 16, hence \\(16\\int(1+y)\\,dQ(y)=13+2\\cdot2+3\\cdot1=20\\)."
    ]
  },
  "me14.bogachev.ch03.q08": {
    "source": [
      "\\([-1,1]\\)에서 \\(d\\mu=2|x|\\,dx\\)라 하자. \\(\\mu\\)를 \\([-1,-1/2]\\cup[0,3/4]\\)에 제한한 뒤 \\(T(x)=x^2\\)로 밀어낸 측도의 르베그 밀도는 거의 모든 곳에서 무엇인가?",
      "두 단조 가지에서 각각 \\(t=x^2\\)로 치환하면 \\(2|x|\\,dx\\)가 르베그 측도로 옮겨진다. 두 영상은 \\([1/4,1]\\)과 \\([0,9/16]\\)이므로 밀도를 합하며 겹치는 구간에서는 2가 된다.",
      "\\(\\mathbf{1}_{[0,9/16]}+\\mathbf{1}_{[1/4,1]}\\)",
      "\\(\\mathbf{1}_{[0,1]}\\)",
      "\\(\\mathbf{1}_{[0,9/16]}\\)",
      "\\(2\\mathbf{1}_{[1/4,9/16]}\\)"
    ],
    "en": [
      "Let \\(d\\mu=2|x|\\,dx\\) on \\([-1,1]\\). What is the Lebesgue density, almost everywhere, after restricting \\(\\mu\\) to \\([-1,-1/2]\\cup[0,3/4]\\) and pushing forward by \\(T(x)=x^2\\)?",
      "On each monotone branch the substitution \\(t=x^2\\) carries \\(2|x|\\,dx\\) to Lebesgue measure. The two images are \\([1/4,1]\\) and \\([0,9/16]\\), so their densities add and take the value 2 on the overlap.",
      "\\(\\mathbf{1}_{[0,9/16]}+\\mathbf{1}_{[1/4,1]}\\)",
      "\\(\\mathbf{1}_{[0,1]}\\)",
      "\\(\\mathbf{1}_{[0,9/16]}\\)",
      "\\(2\\mathbf{1}_{[1/4,9/16]}\\)"
    ]
  },
  "me14.bogachev.ch03.q09": {
    "source": [
      "\\([0,2]^2\\)에서 밀도 \\(6x\\)인 측도를 \\(0\\le y\\le x\\)에 제한한다. 두 번째 좌표로 밀어낸 측도의 \\([1,2]\\) 질량은? 정수로 답하라.",
      "단면 적분은 \\(\\int_y^2 6x\\,dx=12-3y^2\\)이다. 이를 1부터 2까지 적분하면 \\(12-7=5\\)이다."
    ],
    "en": [
      "On \\([0,2]^2\\), restrict the measure with density \\(6x\\) to \\(0\\le y\\le x\\). Find the mass of \\([1,2]\\) under its pushforward to the second coordinate. Enter an integer.",
      "The section integral is \\(\\int_y^2 6x\\,dx=12-3y^2\\). Integrating from 1 to 2 gives \\(12-7=5\\)."
    ]
  },
  "me14.bogachev.ch10.q01": {
    "source": [
      "균등한 네 점에서 \\(X\\)의 값이 순서대로 1, 5, 2, 8이다. 첫 두 점과 나머지 두 점으로 생성된 시그마 대수에 대한 조건부기댓값의 첫 점 값은?",
      "첫 원자에서 평균은 \\((1+5)/2=3\\)이다.",
      "1",
      "3",
      "4",
      "5"
    ],
    "en": [
      "On four equally likely points, \\(X\\) takes values 1, 5, 2, 8 in order. What is its conditional expectation at the first point given the sigma-algebra generated by the first pair and the remaining pair?",
      "The average on the first atom is \\((1+5)/2=3\\).",
      "1",
      "3",
      "4",
      "5"
    ]
  },
  "me14.bogachev.ch10.q02": {
    "source": [
      "\\(X\\)가 적분 가능하고 \\(\\mathcal G\\)가 부분 시그마 대수이다. \\(E[X\\mid\\mathcal G]\\)의 두 버전은 반드시 어떤 관계인가?",
      "조건부기댓값의 유일성은 거의 확실한 동등성이다.",
      "거의 확실히 같다",
      "모든 점에서 같다",
      "항상 서로 독립이다",
      "항상 상수이다"
    ],
    "en": [
      "Let \\(X\\) be integrable and \\(\\mathcal G\\) a sub-sigma-algebra. How must two versions of \\(E[X\\mid\\mathcal G]\\) be related?",
      "Uniqueness of conditional expectation is equality almost surely.",
      "Equal almost surely",
      "Equal at every point",
      "Always independent",
      "Always constant"
    ]
  },
  "me14.bogachev.ch10.q03": {
    "source": [
      "\\(P(A)=1/4\\), \\(E[X\\mid\\sigma(A)]=8\\mathbf1_A+4\\mathbf1_{A^c}\\)일 때 \\(E[X]\\)는? 정수로 답하라.",
      "전체 기댓값은 \\(8/4+3\\cdot4/4=5\\)이다."
    ],
    "en": [
      "If \\(P(A)=1/4\\) and \\(E[X\\mid\\sigma(A)]=8\\mathbf1_A+4\\mathbf1_{A^c}\\), compute \\(E[X]\\). Enter an integer.",
      "The total expectation is \\(8/4+3\\cdot4/4=5\\)."
    ]
  },
  "me14.bogachev.ch10.q04": {
    "source": [
      "\\(U,V\\)가 독립인 균등 \\([0,1]\\) 확률변수이다. \\(U\\)가 주어졌을 때 \\(V\\)의 정칙 조건부분포로 가능한 커널은? 여기서 \\(\\lambda\\)는 르베그 측도이다.",
      "독립성에 의해 모든 \\(u\\)에서 균등분포를 택할 수 있다.",
      "\\(K(u,\\cdot)=\\delta_u\\)",
      "\\(K(u,\\cdot)=\\delta_0\\)",
      "\\(K(u,\\cdot)=\\lambda|_{[0,1]}\\)",
      "\\(K(u,\\cdot)=u\\lambda|_{[0,1]}\\)"
    ],
    "en": [
      "Let \\(U,V\\) be independent uniform \\([0,1]\\) random variables. Which kernel can be a regular conditional distribution of \\(V\\) given \\(U\\)? Here \\(\\lambda\\) is Lebesgue measure.",
      "Independence permits choosing the uniform distribution at every \\(u\\in[0,1]\\).",
      "\\(K(u,\\cdot)=\\delta_u\\)",
      "\\(K(u,\\cdot)=\\delta_0\\)",
      "\\(K(u,\\cdot)=\\lambda|_{[0,1]}\\)",
      "\\(K(u,\\cdot)=u\\lambda|_{[0,1]}\\)"
    ]
  },
  "me14.bogachev.ch10.q05": {
    "source": [
      "\\(X\\in L^1\\)이고 \\(\\mathcal G\\)가 자명한 시그마 대수이면 \\(E[X\\mid\\mathcal G]=E[X]\\) 거의 확실히 성립한다.",
      "상수 기댓값이 가측성과 적분 조건을 만족한다.",
      "참",
      "거짓"
    ],
    "en": [
      "If \\(X\\in L^1\\) and \\(\\mathcal G\\) is the trivial sigma-algebra, then \\(E[X\\mid\\mathcal G]=E[X]\\) almost surely.",
      "The constant expectation satisfies measurability and the defining integral condition.",
      "True",
      "False"
    ]
  },
  "me14.bogachev.ch10.q06": {
    "source": [
      "\\(U\\)는 균등 \\([0,1]\\)이고 \\(Y=U^2\\)이다. \\(Y\\)의 \\(U\\)에 대한 정칙 조건부분포 \\(K(u)=\\delta_{u^2}\\)를 \\(u=1/2\\)에서만 바꾸려 한다. 보렐 확률 커널 및 조건부분포 성질을 유지하는 변경은?",
      "한 점은 주변분포의 영집합이다. 그 점에서 임의의 확률측도로 바꾸어도 가측성과 적분 항등식이 유지된다. 단, 모든 점에서 관계식을 지지해야 한다는 추가 조건은 없다.",
      "영측도로 변경",
      "질량 2인 측도로 변경",
      "어떤 보렐 집합에 음의 값을 주는 부호측도로 변경",
      "\\(\\delta_1\\)로 변경"
    ],
    "en": [
      "Let \\(U\\) be uniform on \\([0,1]\\) and \\(Y=U^2\\). Modify the regular conditional distribution \\(K(u)=\\delta_{u^2}\\) only at \\(u=1/2\\). Which change preserves both the Borel probability kernel and conditional distribution properties?",
      "The singleton is marginally null. Replacing the value there by any probability measure preserves measurability and the integral identity. No additional pointwise support requirement is imposed.",
      "Replace by the zero measure",
      "Replace by a measure of mass 2",
      "Replace by a signed measure assigning negative mass to some Borel set",
      "Replace by \\(\\delta_1\\)"
    ]
  },
  "me14.bogachev.ch10.q07": {
    "source": [
      "세 점의 확률이 각각 \\(1/6,2/6,3/6\\)이고 \\(X\\)의 값은 0, 9, 4이다. \\(\\mathcal G\\)는 첫 두 점을 하나의 원자로 묶고 셋째 점을 분리한다. \\(E[(X-E[X\\mid\\mathcal G])^2]\\)는? 정수로 답하라.",
      "조건부 평균은 첫 원자에서 6, 셋째에서 4이다. 따라서 \\(36/6+2\\cdot9/6=9\\)이다."
    ],
    "en": [
      "Three points have probabilities \\(1/6,2/6,3/6\\) and \\(X\\)-values 0, 9, 4. The sigma-algebra \\(\\mathcal G\\) groups the first two points and separates the third. Compute \\(E[(X-E[X\\mid\\mathcal G])^2]\\). Enter an integer.",
      "The conditional means are 6 on the first atom and 4 on the third point. Thus the result is \\(36/6+2\\cdot9/6=9\\)."
    ]
  },
  "me14.bogachev.ch10.q08": {
    "source": [
      "확률공간의 부분 시그마 대수 \\(\\mathcal G\\)에 대해 \\(\\overline{\\mathcal G}\\)는 \\(P|_{\\mathcal G}\\)의 완비화이다. 전체 공간도 완비화하고 \\(X\\in L^1\\)라 하자. 옳은 것은?",
      "완비화의 각 사건은 원래 사건과 영집합만큼 다르므로 기존 조건부기댓값은 새 적분 조건도 만족한다. 점별 유일성은 따르지 않는다.",
      "완비화하면 조건부기댓값이 항상 상수가 된다",
      "\\(E[X\\mid\\overline{\\mathcal G}]=E[X\\mid\\mathcal G]\\)가 거의 확실히 성립한다",
      "완비화하면 점별 유일성이 생긴다",
      "완비화하면 항상 X 자체가 조건부기댓값이다"
    ],
    "en": [
      "For a sub-sigma-algebra \\(\\mathcal G\\), let \\(\\overline{\\mathcal G}\\) be the completion under \\(P|_{\\mathcal G}\\). Complete the ambient space as well and let \\(X\\in L^1\\). Which statement is correct?",
      "Every completed event differs from an original event by a null set, so the original conditional expectation satisfies the new integral identities. Pointwise uniqueness does not follow.",
      "Completion always makes the conditional expectation constant",
      "\\(E[X\\mid\\overline{\\mathcal G}]=E[X\\mid\\mathcal G]\\) almost surely",
      "Completion gives pointwise uniqueness",
      "Completion always makes X itself the conditional expectation"
    ]
  },
  "me14.bogachev.ch10.q09": {
    "source": [
      "\\(U\\)는 균등 \\([0,1]\\)이고 \\(Y\\in\\{0,1\\}\\)의 조건부분포는 \\(P(Y=1\\mid U=u)=u^2\\)이다. \\(12E[U\\mid Y=1]\\)을 구하라. 정수로 답하라.",
      "조건부 평균은 \\(\\int_0^1 u^3du/\\int_0^1 u^2du=3/4\\)이므로 9이다."
    ],
    "en": [
      "Let \\(U\\) be uniform on \\([0,1]\\) and \\(Y\\in\\{0,1\\}\\) have conditional distribution \\(P(Y=1\\mid U=u)=u^2\\). Compute \\(12E[U\\mid Y=1]\\). Enter an integer.",
      "The conditional mean is \\(\\int_0^1 u^3du/\\int_0^1 u^2du=3/4\\), giving 9."
    ]
  }
});
