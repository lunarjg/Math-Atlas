// Original bilingual chapter battles for kallenberg.
'use strict';
MA.challenge.registerTopic("pb05.kallenberg.ch02",[
  {
    "id": "pb05.kallenberg.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 전측도를 대수에서 생성된 시그마 대수로 확장할 때 확장의 개수는?",
    "why": "Carathéodory 확장 정리의 존재성과 유일성이 적용된다.",
    "choices": [
      "0개",
      "정확히 1개",
      "정확히 2개",
      "항상 무한개"
    ],
    "answerIndex": 1
  },
  {
    "id": "pb05.kallenberg.ch02.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mu\\ll\\nu\\)일 때 반드시 성립하는 것은?",
    "why": "절대연속성의 정의에 따라 \\(\\nu\\)-영집합은 \\(\\mu\\)-영집합이다.",
    "choices": [
      "\\(\\mu=\\nu\\)",
      "\\(\\nu\\ll\\mu\\)",
      "\\(\\nu(A)=0\\Rightarrow\\mu(A)=0\\)",
      "\\(\\mu\\perp\\nu\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "pb05.kallenberg.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\{0,1\\}\\)에서 \\(\\mu=6\\delta_0+2\\delta_1\\), \\(\\nu=3\\delta_0+\\delta_1\\)라 하자. \\(\\mu=c\\nu\\)를 만족하는 \\(c\\)를 구하라. 답은 정수로 입력하라.",
    "why": "한원소 집합에서 질량의 비가 각각 \\(6/3=2\\)와 \\(2/1=2\\)이므로 \\(\\mu=2\\nu\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "pb05.kallenberg.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([0,2]\\)에서 \\(d\\mu=3x^2dx\\)이다. \\(\\mu([1,2])\\)를 구하라. 답은 정수로 입력하라.",
    "why": "적분값은 \\(2^3-1^3=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "pb05.kallenberg.ch02.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "완비 측도에서 영집합의 모든 부분집합은 가측이다.",
    "why": "측도의 완비성의 정의이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "pb05.kallenberg.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb N\\)의 유한-여유한 대수에서 공집합의 질량은 0, 나머지는 모두 무한대이다. 멱집합으로의 확장에 대한 옳은 설명은?",
    "why": "모든 한원소 집합의 질량이 무한대이므로 단조성으로 모든 비공집합의 질량이 결정된다. 이 함수는 가산가법적이다.",
    "choices": [
      "확장이 없다",
      "시그마 유한 확장이 존재한다",
      "서로 다른 확장이 존재한다",
      "시그마 유한성이 없어도 확장은 유일하다"
    ],
    "answerIndex": 3
  },
  {
    "id": "pb05.kallenberg.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 양의 측도 \\(\\mu,\\nu\\)에 대해 \\(\\lambda=\\mu+\\nu\\), \\(f=d\\mu/d\\lambda\\)이다. \\(\\nu\\)에 대한 \\(\\mu\\)의 특이 부분을 항상 주는 식은?",
    "why": "\\(d\\nu/d\\lambda=1-f\\)이다. \\(\\{f=1\\}\\)은 \\(\\nu\\)-영집합이고 그 여집합에서는 밀도 \\(f/(1-f)\\)를 사용할 수 있다. 따라서 여집합에 제한한 측도는 절대연속이고, 분해의 유일성으로 특이 부분이 결정된다.",
    "choices": [
      "\\(\\mu|_{\\{f=1\\}}\\)",
      "\\(\\mu|_{\\{f=0\\}}\\)",
      "\\(\\nu|_{\\{f=1\\}}\\)",
      "\\(\\mu|_{\\{0<f<1\\}}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "pb05.kallenberg.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\([0,1]\\)에서 Lebesgue 측도에 특이한 확률측도들의 약수렴 극한에 대한 옳은 설명은?",
    "why": "균등 격자 위의 경험측도는 각각 특이하지만 Riemann 합에 의해 Lebesgue 측도로 약수렴한다.",
    "choices": [
      "극한은 항상 특이하다",
      "극한은 Lebesgue 측도일 수 있다",
      "극한은 항상 원자적이다",
      "극한은 존재할 수 없다"
    ],
    "answerIndex": 1
  },
  {
    "id": "pb05.kallenberg.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R\\)에서 \\(\\nu=dx+\\delta_0\\), \\(\\mu=2\\mathbf1_{[0,3]}dx+5\\delta_0+4\\delta_4\\)이다. \\(f=d\\mu_{ac}/d\\nu\\)일 때 \\(\\int f^2d\\nu-\\mu_s(\\mathbb R)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "밀도는 0에서 5, \\((0,3]\\)에서 2, 나머지에서 0이다. 특이 질량은 4이므로 \\(25+12-4=33\\)이다.",
    "written": {
      "type": "integer",
      "expected": "33"
    }
  }
]);
MA.challenge.assignTopics("kallenberg",2,["pb05.kallenberg.ch02"]);
MA.challenge.registerTopic("pb05.kallenberg.ch03",[
  {
    "id": "pb05.kallenberg.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "확률핵의 첫 번째 변수에 대해 요구되는 성질은?",
    "why": "각 고정된 가측집합에 대한 확률값은 첫 변수의 가측함수이다.",
    "choices": [
      "항상 연속",
      "항상 상수",
      "가측",
      "항상 단사"
    ],
    "answerIndex": 2
  },
  {
    "id": "pb05.kallenberg.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(K(x,\\cdot)=\\delta_{2x}\\)이고 \\(X\\)의 법칙이 \\(\\mu\\)이다. \\(\\mu K\\)는 무엇인가?",
    "why": "핵을 적분하면 결정론적 사상의 상측도를 얻는다.",
    "choices": [
      "\\(2X\\)의 법칙",
      "\\(X/2\\)의 법칙",
      "\\(X+2\\)의 법칙",
      "\\(X^2\\)의 법칙"
    ],
    "answerIndex": 0
  },
  {
    "id": "pb05.kallenberg.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(P(X=0)=1/4\\), \\(P(X=1)=3/4\\)이고 \\(Y|X=x\\)는 평균 \\(4x+1\\)인 Poisson 분포이다. \\(E[Y]\\)를 구하라. 답은 정수로 입력하라.",
    "why": "반복기댓값으로 \\(4(3/4)+1=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "pb05.kallenberg.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\{0,1,2\\}\\)의 전이핵이 \\(K(i,\\{i\\})=K(i,\\{i+1\\bmod3\\})=1/2\\)이고 나머지 전이확률은 모두 \\(0\\)이다. \\(8K^3(0,\\{1\\})\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(0\\)에서 세 단계 후 \\(1\\)에 도착하려면 한 단계에서만 다음 상태로 이동해야 한다. 가능한 세 경우는 각각 확률이 \\(1/8\\)이므로 답은 \\(3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "pb05.kallenberg.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 Borel 공간에서 정칙 조건부분포의 두 버전은 조건변수의 법칙에 관해 거의 모든 점에서 확률측도로서 일치한다.",
    "why": "가산 생성족에서 영집합을 합친 뒤 측도의 유일성을 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "pb05.kallenberg.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)는 \\([-1,1]\\)에서 균등하고 \\(Y=X^2\\)이다. \\(0<y<1\\)인 \\(Y=y\\)가 주어졌을 때 \\(X\\)의 정칙 조건부분포 버전은?",
    "why": "\\(X\\)의 부호는 양·음이 같은 확률로 나타나고 \\(|X|\\)와 독립이다. 반면 \\(|X|=\\sqrt Y\\)이므로 두 점 \\(\\pm\\sqrt y\\)에 같은 질량을 준다.",
    "choices": [
      "\\(\\delta_y\\)",
      "\\(\\delta_{\\sqrt y}\\)",
      "\\(\\tfrac12(\\delta_y+\\delta_{-y})\\)",
      "\\(\\tfrac12(\\delta_{\\sqrt y}+\\delta_{-\\sqrt y})\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "pb05.kallenberg.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Z\\)에서 \\(K(n,\\cdot)=\\delta_{n+1}\\)이다. 불변 측도에 관한 옳은 설명은?",
    "why": "불변성은 모든 한원소 질량이 같음을 뜻한다. 양의 공통 질량은 총질량 무한대를 주므로 불변 확률은 없지만 계수측도는 불변이다.",
    "choices": [
      "유일한 불변 확률이 존재한다",
      "계수측도는 불변이나 불변 확률은 없다",
      "계수측도는 불변이 아니다",
      "모든 확률측도가 불변이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "pb05.kallenberg.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 상태공간의 모든 상태에 양의 질량을 주는 확률분포를 \\(\\pi\\)라 하자. 전이핵 \\(K,L\\)이 각각 \\(\\pi\\)에 대해 가역적일 때 합성 \\(KL\\)도 \\(\\pi\\)에 대해 가역적일 필요충분조건은?",
    "why": "가역성은 \\(L^2(\\pi)\\)에서 자기수반인 것과 동치이다. \\(K,L\\)이 자기수반이므로 \\((KL)^*=LK\\)이고, 따라서 \\(KL\\)이 가역인 것과 \\(KL=LK\\)는 동치이다.",
    "choices": [
      "\\(K=L\\)일 때에만",
      "한 핵이 항등핵인 경우를 제외하면 불가능하다",
      "\\(KL=LK\\)일 때에만",
      "\\(KL\\ne LK\\)여도 항상"
    ],
    "answerIndex": 2
  },
  {
    "id": "pb05.kallenberg.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 상태 0, 1의 전이행렬이 \\(K=\\begin{pmatrix}3/4&1/4\\\\1/2&1/2\\end{pmatrix}\\)이다. 정상 상태에서 \\(24P(X_0=1,X_2=0)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "균형식으로 \\(\\pi_1=1/3\\)이고 \\(K^2(1,0)=3/8+1/4=5/8\\)이다. 따라서 \\(24(1/3)(5/8)=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("kallenberg",3,["pb05.kallenberg.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "pb05.kallenberg.ch02.q01",
  "pb05.kallenberg.ch02.q02",
  "pb05.kallenberg.ch02.q03",
  "pb05.kallenberg.ch02.q04",
  "pb05.kallenberg.ch02.q05",
  "pb05.kallenberg.ch02.q06",
  "pb05.kallenberg.ch02.q07",
  "pb05.kallenberg.ch02.q08",
  "pb05.kallenberg.ch02.q09",
  "pb05.kallenberg.ch03.q01",
  "pb05.kallenberg.ch03.q02",
  "pb05.kallenberg.ch03.q03",
  "pb05.kallenberg.ch03.q04",
  "pb05.kallenberg.ch03.q05",
  "pb05.kallenberg.ch03.q06",
  "pb05.kallenberg.ch03.q07",
  "pb05.kallenberg.ch03.q08",
  "pb05.kallenberg.ch03.q09"
] });
