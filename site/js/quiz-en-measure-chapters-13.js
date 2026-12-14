// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "me13.axler.ch04.q01": {
    "source": [
      "실수 전체에서 \\(f(x)=|x|\\)의 0에서의 대칭 차분 몫의 극한과 보통 양측 미분계수는?",
      "대칭 몫은 항상 0이지만 좌우 미분계수는 -1과 1이다.",
      "둘 다 0",
      "0, 미존재",
      "미존재, 0",
      "둘 다 미존재"
    ],
    "en": [
      "For \\(f(x)=|x|\\) on the real line, what are the symmetric difference quotient limit and the ordinary two-sided derivative at zero?",
      "The symmetric quotient is always zero, but the left and right derivatives are -1 and 1.",
      "Both zero",
      "Zero, nonexistent",
      "Nonexistent, zero",
      "Both nonexistent"
    ]
  },
  "me13.axler.ch04.q02": {
    "source": [
      "구간 [0,1]에서 칸토어 함수의 거의 모든 점에서의 보통 미분계수와 절대연속성은?",
      "칸토어 집합 밖에서 국소 상수이고 그 집합은 영측도이다. 절대연속이라면 미분계수의 적분으로 복원되어 상수여야 한다.",
      "1, 절대연속",
      "0, 절대연속",
      "0, 절대연속 아님",
      "거의 어디서나 미분 불가"
    ],
    "en": [
      "For the Cantor function on [0,1], what are its ordinary derivative almost everywhere and its absolute continuity status?",
      "It is locally constant off the null Cantor set. Absolute continuity would recover it by integrating its derivative, forcing it to be constant.",
      "1, absolutely continuous",
      "0, absolutely continuous",
      "0, not absolutely continuous",
      "Not differentiable almost everywhere"
    ]
  },
  "me13.axler.ch04.q03": {
    "source": [
      "중심 최대함수를 \\(Mf(x)=\\sup_{r>0}(2r)^{-1}\\int_{x-r}^{x+r}|f(t)|dt\\)로 정의한다. \\(f=\\mathbf1_{[2,4]}\\)일 때 \\(Mf(0)\\)은?",
      "반지름 2까지 0, 2와 4 사이에서는 (r-2)/(2r)로 증가하고 이후 1/r로 감소한다.",
      "1/2",
      "1/3",
      "1/6",
      "1/4"
    ],
    "en": [
      "Define the centered maximal function by \\(Mf(x)=\\sup_{r>0}(2r)^{-1}\\int_{x-r}^{x+r}|f(t)|dt\\). For \\(f=\\mathbf1_{[2,4]}\\), find \\(Mf(0)\\).",
      "The average is zero up to radius 2, increases as (r-2)/(2r) up to 4, and then decreases as 1/r.",
      "1/2",
      "1/3",
      "1/6",
      "1/4"
    ]
  },
  "me13.axler.ch04.q04": {
    "source": [
      "함수 \\(F(x)=\\int_0^x(3t^2+2)dt\\)의 2에서의 보통 미분계수를 구하라. 답은 정수로 입력하라.",
      "연속 피적분함수에 대한 기본정리로 12+2=14이다."
    ],
    "en": [
      "Find the ordinary derivative at 2 of \\(F(x)=\\int_0^x(3t^2+2)dt\\). Enter an integer.",
      "The fundamental theorem for continuous integrands gives 12+2=14."
    ]
  },
  "me13.axler.ch04.q05": {
    "source": [
      "[0,1]에서 \\(f(x)=\\sqrt{x}\\)는 절대연속이다.",
      "적분가능한 함수 \\(1/(2\\sqrt t)\\)의 0부터 x까지의 적분으로 표현된다.",
      "참",
      "거짓"
    ],
    "en": [
      "The function \\(f(x)=\\sqrt{x}\\) is absolutely continuous on [0,1].",
      "It is the indefinite integral from 0 to x of the integrable function \\(1/(2\\sqrt t)\\).",
      "True",
      "False"
    ]
  },
  "me13.axler.ch04.q06": {
    "source": [
      "[0,1]의 연속함수 F가 거의 모든 점에서 보통 미분 가능하고 \\(F\\prime=2x\\)이다. 반드시 \\(F(x)=F(0)+x^2\\)가 되도록 하는 추가 조건은?",
      "절대연속이면 미분계수의 적분으로 복원된다. 나머지 조건은 x²에 칸토어 함수를 더한 반례가 만족한다.",
      "절대연속",
      "단조 증가",
      "유계변동",
      "균등연속"
    ],
    "en": [
      "A continuous function F on [0,1] has ordinary derivative \\(F\\prime=2x\\) almost everywhere. Which additional condition guarantees \\(F(x)=F(0)+x^2\\)?",
      "Absolute continuity gives recovery by integrating the derivative. Adding the Cantor function to x² gives a counterexample satisfying all other conditions.",
      "Absolute continuity",
      "Monotone increasing",
      "Bounded variation",
      "Uniform continuity"
    ]
  },
  "me13.axler.ch04.q07": {
    "source": [
      "실수 전체에서 \\(f=\\mathbf1_{(0,1)}\\)이다. \\(r\\downarrow0\\)일 때 중심 평균 \\((2r)^{-1}\\int_{-r}^r f(t)\\,dt\\)의 극한과, \\(0\\)을 르베그 점으로 만드는 \\(f(0)\\)의 값은? 르베그 점에서는 절대차의 중심 평균이 \\(0\\)으로 수렴해야 한다.",
      "\\(0<r<1\\)이면 평균은 \\(1/2\\)이다. \\(f(0)=a\\)로 정할 때 절대차의 평균은 \\((|a|+|1-a|)/2\\ge 1/2\\)이므로 어떤 값도 가능하지 않다.",
      "0, 0",
      "1/2, 1/2",
      "1/2, 그런 값 없음",
      "1, 1"
    ],
    "en": [
      "On the real line let \\(f=\\mathbf1_{(0,1)}\\). As \\(r\\downarrow0\\), what is the limit of the centered averages \\((2r)^{-1}\\int_{-r}^r f(t)\\,dt\\), and what value of \\(f(0)\\) would make \\(0\\) a Lebesgue point? At a Lebesgue point, the centered average of the absolute difference must tend to \\(0\\).",
      "For \\(0<r<1\\), the average is \\(1/2\\). Assigning \\(f(0)=a\\) gives the average absolute difference \\((|a|+|1-a|)/2\\ge1/2\\), so no value works.",
      "0, 0",
      "1/2, 1/2",
      "1/2, no such value",
      "1, 1"
    ]
  },
  "me13.axler.ch04.q08": {
    "source": [
      "\\([0,2]\\)에서 \\(F(x)=|x-1|+x^2\\)이다. \\(V\\)를 이 구간에서의 \\(F\\)의 총변동이라 할 때 \\(2(V-|F(2)-F(0)|)\\)를 구하라. 답은 정수로 입력하라.",
      "\\(F\\)는 연속이고 구간별로 매끄러워서 \\(V=\\int_0^2|F\\\\prime(x)|\\,dx\\)이다. 두 구간 \\((0,1),(1,2)\\)의 기여가 각각 \\(1/2,4\\)이므로 \\(V=9/2\\)이고, 양 끝점 사이의 변화량은 \\(4\\)이다."
    ],
    "en": [
      "Let \\(F(x)=|x-1|+x^2\\) on \\([0,2]\\). If \\(V\\) is the total variation of \\(F\\) on this interval, find \\(2(V-|F(2)-F(0)|)\\). Enter an integer.",
      "The continuous piecewise smooth function has \\(V=\\int_0^2|F\\\\prime(x)|\\,dx\\). The contributions on \\((0,1)\\) and \\((1,2)\\) are \\(1/2\\) and \\(4\\), so \\(V=9/2\\), while the net change between the endpoints is \\(4\\)."
    ]
  },
  "me13.axler.ch04.q09": {
    "source": [
      "\\(f=\\mathbf1_{[0,2]}\\)라 하자. \\(M_{\\mathrm c}f(x)\\)는 중심이 \\(x\\)인 유계 구간에서, \\(M_{\\mathrm u}f(x)\\)는 \\(x\\)를 포함하는 유계 구간에서 \\(|f|\\)의 평균의 상한이다. \\(\\{M_{\\mathrm u}f>1/4\\}\\)와 \\(\\{M_{\\mathrm c}f>1/4\\}\\)의 르베그 측도의 차를 구하라. 큰 쪽에서 작은 쪽을 빼라. 답은 정수로 입력하라.",
      "\\([0,2]\\) 밖에서 거리 \\(d\\)인 점에서 중심 평균은 반지름 \\(d+2\\)일 때 최대 \\(1/(d+2)\\)이다. 비중심 구간이 지시함수의 지지집합을 길이 \\(s\\)만큼 만나면 길이는 적어도 \\(d+s\\)이고, \\(s/(d+s)\\)는 \\(s=2\\)일 때 최대 \\(2/(d+2)\\)이다. 따라서 허용되는 외부 거리는 각각 \\(d<2,d<6\\)으로 양쪽을 합하면 측도의 차가 \\(8\\)이다."
    ],
    "en": [
      "Let \\(f=\\mathbf1_{[0,2]}\\). Let \\(M_{\\mathrm c}f(x)\\) be the supremum of the average of \\(|f|\\) over bounded intervals centered at \\(x\\), and \\(M_{\\mathrm u}f(x)\\) the supremum over bounded intervals containing \\(x\\). Find the difference between the Lebesgue measures of \\(\\{M_{\\mathrm u}f>1/4\\}\\) and \\(\\{M_{\\mathrm c}f>1/4\\}\\), subtracting the smaller from the larger. Enter an integer.",
      "At an exterior point at distance \\(d\\) from \\([0,2]\\), the centered maximum is \\(1/(d+2)\\), attained at radius \\(d+2\\). An uncentered interval meeting the support in length \\(s\\) has length at least \\(d+s\\), and \\(s/(d+s)\\) is largest at \\(s=2\\), giving \\(2/(d+2)\\). Thus the exterior distances allowed are \\(d<2\\) and \\(d<6\\), respectively, adding \\(8\\) to the total length."
    ]
  },
  "me13.axler.ch09.q01": {
    "source": [
      "[0,1]에서 르베그 측도 λ에 대해 \\(\nu=2\\lambda-3\\delta_{1/2}\\)이다. λ에 대한 절대연속 부분과 특이 부분은?",
      "르베그 부분은 절대연속이고 점질량은 λ 영집합에 집중된다. 분해의 유일성을 적용한다.",
      "\\((\\nu,0)\\)",
      "\\((2\\lambda,-3\\delta_{1/2})\\)",
      "\\((-3\\delta_{1/2},2\\lambda)\\)",
      "\\((0,\\nu)\\)"
    ],
    "en": [
      "On [0,1], relative to Lebesgue measure λ, let \\(\nu=2\\lambda-3\\delta_{1/2}\\). What are its absolutely continuous and singular parts?",
      "The Lebesgue component is absolutely continuous and the point mass is concentrated on a λ-null set. Apply uniqueness of the decomposition.",
      "\\((\\nu,0)\\)",
      "\\((2\\lambda,-3\\delta_{1/2})\\)",
      "\\((-3\\delta_{1/2},2\\lambda)\\)",
      "\\((0,\\nu)\\)"
    ]
  },
  "me13.axler.ch09.q02": {
    "source": [
      "\\(\\lambda\\)는 주어진 구간의 르베그 측도이다. [0,2]에서 \\(d\nu=(x-1)d\\lambda\\)이다. 한(Hahn) 분해의 양의 집합은?",
      "밀도가 음이 아닌 [1,2]가 양의 집합이고 여집합에서 밀도는 음이다.",
      "[0,1]",
      "[0,2]",
      "[1,2]",
      "[0,1/2]"
    ],
    "en": [
      "Let \\(\\lambda\\) be Lebesgue measure on the stated interval. On [0,2], let \\(d\nu=(x-1)d\\lambda\\). Which is a positive set in a Hahn decomposition?",
      "The density is nonnegative on [1,2], and negative on its complement.",
      "[0,1]",
      "[0,2]",
      "[1,2]",
      "[0,1/2]"
    ]
  },
  "me13.axler.ch09.q03": {
    "source": [
      "\\(\\lambda\\)는 주어진 구간의 르베그 측도이다. 복소 측도 \\(d\nu=i\\,d\\lambda\\)가 [0,1]에 주어졌다. 극분해 \\(d\nu=h\\,d|\nu|\\)에서 h는 거의 어디서나 무엇인가?",
      "밀도의 절댓값이 1이므로 총변동 측도는 λ이고 극분해 밀도는 i이다.",
      "1",
      "-1",
      "-i",
      "i"
    ],
    "en": [
      "Let \\(\\lambda\\) be Lebesgue measure on the stated interval. For the complex measure \\(d\nu=i\\,d\\lambda\\) on [0,1], what is h almost everywhere in the polar decomposition \\(d\nu=h\\,d|\nu|\\)?",
      "The density has modulus one, so the variation measure is λ and the polar density is i.",
      "1",
      "-1",
      "-i",
      "i"
    ]
  },
  "me13.axler.ch09.q04": {
    "source": [
      "두 점 공간에서 부호 측도 ν의 질량이 -4와 7이다. 조르당 분해의 음의 부분의 전체 질량은? 답은 정수로 입력하라.",
      "음의 부분은 양의 측도로서 첫 점에 4를 부여한다."
    ],
    "en": [
      "A signed measure ν on a two-point space has masses -4 and 7. What is the total mass of its negative Jordan part? Enter an integer.",
      "The negative part is a positive measure assigning mass 4 to the first point."
    ]
  },
  "me13.axler.ch09.q05": {
    "source": [
      "\\(\\lambda\\)는 주어진 구간의 르베그 측도이다. [0,1]에서 복소 측도 ν가 λ에 절대연속이면 그 총변동 측도도 λ에 절대연속이다.",
      "λ 영집합의 모든 가측 부분집합에서 ν가 0이므로 분할을 통한 총변동도 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Let \\(\\lambda\\) be Lebesgue measure on the stated interval. If a complex measure ν on [0,1] is absolutely continuous with respect to Lebesgue measure λ, then its variation measure is also absolutely continuous with respect to λ.",
      "Every measurable subset of a λ-null set has ν-measure zero, so the variation defined through partitions is zero there.",
      "True",
      "False"
    ]
  },
  "me13.axler.ch09.q06": {
    "source": [
      "\\(\\{a,b,c\\}\\)에서 양의 측도 \\(\\mu\\)의 질량은 \\((1,0,2)\\), 복소 측도 \\(\\nu\\)의 질량은 \\((i,3,-4i)\\)이다. \\(\\nu_{\\mathrm{ac}}\\)가 \\(\\mu\\)에 대한 절대연속 부분일 때 \\(d\\nu_{\\mathrm{ac}}/d\\mu\\)의 \\(c\\)에서의 값과 \\(|\\nu_{\\mathrm{ac}}|(\\{c\\})/|\\nu|(\\{a,b,c\\})\\)를 순서대로 구하라.",
      "\\(b\\)의 질량만 특이 부분이다. \\(c\\)에서 밀도는 \\(-4i/2=-2i\\)이고 총변동 질량은 \\(4\\)이다. 전체 총변동은 각 점의 질량의 절댓값을 합한 \\(1+3+4=8\\)이다.",
      "\\((-2i,1/2)\\)",
      "\\((-4i,1/2)\\)",
      "\\((-2i,4/5)\\)",
      "\\((-2i,1/4)\\)"
    ],
    "en": [
      "On \\(\\{a,b,c\\}\\), a positive measure \\(\\mu\\) has masses \\((1,0,2)\\), and a complex measure \\(\\nu\\) has masses \\((i,3,-4i)\\). Let \\(\\nu_{\\mathrm{ac}}\\) be its absolutely continuous part relative to \\(\\mu\\). Find \\(d\\nu_{\\mathrm{ac}}/d\\mu\\) at \\(c\\), followed by \\(|\\nu_{\\mathrm{ac}}|(\\{c\\})/|\\nu|(\\{a,b,c\\})\\).",
      "Only the mass at \\(b\\) is singular. The density at \\(c\\) is \\(-4i/2=-2i\\) and the variation mass there is \\(4\\). The total variation of \\(\\nu\\) is the sum of the absolute masses, namely \\(1+3+4=8\\).",
      "\\((-2i,1/2)\\)",
      "\\((-4i,1/2)\\)",
      "\\((-2i,4/5)\\)",
      "\\((-2i,1/4)\\)"
    ]
  },
  "me13.axler.ch09.q07": {
    "source": [
      "\\(\\lambda\\)는 주어진 구간의 르베그 측도이다. [0,1]에서 유한 부호 측도 ν가 \\(\nu([0,1])=0\\)이고 λ에 특이하다. 반드시 성립하는 것은?",
      "조르당 분해의 두 전체 질량은 같다. 서로 다른 두 점의 델타 차이는 0이 아닌 반례이며 양의 부분도 음의 부분도 절대연속이 아니다.",
      "ν=0",
      "양과 음의 조르당 부분의 전체 질량이 같다",
      "양의 부분은 λ에 절대연속이다",
      "음의 부분은 0이다"
    ],
    "en": [
      "Let \\(\\lambda\\) be Lebesgue measure on the stated interval. A finite signed measure ν on [0,1] is singular to Lebesgue measure λ and satisfies \\(\nu([0,1])=0\\). What must hold?",
      "The two Jordan masses are equal. The difference of two distinct point masses is a nonzero example whose Jordan parts are not absolutely continuous.",
      "ν=0",
      "The positive and negative Jordan parts have equal total mass",
      "The positive part is absolutely continuous to λ",
      "The negative part is zero"
    ]
  },
  "me13.axler.ch09.q08": {
    "source": [
      "\\(\\lambda\\)는 주어진 구간의 르베그 측도이다. [0,2]에서 \\(\nu=(2x-2)\\lambda+5\\delta_0-2\\delta_1\\)이다. λ에 대한 특이 부분의 양의 조르당 질량에서 절대연속 부분의 음의 조르당 질량을 빼라. 답은 정수로 입력하라.",
      "특이 양의 질량은 5이고 절대연속 음의 질량은 0부터 1까지 2-2x의 적분인 1이다. 차는 4이다."
    ],
    "en": [
      "Let \\(\\lambda\\) be Lebesgue measure on the stated interval. On [0,2], let \\(\nu=(2x-2)\\lambda+5\\delta_0-2\\delta_1\\). Subtract the negative Jordan mass of the absolutely continuous part from the positive Jordan mass of the singular part. Enter an integer.",
      "The singular positive mass is 5; the absolutely continuous negative mass is the integral of 2-2x from 0 to 1, namely 1. The difference is 4."
    ]
  },
  "me13.axler.ch09.q09": {
    "source": [
      "\\(\\lambda\\)는 주어진 구간의 르베그 측도이다. [0,1]에서 \\(\\mu=\\lambda+2\\delta_0\\), \\(\nu=(3+4i)\\lambda-6i\\delta_0+8\\delta_1\\)이다. μ에 대한 절대연속 부분의 총변동 질량에서 특이 부분의 총변동 질량을 빼라. 답은 정수로 입력하라.",
      "0의 원자는 μ가 검출하므로 절대연속 부분에 속한다. 그 밀도는 원자에서 -3i, 르베그 부분에서 3+4i이다. 총변동은 6+5=11이고 특이 부분은 1의 원자 8이다. 차는 3이다."
    ],
    "en": [
      "Let \\(\\lambda\\) be Lebesgue measure on the stated interval. On [0,1], let \\(\\mu=\\lambda+2\\delta_0\\) and \\(\nu=(3+4i)\\lambda-6i\\delta_0+8\\delta_1\\). Subtract the variation mass of the μ-singular part from that of the μ-absolutely continuous part. Enter an integer.",
      "The atom at zero is detected by μ and belongs to the absolutely continuous part. Its density is -3i at zero and 3+4i on the Lebesgue component. Variation is 6+5=11, while the singular atom at one has mass 8. The difference is 3."
    ]
  }
});
