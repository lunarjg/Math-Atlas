// Original bilingual chapter battles for hs.
'use strict';
MA.challenge.registerTopic("ha05.hilton.ch02",[
  {
    "id": "ha05.hilton.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "집합 범주에서 종말 대상은 무엇인가?",
    "why": "모든 집합에서 한 원소 집합으로 가는 함수는 유일하다.",
    "choices": [
      "공집합",
      "한 원소 집합",
      "두 원소 집합",
      "자연수 집합"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha05.hilton.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 왼쪽 가군 범주에서 \\(\\operatorname{Hom}_{\\mathbb Z}(-,\\mathbb Z)\\)의 방향은?",
    "why": "사상과의 전합성은 방향을 뒤집는다.",
    "choices": [
      "공변",
      "방향이 정의되지 않음",
      "반변",
      "함자가 아님"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha05.hilton.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가법 범주 사이의 가법 함자가 반드시 보존하는 것은?",
    "why": "각 Hom 군에서 군 준동형을 유도하므로 영사상을 보존한다.",
    "choices": [
      "영사상",
      "모든 핵",
      "모든 여핵",
      "모든 단사사상"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha05.hilton.ch02.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(\\mathbb F_3\\) 위에서 2차원 벡터공간에서 1차원 벡터공간으로 가는 선형사상은 몇 개인가? 답은 정수로 입력하라.",
    "why": "기저 두 원소의 상을 독립적으로 선택하므로 \\(3^2=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "ha05.hilton.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "집합 범주에서 3원소 집합의 자기동형군의 원소 수는? 답은 정수로 입력하라.",
    "why": "자기동형은 순열이므로 \\(3!=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ha05.hilton.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 가군 위 함자 \\(F(M)=M/4M\\)를 생각하자. \\(f:\\mathbb Z/8\\to\\mathbb Z/8\\)이 2의 곱셈일 때 자연스러운 사상 \\(F(\\ker f)\\to\\ker F(f)\\)은?",
    "why": "\\(\\ker f\\)는 4의 잉여류가 생성하는 2차 군이고 \\(F(\\ker f)=\\ker f\\)이다. 그러나 포함 사상을 \\(F\\)로 보내면 생성원은 \\(\\mathbb Z/4\\)에서 0이 된다. \\(\\ker F(f)\\)도 2차 군이므로 이 영 사상은 단사도 전사도 아니다.",
    "choices": [
      "동형이다.",
      "단사이지만 전사가 아니다.",
      "전사이지만 단사가 아니다.",
      "단사도 전사도 아니다."
    ],
    "answerIndex": 3
  },
  {
    "id": "ha05.hilton.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "충만하고 충실한 함자 \\(F:\\mathcal C\\to\\mathcal D\\)와 사상 \\(f:X\\to Y\\)가 주어졌다. \\(F(f)\\)에 왼쪽 역이 정확히 두 개 있으면 \\(f\\)에는 왼쪽 역이 몇 개 있는가?",
    "why": "충만성으로 모든 왼쪽 역을 \\(Y\\to X\\)로 올릴 수 있다. 충실성으로 그 합성이 항등이며 올림은 유일하므로 왼쪽 역의 집합 사이에 전단사가 있다.",
    "choices": [
      "0",
      "2",
      "1",
      "세 개 이상"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha05.hilton.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb F_3\\)-벡터공간에서 \\(F(V)=V^{\\oplus3}\\), \\(G(V)=V\\)이고 사상에는 표준적으로 작용한다고 하자. 대각 자연변환 \\(\\delta:G\\Rightarrow F\\)의 왼쪽 역인 자연변환은 몇 개인가? 답은 정수로 입력하라.",
    "why": "\\(\\mathbb F_3\\to V\\)인 사상에 대한 자연성으로 각 성분은 \\((x,y,z)\\mapsto ax+by+cz\\) 꼴이다. 대각과의 합성이 항등일 조건은 \\(a+b+c=1\\)이므로 두 계수를 자유로 고를 수 있어 9개이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "ha05.hilton.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "가법 범주 사이의 모든 충실한 가법 함자는 충만하다.",
    "why": "정수 왼쪽 가군에서 아벨군의 유리화 함자를 자유 유한계수 가군에 제한하면 충실하지만 곱하기 \\(1/2\\)는 올릴 수 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("hs",2,["ha05.hilton.ch02"]);
MA.challenge.registerTopic("ha05.hilton.ch03",[
  {
    "id": "ha05.hilton.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원을 갖는 환 \\(R\\) 위의 왼쪽 가군 짧은 완전열 \\(0\\to A\\to E\\xrightarrow{p}B\\to0\\)이 분해될 충분조건은?",
    "why": "오른쪽 역사상은 분할을 준다.",
    "choices": [
      "A가 자유 가군이다",
      "E가 자유 가군이다",
      "\\(ps=1_B\\)인 가군 사상 s가 존재한다",
      "p가 전사이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha05.hilton.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 왼쪽 가군의 확대 \\(0\\to\\mathbb Z/3\\to E\\to\\mathbb Z/3\\to0\\)에서 E가 순환군이면 E는 무엇인가?",
    "why": "완전성으로 원소 수는 9이며 순환군이라는 가정이 있다.",
    "choices": [
      "\\(\\mathbb Z/9\\)",
      "\\(\\mathbb Z/3\\)",
      "\\((\\mathbb Z/3)^2\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha05.hilton.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "왼쪽 R-가군 B의 A에 의한 두 확대가 동치라는 표준 정의는?",
    "why": "양 끝에서 항등인 가환 완전열 사상이 필요하며 가운데 사상은 자동으로 동형이다.",
    "choices": [
      "가운데 가군의 원소 수가 같다",
      "양 끝에서 항등인 가환 완전열 사상이 존재한다",
      "가운데 가군이 같은 생성원 수를 갖는다",
      "양쪽 확대가 모두 비분해이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha05.hilton.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 가군의 분할 확대 \\(0\\to\\mathbb Z/9\\to E\\xrightarrow{p}\\mathbb Z/6\\to0\\)가 주어졌다. \\(ps=1\\)인 가군 사상 \\(s\\)는 몇 개인가?",
    "why": "한 단면을 고르면 다른 단면과의 차이는 \\(\\mathbb Z/6\\to\\mathbb Z/9\\)로 가는 사상이다. 생성원의 상은 \\(\\mathbb Z/9\\)에서 6배가 0인 임의의 원소일 수 있으므로 3가지이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ha05.hilton.ch03.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(\\mathbb Q\\) 위의 왼쪽 가군에서 \\(\\operatorname{Ext}^1_{\\mathbb Q}(\\mathbb Q^3,\\mathbb Q^2)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "모든 벡터공간은 사영이므로 영군이며 원소는 하나이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ha05.hilton.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\mathbb Z/12\\)의 표준 생성원을 \\(a\\)라 하자. \\(\\mathbb Z/6\\)을 \\(A\\)로 확장한 두 확대에서 몫 생성원의 올림 \\(x,y\\)가 각각 \\(6x=2a\\), \\(6y=7a\\)를 만족한다. 두 확대의 Baer 합의 중간 가군의 동형 유형은?",
    "why": "당김에서 두 올림을 짝지은 뒤 핵을 더하는 밀어내기를 하면 새 올림 \\(z\\)는 \\(6z=9a\\)를 만족한다. 따라서 표시 관계는 \\(12a=0,6z=9a\\)이며 Smith 표준형에서 첫 불변인자는 \\(\\gcd(12,6,9)=3\\), 둘째는 \\(72/3=24\\)이다.",
    "choices": [
      "\\(\\mathbb Z/72\\)",
      "\\(\\mathbb Z/6\\oplus\\mathbb Z/12\\)",
      "\\(\\mathbb Z/3\\oplus\\mathbb Z/24\\)",
      "\\(\\mathbb Z/2\\oplus\\mathbb Z/36\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha05.hilton.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 왼쪽 가군에서 \\(\\operatorname{Ext}^1(\\mathbb Z/5,\\mathbb Z)\\)의 표준 잉여류 1과 2로 표현되는 확대에 대해 옳은 것은?",
    "why": "가운데 가군은 각각 관계식 \\(5x=ka\\)로 주어지고 k가 5와 서로소여서 둘 다 무한 순환군이다. 그러나 확대류는 다르다.",
    "choices": [
      "둘 다 분해된다",
      "정확히 하나만 분해된다",
      "두 확대는 동치이다",
      "가운데 가군은 동형이지만 확대는 동치가 아니다"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha05.hilton.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 가군 \\(B=\\mathbb Z/8\\oplus\\mathbb Z/6\\), \\(A=\\mathbb Z/4\\)에 대해 Baer 합에서 위수가 정확히 4이고 두 번째 직합인자의 포함으로 당겨도 분할되지 않는 확대 동치류는 몇 개인가?",
    "why": "\\(\\operatorname{Ext}^1(B,A)\\cong\\mathbb Z/4\\oplus\\mathbb Z/2\\)에서 두 번째 인자 포함에 따른 당김은 두 번째 좌표 사영이다. 위수 4인 첫 좌표는 두 가지이고 두 번째 좌표는 유일한 비영 원소여야 한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ha05.hilton.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "임의의 단위원을 갖는 환 R 위의 왼쪽 가군 A에 대해 모든 B의 A에 의한 확대가 분해되면 A는 단사 가군이다.",
    "why": "임의의 단사사상과 A로 가는 사상의 밀어내기를 취하면 A를 핵으로 갖는 확대가 생긴다. 분해에서 얻는 A로의 수축을 합성하면 원래 사상이 연장된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("hs",3,["ha05.hilton.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ha05.hilton.ch02.q01",
  "ha05.hilton.ch02.q02",
  "ha05.hilton.ch02.q03",
  "ha05.hilton.ch02.q04",
  "ha05.hilton.ch02.q05",
  "ha05.hilton.ch02.q06",
  "ha05.hilton.ch02.q07",
  "ha05.hilton.ch02.q08",
  "ha05.hilton.ch02.q09",
  "ha05.hilton.ch03.q01",
  "ha05.hilton.ch03.q02",
  "ha05.hilton.ch03.q03",
  "ha05.hilton.ch03.q04",
  "ha05.hilton.ch03.q05",
  "ha05.hilton.ch03.q06",
  "ha05.hilton.ch03.q07",
  "ha05.hilton.ch03.q08",
  "ha05.hilton.ch03.q09"
] });
