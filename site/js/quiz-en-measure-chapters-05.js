// English presentation for the Folland chapter battles.
'use strict';
MA.quizEnglish.register({
  "measure-folland-02.ch07.q01": {
    "source": [
      "실수선 위의 보렐 측도 \\(\\mu=\\sum_{n=1}^{\\infty}2^n\\delta_n\\)에 관한 설명으로 옳은 것은? 여기서 \\(\\delta_n\\)은 점 \\(n\\)에서의 디랙 측도이다.",
      "모든 콤팩트 집합은 유계이므로 양의 정수를 유한 개만 포함한다. 따라서 콤팩트 집합의 측도는 유한하다. 실수선 위의 국소유한 보렐 측도는 라돈 측도이며, 전체 질량의 합은 발산한다.",
      "유한 측도이지만 라돈 측도는 아니다.",
      "전체 측도는 무한하지만 라돈 측도이다.",
      "모든 콤팩트 집합의 측도가 무한하다.",
      "국소유한 측도가 아니다."
    ],
    "en": [
      "Which statement about the Borel measure \\(\\mu=\\sum_{n=1}^{\\infty}2^n\\delta_n\\) on the real line is correct? Here \\(\\delta_n\\) denotes the Dirac measure at \\(n\\).",
      "Every compact set is bounded and hence contains only finitely many positive integers. Its measure is therefore finite. A locally finite Borel measure on the real line is Radon, while the sum of the total masses diverges.",
      "It is a finite measure but not a Radon measure.",
      "It has infinite total mass but is a Radon measure.",
      "Every compact set has infinite measure.",
      "It is not locally finite."
    ]
  },
  "measure-folland-02.ch07.q02": {
    "source": [
      "실수선 위에서 \\(\\mu=2\\delta_{-1}+3\\delta_0+5\\delta_2\\)이고 \\(f(x)=\\max\\{0,2-|x|\\}\\)이다. \\(\\int_{\\mathbb R}f\\,d\\mu\\)를 구하여라. 답은 정수로 입력하라.",
      "각 원자에서 함수값은 각각 1, 2, 0이다. 따라서 적분값은 \\(2\\cdot1+3\\cdot2+5\\cdot0=8\\)이다."
    ],
    "en": [
      "On the real line, let \\(\\mu=2\\delta_{-1}+3\\delta_0+5\\delta_2\\) and \\(f(x)=\\max\\{0,2-|x|\\}\\). Compute \\(\\int_{\\mathbb R}f\\,d\\mu\\). Enter an integer.",
      "The function values at the three atoms are 1, 2, and 0, respectively. Hence the integral is \\(2\\cdot1+3\\cdot2+5\\cdot0=8\\)."
    ]
  },
  "measure-folland-02.ch07.q03": {
    "source": [
      "르베그 측도 \\(m\\)을 \\(h(x)=x^2\\)로 밀어보낸 측도 \\(\\nu(B)=m(h^{-1}(B))\\)를 \\(\\mathbb R\\) 위에서 생각하자. 어느 설명이 옳은가?",
      "콤팩트 집합의 역상은 닫히고 유계이므로 \\(\\nu\\)는 콤팩트 집합에 유한한 값을 주는 실수선 위의 Borel 측도다. 따라서 Radon 측도이다. 구간 \\([0,4]\\)의 역상은 \\([-2,2]\\)이므로 측도는 4이고, \\(\\{0\\}\\)의 역상은 영집합이다. 전체 질량은 무한하다.",
      "전체 질량이 유한하다.",
      "\\(0\\)에 질량 1인 원자가 있다.",
      "\\(\\nu\\)는 Radon 측도이고 \\(\\nu([0,4])=4\\)이다.",
      "\\(h\\)가 단사가 아니므로 \\(\\nu\\)는 Radon 측도가 아니다."
    ],
    "en": [
      "Push Lebesgue measure \\(m\\) forward by \\(h(x)=x^2\\), so \\(\\nu(B)=m(h^{-1}(B))\\) on \\(\\mathbb R\\). Which statement is correct?",
      "The preimage of a compact set is closed and bounded, so \\(\\nu\\) is a Borel measure on the real line that is finite on compact sets, hence Radon. The preimages of \\([0,4]\\) and \\(\\{0\\}\\) are \\([-2,2]\\) and a null singleton, respectively. The total mass is infinite.",
      "The total mass is finite.",
      "There is an atom of mass 1 at \\(0\\).",
      "\\(\\nu\\) is Radon and \\(\\nu([0,4])=4\\).",
      "\\(\\nu\\) is not Radon because \\(h\\) is not injective."
    ]
  },
  "measure-folland-02.ch07.q04": {
    "source": [
      "실수선 위의 라돈 측도 \\(\\mu\\)가 \\(\\mu(\\{0\\})=3\\)을 만족한다. 외부 정칙성에 의해 반드시 성립하는 것은?",
      "외부 정칙성에 의해 한 점의 측도는 그 점을 포함하는 열린집합들의 측도의 하한이다. 따라서 임의의 양의 오차 이내로 근사할 수 있다. 하한이 반드시 달성되는 것은 아니다. 예를 들어 \\(3\\delta_0+dx\\)에서는 원점을 포함하는 모든 열린집합의 측도가 3보다 크다.",
      "원점을 포함하는 모든 열린집합의 측도가 3이다.",
      "측도가 정확히 3인 열린집합이 원점을 포함하도록 항상 선택할 수 있다.",
      "원점을 포함하고 측도가 3보다 작은 열린집합이 존재한다.",
      "모든 \\(\\varepsilon>0\\)에 대하여 원점을 포함하는 열린집합 U 중 \\(\\mu(U)<3+\\varepsilon\\)인 것이 존재한다."
    ],
    "en": [
      "Let \\(\\mu\\) be a Radon measure on the real line satisfying \\(\\mu(\\{0\\})=3\\). Which statement necessarily follows from outer regularity?",
      "By outer regularity, the measure of a singleton is the infimum of the measures of open sets containing it. Thus it can be approximated within any positive error. The infimum need not be attained. For example, under \\(3\\delta_0+dx\\), every open set containing the origin has measure strictly greater than 3.",
      "Every open set containing the origin has measure 3.",
      "An open set containing the origin and having measure exactly 3 can always be chosen.",
      "There exists an open set containing the origin with measure less than 3.",
      "For every \\(\\varepsilon>0\\), there exists an open set U containing the origin such that \\(\\mu(U)<3+\\varepsilon\\)."
    ]
  },
  "measure-folland-02.ch07.q05": {
    "source": [
      "실수선 위의 측도 \\(\\mu=\\sum_{n=1}^{\\infty}\\delta_{1/n}\\)는 모든 한 점 집합에 유한한 측도를 부여하므로 라돈 측도이다.",
      "모든 한 점 집합의 측도는 0 또는 1이지만, 콤팩트 집합 \\([0,1]\\)의 측도는 무한하다. 따라서 콤팩트 집합에서의 유한성 조건을 만족하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "The measure \\(\\mu=\\sum_{n=1}^{\\infty}\\delta_{1/n}\\) on the real line is a Radon measure because it assigns finite measure to every singleton.",
      "Every singleton has measure either 0 or 1, but the compact set \\([0,1]\\) has infinite measure. Thus the measure fails the finiteness condition on compact sets.",
      "True",
      "False"
    ]
  },
  "measure-folland-02.ch07.q06": {
    "source": [
      "실수선 위의 두 양의 라돈 측도 \\(\\mu,\\nu\\)가 모든 비음수 연속 콤팩트 지지 함수 \\(f\\in C_c(\\mathbb R)\\)에 대하여 \\(\\int f\\,d\\mu\\le\\int f\\,d\\nu\\)를 만족한다. 반드시 성립하는 결론은?",
      "열린집합 U의 측도는 \\(0\\le f\\le1\\)이고 \\(\\operatorname{supp}f\\subset U\\)인 연속 콤팩트 지지 함수들의 적분값의 상한으로 복원된다. 따라서 모든 열린집합에서 \\(\\mu(U)\\le\\nu(U)\\)이다. 외부 정칙성을 적용하면 모든 보렐 집합에서도 같은 부등식을 얻는다. \\(\\mu=dx,\\nu=2dx\\)는 나머지 세 결론에 대한 반례이다.",
      "모든 보렐 집합 E에 대하여 \\(\\mu(E)\\le\\nu(E)\\)이다.",
      "모든 보렐 집합 E에 대하여 \\(\\mu(E)=\\nu(E)\\)이다.",
      "두 측도는 반드시 유한 측도이다.",
      "모든 보렐 집합 E에 대하여 \\(\\nu(E)\\le\\mu(E)\\)이다."
    ],
    "en": [
      "Let \\(\\mu,\\nu\\) be positive Radon measures on the real line satisfying \\(\\int f\\,d\\mu\\le\\int f\\,d\\nu\\) for every nonnegative continuous compactly supported function \\(f\\in C_c(\\mathbb R)\\). Which conclusion necessarily holds?",
      "The measure of an open set U is recovered as the supremum of integrals of continuous compactly supported functions satisfying \\(0\\le f\\le1\\) and \\(\\operatorname{supp}f\\subset U\\). Hence \\(\\mu(U)\\le\\nu(U)\\) for every open set. Outer regularity extends this inequality to every Borel set. The example \\(\\mu=dx,\\nu=2dx\\) disproves the other three conclusions.",
      "\\(\\mu(E)\\le\\nu(E)\\) for every Borel set E.",
      "\\(\\mu(E)=\\nu(E)\\) for every Borel set E.",
      "Both measures must be finite.",
      "\\(\\nu(E)\\le\\mu(E)\\) for every Borel set E."
    ]
  },
  "measure-folland-02.ch07.q07": {
    "source": [
      "실수선 위의 양의 라돈 측도 \\(\\mu\\)가 모든 \\(f\\in C_c(\\mathbb R)\\)에 대하여 \\(\\int f\\,d\\mu=2\\int_0^3 f(x)\\,dx+4f(1)+5f(3)\\)을 만족한다. \\(\\mu([1,3))\\)을 구하여라. 답은 정수로 입력하라.",
      "우변은 라돈 측도 \\(2\\mathbf1_{[0,3]}dx+4\\delta_1+5\\delta_3\\)의 적분이다. 라돈 측도의 유일성에 의해 이것이 바로 주어진 측도이다. 구간의 연속 부분 질량은 4이고, 점 1의 질량 4는 포함되지만 점 3의 질량 5는 제외된다. 따라서 답은 8이다."
    ],
    "en": [
      "Let \\(\\mu\\) be a positive Radon measure on the real line satisfying \\(\\int f\\,d\\mu=2\\int_0^3 f(x)\\,dx+4f(1)+5f(3)\\) for every \\(f\\in C_c(\\mathbb R)\\). Compute \\(\\mu([1,3))\\). Enter an integer.",
      "The right-hand side is integration against the Radon measure \\(2\\mathbf1_{[0,3]}dx+4\\delta_1+5\\delta_3\\). Uniqueness of Radon measures identifies this with the given measure. The continuous part contributes 4, the mass 4 at point 1 is included, and the mass 5 at point 3 is excluded. Thus the answer is 8."
    ]
  },
  "measure-folland-02.ch07.q08": {
    "source": [
      "실수선 위의 실수값 연속 콤팩트 지지 함수 공간에서 정의된 다음 선형 범함수 중 양의 라돈 측도로 표현할 수 있는 것은?",
      "세 번째 범함수는 콤팩트 지지 조건 때문에 각 함수에서 유한합으로 정의되며, 비음수 함수에서 비음수 값을 갖는다. 리스 표현 정리에 의해 양의 라돈 측도로 표현되며 실제 표현 측도는 \\(\\sum_{n=1}^{\\infty}n\\delta_n\\)이다. 첫 번째는 점 1 근방에 지지된 비음수 함수, 두 번째는 (-1,0)에 지지된 비음수 영이 아닌 함수, 네 번째는 임의의 비음수 영이 아닌 함수에서 음수가 될 수 있다.",
      "\\(L(f)=f(0)-f(1)\\)",
      "\\(L(f)=\\int_{-1}^{1}xf(x)\\,dx\\)",
      "\\(L(f)=\\sum_{n=1}^{\\infty}nf(n)\\)",
      "\\(L(f)=-\\int_{\\mathbb R}f(x)\\,dx\\)"
    ],
    "en": [
      "Which of the following linear functionals on the space of real-valued continuous compactly supported functions on the real line can be represented by a positive Radon measure?",
      "The third functional is a finite sum for each compactly supported function and is nonnegative on nonnegative functions. The Riesz representation theorem gives a positive Radon measure, explicitly \\(\\sum_{n=1}^{\\infty}n\\delta_n\\). The first functional can be negative on a nonnegative function supported near 1, the second on a nonzero nonnegative function supported in (-1,0), and the fourth on any nonzero nonnegative function.",
      "\\(L(f)=f(0)-f(1)\\)",
      "\\(L(f)=\\int_{-1}^{1}xf(x)\\,dx\\)",
      "\\(L(f)=\\sum_{n=1}^{\\infty}nf(n)\\)",
      "\\(L(f)=-\\int_{\\mathbb R}f(x)\\,dx\\)"
    ]
  },
  "measure-folland-02.ch07.q09": {
    "source": [
      "실수선 위의 라돈 측도 \\(\\mu=3\\delta_0+2\\delta_1+dx\\)와 콤팩트 집합 \\(K=[0,1]\\)에 대하여 \\(I=\\inf\\{\\int f\\,d\\mu:f\\in C_c(\\mathbb R),\\ 0\\le f\\le1,\\ f|_K=1\\}\\)이라 하자. I를 구하여라. 답은 정수로 입력하라.",
      "모든 허용 함수는 K의 지시함수 이상이므로 적분값은 \\(\\mu(K)=3+2+1=6\\) 이상이다. K에서 1이고 양쪽 길이 \\(\\varepsilon\\)인 구간에서 선형으로 0까지 감소하는 함수를 선택하면 적분값은 \\(6+\\varepsilon\\)이다. 따라서 하한은 6이다. 이는 연속함수를 통한 콤팩트 집합의 측도 복원의 구체적인 예이다."
    ],
    "en": [
      "Let \\(\\mu=3\\delta_0+2\\delta_1+dx\\) be a Radon measure on the real line and let \\(K=[0,1]\\). Define \\(I=\\inf\\{\\int f\\,d\\mu:f\\in C_c(\\mathbb R),\\ 0\\le f\\le1,\\ f|_K=1\\}\\). Compute I. Enter an integer.",
      "Every admissible function dominates the indicator of K, so its integral is at least \\(\\mu(K)=3+2+1=6\\). Choose a function equal to 1 on K that decreases linearly to zero over intervals of length \\(\\varepsilon\\) on both sides. Its integral is \\(6+\\varepsilon\\). Hence the infimum is 6. This illustrates the recovery of the measure of a compact set through continuous functions."
    ]
  },
  "measure-folland-02.ch11.q01": {
    "source": [
      "측도공간에서 측정 가능한 집합의 지시함수로 이루어진 함수열 \\(f_n=\\mathbf1_{E_n}\\)이 측정 가능한 함수 f로 측도수렴한다고 하자. 반드시 성립하는 것은?",
      "측도수렴하는 함수열은 거의 모든 곳에서 수렴하는 부분수열을 갖는다. 0과 1만을 값으로 갖는 수열이 수렴한다면 그 극한도 0 또는 1이다. 따라서 f는 거의 모든 곳에서 지시함수의 값을 갖는다. 전체 함수열의 점별 수렴이나 적분수렴은 보장되지 않는다.",
      "f는 거의 모든 곳에서 0 또는 1의 값을 갖는다.",
      "f는 거의 모든 곳에서 1이다.",
      "모든 점에서 \\(f_n\\to f\\)이다.",
      "반드시 \\(\\int f_n\\,d\\mu\\to\\int f\\,d\\mu<\\infty\\)이다."
    ],
    "en": [
      "Suppose a sequence of indicator functions of measurable sets, \\(f_n=\\mathbf1_{E_n}\\), converges in measure to a measurable function f. Which statement necessarily holds?",
      "A sequence converging in measure has a subsequence converging almost everywhere. If a sequence taking values only in 0 and 1 converges, its limit must also be 0 or 1. Thus f takes indicator-function values almost everywhere. Neither pointwise convergence of the full sequence nor convergence of integrals is guaranteed.",
      "The function f takes values in 0 and 1 almost everywhere.",
      "The function f equals 1 almost everywhere.",
      "\\(f_n\\to f\\) at every point.",
      "Necessarily \\(\\int f_n\\,d\\mu\\to\\int f\\,d\\mu<\\infty\\)."
    ]
  },
  "measure-folland-02.ch11.q02": {
    "source": [
      "르베그 측도를 갖는 \\((0,1)\\)에서 \\(f(x)=x^{-1/3}\\)이다. 분포함수를 \\(D_f(t)=m(\\{x:f(x)>t\\})\\)로 정의한다. \\(t\\ge1\\)에서 \\(D_f(t)=t^{-k}\\)를 만족하는 정수 k를 구하여라.",
      "부등식 \\(x^{-1/3}>t\\)는 \\(x<t^{-3}\\)과 동치이다. 따라서 해당 집합의 르베그 측도는 \\(t^{-3}\\)이며 k는 3이다."
    ],
    "en": [
      "On \\((0,1)\\) with Lebesgue measure, let \\(f(x)=x^{-1/3}\\). Define its distribution function by \\(D_f(t)=m(\\{x:f(x)>t\\})\\). Find the integer k such that \\(D_f(t)=t^{-k}\\) for \\(t\\ge1\\).",
      "The inequality \\(x^{-1/3}>t\\) is equivalent to \\(x<t^{-3}\\). The Lebesgue measure of this set is therefore \\(t^{-3}\\), giving k equal to 3."
    ]
  },
  "measure-folland-02.ch11.q03": {
    "source": [
      "완비 측도공간 \\((X,\\mathcal M,\\mu)\\)에서 측정 가능한 실수값 함수 f와 임의의 실수값 함수 g가 측정 가능한 영집합 밖에서 일치한다. 반드시 성립하는 것은?",
      "임의의 보렐 집합 B에 대한 두 역상의 대칭차는 측정 가능한 영집합에 포함된다. 완비성에 의해 이 영집합의 모든 부분집합이 측정 가능하므로 g의 역상도 측정 가능하다. 유계성이나 적분 가능성은 필요하지 않다.",
      "g는 모든 점에서 f와 같다.",
      "g가 측정 가능하려면 g가 유계여야 한다.",
      "g는 측정 가능하다.",
      "g는 반드시 적분 가능하다."
    ],
    "en": [
      "On a complete measure space \\((X,\\mathcal M,\\mu)\\), a measurable real-valued function f and an arbitrary real-valued function g agree outside a measurable null set. Which statement necessarily holds?",
      "For any Borel set B, the symmetric difference of the two inverse images is contained in a measurable null set. Completeness makes every subset of this null set measurable, so the inverse image under g is measurable. Neither boundedness nor integrability is required.",
      "g equals f at every point.",
      "g must be bounded in order to be measurable.",
      "g is measurable.",
      "g must be integrable."
    ]
  },
  "measure-folland-02.ch11.q04": {
    "source": [
      "르베그 측도를 갖는 \\((0,1)\\)에서 \\(f_n(x)=n\\mathbf1_{(0,1/n)}(x)\\)이다. 다음 중 옳은 것은?",
      "각 x가 양수이면 충분히 큰 n에서 함수값은 0이다. 또한 임의의 고정된 \\(\\varepsilon>0\\)에 대하여 충분히 큰 n에서 \\(m(\\{f_n>\\varepsilon\\})=1/n\\)이다. 그러나 모든 n에서 \\(\\|f_n\\|_1=n\\cdot(1/n)=1\\)이므로 \\(L^1\\) 수렴은 성립하지 않는다.",
      "거의 모든 곳에서 0으로 수렴하지 않는다.",
      "0으로 측도수렴하지만 \\(L^1\\)에서는 0으로 수렴하지 않는다.",
      "\\(L^1\\)에서 0으로 수렴하지만 측도수렴하지 않는다.",
      "모든 n에 대하여 \\(\\int_0^1 f_n(x)\\,dx=1/n\\)이다."
    ],
    "en": [
      "On \\((0,1)\\) with Lebesgue measure, let \\(f_n(x)=n\\mathbf1_{(0,1/n)}(x)\\). Which statement is correct?",
      "For each positive x, the function value is zero for sufficiently large n. Moreover, for any fixed \\(\\varepsilon>0\\), sufficiently large n satisfy \\(m(\\{f_n>\\varepsilon\\})=1/n\\). However, \\(\\|f_n\\|_1=n\\cdot(1/n)=1\\) for every n, so convergence in \\(L^1\\) fails.",
      "The sequence does not converge to zero almost everywhere.",
      "The sequence converges to zero in measure but not in \\(L^1\\).",
      "The sequence converges to zero in \\(L^1\\) but not in measure.",
      "\\(\\int_0^1 f_n(x)\\,dx=1/n\\) for every n."
    ]
  },
  "measure-folland-02.ch11.q05": {
    "source": [
      "무한 측도공간에서도 거의 모든 곳에서 수렴하는 함수열은 반드시 같은 극한으로 측도수렴한다.",
      "실수선 위의 르베그 측도에서 \\(f_n=\\mathbf1_{[n,n+1]}\\)을 생각하자. 각 점에서 0으로 수렴하지만 \\(m(\\{f_n>1/2\\})=1\\)이므로 0으로 측도수렴하지 않는다. 유한 측도공간에서 성립하는 함의를 무한 측도공간에 그대로 적용할 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Even on an infinite measure space, a sequence converging almost everywhere must converge in measure to the same limit.",
      "Consider \\(f_n=\\mathbf1_{[n,n+1]}\\) on the real line with Lebesgue measure. The sequence converges pointwise to zero, but \\(m(\\{f_n>1/2\\})=1\\), so it does not converge to zero in measure. The implication valid on finite measure spaces cannot be extended directly to infinite measure spaces.",
      "True",
      "False"
    ]
  },
  "measure-folland-02.ch11.q06": {
    "source": [
      "확률공간에서 실수값 적분 가능 함수열 \\((f_n)\\)이 0으로 측도수렴한다. 다음 추가 조건 중 \\(\\|f_n\\|_1\\to0\\)을 보장하는 것은?",
      "네 번째 조건은 적분 꼬리의 균등 제어이다. 고정된 M과 \\(0<\\varepsilon<M\\)에 대하여 \\(\\int|f_n|\\,d\\mu\\le\\varepsilon+M\\mu(|f_n|>\\varepsilon)+\\int_{\\{|f_n|>M\\}}|f_n|\\,d\\mu\\)이다. M을 충분히 크게 선택한 뒤 측도수렴을 적용하고 \\(\\varepsilon\\)을 0으로 보내면 결론을 얻는다. 첫 번째와 세 번째는 \\(n\\mathbf1_{(0,1/n)}\\)에 의해 반증된다. 두 번째는 \\(n\\mathbf1_{(0,1/(2n))}-n\\mathbf1_{(1/(2n),1/n)}\\)에 의해 반증된다.",
      "\\(\\sup_n\\int|f_n|\\,d\\mu<\\infty\\)",
      "모든 n에 대하여 \\(\\int f_n\\,d\\mu=0\\)",
      "각 \\(f_n\\)이 개별적으로 유계이다.",
      "\\(\\lim_{M\\to\\infty}\\sup_n\\int_{\\{|f_n|>M\\}}|f_n|\\,d\\mu=0\\)"
    ],
    "en": [
      "On a probability space, let \\((f_n)\\) be a sequence of real-valued integrable functions converging to zero in measure. Which additional condition guarantees \\(\\|f_n\\|_1\\to0\\)?",
      "The fourth condition provides uniform control of the integral tails. For fixed M and \\(0<\\varepsilon<M\\), we have \\(\\int|f_n|\\,d\\mu\\le\\varepsilon+M\\mu(|f_n|>\\varepsilon)+\\int_{\\{|f_n|>M\\}}|f_n|\\,d\\mu\\). Choose M sufficiently large, apply convergence in measure, and then let \\(\\varepsilon\\) tend to zero. The first and third conditions are disproved by \\(n\\mathbf1_{(0,1/n)}\\). The second is disproved by \\(n\\mathbf1_{(0,1/(2n))}-n\\mathbf1_{(1/(2n),1/n)}\\).",
      "\\(\\sup_n\\int|f_n|\\,d\\mu<\\infty\\)",
      "\\(\\int f_n\\,d\\mu=0\\) for every n",
      "Each \\(f_n\\) is individually bounded.",
      "\\(\\lim_{M\\to\\infty}\\sup_n\\int_{\\{|f_n|>M\\}}|f_n|\\,d\\mu=0\\)"
    ]
  },
  "measure-folland-02.ch11.q07": {
    "source": [
      "유한 측도공간의 음이 아닌 가측함수 \\(f\\)에 대하여 \\(0\\le t<1\\)이면 \\(\\mu(\\{f>t\\})=8\\)이고, \\(t\\ge 1\\)이면 \\(\\mu(\\{f>t\\})=8t^{-3}\\)이다. \\(\\int f^2\\,d\\mu\\)를 구하여라. 답은 정수로 입력하라.",
      "층별 적분 공식은 \\(\\int f^2\\,d\\mu=\\int_0^\\infty2t\\mu(\\{f>t\\})\\,dt\\)이다. 이는 \\(f(x)^2=\\int_0^{f(x)}2t\\,dt\\)에 토넬리 정리를 적용하여 얻는다. 주어진 분포함수를 대입하면 \\(\\int_0^1 16t\\,dt+\\int_1^\\infty16t^{-2}\\,dt=8+16=24\\)이다."
    ],
    "en": [
      "On a finite measure space, suppose a nonnegative measurable function f has distribution function \\(\\mu(\\{f>t\\})=8\\) for \\(0\\le t<1\\) and \\(\\mu(\\{f>t\\})=8t^{-3}\\) for \\(t\\ge1\\). Compute \\(\\int f^2\\,d\\mu\\). Enter an integer.",
      "The layer-cake formula gives \\(\\int f^2\\,d\\mu=\\int_0^\\infty2t\\mu(\\{f>t\\})\\,dt\\). This follows by applying Tonelli's theorem to \\(f(x)^2=\\int_0^{f(x)}2t\\,dt\\). Substituting the given distribution function yields \\(\\int_0^1 16t\\,dt+\\int_1^\\infty16t^{-2}\\,dt=8+16=24\\)."
    ]
  },
  "measure-folland-02.ch11.q08": {
    "source": [
      "측도공간에서 비음수 적분 가능 함수열 \\((f_n)\\)이 비음수 적분 가능 함수 f로 거의 모든 곳에서 수렴하며 \\(\\int f_n\\,d\\mu\\to\\int f\\,d\\mu\\)라고 하자. 반드시 성립하는 결론은?",
      "\\(g_n=\\min(f_n,f)\\)이라 놓으면 \\(g_n\\to f\\)가 거의 모든 곳에서 성립하고 \\(0\\le g_n\\le f\\)이다. 지배수렴정리에 의해 \\(\\int g_n\\to\\int f\\)이다. 항등식 \\(|f_n-f|=f_n+f-2g_n\\)과 주어진 적분수렴을 결합하면 첫 번째 결론을 얻는다. \\((0,1)\\)에서 \\(f=0\\), \\(f_n=\\mathbf1_{(0,1/n)}\\)인 예는 두 번째와 세 번째를 반증하며, 여기에 짝수 번째 항을 0으로 바꾸면 네 번째도 반증된다.",
      "\\(\\int|f_n-f|\\,d\\mu\\to0\\)",
      "모든 n에 대하여 \\(f_n\\le f\\)가 거의 모든 곳에서 성립한다.",
      "\\(f_n\\to f\\)가 균등수렴이다.",
      "함수열은 반드시 단조수렴한다."
    ],
    "en": [
      "On a measure space, suppose a sequence of nonnegative integrable functions \\((f_n)\\) converges almost everywhere to a nonnegative integrable function f and satisfies \\(\\int f_n\\,d\\mu\\to\\int f\\,d\\mu\\). Which conclusion necessarily holds?",
      "Set \\(g_n=\\min(f_n,f)\\). Then \\(g_n\\to f\\) almost everywhere and \\(0\\le g_n\\le f\\). Dominated convergence gives \\(\\int g_n\\to\\int f\\). Combining the identity \\(|f_n-f|=f_n+f-2g_n\\) with the assumed convergence of integrals proves the first conclusion. On \\((0,1)\\), the example \\(f=0\\), \\(f_n=\\mathbf1_{(0,1/n)}\\) disproves the second and third conclusions. Replacing the even-indexed terms by zero also disproves the fourth.",
      "\\(\\int|f_n-f|\\,d\\mu\\to0\\)",
      "\\(f_n\\le f\\) almost everywhere for every n.",
      "\\(f_n\\to f\\) uniformly.",
      "The sequence must converge monotonically."
    ]
  },
  "measure-folland-02.ch11.q09": {
    "source": [
      "\\([0,1)\\)에서 \\(k=1,2,\\ldots\\)의 순서대로 길이 \\(2^{-k}\\)인 반열린 이진 구간 \\([j2^{-k},(j+1)2^{-k})\\), \\(0\\le j<2^k\\)의 지시함수들을 왼쪽부터 차례로 나열하여 함수열 \\((f_n)\\)을 만든다. \\(f_n\\)의 \\(L^1\\) 극한을 \\(g\\)라 할 때, \\(x=1/3\\)에서 \\(\\limsup_n f_n(x)-\\liminf_n f_n(x)+\\int_0^1g(t)\\,dt\\)를 정수로 입력하라.",
      "각 단계의 함수는 모두 \\(L^1\\) 노름이 \\(2^{-k}\\)이므로 \\(g=0\\)이다. 매 단계에서 \\(1/3\\)을 포함하는 구간이 정확히 하나이고 포함하지 않는 구간도 있으므로, 그 점에서 값 1과 0이 모두 무한히 자주 나온다. 따라서 계산값은 \\(1-0+0=1\\)이다."
    ],
    "en": [
      "On \\([0,1)\\), for each \\(k=1,2,\\ldots\\) in order, list from left to right the indicators of all half-open dyadic intervals \\([j2^{-k},(j+1)2^{-k})\\), \\(0\\le j<2^k\\). Let \\((f_n)\\) be the resulting sequence and \\(g\\) its \\(L^1\\) limit. For \\(x=1/3\\), enter \\(\\limsup_n f_n(x)-\\liminf_n f_n(x)+\\int_0^1g(t)\\,dt\\) as an integer.",
      "Every function in stage \\(k\\) has \\(L^1\\) norm \\(2^{-k}\\), so \\(g=0\\). Exactly one interval in each stage contains \\(1/3\\), and the stage also has an interval missing that point. Both values 1 and 0 occur infinitely often there, giving \\(1-0+0=1\\)."
    ]
  }
});
