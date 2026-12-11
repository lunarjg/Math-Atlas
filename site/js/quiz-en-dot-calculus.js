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
  },
  "ca-power.legacy-1": {
    "source": [
      "Σₙ₌₀^∞ (x/3)ⁿ의 수렴반경은?",
      "공비의 절댓값이 1보다 작은 범위는 −3<x<3이다.",
      "3",
      "1/3",
      "1"
    ],
    "en": [
      "What is the radius of convergence of \\(\\sum_{n=0}^\\infty (x/3)^n\\)?",
      "The common ratio has absolute value less than \\(1\\) when \\(-3<x<3\\).",
      "\\(3\\)",
      "\\(1/3\\)",
      "\\(1\\)"
    ]
  },
  "ca-series-mixed.legacy-5": {
    "source": [
      "Σₙ₌₀^∞ (x/3)ⁿ의 수렴반경은?",
      "공비의 절댓값이 1보다 작은 범위는 −3<x<3이다.",
      "3",
      "1/3",
      "1"
    ],
    "en": [
      "What is the radius of convergence of \\(\\sum_{n=0}^\\infty (x/3)^n\\)?",
      "The common ratio has absolute value less than \\(1\\) when \\(-3<x<3\\).",
      "\\(3\\)",
      "\\(1/3\\)",
      "\\(1\\)"
    ]
  },
  "ca-power-taylor.legacy-1": {
    "source": [
      "Σₙ₌₀^∞ (x/3)ⁿ의 수렴반경은?",
      "공비의 절댓값이 1보다 작은 범위는 −3<x<3이다.",
      "3",
      "1/3",
      "1"
    ],
    "en": [
      "What is the radius of convergence of \\(\\sum_{n=0}^\\infty (x/3)^n\\)?",
      "The common ratio has absolute value less than \\(1\\) when \\(-3<x<3\\).",
      "\\(3\\)",
      "\\(1/3\\)",
      "\\(1\\)"
    ]
  },
  "ca-power.legacy-2": {
    "source": [
      "Σₙ₌₁^∞ xⁿ/n이 x=−1과 x=1에서 보이는 거동은?",
      "왼쪽 끝은 교대조화급수이고 오른쪽 끝은 조화급수다.",
      "−1에서 수렴, 1에서 발산",
      "두 점 모두 수렴",
      "두 점 모두 발산"
    ],
    "en": [
      "How does \\(\\sum_{n=1}^\\infty x^n/n\\) behave at \\(x=-1\\) and \\(x=1\\)?",
      "The left endpoint gives the alternating harmonic series, and the right endpoint gives the harmonic series.",
      "It converges at \\(-1\\) and diverges at \\(1\\).",
      "It converges at both endpoints.",
      "It diverges at both endpoints."
    ]
  },
  "ca-power-taylor.legacy-2": {
    "source": [
      "Σₙ₌₁^∞ xⁿ/n이 x=−1과 x=1에서 보이는 거동은?",
      "왼쪽 끝은 교대조화급수이고 오른쪽 끝은 조화급수다.",
      "−1에서 수렴, 1에서 발산",
      "두 점 모두 수렴",
      "두 점 모두 발산"
    ],
    "en": [
      "How does \\(\\sum_{n=1}^\\infty x^n/n\\) behave at \\(x=-1\\) and \\(x=1\\)?",
      "The left endpoint gives the alternating harmonic series, and the right endpoint gives the harmonic series.",
      "It converges at \\(-1\\) and diverges at \\(1\\).",
      "It converges at both endpoints.",
      "It diverges at both endpoints."
    ]
  },
  "ca-power.legacy-3": {
    "source": [
      "1/(1−x)=Σₙ₌₀^∞ xⁿ을 항별 미분하면 −1<x<1에서 Σₙ₌₁^∞ nxⁿ⁻¹은?",
      "수렴반경 안에서 항별 미분이 가능하다.",
      "1/(1−x)²",
      "−1/(1−x)²",
      "1/(1+x)²"
    ],
    "en": [
      "Differentiate \\(1/(1-x)=\\sum_{n=0}^\\infty x^n\\) term by term. What is \\(\\sum_{n=1}^\\infty nx^{n-1}\\) for \\(-1<x<1\\)?",
      "Termwise differentiation is valid inside the radius of convergence.",
      "\\(\\frac{1}{(1-x)^2}\\)",
      "\\(-\\frac{1}{(1-x)^2}\\)",
      "\\(\\frac{1}{(1+x)^2}\\)"
    ]
  },
  "ca-power.legacy-4": {
    "source": [
      "중심 2, 수렴반경 4인 멱급수가 반드시 절대수렴하는 점은?",
      "중심에서 거리가 4 미만인 점은 내부에 있다. 끝점은 따로 조사한다.",
      "x=5",
      "x=6",
      "x=−2"
    ],
    "en": [
      "At which point must a power series centered at \\(2\\) with radius of convergence \\(4\\) converge absolutely?",
      "Points less than \\(4\\) units from the center are inside the interval; the endpoints must be checked separately.",
      "\\(x=5\\)",
      "\\(x=6\\)",
      "\\(x=-2\\)"
    ]
  },
  "ca-power-taylor.legacy-3": {
    "source": [
      "중심 2, 수렴반경 4인 멱급수가 반드시 절대수렴하는 점은?",
      "중심에서 거리가 4 미만인 점은 내부에 있다. 끝점은 따로 조사한다.",
      "x=5",
      "x=6",
      "x=−2"
    ],
    "en": [
      "At which point must a power series centered at \\(2\\) with radius of convergence \\(4\\) converge absolutely?",
      "Points less than \\(4\\) units from the center are inside the interval; the endpoints must be checked separately.",
      "\\(x=5\\)",
      "\\(x=6\\)",
      "\\(x=-2\\)"
    ]
  },
  "ca-power.legacy-5": {
    "source": [
      "멱급수 Σₙ₌₀^∞ xⁿ/n!의 수렴반경은?",
      "인접항 절댓값의 비는 고정된 x에서 ∣x∣/(n+1)→0이다.",
      "무한대",
      "1",
      "0"
    ],
    "en": [
      "What is the radius of convergence of \\(\\sum_{n=0}^\\infty x^n/n!\\)?",
      "For each fixed \\(x\\), the ratio of consecutive absolute term magnitudes is \\(\\lvert x\\rvert/(n+1)\\to0\\).",
      "Infinity",
      "\\(1\\)",
      "\\(0\\)"
    ]
  },
  "ca-taylor.legacy-1": {
    "source": [
      "eˣ의 0 중심 2차 테일러 다항식은?",
      "0에서 함수와 1·2계 도함수 값이 모두 1이다.",
      "1+x+x²/2",
      "1+x+x²",
      "x+x²/2"
    ],
    "en": [
      "What is the degree-two Taylor polynomial of \\(e^x\\) centered at \\(0\\)?",
      "At \\(0\\), the function and its first two derivatives all equal \\(1\\).",
      "\\(1+x+x^2/2\\)",
      "\\(1+x+x^2\\)",
      "\\(x+x^2/2\\)"
    ]
  },
  "ca-power-taylor.legacy-4": {
    "source": [
      "eˣ의 0 중심 2차 테일러 다항식은?",
      "0에서 함수와 1·2계 도함수 값이 모두 1이다.",
      "1+x+x²/2",
      "1+x+x²",
      "x+x²/2"
    ],
    "en": [
      "What is the degree-two Taylor polynomial of \\(e^x\\) centered at \\(0\\)?",
      "At \\(0\\), the function and its first two derivatives all equal \\(1\\).",
      "\\(1+x+x^2/2\\)",
      "\\(1+x+x^2\\)",
      "\\(x+x^2/2\\)"
    ]
  },
  "ca-taylor.legacy-2": {
    "source": [
      "sin x의 0 중심 테일러 전개에서 x³의 계수는?",
      "3계 도함수 −cos x의 0에서의 값을 3!로 나눈다.",
      "−1/6",
      "1/6",
      "−1/3"
    ],
    "en": [
      "What is the coefficient of \\(x^3\\) in the Taylor expansion of \\(\\sin x\\) about \\(0\\)?",
      "Evaluate the third derivative \\(-\\cos x\\) at \\(0\\) and divide by \\(3!\\).",
      "\\(-1/6\\)",
      "\\(1/6\\)",
      "\\(-1/3\\)"
    ]
  },
  "ca-power-taylor.legacy-5": {
    "source": [
      "sin x의 0 중심 테일러 전개에서 x³의 계수는?",
      "3계 도함수 −cos x의 0에서의 값을 3!로 나눈다.",
      "−1/6",
      "1/6",
      "−1/3"
    ],
    "en": [
      "What is the coefficient of \\(x^3\\) in the Taylor expansion of \\(\\sin x\\) about \\(0\\)?",
      "Evaluate the third derivative \\(-\\cos x\\) at \\(0\\) and divide by \\(3!\\).",
      "\\(-1/6\\)",
      "\\(1/6\\)",
      "\\(-1/3\\)"
    ]
  },
  "ca-taylor.legacy-3": {
    "source": [
      "f의 a 중심 1차 테일러 다항식은?",
      "a에서 함수값과 기울기가 원함수와 일치해야 한다.",
      "f(a)+f′(a)(x−a)",
      "f(a)+f′(a)x",
      "f′(a)+f(a)(x−a)"
    ],
    "en": [
      "What is the first-order Taylor polynomial of \\(f\\) centered at \\(a\\)?",
      "Its value and slope at \\(a\\) must agree with those of \\(f\\).",
      "\\(f(a)+f'(a)(x-a)\\)",
      "\\(f(a)+f'(a)x\\)",
      "\\(f'(a)+f(a)(x-a)\\)"
    ]
  },
  "ca-taylor.legacy-4": {
    "source": [
      "0≤x≤1에서 f의 3계 도함수 절댓값이 6 이하이다. 0 중심 2차 근사로 f(1)을 구할 때 보장되는 오차 상한은?",
      "라그랑주 나머지 상한은 6·1³/3!=1이다.",
      "1",
      "1/6",
      "0"
    ],
    "en": [
      "Suppose \\(\\lvert f'''(x)\\rvert\\le6\\) for \\(0\\le x\\le1\\). What error bound is guaranteed when approximating \\(f(1)\\) by the degree-two Taylor polynomial centered at \\(0\\)?",
      "The Lagrange remainder bound is \\(6\\cdot1^3/3!=1\\).",
      "\\(1\\)",
      "\\(1/6\\)",
      "\\(0\\)"
    ]
  },
  "ca-taylor.legacy-5": {
    "source": [
      "ln(1+x)의 0 중심 전개에서 x²의 계수는?",
      "두 번째 도함수는 −1/(1+x)²이고 계수는 f″(0)/2!이다.",
      "−1/2",
      "1/2",
      "−1"
    ],
    "en": [
      "What is the coefficient of \\(x^2\\) in the Taylor expansion of \\(\\ln(1+x)\\) about \\(0\\)?",
      "The second derivative is \\(-1/(1+x)^2\\), and the coefficient is \\(f''(0)/2!\\).",
      "\\(-1/2\\)",
      "\\(1/2\\)",
      "\\(-1\\)"
    ]
  },
  "ca-vectors.legacy-1": {
    "source": [
      "u=(1,2,−1), v=(2,0,2)의 내적은?",
      "성분별 곱을 더하면 2+0−2=0이다.",
      "0",
      "4",
      "−2"
    ],
    "en": [
      "What is the dot product of \\(u=(1,2,-1)\\) and \\(v=(2,0,2)\\)?",
      "The sum of the componentwise products is \\(2+0-2=0\\).",
      "\\(0\\)",
      "\\(4\\)",
      "\\(-2\\)"
    ]
  },
  "ca-euclidean.legacy-1": {
    "source": [
      "u=(1,2,−1), v=(2,0,2)의 내적은?",
      "성분별 곱을 더하면 2+0−2=0이다.",
      "0",
      "4",
      "−2"
    ],
    "en": [
      "What is the dot product of \\(u=(1,2,-1)\\) and \\(v=(2,0,2)\\)?",
      "The sum of the componentwise products is \\(2+0-2=0\\).",
      "\\(0\\)",
      "\\(4\\)",
      "\\(-2\\)"
    ]
  },
  "ca-vectors-matrices.legacy-1": {
    "source": [
      "u=(1,2,−1), v=(2,0,2)의 내적은?",
      "성분별 곱을 더하면 2+0−2=0이다.",
      "0",
      "4",
      "−2"
    ],
    "en": [
      "What is the dot product of \\(u=(1,2,-1)\\) and \\(v=(2,0,2)\\)?",
      "The sum of the componentwise products is \\(2+0-2=0\\).",
      "\\(0\\)",
      "\\(4\\)",
      "\\(-2\\)"
    ]
  },
  "ca-vectors.legacy-2": {
    "source": [
      "점 (1,2,3)에서 (4,2,7)까지의 거리는?",
      "차벡터 (3,0,4)의 길이는 √(9+16)이다.",
      "5",
      "7",
      "25"
    ],
    "en": [
      "What is the distance from \\((1,2,3)\\) to \\((4,2,7)\\)?",
      "The displacement vector \\((3,0,4)\\) has length \\(\\sqrt{9+16}\\).",
      "\\(5\\)",
      "\\(7\\)",
      "\\(25\\)"
    ]
  },
  "ca-euclidean.legacy-2": {
    "source": [
      "점 (1,2,3)에서 (4,2,7)까지의 거리는?",
      "차벡터 (3,0,4)의 길이는 √(9+16)이다.",
      "5",
      "7",
      "25"
    ],
    "en": [
      "What is the distance from \\((1,2,3)\\) to \\((4,2,7)\\)?",
      "The displacement vector \\((3,0,4)\\) has length \\(\\sqrt{9+16}\\).",
      "\\(5\\)",
      "\\(7\\)",
      "\\(25\\)"
    ]
  },
  "ca-vectors.legacy-3": {
    "source": [
      "벡터 (3,0,4)와 같은 방향의 단위벡터는?",
      "원래 벡터를 그 길이 5로 나눈다.",
      "(3/5,0,4/5)",
      "(3/25,0,4/25)",
      "(1,0,1)"
    ],
    "en": [
      "Which unit vector points in the same direction as \\((3,0,4)\\)?",
      "Divide the original vector by its length, \\(5\\).",
      "\\((3/5,0,4/5)\\)",
      "\\((3/25,0,4/25)\\)",
      "\\((1,0,1)\\)"
    ]
  },
  "ca-vectors.legacy-4": {
    "source": [
      "u=(2,3)을 x축에 직교사영한 벡터는?",
      "x축 방향 성분만 남긴다.",
      "(2,0)",
      "(0,3)",
      "(2,3)"
    ],
    "en": [
      "What is the orthogonal projection of \\(u=(2,3)\\) onto the \\(x\\)-axis?",
      "Keep only its component along the \\(x\\)-axis.",
      "\\((2,0)\\)",
      "\\((0,3)\\)",
      "\\((2,3)\\)"
    ]
  },
  "ca-vectors-matrices.legacy-2": {
    "source": [
      "u=(2,3)을 x축에 직교사영한 벡터는?",
      "x축 방향 성분만 남긴다.",
      "(2,0)",
      "(0,3)",
      "(2,3)"
    ],
    "en": [
      "What is the orthogonal projection of \\(u=(2,3)\\) onto the \\(x\\)-axis?",
      "Keep only its component along the \\(x\\)-axis.",
      "\\((2,0)\\)",
      "\\((0,3)\\)",
      "\\((2,3)\\)"
    ]
  },
  "ca-vectors.legacy-5": {
    "source": [
      "단위벡터 u,v의 끼인각이 60°일 때 내적 u·v는?",
      "내적은 두 길이의 곱에 끼인각의 코사인을 곱한 값이다.",
      "1/2",
      "√3/2",
      "1"
    ],
    "en": [
      "If the angle between the unit vectors \\(u\\) and \\(v\\) is \\(60^\\circ\\), what is \\(u\\cdot v\\)?",
      "The dot product is the product of their lengths times the cosine of the angle between them.",
      "\\(1/2\\)",
      "\\(\\sqrt{3}/2\\)",
      "\\(1\\)"
    ]
  },
  "ca-spatial.legacy-1": {
    "source": [
      "평면 x+2y−z=3의 법선벡터 하나는?",
      "좌변의 기울기 벡터가 평면에 수직이다.",
      "(1,2,−1)",
      "(1,−2,1)",
      "(3,0,0)"
    ],
    "en": [
      "Which vector is normal to the plane \\(x+2y-z=3\\)?",
      "The gradient of the left-hand side is perpendicular to the plane.",
      "\\((1,2,-1)\\)",
      "\\((1,-2,1)\\)",
      "\\((3,0,0)\\)"
    ]
  },
  "ca-euclidean.legacy-3": {
    "source": [
      "평면 x+2y−z=3의 법선벡터 하나는?",
      "좌변의 기울기 벡터가 평면에 수직이다.",
      "(1,2,−1)",
      "(1,−2,1)",
      "(3,0,0)"
    ],
    "en": [
      "Which vector is normal to the plane \\(x+2y-z=3\\)?",
      "The gradient of the left-hand side is perpendicular to the plane.",
      "\\((1,2,-1)\\)",
      "\\((1,-2,1)\\)",
      "\\((3,0,0)\\)"
    ]
  },
  "ca-spatial.legacy-2": {
    "source": [
      "점 (1,0,2)를 지나고 방향벡터가 (2,1,−1)인 직선 위의 점은?",
      "시점에 방향벡터의 한 배를 더한다.",
      "(3,1,1)",
      "(2,1,1)",
      "(1,1,1)"
    ],
    "en": [
      "Which point lies on the line through \\((1,0,2)\\) with direction vector \\((2,1,-1)\\)?",
      "Add one copy of the direction vector to the given point.",
      "\\((3,1,1)\\)",
      "\\((2,1,1)\\)",
      "\\((1,1,1)\\)"
    ]
  },
  "ca-euclidean.legacy-4": {
    "source": [
      "점 (1,0,2)를 지나고 방향벡터가 (2,1,−1)인 직선 위의 점은?",
      "시점에 방향벡터의 한 배를 더한다.",
      "(3,1,1)",
      "(2,1,1)",
      "(1,1,1)"
    ],
    "en": [
      "Which point lies on the line through \\((1,0,2)\\) with direction vector \\((2,1,-1)\\)?",
      "Add one copy of the direction vector to the given point.",
      "\\((3,1,1)\\)",
      "\\((2,1,1)\\)",
      "\\((1,1,1)\\)"
    ]
  },
  "ca-spatial.legacy-3": {
    "source": [
      "반지름 2, 중심 (1,0,−1)인 구의 방정식은?",
      "중심까지의 거리의 제곱이 4여야 한다.",
      "(x−1)²+y²+(z+1)²=4",
      "(x+1)²+y²+(z−1)²=4",
      "(x−1)²+y²+(z+1)²=2"
    ],
    "en": [
      "What is the equation of the sphere with radius \\(2\\) and center \\((1,0,-1)\\)?",
      "The squared distance from the center must equal \\(4\\).",
      "\\((x-1)^2+y^2+(z+1)^2=4\\)",
      "\\((x+1)^2+y^2+(z-1)^2=4\\)",
      "\\((x-1)^2+y^2+(z+1)^2=2\\)"
    ]
  },
  "ca-spatial.legacy-4": {
    "source": [
      "점 (1,2,3)에서 평면 z=1까지의 거리는?",
      "가장 가까운 점 (1,2,1)과 z 성분만 2만큼 다르다.",
      "2",
      "3",
      "√5"
    ],
    "en": [
      "What is the distance from \\((1,2,3)\\) to the plane \\(z=1\\)?",
      "The nearest point is \\((1,2,1)\\), which differs only by \\(2\\) in its \\(z\\)-coordinate.",
      "\\(2\\)",
      "\\(3\\)",
      "\\(\\sqrt5\\)"
    ]
  },
  "ca-spatial.legacy-5": {
    "source": [
      "원통좌표 (r,θ,z)=(2,π/2,3)의 직교좌표는?",
      "x=r cosθ, y=r sinθ이고 z는 같다.",
      "(0,2,3)",
      "(2,0,3)",
      "(0,3,2)"
    ],
    "en": [
      "What are the Cartesian coordinates of the point with cylindrical coordinates \\((r,\\theta,z)=(2,\\pi/2,3)\\)?",
      "Use \\(x=r\\cos\\theta\\) and \\(y=r\\sin\\theta\\), leaving \\(z\\) unchanged.",
      "\\((0,2,3)\\)",
      "\\((2,0,3)\\)",
      "\\((0,3,2)\\)"
    ]
  },
  "ca-cross.legacy-1": {
    "source": [
      "표준기저 e₁,e₂,e₃에서 e₂×e₁은?",
      "벡터곱은 순서를 바꾸면 부호가 바뀐다.",
      "−e₃",
      "e₃",
      "0"
    ],
    "en": [
      "For the standard basis \\(e_1,e_2,e_3\\), what is \\(e_2\\times e_1\\)?",
      "Reversing the order in a cross product reverses its sign.",
      "\\(-e_3\\)",
      "\\(e_3\\)",
      "\\(0\\)"
    ]
  },
  "ca-cross.legacy-2": {
    "source": [
      "u=(2,0,0), v=(0,3,0)가 만드는 평행사변형의 넓이는?",
      "넓이는 벡터곱 (0,0,6)의 길이다.",
      "6",
      "3",
      "5"
    ],
    "en": [
      "What is the area of the parallelogram spanned by \\(u=(2,0,0)\\) and \\(v=(0,3,0)\\)?",
      "The area is the length of their cross product \\((0,0,6)\\).",
      "\\(6\\)",
      "\\(3\\)",
      "\\(5\\)"
    ]
  },
  "ca-cross.legacy-3": {
    "source": [
      "0이 아닌 두 벡터의 벡터곱이 0일 필요충분조건은?",
      "벡터곱의 크기에 끼인각의 사인이 곱해진다.",
      "두 벡터가 평행하다",
      "두 벡터가 수직이다",
      "두 벡터의 길이가 같다"
    ],
    "en": [
      "When is the cross product of two nonzero vectors zero?",
      "Its magnitude is the product of the vector lengths times the sine of the angle between them.",
      "Exactly when the vectors are parallel.",
      "Exactly when the vectors are perpendicular.",
      "Exactly when the vectors have equal lengths."
    ]
  },
  "ca-euclidean.legacy-5": {
    "source": [
      "0이 아닌 두 벡터의 벡터곱이 0일 필요충분조건은?",
      "벡터곱의 크기에 끼인각의 사인이 곱해진다.",
      "두 벡터가 평행하다",
      "두 벡터가 수직이다",
      "두 벡터의 길이가 같다"
    ],
    "en": [
      "When is the cross product of two nonzero vectors zero?",
      "Its magnitude is the product of the vector lengths times the sine of the angle between them.",
      "Exactly when the vectors are parallel.",
      "Exactly when the vectors are perpendicular.",
      "Exactly when the vectors have equal lengths."
    ]
  },
  "ca-cross.legacy-4": {
    "source": [
      "변 벡터 (1,0,0),(0,2,0),(0,0,4)인 평행육면체의 부피는?",
      "스칼라 삼중곱의 절댓값은 1·2·4이다.",
      "8",
      "7",
      "4"
    ],
    "en": [
      "What is the volume of the parallelepiped with edge vectors \\((1,0,0),(0,2,0),(0,0,4)\\)?",
      "The absolute value of the scalar triple product is \\(1\\cdot2\\cdot4\\).",
      "\\(8\\)",
      "\\(7\\)",
      "\\(4\\)"
    ]
  },
  "ca-cross.legacy-5": {
    "source": [
      "점 (0,0,0),(1,0,0),(0,2,0)이 만드는 삼각형의 넓이는?",
      "두 변의 벡터곱 크기 2의 절반이다.",
      "1",
      "2",
      "√5"
    ],
    "en": [
      "What is the area of the triangle with vertices \\((0,0,0),(1,0,0),(0,2,0)\\)?",
      "It is half the magnitude of the cross product of the two edge vectors from the origin; that magnitude is \\(2\\).",
      "\\(1\\)",
      "\\(2\\)",
      "\\(\\sqrt5\\)"
    ]
  },
  "ca-polar.legacy-1": {
    "source": [
      "극좌표 (r,θ)=(2,π/3)의 직교좌표는?",
      "x=r cosθ, y=r sinθ이다.",
      "(1,√3)",
      "(√3,1)",
      "(2,√3)"
    ],
    "en": [
      "What are the Cartesian coordinates of the point with polar coordinates \\((r,\\theta)=(2,\\pi/3)\\)?",
      "Use \\(x=r\\cos\\theta\\) and \\(y=r\\sin\\theta\\).",
      "\\((1,\\sqrt3)\\)",
      "\\((\\sqrt3,1)\\)",
      "\\((2,\\sqrt3)\\)"
    ]
  },
  "ca-polar-complex.legacy-1": {
    "source": [
      "극좌표 (r,θ)=(2,π/3)의 직교좌표는?",
      "x=r cosθ, y=r sinθ이다.",
      "(1,√3)",
      "(√3,1)",
      "(2,√3)"
    ],
    "en": [
      "What are the Cartesian coordinates of the point with polar coordinates \\((r,\\theta)=(2,\\pi/3)\\)?",
      "Use \\(x=r\\cos\\theta\\) and \\(y=r\\sin\\theta\\).",
      "\\((1,\\sqrt3)\\)",
      "\\((\\sqrt3,1)\\)",
      "\\((2,\\sqrt3)\\)"
    ]
  },
  "ca-polar.legacy-2": {
    "source": [
      "극방정식 r=2cosθ는 어떤 곡선인가?",
      "r²=2r cosθ이므로 (x−1)²+y²=1이다.",
      "중심 (1,0), 반지름 1인 원",
      "중심 (0,0), 반지름 2인 원",
      "직선 x=2"
    ],
    "en": [
      "What curve is described by \\(r=2\\cos\\theta\\)?",
      "Since \\(r^2=2r\\cos\\theta\\), the Cartesian equation is \\((x-1)^2+y^2=1\\).",
      "A circle with center \\((1,0)\\) and radius \\(1\\)",
      "A circle with center \\((0,0)\\) and radius \\(2\\)",
      "The line \\(x=2\\)"
    ]
  },
  "ca-polar-complex.legacy-2": {
    "source": [
      "극방정식 r=2cosθ는 어떤 곡선인가?",
      "r²=2r cosθ이므로 (x−1)²+y²=1이다.",
      "중심 (1,0), 반지름 1인 원",
      "중심 (0,0), 반지름 2인 원",
      "직선 x=2"
    ],
    "en": [
      "What curve is described by \\(r=2\\cos\\theta\\)?",
      "Since \\(r^2=2r\\cos\\theta\\), the Cartesian equation is \\((x-1)^2+y^2=1\\).",
      "A circle with center \\((1,0)\\) and radius \\(1\\)",
      "A circle with center \\((0,0)\\) and radius \\(2\\)",
      "The line \\(x=2\\)"
    ]
  },
  "ca-polar.legacy-3": {
    "source": [
      "r=2, 0≤θ≤π/2로 쓸어 가는 부채꼴 넓이는?",
      "(1/2)∫ r²dθ를 계산한다.",
      "π",
      "2π",
      "π/2"
    ],
    "en": [
      "What is the area of the sector swept out by \\(r=2\\) over \\(0\\le\\theta\\le\\pi/2\\)?",
      "Evaluate \\(\\frac12\\int_0^{\\pi/2}r^2\\,d\\theta\\).",
      "\\(\\pi\\)",
      "\\(2\\pi\\)",
      "\\(\\pi/2\\)"
    ]
  },
  "ca-polar.legacy-4": {
    "source": [
      "매개곡선 x=t², y=t³에서 t=2일 때 dy/dx는?",
      "(dy/dt)/(dx/dt)=3t²/(2t)이다.",
      "3",
      "6",
      "2"
    ],
    "en": [
      "For the parametric curve \\(x=t^2,\\ y=t^3\\), what is \\(dy/dx\\) at \\(t=2\\)?",
      "The slope is \\((dy/dt)/(dx/dt)=3t^2/(2t)\\).",
      "\\(3\\)",
      "\\(6\\)",
      "\\(2\\)"
    ]
  },
  "ca-polar.legacy-5": {
    "source": [
      "x=cos t, y=sin t에서 t=0을 지나며 t가 증가할 때 진행 방향은?",
      "속도벡터 (−sin t,cos t)의 초기값은 (0,1)이다.",
      "위쪽",
      "아래쪽",
      "오른쪽"
    ],
    "en": [
      "On the curve \\(x=\\cos t,\\ y=\\sin t\\), in which direction does the point move as \\(t\\) increases through \\(0\\)?",
      "The velocity \\((-\\sin t,\\cos t)\\) is \\((0,1)\\) at \\(t=0\\).",
      "Upward",
      "Downward",
      "To the right"
    ]
  },
  "ca-curves.legacy-1": {
    "source": [
      "r(t)=(t,t²,0)에서 t=1인 순간의 속도벡터는?",
      "각 성분을 미분한 r′(t)=(1,2t,0)이다.",
      "(1,2,0)",
      "(0,2,0)",
      "(1,1,0)"
    ],
    "en": [
      "What is the velocity of \\(r(t)=(t,t^2,0)\\) at \\(t=1\\)?",
      "Differentiate componentwise to obtain \\(r'(t)=(1,2t,0)\\).",
      "\\((1,2,0)\\)",
      "\\((0,2,0)\\)",
      "\\((1,1,0)\\)"
    ]
  },
  "ca-curves.legacy-2": {
    "source": [
      "r(t)=(3cos t,3sin t,4t)의 속력은?",
      "속도 성분 제곱합은 9sin²t+9cos²t+16=25이다.",
      "5",
      "7",
      "25"
    ],
    "en": [
      "What is the speed of \\(r(t)=(3\\cos t,3\\sin t,4t)\\)?",
      "The sum of the squared velocity components is \\(9\\sin^2t+9\\cos^2t+16=25\\).",
      "\\(5\\)",
      "\\(7\\)",
      "\\(25\\)"
    ]
  },
  "ca-physics-geometry.legacy-1": {
    "source": [
      "r(t)=(3cos t,3sin t,4t)의 속력은?",
      "속도 성분 제곱합은 9sin²t+9cos²t+16=25이다.",
      "5",
      "7",
      "25"
    ],
    "en": [
      "What is the speed of \\(r(t)=(3\\cos t,3\\sin t,4t)\\)?",
      "The sum of the squared velocity components is \\(9\\sin^2t+9\\cos^2t+16=25\\).",
      "\\(5\\)",
      "\\(7\\)",
      "\\(25\\)"
    ]
  },
  "ca-extended-apps.legacy-4": {
    "source": [
      "r(t)=(3cos t,3sin t,4t)의 속력은?",
      "속도 성분 제곱합은 9sin²t+9cos²t+16=25이다.",
      "5",
      "7",
      "25"
    ],
    "en": [
      "What is the speed of \\(r(t)=(3\\cos t,3\\sin t,4t)\\)?",
      "The sum of the squared velocity components is \\(9\\sin^2t+9\\cos^2t+16=25\\).",
      "\\(5\\)",
      "\\(7\\)",
      "\\(25\\)"
    ]
  },
  "ca-curves.legacy-3": {
    "source": [
      "반지름 R>0인 원의 곡률은?",
      "호 길이 s에 따른 단위접선의 회전율은 1/R이다.",
      "1/R",
      "R",
      "1/R²"
    ],
    "en": [
      "What is the curvature of a circle with radius \\(R>0\\)?",
      "The unit tangent turns at a rate of \\(1/R\\) per unit of arc length.",
      "\\(1/R\\)",
      "\\(R\\)",
      "\\(1/R^2\\)"
    ]
  },
  "ca-physics-geometry.legacy-2": {
    "source": [
      "반지름 R>0인 원의 곡률은?",
      "호 길이 s에 따른 단위접선의 회전율은 1/R이다.",
      "1/R",
      "R",
      "1/R²"
    ],
    "en": [
      "What is the curvature of a circle with radius \\(R>0\\)?",
      "The unit tangent turns at a rate of \\(1/R\\) per unit of arc length.",
      "\\(1/R\\)",
      "\\(R\\)",
      "\\(1/R^2\\)"
    ]
  },
  "ca-curves.legacy-4": {
    "source": [
      "r(t)=(cos t,sin t)의 가속도는?",
      "두 번 미분하면 각 성분의 부호가 바뀐다.",
      "−r(t)",
      "r(t)",
      "r′(t)"
    ],
    "en": [
      "What is the acceleration of \\(r(t)=(\\cos t,\\sin t)\\)?",
      "Differentiating twice reverses the sign of each component.",
      "\\(-r(t)\\)",
      "\\(r(t)\\)",
      "\\(r'(t)\\)"
    ]
  },
  "ca-curves.legacy-5": {
    "source": [
      "정칙곡선의 단위접선 T는 어떻게 구하는가?",
      "T는 진행 방향과 같고 길이가 1인 벡터다.",
      "속도벡터를 속력으로 나눈다",
      "위치벡터를 속력으로 나눈다",
      "가속도벡터를 속력으로 나눈다"
    ],
    "en": [
      "How do you compute the unit tangent \\(T\\) of a regular parametrized curve?",
      "The vector \\(T\\) points in the direction of motion and has length \\(1\\).",
      "Divide the velocity vector by the speed.",
      "Divide the position vector by the speed.",
      "Divide the acceleration vector by the speed."
    ]
  },
  "ca-partial.legacy-1": {
    "source": [
      "f(x,y)=x²y+sin y의 x에 대한 편도함수는?",
      "y를 고정하고 x만 미분한다.",
      "2xy",
      "x²+cos y",
      "2x+cos y"
    ],
    "en": [
      "What is the partial derivative of \\(f(x,y)=x^2y+\\sin y\\) with respect to \\(x\\)?",
      "Hold \\(y\\) fixed and differentiate with respect to \\(x\\).",
      "\\(2xy\\)",
      "\\(x^2+\\cos y\\)",
      "\\(2x+\\cos y\\)"
    ]
  },
  "ca-several-vars.legacy-3": {
    "source": [
      "f(x,y)=x²y+sin y의 x에 대한 편도함수는?",
      "y를 고정하고 x만 미분한다.",
      "2xy",
      "x²+cos y",
      "2x+cos y"
    ],
    "en": [
      "What is the partial derivative of \\(f(x,y)=x^2y+\\sin y\\) with respect to \\(x\\)?",
      "Hold \\(y\\) fixed and differentiate with respect to \\(x\\).",
      "\\(2xy\\)",
      "\\(x^2+\\cos y\\)",
      "\\(2x+\\cos y\\)"
    ]
  },
  "ca-openstax-partial.legacy-1": {
    "source": [
      "f(x,y)=x²y+sin y의 x에 대한 편도함수는?",
      "y를 고정하고 x만 미분한다.",
      "2xy",
      "x²+cos y",
      "2x+cos y"
    ],
    "en": [
      "What is the partial derivative of \\(f(x,y)=x^2y+\\sin y\\) with respect to \\(x\\)?",
      "Hold \\(y\\) fixed and differentiate with respect to \\(x\\).",
      "\\(2xy\\)",
      "\\(x^2+\\cos y\\)",
      "\\(2x+\\cos y\\)"
    ]
  },
  "ca-partial.legacy-2": {
    "source": [
      "f=x²+y²의 점 (1,2)에서 기울기 벡터는?",
      "두 편도함수 2x, 2y를 해당 점에서 계산한다.",
      "(2,4)",
      "(1,2)",
      "(2,2)"
    ],
    "en": [
      "What is the gradient of \\(f=x^2+y^2\\) at \\((1,2)\\)?",
      "Evaluate the partial derivatives \\(2x\\) and \\(2y\\) at the given point.",
      "\\((2,4)\\)",
      "\\((1,2)\\)",
      "\\((2,2)\\)"
    ]
  },
  "ca-vector-deriv.legacy-1": {
    "source": [
      "f=x²+y²의 점 (1,2)에서 기울기 벡터는?",
      "두 편도함수 2x, 2y를 해당 점에서 계산한다.",
      "(2,4)",
      "(1,2)",
      "(2,2)"
    ],
    "en": [
      "What is the gradient of \\(f=x^2+y^2\\) at \\((1,2)\\)?",
      "Evaluate the partial derivatives \\(2x\\) and \\(2y\\) at the given point.",
      "\\((2,4)\\)",
      "\\((1,2)\\)",
      "\\((2,2)\\)"
    ]
  },
  "ca-several-vars.legacy-4": {
    "source": [
      "f=x²+y²의 점 (1,2)에서 기울기 벡터는?",
      "두 편도함수 2x, 2y를 해당 점에서 계산한다.",
      "(2,4)",
      "(1,2)",
      "(2,2)"
    ],
    "en": [
      "What is the gradient of \\(f=x^2+y^2\\) at \\((1,2)\\)?",
      "Evaluate the partial derivatives \\(2x\\) and \\(2y\\) at the given point.",
      "\\((2,4)\\)",
      "\\((1,2)\\)",
      "\\((2,2)\\)"
    ]
  },
  "ca-openstax-partial.legacy-2": {
    "source": [
      "f=x²+y²의 점 (1,2)에서 기울기 벡터는?",
      "두 편도함수 2x, 2y를 해당 점에서 계산한다.",
      "(2,4)",
      "(1,2)",
      "(2,2)"
    ],
    "en": [
      "What is the gradient of \\(f=x^2+y^2\\) at \\((1,2)\\)?",
      "Evaluate the partial derivatives \\(2x\\) and \\(2y\\) at the given point.",
      "\\((2,4)\\)",
      "\\((1,2)\\)",
      "\\((2,2)\\)"
    ]
  },
  "ca-mdiff.legacy-1": {
    "source": [
      "f=x²+y²의 점 (1,2)에서 기울기 벡터는?",
      "두 편도함수 2x, 2y를 해당 점에서 계산한다.",
      "(2,4)",
      "(1,2)",
      "(2,2)"
    ],
    "en": [
      "What is the gradient of \\(f=x^2+y^2\\) at \\((1,2)\\)?",
      "Evaluate the partial derivatives \\(2x\\) and \\(2y\\) at the given point.",
      "\\((2,4)\\)",
      "\\((1,2)\\)",
      "\\((2,2)\\)"
    ]
  },
  "ca-partial.legacy-3": {
    "source": [
      "f=xy의 점 (2,1)에서 단위벡터 (0,1) 방향의 방향미분은?",
      "∇f=(y,x)와 단위방향벡터의 내적을 취한다.",
      "2",
      "1",
      "0"
    ],
    "en": [
      "What is the directional derivative of \\(f=xy\\) at \\((2,1)\\) in the unit direction \\((0,1)\\)?",
      "Take the dot product of \\(\\nabla f=(y,x)\\) at the point with the unit direction vector.",
      "\\(2\\)",
      "\\(1\\)",
      "\\(0\\)"
    ]
  },
  "ca-vector-deriv.legacy-2": {
    "source": [
      "f=xy의 점 (2,1)에서 단위벡터 (0,1) 방향의 방향미분은?",
      "∇f=(y,x)와 단위방향벡터의 내적을 취한다.",
      "2",
      "1",
      "0"
    ],
    "en": [
      "What is the directional derivative of \\(f=xy\\) at \\((2,1)\\) in the unit direction \\((0,1)\\)?",
      "Take the dot product of \\(\\nabla f=(y,x)\\) at the point with the unit direction vector.",
      "\\(2\\)",
      "\\(1\\)",
      "\\(0\\)"
    ]
  },
  "ca-mdiff.legacy-2": {
    "source": [
      "f=xy의 점 (2,1)에서 단위벡터 (0,1) 방향의 방향미분은?",
      "∇f=(y,x)와 단위방향벡터의 내적을 취한다.",
      "2",
      "1",
      "0"
    ],
    "en": [
      "What is the directional derivative of \\(f=xy\\) at \\((2,1)\\) in the unit direction \\((0,1)\\)?",
      "Take the dot product of \\(\\nabla f=(y,x)\\) at the point with the unit direction vector.",
      "\\(2\\)",
      "\\(1\\)",
      "\\(0\\)"
    ]
  },
  "ca-partial.legacy-4": {
    "source": [
      "z=x²+y²의 (1,0,1)에서의 접평면은?",
      "선형근사 1+2(x−1)+0(y−0)이다.",
      "z=2x−1",
      "z=2x+1",
      "z=x+y"
    ],
    "en": [
      "What is the tangent plane to \\(z=x^2+y^2\\) at \\((1,0,1)\\)?",
      "The linear approximation is \\(1+2(x-1)+0(y-0)\\).",
      "\\(z=2x-1\\)",
      "\\(z=2x+1\\)",
      "\\(z=x+y\\)"
    ]
  },
  "ca-several-vars.legacy-5": {
    "source": [
      "z=x²+y²의 (1,0,1)에서의 접평면은?",
      "선형근사 1+2(x−1)+0(y−0)이다.",
      "z=2x−1",
      "z=2x+1",
      "z=x+y"
    ],
    "en": [
      "What is the tangent plane to \\(z=x^2+y^2\\) at \\((1,0,1)\\)?",
      "The linear approximation is \\(1+2(x-1)+0(y-0)\\).",
      "\\(z=2x-1\\)",
      "\\(z=2x+1\\)",
      "\\(z=x+y\\)"
    ]
  },
  "ca-partial.legacy-5": {
    "source": [
      "z=x²+y, x=t, y=t³일 때 t=1에서 dz/dt는?",
      "합성 결과 t²+t³의 도함수는 2t+3t²이다.",
      "5",
      "3",
      "2"
    ],
    "en": [
      "If \\(z=x^2+y,\\ x=t,\\ y=t^3\\), what is \\(dz/dt\\) at \\(t=1\\)?",
      "The composite \\(t^2+t^3\\) has derivative \\(2t+3t^2\\).",
      "\\(5\\)",
      "\\(3\\)",
      "\\(2\\)"
    ]
  },
  "ca-openstax-partial.legacy-3": {
    "source": [
      "z=x²+y, x=t, y=t³일 때 t=1에서 dz/dt는?",
      "합성 결과 t²+t³의 도함수는 2t+3t²이다.",
      "5",
      "3",
      "2"
    ],
    "en": [
      "If \\(z=x^2+y,\\ x=t,\\ y=t^3\\), what is \\(dz/dt\\) at \\(t=1\\)?",
      "The composite \\(t^2+t^3\\) has derivative \\(2t+3t^2\\).",
      "\\(5\\)",
      "\\(3\\)",
      "\\(2\\)"
    ]
  },
  "ca-hessian.legacy-1": {
    "source": [
      "f=x²+2y²의 원점은 어떤 점인가?",
      "원점 밖에서 두 제곱항의 합은 양수다.",
      "엄격한 극솟점",
      "안장점",
      "극댓점"
    ],
    "en": [
      "How is the origin classified for \\(f=x^2+2y^2\\)?",
      "Away from the origin, the sum of the two squared terms with their positive coefficients is positive.",
      "A strict local minimum",
      "A saddle point",
      "A local maximum"
    ]
  },
  "ca-hessian.legacy-2": {
    "source": [
      "f=x²−y²의 원점에서 나타나는 현상은?",
      "x축에서는 양수, y축에서는 음수이다.",
      "안장점",
      "극솟점",
      "극댓점"
    ],
    "en": [
      "How is the origin classified for \\(f=x^2-y^2\\)?",
      "The function is positive on the \\(x\\)-axis and negative on the \\(y\\)-axis, away from the origin.",
      "A saddle point",
      "A local minimum",
      "A local maximum"
    ]
  },
  "ca-openstax-partial.legacy-4": {
    "source": [
      "f=x²−y²의 원점에서 나타나는 현상은?",
      "x축에서는 양수, y축에서는 음수이다.",
      "안장점",
      "극솟점",
      "극댓점"
    ],
    "en": [
      "How is the origin classified for \\(f=x^2-y^2\\)?",
      "The function is positive on the \\(x\\)-axis and negative on the \\(y\\)-axis, away from the origin.",
      "A saddle point",
      "A local minimum",
      "A local maximum"
    ]
  },
  "ca-hessian.legacy-3": {
    "source": [
      "C² 함수 f의 임계점에서 2차원 헤세 행렬식이 음수이면?",
      "두 고윳값의 부호가 달라 곡률 방향이 갈린다.",
      "안장점",
      "엄격한 극댓점",
      "판정 불가"
    ],
    "en": [
      "At a critical point of a \\(C^2\\) function of two variables, what does a negative Hessian determinant imply?",
      "The two Hessian eigenvalues have opposite signs, giving opposite curvatures in different directions.",
      "The point is a saddle point.",
      "The point is a strict local maximum.",
      "The test is inconclusive."
    ]
  },
  "ca-hessian.legacy-4": {
    "source": [
      "원 x²+y²=1에서 x+y의 최댓값은?",
      "코시–슈바르츠로 상한 √2이고 x=y=1/√2에서 달성한다.",
      "√2",
      "2",
      "1"
    ],
    "en": [
      "What is the maximum of \\(x+y\\) on the circle \\(x^2+y^2=1\\)?",
      "Cauchy–Schwarz gives the upper bound \\(\\sqrt2\\), attained when \\(x=y=1/\\sqrt2\\).",
      "\\(\\sqrt2\\)",
      "\\(2\\)",
      "\\(1\\)"
    ]
  },
  "ca-openstax-partial.legacy-5": {
    "source": [
      "원 x²+y²=1에서 x+y의 최댓값은?",
      "코시–슈바르츠로 상한 √2이고 x=y=1/√2에서 달성한다.",
      "√2",
      "2",
      "1"
    ],
    "en": [
      "What is the maximum of \\(x+y\\) on the circle \\(x^2+y^2=1\\)?",
      "Cauchy–Schwarz gives the upper bound \\(\\sqrt2\\), attained when \\(x=y=1/\\sqrt2\\).",
      "\\(\\sqrt2\\)",
      "\\(2\\)",
      "\\(1\\)"
    ]
  },
  "ca-hessian.legacy-5": {
    "source": [
      "f=x²y의 혼합편도함수 ∂²f/(∂y∂x)는?",
      "먼저 x로 미분한 2xy를 y로 미분한다.",
      "2x",
      "2y",
      "x²"
    ],
    "en": [
      "For \\(f=x^2y\\), what is the mixed partial derivative \\(\\partial^2f/(\\partial y\\,\\partial x)\\)?",
      "First differentiate with respect to \\(x\\) to get \\(2xy\\), then differentiate with respect to \\(y\\).",
      "\\(2x\\)",
      "\\(2y\\)",
      "\\(x^2\\)"
    ]
  },
  "ca-mdiff.legacy-5": {
    "source": [
      "f=x²y의 혼합편도함수 ∂²f/(∂y∂x)는?",
      "먼저 x로 미분한 2xy를 y로 미분한다.",
      "2x",
      "2y",
      "x²"
    ],
    "en": [
      "For \\(f=x^2y\\), what is the mixed partial derivative \\(\\partial^2f/(\\partial y\\,\\partial x)\\)?",
      "First differentiate with respect to \\(x\\) to get \\(2xy\\), then differentiate with respect to \\(y\\).",
      "\\(2x\\)",
      "\\(2y\\)",
      "\\(x^2\\)"
    ]
  },
  "ca-jacobian.legacy-1": {
    "source": [
      "F(x,y)=(x+y,x−y)의 야코비 행렬식은?",
      "행렬의 두 행은 (1,1),(1,−1)이다.",
      "−2",
      "0",
      "2"
    ],
    "en": [
      "What is the Jacobian determinant of \\(F(x,y)=(x+y,x-y)\\)?",
      "The two rows of the Jacobian matrix are \\((1,1)\\) and \\((1,-1)\\).",
      "\\(-2\\)",
      "\\(0\\)",
      "\\(2\\)"
    ]
  },
  "ca-vector-deriv.legacy-3": {
    "source": [
      "F(x,y)=(x+y,x−y)의 야코비 행렬식은?",
      "행렬의 두 행은 (1,1),(1,−1)이다.",
      "−2",
      "0",
      "2"
    ],
    "en": [
      "What is the Jacobian determinant of \\(F(x,y)=(x+y,x-y)\\)?",
      "The two rows of the Jacobian matrix are \\((1,1)\\) and \\((1,-1)\\).",
      "\\(-2\\)",
      "\\(0\\)",
      "\\(2\\)"
    ]
  },
  "ca-jacobian.legacy-2": {
    "source": [
      "F(x,y)=(x²,y²)의 (1,2)에서의 미분이 벡터 (3,1)에 주는 값은?",
      "미분은 대각원소가 2,4인 선형사상이다.",
      "(6,4)",
      "(3,4)",
      "(9,1)"
    ],
    "en": [
      "For \\(F(x,y)=(x^2,y^2)\\), what vector is obtained by applying the derivative at \\((1,2)\\) to \\((3,1)\\)?",
      "The derivative is the diagonal linear map with diagonal entries \\(2,4\\).",
      "\\((6,4)\\)",
      "\\((3,4)\\)",
      "\\((9,1)\\)"
    ]
  },
  "ca-mdiff.legacy-3": {
    "source": [
      "F(x,y)=(x²,y²)의 (1,2)에서의 미분이 벡터 (3,1)에 주는 값은?",
      "미분은 대각원소가 2,4인 선형사상이다.",
      "(6,4)",
      "(3,4)",
      "(9,1)"
    ],
    "en": [
      "For \\(F(x,y)=(x^2,y^2)\\), what vector is obtained by applying the derivative at \\((1,2)\\) to \\((3,1)\\)?",
      "The derivative is the diagonal linear map with diagonal entries \\(2,4\\).",
      "\\((6,4)\\)",
      "\\((3,4)\\)",
      "\\((9,1)\\)"
    ]
  },
  "ca-jacobian.legacy-3": {
    "source": [
      "미분 가능한 합성 F∘G의 야코비 행렬은?",
      "안쪽 미분이 먼저 작용하는 선형사상의 합성이다.",
      "DF(G(x))·DG(x)",
      "DG(x)·DF(x)",
      "DF(x)+DG(x)"
    ],
    "en": [
      "What is the Jacobian matrix of the differentiable composition \\(F\\circ G\\) at \\(x\\)?",
      "Compose the two linear maps, with the derivative of the inner map acting first.",
      "\\(DF(G(x))\\,DG(x)\\)",
      "\\(DG(x)\\,DF(x)\\)",
      "\\(DF(x)+DG(x)\\)"
    ]
  },
  "ca-vector-deriv.legacy-4": {
    "source": [
      "미분 가능한 합성 F∘G의 야코비 행렬은?",
      "안쪽 미분이 먼저 작용하는 선형사상의 합성이다.",
      "DF(G(x))·DG(x)",
      "DG(x)·DF(x)",
      "DF(x)+DG(x)"
    ],
    "en": [
      "What is the Jacobian matrix of the differentiable composition \\(F\\circ G\\) at \\(x\\)?",
      "Compose the two linear maps, with the derivative of the inner map acting first.",
      "\\(DF(G(x))\\,DG(x)\\)",
      "\\(DG(x)\\,DF(x)\\)",
      "\\(DF(x)+DG(x)\\)"
    ]
  },
  "ca-jacobian.legacy-4": {
    "source": [
      "C¹ 사상 F:ℝ²→ℝ²가 한 점 근처에서 C¹ 역함수를 갖도록 보장하는 조건은?",
      "역함수 정리에서 미분의 가역성이 필요하다.",
      "그 점의 야코비 행렬식이 0이 아니다",
      "그 점의 함수값이 0이 아니다",
      "그 점의 편도함수가 모두 같다"
    ],
    "en": [
      "Which condition guarantees a local \\(C^1\\) inverse for a \\(C^1\\) map \\(F:\\mathbb{R}^2\\to\\mathbb{R}^2\\) near a point?",
      "The inverse function theorem applies when the derivative there is invertible.",
      "The Jacobian determinant at the point is nonzero.",
      "The value of the map at the point is nonzero.",
      "All partial derivatives at the point are equal."
    ]
  },
  "ca-mdiff.legacy-4": {
    "source": [
      "C¹ 사상 F:ℝ²→ℝ²가 한 점 근처에서 C¹ 역함수를 갖도록 보장하는 조건은?",
      "역함수 정리에서 미분의 가역성이 필요하다.",
      "그 점의 야코비 행렬식이 0이 아니다",
      "그 점의 함수값이 0이 아니다",
      "그 점의 편도함수가 모두 같다"
    ],
    "en": [
      "Which condition guarantees a local \\(C^1\\) inverse for a \\(C^1\\) map \\(F:\\mathbb{R}^2\\to\\mathbb{R}^2\\) near a point?",
      "The inverse function theorem applies when the derivative there is invertible.",
      "The Jacobian determinant at the point is nonzero.",
      "The value of the map at the point is nonzero.",
      "All partial derivatives at the point are equal."
    ]
  },
  "ca-jacobian.legacy-5": {
    "source": [
      "F(x,y)=(xy,x+y,x−y)의 야코비 행렬 크기(행×열)는?",
      "출력 성분마다 한 행, 입력 변수마다 한 열이다.",
      "3×2",
      "2×3",
      "3×3"
    ],
    "en": [
      "What are the dimensions (rows by columns) of the Jacobian matrix of \\(F(x,y)=(xy,x+y,x-y)\\)?",
      "There is one row for each output component and one column for each input variable.",
      "\\(3\\times2\\)",
      "\\(2\\times3\\)",
      "\\(3\\times3\\)"
    ]
  },
  "ca-vector-deriv.legacy-5": {
    "source": [
      "F(x,y)=(xy,x+y,x−y)의 야코비 행렬 크기(행×열)는?",
      "출력 성분마다 한 행, 입력 변수마다 한 열이다.",
      "3×2",
      "2×3",
      "3×3"
    ],
    "en": [
      "What are the dimensions (rows by columns) of the Jacobian matrix of \\(F(x,y)=(xy,x+y,x-y)\\)?",
      "There is one row for each output component and one column for each input variable.",
      "\\(3\\times2\\)",
      "\\(2\\times3\\)",
      "\\(3\\times3\\)"
    ]
  },
  "ca-multiple.legacy-1": {
    "source": [
      "직사각형 [0,2]×[0,3]에서 함수 1의 이중적분은?",
      "적분값은 밑면 직사각형의 넓이다.",
      "6",
      "5",
      "3"
    ],
    "en": [
      "What is the double integral of \\(1\\) over \\([0,2]\\times[0,3]\\)?",
      "The integral equals the area of the rectangle.",
      "\\(6\\)",
      "\\(5\\)",
      "\\(3\\)"
    ]
  },
  "ca-multiple.legacy-2": {
    "source": [
      "삼각형 0≤y≤x≤1에서 x의 이중적분은?",
      "y로 먼저 적분하면 ∫₀¹x² dx가 된다.",
      "1/3",
      "1/2",
      "1/6"
    ],
    "en": [
      "What is the double integral of \\(x\\) over the triangle \\(0\\le y\\le x\\le1\\)?",
      "Integrating first with respect to \\(y\\) gives \\(\\int_0^1 x^2\\,dx\\).",
      "\\(1/3\\)",
      "\\(1/2\\)",
      "\\(1/6\\)"
    ]
  },
  "ca-multiple.legacy-3": {
    "source": [
      "단위원판에서 극좌표 넓이 요소는?",
      "좌표변환의 야코비 행렬식 절댓값이 r이다.",
      "r dr dθ",
      "dr dθ",
      "r² dr dθ"
    ],
    "en": [
      "What is the area element in polar coordinates on the unit disk?",
      "The absolute Jacobian determinant of the coordinate change is \\(r\\).",
      "\\(r\\,dr\\,d\\theta\\)",
      "\\(dr\\,d\\theta\\)",
      "\\(r^2\\,dr\\,d\\theta\\)"
    ]
  },
  "ca-after-calc.legacy-5": {
    "source": [
      "단위원판에서 극좌표 넓이 요소는?",
      "좌표변환의 야코비 행렬식 절댓값이 r이다.",
      "r dr dθ",
      "dr dθ",
      "r² dr dθ"
    ],
    "en": [
      "What is the area element in polar coordinates on the unit disk?",
      "The absolute Jacobian determinant of the coordinate change is \\(r\\).",
      "\\(r\\,dr\\,d\\theta\\)",
      "\\(dr\\,d\\theta\\)",
      "\\(r^2\\,dr\\,d\\theta\\)"
    ]
  },
  "ca-multiple.legacy-4": {
    "source": [
      "한 변이 2인 정육면체에서 상수 밀도 3의 총질량은?",
      "밀도에 부피 2³을 곱한다.",
      "24",
      "12",
      "8"
    ],
    "en": [
      "What is the total mass of a cube of side length \\(2\\) with constant density \\(3\\)?",
      "Multiply the density by the volume \\(2^3\\).",
      "\\(24\\)",
      "\\(12\\)",
      "\\(8\\)"
    ]
  },
  "ca-multiple.legacy-5": {
    "source": [
      "영역 0≤x≤1, x≤y≤1을 순서를 바꿔 표현하면?",
      "수평으로 자르면 왼쪽 경계는 x=0, 오른쪽은 x=y이다.",
      "0≤y≤1, 0≤x≤y",
      "0≤y≤1, y≤x≤1",
      "0≤y≤x, 0≤x≤1"
    ],
    "en": [
      "How do you describe \\(0\\le x\\le1,\\ x\\le y\\le1\\) with the integration order reversed?",
      "For horizontal slices, the left boundary is \\(x=0\\) and the right boundary is \\(x=y\\).",
      "\\(0\\le y\\le1,\\ 0\\le x\\le y\\)",
      "\\(0\\le y\\le1,\\ y\\le x\\le1\\)",
      "\\(0\\le y\\le x,\\ 0\\le x\\le1\\)"
    ]
  },
  "ca-change.legacy-1": {
    "source": [
      "x=2u, y=3v로 치환할 때 dx dy는?",
      "야코비 행렬의 대각 성분이 2,3이다.",
      "6 du dv",
      "5 du dv",
      "du dv/6"
    ],
    "en": [
      "Under the substitution \\(x=2u,\\ y=3v\\), what does \\(dx\\,dy\\) become?",
      "The diagonal entries of the Jacobian matrix are \\(2,3\\).",
      "\\(6\\,du\\,dv\\)",
      "\\(5\\,du\\,dv\\)",
      "\\(\\frac16\\,du\\,dv\\)"
    ]
  },
  "ca-change.legacy-2": {
    "source": [
      "x=u+v, y=u−v로 단위 정사각형을 옮긴 평행사변형의 넓이는?",
      "야코비 행렬식 −2의 절댓값이 넓이 배율이다.",
      "2",
      "1",
      "0"
    ],
    "en": [
      "What is the area of the parallelogram obtained by mapping the unit square via \\(x=u+v,\\ y=u-v\\)?",
      "The absolute value of the Jacobian determinant \\(-2\\) is the area scale factor.",
      "\\(2\\)",
      "\\(1\\)",
      "\\(0\\)"
    ]
  },
  "ca-change.legacy-3": {
    "source": [
      "구면좌표에서 φ를 양의 z축과 이루는 각으로 정의할 때 부피 요소는?",
      "반지름과 두 각 방향의 길이 배율의 곱은 ρ²sinφ이다.",
      "ρ²sinφ dρ dφ dθ",
      "ρ sinφ dρ dφ dθ",
      "ρ²cosφ dρ dφ dθ"
    ],
    "en": [
      "In spherical coordinates, if \\(\\phi\\) is the angle from the positive \\(z\\)-axis, what is the volume element?",
      "The product of the scale factors in the radial and two angular directions is \\(\\rho^2\\sin\\phi\\).",
      "\\(\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta\\)",
      "\\(\\rho\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta\\)",
      "\\(\\rho^2\\cos\\phi\\,d\\rho\\,d\\phi\\,d\\theta\\)"
    ]
  },
  "ca-change.legacy-4": {
    "source": [
      "타원 x²/4+y²/9≤1을 x=2u,y=3v로 바꿔 얻는 넓이는?",
      "단위원판의 넓이에 야코비 배율 6을 곱한다.",
      "6π",
      "5π",
      "π/6"
    ],
    "en": [
      "What area do you obtain for the ellipse \\(x^2/4+y^2/9\\le1\\) by substituting \\(x=2u,\\ y=3v\\)?",
      "Multiply the area of the unit disk by the Jacobian scale factor \\(6\\).",
      "\\(6\\pi\\)",
      "\\(5\\pi\\)",
      "\\(\\pi/6\\)"
    ]
  },
  "ca-change.legacy-5": {
    "source": [
      "좌표변환의 행렬식이 음수여도 넓이 적분에 쓰는 배율은?",
      "면적은 음수가 아니며 부호는 방향 반전만 나타낸다.",
      "행렬식의 절댓값",
      "부호 있는 행렬식",
      "행렬식의 제곱"
    ],
    "en": [
      "What scale factor is used for area integration even if the Jacobian determinant is negative?",
      "Area is nonnegative; the negative sign only indicates a reversal of orientation.",
      "The absolute value of the determinant",
      "The signed determinant",
      "The square of the determinant"
    ]
  },
  "ca-line.legacy-1": {
    "source": [
      "F=∇(x²+y)의 (0,0)에서 (2,1)까지의 일 적분은?",
      "퍼텐셜의 끝값과 시작값의 차가 5이다.",
      "5",
      "3",
      "1"
    ],
    "en": [
      "What is the work done by \\(\\mathbf F=\\nabla(x^2+y)\\) along a path from \\((0,0)\\) to \\((2,1)\\)?",
      "The potential at the end minus the potential at the start is \\(5\\).",
      "\\(5\\)",
      "\\(3\\)",
      "\\(1\\)"
    ]
  },
  "ca-vcalc.legacy-1": {
    "source": [
      "F=∇(x²+y)의 (0,0)에서 (2,1)까지의 일 적분은?",
      "퍼텐셜의 끝값과 시작값의 차가 5이다.",
      "5",
      "3",
      "1"
    ],
    "en": [
      "What is the work done by \\(\\mathbf F=\\nabla(x^2+y)\\) along a path from \\((0,0)\\) to \\((2,1)\\)?",
      "The potential at the end minus the potential at the start is \\(5\\).",
      "\\(5\\)",
      "\\(3\\)",
      "\\(1\\)"
    ]
  },
  "ca-path-surf.legacy-1": {
    "source": [
      "F=∇(x²+y)의 (0,0)에서 (2,1)까지의 일 적분은?",
      "퍼텐셜의 끝값과 시작값의 차가 5이다.",
      "5",
      "3",
      "1"
    ],
    "en": [
      "What is the work done by \\(\\mathbf F=\\nabla(x^2+y)\\) along a path from \\((0,0)\\) to \\((2,1)\\)?",
      "The potential at the end minus the potential at the start is \\(5\\).",
      "\\(5\\)",
      "\\(3\\)",
      "\\(1\\)"
    ]
  },
  "ca-line.legacy-2": {
    "source": [
      "C가 (0,0)에서 (1,0)으로 가는 선분이고 F=(2,3)일 때 ∫C F·dr는?",
      "변위가 (1,0)이므로 힘과의 내적은 2이다.",
      "2",
      "3",
      "5"
    ],
    "en": [
      "Let \\(C\\) be the line segment from \\((0,0)\\) to \\((1,0)\\), and let \\(\\mathbf F=(2,3)\\). What is \\(\\int_C\\mathbf F\\cdot d\\mathbf r\\)?",
      "The displacement is \\((1,0)\\), whose dot product with \\(\\mathbf F\\) is \\(2\\).",
      "\\(2\\)",
      "\\(3\\)",
      "\\(5\\)"
    ]
  },
  "ca-line.legacy-3": {
    "source": [
      "벡터장의 일 적분에서 경로 방향을 반대로 하면?",
      "방향 반전은 dr의 방향을 바꾼다.",
      "적분 부호가 바뀐다",
      "적분값이 항상 같다",
      "적분값이 제곱된다"
    ],
    "en": [
      "What happens to the work integral of a vector field when the path's direction is reversed?",
      "Reversing the direction reverses \\(d\\mathbf r\\).",
      "Its sign changes.",
      "Its value always stays the same.",
      "Its value is squared."
    ]
  },
  "ca-path-surf.legacy-2": {
    "source": [
      "벡터장의 일 적분에서 경로 방향을 반대로 하면?",
      "방향 반전은 dr의 방향을 바꾼다.",
      "적분 부호가 바뀐다",
      "적분값이 항상 같다",
      "적분값이 제곱된다"
    ],
    "en": [
      "What happens to the work integral of a vector field when the path's direction is reversed?",
      "Reversing the direction reverses \\(d\\mathbf r\\).",
      "Its sign changes.",
      "Its value always stays the same.",
      "Its value is squared."
    ]
  },
  "ca-line.legacy-4": {
    "source": [
      "단위원을 따라 상수 1을 호 길이로 적분하면?",
      "∫1 ds는 곡선 전체의 길이다.",
      "2π",
      "π",
      "0"
    ],
    "en": [
      "What is the arc-length integral of \\(1\\) along the unit circle?",
      "The integral \\(\\int 1\\,ds\\) is the total length of the curve.",
      "\\(2\\pi\\)",
      "\\(\\pi\\)",
      "\\(0\\)"
    ]
  },
  "ca-path-surf.legacy-3": {
    "source": [
      "단위원을 따라 상수 1을 호 길이로 적분하면?",
      "∫1 ds는 곡선 전체의 길이다.",
      "2π",
      "π",
      "0"
    ],
    "en": [
      "What is the arc-length integral of \\(1\\) along the unit circle?",
      "The integral \\(\\int 1\\,ds\\) is the total length of the curve.",
      "\\(2\\pi\\)",
      "\\(\\pi\\)",
      "\\(0\\)"
    ]
  },
  "ca-line.legacy-5": {
    "source": [
      "F=(y,x)의 퍼텐셜 함수 하나는?",
      "xy의 기울기 벡터가 (y,x)이다.",
      "xy",
      "x²+y²",
      "x+y"
    ],
    "en": [
      "Which function is a potential for \\(\\mathbf F=(y,x)\\)?",
      "The gradient of \\(xy\\) is \\((y,x)\\).",
      "\\(xy\\)",
      "\\(x^2+y^2\\)",
      "\\(x+y\\)"
    ]
  },
  "ca-surface.legacy-1": {
    "source": [
      "z=x+y의 그래프에서 스칼라 면적 요소 dS는?",
      "그래프의 면적 배율은 √(1+zₓ²+zᵧ²)이다.",
      "√3 dx dy",
      "2 dx dy",
      "dx dy"
    ],
    "en": [
      "What is the scalar surface area element \\(dS\\) for the graph \\(z=x+y\\)?",
      "The area scale factor of the graph is \\(\\sqrt{1+z_x^2+z_y^2}\\).",
      "\\(\\sqrt3\\,dx\\,dy\\)",
      "\\(2\\,dx\\,dy\\)",
      "\\(dx\\,dy\\)"
    ]
  },
  "ca-surface.legacy-2": {
    "source": [
      "위쪽을 향하는 단위 정사각형 xy평면을 통과하는 F=(1,2,3)의 플럭스는?",
      "위쪽 단위법선 (0,0,1)과 F의 내적은 3이다.",
      "3",
      "6",
      "1"
    ],
    "en": [
      "What is the flux of \\(\\mathbf F=(1,2,3)\\) through an upward-oriented unit square in the \\(xy\\)-plane?",
      "The dot product with the upward unit normal \\((0,0,1)\\) is \\(3\\).",
      "\\(3\\)",
      "\\(6\\)",
      "\\(1\\)"
    ]
  },
  "ca-path-surf.legacy-4": {
    "source": [
      "위쪽을 향하는 단위 정사각형 xy평면을 통과하는 F=(1,2,3)의 플럭스는?",
      "위쪽 단위법선 (0,0,1)과 F의 내적은 3이다.",
      "3",
      "6",
      "1"
    ],
    "en": [
      "What is the flux of \\(\\mathbf F=(1,2,3)\\) through an upward-oriented unit square in the \\(xy\\)-plane?",
      "The dot product with the upward unit normal \\((0,0,1)\\) is \\(3\\).",
      "\\(3\\)",
      "\\(6\\)",
      "\\(1\\)"
    ]
  },
  "ca-surface.legacy-3": {
    "source": [
      "정칙 매개곡면 r(u,v)의 면적 배율은?",
      "두 접벡터가 만드는 평행사변형의 넓이를 사용한다.",
      "rᵤ×rᵥ의 길이",
      "rᵤ·rᵥ",
      "rᵤ+rᵥ의 길이"
    ],
    "en": [
      "What is the area scale factor for a regular parametrized surface \\(\\mathbf r(u,v)\\)?",
      "Use the area of the parallelogram spanned by the two tangent vectors.",
      "\\(\\lVert\\mathbf r_u\\times\\mathbf r_v\\rVert\\)",
      "\\(\\mathbf r_u\\cdot\\mathbf r_v\\)",
      "\\(\\lVert\\mathbf r_u+\\mathbf r_v\\rVert\\)"
    ]
  },
  "ca-vcalc.legacy-3": {
    "source": [
      "정칙 매개곡면 r(u,v)의 면적 배율은?",
      "두 접벡터가 만드는 평행사변형의 넓이를 사용한다.",
      "rᵤ×rᵥ의 길이",
      "rᵤ·rᵥ",
      "rᵤ+rᵥ의 길이"
    ],
    "en": [
      "What is the area scale factor for a regular parametrized surface \\(\\mathbf r(u,v)\\)?",
      "Use the area of the parallelogram spanned by the two tangent vectors.",
      "\\(\\lVert\\mathbf r_u\\times\\mathbf r_v\\rVert\\)",
      "\\(\\mathbf r_u\\cdot\\mathbf r_v\\)",
      "\\(\\lVert\\mathbf r_u+\\mathbf r_v\\rVert\\)"
    ]
  },
  "ca-path-surf.legacy-5": {
    "source": [
      "정칙 매개곡면 r(u,v)의 면적 배율은?",
      "두 접벡터가 만드는 평행사변형의 넓이를 사용한다.",
      "rᵤ×rᵥ의 길이",
      "rᵤ·rᵥ",
      "rᵤ+rᵥ의 길이"
    ],
    "en": [
      "What is the area scale factor for a regular parametrized surface \\(\\mathbf r(u,v)\\)?",
      "Use the area of the parallelogram spanned by the two tangent vectors.",
      "\\(\\lVert\\mathbf r_u\\times\\mathbf r_v\\rVert\\)",
      "\\(\\mathbf r_u\\cdot\\mathbf r_v\\)",
      "\\(\\lVert\\mathbf r_u+\\mathbf r_v\\rVert\\)"
    ]
  },
  "ca-surface.legacy-4": {
    "source": [
      "곡면의 법선 방향만 뒤집으면 플럭스는?",
      "F·n에서 n을 −n으로 바꾸기 때문이다.",
      "부호가 바뀐다",
      "값이 같다",
      "0이 된다"
    ],
    "en": [
      "What happens to flux if only the surface normal is reversed?",
      "In \\(\\mathbf F\\cdot\\mathbf n\\), replace \\(\\mathbf n\\) with \\(-\\mathbf n\\).",
      "Its sign changes.",
      "Its value stays the same.",
      "It becomes zero."
    ]
  },
  "ca-surface.legacy-5": {
    "source": [
      "반지름 2인 구 전체에서 상수 1을 면적분하면?",
      "스칼라 면적분 ∫1 dS는 구의 표면적 4πr²이다.",
      "16π",
      "8π",
      "32π/3"
    ],
    "en": [
      "What is the surface integral of \\(1\\) over the sphere of radius \\(2\\)?",
      "The scalar integral \\(\\iint 1\\,dS\\) is the surface area \\(4\\pi r^2\\).",
      "\\(16\\pi\\)",
      "\\(8\\pi\\)",
      "\\(32\\pi/3\\)"
    ]
  },
  "ca-green.legacy-1": {
    "source": [
      "양의 방향인 단위 정사각형 경계에서 ∮x dy는?",
      "그린 정리의 면적분의 피적분함수는 ∂x/∂x=1이다.",
      "1",
      "0",
      "−1"
    ],
    "en": [
      "What is \\(\\oint x\\,dy\\) around the positively oriented boundary of the unit square?",
      "By Green's theorem, the area integral has integrand \\(\\partial x/\\partial x=1\\).",
      "\\(1\\)",
      "\\(0\\)",
      "\\(-1\\)"
    ]
  },
  "ca-green.legacy-2": {
    "source": [
      "그린 정리에서 양의 방향으로 단순 폐곡선을 돌 때 영역의 내부는 어느 쪽인가?",
      "단순 영역의 바깥 경계는 반시계 방향으로 돈다.",
      "왼쪽",
      "오른쪽",
      "언제나 북쪽"
    ],
    "en": [
      "In Green's theorem, which side of a positively oriented simple closed curve contains its interior as you walk along it?",
      "The outer boundary of a simple region is traversed counterclockwise.",
      "The left side",
      "The right side",
      "Always to the north"
    ]
  },
  "ca-green.legacy-3": {
    "source": [
      "평면 벡터장 (x²,xy)의 발산은?",
      "첫 성분의 x 미분 2x와 둘째 성분의 y 미분 x를 더한다.",
      "3x",
      "2x+y",
      "x²+y²"
    ],
    "en": [
      "What is the divergence of the planar vector field \\((x^2,xy)\\)?",
      "Add the \\(x\\)-derivative \\(2x\\) of the first component and the \\(y\\)-derivative \\(x\\) of the second.",
      "\\(3x\\)",
      "\\(2x+y\\)",
      "\\(x^2+y^2\\)"
    ]
  },
  "ca-green.legacy-4": {
    "source": [
      "양의 방향 단위원을 따라 ∮(−y dx+x dy)의 값은?",
      "그린 정리의 회전 밀도는 1−(−1)=2이다.",
      "2π",
      "π",
      "0"
    ],
    "en": [
      "What is \\(\\oint(-y\\,dx+x\\,dy)\\) around the positively oriented unit circle?",
      "In Green's theorem, the scalar curl is \\(1-(-1)=2\\).",
      "\\(2\\pi\\)",
      "\\(\\pi\\)",
      "\\(0\\)"
    ]
  },
  "ca-vcalc.legacy-2": {
    "source": [
      "양의 방향 단위원을 따라 ∮(−y dx+x dy)의 값은?",
      "그린 정리의 회전 밀도는 1−(−1)=2이다.",
      "2π",
      "π",
      "0"
    ],
    "en": [
      "What is \\(\\oint(-y\\,dx+x\\,dy)\\) around the positively oriented unit circle?",
      "In Green's theorem, the scalar curl is \\(1-(-1)=2\\).",
      "\\(2\\pi\\)",
      "\\(\\pi\\)",
      "\\(0\\)"
    ]
  },
  "ca-green.legacy-5": {
    "source": [
      "고리 모양 영역의 바깥 경계를 반시계로 돌 때 그린 정리에서 안쪽 경계의 방향은?",
      "영역이 진행방향의 왼쪽에 있도록 안쪽 경계의 방향은 반대다.",
      "시계 방향",
      "반시계 방향",
      "두 번 반시계 방향"
    ],
    "en": [
      "In Green's theorem for an annular region, how is the inner boundary oriented if the outer boundary is counterclockwise?",
      "The inner boundary is traversed the other way so the region stays on the left.",
      "Clockwise",
      "Counterclockwise",
      "Twice counterclockwise"
    ]
  },
  "ca-divergence.legacy-1": {
    "source": [
      "공간 벡터장 F=(x,y,z)의 발산은?",
      "각 성분을 대응 좌표로 미분해 더한다.",
      "3",
      "1",
      "0"
    ],
    "en": [
      "What is the divergence of the vector field \\(\\mathbf F=(x,y,z)\\)?",
      "Differentiate each component with respect to its corresponding coordinate and add.",
      "\\(3\\)",
      "\\(1\\)",
      "\\(0\\)"
    ]
  },
  "ca-divergence.legacy-2": {
    "source": [
      "F=(x,y,z)가 단위구 표면을 바깥쪽으로 통과하는 플럭스는?",
      "발산 3을 단위구의 부피 4π/3에 곱한다.",
      "4π",
      "4π/3",
      "0"
    ],
    "en": [
      "What is the outward flux of \\(\\mathbf F=(x,y,z)\\) through the unit sphere?",
      "Multiply the divergence \\(3\\) by the volume \\(4\\pi/3\\) of the unit ball.",
      "\\(4\\pi\\)",
      "\\(4\\pi/3\\)",
      "\\(0\\)"
    ]
  },
  "ca-vcalc.legacy-4": {
    "source": [
      "F=(x,y,z)가 단위구 표면을 바깥쪽으로 통과하는 플럭스는?",
      "발산 3을 단위구의 부피 4π/3에 곱한다.",
      "4π",
      "4π/3",
      "0"
    ],
    "en": [
      "What is the outward flux of \\(\\mathbf F=(x,y,z)\\) through the unit sphere?",
      "Multiply the divergence \\(3\\) by the volume \\(4\\pi/3\\) of the unit ball.",
      "\\(4\\pi\\)",
      "\\(4\\pi/3\\)",
      "\\(0\\)"
    ]
  },
  "ca-divergence.legacy-3": {
    "source": [
      "상수 벡터장이 닫힌 곡면 전체를 통과하는 순플럭스는?",
      "발산이 모든 점에서 0이다.",
      "0",
      "항상 1",
      "곡면의 넓이"
    ],
    "en": [
      "What is the net flux of a constant vector field through a closed surface?",
      "The field has zero divergence everywhere.",
      "\\(0\\)",
      "Always \\(1\\)",
      "The surface area"
    ]
  },
  "ca-divergence.legacy-4": {
    "source": [
      "발산 정리에서 유계 입체 D의 경계에 쓰는 법선은?",
      "경계를 통한 순유출과 내부 발산의 적분이 일치한다.",
      "바깥쪽 단위법선",
      "안쪽 단위법선",
      "아무 접선벡터"
    ],
    "en": [
      "Which normal is used on the boundary of a bounded solid \\(D\\) in the divergence theorem?",
      "The net outward flux through the boundary equals the integral of the divergence over the solid.",
      "The outward unit normal",
      "The inward unit normal",
      "Any tangent vector"
    ]
  },
  "ca-divergence.legacy-5": {
    "source": [
      "단위 정육면체 [0,1]³에서 F=(x²,0,0)의 바깥쪽 총플럭스는?",
      "x=1인 면에서만 순기여가 1이다. 또는 ∭2x dV=1이다.",
      "1",
      "2",
      "0"
    ],
    "en": [
      "What is the total outward flux of \\(\\mathbf F=(x^2,0,0)\\) through the unit cube \\([0,1]^3\\)?",
      "Only the face at \\(x=1\\) contributes, giving \\(1\\). Equivalently, integrate \\(2x\\) over the cube.",
      "\\(1\\)",
      "\\(2\\)",
      "\\(0\\)"
    ]
  },
  "ca-stokes.legacy-1": {
    "source": [
      "F=(−y,x,0)의 회전 ∇×F는?",
      "세 번째 성분은 ∂x/∂x−∂(−y)/∂y=2이다.",
      "(0,0,2)",
      "(0,0,0)",
      "(0,0,−2)"
    ],
    "en": [
      "What is the curl \\(\\nabla\\times\\mathbf F\\) of \\(\\mathbf F=(-y,x,0)\\)?",
      "The third component is \\(\\partial x/\\partial x-\\partial(-y)/\\partial y=2\\).",
      "\\((0,0,2)\\)",
      "\\((0,0,0)\\)",
      "\\((0,0,-2)\\)"
    ]
  },
  "ca-stokes.legacy-2": {
    "source": [
      "위쪽 법선을 갖는 xy평면 원판의 양의 경계 방향은 위에서 볼 때?",
      "오른손 엄지를 위로 세우면 손가락이 반시계로 감긴다.",
      "반시계",
      "시계",
      "방향이 없다"
    ],
    "en": [
      "Viewed from above, what is the positive boundary orientation of a disk in the \\(xy\\)-plane with upward normal?",
      "With your right thumb pointing up, your fingers curl counterclockwise.",
      "Counterclockwise",
      "Clockwise",
      "There is no orientation."
    ]
  },
  "ca-stokes.legacy-3": {
    "source": [
      "스토크스 정리가 등치하는 두 양은?",
      "법선과 경계 방향을 호환되게 정한다.",
      "경계에서 F의 일 적분과 곡면에서 curl F의 플럭스",
      "경계 길이와 곡면 넓이",
      "경계에서 F의 크기와 발산의 적분"
    ],
    "en": [
      "Which quantities does Stokes' theorem equate?",
      "The surface normal and the boundary orientation must be compatible.",
      "The work integral of \\(\\mathbf F\\) along the boundary and the flux of \\(\\nabla\\times\\mathbf F\\) through the surface.",
      "The length of the boundary and the area of the surface.",
      "The magnitude of \\(\\mathbf F\\) on the boundary and the integral of its divergence."
    ]
  },
  "ca-vcalc.legacy-5": {
    "source": [
      "스토크스 정리가 등치하는 두 양은?",
      "법선과 경계 방향을 호환되게 정한다.",
      "경계에서 F의 일 적분과 곡면에서 curl F의 플럭스",
      "경계 길이와 곡면 넓이",
      "경계에서 F의 크기와 발산의 적분"
    ],
    "en": [
      "Which quantities does Stokes' theorem equate?",
      "The surface normal and the boundary orientation must be compatible.",
      "The work integral of \\(\\mathbf F\\) along the boundary and the flux of \\(\\nabla\\times\\mathbf F\\) through the surface.",
      "The length of the boundary and the area of the surface.",
      "The magnitude of \\(\\mathbf F\\) on the boundary and the integral of its divergence."
    ]
  },
  "ca-stokes.legacy-4": {
    "source": [
      "F=(0,x,0)를 xy평면의 단위원을 따라 위에서 보아 반시계로 적분한 값은?",
      "회전은 (0,0,1)이므로 향이 맞는 단위원판의 넓이와 같다.",
      "π",
      "2π",
      "0"
    ],
    "en": [
      "What is the line integral of \\(\\mathbf F=(0,x,0)\\) around the unit circle in the \\(xy\\)-plane, counterclockwise as viewed from above?",
      "The curl is \\((0,0,1)\\), so the integral equals the area of the unit disk with upward orientation.",
      "\\(\\pi\\)",
      "\\(2\\pi\\)",
      "\\(0\\)"
    ]
  },
  "ca-stokes.legacy-5": {
    "source": [
      "매끄러운 두 곡면에 같은 방향의 경계가 있을 때 매끄러운 벡터장의 회전 플럭스는?",
      "각 플럭스가 같은 경계 선적분과 같다.",
      "두 곡면에서 같다",
      "곡면 넓이의 비에 비례한다",
      "항상 0이다"
    ],
    "en": [
      "Two smooth oriented surfaces have the same oriented boundary. How do the fluxes of the curl of a smooth vector field through the two surfaces compare?",
      "By Stokes' theorem, each flux equals the same boundary line integral.",
      "They are equal.",
      "Their ratio equals the ratio of the surface areas.",
      "They are always zero."
    ]
  },
  "ca-spaces.legacy-1": {
    "source": [
      "ℝ³ 안에서 선형부분공간인 집합은?",
      "동차 선형식의 핵은 덧셈과 스칼라곱에 닫혀 있다.",
      "x+y+z=0인 점 전체",
      "x+y+z=1인 점 전체",
      "길이가 1인 벡터 전체"
    ],
    "en": [
      "Which set is a linear subspace of \\(\\mathbb R^3\\)?",
      "The kernel of a homogeneous linear equation is closed under addition and scalar multiplication.",
      "All points with \\(x+y+z=0\\)",
      "All points with \\(x+y+z=1\\)",
      "All vectors of length \\(1\\)"
    ]
  },
  "ca-spaces.legacy-2": {
    "source": [
      "차수가 2 이하인 실수 다항식 공간의 차원은?",
      "1,x,x²가 기저를 이룬다.",
      "3",
      "2",
      "무한대"
    ],
    "en": [
      "What is the dimension of the real vector space of polynomials of degree at most \\(2\\)?",
      "The polynomials \\(1,x,x^2\\) form a basis.",
      "\\(3\\)",
      "\\(2\\)",
      "Infinite"
    ]
  },
  "ca-spaces.legacy-3": {
    "source": [
      "독립인 두 벡터 u,v에 대해 u+v, u−v는 실수 위에서 어떤가?",
      "a(u+v)+b(u−v)=0에서 a+b=a−b=0이다.",
      "일차독립이다",
      "항상 같은 벡터다",
      "일차종속이다"
    ],
    "en": [
      "If \\(u,v\\) are linearly independent, what can be said about \\(u+v,u-v\\) over \\(\\mathbb R\\)?",
      "From \\(a(u+v)+b(u-v)=0\\), independence gives \\(a+b=a-b=0\\).",
      "They are linearly independent.",
      "They are always equal.",
      "They are linearly dependent."
    ]
  },
  "ca-spaces.legacy-4": {
    "source": [
      "4차원 실수 벡터공간에서 5개 벡터를 택하면?",
      "독립인 벡터 개수는 차원을 넘지 못한다.",
      "항상 일차종속이다",
      "항상 일차독립이다",
      "항상 기저이다"
    ],
    "en": [
      "What must be true when five vectors are chosen from a four-dimensional real vector space?",
      "A linearly independent set cannot have more vectors than the dimension.",
      "They are linearly dependent.",
      "They are linearly independent.",
      "They form a basis."
    ]
  },
  "ca-spaces.legacy-5": {
    "source": [
      "두 부분공간 U,V의 교집합에 대해 항상 참인 것은?",
      "두 공간에 공통인 벡터들의 선형결합도 양쪽에 속한다.",
      "역시 부분공간이다",
      "항상 영벡터뿐이다",
      "항상 U 전체다"
    ],
    "en": [
      "What is always true of the intersection of two subspaces \\(U,V\\)?",
      "Linear combinations of vectors common to the two subspaces still belong to both.",
      "It is a subspace.",
      "It consists only of the zero vector.",
      "It is all of \\(U\\)."
    ]
  },
  "ca-matrix.legacy-1": {
    "source": [
      "T(x,y)=(x+y,y)의 표준기저 행렬의 두 번째 열은?",
      "두 번째 열은 T(0,1)이다.",
      "(1,1)",
      "(1,0)",
      "(0,1)"
    ],
    "en": [
      "What is the second column of the standard-basis matrix of \\(T(x,y)=(x+y,y)\\)?",
      "The second column is \\(T(0,1)\\).",
      "\\((1,1)\\)",
      "\\((1,0)\\)",
      "\\((0,1)\\)"
    ]
  },
  "ca-vectors-matrices.legacy-3": {
    "source": [
      "T(x,y)=(x+y,y)의 표준기저 행렬의 두 번째 열은?",
      "두 번째 열은 T(0,1)이다.",
      "(1,1)",
      "(1,0)",
      "(0,1)"
    ],
    "en": [
      "What is the second column of the standard-basis matrix of \\(T(x,y)=(x+y,y)\\)?",
      "The second column is \\(T(0,1)\\).",
      "\\((1,1)\\)",
      "\\((1,0)\\)",
      "\\((0,1)\\)"
    ]
  },
  "ca-matrix.legacy-2": {
    "source": [
      "선형사상 T:ℝ⁵→ℝ³의 rank가 2이면 kernel의 차원은?",
      "차원 정리에 따라 핵의 차원은 5−2이다.",
      "3",
      "1",
      "2"
    ],
    "en": [
      "If the linear map \\(T:\\mathbb R^5\\to\\mathbb R^3\\) has rank \\(2\\), what is the dimension of its kernel?",
      "By the rank–nullity theorem, the dimension of the kernel is \\(5-2\\).",
      "\\(3\\)",
      "\\(1\\)",
      "\\(2\\)"
    ]
  },
  "ca-matrix.legacy-3": {
    "source": [
      "행렬 A가 먼저, B가 뒤에 작용하는 합성의 행렬은?",
      "벡터에 대한 작용은 B(Av)이다.",
      "BA",
      "AB",
      "A+B"
    ],
    "en": [
      "Which matrix represents the composition that applies \\(A\\) first and \\(B\\) second?",
      "The composition sends \\(v\\) to \\(B(Av)\\).",
      "\\(BA\\)",
      "\\(AB\\)",
      "\\(A+B\\)"
    ]
  },
  "ca-vectors-matrices.legacy-4": {
    "source": [
      "행렬 A가 먼저, B가 뒤에 작용하는 합성의 행렬은?",
      "벡터에 대한 작용은 B(Av)이다.",
      "BA",
      "AB",
      "A+B"
    ],
    "en": [
      "Which matrix represents the composition that applies \\(A\\) first and \\(B\\) second?",
      "The composition sends \\(v\\) to \\(B(Av)\\).",
      "\\(BA\\)",
      "\\(AB\\)",
      "\\(A+B\\)"
    ]
  },
  "ca-after-calc.legacy-2": {
    "source": [
      "행렬 A가 먼저, B가 뒤에 작용하는 합성의 행렬은?",
      "벡터에 대한 작용은 B(Av)이다.",
      "BA",
      "AB",
      "A+B"
    ],
    "en": [
      "Which matrix represents the composition that applies \\(A\\) first and \\(B\\) second?",
      "The composition sends \\(v\\) to \\(B(Av)\\).",
      "\\(BA\\)",
      "\\(AB\\)",
      "\\(A+B\\)"
    ]
  },
  "ca-matrix.legacy-4": {
    "source": [
      "다음 중 ℝ→ℝ인 선형사상은?",
      "상수배는 덧셈과 스칼라배를 모두 보존한다.",
      "T(x)=−3x",
      "T(x)=x+1",
      "T(x)=x²"
    ],
    "en": [
      "Which of these maps from \\(\\mathbb R\\) to \\(\\mathbb R\\) is linear?",
      "Multiplication by a constant preserves addition and scalar multiplication.",
      "\\(T(x)=-3x\\)",
      "\\(T(x)=x+1\\)",
      "\\(T(x)=x^2\\)"
    ]
  },
  "ca-vectors-matrices.legacy-5": {
    "source": [
      "다음 중 ℝ→ℝ인 선형사상은?",
      "상수배는 덧셈과 스칼라배를 모두 보존한다.",
      "T(x)=−3x",
      "T(x)=x+1",
      "T(x)=x²"
    ],
    "en": [
      "Which of these maps from \\(\\mathbb R\\) to \\(\\mathbb R\\) is linear?",
      "Multiplication by a constant preserves addition and scalar multiplication.",
      "\\(T(x)=-3x\\)",
      "\\(T(x)=x+1\\)",
      "\\(T(x)=x^2\\)"
    ]
  },
  "ca-matrix.legacy-5": {
    "source": [
      "2×2 행렬의 열들이 일차독립이면 대응하는 ℝ²→ℝ² 사상은?",
      "열들이 ℝ²의 기저이므로 핵은 0이고 상은 ℝ²다.",
      "전단사이다",
      "핵의 차원이 1이다",
      "상이 직선이다"
    ],
    "en": [
      "If the columns of a \\(2\\times2\\) matrix are linearly independent, what is true of the corresponding map \\(\\mathbb R^2\\to\\mathbb R^2\\)?",
      "The columns form a basis of \\(\\mathbb R^2\\), so the kernel is trivial and the image is all of \\(\\mathbb R^2\\).",
      "It is bijective.",
      "Its kernel has dimension \\(1\\).",
      "Its image is a line."
    ]
  },
  "ca-det.legacy-1": {
    "source": [
      "두 행이 각각 (2,1),(3,4)인 행렬의 행렬식은?",
      "2·4−1·3=5이다.",
      "5",
      "11",
      "−5"
    ],
    "en": [
      "What is the determinant of the matrix with rows \\((2,1)\\) and \\((3,4)\\)?",
      "Compute \\(2\\cdot4-1\\cdot3=5\\).",
      "\\(5\\)",
      "\\(11\\)",
      "\\(-5\\)"
    ]
  },
  "ca-det.legacy-2": {
    "source": [
      "정사각행렬의 서로 다른 두 행을 교환하면 행렬식은?",
      "행 교환은 행렬식의 교대성에 해당한다.",
      "부호가 바뀐다",
      "두 배가 된다",
      "언제나 그대로다"
    ],
    "en": [
      "What happens to the determinant of a square matrix when two distinct rows are interchanged?",
      "A row swap uses the alternating property of the determinant.",
      "Its sign changes.",
      "It doubles.",
      "It always stays the same."
    ]
  },
  "ca-det.legacy-3": {
    "source": [
      "3×3 행렬 A에서 det A=2이면 det(2A)는?",
      "세 행 모두 2배이므로 2³·2=16이다.",
      "16",
      "4",
      "8"
    ],
    "en": [
      "If \\(A\\) is a \\(3\\times3\\) matrix with \\(\\det A=2\\), what is \\(\\det(2A)\\)?",
      "All three rows are multiplied by \\(2\\), giving \\(2^3\\cdot2=16\\).",
      "\\(16\\)",
      "\\(4\\)",
      "\\(8\\)"
    ]
  },
  "ca-det.legacy-4": {
    "source": [
      "det A=−3, det B=2이면 det(AB)는?",
      "행렬식은 곱셈을 보존한다.",
      "−6",
      "−1",
      "6"
    ],
    "en": [
      "If \\(\\det A=-3\\) and \\(\\det B=2\\), what is \\(\\det(AB)\\)?",
      "The determinant is multiplicative.",
      "\\(-6\\)",
      "\\(-1\\)",
      "\\(6\\)"
    ]
  },
  "ca-det.legacy-5": {
    "source": [
      "정사각행렬 A의 한 행에 다른 행의 7배를 더하면 det A는?",
      "다중선형성으로 추가된 항에는 같은 방향의 두 행이 있어 0이다.",
      "변하지 않는다",
      "7배가 된다",
      "0이 된다"
    ],
    "en": [
      "What happens to \\(\\det A\\) when you add seven times one row of the square matrix \\(A\\) to another row?",
      "By multilinearity, the added term vanishes because it has two proportional rows.",
      "It stays the same.",
      "It is multiplied by \\(7\\).",
      "It becomes zero."
    ]
  },
  "ca-eigen.legacy-1": {
    "source": [
      "A가 대각원소 2,5인 2×2 대각행렬일 때 v=(0,1)의 고윳값은?",
      "Av=(0,5)=5v이다.",
      "5",
      "2",
      "7"
    ],
    "en": [
      "Let \\(A\\) be the \\(2\\times2\\) diagonal matrix with diagonal entries \\(2,5\\). What is the eigenvalue associated with \\(v=(0,1)\\)?",
      "We have \\(Av=(0,5)=5v\\).",
      "\\(5\\)",
      "\\(2\\)",
      "\\(7\\)"
    ]
  },
  "ca-eigen.legacy-2": {
    "source": [
      "Av=3v, v≠0이면 A²v는?",
      "A를 두 번 적용하면 고윳값이 제곱된다.",
      "9v",
      "6v",
      "3v"
    ],
    "en": [
      "If \\(Av=3v\\) with \\(v\\ne0\\), what is \\(A^2v\\)?",
      "Applying \\(A\\) twice squares the eigenvalue.",
      "\\(9v\\)",
      "\\(6v\\)",
      "\\(3v\\)"
    ]
  },
  "ca-eigen.legacy-3": {
    "source": [
      "정사각행렬의 고윳값 λ가 만족하는 식은?",
      "0이 아닌 고유벡터가 (A−λI)의 핵에 있어야 한다.",
      "det(A−λI)=0",
      "det A=λ²",
      "A−λI=I"
    ],
    "en": [
      "Which equation must an eigenvalue \\(\\lambda\\) of a square matrix \\(A\\) satisfy?",
      "A nonzero eigenvector must belong to the kernel of \\(A-\\lambda I\\).",
      "\\(\\det(A-\\lambda I)=0\\)",
      "\\(\\det A=\\lambda^2\\)",
      "\\(A-\\lambda I=I\\)"
    ]
  },
  "ca-eigen.legacy-4": {
    "source": [
      "2×2 실수행렬의 두 실수 고윳값이 다르면?",
      "서로 다른 고윳값의 고유벡터는 독립이다.",
      "실수 위에서 대각화된다",
      "직교행렬이다",
      "반드시 대칭이다"
    ],
    "en": [
      "What follows if a real \\(2\\times2\\) matrix has two distinct real eigenvalues?",
      "Eigenvectors for distinct eigenvalues are linearly independent.",
      "It is diagonalizable over \\(\\mathbb R\\).",
      "It is orthogonal.",
      "It must be symmetric."
    ]
  },
  "ca-eigen.legacy-5": {
    "source": [
      "0이 A의 고윳값이라는 사실과 동치인 것은?",
      "0이 아닌 v에 대해 Av=0이어서 핵이 비자명하다.",
      "A가 가역이 아니다",
      "A가 영행렬이다",
      "A의 대각원소가 모두 0이다"
    ],
    "en": [
      "Which condition is equivalent to \\(0\\) being an eigenvalue of \\(A\\)?",
      "There is a nonzero \\(v\\) with \\(Av=0\\), so the kernel is nontrivial.",
      "The matrix \\(A\\) is not invertible.",
      "The matrix \\(A\\) is zero.",
      "All diagonal entries of \\(A\\) are zero."
    ]
  },
  "ca-spectral.legacy-1": {
    "source": [
      "실수 대칭행렬에서 서로 다른 고윳값에 속하는 두 고유벡터는?",
      "대칭성에 의해 λ〈u,v〉=μ〈u,v〉가 된다.",
      "직교한다",
      "평행하다",
      "같은 길이다"
    ],
    "en": [
      "How are eigenvectors for distinct eigenvalues of a real symmetric matrix related?",
      "Symmetry gives \\(\\lambda\\langle u,v\\rangle=\\mu\\langle u,v\\rangle\\).",
      "They are orthogonal.",
      "They are parallel.",
      "They have equal lengths."
    ]
  },
  "ca-spectral.legacy-2": {
    "source": [
      "실수 대칭행렬을 대각화할 때 기저를 어떻게 택할 수 있는가?",
      "유한차원 실수 스펙트럼 정리가 보장한다.",
      "정규직교 고유기저",
      "반드시 표준기저",
      "모든 벡터의 내적이 1인 기저"
    ],
    "en": [
      "What basis can be chosen when diagonalizing a real symmetric matrix?",
      "The finite-dimensional real spectral theorem guarantees such a basis.",
      "An orthonormal eigenbasis",
      "Necessarily the standard basis",
      "A basis consisting of vectors whose pairwise dot products all equal \\(1\\)"
    ]
  },
  "ca-spectral.legacy-3": {
    "source": [
      "실수 대칭행렬이 양의 정부호일 필요충분조건은?",
      "고유기저에서 이차형식은 고윳값을 계수로 하는 제곱합이다.",
      "모든 고윳값이 양수",
      "대각성분이 하나라도 양수",
      "행렬식이 양수"
    ],
    "en": [
      "When is a real symmetric matrix positive definite?",
      "In an eigenbasis, the quadratic form is a sum of squares weighted by the eigenvalues.",
      "Exactly when all its eigenvalues are positive.",
      "Exactly when at least one diagonal entry is positive.",
      "Exactly when its determinant is positive."
    ]
  },
  "ca-spectral.legacy-4": {
    "source": [
      "직교행렬 Q의 역행렬은?",
      "정규직교 열 조건은 QᵀQ=I이다.",
      "Qᵀ",
      "−Q",
      "Q²"
    ],
    "en": [
      "What is the inverse of an orthogonal matrix \\(Q\\)?",
      "Orthonormal columns give \\(Q^{\\mathsf T}Q=I\\).",
      "\\(Q^{\\mathsf T}\\)",
      "\\(-Q\\)",
      "\\(Q^2\\)"
    ]
  },
  "ca-spectral.legacy-5": {
    "source": [
      "실수 대칭행렬의 고윳값이 −1,3일 때 단위벡터 x에 대한 xᵀAx의 최댓값은?",
      "고유기저에서 이 값은 두 고윳값의 가중평균이고 3을 달성한다.",
      "3",
      "9",
      "2"
    ],
    "en": [
      "A real symmetric matrix \\(A\\) has eigenvalues \\(-1,3\\). What is the maximum of \\(x^{\\mathsf T}Ax\\) over unit vectors \\(x\\)?",
      "In an orthonormal eigenbasis, the value is a weighted average of the eigenvalues and attains \\(3\\).",
      "\\(3\\)",
      "\\(9\\)",
      "\\(2\\)"
    ]
  },
  "ca-ode1.legacy-1": {
    "source": [
      "y′=2y, y(0)=3의 해는?",
      "분리형 방정식의 해 Ce²ˣ에 초기조건을 적용한다.",
      "3e²ˣ",
      "2e³ˣ",
      "3+2x"
    ],
    "en": [
      "What is the solution of \\(y'=2y\\) with \\(y(0)=3\\)?",
      "Apply the initial condition to the separable equation's general solution \\(Ce^{2x}\\).",
      "\\(3e^{2x}\\)",
      "\\(2e^{3x}\\)",
      "\\(3+2x\\)"
    ]
  },
  "ca-apostol-intro-ode.legacy-1": {
    "source": [
      "y′=2y, y(0)=3의 해는?",
      "분리형 방정식의 해 Ce²ˣ에 초기조건을 적용한다.",
      "3e²ˣ",
      "2e³ˣ",
      "3+2x"
    ],
    "en": [
      "What is the solution of \\(y'=2y\\) with \\(y(0)=3\\)?",
      "Apply the initial condition to the separable equation's general solution \\(Ce^{2x}\\).",
      "\\(3e^{2x}\\)",
      "\\(2e^{3x}\\)",
      "\\(3+2x\\)"
    ]
  },
  "ca-ode1.legacy-2": {
    "source": [
      "y′=y(1−y)의 평형해는?",
      "상수해는 우변의 영점이다.",
      "y=0과 y=1",
      "y=1만",
      "y=eˣ"
    ],
    "en": [
      "What are the equilibrium solutions of \\(y'=y(1-y)\\)?",
      "Constant solutions occur at the zeros of the right-hand side.",
      "\\(y=0\\) and \\(y=1\\)",
      "Only \\(y=1\\)",
      "\\(y=e^x\\)"
    ]
  },
  "ca-apostol-intro-ode.legacy-2": {
    "source": [
      "y′=y(1−y)의 평형해는?",
      "상수해는 우변의 영점이다.",
      "y=0과 y=1",
      "y=1만",
      "y=eˣ"
    ],
    "en": [
      "What are the equilibrium solutions of \\(y'=y(1-y)\\)?",
      "Constant solutions occur at the zeros of the right-hand side.",
      "\\(y=0\\) and \\(y=1\\)",
      "Only \\(y=1\\)",
      "\\(y=e^x\\)"
    ]
  },
  "ca-ode1.legacy-3": {
    "source": [
      "y′+2y=x를 풀 때 쓸 적분인자는?",
      "적분인자는 exp(∫2dx)이고 좌변이 (e²ˣy)′가 된다.",
      "e²ˣ",
      "eˣ²",
      "2x"
    ],
    "en": [
      "Which integrating factor can be used to solve \\(y'+2y=x\\)?",
      "The integrating factor is \\(\\exp(\\int 2\\,dx)\\), which turns the left-hand side into \\((e^{2x}y)'\\).",
      "\\(e^{2x}\\)",
      "\\(e^{x^2}\\)",
      "\\(2x\\)"
    ]
  },
  "ca-ode-linear.legacy-1": {
    "source": [
      "y′+2y=x를 풀 때 쓸 적분인자는?",
      "적분인자는 exp(∫2dx)이고 좌변이 (e²ˣy)′가 된다.",
      "e²ˣ",
      "eˣ²",
      "2x"
    ],
    "en": [
      "Which integrating factor can be used to solve \\(y'+2y=x\\)?",
      "The integrating factor is \\(\\exp(\\int 2\\,dx)\\), which turns the left-hand side into \\((e^{2x}y)'\\).",
      "\\(e^{2x}\\)",
      "\\(e^{x^2}\\)",
      "\\(2x\\)"
    ]
  },
  "ca-apostol-intro-ode.legacy-3": {
    "source": [
      "y′+2y=x를 풀 때 쓸 적분인자는?",
      "적분인자는 exp(∫2dx)이고 좌변이 (e²ˣy)′가 된다.",
      "e²ˣ",
      "eˣ²",
      "2x"
    ],
    "en": [
      "Which integrating factor can be used to solve \\(y'+2y=x\\)?",
      "The integrating factor is \\(\\exp(\\int 2\\,dx)\\), which turns the left-hand side into \\((e^{2x}y)'\\).",
      "\\(e^{2x}\\)",
      "\\(e^{x^2}\\)",
      "\\(2x\\)"
    ]
  },
  "ca-ode1.legacy-4": {
    "source": [
      "y′=x+y의 방향장에서 점 (1,2)의 선분 기울기는?",
      "방정식의 우변에 점의 좌표를 대입한다.",
      "3",
      "2",
      "−1"
    ],
    "en": [
      "In the slope field of \\(y'=x+y\\), what is the slope at \\((1,2)\\)?",
      "Substitute the coordinates of the point into the right-hand side.",
      "\\(3\\)",
      "\\(2\\)",
      "\\(-1\\)"
    ]
  },
  "ca-ode1.legacy-5": {
    "source": [
      "y′=−y, y(0)=2를 간격 h=0.1의 오일러법으로 한 번 전진하면?",
      "y₁=y₀+h(−y₀)=2−0.2이다.",
      "1.8",
      "2.2",
      "0.2"
    ],
    "en": [
      "Starting from \\(y(0)=2\\) for the equation \\(y'=-y\\), what value does one Euler step of size \\(h=0.1\\) give?",
      "The update is \\(y_1=y_0+h(-y_0)=2-0.2\\).",
      "\\(1.8\\)",
      "\\(2.2\\)",
      "\\(0.2\\)"
    ]
  },
  "ca-ode2.legacy-1": {
    "source": [
      "y″−3y′+2y=0의 특성근은?",
      "r²−3r+2=(r−1)(r−2)이다.",
      "1, 2",
      "−1, −2",
      "0, 3"
    ],
    "en": [
      "What are the characteristic roots of \\(y''-3y'+2y=0\\)?",
      "The characteristic polynomial factors as \\(r^2-3r+2=(r-1)(r-2)\\).",
      "\\(1,2\\)",
      "\\(-1,-2\\)",
      "\\(0,3\\)"
    ]
  },
  "ca-ode-linear.legacy-2": {
    "source": [
      "y″−3y′+2y=0의 특성근은?",
      "r²−3r+2=(r−1)(r−2)이다.",
      "1, 2",
      "−1, −2",
      "0, 3"
    ],
    "en": [
      "What are the characteristic roots of \\(y''-3y'+2y=0\\)?",
      "The characteristic polynomial factors as \\(r^2-3r+2=(r-1)(r-2)\\).",
      "\\(1,2\\)",
      "\\(-1,-2\\)",
      "\\(0,3\\)"
    ]
  },
  "ca-after-calc.legacy-3": {
    "source": [
      "y″−3y′+2y=0의 특성근은?",
      "r²−3r+2=(r−1)(r−2)이다.",
      "1, 2",
      "−1, −2",
      "0, 3"
    ],
    "en": [
      "What are the characteristic roots of \\(y''-3y'+2y=0\\)?",
      "The characteristic polynomial factors as \\(r^2-3r+2=(r-1)(r-2)\\).",
      "\\(1,2\\)",
      "\\(-1,-2\\)",
      "\\(0,3\\)"
    ]
  },
  "ca-apostol-intro-ode.legacy-4": {
    "source": [
      "y″−3y′+2y=0의 특성근은?",
      "r²−3r+2=(r−1)(r−2)이다.",
      "1, 2",
      "−1, −2",
      "0, 3"
    ],
    "en": [
      "What are the characteristic roots of \\(y''-3y'+2y=0\\)?",
      "The characteristic polynomial factors as \\(r^2-3r+2=(r-1)(r-2)\\).",
      "\\(1,2\\)",
      "\\(-1,-2\\)",
      "\\(0,3\\)"
    ]
  },
  "ca-ode2.legacy-2": {
    "source": [
      "y″+4y=0, y(0)=1, y′(0)=0의 해는?",
      "y″=−4y이며 두 초기조건이 코사인 항을 선택한다.",
      "cos(2x)",
      "sin(2x)",
      "cos(4x)"
    ],
    "en": [
      "What is the solution of \\(y''+4y=0\\) with \\(y(0)=1\\) and \\(y'(0)=0\\)?",
      "Because \\(y''=-4y\\), the angular frequency is \\(2\\), and the initial conditions select the cosine term.",
      "\\(\\cos(2x)\\)",
      "\\(\\sin(2x)\\)",
      "\\(\\cos(4x)\\)"
    ]
  },
  "ca-ode-linear.legacy-3": {
    "source": [
      "y″+4y=0, y(0)=1, y′(0)=0의 해는?",
      "y″=−4y이며 두 초기조건이 코사인 항을 선택한다.",
      "cos(2x)",
      "sin(2x)",
      "cos(4x)"
    ],
    "en": [
      "What is the solution of \\(y''+4y=0\\) with \\(y(0)=1\\) and \\(y'(0)=0\\)?",
      "Because \\(y''=-4y\\), the angular frequency is \\(2\\), and the initial conditions select the cosine term.",
      "\\(\\cos(2x)\\)",
      "\\(\\sin(2x)\\)",
      "\\(\\cos(4x)\\)"
    ]
  },
  "ca-apostol-intro-ode.legacy-5": {
    "source": [
      "y″+4y=0, y(0)=1, y′(0)=0의 해는?",
      "y″=−4y이며 두 초기조건이 코사인 항을 선택한다.",
      "cos(2x)",
      "sin(2x)",
      "cos(4x)"
    ],
    "en": [
      "What is the solution of \\(y''+4y=0\\) with \\(y(0)=1\\) and \\(y'(0)=0\\)?",
      "Because \\(y''=-4y\\), the angular frequency is \\(2\\), and the initial conditions select the cosine term.",
      "\\(\\cos(2x)\\)",
      "\\(\\sin(2x)\\)",
      "\\(\\cos(4x)\\)"
    ]
  },
  "ca-ode2.legacy-3": {
    "source": [
      "y″−2y′+y=0에서 eˣ와 독립인 해 하나는?",
      "특성근 1이 중근이므로 두 번째 해가 xeˣ이다.",
      "xeˣ",
      "2eˣ",
      "e⁻ˣ"
    ],
    "en": [
      "Which solution of \\(y''-2y'+y=0\\) is linearly independent of \\(e^x\\)?",
      "The characteristic root \\(1\\) is repeated, so a second independent solution is \\(xe^x\\).",
      "\\(xe^x\\)",
      "\\(2e^x\\)",
      "\\(e^{-x}\\)"
    ]
  },
  "ca-ode-linear.legacy-4": {
    "source": [
      "y″−2y′+y=0에서 eˣ와 독립인 해 하나는?",
      "특성근 1이 중근이므로 두 번째 해가 xeˣ이다.",
      "xeˣ",
      "2eˣ",
      "e⁻ˣ"
    ],
    "en": [
      "Which solution of \\(y''-2y'+y=0\\) is linearly independent of \\(e^x\\)?",
      "The characteristic root \\(1\\) is repeated, so a second independent solution is \\(xe^x\\).",
      "\\(xe^x\\)",
      "\\(2e^x\\)",
      "\\(e^{-x}\\)"
    ]
  },
  "ca-ode2.legacy-4": {
    "source": [
      "m x″+k x=0 (m,k>0)의 진동 각진동수는?",
      "표준형 x″+ω²x=0과 계수를 비교한다.",
      "√(k/m)",
      "k/m",
      "√(m/k)"
    ],
    "en": [
      "What is the angular frequency of \\(mx''+kx=0\\) when \\(m,k>0\\)?",
      "Compare coefficients after writing the equation as \\(x''+\\omega^2x=0\\).",
      "\\(\\sqrt{k/m}\\)",
      "\\(k/m\\)",
      "\\(\\sqrt{m/k}\\)"
    ]
  },
  "ca-ode2.legacy-5": {
    "source": [
      "y″+y=1의 특정해 하나는?",
      "상수 1은 좌변에 대입하면 그대로 1이다.",
      "y=1",
      "y=sin x",
      "y=0"
    ],
    "en": [
      "Which is a particular solution of \\(y''+y=1\\)?",
      "Substituting the constant function \\(1\\) into the left-hand side gives \\(1\\).",
      "\\(y=1\\)",
      "\\(y=\\sin x\\)",
      "\\(y=0\\)"
    ]
  },
  "ca-ode-linear.legacy-5": {
    "source": [
      "y″+y=1의 특정해 하나는?",
      "상수 1은 좌변에 대입하면 그대로 1이다.",
      "y=1",
      "y=sin x",
      "y=0"
    ],
    "en": [
      "Which is a particular solution of \\(y''+y=1\\)?",
      "Substituting the constant function \\(1\\) into the left-hand side gives \\(1\\).",
      "\\(y=1\\)",
      "\\(y=\\sin x\\)",
      "\\(y=0\\)"
    ]
  },
  "ca-odesys.legacy-1": {
    "source": [
      "X′=AX에서 Av=λv이면 v에서 출발하는 해는?",
      "미분하면 λe^(λt)v이고 AX와 일치한다.",
      "e^(λt)v",
      "eᵗλv",
      "v+tλ"
    ],
    "en": [
      "For \\(X'=AX\\), if \\(Av=\\lambda v\\), what is the solution with \\(X(0)=v\\)?",
      "Differentiation gives \\(\\lambda e^{\\lambda t}v\\), which equals \\(AX\\).",
      "\\(e^{\\lambda t}v\\)",
      "\\(e^t\\lambda v\\)",
      "\\(v+t\\lambda\\)"
    ]
  },
  "ca-odesys.legacy-2": {
    "source": [
      "x′=x, y′=−y의 원점은?",
      "한 방향에서는 멀어지고 다른 방향에서는 접근한다.",
      "안장점",
      "점근 안정 결절점",
      "중심점"
    ],
    "en": [
      "How is the origin classified for \\(x'=x,\\ y'=-y\\)?",
      "Solutions move away from the origin in one eigendirection and toward it in the other.",
      "A saddle point",
      "An asymptotically stable node",
      "A center"
    ]
  },
  "ca-odesys.legacy-3": {
    "source": [
      "x′=−y, y′=x인 해에서 일정한 양은?",
      "시간 미분하면 2x(−y)+2yx=0이다.",
      "x²+y²",
      "x+y",
      "x−y"
    ],
    "en": [
      "Which quantity is constant along solutions of \\(x'=-y,\\ y'=x\\)?",
      "Differentiating with respect to time gives \\(2x(-y)+2yx=0\\).",
      "\\(x^2+y^2\\)",
      "\\(x+y\\)",
      "\\(x-y\\)"
    ]
  },
  "ca-odesys.legacy-4": {
    "source": [
      "대각행렬 diag(−1,−3)이 주는 X′=AX의 모든 해는 t→∞에서?",
      "각 성분은 초기값에 각각 e⁻ᵗ 또는 e⁻³ᵗ를 곱한 것이므로 t→∞에서 0으로 수렴한다.",
      "원점에 접근",
      "무한히 커짐",
      "원점 둘레로 등속 회전"
    ],
    "en": [
      "What happens to every solution of \\(X'=AX\\) as \\(t\\to\\infty\\) if \\(A=\\operatorname{diag}(-1,-3)\\)?",
      "The components are the initial components multiplied by \\(e^{-t}\\) and \\(e^{-3t}\\), respectively, so both tend to zero.",
      "It approaches the origin.",
      "It grows without bound.",
      "It rotates about the origin at constant speed."
    ]
  },
  "ca-odesys.legacy-5": {
    "source": [
      "y″+y=0을 u=y,v=y′로 1계 연립식으로 바꾸면?",
      "새 변수의 정의와 y″=−y를 사용한다.",
      "u′=v, v′=−u",
      "u′=−v, v′=u",
      "u′=u, v′=v"
    ],
    "en": [
      "What first-order system results from setting \\(u=y,\\ v=y'\\) in \\(y''+y=0\\)?",
      "Use the definitions of the new variables and \\(y''=-y\\).",
      "\\(u'=v,\\ v'=-u\\)",
      "\\(u'=-v,\\ v'=u\\)",
      "\\(u'=u,\\ v'=v\\)"
    ]
  },
  "ca-numeric.legacy-1": {
    "source": [
      "f(x)=x²−2의 영점을 뉴턴법으로 x₀=1에서 한 번 근사하면?",
      "x₁=x₀−f(x₀)/f′(x₀)=1+1/2이다.",
      "3/2",
      "2",
      "1/2"
    ],
    "en": [
      "What is the result of one Newton step from \\(x_0=1\\) to approximate a zero of \\(f(x)=x^2-2\\)?",
      "The update is \\(x_1=x_0-f(x_0)/f'(x_0)=1+1/2\\).",
      "\\(3/2\\)",
      "\\(2\\)",
      "\\(1/2\\)"
    ]
  },
  "ca-after-calc.legacy-1": {
    "source": [
      "f(x)=x²−2의 영점을 뉴턴법으로 x₀=1에서 한 번 근사하면?",
      "x₁=x₀−f(x₀)/f′(x₀)=1+1/2이다.",
      "3/2",
      "2",
      "1/2"
    ],
    "en": [
      "What is the result of one Newton step from \\(x_0=1\\) to approximate a zero of \\(f(x)=x^2-2\\)?",
      "The update is \\(x_1=x_0-f(x_0)/f'(x_0)=1+1/2\\).",
      "\\(3/2\\)",
      "\\(2\\)",
      "\\(1/2\\)"
    ]
  },
  "ca-numeric.legacy-2": {
    "source": [
      "길이 8인 초기 구간을 이분법으로 세 번 줄인 뒤 남는 구간의 길이는?",
      "매번 길이가 절반이 되어 8/2³이다.",
      "1",
      "2",
      "4"
    ],
    "en": [
      "Starting with an interval of length \\(8\\), what interval length remains after three bisection steps?",
      "Each step halves the length, leaving \\(8/2^3\\).",
      "\\(1\\)",
      "\\(2\\)",
      "\\(4\\)"
    ]
  },
  "ca-numeric.legacy-3": {
    "source": [
      "[0,1]에서 x²의 적분을 한 구간 사다리꼴 공식으로 근사하면?",
      "양 끝 함숫값 0과 1의 평균에 길이 1을 곱한다.",
      "1/2",
      "1/3",
      "1/4"
    ],
    "en": [
      "What does the single-panel trapezoidal rule give for the integral of \\(x^2\\) over \\([0,1]\\)?",
      "Multiply the average of the endpoint values \\(0,1\\) by the interval length \\(1\\).",
      "\\(1/2\\)",
      "\\(1/3\\)",
      "\\(1/4\\)"
    ]
  },
  "ca-numeric.legacy-4": {
    "source": [
      "중점법 하나의 구간으로 [0,2]에서 x²의 적분을 근사하면?",
      "중점 x=1의 함수값 1에 구간 길이 2를 곱한다.",
      "2",
      "4",
      "8/3"
    ],
    "en": [
      "What does the single-panel midpoint rule give for the integral of \\(x^2\\) over \\([0,2]\\)?",
      "The value at the midpoint \\(x=1\\) is \\(1\\); multiply it by the interval length \\(2\\).",
      "\\(2\\)",
      "\\(4\\)",
      "\\(8/3\\)"
    ]
  },
  "ca-numeric.legacy-5": {
    "source": [
      "심프슨 공식이 한 패널에서 항상 정확히 적분하는 다항식의 최대 차수는?",
      "중점과 양 끝점의 가중합은 3차 항까지 적분값과 일치한다.",
      "3",
      "2",
      "4"
    ],
    "en": [
      "Up to what degree does single-panel Simpson's rule integrate all polynomials exactly?",
      "The weighted sum of the midpoint and endpoint values agrees with the integral for terms through degree \\(3\\).",
      "\\(3\\)",
      "\\(2\\)",
      "\\(4\\)"
    ]
  },
  "ca-trig.legacy-1": {
    "source": [
      "라디안 단위에서 sin x의 x=0에서의 도함수는?",
      "도함수 cos x를 0에서 계산한다.",
      "1",
      "0",
      "−1"
    ],
    "en": [
      "With angles measured in radians, what is the derivative of \\(\\sin x\\) at \\(x=0\\)?",
      "Evaluate its derivative \\(\\cos x\\) at \\(0\\).",
      "\\(1\\)",
      "\\(0\\)",
      "\\(-1\\)"
    ]
  },
  "ca-trig.legacy-2": {
    "source": [
      "cos²x+sin²x의 값은?",
      "단위원 위의 점 (cos x,sin x)에 피타고라스 정리를 적용한다.",
      "1",
      "cos(2x)",
      "2"
    ],
    "en": [
      "What is \\(\\cos^2x+\\sin^2x\\)?",
      "Apply the Pythagorean theorem to the point \\((\\cos x,\\sin x)\\) on the unit circle.",
      "\\(1\\)",
      "\\(\\cos(2x)\\)",
      "\\(2\\)"
    ]
  },
  "ca-trig.legacy-3": {
    "source": [
      "tan x가 정의되는 곳에서 그 도함수는?",
      "sin x/cos x에 몫의 법칙을 쓴다.",
      "1/cos²x",
      "1/sin²x",
      "−1/cos²x"
    ],
    "en": [
      "Where \\(\\tan x\\) is defined, what is its derivative?",
      "Apply the quotient rule to \\(\\sin x/\\cos x\\).",
      "\\(1/\\cos^2x\\)",
      "\\(1/\\sin^2x\\)",
      "\\(-1/\\cos^2x\\)"
    ]
  },
  "ca-trig.legacy-4": {
    "source": [
      "∫₀^π sin x dx는?",
      "원시함수 −cos x의 양 끝값 차다.",
      "2",
      "0",
      "π"
    ],
    "en": [
      "What is \\(\\int_0^\\pi\\sin x\\,dx\\)?",
      "Evaluate the antiderivative \\(-\\cos x\\) at the endpoints and subtract.",
      "\\(2\\)",
      "\\(0\\)",
      "\\(\\pi\\)"
    ]
  },
  "ca-trig.legacy-5": {
    "source": [
      "x→0일 때 (1−cos x)/x²의 극한은?",
      "1−cos x=2sin²(x/2)와 sin u/u→1을 쓴다.",
      "1/2",
      "0",
      "1"
    ],
    "en": [
      "What is \\(\\lim_{x\\to0}(1-\\cos x)/x^2\\)?",
      "Use \\(1-\\cos x=2\\sin^2(x/2)\\) and \\(\\sin u/u\\to1\\) as \\(u\\to0\\).",
      "\\(1/2\\)",
      "\\(0\\)",
      "\\(1\\)"
    ]
  },
  "ca-explog.legacy-1": {
    "source": [
      "x>0에서 ln x의 도함수는?",
      "ln은 지수함수의 역함수다.",
      "1/x",
      "ln x/x",
      "eˣ"
    ],
    "en": [
      "For \\(x>0\\), what is the derivative of \\(\\ln x\\)?",
      "Use the inverse function rule, since \\(\\ln\\) is the inverse of the exponential.",
      "\\(1/x\\)",
      "\\((\\ln x)/x\\)",
      "\\(e^x\\)"
    ]
  },
  "ca-elem-trans.legacy-1": {
    "source": [
      "x>0에서 ln x의 도함수는?",
      "ln은 지수함수의 역함수다.",
      "1/x",
      "ln x/x",
      "eˣ"
    ],
    "en": [
      "For \\(x>0\\), what is the derivative of \\(\\ln x\\)?",
      "Use the inverse function rule, since \\(\\ln\\) is the inverse of the exponential.",
      "\\(1/x\\)",
      "\\((\\ln x)/x\\)",
      "\\(e^x\\)"
    ]
  },
  "ca-explog.legacy-2": {
    "source": [
      "2ˣ의 도함수는?",
      "2ˣ=e^(x ln 2)에 연쇄법칙을 쓴다.",
      "2ˣ ln 2",
      "x·2ˣ⁻¹",
      "2ˣ/ln 2"
    ],
    "en": [
      "What is the derivative of \\(2^x\\)?",
      "Write \\(2^x=e^{x\\ln2}\\) and use the chain rule.",
      "\\(2^x\\ln2\\)",
      "\\(x\\cdot2^{x-1}\\)",
      "\\(2^x/\\ln2\\)"
    ]
  },
  "ca-elem-trans.legacy-2": {
    "source": [
      "2ˣ의 도함수는?",
      "2ˣ=e^(x ln 2)에 연쇄법칙을 쓴다.",
      "2ˣ ln 2",
      "x·2ˣ⁻¹",
      "2ˣ/ln 2"
    ],
    "en": [
      "What is the derivative of \\(2^x\\)?",
      "Write \\(2^x=e^{x\\ln2}\\) and use the chain rule.",
      "\\(2^x\\ln2\\)",
      "\\(x\\cdot2^{x-1}\\)",
      "\\(2^x/\\ln2\\)"
    ]
  },
  "ca-explog.legacy-3": {
    "source": [
      "∫₁ᵉ (1/x)dx의 값은?",
      "원시함수 ln x의 차 ln e−ln 1이다.",
      "1",
      "e−1",
      "0"
    ],
    "en": [
      "What is \\(\\int_1^e (1/x)\\,dx\\)?",
      "The antiderivative \\(\\ln x\\) gives \\(\\ln e-\\ln1\\).",
      "\\(1\\)",
      "\\(e-1\\)",
      "\\(0\\)"
    ]
  },
  "ca-elem-trans.legacy-3": {
    "source": [
      "∫₁ᵉ (1/x)dx의 값은?",
      "원시함수 ln x의 차 ln e−ln 1이다.",
      "1",
      "e−1",
      "0"
    ],
    "en": [
      "What is \\(\\int_1^e (1/x)\\,dx\\)?",
      "The antiderivative \\(\\ln x\\) gives \\(\\ln e-\\ln1\\).",
      "\\(1\\)",
      "\\(e-1\\)",
      "\\(0\\)"
    ]
  },
  "ca-inverse-int.legacy-1": {
    "source": [
      "∫₁ᵉ (1/x)dx의 값은?",
      "원시함수 ln x의 차 ln e−ln 1이다.",
      "1",
      "e−1",
      "0"
    ],
    "en": [
      "What is \\(\\int_1^e (1/x)\\,dx\\)?",
      "The antiderivative \\(\\ln x\\) gives \\(\\ln e-\\ln1\\).",
      "\\(1\\)",
      "\\(e-1\\)",
      "\\(0\\)"
    ]
  },
  "ca-explog.legacy-4": {
    "source": [
      "ln(ab)=ln a+ln b가 실수 로그로 성립하는 표준 조건은?",
      "우변의 두 로그가 각각 실수로 정의되어야 한다.",
      "a>0, b>0",
      "ab<0",
      "a+b>0이면 충분하다"
    ],
    "en": [
      "Under what standard condition does \\(\\ln(ab)=\\ln a+\\ln b\\) hold for real logarithms?",
      "Both logarithms on the right must be defined over the reals.",
      "\\(a>0,\\ b>0\\)",
      "\\(ab<0\\)",
      "It is enough that \\(a+b>0\\)."
    ]
  },
  "ca-explog.legacy-5": {
    "source": [
      "y=e^(−2x)의 x=0에서의 기울기는?",
      "y′=−2e^(−2x)이다.",
      "−2",
      "−1",
      "2"
    ],
    "en": [
      "What is the slope of \\(y=e^{-2x}\\) at \\(x=0\\)?",
      "The derivative is \\(y'=-2e^{-2x}\\).",
      "\\(-2\\)",
      "\\(-1\\)",
      "\\(2\\)"
    ]
  },
  "ca-inverse.legacy-1": {
    "source": [
      "f가 미분 가능하고 f(2)=7, f′(2)=3이며 미분 가능한 역함수가 있다. (f⁻¹)′(7)은?",
      "역함수 도함수는 대응하는 원래 기울기의 역수다.",
      "1/3",
      "3",
      "1/7"
    ],
    "en": [
      "Suppose \\(f(2)=7\\), \\(f'(2)=3\\), and \\(f\\) and its inverse are differentiable. What is \\((f^{-1})'(7)\\)?",
      "The slope of the inverse is the reciprocal of the original slope at the corresponding point.",
      "\\(1/3\\)",
      "\\(3\\)",
      "\\(1/7\\)"
    ]
  },
  "ca-inverse.legacy-2": {
    "source": [
      "x>0에서 f(x)=x²의 역함수는?",
      "양의 가지로 제한한 제곱함수에는 양의 제곱근이 대응한다.",
      "√x",
      "±√x",
      "1/x²"
    ],
    "en": [
      "What is the inverse of \\(f(x)=x^2\\) restricted to \\(x>0\\)?",
      "Restricting the square function to its positive branch yields the positive square root as inverse.",
      "\\(\\sqrt x\\)",
      "\\(\\pm\\sqrt x\\)",
      "\\(1/x^2\\)"
    ]
  },
  "ca-inverse.legacy-3": {
    "source": [
      "arctan x의 도함수는?",
      "tan y=x에서 (1+tan²y)y′=1이다.",
      "1/(1+x²)",
      "1/√(1−x²)",
      "−1/(1+x²)"
    ],
    "en": [
      "What is the derivative of \\(\\arctan x\\)?",
      "Implicit differentiation of \\(\\tan y=x\\) gives \\((1+\\tan^2y)y'=1\\).",
      "\\(1/(1+x^2)\\)",
      "\\(1/\\sqrt{1-x^2}\\)",
      "\\(-1/(1+x^2)\\)"
    ]
  },
  "ca-elem-trans.legacy-4": {
    "source": [
      "arctan x의 도함수는?",
      "tan y=x에서 (1+tan²y)y′=1이다.",
      "1/(1+x²)",
      "1/√(1−x²)",
      "−1/(1+x²)"
    ],
    "en": [
      "What is the derivative of \\(\\arctan x\\)?",
      "Implicit differentiation of \\(\\tan y=x\\) gives \\((1+\\tan^2y)y'=1\\).",
      "\\(1/(1+x^2)\\)",
      "\\(1/\\sqrt{1-x^2}\\)",
      "\\(-1/(1+x^2)\\)"
    ]
  },
  "ca-inverse-int.legacy-3": {
    "source": [
      "arctan x의 도함수는?",
      "tan y=x에서 (1+tan²y)y′=1이다.",
      "1/(1+x²)",
      "1/√(1−x²)",
      "−1/(1+x²)"
    ],
    "en": [
      "What is the derivative of \\(\\arctan x\\)?",
      "Implicit differentiation of \\(\\tan y=x\\) gives \\((1+\\tan^2y)y'=1\\).",
      "\\(1/(1+x^2)\\)",
      "\\(1/\\sqrt{1-x^2}\\)",
      "\\(-1/(1+x^2)\\)"
    ]
  },
  "ca-inverse.legacy-4": {
    "source": [
      "−1<x<1에서 arcsin x의 도함수는?",
      "주값 범위에서 cos(arcsin x)=√(1−x²)이다.",
      "1/√(1−x²)",
      "−1/√(1−x²)",
      "1/(1+x²)"
    ],
    "en": [
      "What is the derivative of \\(\\arcsin x\\) on \\(-1<x<1\\)?",
      "On the principal branch, \\(\\cos(\\arcsin x)=\\sqrt{1-x^2}\\).",
      "\\(1/\\sqrt{1-x^2}\\)",
      "\\(-1/\\sqrt{1-x^2}\\)",
      "\\(1/(1+x^2)\\)"
    ]
  },
  "ca-elem-trans.legacy-5": {
    "source": [
      "−1<x<1에서 arcsin x의 도함수는?",
      "주값 범위에서 cos(arcsin x)=√(1−x²)이다.",
      "1/√(1−x²)",
      "−1/√(1−x²)",
      "1/(1+x²)"
    ],
    "en": [
      "What is the derivative of \\(\\arcsin x\\) on \\(-1<x<1\\)?",
      "On the principal branch, \\(\\cos(\\arcsin x)=\\sqrt{1-x^2}\\).",
      "\\(1/\\sqrt{1-x^2}\\)",
      "\\(-1/\\sqrt{1-x^2}\\)",
      "\\(1/(1+x^2)\\)"
    ]
  },
  "ca-inverse-int.legacy-4": {
    "source": [
      "−1<x<1에서 arcsin x의 도함수는?",
      "주값 범위에서 cos(arcsin x)=√(1−x²)이다.",
      "1/√(1−x²)",
      "−1/√(1−x²)",
      "1/(1+x²)"
    ],
    "en": [
      "What is the derivative of \\(\\arcsin x\\) on \\(-1<x<1\\)?",
      "On the principal branch, \\(\\cos(\\arcsin x)=\\sqrt{1-x^2}\\).",
      "\\(1/\\sqrt{1-x^2}\\)",
      "\\(-1/\\sqrt{1-x^2}\\)",
      "\\(1/(1+x^2)\\)"
    ]
  },
  "ca-inverse.legacy-5": {
    "source": [
      "엄격히 감소하는 실수 함수가 갖는 역함수는 치역에서 어떻게 변하는가?",
      "입력 순서의 역전을 되돌리는 역함수 역시 순서를 뒤집는다.",
      "엄격히 감소한다",
      "엄격히 증가한다",
      "상수이다"
    ],
    "en": [
      "How does the inverse of a strictly decreasing real function behave on the original function's range?",
      "The inverse of a strictly order-reversing function also reverses order.",
      "It is strictly decreasing.",
      "It is strictly increasing.",
      "It is constant."
    ]
  },
  "ca-sequences.legacy-1": {
    "source": [
      "aₙ=(2n+1)/(n+3)의 n→∞ 극한은?",
      "분자와 분모를 n으로 나눈다.",
      "2",
      "1/3",
      "∞"
    ],
    "en": [
      "If \\(a_n=(2n+1)/(n+3)\\), what is its limit as \\(n\\to\\infty\\)?",
      "Divide the numerator and denominator by \\(n\\).",
      "\\(2\\)",
      "\\(1/3\\)",
      "\\(\\infty\\)"
    ]
  },
  "ca-series-improper.legacy-1": {
    "source": [
      "aₙ=(2n+1)/(n+3)의 n→∞ 극한은?",
      "분자와 분모를 n으로 나눈다.",
      "2",
      "1/3",
      "∞"
    ],
    "en": [
      "If \\(a_n=(2n+1)/(n+3)\\), what is its limit as \\(n\\to\\infty\\)?",
      "Divide the numerator and denominator by \\(n\\).",
      "\\(2\\)",
      "\\(1/3\\)",
      "\\(\\infty\\)"
    ]
  },
  "ca-series-mixed.legacy-1": {
    "source": [
      "aₙ=(2n+1)/(n+3)의 n→∞ 극한은?",
      "분자와 분모를 n으로 나눈다.",
      "2",
      "1/3",
      "∞"
    ],
    "en": [
      "If \\(a_n=(2n+1)/(n+3)\\), what is its limit as \\(n\\to\\infty\\)?",
      "Divide the numerator and denominator by \\(n\\).",
      "\\(2\\)",
      "\\(1/3\\)",
      "\\(\\infty\\)"
    ]
  },
  "ca-sequences.legacy-2": {
    "source": [
      "aₙ=(−1)ⁿ은 어떤 수열인가?",
      "짝수 부분수열과 홀수 부분수열의 극한이 다르다.",
      "유계이지만 수렴하지 않는다",
      "0으로 수렴한다",
      "유계가 아니다"
    ],
    "en": [
      "Which statement describes \\(a_n=(-1)^n\\)?",
      "The even and odd subsequences have different limits.",
      "It is bounded but does not converge.",
      "It converges to \\(0\\).",
      "It is unbounded."
    ]
  },
  "ca-sequences.legacy-3": {
    "source": [
      "실수의 단조증가수열이 위로 유계이면?",
      "실수의 완비성에 의해 항들의 상한으로 수렴한다.",
      "수렴한다",
      "반드시 결국 상수다",
      "반드시 0으로 간다"
    ],
    "en": [
      "What can be said about a nondecreasing real sequence bounded above?",
      "Completeness of the real numbers implies convergence to the supremum of its terms.",
      "It converges.",
      "It must eventually be constant.",
      "It must converge to zero."
    ]
  },
  "ca-series-improper.legacy-2": {
    "source": [
      "실수의 단조증가수열이 위로 유계이면?",
      "실수의 완비성에 의해 항들의 상한으로 수렴한다.",
      "수렴한다",
      "반드시 결국 상수다",
      "반드시 0으로 간다"
    ],
    "en": [
      "What can be said about a nondecreasing real sequence bounded above?",
      "Completeness of the real numbers implies convergence to the supremum of its terms.",
      "It converges.",
      "It must eventually be constant.",
      "It must converge to zero."
    ]
  },
  "ca-numbers.legacy-3": {
    "source": [
      "실수의 단조증가수열이 위로 유계이면?",
      "실수의 완비성에 의해 항들의 상한으로 수렴한다.",
      "수렴한다",
      "반드시 결국 상수다",
      "반드시 0으로 간다"
    ],
    "en": [
      "What can be said about a nondecreasing real sequence bounded above?",
      "Completeness of the real numbers implies convergence to the supremum of its terms.",
      "It converges.",
      "It must eventually be constant.",
      "It must converge to zero."
    ]
  },
  "ca-sequences.legacy-4": {
    "source": [
      "aₙ→a인 실수 수열의 모든 부분수열은?",
      "임의의 ε 근방에 원수열의 꼬리가 들어가면 부분수열의 꼬리도 들어간다.",
      "a로 수렴한다",
      "항상 단조이다",
      "상수이다"
    ],
    "en": [
      "If a real sequence satisfies \\(a_n\\to a\\), what is true of every subsequence?",
      "Once the original sequence stays in an arbitrary \\(\\varepsilon\\)-neighborhood of \\(a\\), so does every subsequence eventually.",
      "It converges to \\(a\\).",
      "It is always monotone.",
      "It is constant."
    ]
  },
  "ca-sequences.legacy-5": {
    "source": [
      "aₙ=1/n에 대해 ε=0.01일 때 모든 n>N에서 aₙ<ε임을 보장하는 N은?",
      "n>100이면 1/n<1/100이다.",
      "100",
      "10",
      "1"
    ],
    "en": [
      "For \\(a_n=1/n\\) and \\(\\varepsilon=0.01\\), which \\(N\\) guarantees \\(a_n<\\varepsilon\\) whenever \\(n>N\\)?",
      "If \\(n>100\\), then \\(1/n<1/100\\).",
      "\\(100\\)",
      "\\(10\\)",
      "\\(1\\)"
    ]
  },
  "ca-uniform.legacy-1": {
    "source": [
      "fₙ(x)=xⁿ이 [0,1]에서 점별로 수렴하는 함수는?",
      "0≤x<1에서 거듭제곱이 작아지지만 1ⁿ=1이다.",
      "x<1이면 0, x=1이면 1",
      "항상 0",
      "항상 1"
    ],
    "en": [
      "To which function does \\(f_n(x)=x^n\\) converge pointwise on \\([0,1]\\)?",
      "For \\(0\\le x<1\\) the powers tend to zero, whereas \\(1^n=1\\).",
      "\\(0\\) for \\(x<1\\) and \\(1\\) for \\(x=1\\)",
      "The constant function \\(0\\)",
      "The constant function \\(1\\)"
    ]
  },
  "ca-uniform.legacy-2": {
    "source": [
      "[0,1]에서 연속함수들이 균등수렴하면 극한함수는?",
      "균등수렴은 구간 전체에 공통인 오차 제어를 준다.",
      "연속이다",
      "항상 미분 가능하다",
      "항상 다항식이다"
    ],
    "en": [
      "If a sequence of continuous functions converges uniformly on \\([0,1]\\), what is true of its limit?",
      "Uniform convergence gives error control that is common to the entire interval.",
      "It is continuous.",
      "It is always differentiable.",
      "It is always a polynomial."
    ]
  },
  "ca-uniform.legacy-3": {
    "source": [
      "[0,1]에서 fₙ(x)=x/n과 영함수 사이의 상한노름 거리는?",
      "절댓값의 최댓값이 x=1에서 1/n이다.",
      "1/n",
      "1/n²",
      "1"
    ],
    "en": [
      "On \\([0,1]\\), what is the supremum-norm distance from \\(f_n(x)=x/n\\) to the zero function?",
      "The maximum absolute value is \\(1/n\\), attained at \\(x=1\\).",
      "\\(1/n\\)",
      "\\(1/n^2\\)",
      "\\(1\\)"
    ]
  },
  "ca-uniform.legacy-4": {
    "source": [
      "함수열의 균등수렴에서 정해진 ε>0에 대한 N은 무엇에 독립적인가?",
      "모든 x에 대해 같은 N 이후 오차가 ε 미만이어야 한다.",
      "정의역의 점 x",
      "ε",
      "함수열 자체"
    ],
    "en": [
      "In uniform convergence of a sequence of functions, what is the index \\(N\\) chosen for a fixed \\(\\varepsilon>0\\) independent of?",
      "The same \\(N\\) must keep the error below \\(\\varepsilon\\) for all \\(x\\) beyond that index.",
      "The point \\(x\\) in the domain",
      "\\(\\varepsilon\\)",
      "The sequence of functions itself"
    ]
  },
  "ca-uniform.legacy-5": {
    "source": [
      "모든 x에서 ∣gₙ(x)∣≤2⁻ⁿ (n≥1)이면 함수급수 Σgₙ은?",
      "수렴 양항급수 Σ2⁻ⁿ이 있으므로 바이어슈트라스 M-판정을 적용한다.",
      "균등수렴한다",
      "반드시 상수함수로 수렴한다",
      "반드시 발산한다"
    ],
    "en": [
      "Suppose \\(\\lvert g_n(x)\\rvert\\le2^{-n}\\) for every \\(x\\) and every \\(n\\ge1\\). How does \\(\\sum g_n\\) behave?",
      "Apply the Weierstrass M-test with the convergent positive series \\(\\sum 2^{-n}\\).",
      "It converges uniformly.",
      "It must converge to a constant function.",
      "It must diverge."
    ]
  },
  "ca-function-space.legacy-1": {
    "source": [
      "C([0,1])에 상한노름을 주면 f(x)=x²와 g(x)=x의 거리는?",
      "x−x²=1/4−(x−1/2)²의 최댓값은 1/4이다.",
      "1/4",
      "1",
      "1/2"
    ],
    "en": [
      "With the supremum norm on \\(C([0,1])\\), what is the distance between \\(f(x)=x^2\\) and \\(g(x)=x\\)?",
      "On \\([0,1]\\), \\(x-x^2=1/4-(x-1/2)^2\\) has maximum \\(1/4\\).",
      "\\(1/4\\)",
      "\\(1\\)",
      "\\(1/2\\)"
    ]
  },
  "ca-function-space.legacy-2": {
    "source": [
      "콤팩트 거리공간에서 아르첼라–아스콜리 정리로 실수 연속함수열의 균등수렴 부분열을 얻는 충분조건은?",
      "정의역 전체에 공통인 유계성과 연속성 제어가 필요하다.",
      "균등유계이고 동등연속이다",
      "함수 하나하나가 유계이다",
      "모든 함수가 미분 가능하다"
    ],
    "en": [
      "On a compact metric space, which condition lets the Arzelà–Ascoli theorem yield a uniformly convergent subsequence of real-valued continuous functions?",
      "The theorem uses bounds and continuity control common to the sequence on the whole domain.",
      "The sequence is uniformly bounded and equicontinuous.",
      "Each function is bounded individually.",
      "Each function is differentiable."
    ]
  },
  "ca-function-space.legacy-3": {
    "source": [
      "[0,1]에서 임의의 실수 연속함수를 상한노름으로 원하는 만큼 가깝게 근사할 수 있는 것은?",
      "바이어슈트라스 다항 근사 정리를 적용한다.",
      "다항함수",
      "상수함수만",
      "정수값 연속함수만"
    ],
    "en": [
      "Which class of functions can approximate any real continuous function on \\([0,1]\\) arbitrarily closely in the supremum norm?",
      "Apply the Weierstrass approximation theorem.",
      "Polynomials",
      "Only constant functions",
      "Only integer-valued continuous functions"
    ]
  },
  "ca-function-space.legacy-4": {
    "source": [
      "C([0,1])에서 상한노름 코시 수열의 극한은 어디에 속하는가?",
      "점별로 극한을 만들면 코시 조건이 균등수렴을 주고 극한도 연속이다.",
      "C([0,1])",
      "반드시 유한차 다항식 공간",
      "반드시 미분 가능한 함수 공간"
    ],
    "en": [
      "Where does the limit of a supremum-norm Cauchy sequence in \\(C([0,1])\\) belong?",
      "Take the pointwise limit first. The Cauchy condition gives uniform convergence, so the limit is continuous.",
      "\\(C([0,1])\\)",
      "Necessarily a finite-dimensional polynomial space",
      "Necessarily the space of differentiable functions"
    ]
  },
  "ca-function-space.legacy-5": {
    "source": [
      "비어 있지 않은 완비 거리공간에서 가산 개의 조밀한 열린집합의 교집합은?",
      "베르 범주 정리의 조밀한 열린집합 형태다.",
      "조밀하다",
      "반드시 열린집합이다",
      "항상 공집합이다"
    ],
    "en": [
      "In a nonempty complete metric space, what can be said about a countable intersection of dense open sets?",
      "This is the dense-open-set form of the Baire category theorem.",
      "It is dense.",
      "It is necessarily open.",
      "It is always empty."
    ]
  },
  "ca-real.legacy-1": {
    "source": [
      "실수 a,b에 대해 a²+b²≥2ab임을 바로 보여 주는 항등식은?",
      "실수의 제곱은 항상 음이 아니다.",
      "a²+b²−2ab=(a−b)²",
      "a²+b²−2ab=(a+b)²",
      "a²+b²=(a−b)²"
    ],
    "en": [
      "Which identity immediately proves \\(a^2+b^2\\ge2ab\\) for real \\(a,b\\)?",
      "The square of a real number is nonnegative.",
      "\\(a^2+b^2-2ab=(a-b)^2\\)",
      "\\(a^2+b^2-2ab=(a+b)^2\\)",
      "\\(a^2+b^2=(a-b)^2\\)"
    ]
  },
  "ca-real.legacy-2": {
    "source": [
      "x²<4를 만족하는 실수 x의 범위는?",
      "제곱의 부등식은 ∣x∣<2와 같다.",
      "−2<x<2",
      "x<2",
      "x>−2"
    ],
    "en": [
      "Which real numbers \\(x\\) satisfy \\(x^2<4\\)?",
      "The squared inequality is equivalent to \\(\\lvert x\\rvert<2\\).",
      "\\(-2<x<2\\)",
      "\\(x<2\\)",
      "\\(x>-2\\)"
    ]
  },
  "ca-numbers.legacy-1": {
    "source": [
      "x²<4를 만족하는 실수 x의 범위는?",
      "제곱의 부등식은 ∣x∣<2와 같다.",
      "−2<x<2",
      "x<2",
      "x>−2"
    ],
    "en": [
      "Which real numbers \\(x\\) satisfy \\(x^2<4\\)?",
      "The squared inequality is equivalent to \\(\\lvert x\\rvert<2\\).",
      "\\(-2<x<2\\)",
      "\\(x<2\\)",
      "\\(x>-2\\)"
    ]
  },
  "ca-real.legacy-3": {
    "source": [
      "a<b이고 c<0일 때 항상 성립하는 것은?",
      "음수를 곱하면 순서가 뒤집힌다.",
      "ac>bc",
      "ac<bc",
      "ac=bc"
    ],
    "en": [
      "If \\(a<b\\) and \\(c<0\\), what is always true?",
      "Multiplying by a negative number reverses the inequality.",
      "\\(ac>bc\\)",
      "\\(ac<bc\\)",
      "\\(ac=bc\\)"
    ]
  },
  "ca-sets-real.legacy-3": {
    "source": [
      "a<b이고 c<0일 때 항상 성립하는 것은?",
      "음수를 곱하면 순서가 뒤집힌다.",
      "ac>bc",
      "ac<bc",
      "ac=bc"
    ],
    "en": [
      "If \\(a<b\\) and \\(c<0\\), what is always true?",
      "Multiplying by a negative number reverses the inequality.",
      "\\(ac>bc\\)",
      "\\(ac<bc\\)",
      "\\(ac=bc\\)"
    ]
  },
  "ca-real.legacy-4": {
    "source": [
      "모든 실수 a,b에 대한 삼각부등식은?",
      "합의 거리는 각 항이 기여하는 거리의 합을 넘지 못한다.",
      "∣a+b∣≤∣a∣+∣b∣",
      "∣a+b∣≥∣a∣+∣b∣",
      "∣a+b∣=∣a∣+∣b∣"
    ],
    "en": [
      "What is the triangle inequality for real numbers \\(a,b\\)?",
      "The absolute value of the sum cannot exceed the sum of the absolute values.",
      "\\(\\lvert a+b\\rvert\\le\\lvert a\\rvert+\\lvert b\\rvert\\)",
      "\\(\\lvert a+b\\rvert\\ge\\lvert a\\rvert+\\lvert b\\rvert\\)",
      "\\(\\lvert a+b\\rvert=\\lvert a\\rvert+\\lvert b\\rvert\\)"
    ]
  },
  "ca-numbers.legacy-5": {
    "source": [
      "모든 실수 a,b에 대한 삼각부등식은?",
      "합의 거리는 각 항이 기여하는 거리의 합을 넘지 못한다.",
      "∣a+b∣≤∣a∣+∣b∣",
      "∣a+b∣≥∣a∣+∣b∣",
      "∣a+b∣=∣a∣+∣b∣"
    ],
    "en": [
      "What is the triangle inequality for real numbers \\(a,b\\)?",
      "The absolute value of the sum cannot exceed the sum of the absolute values.",
      "\\(\\lvert a+b\\rvert\\le\\lvert a\\rvert+\\lvert b\\rvert\\)",
      "\\(\\lvert a+b\\rvert\\ge\\lvert a\\rvert+\\lvert b\\rvert\\)",
      "\\(\\lvert a+b\\rvert=\\lvert a\\rvert+\\lvert b\\rvert\\)"
    ]
  },
  "ca-real.legacy-5": {
    "source": [
      "자연수 n≥1에 대해 n개 항의 합 공식을 귀납으로 증명할 때 필요한 것은?",
      "시작점과 계승 단계가 모든 자연수로 명제를 확장한다.",
      "n=1인 경우와 n에서 n+1로의 함의",
      "n이 큰 하나의 예",
      "n=2와 n=3의 예"
    ],
    "en": [
      "What is needed to prove a formula for a sum of \\(n\\) terms by induction for every integer \\(n\\ge1\\)?",
      "The base case and the induction step extend the claim to every positive integer.",
      "The case \\(n=1\\) and the implication from \\(n\\) to \\(n+1\\)",
      "One example with large \\(n\\)",
      "The cases \\(n=2\\) and \\(n=3\\)"
    ]
  },
  "ca-sets-real.legacy-5": {
    "source": [
      "자연수 n≥1에 대해 n개 항의 합 공식을 귀납으로 증명할 때 필요한 것은?",
      "시작점과 계승 단계가 모든 자연수로 명제를 확장한다.",
      "n=1인 경우와 n에서 n+1로의 함의",
      "n이 큰 하나의 예",
      "n=2와 n=3의 예"
    ],
    "en": [
      "What is needed to prove a formula for a sum of \\(n\\) terms by induction for every integer \\(n\\ge1\\)?",
      "The base case and the induction step extend the claim to every positive integer.",
      "The case \\(n=1\\) and the implication from \\(n\\) to \\(n+1\\)",
      "One example with large \\(n\\)",
      "The cases \\(n=2\\) and \\(n=3\\)"
    ]
  },
  "ca-sup.legacy-1": {
    "source": [
      "S={1−1/n : n≥1}의 상한은?",
      "모든 항이 1 미만이며 1보다 작은 수는 결국 항들보다 작다.",
      "1",
      "0",
      "2"
    ],
    "en": [
      "What is the supremum of \\(S=\\{1-1/n:n\\ge1\\}\\)?",
      "Every term is below \\(1\\), and any number less than \\(1\\) is smaller than the terms eventually.",
      "\\(1\\)",
      "\\(0\\)",
      "\\(2\\)"
    ]
  },
  "ca-sup.legacy-2": {
    "source": [
      "S=(0,1)에서 최대원소와 상한은?",
      "1은 집합 밖의 최소 상계다.",
      "최대원소는 없고 상한은 1",
      "최대원소와 상한 모두 1",
      "상한도 없다"
    ],
    "en": [
      "What are the maximum and supremum of \\(S=(0,1)\\)?",
      "The least upper bound, \\(1\\), lies outside the set.",
      "There is no maximum; the supremum is \\(1\\).",
      "Both the maximum and supremum are \\(1\\).",
      "There is no supremum either."
    ]
  },
  "ca-sup.legacy-3": {
    "source": [
      "비어 있지 않고 위로 유계인 실수 집합에 실수 상한이 존재한다는 성질은?",
      "이는 실수의 최소상계 성질이다.",
      "완비성",
      "분배법칙",
      "곱셈 교환법칙"
    ],
    "en": [
      "What property guarantees a real supremum for every nonempty subset of the reals bounded above?",
      "This is the least-upper-bound property of the real numbers.",
      "Completeness",
      "Distributivity",
      "Commutativity of multiplication"
    ]
  },
  "ca-numbers.legacy-2": {
    "source": [
      "비어 있지 않고 위로 유계인 실수 집합에 실수 상한이 존재한다는 성질은?",
      "이는 실수의 최소상계 성질이다.",
      "완비성",
      "분배법칙",
      "곱셈 교환법칙"
    ],
    "en": [
      "What property guarantees a real supremum for every nonempty subset of the reals bounded above?",
      "This is the least-upper-bound property of the real numbers.",
      "Completeness",
      "Distributivity",
      "Commutativity of multiplication"
    ]
  },
  "ca-sets-real.legacy-4": {
    "source": [
      "비어 있지 않고 위로 유계인 실수 집합에 실수 상한이 존재한다는 성질은?",
      "이는 실수의 최소상계 성질이다.",
      "완비성",
      "분배법칙",
      "곱셈 교환법칙"
    ],
    "en": [
      "What property guarantees a real supremum for every nonempty subset of the reals bounded above?",
      "This is the least-upper-bound property of the real numbers.",
      "Completeness",
      "Distributivity",
      "Commutativity of multiplication"
    ]
  },
  "ca-general-intro.legacy-2": {
    "source": [
      "비어 있지 않고 위로 유계인 실수 집합에 실수 상한이 존재한다는 성질은?",
      "이는 실수의 최소상계 성질이다.",
      "완비성",
      "분배법칙",
      "곱셈 교환법칙"
    ],
    "en": [
      "What property guarantees a real supremum for every nonempty subset of the reals bounded above?",
      "This is the least-upper-bound property of the real numbers.",
      "Completeness",
      "Distributivity",
      "Commutativity of multiplication"
    ]
  },
  "ca-sup.legacy-4": {
    "source": [
      "유계 비공집합 S와 실수 c에 대해 sup{x+c : x∈S}는?",
      "모든 상계가 c만큼 평행 이동한다.",
      "sup S+c",
      "c·sup S",
      "sup S−c"
    ],
    "en": [
      "For a nonempty bounded set \\(S\\) and real \\(c\\), what is \\(\\sup\\{x+c:x\\in S\\}\\)?",
      "All upper bounds translate by \\(c\\).",
      "\\(\\sup S+c\\)",
      "\\(c\\cdot\\sup S\\)",
      "\\(\\sup S-c\\)"
    ]
  },
  "ca-sup.legacy-5": {
    "source": [
      "s=sup S이고 ε>0일 때 반드시 존재하는 것은?",
      "s−ε는 상계가 될 수 없지만 s는 상계다.",
      "s−ε<x≤s인 x∈S",
      "x>s인 x∈S",
      "x=s인 x∈S"
    ],
    "en": [
      "If \\(s=\\sup S\\) and \\(\\varepsilon>0\\), what must exist?",
      "\\(s\\) is an upper bound, but \\(s-\\varepsilon\\) cannot be one.",
      "An \\(x\\in S\\) with \\(s-\\varepsilon<x\\le s\\)",
      "An \\(x\\in S\\) with \\(x>s\\)",
      "An \\(x\\in S\\) with \\(x=s\\)"
    ]
  },
  "ca-complete.legacy-1": {
    "source": [
      "데데킨트 절단에서 실수 r을 나타내는 유리수 하집합은?",
      "r보다 작은 모든 유리수가 속하며 최대원소가 없다.",
      "{q∈ℚ : q<r}",
      "{q∈ℚ : q=r}",
      "{q∈ℚ : q>r}"
    ],
    "en": [
      "Which lower set of rationals is the Dedekind cut representing the real number \\(r\\)?",
      "It contains all rationals strictly below \\(r\\), and it has no largest element.",
      "\\(\\{q\\in\\mathbb Q:q<r\\}\\)",
      "\\(\\{q\\in\\mathbb Q:q=r\\}\\)",
      "\\(\\{q\\in\\mathbb Q:q>r\\}\\)"
    ]
  },
  "ca-complete.legacy-2": {
    "source": [
      "코시 수열로 실수를 구성할 때 같은 실수를 나타내는 두 유리수 코시 수열의 조건은?",
      "유한한 초기 차이나 사라지는 근사 오차를 같은 수로 본다.",
      "차가 0으로 수렴한다",
      "모든 항이 같다",
      "첫 항이 같다"
    ],
    "en": [
      "When constructing the reals from Cauchy sequences, when do two rational Cauchy sequences represent the same real number?",
      "Changing finitely many initial terms or adding a vanishing error does not change the represented number.",
      "Their difference converges to zero.",
      "They agree at every term.",
      "They have the same first term."
    ]
  },
  "ca-complete.legacy-3": {
    "source": [
      "유리수 공간의 완비화에서 상수수열 (q,q,…)은 무엇을 나타내는가?",
      "유리수를 완비화 속에 넣는 표준 매장이다.",
      "유리수 q의 실수상",
      "항상 실수 0",
      "무리수 하나"
    ],
    "en": [
      "What does the constant sequence \\((q,q,\\dots)\\) represent in the completion of the rationals?",
      "Constant sequences give the standard embedding of the rationals into the completion.",
      "The image of \\(q\\) in the reals",
      "Always the real number \\(0\\)",
      "An irrational number"
    ]
  },
  "ca-numbers.legacy-4": {
    "source": [
      "유리수 공간의 완비화에서 상수수열 (q,q,…)은 무엇을 나타내는가?",
      "유리수를 완비화 속에 넣는 표준 매장이다.",
      "유리수 q의 실수상",
      "항상 실수 0",
      "무리수 하나"
    ],
    "en": [
      "What does the constant sequence \\((q,q,\\dots)\\) represent in the completion of the rationals?",
      "Constant sequences give the standard embedding of the rationals into the completion.",
      "The image of \\(q\\) in the reals",
      "Always the real number \\(0\\)",
      "An irrational number"
    ]
  },
  "ca-complete.legacy-4": {
    "source": [
      "완비 순서체들 사이의 순서체 동형사상은 유리수 q를 어떻게 보내는가?",
      "1과 사칙연산을 보존하므로 정수와 그 몫이 고정된다.",
      "해당 체의 같은 유리수 q로",
      "항상 −q로",
      "임의의 양수로"
    ],
    "en": [
      "Where does an ordered-field isomorphism between complete ordered fields send a rational number \\(q\\)?",
      "Preserving \\(1\\) and the field operations fixes the integers and their ratios.",
      "To the corresponding rational \\(q\\) in the target field",
      "Always to \\(-q\\)",
      "To an arbitrary positive number"
    ]
  },
  "ca-complete.legacy-5": {
    "source": [
      "두 실수의 아래쪽 유리수 집합이 일치하면 두 실수는?",
      "서로 다른 두 실수 사이에는 유리수가 있어 절단이 달라진다.",
      "같다",
      "서로 반대다",
      "각각 유리수다"
    ],
    "en": [
      "If two real numbers have exactly the same rationals strictly below them, how are they related?",
      "A rational between any two different real numbers would distinguish their cuts.",
      "They are equal.",
      "They are negatives of each other.",
      "They are both rational."
    ]
  },
  "ca-field.legacy-1": {
    "source": [
      "체에서 곱셈의 역원이 보장되는 원소는?",
      "0에는 곱해서 1이 되는 원소가 없다.",
      "0 이외의 모든 원소",
      "0을 포함한 모든 원소",
      "1만"
    ],
    "en": [
      "Which elements of a field are guaranteed to have a multiplicative inverse?",
      "No element can multiply \\(0\\) to give \\(1\\).",
      "Every nonzero element",
      "Every element, including \\(0\\)",
      "Only \\(1\\)"
    ]
  },
  "ca-field.legacy-2": {
    "source": [
      "체에서 ab=0이고 a≠0이면?",
      "양변에 a의 곱셈 역원을 곱한다.",
      "b=0",
      "b=1",
      "a=1"
    ],
    "en": [
      "In a field, if \\(ab=0\\) and \\(a\\ne0\\), what follows?",
      "Multiply both sides by the multiplicative inverse of \\(a\\).",
      "\\(b=0\\)",
      "\\(b=1\\)",
      "\\(a=1\\)"
    ]
  },
  "ca-field.legacy-3": {
    "source": [
      "표준 덧셈과 곱셈을 쓰는 다음 집합 중 체인 것은?",
      "유리수는 0이 아닌 원소의 역수와 사칙연산에 대해 닫혀 있다.",
      "유리수 ℚ",
      "정수 ℤ",
      "자연수 ℕ"
    ],
    "en": [
      "Which of these sets is a field under ordinary addition and multiplication?",
      "The rational numbers are closed under taking reciprocals of nonzero elements and under the field operations.",
      "The rational numbers \\(\\mathbb Q\\)",
      "The integers \\(\\mathbb Z\\)",
      "The natural numbers \\(\\mathbb N\\)"
    ]
  },
  "ca-field.legacy-4": {
    "source": [
      "소수 5를 법으로 하는 체에서 2의 곱셈 역원은?",
      "2·3≡1 mod 5이다.",
      "3",
      "2",
      "4"
    ],
    "en": [
      "What is the multiplicative inverse of \\(2\\) in the field modulo \\(5\\)?",
      "\\(2\\cdot3\\equiv1\\pmod5\\).",
      "\\(3\\)",
      "\\(2\\)",
      "\\(4\\)"
    ]
  },
  "ca-field.legacy-5": {
    "source": [
      "체 F에서 x+a=b의 해가 유일한 이유는?",
      "덧셈 역원과 결합법칙으로 항을 소거할 수 있다.",
      "양변에 −a를 더하면 x=b−a로 결정된다",
      "항상 a를 나눌 수 있다",
      "항상 b가 0이기 때문이다"
    ],
    "en": [
      "Why does \\(x+a=b\\) have a unique solution in a field \\(F\\)?",
      "The additive inverse and associativity allow cancellation.",
      "Adding \\(-a\\) to both sides forces \\(x=b-a\\).",
      "You can always divide by \\(a\\).",
      "The element \\(b\\) is always zero."
    ]
  },
  "ca-trig-fourier.legacy-1": {
    "source": [
      "주기 2π인 푸리에 급수에서 짝함수의 모든 사인 계수가 사라지는 이유는?",
      "대칭 구간에서 홀함수의 적분이 0이다.",
      "짝함수와 사인의 곱이 홀함수다",
      "사인이 항상 0이다",
      "짝함수의 평균이 항상 0이다"
    ],
    "en": [
      "Why do all sine coefficients of an even function vanish in its \\(2\\pi\\)-periodic Fourier series?",
      "An odd function integrates to zero over a symmetric interval.",
      "The product of the even function and a sine term is odd.",
      "The sine function is identically zero.",
      "An even function always has mean zero."
    ]
  },
  "ca-trig-fourier.legacy-2": {
    "source": [
      "0이 아닌 정수 n에 대해 ∫₋π^π cos(nx) dx는?",
      "원시함수 sin(nx)/n의 양 끝값이 0이다.",
      "0",
      "π",
      "2π"
    ],
    "en": [
      "For a nonzero integer \\(n\\), what is \\(\\int_{-\\pi}^{\\pi}\\cos(nx)\\,dx\\)?",
      "The antiderivative \\(\\sin(nx)/n\\) vanishes at both endpoints.",
      "\\(0\\)",
      "\\(\\pi\\)",
      "\\(2\\pi\\)"
    ]
  },
  "ca-trig-fourier.legacy-3": {
    "source": [
      "함수 sin(3x)의 최소 양의 주기는?",
      "각도가 2π 변하려면 x가 2π/3만큼 변해야 한다.",
      "2π/3",
      "3π",
      "6π"
    ],
    "en": [
      "What is the least positive period of \\(\\sin(3x)\\)?",
      "Increasing the angle by \\(2\\pi\\) requires increasing \\(x\\) by \\(2\\pi/3\\).",
      "\\(2\\pi/3\\)",
      "\\(3\\pi\\)",
      "\\(6\\pi\\)"
    ]
  },
  "ca-trig-fourier.legacy-4": {
    "source": [
      "조각별 매끄러운 주기함수의 점프에서 푸리에 급수가 수렴하는 값은?",
      "디리클레 수렴 정리를 적용한다.",
      "좌우 극한의 산술평균",
      "항상 오른쪽 극한",
      "항상 0"
    ],
    "en": [
      "At a jump of a piecewise smooth periodic function, to what value does the Fourier series converge?",
      "Apply Dirichlet's convergence theorem.",
      "The arithmetic mean of the one-sided limits",
      "Always the right-hand limit",
      "Always zero"
    ]
  },
  "ca-trig-fourier.legacy-5": {
    "source": [
      "n,m이 서로 다른 양의 정수일 때 ∫₋π^π sin(nx)sin(mx) dx는?",
      "곱을 두 코사인의 차로 바꾸면 비상수 정수 주파수 성분의 적분이 0이다.",
      "0",
      "π",
      "2π"
    ],
    "en": [
      "For distinct positive integers \\(n,m\\), what is \\(\\int_{-\\pi}^\\pi\\sin(nx)\\sin(mx)\\,dx\\)?",
      "The product-to-sum identity gives a difference of cosine terms with nonzero integer frequencies, each with integral zero.",
      "\\(0\\)",
      "\\(\\pi\\)",
      "\\(2\\pi\\)"
    ]
  },
  "ca-complex.legacy-1": {
    "source": [
      "(1+i)²의 값은?",
      "i²=−1이므로 실수항이 상쇄된다.",
      "2i",
      "2",
      "1+2i"
    ],
    "en": [
      "What is \\((1+i)^2\\)?",
      "The real terms cancel because \\(i^2=-1\\).",
      "\\(2i\\)",
      "\\(2\\)",
      "\\(1+2i\\)"
    ]
  },
  "ca-complex.legacy-2": {
    "source": [
      "3−4i의 절댓값은?",
      "복소평면에서 원점까지의 거리는 √(3²+4²)이다.",
      "5",
      "7",
      "−1"
    ],
    "en": [
      "What is the modulus of \\(3-4i\\)?",
      "The distance from the origin in the complex plane is \\(\\sqrt{3^2+4^2}\\).",
      "\\(5\\)",
      "\\(7\\)",
      "\\(-1\\)"
    ]
  },
  "ca-polar-complex.legacy-3": {
    "source": [
      "3−4i의 절댓값은?",
      "복소평면에서 원점까지의 거리는 √(3²+4²)이다.",
      "5",
      "7",
      "−1"
    ],
    "en": [
      "What is the modulus of \\(3-4i\\)?",
      "The distance from the origin in the complex plane is \\(\\sqrt{3^2+4^2}\\).",
      "\\(5\\)",
      "\\(7\\)",
      "\\(-1\\)"
    ]
  },
  "ca-complex.legacy-3": {
    "source": [
      "1/(1+i)의 값은?",
      "분자와 분모에 켤레 1−i를 곱한다.",
      "(1−i)/2",
      "1−i",
      "(1+i)/2"
    ],
    "en": [
      "What is \\(1/(1+i)\\)?",
      "Multiply the numerator and denominator by the conjugate \\(1-i\\).",
      "\\((1-i)/2\\)",
      "\\(1-i\\)",
      "\\((1+i)/2\\)"
    ]
  },
  "ca-complex.legacy-4": {
    "source": [
      "e^(iπ/2)의 값은?",
      "오일러 공식에서 cos(π/2)=0, sin(π/2)=1이다.",
      "i",
      "−1",
      "−i"
    ],
    "en": [
      "What is \\(e^{i\\pi/2}\\)?",
      "Euler's formula gives \\(\\cos(\\pi/2)=0\\) and \\(\\sin(\\pi/2)=1\\).",
      "\\(i\\)",
      "\\(-1\\)",
      "\\(-i\\)"
    ]
  },
  "ca-polar-complex.legacy-4": {
    "source": [
      "e^(iπ/2)의 값은?",
      "오일러 공식에서 cos(π/2)=0, sin(π/2)=1이다.",
      "i",
      "−1",
      "−i"
    ],
    "en": [
      "What is \\(e^{i\\pi/2}\\)?",
      "Euler's formula gives \\(\\cos(\\pi/2)=0\\) and \\(\\sin(\\pi/2)=1\\).",
      "\\(i\\)",
      "\\(-1\\)",
      "\\(-i\\)"
    ]
  },
  "ca-complex.legacy-5": {
    "source": [
      "절댓값이 1인 복소수 z에 대해 켤레복소수는?",
      "z와 켤레의 곱은 절댓값의 제곱 1이다.",
      "1/z",
      "−z",
      "z²"
    ],
    "en": [
      "If a complex number \\(z\\) has modulus \\(1\\), what is its conjugate?",
      "The product of \\(z\\) and its conjugate is the squared modulus, which equals \\(1\\).",
      "\\(1/z\\)",
      "\\(-z\\)",
      "\\(z^2\\)"
    ]
  },
  "ca-polar-complex.legacy-5": {
    "source": [
      "절댓값이 1인 복소수 z에 대해 켤레복소수는?",
      "z와 켤레의 곱은 절댓값의 제곱 1이다.",
      "1/z",
      "−z",
      "z²"
    ],
    "en": [
      "If a complex number \\(z\\) has modulus \\(1\\), what is its conjugate?",
      "The product of \\(z\\) and its conjugate is the squared modulus, which equals \\(1\\).",
      "\\(1/z\\)",
      "\\(-z\\)",
      "\\(z^2\\)"
    ]
  },
  "ca-complex-functions.legacy-1": {
    "source": [
      "복소함수 f(z)=z²의 z=i에서의 복소도함수는?",
      "차분몫은 2z+h이므로 극한은 2z이다.",
      "2i",
      "−1",
      "2"
    ],
    "en": [
      "What is the complex derivative of \\(f(z)=z^2\\) at \\(z=i\\)?",
      "The difference quotient is \\(2z+h\\), with limit \\(2z\\).",
      "\\(2i\\)",
      "\\(-1\\)",
      "\\(2\\)"
    ]
  },
  "ca-complex-functions.legacy-2": {
    "source": [
      "f(z)=켤레(z)가 복소미분 가능하지 않은 이유는?",
      "켤레(h)/h가 실수 h에서는 1, 순허수 h에서는 −1이다.",
      "실축과 허축 방향 차분몫이 다르다",
      "복소평면에서 연속이 아니다",
      "값이 항상 실수다"
    ],
    "en": [
      "Why is \\(f(z)=\\bar z\\) not complex differentiable?",
      "The quotient \\(\\bar h/h\\) is \\(1\\) for nonzero real \\(h\\) and \\(-1\\) for nonzero purely imaginary \\(h\\).",
      "The difference quotients in the real and imaginary directions disagree.",
      "The function is discontinuous on the complex plane.",
      "Its values are always real."
    ]
  },
  "ca-complex-functions.legacy-3": {
    "source": [
      "해석함수 u+iv의 코시–리만 방정식은?",
      "두 좌표축을 따라 얻은 복소 차분몫이 일치한다.",
      "uₓ=vᵧ, uᵧ=−vₓ",
      "uₓ=−vᵧ, uᵧ=vₓ",
      "uₓ=uᵧ, vₓ=vᵧ"
    ],
    "en": [
      "What are the Cauchy–Riemann equations for an analytic function \\(u+iv\\)?",
      "The complex difference quotients obtained along the two coordinate directions have the same limit.",
      "\\(u_x=v_y,\\ u_y=-v_x\\)",
      "\\(u_x=-v_y,\\ u_y=v_x\\)",
      "\\(u_x=u_y,\\ v_x=v_y\\)"
    ]
  },
  "ca-complex-functions.legacy-4": {
    "source": [
      "복소지수 eᶻ의 허수 방향 주기 하나는?",
      "e^(z+2πi)=eᶻ·1이다.",
      "2πi",
      "2π",
      "πi"
    ],
    "en": [
      "Which is an imaginary period of \\(e^z\\)?",
      "We have \\(e^{z+2\\pi i}=e^z\\cdot1\\).",
      "\\(2\\pi i\\)",
      "\\(2\\pi\\)",
      "\\(\\pi i\\)"
    ]
  },
  "ca-complex-functions.legacy-5": {
    "source": [
      "실수 x,y에 대해 e^(x+iy)의 절댓값은?",
      "인수 e^(iy)는 단위원 위에 있다.",
      "eˣ",
      "eʸ",
      "1"
    ],
    "en": [
      "For real \\(x,y\\), what is the modulus of \\(e^{x+iy}\\)?",
      "The factor \\(e^{iy}\\) lies on the unit circle.",
      "\\(e^x\\)",
      "\\(e^y\\)",
      "\\(1\\)"
    ]
  },
  "ca-complex-power.legacy-1": {
    "source": [
      "복소 멱급수 Σₙ₌₀^∞ (z/2)ⁿ이 절대수렴하는 영역은?",
      "등비급수의 공비 z/2의 절댓값이 1보다 작아야 한다.",
      "원점에서 거리 2 미만인 열린 원판",
      "실수축의 구간 (−2,2)만",
      "허수축 전체"
    ],
    "en": [
      "Where does the complex power series \\(\\sum_{n=0}^\\infty(z/2)^n\\) converge absolutely?",
      "The common ratio \\(z/2\\) of this geometric series must have modulus less than \\(1\\).",
      "The open disk of radius \\(2\\) centered at the origin",
      "Only the interval \\((-2,2)\\) on the real axis",
      "The entire imaginary axis"
    ]
  },
  "ca-complex-power.legacy-2": {
    "source": [
      "복소 급수 Σₙ₌₀^∞ zⁿ/n!은 어디에서 절대수렴하는가?",
      "인접항 크기의 비가 고정된 z에 대해 0으로 간다.",
      "복소평면 전체",
      "단위원 내부만",
      "실수축만"
    ],
    "en": [
      "Where does \\(\\sum_{n=0}^\\infty z^n/n!\\) converge absolutely?",
      "For each fixed \\(z\\), the ratio of consecutive term magnitudes tends to zero.",
      "The entire complex plane",
      "Only inside the unit circle",
      "Only on the real axis"
    ]
  },
  "ca-complex-power.legacy-3": {
    "source": [
      "중심 i, 반경 2인 멱급수가 반드시 절대수렴하는 점은?",
      "0은 중심에서 거리 1이고 두 다른 점은 경계 위다.",
      "z=0",
      "z=3i",
      "z=−i"
    ],
    "en": [
      "At which point must a power series centered at \\(i\\) with radius of convergence \\(2\\) converge absolutely?",
      "The origin is \\(1\\) unit from the center; the other two points lie on the boundary.",
      "\\(z=0\\)",
      "\\(z=3i\\)",
      "\\(z=-i\\)"
    ]
  },
  "ca-complex-power.legacy-4": {
    "source": [
      "Σaₙzⁿ을 항별 미분하면 수렴반경은?",
      "계수에 곱해지는 n은 수렴반경을 정하는 지수적 성장률을 바꾸지 않는다.",
      "원래와 같다",
      "항상 절반이 된다",
      "항상 두 배가 된다"
    ],
    "en": [
      "What happens to the radius of convergence when \\(\\sum a_nz^n\\) is differentiated term by term?",
      "The factor \\(n\\) introduced into the coefficients does not alter the exponential growth rate that determines the radius.",
      "It stays the same.",
      "It is always halved.",
      "It always doubles."
    ]
  },
  "ca-complex-power.legacy-5": {
    "source": [
      "복소지수의 0 중심 멱급수에서 z³의 계수는?",
      "eᶻ=Σ zⁿ/n!이고 3!=6이다.",
      "1/6",
      "i/6",
      "−1/6"
    ],
    "en": [
      "What is the coefficient of \\(z^3\\) in the Maclaurin series of the complex exponential?",
      "The series is \\(e^z=\\sum_{n=0}^\\infty z^n/n!\\), and \\(3!=6\\).",
      "\\(1/6\\)",
      "\\(i/6\\)",
      "\\(-1/6\\)"
    ]
  },
  "ca-pi.legacy-1": {
    "source": [
      "π의 무리성을 귀류법으로 증명할 때 출발하는 가정은?",
      "π가 양수이므로 유리성의 가정을 양의 분수 표현으로 쓸 수 있다.",
      "π=a/b인 양의 정수 a,b가 존재한다",
      "π²가 무리수이다",
      "모든 실수가 유리수이다"
    ],
    "en": [
      "Which assumption begins a proof by contradiction that \\(\\pi\\) is irrational?",
      "Because \\(\\pi\\) is positive, the assumption that it is rational gives a fraction of positive integers.",
      "There exist positive integers \\(a,b\\) such that \\(\\pi=a/b\\).",
      "\\(\\pi^2\\) is irrational.",
      "All real numbers are rational."
    ]
  },
  "ca-pi.legacy-2": {
    "source": [
      "0<I<1인 I가 정수라는 결론이 왜 모순인가?",
      "작지만 양수인 정수를 만들어 내는 것이 적분 증명의 핵심 모순이다.",
      "연속된 정수 0과 1 사이에는 정수가 없다",
      "I는 자연로그여야 한다",
      "1보다 작은 실수가 없기 때문이다"
    ],
    "en": [
      "Why is it a contradiction for a number \\(I\\) with \\(0<I<1\\) to be an integer?",
      "Obtaining a positive integer strictly below \\(1\\) is the key contradiction in the integral proof.",
      "There is no integer strictly between the consecutive integers \\(0\\) and \\(1\\).",
      "\\(I\\) would have to be a natural logarithm.",
      "There are no real numbers less than \\(1\\)."
    ]
  },
  "ca-pi.legacy-3": {
    "source": [
      "0<x<π에서 xⁿ(π−x)ⁿ sin x는 n≥1일 때 어떤 부호인가?",
      "모든 인수가 구간 내부에서 양수이므로 적분도 양수다.",
      "양수",
      "음수",
      "항상 0"
    ],
    "en": [
      "For \\(n\\ge1\\), what is the sign of \\(x^n(\\pi-x)^n\\sin x\\) on \\(0<x<\\pi\\)?",
      "All factors are positive in the interior of the interval, so the integral is positive as well.",
      "Positive",
      "Negative",
      "Identically zero"
    ]
  },
  "ca-pi.legacy-4": {
    "source": [
      "고정된 C>0에 대해 Cⁿ/n!의 n→∞ 극한은?",
      "인접항의 비 C/(n+1)는 결국 1/2 미만이 된다.",
      "0",
      "1",
      "∞"
    ],
    "en": [
      "For fixed \\(C>0\\), what is the limit of \\(C^n/n!\\) as \\(n\\to\\infty\\)?",
      "The ratio \\(C/(n+1)\\) of consecutive terms is eventually less than \\(1/2\\).",
      "\\(0\\)",
      "\\(1\\)",
      "\\(\\infty\\)"
    ]
  },
  "ca-pi.legacy-5": {
    "source": [
      "0≤x≤π에서 x(π−x)의 최댓값은?",
      "π²/4−(x−π/2)²로 완전제곱한다. 적분의 크기를 제한하는 데 쓰인다.",
      "π²/4",
      "π²/2",
      "π²"
    ],
    "en": [
      "What is the maximum of \\(x(\\pi-x)\\) on \\(0\\le x\\le\\pi\\)?",
      "Complete the square: \\(x(\\pi-x)=\\pi^2/4-(x-\\pi/2)^2\\). This bounds the size of the integral.",
      "\\(\\pi^2/4\\)",
      "\\(\\pi^2/2\\)",
      "\\(\\pi^2\\)"
    ]
  },
  "ca-transcend.legacy-1": {
    "source": [
      "실수 α가 초월수라는 뜻은?",
      "대수적 수의 정의를 부정한 것이다.",
      "영이 아닌 어떤 정수계수 다항식의 근도 아니다",
      "단지 유리수가 아니다",
      "α가 모든 다항식의 근이다"
    ],
    "en": [
      "What does it mean for a real number \\(\\alpha\\) to be transcendental?",
      "It is the negation of the definition of an algebraic number.",
      "It is not a root of any nonzero polynomial with integer coefficients.",
      "It is merely irrational.",
      "It is a root of every polynomial."
    ]
  },
  "ca-transcend.legacy-2": {
    "source": [
      "e의 초월성을 귀류법으로 보이려 할 때 가정할 식은?",
      "대수적 관계가 있다고 가정하고 모순을 이끌어 낸다.",
      "서로 모두 0은 아닌 정수 a₀,…,aₘ에 대해 Σaₖeᵏ=0",
      "e가 정수다",
      "eᵐ>m이다"
    ],
    "en": [
      "To prove by contradiction that \\(e\\) is transcendental, what relation should you assume?",
      "Assume a nontrivial algebraic relation and derive a contradiction.",
      "\\(\\sum_{k=0}^m a_ke^k=0\\) for integers \\(a_0,\\dots,a_m\\) not all zero.",
      "\\(e\\) is an integer.",
      "\\(e^m>m\\)."
    ]
  },
  "ca-transcend.legacy-3": {
    "source": [
      "e가 무리수임을 이미 알아도 초월성 증명이 더 필요한 이유는?",
      "예를 들어 √2는 무리수지만 x²−2의 근이다.",
      "무리수 중에도 대수적 수가 있기 때문이다",
      "초월수는 유리수이기 때문이다",
      "모든 무리수는 정수이기 때문이다"
    ],
    "en": [
      "Why is a separate proof of transcendence needed even if \\(e\\) is already known to be irrational?",
      "For example, \\(\\sqrt2\\) is irrational but is a root of \\(x^2-2\\).",
      "Some irrational numbers are algebraic.",
      "Transcendental numbers are rational.",
      "All irrational numbers are integers."
    ]
  },
  "ca-transcend.legacy-4": {
    "source": [
      "어떤 고정 상수 C>0와 정수 N에 대해 0<∣N∣≤Cⁿ/n!이 임의로 큰 n에 대해 성립할 수 있는가?",
      "우변은 0으로 가고 0이 아닌 정수의 절댓값은 1 이상이다.",
      "없다",
      "C≥1이면 항상 있다",
      "N이 음수이면 있다"
    ],
    "en": [
      "For fixed \\(C>0\\) and integer \\(N\\), can \\(0<\\lvert N\\rvert\\le C^n/n!\\) hold for arbitrarily large \\(n\\)?",
      "The right-hand side tends to zero, while a nonzero integer has absolute value at least \\(1\\).",
      "No.",
      "Yes, whenever \\(C\\ge1\\).",
      "Yes, if \\(N\\) is negative."
    ]
  },
  "ca-transcend.legacy-5": {
    "source": [
      "유리계수 다항식 관계가 있을 때 정수계수 관계로 바꾸는 표준 조작은?",
      "0이 아닌 상수배는 근을 그대로 보존한다.",
      "모든 계수 분모의 공배수를 곱한다",
      "모든 계수에 1을 더한다",
      "각 계수를 소수 첫째 자리에서 반올림한다"
    ],
    "en": [
      "How do you turn a polynomial relation with rational coefficients into one with integer coefficients?",
      "Multiplying a polynomial by a nonzero constant preserves its roots.",
      "Multiply by a common multiple of all coefficient denominators.",
      "Add \\(1\\) to every coefficient.",
      "Round each coefficient to one decimal place."
    ]
  },
  "ca-orbit.legacy-1": {
    "source": [
      "중심력에서 위치 r와 힘 F가 평행할 때 토크 r×F는?",
      "평행한 두 벡터의 벡터곱은 0이다.",
      "0",
      "힘의 크기",
      "반지름의 제곱"
    ],
    "en": [
      "For a central force, the position \\(\\mathbf r\\) and force \\(\\mathbf F\\) are parallel. What is the torque \\(\\mathbf r\\times\\mathbf F\\)?",
      "The cross product of parallel vectors is zero.",
      "\\(0\\)",
      "The magnitude of the force",
      "The square of the radius"
    ]
  },
  "ca-orbit.legacy-2": {
    "source": [
      "중심력 아래서 질점의 각운동량이 일정한 이유는?",
      "각운동량 변화율은 위치에 대한 힘의 모멘트다.",
      "그 시간 미분인 토크가 0이다",
      "속력이 항상 일정하다",
      "가속도가 항상 0이다"
    ],
    "en": [
      "Why is a particle's angular momentum constant under a central force?",
      "The rate of change of angular momentum is the moment of the force about the origin.",
      "Its time derivative, the torque, is zero.",
      "Its speed is always constant.",
      "Its acceleration is always zero."
    ]
  },
  "ca-orbit.legacy-3": {
    "source": [
      "행성과 태양을 잇는 선분이 같은 시간 동안 같은 넓이를 쓸어 간다는 법칙은?",
      "면적속도는 단위질량당 각운동량 크기의 절반이다.",
      "케플러 제2법칙",
      "뉴턴 제1법칙",
      "케플러 제3법칙"
    ],
    "en": [
      "Which law states that the line segment from the Sun to a planet sweeps out equal areas in equal times?",
      "The areal velocity is half the magnitude of the angular momentum per unit mass.",
      "Kepler's second law",
      "Newton's first law",
      "Kepler's third law"
    ]
  },
  "ca-orbit.legacy-4": {
    "source": [
      "원운동에서 반지름이 R, 속력이 v이면 중심을 향하는 가속도 크기는?",
      "속도의 방향 변화율 v/R에 속력 v를 곱한다.",
      "v²/R",
      "v/R²",
      "Rv²"
    ],
    "en": [
      "For circular motion of radius \\(R\\) at speed \\(v\\), what is the magnitude of the acceleration toward the center?",
      "Multiply the rate \\(v/R\\) at which the direction of velocity changes by the speed \\(v\\).",
      "\\(v^2/R\\)",
      "\\(v/R^2\\)",
      "\\(Rv^2\\)"
    ]
  },
  "ca-physics-geometry.legacy-5": {
    "source": [
      "원운동에서 반지름이 R, 속력이 v이면 중심을 향하는 가속도 크기는?",
      "속도의 방향 변화율 v/R에 속력 v를 곱한다.",
      "v²/R",
      "v/R²",
      "Rv²"
    ],
    "en": [
      "For circular motion of radius \\(R\\) at speed \\(v\\), what is the magnitude of the acceleration toward the center?",
      "Multiply the rate \\(v/R\\) at which the direction of velocity changes by the speed \\(v\\).",
      "\\(v^2/R\\)",
      "\\(v/R^2\\)",
      "\\(Rv^2\\)"
    ]
  },
  "ca-orbit.legacy-5": {
    "source": [
      "중력의 크기가 거리의 역제곱에 비례할 때 거리를 두 배로 하면 힘의 크기는?",
      "거리 제곱이 4배가 되어 힘은 4분의 1이다.",
      "1/4배",
      "1/2배",
      "4배"
    ],
    "en": [
      "If the magnitude of a gravitational force is proportional to the inverse square of the distance, what happens when the distance doubles?",
      "The squared distance quadruples, so the force magnitude is one-quarter of its original value.",
      "It becomes one-quarter as large.",
      "It becomes half as large.",
      "It becomes four times as large."
    ]
  },
  "ca-prob.legacy-1": {
    "source": [
      "공정한 주사위에서 A={짝수}, B={5 이상}일 때 P(A∩B)는?",
      "교집합은 결과 6 하나다.",
      "1/6",
      "1/3",
      "1/2"
    ],
    "en": [
      "A fair die is rolled. Let \\(A\\) be the event of rolling an even number and \\(B\\) the event of rolling at least \\(5\\). What is \\(P(A\\cap B)\\)?",
      "Only the outcome \\(6\\) belongs to both events.",
      "\\(1/6\\)",
      "\\(1/3\\)",
      "\\(1/2\\)"
    ]
  },
  "ca-prob.legacy-2": {
    "source": [
      "P(A)=0.3, P(B)=0.4, P(A∩B)=0.1이면 P(A∪B)는?",
      "두 번 센 교집합의 확률을 한 번 뺀다.",
      "0.6",
      "0.7",
      "0.8"
    ],
    "en": [
      "If \\(P(A)=0.3,\\ P(B)=0.4\\), and \\(P(A\\cap B)=0.1\\), what is \\(P(A\\cup B)\\)?",
      "Subtract the probability of the intersection once, because it was counted twice.",
      "\\(0.6\\)",
      "\\(0.7\\)",
      "\\(0.8\\)"
    ]
  },
  "ca-prob.legacy-3": {
    "source": [
      "P(B)=0.4와 P(A∩B)=0.1이 주어질 때 P(A∣B)는?",
      "조건부 확률은 교집합 확률을 B의 확률로 나눈다.",
      "1/4",
      "0.04",
      "4"
    ],
    "en": [
      "If \\(P(B)=0.4\\) and \\(P(A\\cap B)=0.1\\), what is \\(P(A\\mid B)\\)?",
      "Divide the probability of the intersection by \\(P(B)\\).",
      "\\(1/4\\)",
      "\\(0.04\\)",
      "\\(4\\)"
    ]
  },
  "ca-prob.legacy-4": {
    "source": [
      "독립인 두 사건의 확률이 각각 1/3, 1/2이면 둘 다 발생할 확률은?",
      "독립이면 교집합 확률은 주변 확률의 곱이다.",
      "1/6",
      "5/6",
      "1/3"
    ],
    "en": [
      "Two independent events have probabilities \\(1/3\\) and \\(1/2\\). What is the probability that both occur?",
      "For independent events, the probability of the intersection is the product of the two probabilities.",
      "\\(1/6\\)",
      "\\(5/6\\)",
      "\\(1/3\\)"
    ]
  },
  "ca-prob.legacy-5": {
    "source": [
      "공정한 동전을 독립적으로 두 번 던져 앞면이 한 번 이상 나올 확률은?",
      "여사건인 두 번 모두 뒷면의 확률 1/4을 1에서 뺀다.",
      "3/4",
      "1/2",
      "1/4"
    ],
    "en": [
      "A fair coin is tossed twice independently. What is the probability of at least one head?",
      "The complementary event is two tails; subtract its probability \\(1/4\\) from \\(1\\).",
      "\\(3/4\\)",
      "\\(1/2\\)",
      "\\(1/4\\)"
    ]
  },
  "ca-distribution.legacy-1": {
    "source": [
      "[0,2]의 균등분포에서 P(X≤1/2)는?",
      "전체 구간 길이 2에 대한 부분 길이 1/2의 비다.",
      "1/4",
      "1/2",
      "3/4"
    ],
    "en": [
      "If \\(X\\) is uniform on \\([0,2]\\), what is \\(P(X\\le1/2)\\)?",
      "The probability is the subinterval length \\(1/2\\) divided by the total length \\(2\\).",
      "\\(1/4\\)",
      "\\(1/2\\)",
      "\\(3/4\\)"
    ]
  },
  "ca-distribution.legacy-2": {
    "source": [
      "연속 확률밀도 f가 만족해야 하는 조건은?",
      "확률은 밀도의 적분이고 표본공간 전체의 확률은 1이다.",
      "음이 아니며 전체 적분이 1",
      "항상 1 이하이며 전체 적분이 0",
      "항상 증가함"
    ],
    "en": [
      "What condition must a continuous probability density \\(f\\) satisfy?",
      "Probabilities come from integrating the density, and the total probability is \\(1\\).",
      "It is nonnegative and its integral over the whole domain is \\(1\\).",
      "It is always at most \\(1\\) and its integral over the whole domain is zero.",
      "It is always increasing."
    ]
  },
  "ca-after-calc.legacy-4": {
    "source": [
      "연속 확률밀도 f가 만족해야 하는 조건은?",
      "확률은 밀도의 적분이고 표본공간 전체의 확률은 1이다.",
      "음이 아니며 전체 적분이 1",
      "항상 1 이하이며 전체 적분이 0",
      "항상 증가함"
    ],
    "en": [
      "What condition must a continuous probability density \\(f\\) satisfy?",
      "Probabilities come from integrating the density, and the total probability is \\(1\\).",
      "It is nonnegative and its integral over the whole domain is \\(1\\).",
      "It is always at most \\(1\\) and its integral over the whole domain is zero.",
      "It is always increasing."
    ]
  },
  "ca-distribution.legacy-3": {
    "source": [
      "X가 확률 p로 1, 나머지는 0이면 E[X]는?",
      "두 가능한 값을 각 확률로 가중평균한다.",
      "p",
      "1−p",
      "p²"
    ],
    "en": [
      "If \\(X\\) equals \\(1\\) with probability \\(p\\) and \\(0\\) otherwise, what is \\(\\mathbb E[X]\\)?",
      "Average the two possible values using their probabilities as weights.",
      "\\(p\\)",
      "\\(1-p\\)",
      "\\(p^2\\)"
    ]
  },
  "ca-distribution.legacy-4": {
    "source": [
      "독립인 X,Y의 분산이 각각 2,3일 때 Var(X+Y)는?",
      "독립이므로 공분산 항이 0이다.",
      "5",
      "6",
      "1"
    ],
    "en": [
      "If \\(X,Y\\) are independent with variances \\(2,3\\), respectively, what is \\(\\operatorname{Var}(X+Y)\\)?",
      "Independence makes the covariance term zero.",
      "\\(5\\)",
      "\\(6\\)",
      "\\(1\\)"
    ]
  },
  "ca-distribution.legacy-5": {
    "source": [
      "독립 여부와 상관없이 기댓값이 유한한 X,Y에 대해 E[2X+Y]는?",
      "기댓값은 적분 또는 가중합이므로 선형이다.",
      "2E[X]+E[Y]",
      "2E[X]E[Y]",
      "E[X]+2E[Y]"
    ],
    "en": [
      "For \\(X,Y\\) with finite expectations, whether or not they are independent, what is \\(\\mathbb E[2X+Y]\\)?",
      "Expectation is linear because it is an integral or a weighted sum.",
      "\\(2\\mathbb E[X]+\\mathbb E[Y]\\)",
      "\\(2\\mathbb E[X]\\mathbb E[Y]\\)",
      "\\(\\mathbb E[X]+2\\mathbb E[Y]\\)"
    ]
  },
  "ca-graphs.legacy-1": {
    "source": [
      "y=f(x)에서 y=f(−x)로 바꾸면 어떤 대칭이 되는가?",
      "입력의 부호만 바뀐다.",
      "y축 대칭",
      "x축 대칭",
      "원점 대칭"
    ],
    "en": [
      "Which reflection transforms the graph of \\(y=f(x)\\) into the graph of \\(y=f(-x)\\)?",
      "Only the sign of the input changes.",
      "Reflection across the \\(y\\)-axis",
      "Reflection across the \\(x\\)-axis",
      "Reflection through the origin"
    ]
  },
  "ca-graphs.legacy-2": {
    "source": [
      "y=x² 그래프의 꼭짓점을 (2,−3)으로 옮긴 식은?",
      "x=2에서 최솟값 −3이 나타나야 한다.",
      "y=(x−2)²−3",
      "y=(x+2)²−3",
      "y=(x−2)²+3"
    ],
    "en": [
      "What equation results from moving the vertex of \\(y=x^2\\) to \\((2,-3)\\)?",
      "The minimum value must be \\(-3\\) at \\(x=2\\).",
      "\\(y=(x-2)^2-3\\)",
      "\\(y=(x+2)^2-3\\)",
      "\\(y=(x-2)^2+3\\)"
    ]
  },
  "ca-function-model.legacy-4": {
    "source": [
      "y=x² 그래프의 꼭짓점을 (2,−3)으로 옮긴 식은?",
      "x=2에서 최솟값 −3이 나타나야 한다.",
      "y=(x−2)²−3",
      "y=(x+2)²−3",
      "y=(x−2)²+3"
    ],
    "en": [
      "What equation results from moving the vertex of \\(y=x^2\\) to \\((2,-3)\\)?",
      "The minimum value must be \\(-3\\) at \\(x=2\\).",
      "\\(y=(x-2)^2-3\\)",
      "\\(y=(x+2)^2-3\\)",
      "\\(y=(x-2)^2+3\\)"
    ]
  },
  "ca-graphs.legacy-3": {
    "source": [
      "실수 함수의 그래프가 갖추어야 할 성질은?",
      "같은 입력에 서로 다른 출력이 있으면 함수가 아니다.",
      "각 수직선과 최대 한 점에서 만난다",
      "각 수평선과 최대 한 점에서 만난다",
      "항상 한 곡선으로 이어진다"
    ],
    "en": [
      "Which property must the graph of a real-valued function of one real variable have?",
      "A function cannot give different outputs for the same input.",
      "Every vertical line meets it at most once.",
      "Every horizontal line meets it at most once.",
      "It is always one connected curve."
    ]
  },
  "ca-graphs.legacy-4": {
    "source": [
      "정의역이 실수 전체인 홀함수의 그래프는 어떤 대칭을 갖는가?",
      "f(−x)=−f(x)이므로 (x,y)에 대응하는 (−x,−y)가 있다.",
      "원점 대칭",
      "y축 대칭",
      "직선 y=x 대칭"
    ],
    "en": [
      "What symmetry does the graph of an odd function with domain \\(\\mathbb R\\) have?",
      "Since \\(f(-x)=-f(x)\\), the graph contains \\((-x,-y)\\) whenever it contains \\((x,y)\\).",
      "Symmetry about the origin",
      "Symmetry about the \\(y\\)-axis",
      "Symmetry about the line \\(y=x\\)"
    ]
  },
  "ca-function-model.legacy-5": {
    "source": [
      "정의역이 실수 전체인 홀함수의 그래프는 어떤 대칭을 갖는가?",
      "f(−x)=−f(x)이므로 (x,y)에 대응하는 (−x,−y)가 있다.",
      "원점 대칭",
      "y축 대칭",
      "직선 y=x 대칭"
    ],
    "en": [
      "What symmetry does the graph of an odd function with domain \\(\\mathbb R\\) have?",
      "Since \\(f(-x)=-f(x)\\), the graph contains \\((-x,-y)\\) whenever it contains \\((x,y)\\).",
      "Symmetry about the origin",
      "Symmetry about the \\(y\\)-axis",
      "Symmetry about the line \\(y=x\\)"
    ]
  },
  "ca-graphs.legacy-5": {
    "source": [
      "y=f(x)와 역함수의 그래프는 무엇에 대해 대칭인가?",
      "함수와 역함수의 대응점은 두 좌표를 서로 바꾼 것이다.",
      "직선 y=x",
      "x축",
      "직선 y=−x"
    ],
    "en": [
      "Across what line are the graph of \\(y=f(x)\\) and the graph of its inverse reflections of each other?",
      "Corresponding points have their two coordinates exchanged.",
      "The line \\(y=x\\)",
      "The \\(x\\)-axis",
      "The line \\(y=-x\\)"
    ]
  },
  "ca-three-theorems.legacy-1": {
    "source": [
      "[0,1]에서 연속이고 f(0)=−1, f(1)=2일 때 0인 함수값이 존재함을 보이는 정리는?",
      "두 끝점 사이의 모든 값이 함수값으로 나타난다.",
      "중간값 정리",
      "롤의 정리",
      "테일러 정리"
    ],
    "en": [
      "If \\(f\\) is continuous on \\([0,1]\\), \\(f(0)=-1\\), and \\(f(1)=2\\), which theorem guarantees a zero of \\(f\\)?",
      "Every value between the two endpoint values is attained.",
      "The intermediate value theorem",
      "Rolle's theorem",
      "Taylor's theorem"
    ]
  },
  "ca-three-theorems.legacy-2": {
    "source": [
      "닫힌구간에서 연속인 실수 함수가 최댓값을 갖는다는 것은 어떤 뜻인가?",
      "함수값이 위로 유계인 데 더해 그 상계가 실제로 달성된다.",
      "어떤 점에서 함수값이 치역의 상한과 같다",
      "모든 점이 극댓점이다",
      "함수가 상수다"
    ],
    "en": [
      "What does it mean that a real-valued continuous function on a closed bounded interval has a maximum?",
      "Its range is bounded above, and the least upper bound is attained.",
      "At some point, the function equals the supremum of its range.",
      "Every point is a local maximum.",
      "The function is constant."
    ]
  },
  "ca-three-theorems.legacy-3": {
    "source": [
      "(0,1)에서 f(x)=1/x는 연속인데도 왜 유계성 정리에 어긋나지 않는가?",
      "빠진 끝점 0에 가까워지며 위로 발산할 수 있다.",
      "정의역이 닫힌 유계 구간이 아니다",
      "함수가 1에서만 연속이 아니다",
      "함수가 증가하기 때문이다"
    ],
    "en": [
      "Why does the continuous function \\(f(x)=1/x\\) on \\((0,1)\\) not contradict the boundedness theorem?",
      "The function can grow without bound near the excluded endpoint \\(0\\).",
      "Its domain is not a closed bounded interval.",
      "It is discontinuous only at \\(1\\).",
      "It is increasing."
    ]
  },
  "ca-three-theorems.legacy-4": {
    "source": [
      "f가 [a,b]에서 연속이고 영점을 갖지 않으면 보장되는 것은?",
      "양수와 음수를 모두 취한다면 중간에 영점이 생긴다.",
      "구간 전체에서 부호가 일정하다",
      "최솟값이 항상 양수다",
      "일대일이다"
    ],
    "en": [
      "If \\(f\\) is continuous on \\([a,b]\\) and has no zero, what is guaranteed?",
      "If it took both a positive and a negative value, it would vanish somewhere in between.",
      "Its sign is constant on the interval.",
      "Its minimum is always positive.",
      "It is one-to-one."
    ]
  },
  "ca-three-theorems.legacy-5": {
    "source": [
      "(0,1)에서 f(x)=x가 보이는 현상은?",
      "1은 상계이나 정의역 안에서 도달하지 않는다.",
      "유계이지만 최댓값이 없다",
      "유계가 아니다",
      "최댓값이 1이다"
    ],
    "en": [
      "Which statement holds for \\(f(x)=x\\) on \\((0,1)\\)?",
      "\\(1\\) is an upper bound but is not attained in the domain.",
      "It is bounded but has no maximum.",
      "It is unbounded.",
      "Its maximum is \\(1\\)."
    ]
  },
  "ca-unique-real.legacy-1": {
    "source": [
      "완비 순서체 사이의 순서체 동형이 1을 1로 보내면 자연수 n은 어디로 가는가?",
      "덧셈 보존으로 자연수상이 결정된다.",
      "대상 체에서 1을 n번 더한 원소",
      "항상 1",
      "임의의 양수"
    ],
    "en": [
      "If an ordered-field isomorphism between complete ordered fields sends \\(1\\) to \\(1\\), where does it send the natural number \\(n\\)?",
      "Preservation of addition determines the image of every natural number.",
      "To the sum of \\(n\\) copies of \\(1\\) in the target field",
      "Always to \\(1\\)",
      "To an arbitrary positive number"
    ]
  },
  "ca-unique-real.legacy-2": {
    "source": [
      "실수체에서 q<x인 모든 유리수 q의 집합의 상한은?",
      "유리수의 조밀성에 의해 더 작은 수는 상계일 수 없다.",
      "x",
      "x+1",
      "x/2"
    ],
    "en": [
      "In the real field, what is the supremum of the set of rationals \\(q<x\\)?",
      "Density of the rationals means no smaller number can be an upper bound.",
      "\\(x\\)",
      "\\(x+1\\)",
      "\\(x/2\\)"
    ]
  },
  "ca-unique-real.legacy-3": {
    "source": [
      "순서를 보존하는 전단사 h에 대해 상한이 존재하는 집합 S에는 어떤 등식이 성립하는가?",
      "순서와 역순서 대응이 상계들의 최소원소를 보존한다.",
      "h(sup S)=sup h(S)",
      "h(sup S)=inf h(S)",
      "h(sup S)=0"
    ],
    "en": [
      "For an order-preserving bijection \\(h\\) between ordered sets, which equality holds if \\(S\\) has a supremum?",
      "The map and its inverse preserve order, so they preserve the least element of the upper bounds.",
      "\\(h(\\sup S)=\\sup h(S)\\)",
      "\\(h(\\sup S)=\\inf h(S)\\)",
      "\\(h(\\sup S)=0\\)"
    ]
  },
  "ca-unique-real.legacy-4": {
    "source": [
      "완비 순서체의 유일성에서 두 체의 원소를 대응시키는 핵심 자료는?",
      "유리수의 위치와 완비성이 원소를 유일하게 정한다.",
      "그 원소보다 작은 유리수들의 절단",
      "체의 원소에 붙인 이름",
      "십진 전개의 유한한 첫 두 자리"
    ],
    "en": [
      "In proving uniqueness of the complete ordered field, what data are used to match an element of one such field to an element of another?",
      "The relative position of the rationals and completeness uniquely identify the element.",
      "The cut of rationals strictly below the element",
      "The name given to the element",
      "The first two digits of its decimal expansion"
    ]
  },
  "ca-unique-real.legacy-5": {
    "source": [
      "실수체에서 순서를 보존하는 체 자기동형 h가 존재하면?",
      "유리수가 고정되고 모든 실수가 아래 유리수들의 상한이다.",
      "모든 실수 x에 대해 h(x)=x",
      "h(x)=−x가 가능하다",
      "h(2)는 임의의 양수다"
    ],
    "en": [
      "If \\(h\\) is an order-preserving automorphism of the real field, what must hold?",
      "It fixes the rationals, and each real is the supremum of the rationals below it.",
      "\\(h(x)=x\\) for every real \\(x\\).",
      "The map \\(h(x)=-x\\) is possible.",
      "\\(h(2)\\) is an arbitrary positive number."
    ]
  },
  "ca-multilimit.legacy-1": {
    "source": [
      "f(x,y)=xy/(x²+y²)의 원점 극한을 검사할 때 y=0과 y=x를 비교하면?",
      "각각 0과 1/2로 서로 다른 경로 극한이 나온다.",
      "극한이 존재하지 않는다",
      "극한이 0이다",
      "극한이 1/2이다"
    ],
    "en": [
      "What do you conclude about the limit of \\(f(x,y)=xy/(x^2+y^2)\\) at the origin by comparing \\(y=0\\) and \\(y=x\\)?",
      "The two path limits differ: \\(0\\) on the first path and \\(1/2\\) on the second.",
      "The limit does not exist.",
      "The limit is \\(0\\).",
      "The limit is \\(1/2\\)."
    ]
  },
  "ca-several-vars.legacy-1": {
    "source": [
      "f(x,y)=xy/(x²+y²)의 원점 극한을 검사할 때 y=0과 y=x를 비교하면?",
      "각각 0과 1/2로 서로 다른 경로 극한이 나온다.",
      "극한이 존재하지 않는다",
      "극한이 0이다",
      "극한이 1/2이다"
    ],
    "en": [
      "What do you conclude about the limit of \\(f(x,y)=xy/(x^2+y^2)\\) at the origin by comparing \\(y=0\\) and \\(y=x\\)?",
      "The two path limits differ: \\(0\\) on the first path and \\(1/2\\) on the second.",
      "The limit does not exist.",
      "The limit is \\(0\\).",
      "The limit is \\(1/2\\)."
    ]
  },
  "ca-multilimit.legacy-2": {
    "source": [
      "(x,y)→(0,0)에서 x²+y²의 극한은?",
      "이 식은 원점까지 거리의 제곱이다.",
      "0",
      "1",
      "경로에 따라 다르다"
    ],
    "en": [
      "What is the limit of \\(x^2+y^2\\) as \\((x,y)\\to(0,0)\\)?",
      "The expression is the squared distance to the origin.",
      "\\(0\\)",
      "\\(1\\)",
      "It depends on the path."
    ]
  },
  "ca-multilimit.legacy-3": {
    "source": [
      "두 변수 함수가 원점 근방의 모든 직선을 따라 같은 극한을 가지면?",
      "곡선 경로를 따라 다른 거동이 있을 수 있다.",
      "그 사실만으로 전체 극한은 결정되지 않는다",
      "반드시 원점에서 연속이다",
      "반드시 원점에서 미분 가능하다"
    ],
    "en": [
      "If a function of two variables has the same limit along every line through the origin, what can you conclude about its limit at the origin?",
      "The function may behave differently along a curved path.",
      "The line limits alone do not determine the full limit.",
      "It must be continuous at the origin.",
      "It must be differentiable at the origin."
    ]
  },
  "ca-multilimit.legacy-4": {
    "source": [
      "x²+y²<δ²는 어떤 근방을 나타내는가? (δ>0)",
      "유클리드 거리가 δ보다 작은 점들의 집합이다.",
      "원점 중심 반지름 δ인 열린 원판",
      "한 변이 δ인 정사각형",
      "반지름 δ²인 구면"
    ],
    "en": [
      "What neighborhood is described by \\(x^2+y^2<\\delta^2\\) for \\(\\delta>0\\)?",
      "It consists of the points at Euclidean distance strictly less than \\(\\delta\\) from the origin.",
      "The open disk of radius \\(\\delta\\) centered at the origin",
      "A square of side length \\(\\delta\\)",
      "A sphere of radius \\(\\delta^2\\)"
    ]
  },
  "ca-multilimit.legacy-5": {
    "source": [
      "f와 g가 원점에서 연속이고 g(0,0)≠0이면 f/g는 원점에서?",
      "분모가 0이 아닌 점에서 연속함수의 몫은 연속이다.",
      "연속이다",
      "반드시 상수이다",
      "반드시 미분 가능하다"
    ],
    "en": [
      "If \\(f,g\\) are continuous at the origin and \\(g(0,0)\\ne0\\), what is true of \\(f/g\\) at the origin?",
      "A quotient of continuous functions is continuous wherever its denominator is nonzero.",
      "It is continuous.",
      "It is necessarily constant.",
      "It is necessarily differentiable."
    ]
  },
  "ca-several-vars.legacy-2": {
    "source": [
      "f와 g가 원점에서 연속이고 g(0,0)≠0이면 f/g는 원점에서?",
      "분모가 0이 아닌 점에서 연속함수의 몫은 연속이다.",
      "연속이다",
      "반드시 상수이다",
      "반드시 미분 가능하다"
    ],
    "en": [
      "If \\(f,g\\) are continuous at the origin and \\(g(0,0)\\ne0\\), what is true of \\(f/g\\) at the origin?",
      "A quotient of continuous functions is continuous wherever its denominator is nonzero.",
      "It is continuous.",
      "It is necessarily constant.",
      "It is necessarily differentiable."
    ]
  },
  "ca-notation.legacy-1": {
    "source": [
      "집합 A∩B의 원소 조건은?",
      "교집합은 두 조건의 논리곱이다.",
      "A와 B 모두에 속한다",
      "A와 B 중 정확히 하나에 속한다",
      "A에 속하고 B에 속하지 않는다"
    ],
    "en": [
      "What is the membership condition for \\(A\\cap B\\)?",
      "An intersection uses the logical conjunction of the two membership conditions.",
      "Belonging to both \\(A\\) and \\(B\\)",
      "Belonging to exactly one of \\(A\\) and \\(B\\)",
      "Belonging to \\(A\\) but not \\(B\\)"
    ]
  },
  "ca-sets-real.legacy-1": {
    "source": [
      "집합 A∩B의 원소 조건은?",
      "교집합은 두 조건의 논리곱이다.",
      "A와 B 모두에 속한다",
      "A와 B 중 정확히 하나에 속한다",
      "A에 속하고 B에 속하지 않는다"
    ],
    "en": [
      "What is the membership condition for \\(A\\cap B\\)?",
      "An intersection uses the logical conjunction of the two membership conditions.",
      "Belonging to both \\(A\\) and \\(B\\)",
      "Belonging to exactly one of \\(A\\) and \\(B\\)",
      "Belonging to \\(A\\) but not \\(B\\)"
    ]
  },
  "ca-notation.legacy-2": {
    "source": [
      "명제 “모든 x에 대해 P(x)”의 부정은?",
      "보편명제를 깨는 데는 한 반례면 충분하다.",
      "어떤 x에 대해 P(x)가 거짓이다",
      "모든 x에 대해 P(x)가 거짓이다",
      "어떤 x에 대해 P(x)가 참이다"
    ],
    "en": [
      "What is the negation of the statement “for every \\(x\\), \\(P(x)\\) holds”?",
      "A single counterexample is enough to refute a universal statement.",
      "For some \\(x\\), \\(P(x)\\) is false.",
      "For every \\(x\\), \\(P(x)\\) is false.",
      "For some \\(x\\), \\(P(x)\\) is true."
    ]
  },
  "ca-sets-real.legacy-2": {
    "source": [
      "명제 “모든 x에 대해 P(x)”의 부정은?",
      "보편명제를 깨는 데는 한 반례면 충분하다.",
      "어떤 x에 대해 P(x)가 거짓이다",
      "모든 x에 대해 P(x)가 거짓이다",
      "어떤 x에 대해 P(x)가 참이다"
    ],
    "en": [
      "What is the negation of the statement “for every \\(x\\), \\(P(x)\\) holds”?",
      "A single counterexample is enough to refute a universal statement.",
      "For some \\(x\\), \\(P(x)\\) is false.",
      "For every \\(x\\), \\(P(x)\\) is false.",
      "For some \\(x\\), \\(P(x)\\) is true."
    ]
  },
  "ca-notation.legacy-3": {
    "source": [
      "f:A→B와 S⊂B에서 역상 f⁻¹(S)의 원소는?",
      "역함수의 존재와 무관하게 원상을 정의할 수 있다.",
      "f(x)∈S인 x∈A",
      "x∈S인 모든 f(x)",
      "S의 원소의 역수"
    ],
    "en": [
      "For \\(f:A\\to B\\) and \\(S\\subseteq B\\), what are the elements of \\(f^{-1}(S)\\)?",
      "The preimage is defined whether or not \\(f\\) has an inverse function.",
      "The \\(x\\in A\\) with \\(f(x)\\in S\\)",
      "All \\(f(x)\\) for \\(x\\in S\\)",
      "The reciprocals of the elements of \\(S\\)"
    ]
  },
  "ca-notation.legacy-4": {
    "source": [
      "명제 P⇒Q의 대우는?",
      "대우는 원명제와 논리적으로 동치이다.",
      "¬Q⇒¬P",
      "Q⇒P",
      "¬P⇒¬Q"
    ],
    "en": [
      "What is the contrapositive of \\(P\\Rightarrow Q\\)?",
      "The contrapositive is logically equivalent to the original implication.",
      "\\(\\neg Q\\Rightarrow\\neg P\\)",
      "\\(Q\\Rightarrow P\\)",
      "\\(\\neg P\\Rightarrow\\neg Q\\)"
    ]
  },
  "ca-notation.legacy-5": {
    "source": [
      "f:A→B가 전사라는 조건은?",
      "공역 전체가 상에 포함되어야 한다.",
      "모든 b∈B에 대해 f(a)=b인 a∈A가 있다",
      "서로 다른 입력은 서로 다른 값을 낸다",
      "A와 B는 반드시 유한집합이다"
    ],
    "en": [
      "What does it mean for \\(f:A\\to B\\) to be surjective?",
      "Its image must contain the entire codomain.",
      "For every \\(b\\in B\\), there is an \\(a\\in A\\) with \\(f(a)=b\\).",
      "Distinct inputs give distinct outputs.",
      "\\(A\\) and \\(B\\) must be finite sets."
    ]
  },
  "ca-series-product.legacy-1": {
    "source": [
      "양의 항 bₙ의 부분곱 Pₙ이 양의 L로 수렴할 때 bₙ의 극한은?",
      "bₙ=Pₙ/Pₙ₋₁의 극한은 L/L이다.",
      "1",
      "0",
      "L²"
    ],
    "en": [
      "Let \\(P_n\\) be the partial products of the positive terms \\(b_n\\). If \\(P_n\\) tends to a positive limit \\(L\\), what is the limit of \\(b_n\\)?",
      "Since \\(b_n=P_n/P_{n-1}\\), the limit is \\(L/L\\).",
      "\\(1\\)",
      "\\(0\\)",
      "\\(L^2\\)"
    ]
  },
  "ca-series-product.legacy-2": {
    "source": [
      "양수 bₙ의 유한곱에 로그를 취한 log(∏bₖ)는?",
      "곱셈을 덧셈으로 바꾸므로 무한곱을 급수로 조사할 수 있다.",
      "Σlog bₖ",
      "∏log bₖ",
      "log(Σbₖ)"
    ],
    "en": [
      "For positive terms \\(b_k\\), what is \\(\\log(\\prod_{k=1}^n b_k)\\)?",
      "Logarithms turn products into sums, allowing a series to be used to analyze an infinite product.",
      "\\(\\sum_{k=1}^n\\log b_k\\)",
      "\\(\\prod_{k=1}^n\\log b_k\\)",
      "\\(\\log(\\sum_{k=1}^n b_k)\\)"
    ]
  },
  "ca-series-product.legacy-3": {
    "source": [
      "∏ₖ₌₂ᴺ (1−1/k²)의 N→∞ 극한은?",
      "(k−1)(k+1)/k²로 인수분해하면 부분곱은 (N+1)/(2N)이다.",
      "1/2",
      "0",
      "1"
    ],
    "en": [
      "What is \\(\\lim_{N\\to\\infty}\\prod_{k=2}^N(1-1/k^2)\\)?",
      "Factoring the terms as \\((k-1)(k+1)/k^2\\) makes the product telescope to \\((N+1)/(2N)\\).",
      "\\(1/2\\)",
      "\\(0\\)",
      "\\(1\\)"
    ]
  },
  "ca-series-product.legacy-4": {
    "source": [
      "급수 Σaₙ이 절대수렴하면 어떤 재배열에서도?",
      "절대수렴 급수는 항의 순서를 바꾸어도 합이 보존된다.",
      "같은 합으로 수렴한다",
      "합이 두 배가 된다",
      "발산한다"
    ],
    "en": [
      "If \\(\\sum a_n\\) converges absolutely, what happens under any rearrangement?",
      "Changing the order of an absolutely convergent series does not change its sum.",
      "It converges to the same sum.",
      "The sum doubles.",
      "It diverges."
    ]
  },
  "ca-series-product.legacy-5": {
    "source": [
      "무한급수의 수렴 여부를 정의하는 대상은?",
      "부분합 Sₙ이 유한한 극한을 가지는지가 정의다.",
      "부분합 수열",
      "항의 최댓값",
      "항의 제곱합"
    ],
    "en": [
      "Which sequence is used to define the convergence of an infinite series?",
      "Convergence means that the partial sums \\(S_n\\) tend to a finite limit.",
      "The sequence of partial sums",
      "The maximum term",
      "The sum of squared terms"
    ]
  },
  "ca-riemann.legacy-1": {
    "source": [
      "한 분할에서 각 부분구간의 함수 하한으로 만든 합을 무엇이라고 하는가?",
      "하한에 각 구간 길이를 곱해 더한다.",
      "하합",
      "상합",
      "항상 정적분값"
    ],
    "en": [
      "What is the sum formed from the function's infimum on each subinterval of a partition called?",
      "Multiply each infimum by the corresponding subinterval length and add.",
      "The lower sum",
      "The upper sum",
      "Always the value of the definite integral"
    ]
  },
  "ca-riemann.legacy-2": {
    "source": [
      "유계함수의 분할을 더 잘게 쪼개면 다르부 하합은 어떻게 변하는가?",
      "작아진 각 부분구간의 하한은 원래 하한 이상이다.",
      "줄어들지 않는다",
      "언제나 줄어든다",
      "항상 정확히 2배가 된다"
    ],
    "en": [
      "How does refining a partition affect the Darboux lower sum of a bounded function?",
      "The infimum on each smaller subinterval is at least the original infimum.",
      "It cannot decrease.",
      "It always decreases.",
      "It always exactly doubles."
    ]
  },
  "ca-riemann.legacy-3": {
    "source": [
      "유계함수의 상적분과 하적분이 같으면?",
      "두 값의 일치가 다르부 적분 가능성의 조건이다.",
      "리만 적분 가능하다",
      "반드시 연속이다",
      "반드시 단조이다"
    ],
    "en": [
      "What follows if the upper and lower integrals of a bounded function agree?",
      "Equality of these two integrals is the Darboux integrability criterion.",
      "The function is Riemann integrable.",
      "It must be continuous.",
      "It must be monotone."
    ]
  },
  "ca-riemann.legacy-4": {
    "source": [
      "[0,1]의 유리수에서 1, 무리수에서 0인 함수의 모든 다르부 상합과 하합은?",
      "길이가 양수인 모든 부분구간이 두 종류의 수를 모두 포함한다.",
      "상합 1, 하합 0",
      "상합과 하합 모두 1/2",
      "상합 0, 하합 1"
    ],
    "en": [
      "A function on \\([0,1]\\) is \\(1\\) at rational points and \\(0\\) at irrational points. What are its Darboux upper and lower sums for any partition?",
      "Every subinterval of positive length contains both rational and irrational numbers.",
      "The upper sum is \\(1\\); the lower sum is \\(0\\).",
      "Both sums are \\(1/2\\).",
      "The upper sum is \\(0\\); the lower sum is \\(1\\)."
    ]
  },
  "ca-riemann.legacy-5": {
    "source": [
      "[0,1]에서 높이 2인 계단이 [0,1/4)에 있고 나머지 높이가 0이면 적분은?",
      "각 계단의 높이와 길이를 곱해 합한다.",
      "1/2",
      "1/4",
      "2"
    ],
    "en": [
      "A step function on \\([0,1]\\) has height \\(2\\) on \\([0,1/4)\\) and is \\(0\\) elsewhere. What is its integral?",
      "Add the products of the height and length of each step.",
      "\\(1/2\\)",
      "\\(1/4\\)",
      "\\(2\\)"
    ]
  },
  "ca-mvt.legacy-1": {
    "source": [
      "f가 [a,b]에서 연속, (a,b)에서 미분 가능하고 두 끝값이 같을 때 롤의 정리의 결론은? (a<b)",
      "평균변화율이 0인 경우의 평균값 정리다.",
      "어떤 내부점에서 도함수가 0이다",
      "함수가 반드시 상수다",
      "모든 내부점에서 도함수가 0이다"
    ],
    "en": [
      "What does Rolle's theorem conclude when \\(f\\) is continuous on \\([a,b]\\), differentiable on \\((a,b)\\), and has equal endpoint values, with \\(a<b\\)?",
      "This is the mean value theorem in the case of zero average rate of change.",
      "The derivative vanishes at some interior point.",
      "The function must be constant.",
      "The derivative vanishes at every interior point."
    ]
  },
  "ca-mvt.legacy-2": {
    "source": [
      "한 구간 전체에서 미분 가능한 f의 도함수가 0이면?",
      "평균값 정리로 임의의 두 점에서 함수값이 같음을 얻는다.",
      "f는 그 구간에서 상수다",
      "f는 항등함수다",
      "f는 반드시 0이다"
    ],
    "en": [
      "If a differentiable function \\(f\\) has derivative zero throughout an interval, what follows?",
      "The mean value theorem shows that the function values at any two points of the interval are equal.",
      "\\(f\\) is constant on the interval.",
      "\\(f\\) is the identity function.",
      "\\(f\\) must be identically zero."
    ]
  },
  "ca-deriv-theory.legacy-4": {
    "source": [
      "한 구간 전체에서 미분 가능한 f의 도함수가 0이면?",
      "평균값 정리로 임의의 두 점에서 함수값이 같음을 얻는다.",
      "f는 그 구간에서 상수다",
      "f는 항등함수다",
      "f는 반드시 0이다"
    ],
    "en": [
      "If a differentiable function \\(f\\) has derivative zero throughout an interval, what follows?",
      "The mean value theorem shows that the function values at any two points of the interval are equal.",
      "\\(f\\) is constant on the interval.",
      "\\(f\\) is the identity function.",
      "\\(f\\) must be identically zero."
    ]
  },
  "ca-mvt.legacy-3": {
    "source": [
      "[0,2]에서 연속, 내부에서 미분 가능한 f가 ∣f′∣≤3을 만족하면 ∣f(2)−f(0)∣의 보장된 상한은?",
      "평균값 정리에 의해 변화량의 절댓값은 구간 길이와 도함수 상한의 곱 이하이다.",
      "6",
      "3",
      "2"
    ],
    "en": [
      "If \\(f\\) is continuous on \\([0,2]\\), differentiable on its interior, and \\(\\lvert f'\\rvert\\le3\\), what upper bound does this give for \\(\\lvert f(2)-f(0)\\rvert\\)?",
      "By the mean value theorem, the absolute change is at most the interval length times the derivative bound.",
      "\\(6\\)",
      "\\(3\\)",
      "\\(2\\)"
    ]
  },
  "ca-deriv-theory.legacy-5": {
    "source": [
      "[0,2]에서 연속, 내부에서 미분 가능한 f가 ∣f′∣≤3을 만족하면 ∣f(2)−f(0)∣의 보장된 상한은?",
      "평균값 정리에 의해 변화량의 절댓값은 구간 길이와 도함수 상한의 곱 이하이다.",
      "6",
      "3",
      "2"
    ],
    "en": [
      "If \\(f\\) is continuous on \\([0,2]\\), differentiable on its interior, and \\(\\lvert f'\\rvert\\le3\\), what upper bound does this give for \\(\\lvert f(2)-f(0)\\rvert\\)?",
      "By the mean value theorem, the absolute change is at most the interval length times the derivative bound.",
      "\\(6\\)",
      "\\(3\\)",
      "\\(2\\)"
    ]
  },
  "ca-mvt.legacy-4": {
    "source": [
      "f(x)=∣x∣에 [−1,1]에서 롤의 정리를 적용하지 못하는 이유는?",
      "좌우 미분계수가 다르므로 내부 미분가능성 가정이 빠진다.",
      "0에서 미분 불가능하다",
      "양 끝값이 다르다",
      "끝점에서 불연속이다"
    ],
    "en": [
      "Why does Rolle's theorem not apply to \\(f(x)=\\lvert x\\rvert\\) on \\([-1,1]\\)?",
      "The left and right derivatives differ at an interior point, so the differentiability hypothesis fails.",
      "\\(f\\) is not differentiable at \\(0\\).",
      "The endpoint values differ.",
      "\\(f\\) is discontinuous at an endpoint."
    ]
  },
  "ca-mvt.legacy-5": {
    "source": [
      "두 함수가 한 구간에서 같은 도함수를 갖는다면?",
      "차의 도함수에 평균값 정리를 적용한다.",
      "그 차가 상수다",
      "두 함수는 반드시 같다",
      "두 함수의 합이 상수다"
    ],
    "en": [
      "If two functions have the same derivative throughout an interval, what follows?",
      "Apply the mean value theorem to their difference.",
      "Their difference is constant.",
      "The functions must be equal.",
      "Their sum is constant."
    ]
  },
  "ca-construction.legacy-1": {
    "source": [
      "유리수 코시 수열 (aₙ)의 코시 조건은?",
      "특정한 유리수 극한을 미리 요구하지 않고 꼬리의 항들끼리 가까움을 요구한다.",
      "모든 ε>0에 대해 충분히 뒤의 임의의 두 항 차의 절댓값이 ε보다 작다",
      "모든 항이 양수다",
      "모든 부분합이 유리수다"
    ],
    "en": [
      "What is the Cauchy condition for a sequence of rationals \\((a_n)\\)?",
      "The condition requires the terms in the tail to be close to one another without first requiring a rational limit.",
      "For each \\(\\varepsilon>0\\), any two sufficiently late terms differ in absolute value by less than \\(\\varepsilon\\).",
      "All terms are positive.",
      "All partial sums are rational."
    ]
  },
  "ca-construction.legacy-2": {
    "source": [
      "유리수 코시 수열로 실수를 만들 때 (aₙ)과 (bₙ)을 동치로 보는 조건은?",
      "차가 사라지면 같은 실수를 근사한다.",
      "aₙ−bₙ→0",
      "a₁=b₁",
      "두 수열의 모든 항이 같다"
    ],
    "en": [
      "When constructing the reals from rational Cauchy sequences, when are \\((a_n)\\) and \\((b_n)\\) equivalent?",
      "If their difference tends to zero, they approximate the same real number.",
      "\\(a_n-b_n\\to0\\)",
      "\\(a_1=b_1\\)",
      "They agree at every index."
    ]
  },
  "ca-construction.legacy-3": {
    "source": [
      "코시 수열의 동치류에 유리수 q를 매장하는 표준 대표는?",
      "상수수열의 극한은 해당 유리수다.",
      "상수수열 q,q,…",
      "수열 q,2q,3q,…",
      "수열 q,q/2,q/3,…"
    ],
    "en": [
      "Which representative gives the standard embedding of \\(q\\in\\mathbb Q\\) into the equivalence classes of Cauchy sequences?",
      "The constant sequence converges to the given rational.",
      "The constant sequence \\(q,q,\\dots\\)",
      "The sequence \\(q,2q,3q,\\dots\\)",
      "The sequence \\(q,q/2,q/3,\\dots\\)"
    ]
  },
  "ca-construction.legacy-4": {
    "source": [
      "수열로 구성한 실수 [aₙ]와 [bₙ]의 합의 대표는?",
      "항별 합을 취하면 대표를 바꾸어 생기는 오차도 0으로 간다.",
      "수열 (aₙ+bₙ)",
      "수열 (aₙbₙ)",
      "각 수열의 첫 항의 합만 반복한 수열"
    ],
    "en": [
      "Which sequence represents the sum of the reals \\([a_n]\\) and \\([b_n]\\) in the Cauchy-sequence construction?",
      "For termwise addition, the errors from changing the representatives still tend to zero.",
      "\\((a_n+b_n)\\)",
      "\\((a_nb_n)\\)",
      "The constant sequence with term \\(a_1+b_1\\)"
    ]
  },
  "ca-construction.legacy-5": {
    "source": [
      "유리수 코시 수열을 사용하는 구성이 ℚ의 어떤 결함을 메우는가?",
      "예를 들어 √2를 근사하는 유리수열의 극한을 새 원소로 표현한다.",
      "ℚ 안에서 극한을 갖지 않는 코시 수열이 있다",
      "ℚ에서 덧셈을 할 수 없다",
      "ℚ에는 순서가 없다"
    ],
    "en": [
      "What deficiency of \\(\\mathbb Q\\) does the construction using rational Cauchy sequences address?",
      "For example, the limit of a rational sequence approximating \\(\\sqrt2\\) can be represented as a new element.",
      "Some Cauchy sequences have no limit in \\(\\mathbb Q\\).",
      "Addition is not possible in \\(\\mathbb Q\\).",
      "There is no order on \\(\\mathbb Q\\)."
    ]
  },
  "ca-induction.legacy-1": {
    "source": [
      "1+⋯+n=n(n+1)/2의 귀납 단계에서 양변에 무엇을 더하는가?",
      "n개 항의 합에서 n+1개 항의 합으로 간다.",
      "n+1",
      "n",
      "2n"
    ],
    "en": [
      "In the induction step for \\(1+\\cdots+n=n(n+1)/2\\), what is added to both sides?",
      "We pass from the sum of \\(n\\) terms to the sum of \\(n+1\\) terms.",
      "\\(n+1\\)",
      "\\(n\\)",
      "\\(2n\\)"
    ]
  },
  "ca-induction.legacy-2": {
    "source": [
      "√2의 무리성 증명에서 기약분수 p/q=√2라 가정하면 어떤 모순이 나오는가?",
      "p²=2q²에서 p가 짝수이고 대입하면 q도 짝수가 된다.",
      "p와 q가 모두 짝수이다",
      "p와 q가 모두 양수이다",
      "q가 1이 아니다"
    ],
    "en": [
      "When proving that \\(\\sqrt2\\) is irrational, assume that \\(\\sqrt2=p/q\\) is a fraction in lowest terms. What contradiction follows?",
      "From \\(p^2=2q^2\\), we find that \\(p\\) is even; substituting back shows that \\(q\\) is even too.",
      "Both \\(p\\) and \\(q\\) are even.",
      "Both \\(p\\) and \\(q\\) are positive.",
      "\\(q\\ne1\\)."
    ]
  },
  "ca-induction.legacy-3": {
    "source": [
      "서로 다른 두 유리수 a<b 사이에 있는 유리수 한 개는?",
      "산술평균은 양 끝점 사이에 있고 유리수의 사칙연산에 닫혀 있다.",
      "(a+b)/2",
      "a+b가 항상 사이에 있다",
      "b−a가 항상 사이에 있다"
    ],
    "en": [
      "Which expression always gives a rational number strictly between distinct rationals \\(a<b\\)?",
      "The arithmetic mean lies strictly between the endpoints and is rational.",
      "\\((a+b)/2\\)",
      "\\(a+b\\)",
      "\\(b-a\\)"
    ]
  },
  "ca-induction.legacy-4": {
    "source": [
      "임의의 실수 x에 대해 x보다 큰 자연수가 존재한다는 것은?",
      "자연수들이 실수 안에서 위로 유계이지 않음을 뜻한다.",
      "아르키메데스 성질",
      "배중률",
      "교환법칙"
    ],
    "en": [
      "Which property says that, for every real number \\(x\\), there is a natural number larger than \\(x\\)?",
      "It says that the natural numbers are not bounded above in the reals.",
      "The Archimedean property",
      "The law of excluded middle",
      "The commutative law"
    ]
  },
  "ca-induction.legacy-5": {
    "source": [
      "자연수 n에 관한 강한 귀납법의 단계에서 가정할 수 있는 것은?",
      "이전 단계 전체를 사용해 다음 단계를 보일 수 있다.",
      "시작점부터 n까지의 모든 경우",
      "목표인 n+1인 경우 자체",
      "무한히 큰 한 사례"
    ],
    "en": [
      "In the step of strong induction for a statement about \\(n\\), what can you assume to prove the case \\(n+1\\)?",
      "The induction step can use every earlier case to prove the next one.",
      "All cases from the starting index through \\(n\\)",
      "The target case \\(n+1\\) itself",
      "One infinitely large case"
    ]
  },
  "ca-wavelet.legacy-1": {
    "source": [
      "푸리에 급수에서 신호를 분석하는 기본 함수는?",
      "주기함수를 주파수별 성분으로 나눈다.",
      "사인과 코사인 같은 주기함수",
      "상수함수만",
      "임의의 유한집합의 지시함수만"
    ],
    "en": [
      "Which functions form the basis of signal analysis by Fourier series?",
      "Fourier series decompose a periodic function into frequency components.",
      "Periodic functions such as sines and cosines",
      "Only constant functions",
      "Only indicator functions of arbitrary finite sets"
    ]
  },
  "ca-wavelet.legacy-2": {
    "source": [
      "국소적 변화가 어디에서 일어났는지 표현하는 웨이블릿의 두 매개변수는?",
      "이동과 확대·축소로 서로 다른 위치와 해상도를 본다.",
      "위치와 스케일",
      "주기와 전체 평균만",
      "진폭과 전체 최댓값만"
    ],
    "en": [
      "What two parameters allow a wavelet to locate changes in a signal?",
      "Translation and dilation probe different locations and resolutions.",
      "Position and scale",
      "Only period and overall mean",
      "Only amplitude and overall maximum"
    ]
  },
  "ca-wavelet.legacy-3": {
    "source": [
      "하르 웨이블릿이 [0,1/2)에서 1, [1/2,1)에서 −1이고 나머지에서 0이라면 전체 적분은?",
      "같은 길이의 지지 구간에서 양과 음의 넓이가 상쇄된다.",
      "0",
      "1",
      "−1"
    ],
    "en": [
      "A Haar wavelet equals \\(1\\) on \\([0,1/2)\\), \\(-1\\) on \\([1/2,1)\\), and \\(0\\) elsewhere. What is its integral over the real line?",
      "The positive and negative contributions have equal lengths and cancel.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(-1\\)"
    ]
  },
  "ca-wavelet.legacy-4": {
    "source": [
      "상수 신호와 평균이 0인 하르 웨이블릿의 전체 실수축에서의 내적은?",
      "적분에서 상수를 꺼내면 웨이블릿의 적분이 0이다.",
      "0",
      "항상 1",
      "상수의 제곱"
    ],
    "en": [
      "What is the integral inner product of a constant signal and a mean-zero Haar wavelet over the real line?",
      "Factor out the constant; the integral of the wavelet is zero.",
      "\\(0\\)",
      "Always \\(1\\)",
      "The square of the constant"
    ]
  },
  "ca-wavelet.legacy-5": {
    "source": [
      "푸리에 사인 계수가 짝함수에서 모두 사라지는 이유는?",
      "짝함수에 홀함수를 곱하면 홀함수다.",
      "대칭 구간에서 적분할 곱이 홀함수다",
      "사인함수가 짝함수다",
      "신호의 평균이 1이다"
    ],
    "en": [
      "Why do all Fourier sine coefficients of an even function vanish?",
      "The product of an even function and an odd function is odd.",
      "The integrand is odd on a symmetric interval.",
      "The sine function is even.",
      "The signal has mean \\(1\\)."
    ]
  },
  "ca-metric-topology.legacy-1": {
    "source": [
      "거리공간에서 닫힌집합 F를 수열로 판정하는 조건은?",
      "거리공간에서는 폐포의 모든 점을 집합 안의 수열로 근사할 수 있다.",
      "F의 점들로 된 모든 수렴수열의 극한이 F에 속한다",
      "F의 모든 수열이 수렴한다",
      "F가 유한하다"
    ],
    "en": [
      "What sequential condition characterizes a closed subset \\(F\\) of a metric space?",
      "In a metric space, each point in the closure is the limit of a sequence from the set.",
      "Every convergent sequence of points in \\(F\\) has its limit in \\(F\\).",
      "Every sequence in \\(F\\) converges.",
      "\\(F\\) is finite."
    ]
  },
  "ca-metric-topology.legacy-2": {
    "source": [
      "ℝ의 부분집합 중 콤팩트한 것은?",
      "첫 집합은 유계이며 유일한 집적점 0을 포함해 닫혀 있다.",
      "{0}∪{1/n : n≥1인 정수}",
      "(0,1)",
      "양의 정수 전체"
    ],
    "en": [
      "Which subset of \\(\\mathbb R\\) is compact?",
      "The first set is bounded and closed, since it contains its only accumulation point, \\(0\\).",
      "\\(\\{0\\}\\cup\\{1/n:n\\in\\mathbb Z,\\ n\\ge1\\}\\)",
      "\\((0,1)\\)",
      "The positive integers"
    ]
  },
  "ca-metric-topology.legacy-3": {
    "source": [
      "연속함수에 의해 보존되는 연결성의 방향은?",
      "상의 분리는 연속성에 의해 원래 집합의 분리를 유도한다.",
      "연결집합의 상은 연결이다",
      "연결집합의 원상은 항상 연결이다",
      "연결집합의 부분집합은 모두 연결이다"
    ],
    "en": [
      "What does continuity preserve about connectedness?",
      "A separation of the image would pull back to a separation of the original set.",
      "The image of a connected set is connected.",
      "The preimage of a connected set is always connected.",
      "Every subset of a connected set is connected."
    ]
  },
  "ca-metric-topology.legacy-4": {
    "source": [
      "보통 거리로 (0,1)이 완비가 아님을 보이는 코시수열은?",
      "첫 수열의 실수 극한 0은 해당 공간 밖에 있다.",
      "1/(n+1), n≥1",
      "상수수열 1/2",
      "1/2와 1/3을 교대로 갖는 수열"
    ],
    "en": [
      "Which Cauchy sequence shows that \\((0,1)\\) is not complete under the usual metric?",
      "The first sequence tends to \\(0\\) in \\(\\mathbb R\\), but \\(0\\) is not in the space.",
      "\\(1/(n+1)\\) for \\(n\\ge1\\)",
      "The constant sequence \\(1/2\\)",
      "The sequence alternating between \\(1/2\\) and \\(1/3\\)"
    ]
  },
  "ca-metric-topology.legacy-5": {
    "source": [
      "두 거리 d와 2d가 같은 위상을 주는 이유는?",
      "각 열린 공을 다른 거리에서도 같은 점들의 공으로 쓸 수 있다.",
      "d에서 반지름 r인 공은 2d에서 반지름 2r인 공이다",
      "모든 공의 반지름이 같다",
      "모든 거리가 0이다"
    ],
    "en": [
      "Why do the metrics \\(d\\) and \\(2d\\) induce the same topology?",
      "Each open ball can be written as the same set of points in the other metric.",
      "A ball of radius \\(r\\) for \\(d\\) is a ball of radius \\(2r\\) for \\(2d\\), with the same center.",
      "All balls have the same radius.",
      "All distances are zero."
    ]
  },
  "ca-lebesgue.legacy-1": {
    "source": [
      "[0,1]의 유리수 지시함수의 르베그 적분은?",
      "유리수는 가산집합이므로 르베그 측도가 0이다.",
      "0",
      "1",
      "존재하지 않는다"
    ],
    "en": [
      "What is the Lebesgue integral of the indicator of the rationals in \\([0,1]\\)?",
      "The rationals are countable and thus have Lebesgue measure zero.",
      "\\(0\\)",
      "\\(1\\)",
      "It does not exist."
    ]
  },
  "ca-lebesgue.legacy-2": {
    "source": [
      "0≤fₙ↑f인 가측함수열에서 적분의 극한과 f의 적분을 연결하는 정리는?",
      "비음수 단조증가 조건 아래 두 값은 무한대까지 허용해 같다.",
      "단조수렴정리",
      "평균값 정리",
      "롤의 정리"
    ],
    "en": [
      "For measurable functions with \\(0\\le f_n\\uparrow f\\), which theorem identifies the limit of the integrals with the integral of \\(f\\)?",
      "For nonnegative functions increasing pointwise, the two values agree, possibly at infinity.",
      "The monotone convergence theorem",
      "The mean value theorem",
      "Rolle's theorem"
    ]
  },
  "ca-lebesgue.legacy-3": {
    "source": [
      "[0,1]에서 fₙ=n·1_(0,1/n)이다. 점별극한과 적분값은 각각?",
      "각 점에서는 결국 0이지만 직사각형 넓이는 항상 1이다.",
      "0과 1",
      "1과 0",
      "0과 0"
    ],
    "en": [
      "On \\([0,1]\\), let \\(f_n=n\\mathbf1_{(0,1/n)}\\). What are its pointwise limit and the value of \\(\\int_0^1 f_n\\,dx\\), respectively?",
      "At each point the function is eventually zero, but the rectangle always has area \\(1\\).",
      "\\(0\\) and \\(1\\)",
      "\\(1\\) and \\(0\\)",
      "\\(0\\) and \\(0\\)"
    ]
  },
  "ca-lebesgue.legacy-4": {
    "source": [
      "지배수렴정리에서 거의 모든 점에서의 수렴과 함께 충분한 지배 조건은?",
      "적분 가능한 하나의 상계가 질량이 좁은 구간에 집중되는 현상을 제어한다.",
      "모든 n에 공통인 적분 가능 함수 g가 abs(fₙ) 이상이다",
      "각 fₙ이 각자 유계이다",
      "공통의 하한만 있다"
    ],
    "en": [
      "In the dominated convergence theorem, what domination condition suffices in addition to almost-everywhere convergence?",
      "A single integrable upper bound prevents the mass from concentrating on shrinking sets.",
      "One integrable function \\(g\\) bounds \\(\\lvert f_n\\rvert\\) for every \\(n\\).",
      "Each \\(f_n\\) is bounded individually.",
      "There is only a common lower bound."
    ]
  },
  "ca-lebesgue.legacy-5": {
    "source": [
      "서로소인 가측집합 A₁,A₂,…의 합집합의 측도는?",
      "측도는 서로소인 가측집합에 대해 가산가법적이다.",
      "각 측도의 합",
      "각 측도의 최댓값",
      "항상 1"
    ],
    "en": [
      "What is the measure of the union of pairwise disjoint measurable sets \\(A_1,A_2,\\dots\\)?",
      "A measure is countably additive on pairwise disjoint measurable sets.",
      "The sum of their measures",
      "The largest of their measures",
      "Always \\(1\\)"
    ]
  }
});
