// English presentation for the Bartle chapter battles.
'use strict';
MA.quizEnglish.register({
  "measure-bartle-01.ch08.q01": {
    "source": [
      "유한집합 \\(X=\\{a,b,c,d\\}\\) 위의 부호측도 \\(\\nu\\)가 각 한원소 집합에 각각 \\(4,-3,0,-2\\)의 값을 부여한다. 다음 중 Hahn 분해 \\((P,N)\\)가 되는 것은?",
      "양집합의 모든 부분집합은 음이 아닌 측도를 가져야 하고, 음집합의 모든 부분집합은 양이 아닌 측도를 가져야 한다. 따라서 양의 질량을 갖는 a는 P에, 음의 질량을 갖는 b와 d는 N에 속해야 한다. 질량이 0인 c는 어느 쪽에 속해도 된다.",
      "\\(P=\\{a,b\\},\\ N=\\{c,d\\}\\)",
      "\\(P=\\{a,c\\},\\ N=\\{b,d\\}\\)",
      "\\(P=\\{a,d\\},\\ N=\\{b,c\\}\\)",
      "\\(P=\\{c\\},\\ N=\\{a,b,d\\}\\)"
    ],
    "en": [
      "A signed measure \\(\\nu\\) on the finite set \\(X=\\{a,b,c,d\\}\\) assigns the masses \\(4,-3,0,-2\\) to the respective singletons. Which of the following is a Hahn decomposition \\((P,N)\\)?",
      "Every subset of a positive set must have nonnegative measure, and every subset of a negative set must have nonpositive measure. Thus a must belong to P, while b and d must belong to N. The zero-mass point c may belong to either set.",
      "\\(P=\\{a,b\\},\\ N=\\{c,d\\}\\)",
      "\\(P=\\{a,c\\},\\ N=\\{b,d\\}\\)",
      "\\(P=\\{a,d\\},\\ N=\\{b,c\\}\\)",
      "\\(P=\\{c\\},\\ N=\\{a,b,d\\}\\)"
    ]
  },
  "measure-bartle-01.ch08.q02": {
    "source": [
      "르베그 측도를 \\(m\\)이라 하자. \\([-2,3]\\) 위의 부호측도 \\(\\nu(E)=\\int_E 2x\\,dm(x)\\)에 대하여 전변동 \\(|\\nu|([-2,3])\\)을 구하여라.",
      "전변동의 밀도는 원래 밀도의 절댓값이다. 따라서 \\(|\\nu|([-2,3])=\\int_{-2}^{0}(-2x)\\,dx+\\int_0^3 2x\\,dx=4+9=13\\)이다."
    ],
    "en": [
      "Let \\(m\\) denote Lebesgue measure. For the signed measure \\(\\nu(E)=\\int_E 2x\\,dm(x)\\) on \\([-2,3]\\), compute the total variation \\(|\\nu|([-2,3])\\).",
      "The density of the total variation is the absolute value of the original density. Hence \\(|\\nu|([-2,3])=\\int_{-2}^{0}(-2x)\\,dx+\\int_0^3 2x\\,dx=4+9=13\\)."
    ]
  },
  "measure-bartle-01.ch08.q03": {
    "source": [
      "르베그 측도를 \\(m\\), 점 a에서의 Dirac 측도를 \\(\\delta_a\\)라 하자. \\([0,1]\\) 위의 측도 \\(\\mu(E)=\\int_E(1+x)\\,dm(x)+3\\delta_{1/2}(E)\\)의 m에 대한 Lebesgue 분해 \\(\\mu=\\mu_a+\\mu_s\\)는?",
      "적분으로 정의된 부분은 m에 절대연속이다. Dirac 측도는 m-영집합인 \\(\\{1/2\\}\\)에 집중되어 있으므로 m에 특이하다. Lebesgue 분해의 유일성에 의해 이 두 부분이 각각 절대연속 부분과 특이 부분이다.",
      "\\(\\mu_a=\\mu,\\ \\mu_s=0\\)",
      "\\(\\mu_a=m,\\ \\mu_s=\\mu-m\\)",
      "\\(\\mu_a=3\\delta_{1/2},\\ \\mu_s=(1+x)m\\)",
      "\\(\\mu_a=(1+x)m,\\ \\mu_s=3\\delta_{1/2}\\)"
    ],
    "en": [
      "Let \\(m\\) be Lebesgue measure and \\(\\delta_a\\) the Dirac measure at a. What is the Lebesgue decomposition \\(\\mu=\\mu_a+\\mu_s\\) relative to m of the measure \\(\\mu(E)=\\int_E(1+x)\\,dm(x)+3\\delta_{1/2}(E)\\) on \\([0,1]\\)?",
      "The part defined by integration is absolutely continuous with respect to m. The Dirac measure is concentrated on the m-null set \\(\\{1/2\\}\\), so it is singular with respect to m. By uniqueness of the Lebesgue decomposition, these are the absolutely continuous and singular parts, respectively.",
      "\\(\\mu_a=\\mu,\\ \\mu_s=0\\)",
      "\\(\\mu_a=m,\\ \\mu_s=\\mu-m\\)",
      "\\(\\mu_a=3\\delta_{1/2},\\ \\mu_s=(1+x)m\\)",
      "\\(\\mu_a=(1+x)m,\\ \\mu_s=3\\delta_{1/2}\\)"
    ]
  },
  "measure-bartle-01.ch08.q04": {
    "source": [
      "측도공간 \\(X=\\{a,b,c\\}\\)에서 측도 \\(\\mu\\)와 \\(\\lambda\\)의 한원소 집합 질량이 각각 \\((2,0,5)\\)와 \\((6,t,10)\\)이다. 여기서 \\(t\\geq 0\\)이다. \\(\\lambda\\ll\\mu\\)가 성립할 필요충분조건과 그때의 Radon–Nikodym 도함수를 올바르게 나타낸 것은?",
      "유일한 질량 0인 점은 b이므로 절대연속성은 \\(t=0\\)과 동치이다. 도함수는 양의 질량을 갖는 점에서 질량의 비로 주어져 a에서는 3, c에서는 2이다. b에서의 값은 거의 모든 곳에서의 유일성에 영향을 주지 않는다.",
      "\\(t=0\\)이고 도함수의 a, c에서의 값은 각각 3, 2이다.",
      "\\(t=0\\)이고 도함수의 a, c에서의 값은 각각 2, 3이다.",
      "모든 t에 대해 절대연속이며 도함수는 상수 2이다.",
      "\\(t>0\\)일 때에만 절대연속이다."
    ],
    "en": [
      "On \\(X=\\{a,b,c\\}\\), the singleton masses of the measures \\(\\mu\\) and \\(\\lambda\\) are \\((2,0,5)\\) and \\((6,t,10)\\), respectively, where \\(t\\geq 0\\). Which statement correctly gives the necessary and sufficient condition for \\(\\lambda\\ll\\mu\\) and the corresponding Radon–Nikodym derivative?",
      "The only zero-mass point is b, so absolute continuity is equivalent to \\(t=0\\). At points of positive mass, the derivative is the ratio of the masses, giving 3 at a and 2 at c. Its value at b does not affect almost-everywhere uniqueness.",
      "\\(t=0\\), and the derivative takes the values 3 and 2 at a and c, respectively.",
      "\\(t=0\\), and the derivative takes the values 2 and 3 at a and c, respectively.",
      "Absolute continuity holds for every t, and the derivative is constantly 2.",
      "Absolute continuity holds if and only if \\(t>0\\)."
    ]
  },
  "measure-bartle-01.ch08.q05": {
    "source": [
      "유한 양측도 \\(\\alpha,\\beta\\)가 서로 특이하고 \\(\\nu=\\alpha-\\beta\\)라 하자. 그러면 \\(\\nu\\)의 Jordan 분해는 반드시 \\(\\nu^+=\\alpha,\\ \\nu^-=\\beta\\)이다.",
      "서로 특이한 두 양측도의 차로 표현된 분해는 Jordan 분해의 조건을 만족한다. Jordan 분해는 유일하므로 주어진 두 측도가 각각 양부분과 음부분이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Let \\(\\alpha,\\beta\\) be mutually singular finite positive measures and let \\(\\nu=\\alpha-\\beta\\). Then the Jordan decomposition of \\(\\nu\\) must be \\(\\nu^+=\\alpha,\\ \\nu^-=\\beta\\).",
      "A representation as the difference of two mutually singular positive measures satisfies the conditions of a Jordan decomposition. Uniqueness of the Jordan decomposition implies that the given measures are the positive and negative parts, respectively.",
      "True",
      "False"
    ]
  },
  "measure-bartle-01.ch08.q06": {
    "source": [
      "르베그 측도를 \\(m\\)이라 하자. \\([0,4]\\) 위에서 \\(\\nu(E)=\\int_E(x-2)\\,dm(x)+5\\delta_1(E)-3\\delta_3(E)\\)로 정의된 부호측도를 생각하자. Jordan 분해의 양부분과 음부분에 대하여 \\(2\\nu^+([0,4])+\\nu^-([0,4])\\)를 구하여라.",
      "연속 밀도의 양부분 질량과 음부분 질량은 각각 \\(\\int_2^4(x-2)\\,dx=2\\), \\(\\int_0^2(2-x)\\,dx=2\\)이다. 원자 부분은 르베그 측도에 특이하므로 연속 부분과 상쇄되지 않는다. 따라서 양부분의 전체 질량은 \\(2+5=7\\), 음부분의 전체 질량은 \\(2+3=5\\)이다. 요구값은 \\(2\\cdot7+5=19\\)이다."
    ],
    "en": [
      "Let \\(m\\) be Lebesgue measure. Consider the signed measure \\(\\nu(E)=\\int_E(x-2)\\,dm(x)+5\\delta_1(E)-3\\delta_3(E)\\) on \\([0,4]\\). Using its Jordan decomposition, compute \\(2\\nu^+([0,4])+\\nu^-([0,4])\\).",
      "The positive and negative masses of the density part are \\(\\int_2^4(x-2)\\,dx=2\\) and \\(\\int_0^2(2-x)\\,dx=2\\), respectively. The atomic part is singular with respect to Lebesgue measure, so it does not cancel against the density part. Thus the positive mass is \\(2+5=7\\), and the negative mass is \\(2+3=5\\). The requested value is \\(2\\cdot7+5=19\\)."
    ]
  },
  "measure-bartle-01.ch08.q07": {
    "source": [
      "\\([0,1]\\)의 Borel 집합 위에서 \\(m\\)을 르베그 측도, \\(c\\)를 계수측도라 하자. \\(m\\ll c\\)이지만 c에 대한 m의 Radon–Nikodym 도함수가 존재하지 않는 이유를 가장 정확하게 설명한 것은?",
      "계수측도의 유일한 영집합은 공집합이므로 \\(m\\ll c\\)이다. 만약 음이 아닌 가측함수 f가 \\(m(E)=\\int_E f\\,dc\\)를 만족한다면, 모든 x에 대하여 \\(0=m(\\{x\\})=f(x)\\)이다. 그러면 전체 구간에서도 적분값은 0이 되어 모순이다. 계수측도 c는 비가산집합 위에서 시그마 유한하지 않으므로 표준 Radon–Nikodym 정리의 가정을 만족하지 않는다.",
      "계수측도는 양측도가 아니기 때문이다.",
      "르베그 측도는 유한측도가 아니기 때문이다.",
      "계수측도는 시그마 유한하지 않으며, 한원소 집합에서의 적분 조건이 모든 점에서 도함수를 0으로 강제하기 때문이다.",
      "절대연속성과 상호 특이성이 동시에 성립하기 때문이다."
    ],
    "en": [
      "On the Borel subsets of \\([0,1]\\), let \\(m\\) be Lebesgue measure and \\(c\\) counting measure. Although \\(m\\ll c\\), no Radon–Nikodym derivative of m with respect to c exists. Which statement best explains why?",
      "The only c-null set is the empty set, so \\(m\\ll c\\). If a nonnegative measurable function f satisfied \\(m(E)=\\int_E f\\,dc\\), then \\(0=m(\\{x\\})=f(x)\\) for every x. Its integral over the entire interval would therefore be zero, a contradiction. Counting measure on an uncountable set is not sigma-finite, so the hypotheses of the standard Radon–Nikodym theorem are not satisfied.",
      "Counting measure is not a positive measure.",
      "Lebesgue measure is not finite.",
      "Counting measure is not sigma-finite, and the integral identities on singletons force the derivative to vanish at every point.",
      "Absolute continuity and mutual singularity hold simultaneously."
    ]
  },
  "measure-bartle-01.ch08.q08": {
    "source": [
      "유한 부호측도 \\(\\nu\\)에 대하여 \\(\\nu(X)=-4\\), \\(|\\nu|(X)=18\\)이다. 유한 양측도 \\(\\alpha,\\beta\\)가 \\(\\nu=\\alpha-\\beta\\), \\(\\alpha(X)+\\beta(X)=26\\)을 만족한다. 양측도 \\(\\gamma\\)를 \\(\\alpha=\\nu^++\\gamma\\), \\(\\beta=\\nu^-+\\gamma\\)로 정의할 때 \\(\\gamma(X)\\)를 구하여라.",
      "Jordan 분해의 최소성에 의해 \\(\\nu^+\\leq\\alpha\\), \\(\\nu^-\\leq\\beta\\)이다. 두 차이는 \\(\\alpha-\\beta=\\nu^+-\\nu^-\\)에 의해 같은 양측도 \\(\\gamma\\)가 된다. 따라서 \\(26=\\alpha(X)+\\beta(X)=|\\nu|(X)+2\\gamma(X)=18+2\\gamma(X)\\)이다. 그러므로 \\(\\gamma(X)=4\\)이다."
    ],
    "en": [
      "A finite signed measure \\(\\nu\\) satisfies \\(\\nu(X)=-4\\) and \\(|\\nu|(X)=18\\). Finite positive measures \\(\\alpha,\\beta\\) satisfy \\(\\nu=\\alpha-\\beta\\) and \\(\\alpha(X)+\\beta(X)=26\\). Let \\(\\gamma\\) be the positive measure determined by \\(\\alpha=\\nu^++\\gamma\\) and \\(\\beta=\\nu^-+\\gamma\\). Compute \\(\\gamma(X)\\).",
      "Minimality of the Jordan decomposition gives \\(\\nu^+\\leq\\alpha\\) and \\(\\nu^-\\leq\\beta\\). Since \\(\\alpha-\\beta=\\nu^+-\\nu^-\\), the two differences define the same positive measure \\(\\gamma\\). Consequently, \\(26=\\alpha(X)+\\beta(X)=|\\nu|(X)+2\\gamma(X)=18+2\\gamma(X)\\), so \\(\\gamma(X)=4\\)."
    ]
  },
  "measure-bartle-01.ch08.q09": {
    "source": [
      "유한 양측도 \\(\\mu,\\lambda\\)에 대하여 \\(\\rho=\\mu+\\lambda\\), \\(f=d\\mu/d\\rho\\), \\(g=d\\lambda/d\\rho\\)라 하자. \\(A=\\{g>0\\}\\), \\(B=\\{g=0\\}\\)로 놓을 때, \\(\\lambda\\)에 대한 \\(\\mu\\)의 Lebesgue 분해와 절대연속 부분의 Radon–Nikodym 도함수를 올바르게 나타낸 것은? 여기서 \\(\\mu|_A(E)=\\mu(E\\cap A)\\)이다.",
      "\\(\\lambda(B)=0\\)이므로 \\(\\mu|_B\\)는 \\(\\lambda\\)에 특이하다. \\(\\lambda(E)=0\\)이면 \\(E\\cap A\\)는 \\(\\rho\\)-영집합이므로 \\(\\mu|_A\\ll\\lambda\\)이다. \\(E\\subseteq A\\)에서는 \\(\\int_E (f/g)\\,d\\lambda=\\int_E f\\,d\\rho\\)가 성립하므로 도함수는 \\(A\\)에서 \\(f/g\\)이고, \\(\\lambda\\)-영집합 \\(B\\)에서의 값은 임의로 정할 수 있다.",
      "\\(\\mu_a=\\mu|_B,\\ \\mu_s=\\mu|_A\\), 도함수는 B에서 f이다.",
      "\\(\\mu_a=\\mu|_A,\\ \\mu_s=\\mu|_B\\), 도함수는 A에서 \\(f/g\\)이다.",
      "\\(\\mu_a=\\mu|_A,\\ \\mu_s=\\mu|_B\\), 도함수는 A에서 f이다.",
      "\\(\\mu_a=\\mu,\\ \\mu_s=0\\), 도함수는 \\(f+g\\)이다."
    ],
    "en": [
      "For finite positive measures \\(\\mu,\\lambda\\), let \\(\\rho=\\mu+\\lambda\\), \\(f=d\\mu/d\\rho\\), and \\(g=d\\lambda/d\\rho\\). Set \\(A=\\{g>0\\}\\) and \\(B=\\{g=0\\}\\). Which statement correctly describes the Lebesgue decomposition of \\(\\mu\\) relative to \\(\\lambda\\) and the Radon–Nikodym derivative of its absolutely continuous part? Here \\(\\mu|_A(E)=\\mu(E\\cap A)\\).",
      "Since \\(\\lambda(B)=0\\), the restriction \\(\\mu|_B\\) is singular with respect to \\(\\lambda\\). If \\(\\lambda(E)=0\\), then \\(E\\cap A\\) is \\(\\rho\\)-null, proving \\(\\mu|_A\\ll\\lambda\\). For \\(E\\subseteq A\\), \\(\\int_E(f/g)\\,d\\lambda=\\int_E f\\,d\\rho\\), so the derivative is \\(f/g\\) on \\(A\\); its value on the \\(\\lambda\\)-null set \\(B\\) is immaterial.",
      "\\(\\mu_a=\\mu|_B,\\ \\mu_s=\\mu|_A\\), with derivative f on B.",
      "\\(\\mu_a=\\mu|_A,\\ \\mu_s=\\mu|_B\\), with derivative \\(f/g\\) on A.",
      "\\(\\mu_a=\\mu|_A,\\ \\mu_s=\\mu|_B\\), with derivative f on A.",
      "\\(\\mu_a=\\mu,\\ \\mu_s=0\\), with derivative \\(f+g\\)."
    ]
  },
  "measure-bartle-01.ch09.q01": {
    "source": [
      "\\(X=\\{1,2,3,4\\}\\) 위의 대수 \\(\\mathcal A=\\{\\varnothing,\\{1,2\\},\\{3,4\\},X\\}\\)에서 \\(p(\\varnothing)=0\\), \\(p(\\{1,2\\})=3\\), \\(p(\\{3,4\\})=5\\), \\(p(X)=t\\)이다. p가 전측도가 되기 위한 t의 값은?",
      "두 비어 있지 않은 진부분집합은 서로소이고 합집합이 X이다. 따라서 가법성에 의해 \\(t=3+5=8\\)이어야 한다. 이 유한 대수에서 서로소인 비어 있지 않은 집합의 개수는 유한하므로 유한 가법성이 가산 가법성을 보장한다.",
      "3",
      "5",
      "8",
      "15"
    ],
    "en": [
      "On the algebra \\(\\mathcal A=\\{\\varnothing,\\{1,2\\},\\{3,4\\},X\\}\\), where \\(X=\\{1,2,3,4\\}\\), define \\(p(\\varnothing)=0\\), \\(p(\\{1,2\\})=3\\), \\(p(\\{3,4\\})=5\\), and \\(p(X)=t\\). What value of t makes p a premeasure?",
      "The two nonempty proper subsets are disjoint and have union X. Additivity therefore requires \\(t=3+5=8\\). Since any disjoint family of nonempty sets in this finite algebra is finite, finite additivity guarantees countable additivity.",
      "3",
      "5",
      "8",
      "15"
    ]
  },
  "measure-bartle-01.ch09.q02": {
    "source": [
      "\\(X=\\{a,b,c,d\\}\\)를 두 원자 \\(A=\\{a,b\\}\\), \\(B=\\{c,d\\}\\)로 분할한다. 이 분할이 생성하는 대수 위의 전측도 p가 \\(p(A)=4\\), \\(p(B)=7\\)을 만족한다. p로부터 가산 덮개를 이용해 생성한 외측도 \\(p^*\\)에 대하여 \\(p^*(\\{a,d\\})\\)를 구하여라.",
      "대수의 모든 집합은 A와 B의 합집합이다. a를 덮으려면 A가 포함되어야 하고 d를 덮으려면 B가 포함되어야 한다. 따라서 모든 대수 집합 덮개의 비용은 적어도 \\(4+7=11\\)이다. X 자체로 덮으면 이 비용을 달성하므로 외측도는 11이다."
    ],
    "en": [
      "Partition \\(X=\\{a,b,c,d\\}\\) into two atoms \\(A=\\{a,b\\}\\) and \\(B=\\{c,d\\}\\). A premeasure p on the algebra generated by this partition satisfies \\(p(A)=4\\) and \\(p(B)=7\\). Let \\(p^*\\) be the outer measure generated from p using countable covers. Compute \\(p^*(\\{a,d\\})\\).",
      "Every set in the algebra is a union of A and B. Covering a requires including A, and covering d requires including B. Thus every cover by algebra sets has cost at least \\(4+7=11\\). The cover consisting of X alone attains this cost, so the outer measure is 11."
    ]
  },
  "measure-bartle-01.ch09.q03": {
    "source": [
      "\\(X=\\{a,b,c\\}\\)에서 외측도 \\(\\eta^*\\)를 \\(\\eta^*(\\varnothing)=0\\), 비어 있지 않은 모든 E에 대하여 \\(\\eta^*(E)=1\\)로 정의한다. Carathéodory 가측집합 전체는?",
      "공집합과 X는 항상 Carathéodory 가측이다. 비어 있지 않은 진부분집합 E에 대해서는 시험집합 T=X를 택하면 \\(\\eta^*(X)=1\\)이지만 \\(\\eta^*(X\\cap E)+\\eta^*(X\\setminus E)=2\\)이다. 따라서 다른 가측집합은 없다.",
      "X의 모든 부분집합",
      "\\(\\{\\varnothing,X\\}\\)",
      "공집합과 모든 한원소 집합",
      "공집합과 모든 두원소 집합"
    ],
    "en": [
      "On \\(X=\\{a,b,c\\}\\), define the outer measure \\(\\eta^*\\) by \\(\\eta^*(\\varnothing)=0\\) and \\(\\eta^*(E)=1\\) for every nonempty E. What is the collection of all Carathéodory-measurable sets?",
      "The empty set and X are always Carathéodory measurable. For any nonempty proper subset E, choose the test set T=X. Then \\(\\eta^*(X)=1\\), whereas \\(\\eta^*(X\\cap E)+\\eta^*(X\\setminus E)=2\\). Hence no other sets are measurable.",
      "All subsets of X",
      "\\(\\{\\varnothing,X\\}\\)",
      "The empty set and all singletons",
      "The empty set and all two-element subsets"
    ]
  },
  "measure-bartle-01.ch09.q04": {
    "source": [
      "\\(\\mathbb R\\)의 유계 반열린 구간 \\((a,b]\\) 및 공집합으로 이루어진 준환 위에서 \\(p((a,b])=F(b)-F(a)\\)로 정의한다. 다음 중 이 구간값이 Borel 측도를 생성하도록 보장하는 F는?",
      "증가하고 우연속인 함수는 Lebesgue–Stieltjes 측도를 생성한다. \\(F(x)=x^3\\)은 증가하고 연속이다. \\(-x\\)는 감소하고, \\(x^2\\)는 실수 전체에서 증가하지 않는다. 마지막 함수는 0에서 우연속이 아니며 \\((0,1/n]\\)의 질량이 항상 1이어서 위에서의 연속성을 위반한다.",
      "\\(F(x)=-x\\)",
      "\\(F(x)=x^2\\)",
      "\\(F(x)=x^3\\)",
      "\\(x\\le 0\\)이면 \\(F(x)=0\\), \\(x>0\\)이면 \\(F(x)=1\\)"
    ],
    "en": [
      "On the semiring consisting of bounded half-open intervals \\((a,b]\\) in \\(\\mathbb R\\) and the empty set, define \\(p((a,b])=F(b)-F(a)\\). Which choice of F guarantees that these interval values generate a Borel measure?",
      "A nondecreasing, right-continuous function generates a Lebesgue–Stieltjes measure. The function \\(F(x)=x^3\\) is increasing and continuous. The function \\(-x\\) is decreasing, while \\(x^2\\) is not nondecreasing on the entire real line. The last function is not right-continuous at zero: every interval \\((0,1/n]\\) has mass 1, contradicting continuity from above.",
      "\\(F(x)=-x\\)",
      "\\(F(x)=x^2\\)",
      "\\(F(x)=x^3\\)",
      "\\(F(x)=0\\) if \\(x\\leq0\\), and \\(F(x)=1\\) if \\(x>0\\)"
    ]
  },
  "measure-bartle-01.ch09.q05": {
    "source": [
      "외측도 \\(\\mu^*\\)에 대하여 \\(\\mu^*(N)=0\\)이면 N의 모든 부분집합은 Carathéodory 가측이다.",
      "임의의 \\(E\\subseteq N\\)에 대하여 단조성으로 \\(\\mu^*(E)=0\\)이다. 임의의 시험집합 T에 대하여 \\(\\mu^*(T\\cap E)=0\\)이고, 단조성과 가산 준가법성을 함께 적용하면 \\(\\mu^*(T)=\\mu^*(T\\setminus E)\\)이다. 따라서 Carathéodory 가측성 조건이 성립한다.",
      "참",
      "거짓"
    ],
    "en": [
      "For an outer measure \\(\\mu^*\\), if \\(\\mu^*(N)=0\\), then every subset of N is Carathéodory measurable.",
      "For any \\(E\\subseteq N\\), monotonicity gives \\(\\mu^*(E)=0\\). For every test set T, we have \\(\\mu^*(T\\cap E)=0\\). Combining monotonicity with countable subadditivity gives \\(\\mu^*(T)=\\mu^*(T\\setminus E)\\). Thus the Carathéodory measurability criterion holds.",
      "True",
      "False"
    ]
  },
  "measure-bartle-01.ch09.q06": {
    "source": [
      "\\(\\mathbb N\\) 위의 유한-여유한 대수에서 유한집합에는 0, 여유한집합에는 1을 부여하는 함수 p를 정의한다. 이 함수를 멱집합 전체의 가산 가법적 확률측도로 확장할 수 있는지에 대한 올바른 판정은?",
      "p는 유한 가법적이지만 전측도가 아니다. 모든 한원소 집합의 값이 0이고 이들의 서로소 가산 합집합은 자연수 전체이다. 가산 가법적인 확장이 존재한다면 전체 질량은 0이어야 하지만 p는 전체에 1을 부여한다. 따라서 확장은 불가능하다.",
      "유한 가법성이 있으므로 유일하게 확장된다.",
      "p가 유한측도 값을 가지므로 확장되지만 유일하지 않다.",
      "멱집합이 시그마 대수이므로 자동으로 확장된다.",
      "p가 전측도가 아니므로 가산 가법적인 확장은 존재하지 않는다."
    ],
    "en": [
      "On the finite-cofinite algebra of \\(\\mathbb N\\), define p to be 0 on finite sets and 1 on cofinite sets. Which statement correctly determines whether p can be extended to a countably additive probability measure on the entire power set?",
      "The function p is finitely additive but is not a premeasure. Every singleton has value zero, and their disjoint countable union is the whole set of natural numbers. A countably additive extension would therefore assign mass zero to the entire space, contradicting the assigned mass of 1. Hence no such extension exists.",
      "Finite additivity guarantees a unique extension.",
      "Since p takes finite values, an extension exists but is not unique.",
      "An extension exists automatically because the power set is a sigma-algebra.",
      "No countably additive extension exists because p is not a premeasure."
    ]
  },
  "measure-bartle-01.ch09.q07": {
    "source": [
      "\\([0,1]\\) 위의 Borel 확률측도 \\(\\mu\\)가 모든 \\(0\\leq a<b\\leq1\\)에 대하여 \\(\\mu((a,b])=(b^2-a^2)/2\\)를 만족한다. \\(C=\\{0\\}\\cup(1/2,1]\\)라 할 때 \\(8\\mu(C)\\)를 구하여라.",
      "주어진 구간값에 의해 \\(\\mu((0,1])=1/2\\)이다. 전체 질량이 1이므로 \\(\\mu(\\{0\\})=1/2\\)가 강제된다. 또한 \\(\\mu((1/2,1])=(1-1/4)/2=3/8\\)이다. 두 집합은 서로소이므로 \\(\\mu(C)=1/2+3/8=7/8\\)이다. 따라서 요구값은 7이다. 실제로 \\(\\mu=\\tfrac12\\delta_0+xm\\)으로 이러한 측도를 구성할 수 있다."
    ],
    "en": [
      "A Borel probability measure \\(\\mu\\) on \\([0,1]\\) satisfies \\(\\mu((a,b])=(b^2-a^2)/2\\) for every \\(0\\leq a<b\\leq1\\). Let \\(C=\\{0\\}\\cup(1/2,1]\\). Compute \\(8\\mu(C)\\).",
      "The prescribed interval values give \\(\\mu((0,1])=1/2\\). Since the total mass is 1, necessarily \\(\\mu(\\{0\\})=1/2\\). Moreover, \\(\\mu((1/2,1])=(1-1/4)/2=3/8\\). The two sets are disjoint, so \\(\\mu(C)=1/2+3/8=7/8\\). The requested value is therefore 7. Such a measure indeed exists, namely \\(\\mu=\\tfrac12\\delta_0+xm\\)."
    ]
  },
  "measure-bartle-01.ch09.q08": {
    "source": [
      "\\(\\mathbb R\\) 위의 유계 반열린 구간들의 유한 합집합으로 이루어진 환에서 \\(p(\\varnothing)=0\\), 모든 비어 있지 않은 집합 E에 대하여 \\(p(E)=\\infty\\)로 정의한다. 이 전측도의 Borel 측도 확장이 유일하지 않음을 보이는 두 측도는?",
      "모든 비어 있지 않은 환의 원소는 양의 길이를 갖는 구간을 포함한다. 따라서 계수측도와 비어 있지 않은 모든 Borel 집합에 무한대의 질량을 부여하는 측도는 모두 p와 일치한다. 그러나 한원소 집합의 질량은 각각 1과 무한대이므로 서로 다르다. p는 시그마 유한하지 않으므로 표준 확장 유일성 정리의 가정을 만족하지 않는다.",
      "계수측도와 비어 있지 않은 모든 Borel 집합에 무한대의 질량을 부여하는 측도",
      "르베그 측도와 계수측도",
      "영측도와 르베그 측도",
      "르베그 측도와 그 두 배"
    ],
    "en": [
      "On the ring of finite unions of bounded half-open intervals in \\(\\mathbb R\\), define \\(p(\\varnothing)=0\\) and \\(p(E)=\\infty\\) for every nonempty E. Which pair of measures demonstrates that this premeasure does not have a unique Borel measure extension?",
      "Every nonempty member of the ring contains an interval of positive length. Both counting measure and the measure assigning infinite mass to every nonempty Borel set therefore agree with p. They differ on singletons, assigning masses 1 and infinity, respectively. Since p is not sigma-finite, the hypotheses of the standard uniqueness theorem for measure extensions are not satisfied.",
      "Counting measure and the measure assigning infinite mass to every nonempty Borel set",
      "Lebesgue measure and counting measure",
      "The zero measure and Lebesgue measure",
      "Lebesgue measure and twice Lebesgue measure"
    ]
  },
  "measure-bartle-01.ch09.q09": {
    "source": [
      "\\(X=\\{a,b,c,d,e,f\\}\\)에서 \\(A=\\{a,b\\}\\), \\(B=\\{c,d\\}\\), \\(C=\\{e,f\\}\\)를 원자로 갖는 대수를 생각하자. 전측도 p는 \\(p(A)=2\\), \\(p(B)=0\\), \\(p(C)=5\\)를 만족한다. p로부터 생성한 외측도에 관하여 Carathéodory 가측인 X의 부분집합은 모두 몇 개인가?",
      "양의 질량을 갖는 원자를 진부분집합으로 분할하면 그 원자 자체를 시험집합으로 택했을 때 카라테오도리 가측성 등식이 성립하지 않는다. 따라서 A와 C는 각각 전부 포함되거나 전부 제외되어야 한다. 반면 B는 외측도 0인 집합이므로 그 모든 부분집합을 자유롭게 포함할 수 있다. 이러한 조건을 만족하는 집합은 가측인 원자들의 합집합에 영집합의 부분집합을 더한 것이므로 실제로 가측이다. 따라서 개수는 \\(2\\cdot4\\cdot2=16\\)이다."
    ],
    "en": [
      "On \\(X=\\{a,b,c,d,e,f\\}\\), consider the algebra with atoms \\(A=\\{a,b\\}\\), \\(B=\\{c,d\\}\\), and \\(C=\\{e,f\\}\\). A premeasure p satisfies \\(p(A)=2\\), \\(p(B)=0\\), and \\(p(C)=5\\). How many subsets of X are Carathéodory measurable with respect to the outer measure generated by p?",
      "Splitting a positive-mass atom into two nonempty parts violates the Carathéodory equality when the atom itself is used as the test set. Thus each of A and C must be included entirely or excluded entirely. In contrast, B has outer measure zero, so any of its subsets may be included. Every set satisfying these conditions is measurable because it is a union of measurable atoms and a subset of a null set. The number is therefore \\(2\\cdot4\\cdot2=16\\)."
    ]
  }
});
