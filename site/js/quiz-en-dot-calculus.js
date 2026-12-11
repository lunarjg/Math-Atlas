'use strict';
// Authored English translations for legacy calculus questions.
MA.quizEnglish.register({
  "ca-functions.legacy-1": {
    "source": [
      "실수 함수 f(x)=√(4−x²)의 정의역은?",
      "제곱근 안이 0 이상이려면 x²≤4여야 한다.",
      "[−2,2]",
      "[0,2]",
      "실수 전체"
    ],
    "en": [
      "What is the domain of the real-valued function \\(f(x)=\\sqrt{4-x^2}\\)?",
      "The radicand must be nonnegative, so \\(x^2\\le4\\).",
      "\\([-2,2]\\)",
      "\\([0,2]\\)",
      "All real numbers."
    ]
  },
  "ca-functions.legacy-2": {
    "source": [
      "f(x)=2x+3, g(x)=x²일 때 (g∘f)(1)은?",
      "먼저 f(1)=5를 구한 뒤 제곱한다.",
      "25",
      "5",
      "7"
    ],
    "en": [
      "If \\(f(x)=2x+3\\) and \\(g(x)=x^2\\), what is \\((g\\circ f)(1)\\)?",
      "First compute \\(f(1)=5\\), then square it.",
      "\\(25\\)",
      "\\(5\\)",
      "\\(7\\)"
    ]
  },
  "ca-functions.legacy-3": {
    "source": [
      "y=f(x−3)+2의 그래프는 y=f(x)의 그래프를 어떻게 옮긴 것인가?",
      "원래 점 (a,f(a))는 새 그래프의 (a+3,f(a)+2)에 대응한다.",
      "오른쪽 3, 위 2",
      "왼쪽 3, 위 2",
      "오른쪽 3, 아래 2"
    ],
    "en": [
      "How is the graph of \\(y=f(x-3)+2\\) obtained from the graph of \\(y=f(x)\\)?",
      "The original point \\((a,f(a))\\) corresponds to \\((a+3,f(a)+2)\\) on the new graph.",
      "Shift right \\(3\\) and up \\(2\\).",
      "Shift left \\(3\\) and up \\(2\\).",
      "Shift right \\(3\\) and down \\(2\\)."
    ]
  },
  "ca-functions.legacy-4": {
    "source": [
      "실수 전체에서 일대일인 함수는?",
      "세제곱은 실수에서 엄격히 증가한다.",
      "x³",
      "x²",
      "cos x"
    ],
    "en": [
      "Which function is one-to-one on \\(\\mathbb R\\)?",
      "The cube function is strictly increasing on \\(\\mathbb R\\).",
      "\\(x^3\\)",
      "\\(x^2\\)",
      "\\(\\cos x\\)"
    ]
  },
  "ca-functions.legacy-5": {
    "source": [
      "양이 매시간 직전 값의 1.2배가 된다. 초기값 5일 때 정수 시간 t 후의 양은?",
      "한 시간이 지날 때마다 같은 비율을 곱한다.",
      "5·1.2ᵗ",
      "5+1.2t",
      "(5·1.2)ᵗ"
    ],
    "en": [
      "A quantity is multiplied by \\(1.2\\) each hour. If it starts at \\(5\\), what is its value after an integer number \\(t\\) of hours?",
      "Multiply by the same factor once per hour.",
      "\\(5\\cdot1.2^t\\)",
      "\\(5+1.2t\\)",
      "\\((5\\cdot1.2)^t\\)"
    ]
  },
  "ca-limits.legacy-1": {
    "source": [
      "x→3일 때 (x²−9)/(x−3)의 극한은?",
      "x≠3에서 분자는 (x−3)(x+3)이다.",
      "6",
      "0",
      "9"
    ],
    "en": [
      "Evaluate \\(\\lim_{x\\to3}(x^2-9)/(x-3)\\).",
      "For \\(x\\ne3\\), use \\(x^2-9=(x-3)(x+3)\\).",
      "\\(6\\)",
      "\\(0\\)",
      "\\(9\\)"
    ]
  },
  "ca-limits.legacy-2": {
    "source": [
      "x→0에서 왼쪽 극한이 1이고 오른쪽 극한이 2라면 양쪽 극한은?",
      "양쪽 극한이 존재하려면 두 한쪽 극한이 같아야 한다.",
      "존재하지 않는다",
      "3/2",
      "2"
    ],
    "en": [
      "At \\(x=0\\), the left-hand limit is \\(1\\) and the right-hand limit is \\(2\\). What is the two-sided limit?",
      "A two-sided limit exists only if the one-sided limits agree.",
      "It does not exist.",
      "\\(3/2\\)",
      "\\(2\\)"
    ]
  },
  "ca-limits.legacy-3": {
    "source": [
      "x→∞에서 (2x²+1)/(5x²−x)의 극한은?",
      "분자와 분모를 x²으로 나눈다.",
      "2/5",
      "5/2",
      "0"
    ],
    "en": [
      "Evaluate \\(\\lim_{x\\to\\infty}(2x^2+1)/(5x^2-x)\\).",
      "Divide the numerator and denominator by \\(x^2\\).",
      "\\(2/5\\)",
      "\\(5/2\\)",
      "\\(0\\)"
    ]
  },
  "ca-limits.legacy-4": {
    "source": [
      "x→0에서 x²sin(1/x)의 극한은?",
      "함숫값은 −x²와 x² 사이에 있다.",
      "0",
      "1",
      "존재하지 않는다"
    ],
    "en": [
      "Evaluate \\(\\lim_{x\\to0}x^2\\sin(1/x)\\).",
      "The expression lies between \\(-x^2\\) and \\(x^2\\).",
      "\\(0\\)",
      "\\(1\\)",
      "It does not exist."
    ]
  },
  "ca-limits.legacy-5": {
    "source": [
      "f(x)=3x에서 0<∣x−a∣<δ이면 ∣f(x)−f(a)∣<ε이 되게 하는 δ는? (ε>0)",
      "함숫값의 차는 입력 차의 정확히 세 배다.",
      "ε/3",
      "3ε",
      "ε+3"
    ],
    "en": [
      "Let \\(f(x)=3x\\), and let \\(\\varepsilon>0\\). Which \\(\\delta\\) ensures \\(\\lvert f(x)-f(a)\\rvert<\\varepsilon\\) whenever \\(0<\\lvert x-a\\rvert<\\delta\\)?",
      "The absolute change in the function value is exactly three times the absolute change in the input.",
      "\\(\\varepsilon/3\\)",
      "\\(3\\varepsilon\\)",
      "\\(\\varepsilon+3\\)"
    ]
  },
  "ca-continuity.legacy-1": {
    "source": [
      "x≠1에서 f(x)=(x²−1)/(x−1)이다. x=1에서 연속이려면 f(1)은?",
      "약분한 x+1의 1에서의 극한이 2이다.",
      "2",
      "0",
      "1"
    ],
    "en": [
      "For \\(x\\ne1\\), let \\(f(x)=(x^2-1)/(x-1)\\). What value should \\(f(1)\\) have to make \\(f\\) continuous at \\(1\\)?",
      "The reduced expression \\(x+1\\) has limit \\(2\\) as \\(x\\to1\\).",
      "\\(2\\)",
      "\\(0\\)",
      "\\(1\\)"
    ]
  },
  "ca-continuity.legacy-2": {
    "source": [
      "f가 [0,2]에서 연속이고 f(0)=−2, f(2)=1이면 반드시 성립하는 것은?",
      "중간값 정리가 영점의 존재를 보장한다.",
      "열린 구간 안에 영점이 있다",
      "영점이 정확히 하나다",
      "f가 단조증가한다"
    ],
    "en": [
      "Suppose \\(f\\) is continuous on \\([0,2]\\), with \\(f(0)=-2\\) and \\(f(2)=1\\). What must be true?",
      "The intermediate value theorem guarantees a zero.",
      "There is a zero in \\((0,2)\\).",
      "There is exactly one zero.",
      "\\(f\\) is monotonically increasing."
    ]
  },
  "ca-continuity.legacy-3": {
    "source": [
      "[0,1]에서 연속인 실수 함수에 대해 보장되는 것은?",
      "닫힌 유계 구간에서 극값 정리를 적용할 수 있다.",
      "최댓값을 갖는다",
      "항상 미분 가능하다",
      "항상 일대일이다"
    ],
    "en": [
      "What is guaranteed for a real-valued continuous function on \\([0,1]\\)?",
      "The extreme value theorem applies on this closed, bounded interval.",
      "It attains a maximum.",
      "It is always differentiable.",
      "It is always one-to-one."
    ]
  },
  "ca-continuity.legacy-4": {
    "source": [
      "실수에서 연속인 두 함수 f,g에 대해 항상 연속인 것은?",
      "곱의 극한 법칙이 적용된다. 나눗셈과 역함수에는 추가 조건이 필요하다.",
      "f·g",
      "분모가 0인 점까지 포함한 f/g",
      "f의 역함수"
    ],
    "en": [
      "If \\(f\\) and \\(g\\) are continuous on \\(\\mathbb R\\), which expression is always continuous on \\(\\mathbb R\\)?",
      "The product limit law applies. Quotients and inverses need additional conditions.",
      "\\(f\\cdot g\\)",
      "\\(f/g\\), including points where the denominator is zero.",
      "The inverse function of \\(f\\)."
    ]
  },
  "ca-continuity.legacy-5": {
    "source": [
      "유리수에서 1, 무리수에서 0인 함수는 어디에서 연속인가?",
      "모든 실수 근방에 유리수와 무리수가 모두 있다.",
      "어디에서도 연속이 아니다",
      "유리수에서만 연속이다",
      "0에서만 연속이다"
    ],
    "en": [
      "A function equals \\(1\\) on the rationals and \\(0\\) on the irrationals. Where is it continuous?",
      "Every neighborhood of every real number contains both rational and irrational numbers.",
      "Nowhere.",
      "Only at rational points.",
      "Only at \\(0\\)."
    ]
  },
  "ca-limits-deriv.legacy-1": {
    "source": [
      "x→3일 때 (x²−9)/(x−3)의 극한은?",
      "x≠3에서 분자는 (x−3)(x+3)이다.",
      "6",
      "0",
      "9"
    ],
    "en": [
      "Evaluate \\(\\lim_{x\\to3}(x^2-9)/(x-3)\\).",
      "For \\(x\\ne3\\), use \\(x^2-9=(x-3)(x+3)\\).",
      "\\(6\\)",
      "\\(0\\)",
      "\\(9\\)"
    ]
  },
  "ca-limits-deriv.legacy-2": {
    "source": [
      "x→0에서 왼쪽 극한이 1이고 오른쪽 극한이 2라면 양쪽 극한은?",
      "양쪽 극한이 존재하려면 두 한쪽 극한이 같아야 한다.",
      "존재하지 않는다",
      "3/2",
      "2"
    ],
    "en": [
      "At \\(x=0\\), the left-hand limit is \\(1\\) and the right-hand limit is \\(2\\). What is the two-sided limit?",
      "A two-sided limit exists only if the one-sided limits agree.",
      "It does not exist.",
      "\\(3/2\\)",
      "\\(2\\)"
    ]
  },
  "ca-limits-deriv.legacy-3": {
    "source": [
      "x→0에서 x²sin(1/x)의 극한은?",
      "함숫값은 −x²와 x² 사이에 있다.",
      "0",
      "1",
      "존재하지 않는다"
    ],
    "en": [
      "Evaluate \\(\\lim_{x\\to0}x^2\\sin(1/x)\\).",
      "The expression lies between \\(-x^2\\) and \\(x^2\\).",
      "\\(0\\)",
      "\\(1\\)",
      "It does not exist."
    ]
  },
  "ca-limits-cont.legacy-1": {
    "source": [
      "x→3일 때 (x²−9)/(x−3)의 극한은?",
      "x≠3에서 분자는 (x−3)(x+3)이다.",
      "6",
      "0",
      "9"
    ],
    "en": [
      "Evaluate \\(\\lim_{x\\to3}(x^2-9)/(x-3)\\).",
      "For \\(x\\ne3\\), use \\(x^2-9=(x-3)(x+3)\\).",
      "\\(6\\)",
      "\\(0\\)",
      "\\(9\\)"
    ]
  },
  "ca-limits-cont.legacy-2": {
    "source": [
      "x→0에서 왼쪽 극한이 1이고 오른쪽 극한이 2라면 양쪽 극한은?",
      "양쪽 극한이 존재하려면 두 한쪽 극한이 같아야 한다.",
      "존재하지 않는다",
      "3/2",
      "2"
    ],
    "en": [
      "At \\(x=0\\), the left-hand limit is \\(1\\) and the right-hand limit is \\(2\\). What is the two-sided limit?",
      "A two-sided limit exists only if the one-sided limits agree.",
      "It does not exist.",
      "\\(3/2\\)",
      "\\(2\\)"
    ]
  },
  "ca-limits-cont.legacy-3": {
    "source": [
      "x→0에서 x²sin(1/x)의 극한은?",
      "함숫값은 −x²와 x² 사이에 있다.",
      "0",
      "1",
      "존재하지 않는다"
    ],
    "en": [
      "Evaluate \\(\\lim_{x\\to0}x^2\\sin(1/x)\\).",
      "The expression lies between \\(-x^2\\) and \\(x^2\\).",
      "\\(0\\)",
      "\\(1\\)",
      "It does not exist."
    ]
  },
  "ca-limits-cont.legacy-4": {
    "source": [
      "x≠1에서 f(x)=(x²−1)/(x−1)이다. x=1에서 연속이려면 f(1)은?",
      "약분한 x+1의 1에서의 극한이 2이다.",
      "2",
      "0",
      "1"
    ],
    "en": [
      "For \\(x\\ne1\\), let \\(f(x)=(x^2-1)/(x-1)\\). What value should \\(f(1)\\) have to make \\(f\\) continuous at \\(1\\)?",
      "The reduced expression \\(x+1\\) has limit \\(2\\) as \\(x\\to1\\).",
      "\\(2\\)",
      "\\(0\\)",
      "\\(1\\)"
    ]
  },
  "ca-limits-cont.legacy-5": {
    "source": [
      "f가 [0,2]에서 연속이고 f(0)=−2, f(2)=1이면 반드시 성립하는 것은?",
      "중간값 정리가 영점의 존재를 보장한다.",
      "열린 구간 안에 영점이 있다",
      "영점이 정확히 하나다",
      "f가 단조증가한다"
    ],
    "en": [
      "Suppose \\(f\\) is continuous on \\([0,2]\\), with \\(f(0)=-2\\) and \\(f(2)=1\\). What must be true?",
      "The intermediate value theorem guarantees a zero.",
      "There is a zero in \\((0,2)\\).",
      "There is exactly one zero.",
      "\\(f\\) is monotonically increasing."
    ]
  },
  "ca-function-model.legacy-1": {
    "source": [
      "실수 함수 f(x)=√(4−x²)의 정의역은?",
      "제곱근 안이 0 이상이려면 x²≤4여야 한다.",
      "[−2,2]",
      "[0,2]",
      "실수 전체"
    ],
    "en": [
      "What is the domain of the real-valued function \\(f(x)=\\sqrt{4-x^2}\\)?",
      "The radicand must be nonnegative, so \\(x^2\\le4\\).",
      "\\([-2,2]\\)",
      "\\([0,2]\\)",
      "All real numbers."
    ]
  },
  "ca-function-model.legacy-2": {
    "source": [
      "f(x)=2x+3, g(x)=x²일 때 (g∘f)(1)은?",
      "먼저 f(1)=5를 구한 뒤 제곱한다.",
      "25",
      "5",
      "7"
    ],
    "en": [
      "If \\(f(x)=2x+3\\) and \\(g(x)=x^2\\), what is \\((g\\circ f)(1)\\)?",
      "First compute \\(f(1)=5\\), then square it.",
      "\\(25\\)",
      "\\(5\\)",
      "\\(7\\)"
    ]
  },
  "ca-function-model.legacy-3": {
    "source": [
      "양이 매시간 직전 값의 1.2배가 된다. 초기값 5일 때 정수 시간 t 후의 양은?",
      "한 시간이 지날 때마다 같은 비율을 곱한다.",
      "5·1.2ᵗ",
      "5+1.2t",
      "(5·1.2)ᵗ"
    ],
    "en": [
      "A quantity is multiplied by \\(1.2\\) each hour. If it starts at \\(5\\), what is its value after an integer number \\(t\\) of hours?",
      "Multiply by the same factor once per hour.",
      "\\(5\\cdot1.2^t\\)",
      "\\(5+1.2t\\)",
      "\\((5\\cdot1.2)^t\\)"
    ]
  },
  "ca-general-intro.legacy-1": {
    "source": [
      "실수 함수 f(x)=√(4−x²)의 정의역은?",
      "제곱근 안이 0 이상이려면 x²≤4여야 한다.",
      "[−2,2]",
      "[0,2]",
      "실수 전체"
    ],
    "en": [
      "What is the domain of the real-valued function \\(f(x)=\\sqrt{4-x^2}\\)?",
      "The radicand must be nonnegative, so \\(x^2\\le4\\).",
      "\\([-2,2]\\)",
      "\\([0,2]\\)",
      "All real numbers."
    ]
  },
  "ca-general-intro.legacy-3": {
    "source": [
      "x→3일 때 (x²−9)/(x−3)의 극한은?",
      "x≠3에서 분자는 (x−3)(x+3)이다.",
      "6",
      "0",
      "9"
    ],
    "en": [
      "Evaluate \\(\\lim_{x\\to3}(x^2-9)/(x-3)\\).",
      "For \\(x\\ne3\\), use \\(x^2-9=(x-3)(x+3)\\).",
      "\\(6\\)",
      "\\(0\\)",
      "\\(9\\)"
    ]
  },
  "ca-general-intro.legacy-4": {
    "source": [
      "f가 [0,2]에서 연속이고 f(0)=−2, f(2)=1이면 반드시 성립하는 것은?",
      "중간값 정리가 영점의 존재를 보장한다.",
      "열린 구간 안에 영점이 있다",
      "영점이 정확히 하나다",
      "f가 단조증가한다"
    ],
    "en": [
      "Suppose \\(f\\) is continuous on \\([0,2]\\), with \\(f(0)=-2\\) and \\(f(2)=1\\). What must be true?",
      "The intermediate value theorem guarantees a zero.",
      "There is a zero in \\((0,2)\\).",
      "There is exactly one zero.",
      "\\(f\\) is monotonically increasing."
    ]
  },
  "ca-general-intro.legacy-5": {
    "source": [
      "f(x)=3x에서 0<∣x−a∣<δ이면 ∣f(x)−f(a)∣<ε이 되게 하는 δ는? (ε>0)",
      "함숫값의 차는 입력 차의 정확히 세 배다.",
      "ε/3",
      "3ε",
      "ε+3"
    ],
    "en": [
      "Let \\(f(x)=3x\\), and let \\(\\varepsilon>0\\). Which \\(\\delta\\) ensures \\(\\lvert f(x)-f(a)\\rvert<\\varepsilon\\) whenever \\(0<\\lvert x-a\\rvert<\\delta\\)?",
      "The absolute change in the function value is exactly three times the absolute change in the input.",
      "\\(\\varepsilon/3\\)",
      "\\(3\\varepsilon\\)",
      "\\(\\varepsilon+3\\)"
    ]
  },
  "ca-derivative.legacy-1": {
    "source": [
      "f(x)=x²일 때 (f(3+h)−f(3))/h의 h→0 극한은?",
      "(6h+h²)/h=6+h이다.",
      "6",
      "9",
      "3"
    ],
    "en": [
      "For \\(f(x)=x^2\\), what is \\(\\lim_{h\\to0}\\frac{f(3+h)-f(3)}h\\)?",
      "\\(\\frac{6h+h^2}{h}=6+h\\) for \\(h\\ne0\\).",
      "\\(6\\)",
      "\\(9\\)",
      "\\(3\\)"
    ]
  },
  "ca-derivative.legacy-2": {
    "source": [
      "x>0에서 f(x)=√x일 때 f′(4)는?",
      "f′(x)=1/(2√x)이다.",
      "1/4",
      "2",
      "1/2"
    ],
    "en": [
      "For \\(x>0\\), let \\(f(x)=\\sqrt{x}\\). What is \\(f'(4)\\)?",
      "\\(f'(x)=\\frac1{2\\sqrt{x}}\\).",
      "\\(\\frac14\\)",
      "\\(2\\)",
      "\\(\\frac12\\)"
    ]
  },
  "ca-derivative.legacy-3": {
    "source": [
      "y=x³의 x=2에서 접선 기울기는?",
      "기울기는 도함수 3x²에 2를 대입한 값이다.",
      "12",
      "8",
      "6"
    ],
    "en": [
      "What is the slope of the tangent to \\(y=x^3\\) at \\(x=2\\)?",
      "Evaluate the derivative \\(3x^2\\) at \\(x=2\\).",
      "\\(12\\)",
      "\\(8\\)",
      "\\(6\\)"
    ]
  },
  "ca-derivative.legacy-4": {
    "source": [
      "f(x)=∣x∣가 x=0에서 미분 가능하지 않은 이유는?",
      "왼쪽 기울기는 −1, 오른쪽 기울기는 1이다.",
      "좌우 미분계수가 다르다",
      "함수가 불연속이다",
      "함숫값이 0이다"
    ],
    "en": [
      "Why is \\(f(x)=\\lvert x\\rvert\\) not differentiable at \\(x=0\\)?",
      "The left-hand slope is \\(-1\\), while the right-hand slope is \\(1\\).",
      "Its one-sided derivatives are unequal.",
      "The function is discontinuous.",
      "The function value is zero."
    ]
  },
  "ca-derivative.legacy-5": {
    "source": [
      "위치 s(t)=t³−2t일 때 t=1에서 순간속도는?",
      "순간속도 s′(t)=3t²−2에 1을 대입한다.",
      "1",
      "−1",
      "3"
    ],
    "en": [
      "If position is \\(s(t)=t^3-2t\\), what is the instantaneous velocity at \\(t=1\\)?",
      "Substitute \\(t=1\\) into \\(s'(t)=3t^2-2\\).",
      "\\(1\\)",
      "\\(-1\\)",
      "\\(3\\)"
    ]
  },
  "ca-rules.legacy-1": {
    "source": [
      "f(x)=x²eˣ일 때 f′(1)은?",
      "곱의 법칙으로 f′(x)=(2x+x²)eˣ이다.",
      "3e",
      "2e",
      "e"
    ],
    "en": [
      "If \\(f(x)=x^2 e^x\\), what is \\(f'(1)\\)?",
      "The product rule gives \\(f'(x)=(2x+x^2)e^x\\).",
      "\\(3e\\)",
      "\\(2e\\)",
      "\\(e\\)"
    ]
  },
  "ca-rules.legacy-2": {
    "source": [
      "x>0에서 ln(1+x²)의 도함수는?",
      "바깥 로그의 미분에 안쪽 미분 2x를 곱한다.",
      "2x/(1+x²)",
      "1/(1+x²)",
      "2x ln x"
    ],
    "en": [
      "For \\(x>0\\), what is the derivative of \\(\\ln(1+x^2)\\)?",
      "Multiply the derivative of the outer logarithm by the inner derivative \\(2x\\).",
      "\\(\\frac{2x}{1+x^2}\\)",
      "\\(\\frac1{1+x^2}\\)",
      "\\(2x\\ln x\\)"
    ]
  },
  "ca-rules.legacy-3": {
    "source": [
      "f(x)=sin(x²)의 도함수는?",
      "합성함수 미분법을 적용한다.",
      "2x cos(x²)",
      "cos(2x)",
      "2x sin(x²)"
    ],
    "en": [
      "What is the derivative of \\(f(x)=\\sin(x^2)\\)?",
      "Apply the chain rule.",
      "\\(2x\\cos(x^2)\\)",
      "\\(\\cos(2x)\\)",
      "\\(2x\\sin(x^2)\\)"
    ]
  },
  "ca-rules.legacy-4": {
    "source": [
      "곡선 x²+y²=25의 점 (3,4)에서 dy/dx는?",
      "2x+2yy′=0에서 y′=−x/y를 얻는다.",
      "−3/4",
      "−4/3",
      "3/4"
    ],
    "en": [
      "What is \\(\\frac{dy}{dx}\\) at \\((3,4)\\) on the curve \\(x^2+y^2=25\\)?",
      "From \\(2x+2yy'=0\\), we get \\(y'=-x/y\\).",
      "\\(-\\frac34\\)",
      "\\(-\\frac43\\)",
      "\\(\\frac34\\)"
    ]
  },
  "ca-rules.legacy-5": {
    "source": [
      "x≠−1에서 x/(1+x)의 도함수는?",
      "몫의 법칙에서 분자는 (1+x)−x=1이다.",
      "1/(1+x)²",
      "1/(1+x)",
      "−1/(1+x)²"
    ],
    "en": [
      "For \\(x\\ne-1\\), what is the derivative of \\(\\frac{x}{1+x}\\)?",
      "The quotient rule gives a numerator of \\((1+x)-x=1\\).",
      "\\(\\frac1{(1+x)^2}\\)",
      "\\(\\frac1{1+x}\\)",
      "\\(-\\frac1{(1+x)^2}\\)"
    ]
  },
  "ca-optimization.legacy-1": {
    "source": [
      "둘레가 20인 직사각형의 최대 넓이는?",
      "변이 x와 10−x일 때 넓이는 25−(x−5)²이다.",
      "25",
      "20",
      "100"
    ],
    "en": [
      "What is the maximum area of a rectangle with perimeter \\(20\\)?",
      "If its sides are \\(x\\) and \\(10-x\\), the area is \\(25-(x-5)^2\\).",
      "\\(25\\)",
      "\\(20\\)",
      "\\(100\\)"
    ]
  },
  "ca-optimization.legacy-2": {
    "source": [
      "f(x)=x³−3x의 x=1은 어떤 점인가?",
      "f′(1)=0이고 f″(1)=6>0이다.",
      "극솟점",
      "극댓점",
      "변곡점"
    ],
    "en": [
      "How do we classify \\(x=1\\) for \\(f(x)=x^3-3x\\)?",
      "\\(f'(1)=0\\) and \\(f''(1)=6>0\\).",
      "A local minimum.",
      "A local maximum.",
      "An inflection point."
    ]
  },
  "ca-optimization.legacy-3": {
    "source": [
      "평균값 정리에 따라 f(x)=x²의 [1,3] 평균변화율과 f′(c)가 같은 c는?",
      "평균변화율은 (9−1)/2=4이고 f′(c)=2c이다.",
      "2",
      "1.5",
      "2.5"
    ],
    "en": [
      "By the mean value theorem, for which \\(c\\) does \\(f'(c)\\) equal the average rate of change of \\(f(x)=x^2\\) on \\([1,3]\\)?",
      "The average rate is \\((9-1)/2=4\\), and \\(f'(c)=2c\\).",
      "\\(2\\)",
      "\\(1.5\\)",
      "\\(2.5\\)"
    ]
  },
  "ca-optimization.legacy-4": {
    "source": [
      "f′(x)<0인 구간에서 f의 거동은?",
      "평균값 정리에 의해 임의의 두 점 사이 기울기가 음수다.",
      "엄격히 감소",
      "엄격히 증가",
      "항상 음수"
    ],
    "en": [
      "How does \\(f\\) behave on an interval where \\(f'(x)<0\\)?",
      "The mean value theorem makes the secant slope between any two distinct points negative.",
      "It is strictly decreasing.",
      "It is strictly increasing.",
      "It is always negative."
    ]
  },
  "ca-optimization.legacy-5": {
    "source": [
      "반지름이 2 cm일 때 dr/dt=3 cm/s인 원의 넓이 변화율은?",
      "A=πr²를 시간으로 미분하면 2πr·dr/dt이다.",
      "12π cm²/s",
      "6π cm²/s",
      "4π cm²/s"
    ],
    "en": [
      "A circle has radius \\(2\\,\\mathrm{cm}\\) when \\(\\frac{dr}{dt}=3\\,\\mathrm{cm/s}\\). At what rate is its area changing?",
      "Differentiate \\(A=\\pi r^2\\) with respect to time to obtain \\(2\\pi r\\frac{dr}{dt}\\).",
      "\\(12\\pi\\,\\mathrm{cm^2/s}\\)",
      "\\(6\\pi\\,\\mathrm{cm^2/s}\\)",
      "\\(4\\pi\\,\\mathrm{cm^2/s}\\)"
    ]
  },
  "ca-integral.legacy-1": {
    "source": [
      "∫₀² 3x² dx의 값은?",
      "원시함수 x³의 끝점 값을 뺀다.",
      "8",
      "12",
      "6"
    ],
    "en": [
      "Evaluate \\(\\int_0^2 3x^2\\,dx\\).",
      "Subtract the endpoint values of the antiderivative \\(x^3\\) in upper-minus-lower order.",
      "\\(8\\)",
      "\\(12\\)",
      "\\(6\\)"
    ]
  },
  "ca-integral.legacy-2": {
    "source": [
      "균등분할한 [0,1]에서 f(x)=x의 오른쪽 끝점 리만합은 n→∞일 때 어디로 가는가?",
      "합은 (1+⋯+n)/n²=(n+1)/(2n)이다.",
      "1/2",
      "1",
      "0"
    ],
    "en": [
      "For \\(f(x)=x\\) on \\([0,1]\\), where does the right-endpoint Riemann sum for \\(n\\) equal subintervals converge as \\(n\\to\\infty\\)?",
      "The sum is \\(\\frac{1+\\cdots+n}{n^2}=\\frac{n+1}{2n}\\).",
      "\\(\\frac12\\)",
      "\\(1\\)",
      "\\(0\\)"
    ]
  },
  "ca-integral.legacy-3": {
    "source": [
      "f가 홀함수이고 [−2,2]에서 연속일 때 ∫₋₂² f(x) dx는?",
      "양쪽의 부호 있는 넓이가 상쇄된다.",
      "0",
      "2",
      "항상 양수"
    ],
    "en": [
      "If \\(f\\) is odd and continuous on \\([-2,2]\\), what is \\(\\int_{-2}^2 f(x)\\,dx\\)?",
      "The signed areas on the two sides cancel.",
      "\\(0\\)",
      "\\(2\\)",
      "It is always positive."
    ]
  },
  "ca-integral.legacy-4": {
    "source": [
      "∫₁⁴ f(x) dx=7이면 ∫₄¹ f(x) dx는?",
      "적분 구간의 방향을 바꾸면 부호가 바뀐다.",
      "−7",
      "7",
      "1/7"
    ],
    "en": [
      "If \\(\\int_1^4 f(x)\\,dx=7\\), what is \\(\\int_4^1 f(x)\\,dx\\)?",
      "Reversing the limits of integration changes the sign.",
      "\\(-7\\)",
      "\\(7\\)",
      "\\(\\frac17\\)"
    ]
  },
  "ca-integral.legacy-5": {
    "source": [
      "f(x)=2x의 [0,4]에서의 평균값은?",
      "적분값 16을 구간 길이 4로 나눈다.",
      "4",
      "8",
      "16"
    ],
    "en": [
      "What is the average value of \\(f(x)=2x\\) on \\([0,4]\\)?",
      "Divide the integral, \\(16\\), by the interval length \\(4\\).",
      "\\(4\\)",
      "\\(8\\)",
      "\\(16\\)"
    ]
  },
  "ca-ftc.legacy-1": {
    "source": [
      "F(x)=∫₁ˣ cos(t²) dt이면 F′(x)는?",
      "미적분학의 기본정리에 의해 상한에서의 피적분함수 값이다.",
      "cos(x²)",
      "−2x sin(x²)",
      "cos(1)"
    ],
    "en": [
      "If \\(F(x)=\\int_1^x\\cos(t^2)\\,dt\\), what is \\(F'(x)\\)?",
      "By the fundamental theorem of calculus, evaluate the integrand at the upper limit.",
      "\\(\\cos(x^2)\\)",
      "\\(-2x\\sin(x^2)\\)",
      "\\(\\cos(1)\\)"
    ]
  },
  "ca-ftc.legacy-2": {
    "source": [
      "x>0에서 G(x)=∫₀ˣ² eᵗ dt이면 G′(x)는?",
      "상한 x²의 도함수도 곱한다.",
      "2xe^(x²)",
      "e^(x²)",
      "2xeˣ"
    ],
    "en": [
      "For \\(x>0\\), let \\(G(x)=\\int_0^{x^2}e^t\\,dt\\). What is \\(G'(x)\\)?",
      "Also multiply by the derivative of the upper limit \\(x^2\\).",
      "\\(2xe^{x^2}\\)",
      "\\(e^{x^2}\\)",
      "\\(2xe^x\\)"
    ]
  },
  "ca-ftc.legacy-3": {
    "source": [
      "[1,3]에서 f가 연속이고 F′=f, F(1)=4, F(3)=10이면 ∫₁³ f(x) dx는?",
      "정적분은 원시함수의 증가량이다.",
      "6",
      "14",
      "10"
    ],
    "en": [
      "Suppose \\(f\\) is continuous on \\([1,3]\\), \\(F'=f\\), \\(F(1)=4\\), and \\(F(3)=10\\). What is \\(\\int_1^3 f(x)\\,dx\\)?",
      "The definite integral is the change in the antiderivative.",
      "\\(6\\)",
      "\\(14\\)",
      "\\(10\\)"
    ]
  },
  "ca-ftc.legacy-4": {
    "source": [
      "f가 연속일 때 ∫ₓ¹ f(t) dt를 x로 미분하면?",
      "적분을 −∫₁ˣ f(t) dt로 바꾼다.",
      "−f(x)",
      "f(x)",
      "f(1)−f(x)"
    ],
    "en": [
      "If \\(f\\) is continuous, what is the derivative with respect to \\(x\\) of \\(\\int_x^1 f(t)\\,dt\\)?",
      "Rewrite the integral as \\(-\\int_1^x f(t)\\,dt\\).",
      "\\(-f(x)\\)",
      "\\(f(x)\\)",
      "\\(f(1)-f(x)\\)"
    ]
  },
  "ca-ftc.legacy-5": {
    "source": [
      "속도 v(t)=3t², 초기 위치 s(0)=2이면 s(2)는?",
      "속도를 적분한 변위 8에 초기 위치를 더한다.",
      "10",
      "8",
      "14"
    ],
    "en": [
      "If velocity is \\(v(t)=3t^2\\) and the initial position is \\(s(0)=2\\), what is \\(s(2)\\)?",
      "Integrate the velocity to obtain displacement \\(8\\), then add the initial position.",
      "\\(10\\)",
      "\\(8\\)",
      "\\(14\\)"
    ]
  },
  "ca-int-app.legacy-1": {
    "source": [
      "0≤x≤1에서 y=x와 y=x² 사이 넓이는?",
      "위 함수에서 아래 함수를 뺀 x−x²를 적분한다.",
      "1/6",
      "1/3",
      "1/2"
    ],
    "en": [
      "Find the area between \\(y=x\\) and \\(y=x^2\\) for \\(0\\le x\\le1\\).",
      "Integrate the upper function minus the lower one, \\(x-x^2\\).",
      "\\(\\frac16\\)",
      "\\(\\frac13\\)",
      "\\(\\frac12\\)"
    ]
  },
  "ca-int-app.legacy-2": {
    "source": [
      "0≤x≤1에서 y=x 아래 영역을 x축 둘레로 회전시킨 부피는?",
      "원판 단면적 πx²를 적분한다.",
      "π/3",
      "π/2",
      "2π/3"
    ],
    "en": [
      "What is the volume obtained by rotating the region under \\(y=x\\) for \\(0\\le x\\le1\\) about the \\(x\\)-axis?",
      "Integrate the disk cross-sectional area \\(\\pi x^2\\).",
      "\\(\\frac\\pi3\\)",
      "\\(\\frac\\pi2\\)",
      "\\(\\frac{2\\pi}3\\)"
    ]
  },
  "ca-int-app.legacy-3": {
    "source": [
      "길이 2인 막대의 선밀도가 ρ(x)=3x (0≤x≤2)일 때 질량은?",
      "질량은 선밀도의 적분 ∫₀²3x dx이다.",
      "6",
      "12",
      "3"
    ],
    "en": [
      "A rod of length \\(2\\) has linear density \\(\\rho(x)=3x\\) for \\(0\\le x\\le2\\). What is its mass?",
      "The mass is the integral of the density, \\(\\int_0^2 3x\\,dx\\).",
      "\\(6\\)",
      "\\(12\\)",
      "\\(3\\)"
    ]
  },
  "ca-int-app.legacy-4": {
    "source": [
      "힘 F(x)=2x N이 이동 방향으로 작용할 때 x=0 m에서 3 m까지 한 일은?",
      "일은 힘의 거리 적분 ∫₀³2x dx이다.",
      "9 J",
      "6 J",
      "18 J"
    ],
    "en": [
      "A force \\(F(x)=2x\\,\\mathrm N\\) acts in the direction of motion. What is the work done from \\(x=0\\,\\mathrm m\\) to \\(x=3\\,\\mathrm m\\)?",
      "Work is the integral of force over distance, \\(\\int_0^3 2x\\,dx\\).",
      "\\(9\\,\\mathrm J\\)",
      "\\(6\\,\\mathrm J\\)",
      "\\(18\\,\\mathrm J\\)"
    ]
  },
  "ca-int-app.legacy-5": {
    "source": [
      "y=3x (0≤x≤2)의 호의 길이는?",
      "길이 요소 √(1+(y′)²)dx를 적분한다.",
      "2√10",
      "6",
      "2√3"
    ],
    "en": [
      "What is the arc length of \\(y=3x\\) for \\(0\\le x\\le2\\)?",
      "Integrate the arc length element \\(\\sqrt{1+(y')^2}\\,dx\\).",
      "\\(2\\sqrt{10}\\)",
      "\\(6\\)",
      "\\(2\\sqrt3\\)"
    ]
  },
  "ca-techniques.legacy-1": {
    "source": [
      "∫₀¹ 2x/(1+x²) dx는?",
      "u=1+x²이면 적분은 ∫₁²du/u이다.",
      "ln 2",
      "1/2",
      "2 ln 2"
    ],
    "en": [
      "Evaluate \\(\\int_0^1 \\frac{2x}{1+x^2}\\,dx\\).",
      "With \\(u=1+x^2\\), the integral becomes \\(\\int_1^2\\frac{du}{u}\\).",
      "\\(\\ln 2\\)",
      "\\(\\frac12\\)",
      "\\(2\\ln 2\\)"
    ]
  },
  "ca-techniques.legacy-2": {
    "source": [
      "∫x eˣ dx의 원시함수 하나는?",
      "부분적분에서 x를 미분하고 eˣ를 적분한다.",
      "eˣ(x−1)",
      "x²eˣ/2",
      "eˣ(x+1)"
    ],
    "en": [
      "Which is an antiderivative of \\(x e^x\\)?",
      "For integration by parts, differentiate \\(x\\) and integrate \\(e^x\\).",
      "\\(e^x(x-1)\\)",
      "\\(x^2e^x/2\\)",
      "\\(e^x(x+1)\\)"
    ]
  },
  "ca-techniques.legacy-3": {
    "source": [
      "x≠0,−1에서 1/[x(x+1)]의 부분분수 분해는?",
      "공통분모를 취하면 분자가 (x+1)−x=1이다.",
      "1/x−1/(x+1)",
      "1/x+1/(x+1)",
      "1/(x+1)−1/x"
    ],
    "en": [
      "For \\(x\\notin\\{0,-1\\}\\), what is the partial fraction decomposition of \\(\\frac1{x(x+1)}\\)?",
      "The numerator over a common denominator is \\((1+x)-x=1\\).",
      "\\(\\frac1x-\\frac1{x+1}\\)",
      "\\(\\frac1x+\\frac1{x+1}\\)",
      "\\(\\frac1{x+1}-\\frac1x\\)"
    ]
  },
  "ca-techniques.legacy-4": {
    "source": [
      "∫₀^(π/2) sin²x dx의 값은?",
      "반각 공식 sin²x=(1−cos 2x)/2를 적용한다.",
      "π/4",
      "π/2",
      "1/2"
    ],
    "en": [
      "Evaluate \\(\\int_0^{\\pi/2}\\sin^2 x\\,dx\\).",
      "Use the identity \\(\\sin^2x=(1-\\cos 2x)/2\\).",
      "\\(\\frac\\pi4\\)",
      "\\(\\frac\\pi2\\)",
      "\\(\\frac12\\)"
    ]
  },
  "ca-techniques.legacy-5": {
    "source": [
      "∫₁^∞ x⁻² dx의 값은?",
      "∫₁ᴿ x⁻² dx=1−1/R의 극한은 1이다.",
      "1",
      "0",
      "발산"
    ],
    "en": [
      "Evaluate \\(\\int_1^\\infty x^{-2}\\,dx\\).",
      "The limit of \\(\\int_1^R x^{-2}\\,dx=1-\\frac1R\\) as \\(R\\to\\infty\\) is \\(1\\).",
      "\\(1\\)",
      "\\(0\\)",
      "The integral diverges."
    ]
  },
  "ca-series.legacy-1": {
    "source": [
      "무한급수 1+1/3+1/9+⋯의 합은?",
      "공비 1/3인 등비급수의 합은 1/(1−1/3)이다.",
      "3/2",
      "4/3",
      "3"
    ],
    "en": [
      "What is the sum of the infinite series \\(1+\\frac13+\\frac19+\\cdots\\)?",
      "The geometric series has ratio \\(1/3\\), so its sum is \\(1/(1-1/3)\\).",
      "\\(\\frac32\\)",
      "\\(\\frac43\\)",
      "\\(3\\)"
    ]
  },
  "ca-series.legacy-2": {
    "source": [
      "양항급수 Σₙ₌₁^∞ 1/nᵖ가 수렴하는 조건은?",
      "p-급수의 적분 판정에서 경계 p=1은 발산한다.",
      "p>1",
      "p>0",
      "p≥1"
    ],
    "en": [
      "For which \\(p\\) does the positive-term series \\(\\sum_{n=1}^{\\infty}\\frac1{n^p}\\) converge?",
      "The integral test gives divergence at the boundary \\(p=1\\).",
      "\\(p>1\\)",
      "\\(p>0\\)",
      "\\(p\\ge1\\)"
    ]
  },
  "ca-series.legacy-3": {
    "source": [
      "수열 aₙ→2일 때 급수 Σaₙ은?",
      "수렴급수의 일반항은 반드시 0으로 간다.",
      "발산한다",
      "2로 수렴한다",
      "절대수렴한다"
    ],
    "en": [
      "If a sequence satisfies \\(a_n\\to2\\), what happens to \\(\\sum a_n\\)?",
      "The terms of a convergent series must tend to \\(0\\).",
      "It diverges.",
      "It converges to \\(2\\).",
      "It converges absolutely."
    ]
  },
  "ca-series.legacy-4": {
    "source": [
      "Σₙ₌₁^∞ (−1)ⁿ⁻¹/n은 어떻게 수렴하는가?",
      "교대급수 판정은 통과하지만 절댓값 급수는 조화급수다.",
      "조건수렴",
      "절대수렴",
      "발산"
    ],
    "en": [
      "How does \\(\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}n\\) converge?",
      "It passes the alternating series test, but the series of absolute values is the harmonic series.",
      "It converges conditionally.",
      "It converges absolutely.",
      "It diverges."
    ]
  },
  "ca-series.legacy-5": {
    "source": [
      "Σₙ₌₁^∞ 1/[n(n+1)]의 합은?",
      "항을 1/n−1/(n+1)로 쓰면 부분합은 1−1/(N+1)이다.",
      "1",
      "2",
      "1/2"
    ],
    "en": [
      "What is the sum of \\(\\sum_{n=1}^{\\infty}\\frac1{n(n+1)}\\)?",
      "Writing the term as \\(\\frac1n-\\frac1{n+1}\\) gives partial sum \\(1-\\frac1{N+1}\\).",
      "\\(1\\)",
      "\\(2\\)",
      "\\(\\frac12\\)"
    ]
  },
  "ca-calculus-intro.legacy-1": {
    "source": [
      "f(x)=x²일 때 (f(3+h)−f(3))/h의 h→0 극한은?",
      "(6h+h²)/h=6+h이다.",
      "6",
      "9",
      "3"
    ],
    "en": [
      "For \\(f(x)=x^2\\), what is \\(\\lim_{h\\to0}\\frac{f(3+h)-f(3)}h\\)?",
      "\\(\\frac{6h+h^2}{h}=6+h\\) for \\(h\\ne0\\).",
      "\\(6\\)",
      "\\(9\\)",
      "\\(3\\)"
    ]
  },
  "ca-calculus-intro.legacy-2": {
    "source": [
      "위치 s(t)=t³−2t일 때 t=1에서 순간속도는?",
      "순간속도 s′(t)=3t²−2에 1을 대입한다.",
      "1",
      "−1",
      "3"
    ],
    "en": [
      "If position is \\(s(t)=t^3-2t\\), what is the instantaneous velocity at \\(t=1\\)?",
      "Substitute \\(t=1\\) into \\(s'(t)=3t^2-2\\).",
      "\\(1\\)",
      "\\(-1\\)",
      "\\(3\\)"
    ]
  },
  "ca-calculus-intro.legacy-3": {
    "source": [
      "균등분할한 [0,1]에서 f(x)=x의 오른쪽 끝점 리만합은 n→∞일 때 어디로 가는가?",
      "합은 (1+⋯+n)/n²=(n+1)/(2n)이다.",
      "1/2",
      "1",
      "0"
    ],
    "en": [
      "For \\(f(x)=x\\) on \\([0,1]\\), where does the right-endpoint Riemann sum for \\(n\\) equal subintervals converge as \\(n\\to\\infty\\)?",
      "The sum is \\(\\frac{1+\\cdots+n}{n^2}=\\frac{n+1}{2n}\\).",
      "\\(\\frac12\\)",
      "\\(1\\)",
      "\\(0\\)"
    ]
  },
  "ca-calculus-intro.legacy-4": {
    "source": [
      "F(x)=∫₁ˣ cos(t²) dt이면 F′(x)는?",
      "미적분학의 기본정리에 의해 상한에서의 피적분함수 값이다.",
      "cos(x²)",
      "−2x sin(x²)",
      "cos(1)"
    ],
    "en": [
      "If \\(F(x)=\\int_1^x\\cos(t^2)\\,dt\\), what is \\(F'(x)\\)?",
      "By the fundamental theorem of calculus, evaluate the integrand at the upper limit.",
      "\\(\\cos(x^2)\\)",
      "\\(-2x\\sin(x^2)\\)",
      "\\(\\cos(1)\\)"
    ]
  },
  "ca-calculus-intro.legacy-5": {
    "source": [
      "속도 v(t)=3t², 초기 위치 s(0)=2이면 s(2)는?",
      "속도를 적분한 변위 8에 초기 위치를 더한다.",
      "10",
      "8",
      "14"
    ],
    "en": [
      "If velocity is \\(v(t)=3t^2\\) and the initial position is \\(s(0)=2\\), what is \\(s(2)\\)?",
      "Integrate the velocity to obtain displacement \\(8\\), then add the initial position.",
      "\\(10\\)",
      "\\(8\\)",
      "\\(14\\)"
    ]
  },
  "ca-calculus-tools.legacy-1": {
    "source": [
      "f(x)=x²eˣ일 때 f′(1)은?",
      "곱의 법칙으로 f′(x)=(2x+x²)eˣ이다.",
      "3e",
      "2e",
      "e"
    ],
    "en": [
      "If \\(f(x)=x^2 e^x\\), what is \\(f'(1)\\)?",
      "The product rule gives \\(f'(x)=(2x+x^2)e^x\\).",
      "\\(3e\\)",
      "\\(2e\\)",
      "\\(e\\)"
    ]
  },
  "ca-calculus-tools.legacy-2": {
    "source": [
      "f(x)=sin(x²)의 도함수는?",
      "합성함수 미분법을 적용한다.",
      "2x cos(x²)",
      "cos(2x)",
      "2x sin(x²)"
    ],
    "en": [
      "What is the derivative of \\(f(x)=\\sin(x^2)\\)?",
      "Apply the chain rule.",
      "\\(2x\\cos(x^2)\\)",
      "\\(\\cos(2x)\\)",
      "\\(2x\\sin(x^2)\\)"
    ]
  },
  "ca-calculus-tools.legacy-3": {
    "source": [
      "∫₀¹ 2x/(1+x²) dx는?",
      "u=1+x²이면 적분은 ∫₁²du/u이다.",
      "ln 2",
      "1/2",
      "2 ln 2"
    ],
    "en": [
      "Evaluate \\(\\int_0^1 \\frac{2x}{1+x^2}\\,dx\\).",
      "With \\(u=1+x^2\\), the integral becomes \\(\\int_1^2\\frac{du}{u}\\).",
      "\\(\\ln 2\\)",
      "\\(\\frac12\\)",
      "\\(2\\ln 2\\)"
    ]
  },
  "ca-calculus-tools.legacy-4": {
    "source": [
      "∫x eˣ dx의 원시함수 하나는?",
      "부분적분에서 x를 미분하고 eˣ를 적분한다.",
      "eˣ(x−1)",
      "x²eˣ/2",
      "eˣ(x+1)"
    ],
    "en": [
      "Which is an antiderivative of \\(x e^x\\)?",
      "For integration by parts, differentiate \\(x\\) and integrate \\(e^x\\).",
      "\\(e^x(x-1)\\)",
      "\\(x^2e^x/2\\)",
      "\\(e^x(x+1)\\)"
    ]
  },
  "ca-calculus-tools.legacy-5": {
    "source": [
      "x≠0,−1에서 1/[x(x+1)]의 부분분수 분해는?",
      "공통분모를 취하면 분자가 (x+1)−x=1이다.",
      "1/x−1/(x+1)",
      "1/x+1/(x+1)",
      "1/(x+1)−1/x"
    ],
    "en": [
      "For \\(x\\notin\\{0,-1\\}\\), what is the partial fraction decomposition of \\(\\frac1{x(x+1)}\\)?",
      "The numerator over a common denominator is \\((1+x)-x=1\\).",
      "\\(\\frac1x-\\frac1{x+1}\\)",
      "\\(\\frac1x+\\frac1{x+1}\\)",
      "\\(\\frac1{x+1}-\\frac1x\\)"
    ]
  },
  "ca-physics-geometry.legacy-3": {
    "source": [
      "0≤x≤1에서 y=x와 y=x² 사이 넓이는?",
      "위 함수에서 아래 함수를 뺀 x−x²를 적분한다.",
      "1/6",
      "1/3",
      "1/2"
    ],
    "en": [
      "Find the area between \\(y=x\\) and \\(y=x^2\\) for \\(0\\le x\\le1\\).",
      "Integrate the upper function minus the lower one, \\(x-x^2\\).",
      "\\(\\frac16\\)",
      "\\(\\frac13\\)",
      "\\(\\frac12\\)"
    ]
  },
  "ca-physics-geometry.legacy-4": {
    "source": [
      "힘 F(x)=2x N이 이동 방향으로 작용할 때 x=0 m에서 3 m까지 한 일은?",
      "일은 힘의 거리 적분 ∫₀³2x dx이다.",
      "9 J",
      "6 J",
      "18 J"
    ],
    "en": [
      "A force \\(F(x)=2x\\,\\mathrm N\\) acts in the direction of motion. What is the work done from \\(x=0\\,\\mathrm m\\) to \\(x=3\\,\\mathrm m\\)?",
      "Work is the integral of force over distance, \\(\\int_0^3 2x\\,dx\\).",
      "\\(9\\,\\mathrm J\\)",
      "\\(6\\,\\mathrm J\\)",
      "\\(18\\,\\mathrm J\\)"
    ]
  },
  "ca-extended-apps.legacy-1": {
    "source": [
      "길이 2인 막대의 선밀도가 ρ(x)=3x (0≤x≤2)일 때 질량은?",
      "질량은 선밀도의 적분 ∫₀²3x dx이다.",
      "6",
      "12",
      "3"
    ],
    "en": [
      "A rod of length \\(2\\) has linear density \\(\\rho(x)=3x\\) for \\(0\\le x\\le2\\). What is its mass?",
      "The mass is the integral of the density, \\(\\int_0^2 3x\\,dx\\).",
      "\\(6\\)",
      "\\(12\\)",
      "\\(3\\)"
    ]
  },
  "ca-extended-apps.legacy-2": {
    "source": [
      "힘 F(x)=2x N이 이동 방향으로 작용할 때 x=0 m에서 3 m까지 한 일은?",
      "일은 힘의 거리 적분 ∫₀³2x dx이다.",
      "9 J",
      "6 J",
      "18 J"
    ],
    "en": [
      "A force \\(F(x)=2x\\,\\mathrm N\\) acts in the direction of motion. What is the work done from \\(x=0\\,\\mathrm m\\) to \\(x=3\\,\\mathrm m\\)?",
      "Work is the integral of force over distance, \\(\\int_0^3 2x\\,dx\\).",
      "\\(9\\,\\mathrm J\\)",
      "\\(6\\,\\mathrm J\\)",
      "\\(18\\,\\mathrm J\\)"
    ]
  },
  "ca-extended-apps.legacy-3": {
    "source": [
      "y=3x (0≤x≤2)의 호의 길이는?",
      "길이 요소 √(1+(y′)²)dx를 적분한다.",
      "2√10",
      "6",
      "2√3"
    ],
    "en": [
      "What is the arc length of \\(y=3x\\) for \\(0\\le x\\le2\\)?",
      "Integrate the arc length element \\(\\sqrt{1+(y')^2}\\,dx\\).",
      "\\(2\\sqrt{10}\\)",
      "\\(6\\)",
      "\\(2\\sqrt3\\)"
    ]
  },
  "ca-extended-apps.legacy-5": {
    "source": [
      "f(x)=2x의 [0,4]에서의 평균값은?",
      "적분값 16을 구간 길이 4로 나눈다.",
      "4",
      "8",
      "16"
    ],
    "en": [
      "What is the average value of \\(f(x)=2x\\) on \\([0,4]\\)?",
      "Divide the integral, \\(16\\), by the interval length \\(4\\).",
      "\\(4\\)",
      "\\(8\\)",
      "\\(16\\)"
    ]
  },
  "ca-limits-deriv.legacy-4": {
    "source": [
      "f(x)=x²일 때 (f(3+h)−f(3))/h의 h→0 극한은?",
      "(6h+h²)/h=6+h이다.",
      "6",
      "9",
      "3"
    ],
    "en": [
      "For \\(f(x)=x^2\\), what is \\(\\lim_{h\\to0}\\frac{f(3+h)-f(3)}h\\)?",
      "\\(\\frac{6h+h^2}{h}=6+h\\) for \\(h\\ne0\\).",
      "\\(6\\)",
      "\\(9\\)",
      "\\(3\\)"
    ]
  },
  "ca-limits-deriv.legacy-5": {
    "source": [
      "f(x)=∣x∣가 x=0에서 미분 가능하지 않은 이유는?",
      "왼쪽 기울기는 −1, 오른쪽 기울기는 1이다.",
      "좌우 미분계수가 다르다",
      "함수가 불연속이다",
      "함숫값이 0이다"
    ],
    "en": [
      "Why is \\(f(x)=\\lvert x\\rvert\\) not differentiable at \\(x=0\\)?",
      "The left-hand slope is \\(-1\\), while the right-hand slope is \\(1\\).",
      "Its one-sided derivatives are unequal.",
      "The function is discontinuous.",
      "The function value is zero."
    ]
  },
  "ca-series-improper.legacy-3": {
    "source": [
      "양항급수 Σₙ₌₁^∞ 1/nᵖ가 수렴하는 조건은?",
      "p-급수의 적분 판정에서 경계 p=1은 발산한다.",
      "p>1",
      "p>0",
      "p≥1"
    ],
    "en": [
      "For which \\(p\\) does the positive-term series \\(\\sum_{n=1}^{\\infty}\\frac1{n^p}\\) converge?",
      "The integral test gives divergence at the boundary \\(p=1\\).",
      "\\(p>1\\)",
      "\\(p>0\\)",
      "\\(p\\ge1\\)"
    ]
  },
  "ca-series-improper.legacy-4": {
    "source": [
      "Σₙ₌₁^∞ (−1)ⁿ⁻¹/n은 어떻게 수렴하는가?",
      "교대급수 판정은 통과하지만 절댓값 급수는 조화급수다.",
      "조건수렴",
      "절대수렴",
      "발산"
    ],
    "en": [
      "How does \\(\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}n\\) converge?",
      "It passes the alternating series test, but the series of absolute values is the harmonic series.",
      "It converges conditionally.",
      "It converges absolutely.",
      "It diverges."
    ]
  },
  "ca-series-improper.legacy-5": {
    "source": [
      "∫₁^∞ x⁻² dx의 값은?",
      "∫₁ᴿ x⁻² dx=1−1/R의 극한은 1이다.",
      "1",
      "0",
      "발산"
    ],
    "en": [
      "Evaluate \\(\\int_1^\\infty x^{-2}\\,dx\\).",
      "The limit of \\(\\int_1^R x^{-2}\\,dx=1-\\frac1R\\) as \\(R\\to\\infty\\) is \\(1\\).",
      "\\(1\\)",
      "\\(0\\)",
      "The integral diverges."
    ]
  },
  "ca-series-mixed.legacy-2": {
    "source": [
      "무한급수 1+1/3+1/9+⋯의 합은?",
      "공비 1/3인 등비급수의 합은 1/(1−1/3)이다.",
      "3/2",
      "4/3",
      "3"
    ],
    "en": [
      "What is the sum of the infinite series \\(1+\\frac13+\\frac19+\\cdots\\)?",
      "The geometric series has ratio \\(1/3\\), so its sum is \\(1/(1-1/3)\\).",
      "\\(\\frac32\\)",
      "\\(\\frac43\\)",
      "\\(3\\)"
    ]
  },
  "ca-series-mixed.legacy-3": {
    "source": [
      "양항급수 Σₙ₌₁^∞ 1/nᵖ가 수렴하는 조건은?",
      "p-급수의 적분 판정에서 경계 p=1은 발산한다.",
      "p>1",
      "p>0",
      "p≥1"
    ],
    "en": [
      "For which \\(p\\) does the positive-term series \\(\\sum_{n=1}^{\\infty}\\frac1{n^p}\\) converge?",
      "The integral test gives divergence at the boundary \\(p=1\\).",
      "\\(p>1\\)",
      "\\(p>0\\)",
      "\\(p\\ge1\\)"
    ]
  },
  "ca-series-mixed.legacy-4": {
    "source": [
      "Σₙ₌₁^∞ (−1)ⁿ⁻¹/n은 어떻게 수렴하는가?",
      "교대급수 판정은 통과하지만 절댓값 급수는 조화급수다.",
      "조건수렴",
      "절대수렴",
      "발산"
    ],
    "en": [
      "How does \\(\\sum_{n=1}^{\\infty}\\frac{(-1)^{n-1}}n\\) converge?",
      "It passes the alternating series test, but the series of absolute values is the harmonic series.",
      "It converges conditionally.",
      "It converges absolutely.",
      "It diverges."
    ]
  },
  "ca-inverse-int.legacy-2": {
    "source": [
      "∫₀¹ 2x/(1+x²) dx는?",
      "u=1+x²이면 적분은 ∫₁²du/u이다.",
      "ln 2",
      "1/2",
      "2 ln 2"
    ],
    "en": [
      "Evaluate \\(\\int_0^1 \\frac{2x}{1+x^2}\\,dx\\).",
      "With \\(u=1+x^2\\), the integral becomes \\(\\int_1^2\\frac{du}{u}\\).",
      "\\(\\ln 2\\)",
      "\\(\\frac12\\)",
      "\\(2\\ln 2\\)"
    ]
  },
  "ca-inverse-int.legacy-5": {
    "source": [
      "x>0에서 G(x)=∫₀ˣ² eᵗ dt이면 G′(x)는?",
      "상한 x²의 도함수도 곱한다.",
      "2xe^(x²)",
      "e^(x²)",
      "2xeˣ"
    ],
    "en": [
      "For \\(x>0\\), let \\(G(x)=\\int_0^{x^2}e^t\\,dt\\). What is \\(G'(x)\\)?",
      "Also multiply by the derivative of the upper limit \\(x^2\\).",
      "\\(2xe^{x^2}\\)",
      "\\(e^{x^2}\\)",
      "\\(2xe^x\\)"
    ]
  },
  "ca-openstax-int.legacy-1": {
    "source": [
      "∫₀² 3x² dx의 값은?",
      "원시함수 x³의 끝점 값을 뺀다.",
      "8",
      "12",
      "6"
    ],
    "en": [
      "Evaluate \\(\\int_0^2 3x^2\\,dx\\).",
      "Subtract the endpoint values of the antiderivative \\(x^3\\) in upper-minus-lower order.",
      "\\(8\\)",
      "\\(12\\)",
      "\\(6\\)"
    ]
  },
  "ca-openstax-int.legacy-2": {
    "source": [
      "균등분할한 [0,1]에서 f(x)=x의 오른쪽 끝점 리만합은 n→∞일 때 어디로 가는가?",
      "합은 (1+⋯+n)/n²=(n+1)/(2n)이다.",
      "1/2",
      "1",
      "0"
    ],
    "en": [
      "For \\(f(x)=x\\) on \\([0,1]\\), where does the right-endpoint Riemann sum for \\(n\\) equal subintervals converge as \\(n\\to\\infty\\)?",
      "The sum is \\(\\frac{1+\\cdots+n}{n^2}=\\frac{n+1}{2n}\\).",
      "\\(\\frac12\\)",
      "\\(1\\)",
      "\\(0\\)"
    ]
  },
  "ca-openstax-int.legacy-3": {
    "source": [
      "∫₁⁴ f(x) dx=7이면 ∫₄¹ f(x) dx는?",
      "적분 구간의 방향을 바꾸면 부호가 바뀐다.",
      "−7",
      "7",
      "1/7"
    ],
    "en": [
      "If \\(\\int_1^4 f(x)\\,dx=7\\), what is \\(\\int_4^1 f(x)\\,dx\\)?",
      "Reversing the limits of integration changes the sign.",
      "\\(-7\\)",
      "\\(7\\)",
      "\\(\\frac17\\)"
    ]
  },
  "ca-openstax-int.legacy-4": {
    "source": [
      "F(x)=∫₁ˣ cos(t²) dt이면 F′(x)는?",
      "미적분학의 기본정리에 의해 상한에서의 피적분함수 값이다.",
      "cos(x²)",
      "−2x sin(x²)",
      "cos(1)"
    ],
    "en": [
      "If \\(F(x)=\\int_1^x\\cos(t^2)\\,dt\\), what is \\(F'(x)\\)?",
      "By the fundamental theorem of calculus, evaluate the integrand at the upper limit.",
      "\\(\\cos(x^2)\\)",
      "\\(-2x\\sin(x^2)\\)",
      "\\(\\cos(1)\\)"
    ]
  },
  "ca-openstax-int.legacy-5": {
    "source": [
      "속도 v(t)=3t², 초기 위치 s(0)=2이면 s(2)는?",
      "속도를 적분한 변위 8에 초기 위치를 더한다.",
      "10",
      "8",
      "14"
    ],
    "en": [
      "If velocity is \\(v(t)=3t^2\\) and the initial position is \\(s(0)=2\\), what is \\(s(2)\\)?",
      "Integrate the velocity to obtain displacement \\(8\\), then add the initial position.",
      "\\(10\\)",
      "\\(8\\)",
      "\\(14\\)"
    ]
  },
  "ca-deriv-theory.legacy-1": {
    "source": [
      "f(x)=x²일 때 (f(3+h)−f(3))/h의 h→0 극한은?",
      "(6h+h²)/h=6+h이다.",
      "6",
      "9",
      "3"
    ],
    "en": [
      "For \\(f(x)=x^2\\), what is \\(\\lim_{h\\to0}\\frac{f(3+h)-f(3)}h\\)?",
      "\\(\\frac{6h+h^2}{h}=6+h\\) for \\(h\\ne0\\).",
      "\\(6\\)",
      "\\(9\\)",
      "\\(3\\)"
    ]
  },
  "ca-deriv-theory.legacy-2": {
    "source": [
      "f(x)=∣x∣가 x=0에서 미분 가능하지 않은 이유는?",
      "왼쪽 기울기는 −1, 오른쪽 기울기는 1이다.",
      "좌우 미분계수가 다르다",
      "함수가 불연속이다",
      "함숫값이 0이다"
    ],
    "en": [
      "Why is \\(f(x)=\\lvert x\\rvert\\) not differentiable at \\(x=0\\)?",
      "The left-hand slope is \\(-1\\), while the right-hand slope is \\(1\\).",
      "Its one-sided derivatives are unequal.",
      "The function is discontinuous.",
      "The function value is zero."
    ]
  },
  "ca-deriv-theory.legacy-3": {
    "source": [
      "f(x)=sin(x²)의 도함수는?",
      "합성함수 미분법을 적용한다.",
      "2x cos(x²)",
      "cos(2x)",
      "2x sin(x²)"
    ],
    "en": [
      "What is the derivative of \\(f(x)=\\sin(x^2)\\)?",
      "Apply the chain rule.",
      "\\(2x\\cos(x^2)\\)",
      "\\(\\cos(2x)\\)",
      "\\(2x\\sin(x^2)\\)"
    ]
  }
});
