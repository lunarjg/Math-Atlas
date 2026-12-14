// Original bilingual chapter battles for lax-fa.
'use strict';
MA.challenge.registerTopic("fa04.lax.ch13",[
  {
    "id": "fa04.lax.ch13.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 벡터공간에서 반노름의 열린 단위공이 반드시 갖는 성질은?",
    "why": "삼각부등식과 절대동차성으로 볼록성과 균형성이 성립한다.",
    "choices": [
      "콤팩트성",
      "볼록성과 균형성",
      "유계성(모든 국소 볼록 위상에서)",
      "원점만 포함"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa04.lax.ch13.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^2\\)에 반노름 \\(p(x,y)=|x|\\)만으로 생성한 위상에서 연속 선형함수는?",
    "why": "연속 함수는 \\(\\ker p\\)에서 사라져야 한다. 첫 좌표 함수는 실제로 연속이다.",
    "choices": [
      "\\(y\\)",
      "\\(x+y\\)",
      "\\(2x\\)",
      "\\(x-y\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa04.lax.ch13.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Hausdorff 국소 볼록 실수 공간의 비어 있지 않은 콤팩트 볼록집합에 Krein–Milman 정리가 보장하는 것은?",
    "why": "집합은 극점들의 닫힌 볼록껍질이다.",
    "choices": [
      "극점들의 닫힌 볼록껍질과 일치",
      "극점 집합이 항상 닫힘",
      "극점이 유한 개",
      "모든 점이 노출점"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa04.lax.ch13.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^5\\)에서 \\(p(x)=|x_1|+|x_3|\\)의 영공간 차원은? 답은 정수로 입력하라.",
    "why": "두 독립 좌표가 0이어야 하므로 차원은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "fa04.lax.ch13.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^4\\)에서 \\(p(x)=|x_1+x_2|\\), \\(q(x)=|x_2+x_3|\\)가 생성하는 위상의 Hausdorff 몫 차원은? 답은 정수로 입력하라.",
    "why": "공통 영공간은 독립인 두 선형 조건으로 정의되므로 몫 차원은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "fa04.lax.ch13.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^{\\mathbb N}\\)에 곱위상을 주고 \\(K=[0,1]^{\\mathbb N}\\)라 하자. 모든 연속 선형함수에 대한 설명으로 옳은 것은?",
    "why": "연속성은 유한 좌표 밖의 모든 방향에서 함수가 사라짐을 뜻한다. 따라서 최대점에서 나머지 좌표를 자유롭게 바꿀 수 있다.",
    "choices": [
      "모든 극점을 노출할 수 있다",
      "어떤 함수는 최대값을 갖지 않는다",
      "모든 비영 함수의 최대점은 유일하다",
      "어떤 함수도 유일한 최대점을 갖지 않는다"
    ],
    "answerIndex": 3
  },
  {
    "id": "fa04.lax.ch13.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(c_0\\)의 닫힌 단위공에 약위상을 주었다. 옳은 설명은?",
    "why": "각 수열에는 절댓값이 1보다 작은 좌표가 있어 그 좌표를 양방향으로 섭동할 수 있다. 극점이 없으므로 Krein–Milman에 의해 약콤팩트하지 않다.",
    "choices": [
      "약콤팩트이고 극점이 있다",
      "약콤팩트하지 않고 극점이 없다",
      "약콤팩트이고 극점이 없다",
      "약닫힌 집합이 아니다"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa04.lax.ch13.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=[-1,1]^6\\)에 \\(p(x)=|x_1+x_2|+|x_3-x_4|\\)가 생성하는 위상을 준다. 주변 공간의 Hausdorff 몫에서 \\(K\\)의 상의 극점 개수는? 답은 정수로 입력하라.",
    "why": "몫은 두 좌표 합과 차로 식별되고 상은 독립적으로 모든 값을 취하는 정사각형이다. 꼭짓점은 4개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "fa04.lax.ch13.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Hausdorff 국소 볼록 공간의 비어 있지 않은 콤팩트 볼록집합에서 연속 선형함수의 최대점이 유일하지 않더라도 최대점 중 극점이 존재한다.",
    "why": "최대점 집합은 비어 있지 않은 콤팩트 면이다. Krein–Milman으로 그 면의 극점이 존재하며 면의 극점은 원래 집합의 극점이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("lax-fa",13,["fa04.lax.ch13"]);
MA.challenge.registerTopic("fa04.lax.ch14",[
  {
    "id": "fa04.lax.ch14.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 \\(\\ell^1_3\\) 단위공의 극점은?",
    "why": "단위공은 부호 있는 표준기저의 볼록껍질이며 각각은 해당 부호의 좌표 함수로 노출된다.",
    "choices": [
      "\\((\\pm1,\\pm1,\\pm1)\\)",
      "\\(0\\)",
      "\\(\\pm e_1,\\pm e_2,\\pm e_3\\)",
      "\\((1/3,1/3,1/3)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa04.lax.ch14.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "영이 아닌 실수 Hilbert 공간의 닫힌 단위공에서 노출점의 집합은?",
    "why": "단위벡터는 자신과의 내적으로 유일하게 최대화된다. 내부점은 극점이 아니다(영차원 공간은 제외).",
    "choices": [
      "단위구면",
      "원점만",
      "열린 단위공",
      "공집합"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa04.lax.ch14.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C([0,1],\\mathbb R)\\)의 닫힌 단위공에서 극점은?",
    "why": "절댓값이 1보다 작은 점이 있으면 그 근방에서 작은 연속 범프 함수로 양방향 섭동할 수 있다. 절댓값이 항상 1이면 연결성으로 상수이다.",
    "choices": [
      "모든 노름 1 함수",
      "상수 함수 \\(1,-1\\)",
      "모든 단조 함수",
      "영함수"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa04.lax.ch14.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\{x\\in\\mathbb R^7:x_i\\ge0,\\ \\sum_i x_i=1\\}\\)의 극점 개수는? 답은 정수로 입력하라.",
    "why": "표준기저가 정확히 극점이므로 7개이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "fa04.lax.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 대칭 양의 준정부호 \\(4\\times4\\) 행렬 중 대각합이 1인 집합의 극점은 모두 같은 랭크를 갖는다. 그 랭크는? 답은 정수로 입력하라.",
    "why": "스펙트럼 분해로 랭크가 2 이상이면 비자명한 볼록결합이다. 랭크 1이면 양의 준정부호 분해의 각 항의 상이 같은 직선에 포함되고 대각합으로 동일성이 강제된다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "fa04.lax.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K\\)를 닫힌 단위원판과 점 \\((2,0)\\)의 볼록껍질이라 하자. \\(u=(1/2,\\sqrt3/2)\\)는 어떤 점인가?",
    "why": "원판의 유일한 접선이 추가 점도 지나므로 지지면은 선분이다. 그 끝점인 u는 극점이지만 다른 지지선이 없어 노출되지 않는다.",
    "choices": [
      "극점도 노출점도 아님",
      "노출점이지만 극점은 아님",
      "극점이며 노출점",
      "극점이지만 노출점은 아님"
    ],
    "answerIndex": 3
  },
  {
    "id": "fa04.lax.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K\\)를 \\([0,1]\\) 위 Borel 확률측도들의 집합으로 하고 연속함수에 대한 적분으로 생성되는 약위상을 준다. 옳은 것은?",
    "why": "Dirac 측도만 극점이다. Dirac이 아닌 측도는 질량이 0과 1 사이인 Borel 집합으로 제한하여 분해된다. 각 Dirac은 음의 거리 함수 적분으로 노출된다.",
    "choices": [
      "모든 극점이 노출점이다",
      "Lebesgue 확률측도가 극점이다",
      "극점 집합은 공집합이다",
      "두 서로 다른 Dirac 측도의 평균은 극점이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa04.lax.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=\\{x\\in[0,1]^5:\\sum_i x_i=2\\}\\)의 극점 개수는? 답은 정수로 입력하라.",
    "why": "분수 좌표가 있으면 정수 합 조건으로 적어도 두 개가 있어 반대 방향으로 섭동 가능하다. 따라서 정확히 두 좌표가 1인 벡터만 극점이며 10개이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "fa04.lax.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(L^1([0,1])\\) (Lebesgue 측도)의 닫힌 단위공은 극점이 없다.",
    "why": "내부점은 극점이 아니다. 노름 1 함수는 절댓값 적분이 각각 1/2인 두 가측 부분으로 나눌 수 있다(비원자성). 각 제한을 두 배 한 서로 다른 단위벡터의 평균이 원래 함수이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("lax-fa",14,["fa04.lax.ch14"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fa04.lax.ch13.q01",
  "fa04.lax.ch13.q02",
  "fa04.lax.ch13.q03",
  "fa04.lax.ch13.q04",
  "fa04.lax.ch13.q05",
  "fa04.lax.ch13.q06",
  "fa04.lax.ch13.q07",
  "fa04.lax.ch13.q08",
  "fa04.lax.ch13.q09",
  "fa04.lax.ch14.q01",
  "fa04.lax.ch14.q02",
  "fa04.lax.ch14.q03",
  "fa04.lax.ch14.q04",
  "fa04.lax.ch14.q05",
  "fa04.lax.ch14.q06",
  "fa04.lax.ch14.q07",
  "fa04.lax.ch14.q08",
  "fa04.lax.ch14.q09"
] });
