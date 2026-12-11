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
  }
});
