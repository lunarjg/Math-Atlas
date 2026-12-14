// Original bilingual chapter battles for hirsch.
'use strict';
MA.challenge.registerTopic("dt15.hirsch.ch02",[
  {
    "id": "dt15.hirsch.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(C^1([0,1],\\mathbb R)\\)에서 표준 \\(C^1\\) 노름은?",
    "why": "함수와 일차 도함수의 균등 노름을 합한다.",
    "choices": [
      "\\(\\|f\\|_\\infty\\)",
      "\\(\\|f\\|_\\infty+\\|f\\prime\\|_\\infty\\)",
      "\\(\\|f\\prime\\|_\\infty\\)",
      "\\(|f(0)|\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt15.hirsch.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f_n(x)=x^n\\)을 \\([0,1)\\)에서 생각하자. 약한 \\(C^1\\) 위상에서 극한은?",
    "why": "각 콤팩트 집합은 \\([0,a]\\), \\(a<1\\)에 포함되고 함수와 도함수 모두 균등하게 0으로 수렴한다.",
    "choices": [
      "영함수",
      "상수 1",
      "항등함수",
      "극한 없음"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt15.hirsch.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 다양체 \\(M\\)에서 매끄러운 몰입 \\(f:M\\to N\\)의 충분히 작은 \\(C^1\\) 섭동에 반드시 유지되는 성질은?",
    "why": "미분의 단사성은 열린 조건이며 콤팩트성으로 유한 개의 국소 조건이면 충분하다.",
    "choices": [
      "전사성",
      "전역 단사성",
      "몰입성",
      "상수 사상이라는 성질"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt15.hirsch.ch02.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\([0,1]\\)에서 \\(f(x)=x^2\\), \\(g(x)=2x-x^2\\)이다. \\(\\|h\\|_{C^1}=\\sup|h|+\\sup|h^\\prime|\\)를 사용하여 \\(2\\|f-g\\|_{C^1}\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(f-g=2x(x-1)\\)의 절댓값 최댓값은 \\(x=1/2\\)에서 \\(1/2\\)이다. 도함수 \\(4x-2\\)의 절댓값 최댓값은 양 끝점에서 \\(2\\)이다. 따라서 \\(2\\|f-g\\|_{C^1}=2(1/2+2)=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "dt15.hirsch.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(x,y)=(x^2+y,xy)\\)의 원점에서의 1-제트에 포함된 미분 행렬의 계수를 구하라. 답은 정수로 입력하라.",
    "why": "첫 행은 (0,1), 둘째 행은 (0,0)이므로 계수는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "dt15.hirsch.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f_n(x)=x+x^2/n\\)을 실수 전체에서 생각하자. 약한 \\(C^1\\) 수렴과 몰입성에 관한 옳은 진술은?",
    "why": "콤팩트 집합에서 항등함수로 수렴하지만 \\(x=-n/2\\)에서 도함수가 0이다.",
    "choices": [
      "수렴하지 않는다",
      "강한 위상에서도 수렴한다",
      "모든 항이 몰입이다",
      "약하게 수렴하지만 어느 항도 몰입이 아니다"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt15.hirsch.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 매끄러운 실함수를 정의역이 \\(\\mathbb R\\)인 함수로 본다. 양의 연속 함수 \\(\\varepsilon\\)마다 \\(|g(x)-f(x)|<\\varepsilon(x)\\)가 모든 \\(x\\)에서 성립한다는 조건을 강한 \\(C^0\\) 위상에서 \\(f\\)의 기본 근방으로 사용한다. 평행이동족 \\(T_t(x)=x+t\\)에 대해 옳은 것은?",
    "why": "\\(|T_t(x)-T_0(x)|=|t|\\)이므로 매개변수 \\(t\\)에서 약한 \\(C^0\\) 위상으로의 사상은 연속이다. 그러나 \\(\\varepsilon(x)=e^{-x^2}\\)로 정한 강한 근방에는 \\(T_0\\)만 속하므로 강한 위상으로의 사상은 \\(t=0\\)에서 연속이 아니다.",
    "choices": [
      "강한 \\(C^0\\) 위상에서만 \\(t=0\\)에서 연속이다.",
      "약한 \\(C^0\\) 위상에서는 연속이지만 강한 \\(C^0\\) 위상에서는 \\(t=0\\)에서 불연속이다.",
      "두 위상 모두에서 \\(t=0\\)에서 불연속이다.",
      "두 위상 모두에서 \\(t=0\\)에서 연속이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "dt15.hirsch.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(\\theta)=\\cos(3\\theta)\\)를 원 위의 함수라 하자. \\(f\\)와 같아도 되는 매끄러운 함수 \\(g\\) 중 \\(\\sup_{\\theta}|g(\\theta)-f(\\theta)|<1/2\\)를 만족하는 함수들의 임계점 개수는 최소 몇 개인가? 답은 정수로 입력하라.",
    "why": "\\(f\\)의 여섯 교대 극대점과 극소점에서 \\(g\\)의 값은 \\(1/2\\)보다 크거나 \\(-1/2\\)보다 작기를 번갈아 한다. 각 인접한 낮은 표본점 사이에 \\(g\\)의 내부 최댓점이 하나 이상 있고, 마찬가지로 인접한 높은 표본점 사이에 내부 최솟점이 하나 이상 있다. 세 최댓점은 서로 다르고 세 최솟점도 서로 다르며, 최대와 최소의 값 범위도 겹치지 않는다. \\(g=f\\)가 여섯 개를 달성한다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dt15.hirsch.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 다양체에서 매끄러운 함수열이 \\(C^1\\) 위상으로 Morse 함수에 수렴하면 결국 모든 항이 Morse 함수이다.",
    "why": "거짓. 원 위 Morse 함수의 극값 근처에서 폭이 줄어드는 매끄러운 절단함수로 함수를 상수화할 수 있다. 함수 차이는 폭의 제곱 차수, 일차 도함수 차이는 폭 차수이지만 평탄 구간의 임계점은 퇴화한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("hirsch",2,["dt15.hirsch.ch02"]);
MA.challenge.registerTopic("dt15.hirsch.ch09",[
  {
    "id": "dt15.hirsch.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 연결 가향 곡면의 종수가 2일 때 그 곡면은 무엇인가?",
    "why": "가향 곡면 분류에 따라 두 토러스의 연결합이다.",
    "choices": [
      "두 토러스의 연결합",
      "클라인 병",
      "구면",
      "사영평면"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt15.hirsch.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "육각형의 경계를 한 방향으로 읽었을 때 변의 단어가 \\(aabbcc\\)이다. 같은 글자의 두 변은 단어가 지정한 화살표 방향에 맞추어 붙인다. 얻은 닫힌 곡면은 무엇인가?",
    "why": "연속해서 같은 방향으로 나타나는 변 쌍 하나가 사영평면 연결합의 한 성분을 나타낸다. 단어 \\(aa\\,bb\\,cc\\)는 세 개의 교차모자를 갖는 표준 다각형 표현이므로 닫힌 비유향 종수 \\(3\\) 곡면이다.",
    "choices": [
      "유향 종수 3 곡면",
      "Klein 병",
      "비유향 종수 3 곡면",
      "유향 종수 2 곡면"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt15.hirsch.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 연결 곡면 중 기본군이 자명한 것은?",
    "why": "곡면 분류와 각 곡면의 기본군으로부터 구면만 가능하다.",
    "choices": [
      "토러스",
      "구면",
      "클라인 병",
      "실사영평면"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt15.hirsch.ch09.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "경계가 있는 콤팩트 연결 곡면의 삼각분할에 꼭짓점 \\(8\\)개, 삼각형 \\(12\\)개, 경계 변 \\(6\\)개가 있다. Euler 특성을 구하라. 답은 정수로 입력하라.",
    "why": "삼각형과 변의 접합 횟수는 \\(3\\cdot12=36\\)이다. 내부 변은 두 번, 경계 변은 한 번 세므로 전체 변은 \\((36+6)/2=21\\)개이다. Euler 특성은 \\(8-21+12=-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "dt15.hirsch.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb{RP}^2\\)의 연결합 다섯 개로 이루어진 닫힌 곡면의 첫째 유리 Betti 수는? 답은 정수로 입력하라.",
    "why": "오일러 지표는 −3이고 비가향이므로 \\(b_2=0\\), \\(b_0=1\\)이다. 따라서 \\(b_1=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "dt15.hirsch.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 2인 닫힌 가향 곡면에서 비분리 단순 닫힌 곡선을 따라 자른 뒤 두 경계를 원판으로 막는다. 결과는?",
    "why": "절단은 연결성과 오일러 지표 −2를 유지한다. 원판 두 개를 붙이면 지표 0인 닫힌 연결 가향 곡면이 된다.",
    "choices": [
      "구면",
      "클라인 병",
      "종수 2 곡면",
      "토러스"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt15.hirsch.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 개의 뫼비우스 띠를 경계 원 전체를 따라 미분동형으로 붙인다. 결과의 미분동형 유형은?",
    "why": "결과는 닫힌 연결 비가향 곡면이며 오일러 지표는 0+0−0=0이다. 따라서 클라인 병이다.",
    "choices": [
      "클라인 병",
      "토러스",
      "구면",
      "실사영평면"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt15.hirsch.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "비가향 종수 4이고 경계 성분이 3개인 콤팩트 연결 곡면의 방향 이중 덮개의 가향 종수를 구하라. 답은 정수로 입력하라.",
    "why": "원래 지표는 2−4−3=−5이다. 방향 덮개는 연결이고 각 경계는 두 원으로 올라가므로 지표 −10, 경계 6개이다. 2−2g−6=−10에서 g=3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dt15.hirsch.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 연결 곡면 두 개의 오일러 지표와 경계 성분 개수가 같으면 두 곡면은 미분동형이다.",
    "why": "거짓. 닫힌 가향 종수 2 곡면과 닫힌 비가향 종수 4 곡면은 모두 지표 −2이지만 방향성이 다르다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("hirsch",9,["dt15.hirsch.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "dt15.hirsch.ch02.q01",
  "dt15.hirsch.ch02.q02",
  "dt15.hirsch.ch02.q03",
  "dt15.hirsch.ch02.q04",
  "dt15.hirsch.ch02.q05",
  "dt15.hirsch.ch02.q06",
  "dt15.hirsch.ch02.q07",
  "dt15.hirsch.ch02.q08",
  "dt15.hirsch.ch02.q09",
  "dt15.hirsch.ch09.q01",
  "dt15.hirsch.ch09.q02",
  "dt15.hirsch.ch09.q03",
  "dt15.hirsch.ch09.q04",
  "dt15.hirsch.ch09.q05",
  "dt15.hirsch.ch09.q06",
  "dt15.hirsch.ch09.q07",
  "dt15.hirsch.ch09.q08",
  "dt15.hirsch.ch09.q09"
] });
