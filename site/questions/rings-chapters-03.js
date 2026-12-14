// Original bilingual chapter battles for pierce.
'use strict';
MA.challenge.registerTopic("ri03.pierce.ch07",[
  {
    "id": "ri03.pierce.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 차원 대수의 유한 표현형을 정의하는 조건은?",
    "why": "유한 생성 분해불가 모듈의 동형류가 유한해야 한다.",
    "choices": [
      "모든 모듈이 단순하다",
      "유한 생성 분해불가 모듈의 동형류가 유한하다",
      "모든 모듈의 차원이 같다",
      "아이디얼이 유한 개이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ri03.pierce.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\) 위의 \\(k[x]/(x^4)\\)의 유한 차원 분해불가 모듈은 어느 목록인가?",
    "why": "멱영 Jordan 블록의 크기는 1부터 4까지이다.",
    "choices": [
      "\\(k\\)만",
      "\\(k[x]/(x^4)\\)만",
      "\\(k[x]/(x^j),\\ 1\\le j\\le4\\)",
      "\\(k^j,\\ 1\\le j\\le4\\) (자명한 x 작용)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ri03.pierce.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "영이 아닌 유한 차원 모듈 \\(M\\)의 자기준동형환이 국소환이면 무엇이 성립하는가?",
    "why": "국소환에는 비자명한 멱등원이 없으므로 직합 분해의 사영이 존재할 수 없다.",
    "choices": [
      "분해불가이다",
      "반드시 단순하다",
      "반드시 자유이다",
      "반드시 사영적이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ri03.pierce.ch07.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=k\\times k\\times k\\)의 유한 차원 분해불가 모듈의 동형류 수는? 답은 정수로 입력하라.",
    "why": "세 좌표의 단순 모듈만 분해불가이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ri03.pierce.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k[x]/(x^5)\\) 위에서 x의 Jordan 블록 크기가 3, 3, 1인 모듈의 자기준동형환의 k-차원은? 답은 정수로 입력하라.",
    "why": "블록 사이 Hom 차원은 두 크기의 최솟값이다. 합은 \\(4\\cdot3+4\\cdot1+1=17\\)이다.",
    "written": {
      "type": "integer",
      "expected": "17"
    }
  },
  {
    "id": "ri03.pierce.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 체 k 위에서 \\(A=k[x,y]/(x,y)^2\\)가 무한 표현형임을 보이는 가족은? 모든 행렬은 2차 정사각행렬이고 \\(N=E_{12}\\)이다.",
    "why": "x=N, y=tN은 분해불가이며 동형은 x를 보존하므로 t도 보존한다. k는 무한체이다.",
    "choices": [
      "\\(x=y=0\\)",
      "\\(x=tI,y=0\\)",
      "\\(x=y=tN,\\ t\\ne0\\)",
      "\\(x=N,y=tN,\\ t\\in k\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ri03.pierce.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 차원 대수 A의 몫 \\(B=A/I\\)가 무한 표현형이다. 어떤 결론이 옳은가?",
    "why": "몫을 통한 작용은 Hom을 그대로 보존하므로 분해불가성과 비동형성이 유지된다.",
    "choices": [
      "A는 반단순이다",
      "A는 무한 표현형이다",
      "I는 반드시 영이다",
      "A는 유한 표현형일 수 있다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ri03.pierce.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k[x]/(x^4)\\) 모듈 M의 차원이 10이고 x의 거듭제곱의 랭크가 차례로 6, 3, 1, 0이다. 크기 2인 Jordan 블록의 수는? 답은 정수로 입력하라.",
    "why": "크기 2 이상은 \\(6-3=3\\), 크기 3 이상은 \\(3-1=2\\)이므로 차는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ri03.pierce.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 표현형인 유한 차원 대수의 모든 유한 차원 분해불가 모듈은 단순하다.",
    "why": "\\(k[x]/(x^2)\\)는 유한 표현형이지만 정칙 모듈은 분해불가이고 단순하지 않다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("pierce",7,["ri03.pierce.ch07"]);
MA.challenge.registerTopic("ri03.pierce.ch08",[
  {
    "id": "ri03.pierce.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "화살표 \\(a:1\\to2\\), \\(b:2\\to3\\)의 표현에서 경로 ba는 a를 먼저 지나는 것으로 약속한다. 대응 선형사상은?",
    "why": "경로의 순서대로 적용하므로 b의 사상과 a의 사상을 합성한다.",
    "choices": [
      "\\(V_a\\circ V_b\\)",
      "\\(V_a+V_b\\)",
      "\\(V_b\\circ V_a\\)",
      "\\(V_b-V_a\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ri03.pierce.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "quiver \\(1\\to2\\)에서 차원벡터 (2,1), 화살표 랭크 1인 표현의 분해는? \\(S_i\\)는 꼭짓점 i의 단순 표현이고 E는 항등사상 \\(k\\to k\\)이다.",
    "why": "핵이 1차원이고 그 여공간은 목표 공간에 동형으로 사상된다.",
    "choices": [
      "\\(S_1\\oplus E\\)",
      "\\(S_2\\oplus E\\)",
      "\\(S_1^{\\oplus2}\\oplus S_2\\)",
      "\\(E^{\\oplus2}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ri03.pierce.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "quiver \\(1\\leftarrow2\\to3\\)에서 모든 꼭짓점 공간이 k이고 두 화살표가 항등인 표현의 자기준동형환은?",
    "why": "가환 조건으로 세 스칼라가 같아야 한다.",
    "choices": [
      "\\(k^3\\)",
      "\\(k\\)",
      "\\(M_3(k)\\)",
      "\\(k[x]/(x^2)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ri03.pierce.ch08.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "quiver \\(1\\to2\\to3\\)의 경로 대수의 k-차원은? 길이 0인 경로도 포함한다. 답은 정수로 입력하라.",
    "why": "길이별 경로 수는 3, 2, 1이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ri03.pierce.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "quiver \\(1\\to2\\)에서 표현 X는 영사상 \\(k^2\\to k\\), Y는 항등사상 \\(k\\to k\\)이다. \\(\\dim_k\\operatorname{Hom}(X,Y)\\)는? 답은 정수로 입력하라.",
    "why": "가환 조건은 출발점 성분을 0으로 강제하고 도착점 성분은 자유 스칼라이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ri03.pierce.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "quiver \\(1\\to2\\to3\\)에서 차원벡터 (1,2,1), 두 화살표의 랭크가 모두 1이고 합성이 0이다. 어떤 분해가 옳은가? \\(I_{ij}\\)는 i부터 j까지 k와 항등사상을 갖는 구간 표현이다.",
    "why": "첫 화살표의 상은 둘째의 핵이다. 중간 공간에서 그 여공간을 택하면 두 구간으로 분해된다.",
    "choices": [
      "\\(I_{13}\\oplus I_{22}\\)",
      "\\(I_{11}\\oplus I_{23}\\oplus I_{22}\\)",
      "\\(I_{12}\\oplus I_{22}\\oplus I_{33}\\)",
      "\\(I_{12}\\oplus I_{23}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ri03.pierce.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 체 k 위에서 두 평행 화살표 \\(1\\rightrightarrows2\\)를 갖는 quiver의 차원벡터 (1,1)인 표현 중 어느 가족이 서로 비동형인 분해불가 표현을 무한히 제공하는가?",
    "why": "첫 화살표가 1이면 동형의 두 꼭짓점 스칼라가 같아야 하므로 둘째 화살표 값이 불변이다. 자기준동형환은 k이다.",
    "choices": [
      "\\((t,0),\\ t\\ne0\\)",
      "\\((t,t),\\ t\\ne0\\)",
      "\\((1,t),\\ t\\in k\\)",
      "\\((0,t),\\ t\\ne0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ri03.pierce.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb F_2\\) 위의 화살그림 \\(1\\to2\\to3\\) 표현에서 양 끝의 공간은 \\(\\mathbb F_2\\), 가운데 공간은 \\(\\mathbb F_2^3\\)이다. 화살표를 \\(a(t)=(t,0,0)\\), \\(b(x,y,z)=x\\)로 둘 때, 양 끝에서 항등인 표현의 자기동형은 몇 개인가? 답은 정수로 입력하라.",
    "why": "첫 화살표와 가환하려면 가운데 자기동형이 첫 기저벡터를 고정해야 하고, 둘째와 가환하려면 첫 좌표를 보존해야 한다. 따라서 첫 직합인자에서는 항등이고 나머지 2차원 공간에서는 임의의 가역사상이다. 개수는 \\((4-1)(4-2)=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ri03.pierce.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "quiver \\(1\\to2\\to3\\)에서 차원벡터와 각 화살표의 랭크가 같으면 두 표현은 반드시 동형이다.",
    "why": "중간 공간을 \\(k^2\\), 양끝을 k로 두고 첫 사상을 첫 좌표 포함으로 택한다. 둘째 사상이 첫 좌표 사영인지 둘째 좌표 사영인지에 따라 합성 랭크가 달라진다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("pierce",8,["ri03.pierce.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ri03.pierce.ch07.q01",
  "ri03.pierce.ch07.q02",
  "ri03.pierce.ch07.q03",
  "ri03.pierce.ch07.q04",
  "ri03.pierce.ch07.q05",
  "ri03.pierce.ch07.q06",
  "ri03.pierce.ch07.q07",
  "ri03.pierce.ch07.q08",
  "ri03.pierce.ch07.q09",
  "ri03.pierce.ch08.q01",
  "ri03.pierce.ch08.q02",
  "ri03.pierce.ch08.q03",
  "ri03.pierce.ch08.q04",
  "ri03.pierce.ch08.q05",
  "ri03.pierce.ch08.q06",
  "ri03.pierce.ch08.q07",
  "ri03.pierce.ch08.q08",
  "ri03.pierce.ch08.q09"
] });
