// Original bilingual chapter battles for liu.
'use strict';
MA.challenge.registerTopic("ag08.liu.ch03",[
  {
    "id": "ag08.liu.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환 준동형 \\(A\\to B\\)가 유도하는 스킴 사상의 방향은?",
    "why": "소아이디얼의 역상을 취한다.",
    "choices": [
      "\\(\\operatorname{Spec} A\\to\\operatorname{Spec} B\\)",
      "\\(\\operatorname{Spec} B\\to\\operatorname{Spec} A\\)",
      "항상 항등사상",
      "항상 상수사상"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag08.liu.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\) 위에서 \\(\\mathbb A^1_k\\times_k\\mathbb A^1_k\\)는 무엇과 동형인가?",
    "why": "좌표환의 텐서곱은 \\(k[x,y]\\)이다.",
    "choices": [
      "\\(\\operatorname{Spec} k\\)",
      "\\(\\mathbb A^1_k\\)",
      "\\(\\mathbb A^2_k\\)",
      "\\(\\mathbb P^1_k\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag08.liu.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "임의의 환 \\(A\\)와 아이디얼 \\(I\\)에 대해 표준 사상 \\(\\operatorname{Spec}(A/I)\\to\\operatorname{Spec} A\\)가 항상 갖는 성질은?",
    "why": "몫환 사상은 닫힌 몰입을 유도한다.",
    "choices": [
      "닫힌 몰입",
      "열린 몰입",
      "동형사상",
      "전사사상"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag08.liu.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\operatorname{Spec}\\mathbb Z[1/6]\\to\\operatorname{Spec}\\mathbb Z\\)의 상에서 빠지는 닫힌 점의 개수는? 답은 정수로 입력하라.",
    "why": "빠지는 점은 \\((2),(3)\\)뿐이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ag08.liu.ch03.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 몰입의 임의의 기저변환은 닫힌 몰입이다.",
    "why": "아핀 국소적으로 \\(B\\otimes_A A/I=B/IB\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag08.liu.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R\\) 위의 \\(X=\\operatorname{Spec}(\\mathbb R[t]/(t^2+1))\\)에 대해 \\(X\\times_{\\mathbb R}X\\)는 무엇인가?",
    "why": "\\(\\mathbb C\\otimes_{\\mathbb R}\\mathbb C\\cong\\mathbb C[t]/(t^2+1)\\cong\\mathbb C\\times\\mathbb C\\)이다.",
    "choices": [
      "\\(\\operatorname{Spec}\\mathbb R\\)",
      "\\(\\operatorname{Spec}\\mathbb C\\)",
      "\\(\\operatorname{Spec}(\\mathbb C[t]/(t^2))\\)",
      "\\(\\operatorname{Spec}(\\mathbb C\\times\\mathbb C)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag08.liu.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)가 체이고 \\(X\\)가 두 아핀 직선을 원점 밖에서 항등사상으로 붙인 스킴이다. \\(X\\to\\operatorname{Spec}k\\)에 대한 옳은 설명은?",
    "why": "서로 다른 두 아핀 차트의 곱에서 스킴의 대각선은 대각 직선에서 원점을 뺀 집합과 만난다. 그 폐포에는 서로 다른 두 원점의 쌍이 속하지만, 그 쌍은 스킴의 대각선에 속하지 않는다. 두 유한형 아핀 차트가 \\(X\\)를 덮으므로 \\(X\\)는 유한형이다.",
    "choices": [
      "분리적이고 유한형이다",
      "비분리적이고 유한형이다",
      "분리적이고 유한형이 아니다",
      "비분리적이고 유한형이 아니다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag08.liu.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위에서 \\(f:\\mathbb A^2_k\\to\\mathbb A^2_k\\)를 \\((x,y)\\mapsto(x^2,xy)\\)로 정의한다. 원점 위 스킴론적 올의 좌표환 \\(R\\)에서 영근기 \\(\\sqrt{(0)}\\)의 \\(k\\)-벡터공간 차원을 구하라. 답은 정수로 입력하라.",
    "why": "\\(R=k[x,y]/(x^2,xy)\\)이고 영근기는 \\((x)=kx\\)이다. 몫은 \\(k[y]\\)로 축소환이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ag08.liu.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k=\\mathbb F_3\\) 위에서 \\(X=\\operatorname{Spec}k[x,y]/(x^2+y^2)\\), \\(D=k[\\epsilon]/(\\epsilon^3)\\)라 하자. \\(\\epsilon\\)을 법으로 환원했을 때 원점이 되는 \\(k\\)-스킴 사상 \\(\\operatorname{Spec}D\\to X\\)의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(x,y\\)의 상을 각각 \\(a\\epsilon+b\\epsilon^2\\), \\(c\\epsilon+d\\epsilon^2\\)로 쓰면 정의식은 \\((a^2+c^2)\\epsilon^2=0\\)이 된다. \\(\\mathbb F_3\\)에서 영이 아닌 제곱은 모두 \\(1\\)이므로 \\(a=c=0\\)이다. \\(b,d\\)를 독립적으로 선택하여 사상 \\(3^2=9\\)개를 얻는다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  }
]);
MA.challenge.assignTopics("liu",3,["ag08.liu.ch03"]);
MA.challenge.registerTopic("ag08.liu.ch04",[
  {
    "id": "ag08.liu.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\)에 대해 \\(k[x,y]_{(x,y)}\\)의 Krull 차원은?",
    "why": "극대아이디얼의 높이는 2이다.",
    "choices": [
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag08.liu.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\)에 대해 다음 중 축소환이 아닌 것은?",
    "why": "\\(k[t]/(t^2)\\)에서 \\(t\\)의 상은 영이 아닌 멱영원이다. 나머지는 정역 또는 체의 곱이다.",
    "choices": [
      "\\(k[t]/(t^2)\\)",
      "\\(k[t]\\)",
      "\\(k\\times k\\)",
      "\\(k(t)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag08.liu.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\)에 대해 \\(k[t]_{(t)}\\)의 잉여체는?",
    "why": "극대아이디얼 \\((t)\\)로 나누면 \\(k\\)이다.",
    "choices": [
      "\\(k(t)\\)",
      "\\(k\\)",
      "\\(k[t]\\)",
      "\\(k[t]/(t^2)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag08.liu.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\)에 대해 \\(R=k[x,y,z]_{(x,y,z)}/(x,y^2)\\)의 매장차원(embedding dimension)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(\\mathfrak m/\\mathfrak m^2\\)의 기저는 \\(y,z\\)의 상이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ag08.liu.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 정역의 스펙트럼은 기약이다.",
    "why": "영아이디얼은 소아이디얼이며 그 폐포는 전체 스펙트럼이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag08.liu.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(R=k[t^2,t^3]_{(t^2,t^3)}\\)의 성질은?",
    "why": "\\(k[t]\\)는 \\(k[t^2,t^3]\\) 위 정수적이므로 차원은 1이다. 극대아이디얼의 두 생성원은 제곱을 법으로 독립이므로 매장차원은 2이다. 또한 \\(t=t^3/t^2\\)는 정수적이나 \\(R\\)에 없다. 분모의 상수항이 영이 아니므로 \\(t\\)를 곱하면 일차항이 생긴다.",
    "choices": [
      "정칙이고 정규이다",
      "정칙이지만 정규가 아니다",
      "정역이지만 정칙도 정규도 아니다",
      "축소환이 아니다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag08.liu.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)가 체이고 \\(R=k[x,y]/(xy)\\)이다. \\(\\operatorname{Spec}R\\)에서 정칙이 아닌 점들의 집합은?",
    "why": "원점 밖에서는 \\(x\\) 또는 \\(y\\)가 가역이므로 한 직선의 열린부분이다. 원점의 국소환은 차원 1, 매장차원 2이다.",
    "choices": [
      "공집합",
      "전체 스펙트럼",
      "두 일반점만",
      "\\(\\{(x,y)\\}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag08.liu.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)가 체이고 \\(X=\\operatorname{Spec}k[x,y,z]/(xy,xz)\\)라 하자. 각 기약성분의 일반점 \\(\\eta\\)에서 잉여체 \\(\\kappa(\\eta)\\)의 \\(k\\) 위 초월차수를 구한 뒤, 그 값을 모든 기약성분에 대해 더하라. 답은 정수로 입력하라.",
    "why": "정의 아이디얼은 \\((x)\\cap(y,z)\\)이며 두 소아이디얼 사이에는 포함관계가 없다. 두 성분의 함수체는 각각 \\(k(y,z)\\), \\(k(x)\\)이므로 초월차수의 합은 \\(2+1=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ag08.liu.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)가 체이고 \\(R=k[x,y]_{(x,y)}/(x^3,xy,y^4)\\)의 극대아이디얼을 \\(\\mathfrak m\\)이라 하자. \\(\\{r\\in R:r\\mathfrak m^2=0\\}\\)의 \\(k\\)-벡터공간 차원을 구하라. 답은 정수로 입력하라.",
    "why": "환의 기저는 \\(1,x,x^2,y,y^2,y^3\\)이고 \\(\\mathfrak m^2\\)의 기저는 \\(x^2,y^2,y^3\\)이다. 임의의 원소를 \\(x^2\\)와 곱해 보면 상수항 계수가 \\(0\\)이어야 한다. 이어 \\(y^2\\)와 곱해 보면 \\(y\\)의 계수도 \\(0\\)이어야 한다. 나머지 기저 벡터 네 개는 \\(\\mathfrak m^2\\)를 소멸시키므로 차원은 \\(4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("liu",4,["ag08.liu.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ag08.liu.ch03.q01",
  "ag08.liu.ch03.q02",
  "ag08.liu.ch03.q03",
  "ag08.liu.ch03.q04",
  "ag08.liu.ch03.q05",
  "ag08.liu.ch03.q06",
  "ag08.liu.ch03.q07",
  "ag08.liu.ch03.q08",
  "ag08.liu.ch03.q09",
  "ag08.liu.ch04.q01",
  "ag08.liu.ch04.q02",
  "ag08.liu.ch04.q03",
  "ag08.liu.ch04.q04",
  "ag08.liu.ch04.q05",
  "ag08.liu.ch04.q06",
  "ag08.liu.ch04.q07",
  "ag08.liu.ch04.q08",
  "ag08.liu.ch04.q09"
] });
