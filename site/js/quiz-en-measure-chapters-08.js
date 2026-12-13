// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "m08.folland.ch03.q01": {
    "source": [
      "\\(\\lambda\\)가 실수선의 Lebesgue 측도일 때 \\(\\nu=2\\lambda|_{[0,1]}-\\delta_0\\)의 특이 성분은?",
      "점질량은 Lebesgue 영집합에 집중되고 나머지는 절대연속이다.",
      "\\(2\\lambda|_{[0,1]}\\)",
      "\\(-\\delta_0\\)",
      "\\(\\delta_0\\)",
      "\\(0\\)"
    ],
    "en": [
      "Let \\(\\lambda\\) be Lebesgue measure on the real line. What is the singular component of \\(\\nu=2\\lambda|_{[0,1]}-\\delta_0\\)?",
      "The point mass is concentrated on a Lebesgue null set, and the remaining term is absolutely continuous.",
      "\\(2\\lambda|_{[0,1]}\\)",
      "\\(-\\delta_0\\)",
      "\\(\\delta_0\\)",
      "\\(0\\)"
    ]
  },
  "m08.folland.ch03.q02": {
    "source": [
      "\\(f=\\mathbf1_{(0,2)}\\)의 대칭 구간 평균은 \\(x=2\\)에서 반경이 0으로 갈 때 어디로 수렴하는가?",
      "반경이 2보다 작으면 구간의 정확히 절반에서 함수값이 1이다.",
      "0",
      "1",
      "\\(1/2\\)",
      "극한 없음"
    ],
    "en": [
      "What is the limit of the symmetric interval averages of \\(f=\\mathbf1_{(0,2)}\\) at \\(x=2\\) as the radius tends to zero?",
      "For radii smaller than 2, the function equals 1 on exactly half the interval.",
      "0",
      "1",
      "\\(1/2\\)",
      "No limit"
    ]
  },
  "m08.folland.ch03.q03": {
    "source": [
      "\\([0,2]\\)에서 \\(\\nu=f\\,dx\\)이고 \\(f\\)가 \\([0,1)\\)과 \\([1,2]\\) 위에서 각각 상수이다. \\(\\nu([0,2])=3\\), \\(\\nu([0,1))=5\\)일 때 \\(f\\)의 \\([1,2]\\) 위 상숫값을 정수로 입력하라.",
      "가법성에 의해 \\(\\nu([1,2])=3-5=-2\\)이다. 구간 길이가 1이고 \\(f\\)가 상수이므로 그 값은 \\(-2\\)이다."
    ],
    "en": [
      "On \\([0,2]\\), let \\(\\nu=f\\,dx\\), where \\(f\\) is constant on each of \\([0,1)\\) and \\([1,2]\\). If \\(\\nu([0,2])=3\\) and \\(\\nu([0,1))=5\\), enter the constant value of \\(f\\) on \\([1,2]\\) as an integer.",
      "Additivity gives \\(\\nu([1,2])=3-5=-2\\). Since the interval has length 1 and \\(f\\) is constant there, its value is \\(-2\\)."
    ]
  },
  "m08.folland.ch03.q04": {
    "source": [
      "\\((r_n)\\)이 유리수의 열거이고 \\(\\mu=\\sum_{n=1}^{\\infty}2^{-n}\\delta_{r_n}\\)이다. Lebesgue 거의 모든 점에서 대칭 구간 밀도 \\(\\lim_{r\\downarrow0}\\mu((x-r,x+r))/(2r)\\)는?",
      "지지는 실수선 전체이지만 측도는 가산 영집합에 집중된다. 측도 미분정리에 의해 밀도는 거의 모든 점에서 0이다.",
      "0",
      "1",
      "무한대",
      "거의 모든 점에서 존재하지 않음"
    ],
    "en": [
      "Let \\((r_n)\\) enumerate the rationals and \\(\\mu=\\sum_{n=1}^{\\infty}2^{-n}\\delta_{r_n}\\). What is the symmetric interval density \\(\\lim_{r\\downarrow0}\\mu((x-r,x+r))/(2r)\\) at Lebesgue-almost every point?",
      "Although the support is the entire real line, the measure is concentrated on a countable null set. The differentiation theorem for measures gives density zero almost everywhere.",
      "0",
      "1",
      "Infinity",
      "Does not exist almost everywhere"
    ]
  },
  "m08.folland.ch03.q05": {
    "source": [
      "\\(f(x)=6\\mathbf1_{[-1,1]}(x)\\)일 때, 중심 Hardy–Littlewood 최대함수의 값 \\(Mf(2)\\)를 정수로 입력하라.",
      "중심이 2인 평균은 \\(r\\le1\\)에서 0, \\(1<r\\le3\\)에서 \\(3(r-1)/r\\), \\(r\\ge3\\)에서 \\(6/r\\)이다. 가운데 식은 증가하고 마지막 식은 감소하므로 최댓값은 \\(r=3\\)에서 2이다."
    ],
    "en": [
      "Let \\(f(x)=6\\mathbf1_{[-1,1]}(x)\\). Enter the value \\(Mf(2)\\) of the centered Hardy–Littlewood maximal function as an integer.",
      "The centered average is zero for \\(r\\le1\\), equals \\(3(r-1)/r\\) for \\(1<r\\le3\\), and equals \\(6/r\\) for \\(r\\ge3\\). The middle expression increases and the last decreases, so the maximum occurs at \\(r=3\\) and equals 2."
    ]
  },
  "m08.folland.ch03.q06": {
    "source": [
      "\\([0,1]\\)에서 \\(d\\mu=(1+x)\\,dx\\), \\(d\\nu=(1-x^2)\\,dx\\)일 때 Radon–Nikodym 도함수 \\(d\\nu/d\\mu\\)는 \\(\\mu\\) 거의 모든 점에서 무엇인가?",
      "\\(1+x>0\\)이므로 두 Lebesgue 밀도의 비를 취하면 \\((1-x^2)/(1+x)=1-x\\)이다.",
      "\\(1-x^2\\)",
      "\\(1+x\\)",
      "\\(1-x\\)",
      "\\(1\\)"
    ],
    "en": [
      "On \\([0,1]\\), let \\(d\\mu=(1+x)\\,dx\\) and \\(d\\nu=(1-x^2)\\,dx\\). What is the Radon–Nikodym derivative \\(d\\nu/d\\mu\\) at \\(\\mu\\)-almost every point?",
      "Since \\(1+x>0\\), divide the two Lebesgue densities to get \\((1-x^2)/(1+x)=1-x\\).",
      "\\(1-x^2\\)",
      "\\(1+x\\)",
      "\\(1-x\\)",
      "\\(1\\)"
    ]
  },
  "m08.folland.ch03.q07": {
    "source": [
      "\\(f\\in L^1(\\mathbb R)\\)이고 \\(f\\ge0\\)이다. \\(Mf\\)가 적분 가능하다는 추가 조건으로부터 무엇을 결론 내릴 수 있는가?",
      "어떤 유계 구간에 양의 질량이 있으면 멀리 있는 점에서 그 구간을 포함하는 중심 구간 평균은 거리의 역수에 비례하는 하한을 갖는다. 이는 적분 불가능하므로 함수는 거의 어디서나 0이다.",
      "\\(f\\)의 적분이 2이다.",
      "\\(f\\)가 거의 모든 점에서 0이다.",
      "\\(f\\)의 적분이 1이다.",
      "\\(f\\)는 거의 모든 점에서 양수이다."
    ],
    "en": [
      "Let \\(f\\in L^1(\\mathbb R)\\) be nonnegative. What follows from the additional assumption that its centered maximal function \\(Mf\\) is integrable?",
      "If a bounded interval has positive mass, centered intervals containing it give a lower bound proportional to reciprocal distance at distant points. This is not integrable, so the function is zero almost everywhere.",
      "The integral of \\(f\\) is 2.",
      "\\(f\\) is zero almost everywhere.",
      "The integral of \\(f\\) is 1.",
      "\\(f\\) is positive almost everywhere."
    ]
  },
  "m08.folland.ch03.q08": {
    "source": [
      "\\(\\nu= x\\,dx|_{[0,4]}+5\\delta_2\\)이다. \\(F(t)=\\nu([0,t])\\)로 두면 \\(\\nu([0,4])-\\int_0^4 F^{\\prime}(t)\\,dt\\)는 얼마인가? 도함수는 거의 모든 점에서 취한다. 정수로 입력하라.",
      "전체 질량은 13이고 거의 모든 점에서 도함수는 \\(t\\)이므로 적분은 8이다. 차이는 5이다."
    ],
    "en": [
      "Let \\(\\nu=x\\,dx|_{[0,4]}+5\\delta_2\\) and \\(F(t)=\\nu([0,t])\\). Find \\(\\nu([0,4])-\\int_0^4 F^{\\prime}(t)\\,dt\\), taking the derivative almost everywhere. Enter an integer.",
      "The total mass is 13, and the derivative equals \\(t\\) almost everywhere, giving integral 8. The difference is 5."
    ]
  },
  "m08.folland.ch03.q09": {
    "source": [
      "유한 양의 실수선의 Borel 측도 \\(\\mu\\)의 누적함수가 연속이고 도함수가 Lebesgue 거의 모든 점에서 0이면 \\(\\mu=0\\)이다.",
      "Cantor 확률측도의 누적함수는 연속이며 거의 모든 점에서 도함수가 0이지만 전체 질량은 1이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If the cumulative distribution function of a finite positive Borel measure on the real line \\(\\mu\\) is continuous and has derivative zero Lebesgue-almost everywhere, then \\(\\mu=0\\).",
      "The Cantor probability measure has a continuous cumulative function with derivative zero almost everywhere, yet total mass 1.",
      "True",
      "False"
    ]
  },
  "m08.folland.ch10.q01": {
    "source": [
      "사건 \\(A_n\\)에 대해 \\(P(A_n)=2^{-n}\\)이다. 독립성을 가정하지 않을 때 반드시 성립하는 것은?",
      "확률의 합이 유한하므로 제1 Borel–Cantelli 보조정리를 적용한다.",
      "\\(P(\\limsup A_n)=0\\)",
      "\\(P(\\limsup A_n)=1\\)",
      "사건들이 독립이다.",
      "모든 사건이 서로소이다."
    ],
    "en": [
      "Events \\(A_n\\) satisfy \\(P(A_n)=2^{-n}\\). What must hold without assuming independence?",
      "The sum of probabilities is finite, so the first Borel–Cantelli lemma applies.",
      "\\(P(\\limsup A_n)=0\\)",
      "\\(P(\\limsup A_n)=1\\)",
      "The events are independent.",
      "All events are pairwise disjoint."
    ]
  },
  "m08.folland.ch10.q02": {
    "source": [
      "공정한 동전을 두 번 독립적으로 던진다. \\(X\\)는 첫 번째 던지기의 앞면 지시변수이고 \\(S\\)는 두 번 던져 나온 앞면 개수이다. 조건부 기댓값 \\(\\mathbb E[X\\mid S]\\)는 무엇인가?",
      "앞면 개수 \\(S\\)를 고정해도 두 던지기는 대칭이므로 두 앞면 지시변수의 조건부 기댓값은 같다. 합의 조건부 기댓값은 \\(S\\)이므로 각각 \\(S/2\\)이다.",
      "\\(1/2\\)",
      "\\(X\\)",
      "\\(S/2\\)",
      "\\(S\\)"
    ],
    "en": [
      "Toss a fair coin twice independently. Let \\(X\\) be the indicator of heads on the first toss and \\(S\\) the total number of heads. What is the conditional expectation \\(\\mathbb E[X\\mid S]\\)?",
      "Conditional on \\(S\\), the tosses remain symmetric, so the two heads indicators have equal conditional expectations. Their sum has conditional expectation \\(S\\), so each is \\(S/2\\).",
      "\\(1/2\\)",
      "\\(X\\)",
      "\\(S/2\\)",
      "\\(S\\)"
    ]
  },
  "m08.folland.ch10.q03": {
    "source": [
      "확률변수 \\(X\\)는 1과 3을 각각 확률 \\(1/2\\)로 취한다. \\(Y=X^2\\)라 할 때 공분산 \\(\\operatorname{Cov}(X,Y)\\)를 정수로 입력하라.",
      "\\(\\mathbb E[X]=2\\), \\(\\mathbb E[Y]=5\\), \\(\\mathbb E[XY]=(1+27)/2=14\\)이므로 공분산은 \\(14-2\\cdot5=4\\)이다."
    ],
    "en": [
      "A random variable \\(X\\) takes the values 1 and 3, each with probability \\(1/2\\). Let \\(Y=X^2\\). Enter the covariance \\(\\operatorname{Cov}(X,Y)\\) as an integer.",
      "We have \\(\\mathbb E[X]=2\\), \\(\\mathbb E[Y]=5\\), and \\(\\mathbb E[XY]=(1+27)/2=14\\), so the covariance is \\(14-2\\cdot5=4\\)."
    ]
  },
  "m08.folland.ch10.q04": {
    "source": [
      "독립 동일분포인 \\(X_n\\)이 평균 3, 분산 4를 갖는다. 표본평균의 거의 확실한 극한은?",
      "유한 분산은 적분 가능성을 보장하고 강대수의 법칙을 적용하면 평균 3이다.",
      "0",
      "3",
      "4",
      "존재하지 않음"
    ],
    "en": [
      "Independent identically distributed variables \\(X_n\\) have mean 3 and variance 4. What is the almost sure limit of their sample means?",
      "Finite variance ensures integrability, and the strong law of large numbers gives the mean 3.",
      "0",
      "3",
      "4",
      "Does not exist"
    ]
  },
  "m08.folland.ch10.q05": {
    "source": [
      "항아리 A에는 빨간 공 1개와 파란 공 3개, 항아리 B에는 빨간 공 3개와 파란 공 1개가 들어 있다. A를 확률 \\(1/3\\), B를 확률 \\(2/3\\)로 골라 선택된 항아리에서 공 하나를 균등하게 뽑는다. \\(12P(\\text{red})\\)를 정수로 입력하라. 여기서 red는 빨간 공을 뽑는 사건이다.",
      "전확률 공식으로 빨간 공을 뽑을 확률은 \\((1/3)(1/4)+(2/3)(3/4)=7/12\\)이다."
    ],
    "en": [
      "Urn A contains one red ball and three blue balls; urn B contains three red balls and one blue ball. Choose A with probability \\(1/3\\) or B with probability \\(2/3\\), then draw uniformly from the chosen urn. Enter \\(12P(\\text{red})\\) as an integer.",
      "The law of total probability gives \\(P(\\text{red})=(1/3)(1/4)+(2/3)(3/4)=7/12\\)."
    ]
  },
  "m08.folland.ch10.q06": {
    "source": [
      "\\(B_n\\)이 독립이고 \\(P(B_n)=2^{-n}\\)이다. 사건열 \\(A_j\\)를 각 \\(B_n\\)을 연속해서 \\(2^n\\)번 반복하여 만든다. \\(\\sum_j P(A_j)\\)와 \\(P(\\limsup_j A_j)\\)의 조합은?",
      "각 블록의 확률 합은 \\(2^n2^{-n}=1\\)이므로 전체 합은 발산한다. 그러나 원래 사건의 확률 합은 유한하여 제1 Borel–Cantelli 보조정리에 의해 거의 확실히 유한 개의 블록만 발생한다. 각 블록의 길이는 유한하므로 limsup 확률은 0이다.",
      "유한, 0",
      "유한, 1",
      "무한, 0",
      "무한, 1"
    ],
    "en": [
      "Let \\(B_n\\) be independent with \\(P(B_n)=2^{-n}\\). Form the sequence \\(A_j\\) by repeating each \\(B_n\\) consecutively \\(2^n\\) times. Which pair gives \\(\\sum_j P(A_j)\\) and \\(P(\\limsup_j A_j)\\)?",
      "Each block contributes \\(2^n2^{-n}=1\\), so the total sum diverges. However, the original probabilities are summable, so by the first Borel–Cantelli lemma only finitely many blocks occur almost surely. Each block has finite length, hence the limsup probability is zero.",
      "Finite, 0",
      "Finite, 1",
      "Infinite, 0",
      "Infinite, 1"
    ]
  },
  "m08.folland.ch10.q07": {
    "source": [
      "\\(X_n\\)이 서로 독립인 표준정규 확률변수들이다. 옳은 것은?",
      "분포는 일정하다. 그러나 독립인 두 항의 차이는 분산 2인 정규분포이므로 확률수렴에 필요한 확률 Cauchy 조건을 만족하지 않는다.",
      "0으로 분포수렴한다.",
      "0으로 확률수렴한다.",
      "어떤 확률변수로 거의 확실히 수렴한다.",
      "표준정규분포로 분포수렴하지만 어떤 확률변수로도 확률수렴하지 않는다."
    ],
    "en": [
      "Let \\(X_n\\) be mutually independent standard normal variables. Which statement is correct?",
      "The distributions are constant. However, the difference of two distinct terms is normal with variance 2, violating the Cauchy-in-probability condition necessary for convergence in probability.",
      "It converges in distribution to zero.",
      "It converges in probability to zero.",
      "It converges almost surely to some random variable.",
      "It converges in distribution to the standard normal law but not in probability to any random variable."
    ]
  },
  "m08.folland.ch10.q08": {
    "source": [
      "독립인 공정한 부호변수 \\(X,Y\\)가 각각 \\(\\pm1\\)을 취하고 \\(Z=XY\\)이다. 세 쌍 \\((X,Y),(X,Z),(Y,Z)\\) 중 독립인 쌍의 수에 \\(8P(X=Y=Z=1)\\)을 더한 값을 구하라. 정수로 입력하라.",
      "네 등확률 결과를 열거하면 각 쌍은 네 부호 조합을 한 번씩 취하므로 세 쌍 모두 독립이다. 세 변수가 모두 1인 결과는 하나이므로 \\(3+8/4=5\\)이다."
    ],
    "en": [
      "Let independent fair sign variables \\(X,Y\\) take values \\(\\pm1\\), and set \\(Z=XY\\). Add the number of independent pairs among \\((X,Y),(X,Z),(Y,Z)\\) to \\(8P(X=Y=Z=1)\\). Enter an integer.",
      "Enumerating the four equally likely outcomes shows that each pair takes each sign combination once, so all three pairs are independent. Exactly one outcome has all three signs equal to 1, giving \\(3+8/4=5\\)."
    ]
  },
  "m08.folland.ch10.q09": {
    "source": [
      "서로 독립인 사건 \\(A_n\\)에 대해 \\(P(A_n)=1/(n+1)\\)이면, 거의 확실히 \\(A_n\\)은 무한히 많은 \\(n\\)에서 발생하고 무한히 많은 \\(n\\)에서 발생하지 않는다.",
      "원래 사건과 여사건의 확률 합은 각각 발산하며 두 사건열은 각각 독립이다. 제2 Borel–Cantelli 보조정리를 각각 적용한 두 확률 1 사건의 교집합도 확률 1이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If mutually independent events \\(A_n\\) satisfy \\(P(A_n)=1/(n+1)\\), then almost surely infinitely many occur and infinitely many fail to occur.",
      "The sums of probabilities of the events and their complements both diverge, and each sequence is mutually independent. Applying the second Borel–Cantelli lemma to both gives two probability-one events whose intersection also has probability one.",
      "True",
      "False"
    ]
  }
});
