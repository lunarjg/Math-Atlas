// Original bilingual chapter battles for gortz-wedhorn.
'use strict';
MA.challenge.registerTopic("ag07.gortz.ch04",[
  {
    "id": "ag07.gortz.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환 준동형 \\(R\\to A,R\\to B\\)가 주어질 때 대응하는 아핀 스킴의 섬유곱은?",
    "why": "환의 밀어내기가 텐서곱이다.",
    "choices": [
      "\\(\\operatorname{Spec}(A\\times B)\\)",
      "\\(\\operatorname{Spec}R\\)",
      "\\(\\operatorname{Spec}(A\\otimes_R B)\\)",
      "\\(\\operatorname{Spec}(A\\oplus B)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag07.gortz.ch04.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(S=\\operatorname{Spec}k[t]\\)에서 열린 부분스킴 \\(D(t)\\to S\\)를 닫힌 부분스킴 \\(V(t^2)\\to S\\)를 따라 기저변환하면 무엇인가?",
    "why": "\\(k[t]/(t^2)\\)에서 \\(t\\)는 멱영이다. 이를 가역화하면 영환이 되므로 스펙트럼은 공집합이다.",
    "choices": [
      "공스킴",
      "\\(V(t)\\)",
      "\\(V(t^2)\\)",
      "\\(D(t)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag07.gortz.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)가 체일 때 \\(\\mathbb A_k^1\\times_k\\mathbb A_k^1\\)의 대각선 아이디얼은?",
    "why": "곱셈 사상은 두 변수를 같은 변수로 보내므로 핵은 차이로 생성된다.",
    "choices": [
      "\\((xy)\\)",
      "\\((x,y)\\)",
      "\\((x+y-1)\\)",
      "\\((x-y)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag07.gortz.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\) 위에서 \\(V(x^4)\\)와 \\(V(x^7)\\)를 \\(\\mathbb A_k^1\\) 위로 섬유곱한다. 좌표환의 \\(k\\)-차원은? 답은 정수로 입력하라.",
    "why": "아이디얼의 합은 \\((x^4)\\)이고 기저는 \\(1,x,x^2,x^3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ag07.gortz.ch04.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "열린 몰입의 임의의 기저변환은 열린 몰입이다.",
    "why": "기저변환은 열린 부분집합의 역상에 유도된 열린 부분스킴이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag07.gortz.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)는 특성 3의 체이고 \\(a\\notin k^3\\)이다. \\(L=k[u]/(u^3-a)\\)라 하자. \\(L\\otimes_k L\\)에 대한 옳은 설명은?",
    "why": "\\(L\\)은 체이고 두 번째 변수에서 첫 번째 근을 빼면 세제곱이 0인 변수가 된다.",
    "choices": [
      "체이다.",
      "국소 비축소환이다.",
      "세 체의 곱이다.",
      "영환이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ag07.gortz.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)가 체이고 두 사상 \\(\\mathbb A^1_k\\to\\mathbb A^1_k\\)가 각각 \\(t=x^2\\), \\(t=y^3\\)로 주어진다. 원점 쌍에서 섬유곱의 성질은?",
    "why": "좌표환은 \\(k[x,y]/(x^2-y^3)\\)이다. \\(x=s^3,y=s^2\\)로 매장되므로 정역이고 원점의 접공간 차원은 2, 국소 차원은 1이다.",
    "choices": [
      "축소되지 않는다.",
      "정칙이다.",
      "축소되지만 정칙이 아니다.",
      "국소 차원이 0이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "ag07.gortz.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\) 위의 \\(X=\\operatorname{Spec}k[x,y]/(x^2,xy,y^3)\\)와 \\(Y=\\operatorname{Spec}k[z]/(z^5)\\)를 생각하자. \\(\\mathbb A_k^1\\)으로의 사상은 각각 \\(t=y\\)와 \\(t=z^2\\)이다. 섬유곱 좌표환의 \\(k\\)-차원은? 답은 정수로 입력하라.",
    "why": "\\(y=z^2\\)를 대입하면 \\((x^2,xz^2,z^5)\\)가 남는다. 표준 단항식은 \\(1,z,z^2,z^3,z^4,x,xz\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "ag07.gortz.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)는 대수적으로 닫힌 특성 0의 체이다. \\(t=x^6\\) 및 \\(t=y^9\\)로 주어진 두 아핀 직선의 섬유곱은 몇 개의 기약성분을 갖는가? 답은 정수로 입력하라.",
    "why": "\\(x^6-y^9\\)는 세 개의 서로 다른 \\(x^2-\\zeta y^3\\)로 분해된다. 각각은 스케일링 후 첨점 곡선의 정역을 정의하므로 기약이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("gortz-wedhorn",4,["ag07.gortz.ch04"]);
MA.challenge.registerTopic("ag07.gortz.ch06",[
  {
    "id": "ag07.gortz.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "스킴이 축소 스킴이라는 조건과 동치인 것은?",
    "why": "축소성은 모든 줄기에서 멱영원이 없는 조건이다.",
    "choices": [
      "모든 줄기가 체이다.",
      "모든 국소환이 축소환이다.",
      "모든 열린집합이 연결이다.",
      "모든 점이 닫혀 있다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ag07.gortz.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)가 체일 때 \\(k[x,y]/(xy)\\)의 원점에서 정칙성이 실패하는 이유는?",
    "why": "최대 아이디얼의 생성원 두 개는 제곱을 법으로 독립이지만 국소 차원은 1이다.",
    "choices": [
      "국소환이 영환이다.",
      "국소환이 비뇌터환이다.",
      "접공간 차원이 국소 차원보다 작다.",
      "접공간 차원이 국소 차원보다 크다."
    ],
    "answerIndex": 3
  },
  {
    "id": "ag07.gortz.ch06.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(k\\)가 체일 때 다음 중 정규 스킴인 것은?",
    "why": "이는 정규 스킴인 아핀 직선과 한 점의 분리합이다. 나머지 선택지는 멱영원을 가지거나 교차점의 국소환이 정역이 아니다.",
    "choices": [
      "\\(\\operatorname{Spec}(k[t]\\times k)\\)",
      "\\(\\operatorname{Spec}k[t]/(t^2)\\)",
      "\\(\\operatorname{Spec}k[x,y]/(xy)\\)",
      "\\(\\operatorname{Spec}k[t]/(t^5)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag07.gortz.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k[x_1,\\ldots,x_5]/(x_1^2,x_2x_3)\\)의 원점에서 \\(\\dim_k\\mathfrak m/\\mathfrak m^2\\)를 구하라. 답은 정수로 입력하라.",
    "why": "정의 관계에 일차항이 없으므로 다섯 변수의 상이 기저이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ag07.gortz.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 국소 뇌터 스킴은 준콤팩트하다.",
    "why": "체의 스펙트럼을 무한히 분리합하면 국소 뇌터이지만 준콤팩트하지 않다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag07.gortz.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[t^3,t^4]\\), \\(B=k[t]\\)라 하자. 정규화 사상 \\(\\operatorname{Spec}B\\to\\operatorname{Spec}A\\)에 대한 옳은 설명은?",
    "why": "\\(t\\)는 분수체에 속하고 \\(T^3-t^3\\)의 근이다. \\(B\\)는 유한 정수적 확대이고 정규이다. 그러나 \\(t\\)는 \\(A\\)에 없으므로 동형이 아니다.",
    "choices": [
      "열린 몰입이다.",
      "동형이다.",
      "유한 쌍유리 사상이지만 동형은 아니다.",
      "분수체를 확대한다."
    ],
    "answerIndex": 2
  },
  {
    "id": "ag07.gortz.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[x,y]/(x^2,xy)\\)에서 축소인 점들의 집합은?",
    "why": "모든 소아이디얼은 \\(x\\)를 포함한다. \\(y\\)를 역원화하면 \\(x=0\\)이다. \\(y\\)도 포함하는 유일한 소아이디얼은 원점이고 그곳에서 \\(x\\)는 0이 아닌 멱영원이다.",
    "choices": [
      "전체 스펙트럼",
      "\\(D(y)\\)",
      "\\(V(y)\\)",
      "공집합"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag07.gortz.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[x,y,z]_{(x,y,z)}/(x^2,xy,y^2)\\)에서 최대 아이디얼을 \\(\\mathfrak m\\)이라 하자. \\(\\dim A-\\dim_k(\\mathfrak m/\\mathfrak m^2)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "축소환은 \\(k[z]_{(z)}\\)이므로 차원은 1이다. 관계가 모두 이차이므로 매장 차원은 3이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "ag07.gortz.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[t^4,t^5]\\), \\(B=k[t]\\)라 하자. \\(\\dim_k(B/A)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "반군에서 빠진 비음수 지수는 \\(1,2,3,6,7,11\\)이다. \\(12,13,14,15\\)는 모두 포함되고 4를 더하면 이후 모든 지수가 포함된다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("gortz-wedhorn",6,["ag07.gortz.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ag07.gortz.ch04.q01",
  "ag07.gortz.ch04.q02",
  "ag07.gortz.ch04.q03",
  "ag07.gortz.ch04.q04",
  "ag07.gortz.ch04.q05",
  "ag07.gortz.ch04.q06",
  "ag07.gortz.ch04.q07",
  "ag07.gortz.ch04.q08",
  "ag07.gortz.ch04.q09",
  "ag07.gortz.ch06.q01",
  "ag07.gortz.ch06.q02",
  "ag07.gortz.ch06.q03",
  "ag07.gortz.ch06.q04",
  "ag07.gortz.ch06.q05",
  "ag07.gortz.ch06.q06",
  "ag07.gortz.ch06.q07",
  "ag07.gortz.ch06.q08",
  "ag07.gortz.ch06.q09"
] });
