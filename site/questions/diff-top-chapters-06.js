// Original bilingual chapter battles for hirsch.
'use strict';
MA.challenge.registerTopic("dt06.hirsch.ch07",[
  {
    "id": "dt06.hirsch.ch07.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "지향된 원 \\(M\\)에 대해 \\([0,1]\\times M\\)을 시간 방향 우선으로 지향한다. 경계 지향은?",
    "why": "바깥쪽 법선 우선 관례에서 아래쪽 법선은 음의 시간 방향이고 위쪽은 양의 시간 방향이다.",
    "choices": [
      "양쪽 모두 \\(M\\)",
      "아래 \\(-M\\), 위 \\(M\\)",
      "아래 \\(M\\), 위 \\(-M\\)",
      "양쪽 모두 \\(-M\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt06.hirsch.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 연결 곡면 세 개의 서로소 합을 \\(M\\)이라 하자. 곱 코보디즘 \\(M\\times[0,1]\\)의 경계 연결 성분 수는? 답은 정수로 입력하라.",
    "why": "각 성분은 양 끝에 하나씩 경계 성분을 만든다. 따라서 6개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dt06.hirsch.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 지향을 가진 닫힌 원판은 어떤 지향 코보디즘을 제공하는가?",
    "why": "원판의 유도 경계는 반시계 방향 원 하나이다.",
    "choices": [
      "두 점 사이",
      "두 원 사이",
      "공집합에서 반시계 방향 원으로",
      "공집합에서 토러스로"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt06.hirsch.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 지향 1차원 다양체의 경계에 양의 점이 7개 있다. 음의 점은 몇 개인가? 답은 정수로 입력하라.",
    "why": "각 구간 성분은 양의 끝점과 음의 끝점을 하나씩 가지며 원 성분은 경계가 없다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "dt06.hirsch.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "구면과 토러스는 서로 미분동형이 아니지만 지향 코보디즘 관계에 있다.",
    "why": "구면은 3차원 공의 경계이고 토러스는 속이 찬 토러스의 경계이다. 필요한 지향을 선택한 뒤 서로소 합을 취한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt06.hirsch.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 지향 다양체 \\(A,B,C\\) 사이의 지향 코보디즘 \\(W:A\\to B\\), \\(V:B\\to C\\)를 합성할 때 올바른 조건은?",
    "why": "공통 경계의 유도 지향은 서로 반대이다. 주어진 경계 식별과 칼라를 이용해 매끄럽게 붙인다.",
    "choices": [
      "공통 경계의 지향이 같아야 한다",
      "두 코보디즘이 곱이어야 한다",
      "공통 경계가 연결이어야 한다",
      "공통 경계의 유도 지향이 반대이고 칼라로 붙인다"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt06.hirsch.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 연결 지향 3차원 다양체 \\(W\\)의 경계가 종수 2와 4인 닫힌 지향 곡면의 서로소 합이다. \\(\\chi(W)\\)는? 답은 정수로 입력하라.",
    "why": "두 배 공간은 닫힌 지향 홀수 차원 다양체이므로 Poincaré 쌍대성에 의해 Euler 특성이 0이다. \\(2\\chi(W)=\\chi(\\partial W)= -2-6=-8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-4"
    }
  },
  {
    "id": "dt06.hirsch.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "다음 중 콤팩트 지향 5차원 다양체의 전체 경계로 실현되는 지향 4차원 다양체는? \\(P=\\mathbb{CP}^2\\)는 복소 지향을, \\(-P\\)는 반대 지향을 갖고 \\(Q=S^2\\times S^2\\)는 곱 지향을 갖는다.",
    "why": "\\(P\\sqcup(-P)\\)는 지향 원기둥의 경계이고 \\(Q\\)는 \\(S^2\\times D^3\\)의 경계다. 나머지는 각각 부호수가 \\(-2,1,2\\)이므로 지향 경계일 수 없다.",
    "choices": [
      "\\(P\\sqcup(-P)\\sqcup Q\\)",
      "\\((-P)\\sqcup(-P)\\sqcup Q\\)",
      "\\(P\\sqcup Q\\sqcup Q\\)",
      "\\(P\\sqcup P\\sqcup(-Q)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt06.hirsch.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 다양체 사이의 지향 코보디즘이 항상 곱이라는 주장에 대한 반례는?",
    "why": "바지 곡면은 원 하나에서 원 두 개로 가는 코보디즘으로 지향할 수 있다. 곱의 양 끝은 미분동형이어야 한다.",
    "choices": [
      "원과 구간의 곱",
      "바지 곡면",
      "닫힌 원의 항등 코보디즘",
      "두 원과 구간의 곱"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("hirsch",7,["dt06.hirsch.ch07"]);
MA.challenge.registerTopic("dt06.hirsch.ch08",[
  {
    "id": "dt06.hirsch.ch08.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(0\\le t\\le1\\)에서 \\(f_t(x)=x+t\\)를 실직선의 자기 사상으로 본다. 이 사상족의 성질은?",
    "why": "각 시간의 사상은 역함수가 있는 매끄러운 미분동형이고 처음은 항등이다.",
    "choices": [
      "주변 아이소토피이다",
      "연속이 아니다",
      "끝에서만 매장이다",
      "정칙 호모토피도 아니다"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt06.hirsch.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(0\\le t\\le1\\)에서 \\(f_t:S^1\\to\\mathbb R^2\\)를 \\(f_t(x)=(2+t)x\\)로 정의한다. 시간 \\(1\\)에서 영상 원의 반지름은? 답은 정수로 입력하라.",
    "why": "단위원에 양의 배율을 곱하므로 매 시간 매장이고 마지막 배율은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dt06.hirsch.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(0\\le t\\le1\\)에서 \\(f_t(x)=(1-2t)x\\)를 단위원에서 평면으로 가는 사상으로 본다. 아이소토피가 아닌 이유는?",
    "why": "\\(t=1/2\\)에서 모든 점이 원점으로 가므로 매장이 아니다.",
    "choices": [
      "끝 사상이 연속이 아니다",
      "처음 사상이 매장이 아니다",
      "중간 사상이 단사이지 않다",
      "정의역이 콤팩트하다"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt06.hirsch.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 지향 원의 미분동형 \\(g(e^{i\\theta})=e^{-i\\theta}\\)의 차수는? 답은 정수로 입력하라.",
    "why": "각도 방향을 반전하므로 기본류에 음의 부호로 작용한다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "dt06.hirsch.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매끄러운 아이소토피는 각 시간 단면이 매장인 매끄러운 호모토피이다.",
    "why": "이는 매장 사이의 매끄러운 아이소토피의 정의이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt06.hirsch.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "경계 없는 매끄러운 다양체 \\(N\\) 안의 닫힌 콤팩트 부분다양체 \\(M\\)의 매끄러운 아이소토피가 주어졌다. 확장 정리가 보장하는 것은?",
    "why": "콤팩트 부분다양체의 시간 의존 속도장을 주변으로 확장하고 콤팩트 지지를 갖도록 잘라 흐름을 적분할 수 있다.",
    "choices": [
      "모든 확장이 유일하다",
      "항등에서 시작하는 주변 아이소토피로 확장할 수 있다",
      "주변 사상은 반드시 등거리이다",
      "부분다양체의 차원이 주변과 같아야 한다"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt06.hirsch.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(h:T^3\\to T^3\\)를 \\(h([x,y,z])=[y,z,x+y]\\)로 정의한다. \\(h\\)와 항등사상의 아이소토피를 가로막는 불변량으로 \\(H_2(T^3;\\mathbb Q)\\) 위 \\(h_*-I\\)의 랭크를 구하라. 답은 정수로 입력하라.",
    "why": "\\(e_1,e_2,e_3\\)의 상은 \\(e_3,e_1+e_3,e_2\\)이다. 쐐기곱 기저 \\((e_1\\wedge e_2,e_1\\wedge e_3,e_2\\wedge e_3)\\)에서 \\(h_*-I\\)의 열은 \\((-1,-1,0),(0,-1,-1),(1,0,-2)\\)이고 행렬식은 \\(-1\\)이므로 랭크는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dt06.hirsch.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(0\\le t\\le1\\)에서 매장 \\(\\mathbb R\\to\\mathbb R\\)들의 사상족 \\(f_t(x)=(1-t)x+t\\arctan x\\)에 관한 올바른 설명은?",
    "why": "각 단면의 도함수가 양수라 모든 단면이 매장이다. \\(f_0\\)는 항등인데 \\(f_1\\)의 상은 유계 구간이므로 \\(f_1=F_1\\circ f_0\\)인 전공간 미분동형 \\(F_1\\)은 없다.",
    "choices": [
      "중간에 도함수가 0이다",
      "모든 단면이 전사이다",
      "마지막 단면은 매장이 아니다",
      "아이소토피이지만 주변 아이소토피로 확장되지 않는다"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt06.hirsch.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 원의 매장 두 개가 \\(\\mathbb R^3\\) 안에서 각각 자명한 매듭과 삼엽매듭을 나타낸다. 어떤 설명이 옳은가?",
    "why": "평면이 아니라 수축 가능한 3차원 공간이므로 사상으로는 호모토픽이다. 아이소토피가 있다면 콤팩트 원의 확장 정리로 여공간이 미분동형이어야 하지만 기본군이 각각 가환과 비가환이다.",
    "choices": [
      "호모토픽이지만 아이소토픽이 아니다",
      "아이소토픽이지만 호모토픽이 아니다",
      "둘 다 아니다",
      "둘 다 성립한다"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("hirsch",8,["dt06.hirsch.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "dt06.hirsch.ch07.q01",
  "dt06.hirsch.ch07.q02",
  "dt06.hirsch.ch07.q03",
  "dt06.hirsch.ch07.q04",
  "dt06.hirsch.ch07.q05",
  "dt06.hirsch.ch07.q06",
  "dt06.hirsch.ch07.q07",
  "dt06.hirsch.ch07.q08",
  "dt06.hirsch.ch07.q09",
  "dt06.hirsch.ch08.q01",
  "dt06.hirsch.ch08.q02",
  "dt06.hirsch.ch08.q03",
  "dt06.hirsch.ch08.q04",
  "dt06.hirsch.ch08.q05",
  "dt06.hirsch.ch08.q06",
  "dt06.hirsch.ch08.q07",
  "dt06.hirsch.ch08.q08",
  "dt06.hirsch.ch08.q09"
] });
