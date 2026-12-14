// Original bilingual chapter battles for miranda.
'use strict';
MA.challenge.registerTopic("rs13.miranda.ch08",[
  {
    "id": "rs13.miranda.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "콤팩트 리만곡면에서 주인자의 차수는?",
    "why": "영점과 극점의 중복도를 포함한 총수가 같다.",
    "choices": [
      "-1",
      "0",
      "1",
      "2"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs13.miranda.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "차수 0인 인자 \\(D\\)가 주인자일 필요충분조건은?",
    "why": "Abel 정리에 의해 Jacobian에서 Abel–Jacobi 상이 0이어야 하고 그것으로 충분하다.",
    "choices": [
      "지지가 한 점이다",
      "유효인자이다",
      "Abel–Jacobi 상이 0이다",
      "모든 계수가 짝수이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs13.miranda.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "타원곡선 \\(E=\\mathbb C/(\\mathbb Z+i\\mathbb Z)\\)에서 \\([1/3]+[2/3]-2[0]\\)은 어떤 인자인가?",
    "why": "차수는 0이고 점들의 가중합은 1로 주기격자에 속한다.",
    "choices": [
      "주인자",
      "차수 1인 인자",
      "유효인자",
      "주인자가 아닌 차수 0 인자"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs13.miranda.ch08.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(D=3[P]-5[Q]+[R]\\)의 차수를 구하라. 답은 정수로 입력하라.",
    "why": "계수의 합은 3-5+1=-1이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "rs13.miranda.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "종수 0인 콤팩트 리만곡면의 모든 차수 0 인자는 주인자이다.",
    "why": "Jacobian이 자명하므로 Abel 정리를 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs13.miranda.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 \\(g\\ge2\\)인 곡면에서 서로 다른 점 \\(P,Q\\)에 대해 \\(2P-2Q\\)가 주인자이다. 반드시 성립하는 것은?",
    "why": "해당 함수는 차수 2인 사상을 주며 P,Q는 완전 분기점이다. 차수 1 사상은 종수 때문에 불가능하다.",
    "choices": [
      "종수 0이다",
      "P-Q가 주인자이다",
      "종수 1이다",
      "초타원곡면이며 P,Q는 분기점이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs13.miranda.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 2인 콤팩트 리만곡면에서 차수 2인 인자 \\(D\\)의 \\(h^0(D)\\)가 2이다. Abel–Jacobi 관점에서 반드시 성립하는 것은? 여기서 \\(A\\)는 차수 0 인자의 Abel–Jacobi 사상이다.",
    "why": "Riemann–Roch에 의해 \\(h^0(K-D)=1\\). 차수 0인 K-D는 주인자이므로 Abel–Jacobi 상이 0이다.",
    "choices": [
      "\\(D\\)는 주인자",
      "\\(A(D-K)=0\\)",
      "\\(h^0(D)=3\\)",
      "\\(\\deg K=0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs13.miranda.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "아핀 좌표 \\(z\\)를 쓰는 \\(\\mathbb P^1\\)에서 유리형 함수 \\(f\\)의 인자가 \\(2[0]+[2]-3[\\infty]\\)이고 \\(f(1)=1\\)이다. \\(f(3)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "다항식 \\(z^2(z-2)\\)는 주어진 인자를 갖는다. 같은 인자를 갖는 함수들의 몫은 영점도 극점도 없으므로 영이 아닌 상수이다. \\(1\\)에서 정규화하면 \\(f=-z^2(z-2)\\)이고 \\(f(3)=-9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-9"
    }
  },
  {
    "id": "rs13.miranda.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "타원곡선에서 서로 다른 두 점 \\(P,Q\\)를 고정한다. \\(P+Q+R-3O\\)가 주인자가 되는 점 R 중 P,Q와 일치해도 허용할 때, 가능한 R의 개수는? 답은 정수로 입력하라.",
    "why": "Abel 정리와 타원곡선의 Jacobian 동일시에 의해 군법칙으로 R=-P-Q가 유일하다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("miranda",8,["rs13.miranda.ch08"]);
MA.challenge.registerTopic("rs13.miranda.ch10",[
  {
    "id": "rs13.miranda.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "매끄러운 대수곡선 X의 구조층은?",
    "why": "구조층은 각 열린집합의 정칙함수를 모은다.",
    "choices": [
      "정칙함수의 층",
      "상수 정수층",
      "유리함수의 상수층",
      "접벡터의 층"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs13.miranda.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "점 P에서 \\(\\mathcal O_X(-P)_P\\)는 무엇인가?",
    "why": "P에서 소멸하는 정칙함수의 germ은 극대 아이디얼을 이룬다.",
    "choices": [
      "전체 함수체",
      "영가군",
      "극대 아이디얼",
      "잉여체"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs13.miranda.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "인자 D,E에 대한 가역층의 텐서곱 \\(\\mathcal O_X(D)\\otimes\\mathcal O_X(E)\\)은?",
    "why": "국소 생성자의 곱에서 인자의 계수가 더해진다.",
    "choices": [
      "\\(\\mathcal O_X(D-E)\\)",
      "\\(\\mathcal O_X(D+E)\\)",
      "\\(\\mathcal O_X\\)",
      "\\(\\mathcal O_X(2D)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs13.miranda.ch10.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb P^1\\)에서 \\(h^0(\\mathcal O(4))\\)를 구하라. 답은 정수로 입력하라.",
    "why": "두 변수의 4차 동차 단항식은 5개이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "rs13.miranda.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가군의 층 사이의 사상이 모든 줄기에서 동형을 유도하면 층의 동형이다.",
    "why": "핵과 여핵의 모든 stalk이 0이면 두 층 모두 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs13.miranda.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb P^1\\)에서 점 P에 대한 정확열 \\(0\\to\\mathcal O(-2)\\to\\mathcal O(-1)\\to k(P)\\to0\\)의 전역단면 및 연결사상에 대한 옳은 설명은?",
    "why": "두 음차수 가역층의 전역단면은 0이고 \\(H^1(\\mathcal O(-1))=0\\)이다. 따라서 연결사상은 동형이다.",
    "choices": [
      "전역단면 함자는 항상 전사성을 보존한다",
      "연결사상은 0이다",
      "k(P)의 전역단면은 0이다",
      "연결사상은 동형이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs13.miranda.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매끄러운 사영곡선에서 같은 계수(rank)와 차수를 가진 두 벡터다발이 반드시 동형이라는 주장에 대한 반례는?",
    "why": "\\(\\mathbb P^1\\)에서 두 다발은 계수 2, 차수 0이지만 -1로 비틀면 전역단면 차원이 각각 1과 0이다.",
    "choices": [
      "\\(\\mathcal O(1)\\oplus\\mathcal O(-1),\\ \\mathcal O^{\\oplus2}\\)",
      "\\(\\mathcal O,\\mathcal O(1)\\)",
      "\\(\\mathcal O,\\mathcal O^{\\oplus2}\\)",
      "\\(\\mathcal O(2),\\mathcal O(2)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs13.miranda.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 3인 매끄러운 사영 복소곡선에서 차수 9인 가역층 L과 길이 2인 유효인자 Z에 대해 \\(H^0(L)\\to H^0(L|_Z)\\)의 핵의 차원은? 답은 정수로 입력하라.",
    "why": "핵은 \\(H^0(L(-Z))\\)이고 차수는 7이다. 7>4이므로 Serre 쌍대성으로 H¹이 0이고 Riemann–Roch로 7+1-3=5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "rs13.miranda.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매끄러운 사영 복소곡선 X의 종수가 4이고 P가 한 점이다. \\(\\mathcal O_X\\oplus\\mathcal O_X(-3P)\\)의 오일러 특성을 구하라. 답은 정수로 입력하라.",
    "why": "직합에 대한 가법성과 Riemann–Roch로 (1-4)+(-3+1-4)=-9이다.",
    "written": {
      "type": "integer",
      "expected": "-9"
    }
  }
]);
MA.challenge.assignTopics("miranda",10,["rs13.miranda.ch10"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rs13.miranda.ch08.q01",
  "rs13.miranda.ch08.q02",
  "rs13.miranda.ch08.q03",
  "rs13.miranda.ch08.q04",
  "rs13.miranda.ch08.q05",
  "rs13.miranda.ch08.q06",
  "rs13.miranda.ch08.q07",
  "rs13.miranda.ch08.q08",
  "rs13.miranda.ch08.q09",
  "rs13.miranda.ch10.q01",
  "rs13.miranda.ch10.q02",
  "rs13.miranda.ch10.q03",
  "rs13.miranda.ch10.q04",
  "rs13.miranda.ch10.q05",
  "rs13.miranda.ch10.q06",
  "rs13.miranda.ch10.q07",
  "rs13.miranda.ch10.q08",
  "rs13.miranda.ch10.q09"
] });
