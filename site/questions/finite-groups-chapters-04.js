// Original bilingual chapter battles for dixon-mortimer.
'use strict';
MA.challenge.registerTopic("fg04.dixon.ch01",[
  {
    "id": "fg04.dixon.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "순열 \\((1\\,4\\,2)(3\\,5)\\)의 위수는?",
    "why": "서로소 순환의 길이 3과 2의 최소공배수는 6이다.",
    "choices": [
      "2",
      "3",
      "6",
      "5"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg04.dixon.ch01.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S_5\\)가 2원소 부분집합에 자연스럽게 작용할 때 한 점의 안정자 위수는?",
    "why": "부분집합과 여집합 내부를 독립적으로 순열하므로 \\(2!3!=12\\)이다.",
    "choices": [
      "6",
      "12",
      "20",
      "24"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg04.dixon.ch01.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "군 \\(G\\)의 작용에서 점 \\(x\\)의 안정자가 \\(H\\)이다. 점 \\(gx\\)의 안정자는?",
    "why": "\\(a(gx)=gx\\)는 \\(g^{-1}ag\\in H\\)와 동치이다.",
    "choices": [
      "\\(H\\)",
      "\\(gH\\)",
      "\\(g^{-1}Hg\\)",
      "\\(gHg^{-1}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fg04.dixon.ch01.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(C_{12}\\)가 자기 자신에 왼쪽 평행이동으로 작용한다. 항등원이 아닌 원소 하나가 고정하는 점의 수는? 답은 정수로 입력하라.",
    "why": "왼쪽 소거가 아니라 오른쪽 소거를 적용하면 고정점이 존재할 경우 작용 원소가 항등원이어야 한다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "fg04.dixon.ch01.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "충실한 추이적 작용의 모든 점 안정자는 자명하다.",
    "why": "\\(S_3\\)의 세 점에 대한 자연 작용은 충실하고 추이적이지만 안정자의 위수는 2이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg04.dixon.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S_4\\)가 네 점의 세 가지 비순서 2+2 분할에 작용한다. 작용의 핵은?",
    "why": "세 이중 전치와 항등원은 모든 분할을 고정한다. 전치와 3-순환의 유도 작용이 각각 전치와 3-순환이므로 상은 \\(S_3\\)이고 핵의 위수는 4이다.",
    "choices": [
      "\\(A_4\\)",
      "\\(\\{1\\}\\)",
      "\\(\\{1,(12)(34),(13)(24),(14)(23)\\}\\)",
      "\\(S_4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg04.dixon.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군 \\(G\\)가 7점에 추이적으로 작용하며 \\(|G|=21\\)이다. 반드시 성립하는 것은?",
    "why": "Sylow 7-부분군은 유일하다. 안정자 위수는 3이므로 이 부분군의 비항등원은 어떤 점도 고정하지 않으며, 위수 7이므로 정칙적으로 작용한다.",
    "choices": [
      "작용의 핵은 위수 3이다.",
      "Sylow 7-부분군은 정칙적으로 작용한다.",
      "모든 점 안정자는 서로 다르다.",
      "군은 반드시 비가환이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "fg04.dixon.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S_5\\)가 서로 다른 두 점의 순서쌍에 작용한다. 점 \\((1,2)\\)의 안정자가 이 전체 순서쌍 집합에 갖는 궤도 수는? 답은 정수로 입력하라.",
    "why": "1,2만 쓰는 순서쌍 2개는 각각 고정된다. 나머지 세 점 중 하나를 쓰는 경우 고정된 점과 위치의 선택으로 4개 궤도가 생긴다. 두 점 모두 나머지에서 고르면 1개 궤도이다. 합은 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "fg04.dixon.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(D_8=\\langle r,s\\mid r^4=s^2=1,srs=r^{-1}\\rangle\\)이 \\(H=\\langle s\\rangle\\)의 왼쪽 잉여류에 작용한다. 정확히 두 점을 고정하는 군 원소의 수는? 답은 정수로 입력하라.",
    "why": "잉여류는 \\(r^iH\\)이다. 비자명한 회전은 고정점이 없다. 반사 \\(r^js\\)의 고정점 조건은 \\(2i\\equiv j\\pmod4\\)이므로 짝수 \\(j\\) 두 개만 각각 두 점을 고정한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("dixon-mortimer",1,["fg04.dixon.ch01"]);
MA.challenge.registerTopic("fg04.dixon.ch02",[
  {
    "id": "fg04.dixon.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(C_3\\times C_4\\)가 각각의 정칙 작용의 곱으로 작용하는 집합의 크기는?",
    "why": "곱집합의 크기는 \\(3\\cdot4=12\\)이다.",
    "choices": [
      "3",
      "4",
      "7",
      "12"
    ],
    "answerIndex": 3
  },
  {
    "id": "fg04.dixon.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_5\\) 위 아핀 순열 \\(x\\mapsto 2x+1\\)의 고정점은?",
    "why": "\\(x=2x+1\\)에서 \\(x=-1=4\\)이다.",
    "choices": [
      "0",
      "1",
      "4",
      "3"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg04.dixon.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S_3\\wr S_2\\)가 두 개의 크기 \\(3\\)인 블록 위에서 자연스럽게 작용한다. 두 블록의 집합 위에 유도되는 작용의 핵의 위수는?",
    "why": "두 블록을 각각 보존하는 원소는 내부의 두 \\(S_3\\) 성분을 독립적으로 택한 것이므로 위수는 \\(6^2=36\\)이다.",
    "choices": [
      "6",
      "9",
      "12",
      "36"
    ],
    "answerIndex": 3
  },
  {
    "id": "fg04.dixon.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(GL_3(\\mathbb F_2)\\)가 0이 아닌 벡터에 자연스럽게 작용한다. 궤도의 크기는? 답은 정수로 입력하라.",
    "why": "모든 비영벡터는 기저로 확장되므로 추이적이다. 크기는 \\(2^3-1=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "fg04.dixon.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 비자명한 유한 집합 위의 추이적 순열군의 직접곱은 곱집합에 성분별로 작용할 때 원시적이다.",
    "why": "첫 번째 좌표가 같은 점들의 집합이 비자명한 블록계를 이룬다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg04.dixon.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb F_7\\) 위에서 평행이동과 \\(x\\mapsto 2x\\)로 생성된 군의 서로 다른 점의 순서쌍에 대한 궤도 수는?",
    "why": "평행이동으로 첫 좌표를 0으로 만들 수 있다. 차이는 \\(\\langle2\\rangle=\\{1,2,4\\}\\)의 곱셈 작용을 받으므로 비영 차이 6개가 두 궤도로 나뉜다.",
    "choices": [
      "1",
      "2",
      "3",
      "6"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg04.dixon.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S_3\\)가 \\(\\{1,2,3\\}^2\\)에 대각으로 작용한다. 좌표 교환 \\(\\tau\\)를 추가하고 \\((12)_\\Delta\\)를 \\((12)\\)의 대각 작용이라 하자. 점 \\((1,2)\\)의 안정자군은?",
    "why": "좌표를 교환하지 않으면 두 점을 각각 고정하는 항등 순열만 가능하다. 좌표를 교환한다면 \\((2,1)\\)을 \\((1,2)\\)로 보내도록 대각으로 \\((12)\\)를 적용하는 방법만 가능하다.",
    "choices": [
      "\\(\\{1\\}\\)",
      "\\(\\langle\\tau\\rangle\\)",
      "\\(\\langle(12)_\\Delta\\tau\\rangle\\)",
      "\\(\\langle(12)_\\Delta\\rangle\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg04.dixon.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_2\\wr C_3\\)의 6점 비원시 작용에서 정확히 네 점을 고정하는 원소의 수는? 답은 정수로 입력하라.",
    "why": "블록을 비자명하게 순환시키면 고정점이 없다. 블록을 모두 보존하는 원소는 세 블록 중 정확히 하나에서 전치해야 하므로 3개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "fg04.dixon.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(GL_2(\\mathbb F_3)\\)가 1차원 부분공간들의 집합에 작용한다. 유도된 순열군의 위수는? 답은 정수로 입력하라.",
    "why": "군의 위수는 \\((9-1)(9-3)=48\\)이다. 모든 직선을 보존하는 행렬은 두 기저 직선 때문에 대각행렬이고 두 기저벡터의 합이 생성하는 직선 때문에 스칼라행렬이다. 핵의 위수는 2이므로 상의 위수는 24이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  }
]);
MA.challenge.assignTopics("dixon-mortimer",2,["fg04.dixon.ch02"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fg04.dixon.ch01.q01",
  "fg04.dixon.ch01.q02",
  "fg04.dixon.ch01.q03",
  "fg04.dixon.ch01.q04",
  "fg04.dixon.ch01.q05",
  "fg04.dixon.ch01.q06",
  "fg04.dixon.ch01.q07",
  "fg04.dixon.ch01.q08",
  "fg04.dixon.ch01.q09",
  "fg04.dixon.ch02.q01",
  "fg04.dixon.ch02.q02",
  "fg04.dixon.ch02.q03",
  "fg04.dixon.ch02.q04",
  "fg04.dixon.ch02.q05",
  "fg04.dixon.ch02.q06",
  "fg04.dixon.ch02.q07",
  "fg04.dixon.ch02.q08",
  "fg04.dixon.ch02.q09"
] });
