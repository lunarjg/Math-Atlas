// Original bilingual chapter battles for donaldson.
'use strict';
MA.challenge.registerTopic("rs03.donaldson.ch13",[
  {
    "id": "rs03.donaldson.ch13.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "종수 0인 콤팩트 연결 리만 곡면들의 쌍정칙 동치류를 분류하는 거친 모듈라이 공간은?",
    "why": "모든 그러한 곡면은 리만 구면과 쌍정칙이다.",
    "choices": [
      "한 점",
      "복소 직선",
      "복소 원판",
      "두 점"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs03.donaldson.ch13.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "종수 4인 매끄러운 콤팩트 리만 곡면의 국소 모듈라이 복소 차원은? 답은 정수로 입력하라.",
    "why": "\\(3g-3=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "rs03.donaldson.ch13.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 토러스 \\(\\mathbb C/(\\mathbb Z+i\\mathbb Z)\\)에서 원점을 고정하는 정칙 자동동형은?",
    "why": "\\(i\\)를 곱하면 격자가 보존되고 역은 \\(-i\\)를 곱하는 사상이다. 나머지는 원점을 고정하지 않거나, 단사가 아니거나, 반정칙이다.",
    "choices": [
      "\\(z\\mapsto z+1/2\\)",
      "\\(z\\mapsto iz\\)",
      "\\(z\\mapsto 2z\\)",
      "\\(z\\mapsto\\bar z\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs03.donaldson.ch13.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "종수 1인 모든 콤팩트 리만 곡면은 서로 쌍정칙이다.",
    "why": "\\(\\tau=i\\)와 \\(\\tau=e^{\\pi i/3}\\)에서 얻는 복소 토러스의 \\(j\\)-불변량은 각각 \\(1728\\)과 \\(0\\)으로 다르다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs03.donaldson.ch13.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 리만 곡면 \\(X\\)의 복소 구조의 일차 변형을 분류하는 표준 코호몰로지 공간은?",
    "why": "Kodaira–Spencer 변형 공간은 \\(H^1(X,T_X)\\)이다.",
    "choices": [
      "\\(H^0(X,\\mathcal O_X)\\)",
      "\\(H^0(X,T_X)\\)",
      "\\(H^1(X,T_X)\\)",
      "\\(H^2(X,\\mathcal O_X)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs03.donaldson.ch13.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 3인 콤팩트 리만 곡면 \\(X\\)에서 \\(T_X\\)의 Euler 특성 \\(h^0(T_X)-h^1(T_X)\\)은? 답은 정수로 입력하라.",
    "why": "\\(\\deg T_X=2-2g=-4\\)이므로 Riemann–Roch에 의해 \\(-4+1-3=-6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-6"
    }
  },
  {
    "id": "rs03.donaldson.ch13.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 \\(g\\ge2\\)인 콤팩트 리만 곡면의 변형에 관한 옳은 설명은?",
    "why": "곡선에서는 \\(H^2(X,T_X)=0\\)이므로 변형은 비장애적이다. 유한 자동동형군은 여전히 존재할 수 있다.",
    "choices": [
      "모든 자동동형은 항등이다",
      "모든 일차 변형은 자명하다",
      "모든 곡면의 모듈라이 점은 매끄럽지 않다",
      "국소 변형은 비장애적이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs03.donaldson.ch13.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 2인 콤팩트 리만 곡면에서 서로 다른 순서 있는 표지점 4개도 함께 변형할 때 국소 모듈라이의 복소 차원은? 답은 정수로 입력하라.",
    "why": "곡면의 변형 차원은 \\(3g-3=3\\)이고 각 표지점이 한 복소 차원을 더하므로 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "rs03.donaldson.ch13.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 2인 콤팩트 리만 곡면의 유한 자동동형군이 국소 보편 변형 기저에 작용한다. 국소 거친 모듈라이를 설명하는 올바른 방법은?",
    "why": "동형인 변형들을 식별하려면 유한군 작용에 대한 몫을 취한다.",
    "choices": [
      "자동동형군의 차원만큼 차원을 더한다",
      "변형 기저를 유한군 작용으로 나눈다",
      "변형 기저를 한 점으로 축소한다",
      "자동동형군 자체를 변형 기저로 삼는다"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("donaldson",13,["rs03.donaldson.ch13"]);
MA.challenge.registerTopic("rs03.donaldson.ch14",[
  {
    "id": "rs03.donaldson.ch14.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "콤팩트 연결 리만 곡면 사이의 비상수 정칙 사상 \\(f:X\\to Y\\)와 \\(g:Y\\to Z\\)가 각각 차수 \\(d\\)와 \\(e\\)를 가질 때, 합성 사상의 차수를 항상 구하는 공식은?",
    "why": "\\(g\\)의 분기값과 \\(f\\)의 분기값들의 \\(g\\)에 의한 상을 피하면, \\(Z\\)의 한 점 위에 \\(Y\\)의 점 \\(e\\)개가 있고 그 각각 위에 \\(X\\)의 점 \\(d\\)개가 있다.",
    "choices": [
      "\\(d+e\\)",
      "\\(\\max(d,e)\\)",
      "\\(de\\)",
      "\\(d^e\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs03.donaldson.ch14.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "종수 3인 콤팩트 리만 곡면에서 리만 구면으로 가는 차수 2 정칙 사상의 총 분기 차수 \\(\\sum_p(e_p-1)\\)는? 답은 정수로 입력하라.",
    "why": "Hurwitz 공식에서 \\(4=-4+R\\)이므로 \\(R=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "rs03.donaldson.ch14.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 토러스 \\(E=\\mathbb C/\\Lambda\\)의 사상 \\(z\\mapsto 3z\\)의 차수는?",
    "why": "핵은 \\((\\frac13\\Lambda)/\\Lambda\\)이고 원소가 9개이다.",
    "choices": [
      "1",
      "3",
      "6",
      "9"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs03.donaldson.ch14.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "리만 구면에서 종수 1인 콤팩트 리만 곡면으로 가는 모든 정칙 사상은 상수이다.",
    "why": "비상수라면 Hurwitz 공식에서 \\(-2=R\\ge0\\)이라는 모순이 생긴다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs03.donaldson.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "국소 좌표에서 정칙 사상이 \\(w=z^5\\)일 때 원점의 분기 기여도는?",
    "why": "국소 차수는 5이고 기여도는 \\(5-1=4\\)이다.",
    "choices": [
      "3",
      "4",
      "5",
      "6"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs03.donaldson.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 연결 리만 곡면 사이의 유한 분기 정칙 피복 \\(f:X\\to Y\\)를 생각하자. 서로 다른 \\(y,z\\in Y\\)에 대해 \\(f^{-1}(y)\\)의 모든 점의 국소 차수는 2이고 \\(f^{-1}(z)\\)의 모든 점의 국소 차수는 3이다. 두 섬유에 속한 서로 다른 점이 모두 10개라면 \\(f\\)의 차수는? 답은 정수로 입력하라.",
    "why": "차수를 \\(d\\)라 하면 두 섬유의 점 수는 각각 \\(d/2\\)와 \\(d/3\\)이다. 따라서 \\(d/2+d/3=10\\), 즉 \\(d=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "rs03.donaldson.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "고정된 콤팩트 리만 곡면 \\(X,Y\\) 사이의 비상수 정칙 사상 \\(f:X\\to Y\\)를 생각하자. \\(Y\\)의 종수가 2일 때 사상의 일차 변형 공간은?",
    "why": "사상의 일차 변형은 \\(H^0(X,f^*T_Y)\\)이며 이 선다발의 차수는 \\(-2\\deg f<0\\)이므로 영공간이다.",
    "choices": [
      "영공간",
      "\\(H^1(X,T_X)\\)",
      "\\(H^0(Y,K_Y)\\)",
      "항상 복소 1차원"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs03.donaldson.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 5인 콤팩트 연결 리만 곡면에서 종수 2인 곡면으로 가는 차수 3 정칙 사상이 있다. 모든 분기점의 국소 차수가 2라면 원천 곡면의 분기점은 몇 개인가? 답은 정수로 입력하라.",
    "why": "\\(8=3\\cdot2+R\\)이므로 \\(R=2\\)이다. 각 점의 기여도가 1이므로 두 점이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "rs03.donaldson.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "고정된 리만 구면으로 가는 차수 2 정칙 피복이 서로 다른 분기값 6개를 갖는다. 원천 곡면의 쌍정칙 유형만 기록하고 표적의 좌표는 잊는다. 이 피복족의 모듈라이 복소 차원은?",
    "why": "분기값의 배치는 6차원이고 Möbius 군의 차원 3을 뺀다. Hurwitz 공식으로 원천은 종수 2이며 초타원 사상은 표적 자동동형을 제외하고 유일하다.",
    "choices": [
      "0",
      "2",
      "3",
      "6"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("donaldson",14,["rs03.donaldson.ch14"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rs03.donaldson.ch13.q01",
  "rs03.donaldson.ch13.q02",
  "rs03.donaldson.ch13.q03",
  "rs03.donaldson.ch13.q04",
  "rs03.donaldson.ch13.q05",
  "rs03.donaldson.ch13.q06",
  "rs03.donaldson.ch13.q07",
  "rs03.donaldson.ch13.q08",
  "rs03.donaldson.ch13.q09",
  "rs03.donaldson.ch14.q01",
  "rs03.donaldson.ch14.q02",
  "rs03.donaldson.ch14.q03",
  "rs03.donaldson.ch14.q04",
  "rs03.donaldson.ch14.q05",
  "rs03.donaldson.ch14.q06",
  "rs03.donaldson.ch14.q07",
  "rs03.donaldson.ch14.q08",
  "rs03.donaldson.ch14.q09"
] });
