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
  }
});
