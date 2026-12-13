// Original bilingual chapter battles for cohn-measure.
'use strict';
MA.challenge.registerTopic("me16.cohn.ch08",[
  {
    "id": "me16.cohn.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유리수 집합에 통상적인 부분공간 위상을 주자. 어떤 설명이 옳은가?",
    "why": "가산이고 고립점이 없어 각 한원소 집합이 nowhere dense이다. Baire 정리에 의해 완비 거리화할 수 없다.",
    "choices": [
      "콤팩트이다",
      "분리가능하지만 Polish가 아니다",
      "Polish이다",
      "분리가능하지 않다"
    ],
    "answerIndex": 1
  },
  {
    "id": "me16.cohn.ch08.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수의 열린 구간 \\((0,1)\\)에 대해 완비이며 통상 위상을 유도하는 거리는?",
    "why": "로그 오즈 함수는 실수 전체로의 위상동형이다. 그 함수로 실수의 완비 거리를 당겨오면 된다.",
    "choices": [
      "\\(|x-y|\\)",
      "\\(|x^2-y^2|\\)",
      "\\(|\\log(x/(1-x))-\\log(y/(1-y))|\\)",
      "\\(|\\arctan x-\\arctan y|\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "me16.cohn.ch08.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "이산 공간 \\(X=\\{0,1,2\\}\\)의 가산 무한 곱에서, 처음 네 좌표를 각각 한 값으로 지정하여 얻을 수 있는 서로 다른 원통집합은 몇 개인가? 답은 정수로 입력하라.",
    "why": "각 좌표에 세 가지 선택이 있으므로 \\(3^4=81\\)이다.",
    "written": {
      "type": "integer",
      "expected": "81"
    }
  },
  {
    "id": "me16.cohn.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 집합 \\(F=\\{(x,y)\\in\\mathbb R^2:xy=1\\}\\)의 첫 좌표 사영은?",
    "why": "\\(x\\ne0\\)이면 \\(y=1/x\\)가 존재하고, 0에서는 불가능하다.",
    "choices": [
      "\\(\\mathbb R\\setminus\\{0\\}\\)",
      "\\(\\mathbb R\\)",
      "\\([0,\\infty)\\)",
      "\\(\\{1\\}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "me16.cohn.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Polish 공간의 해석집합은 모든 유한 Borel 측도의 완비화에서 가측이다.",
    "why": "해석집합의 보편가측성 정리이다. Borel 집합일 필요는 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "me16.cohn.ch08.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Polish 공간 \\(X,Y,Z\\)와 Borel 집합 \\(B\\subset X\\times Y\\), \\(C\\subset X\\times Z\\)가 있다. 모든 \\(x\\in X\\)가 \\(B\\) 또는 \\(C\\) 중 정확히 한 곳에서 첫 좌표로 나타난다. \\(A=\\pi_X(B)\\)에 대하여 반드시 무엇이 성립하는가?",
    "why": "두 사영은 해석집합이며, 가정에 의해 하나는 다른 하나의 여집합이다. 따라서 Souslin 정리에 의해 \\(A\\)는 Borel이다.",
    "choices": [
      "\\(A\\)는 닫혀 있다",
      "\\(A\\)는 콤팩트이다",
      "\\(B\\)는 닫혀 있다",
      "\\(A\\)는 Borel이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "me16.cohn.ch08.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X=\\{0,1\\}^6\\), \\(Y=\\{0,1\\}^{\\mathbb N}\\)이다. 관계 \\(F\\subset X\\times Y\\)는 \\(\\sum_{i=1}^6 x_i=3\\)이고, \\(y_1=0\\)일 때는 \\(\\sum_{i=1}^4 x_i=2\\), \\(y_1=1\\)일 때는 \\(\\sum_{i=3}^6 x_i=2\\)인 쌍으로 이루어진다. \\(\\pi_X(F)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "각 증인 유형은 \\(\\binom42\\binom21=12\\)개를 허용한다. 두 유형을 모두 허용하려면 두 네 좌표 블록의 겹친 부분에 1이 하나 있어야 하므로, 세 연속 좌표쌍 각각에 1이 하나씩 있다. 교집합은 \\(2^3=8\\)개이므로 답은 \\(12+12-8=16\\)이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "me16.cohn.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Polish 공간 \\(X\\)와 콤팩트 거리공간 \\(K\\)에 대해 닫힌 \\(F\\subset X\\times K\\)를 사영한다. 사영이 닫혀 있음을 보이는 올바른 논증은?",
    "why": "사영 안의 수렴열에 대해 증인을 하나씩 택한다. 콤팩트성으로 증인의 수렴 부분열을 얻고 닫힘을 적용한다.",
    "choices": [
      "연속 사상은 항상 닫힌 사상이다",
      "증인열의 수렴 부분열을 택해 극한 쌍에 닫힘을 적용한다",
      "모든 해석집합은 닫혀 있다",
      "모든 증인열 자체가 수렴한다"
    ],
    "answerIndex": 1
  },
  {
    "id": "me16.cohn.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "해석집합 \\(A\\subset[0,1]\\)의 Lebesgue 외측측도는 \\(9/16\\)이며, \\(A\\cap[0,1/2]\\)의 외측측도는 \\(1/4\\)이다. \\(A\\)의 왼쪽 부분은 그대로 두고 오른쪽 부분 \\(A\\cap(1/2,1]\\)을 \\(x\\mapsto 2x+1\\)로 옮겨 합집합 \\(D\\)를 만든다. 완비 Lebesgue 측도에 대해 \\(16\\lambda(D)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\([0,1]\\)의 해석집합은 유한 Borel Lebesgue 측도의 완비화에서 가측이므로, 두 부분의 측도는 각각 \\(1/4\\), \\(9/16-1/4=5/16\\)이다. 오른쪽 부분은 두 배로 늘어나고 왼쪽 부분과 겹치지 않으므로 \\(16\\lambda(D)=16(1/4+2\\cdot5/16)=14\\)이다.",
    "written": {
      "type": "integer",
      "expected": "14"
    }
  }
]);
MA.challenge.assignTopics("cohn-measure",8,["me16.cohn.ch08"]);
MA.challenge.registerTopic("me16.cohn.ch10",[
  {
    "id": "me16.cohn.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "독립인 두 주사위가 각각 1부터 6까지 균등하다. 합이 4라는 조건 아래 첫 주사위가 1일 확률은?",
    "why": "가능한 순서쌍은 \\((1,3)\\), \\((2,2)\\), \\((3,1)\\)로 동일 확률이다.",
    "choices": [
      "\\(1/6\\)",
      "\\(1/2\\)",
      "\\(1/3\\)",
      "\\(1/4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "me16.cohn.ch10.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "독립인 Bernoulli 변수 8개의 성공확률이 각각 \\(1/4\\)이다. 성공 횟수의 분산에 8을 곱한 값은? 답은 정수로 입력하라.",
    "why": "분산은 \\(8(1/4)(3/4)=3/2\\)이므로 답은 12이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "me16.cohn.ch10.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원 위 균등확률에서 반원을 나타내는 사건 \\(A\\)와 그 여사건은 독립인가?",
    "why": "교집합 확률은 0이지만 주변확률의 곱은 \\(1/4\\)이다.",
    "choices": [
      "독립이다",
      "독립이 아니다",
      "경계점 때문에 결정할 수 없다",
      "완비화 후에만 독립이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "me16.cohn.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "균등한 \\(U\\in[0,1]\\)에 대해 \\(X=\\mathbf1_{\\{U<1/3\\}}\\)이다. \\(X\\)의 분포는?",
    "why": "1의 역상 길이는 \\(1/3\\)이고 0의 역상 길이는 \\(2/3\\)이다.",
    "choices": [
      "\\((2/3)\\delta_0+(1/3)\\delta_1\\)",
      "\\((1/3)\\delta_0+(2/3)\\delta_1\\)",
      "\\(\\delta_{1/3}\\)",
      "균등분포"
    ],
    "answerIndex": 0
  },
  {
    "id": "me16.cohn.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "확률공간에서 사건열 \\(A_n\\)이 \\(\\sum_n P(A_n)<\\infty\\)를 만족하면 독립성 없이도 무한히 많은 \\(A_n\\)이 발생할 확률은 0이다.",
    "why": "첫 번째 Borel–Cantelli 보조정리는 독립성을 요구하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "me16.cohn.ch10.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "독립인 균등 비트 \\(U,V\\)에 대해 \\(W=(U+V)\\bmod 2\\)이다. 무엇이 옳은가?",
    "why": "네 등확률 결과에서 각 변수쌍은 네 값을 균등하게 취한다. 그러나 세 변수는 결정적 관계를 만족하므로 상호 독립이 아니다.",
    "choices": [
      "어떤 두 변수도 독립이 아니다",
      "세 변수는 상호 독립이다",
      "\\(W\\)는 상수이다",
      "쌍별 독립이지만 상호 독립은 아니다"
    ],
    "answerIndex": 3
  },
  {
    "id": "me16.cohn.ch10.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위 정사각형에서 두 좌표가 독립 균등이다. \\(A=\\{x<1/2\\}\\), \\(B=\\{y<x\\}\\)일 때 \\(8P(A\\mid B)\\)는? 답은 정수로 입력하라.",
    "why": "교집합 넓이는 \\(\\int_0^{1/2}x\\,dx=1/8\\)이고 \\(P(B)=1/2\\)이다. 조건부 확률은 \\(1/4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "me16.cohn.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위 정사각형의 두 균등 Borel 확률의 곱을 완비화한다. \\([0,1]\\)의 비 Lebesgue 가측 집합 \\(N\\)에 대해 \\(E=\\{0\\}\\times N\\)은 어떤 성질을 갖는가?",
    "why": "E는 Borel 영집합인 수직선에 포함되어 완비화에서 가측이다. 하지만 첫 좌표 0에서의 단면은 N이므로 Lebesgue 가측이 아니다.",
    "choices": [
      "Borel이다",
      "완비화에서 가측이지만 모든 수직 단면이 가측인 것은 아니다",
      "완비화에서도 비가측이다",
      "확률이 양수이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "me16.cohn.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "공정한 동전으로 성공확률 \\(p=1/3\\) 또는 \\(p=2/3\\)를 한 번 선택한다. 선택한 \\(p\\)를 고정하면 시행들은 독립이다. 첫 성공 시각을 \\(T\\)라 할 때 \\(45P(T\\le4\\mid T>2)\\)는? 답은 정수로 입력하라.",
    "why": "처음 두 번 실패할 가능도는 각각 \\(4/9\\), \\(1/9\\)이므로 두 모형의 조건부 확률은 \\(4/5\\), \\(1/5\\)이다. 다음 두 번 중 성공할 확률을 가중하면 \\((4/5)(5/9)+(1/5)(8/9)=28/45\\)이다.",
    "written": {
      "type": "integer",
      "expected": "28"
    }
  }
]);
MA.challenge.assignTopics("cohn-measure",10,["me16.cohn.ch10"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "me16.cohn.ch08.q01",
  "me16.cohn.ch08.q02",
  "me16.cohn.ch08.q03",
  "me16.cohn.ch08.q04",
  "me16.cohn.ch08.q05",
  "me16.cohn.ch08.q06",
  "me16.cohn.ch08.q07",
  "me16.cohn.ch08.q08",
  "me16.cohn.ch08.q09",
  "me16.cohn.ch10.q01",
  "me16.cohn.ch10.q02",
  "me16.cohn.ch10.q03",
  "me16.cohn.ch10.q04",
  "me16.cohn.ch10.q05",
  "me16.cohn.ch10.q06",
  "me16.cohn.ch10.q07",
  "me16.cohn.ch10.q08",
  "me16.cohn.ch10.q09"
] });
