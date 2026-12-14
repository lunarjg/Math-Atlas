// Original bilingual chapter battles for harris-ag.
'use strict';
MA.challenge.registerTopic("ag09.harris.ch02",[
  {
    "id": "ag09.harris.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 아핀 직선에서 전역 정칙함수인 것은?",
    "why": "아핀 직선의 좌표환은 \\(\\mathbb C[t]\\)이다. 나머지는 극점을 갖는다.",
    "choices": [
      "\\(1/t\\)",
      "\\(t^2-1\\)",
      "\\(1/(t-1)\\)",
      "\\(t/(t+1)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag09.harris.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(D(x)\\subset\\mathbb A^2\\)의 좌표환은?",
    "why": "주 열린집합에서는 \\(x\\)를 가역화한다.",
    "choices": [
      "\\(\\mathbb C[x,y]/(x)\\)",
      "\\(\\mathbb C(x,y)\\)",
      "\\(\\mathbb C[x,x^{-1},y]\\)",
      "\\(\\mathbb C[y]\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag09.harris.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "사상 \\(t\\mapsto(t,t^2)\\)의 상은?",
    "why": "첫 좌표가 매개변수이므로 정확히 포물선 전체이다.",
    "choices": [
      "\\(V(y-x^2)\\)",
      "\\(V(x-y^2)\\)",
      "\\(V(xy)\\)",
      "\\(\\mathbb A^2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag09.harris.ch02.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "아핀 곡선 \\(y=x^3\\)에서 \\(x\\ne1\\)일 때 정의한 함수 \\((y-1)/(x-1)\\)는 곡선 전체로 정칙 연장된다. \\((1,1)\\)에서 연장된 함수의 값을 구하라. 답은 정수로 입력하라.",
    "why": "곡선 위에서 \\(x\\ne1\\)이면 주어진 몫은 \\(x^2+x+1\\)과 같다. 이 다항식이 정칙 연장을 주며 \\(x=1\\)에서 값은 \\(3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ag09.harris.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소수 위에서 사상 \\(t\\mapsto t^4\\)의 값 16 위에 있는 서로 다른 점의 수는? 답은 정수로 입력하라.",
    "why": "다항식 \\(t^4-16\\)은 도함수와 공통근이 없어 네 근이 모두 다르다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ag09.harris.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "첨점 곡선 \\(C=V(y^2-x^3)\\)에 대한 \\(t\\mapsto(t^2,t^3)\\)의 성질은?",
    "why": "원점 밖에서 역은 \\(y/x\\)이고 원점의 원상은 하나이다. 그러나 \\(t\\notin\\mathbb C[t^2,t^3]\\)이므로 역은 정칙이 아니다.",
    "choices": [
      "단사이나 전사가 아니다",
      "전사이나 단사가 아니다",
      "동형이다",
      "전단사 정칙사상이지만 동형은 아니다"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag09.harris.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 아핀 사상 \\(F(x,y)=(x,xy)\\)의 상과 닫힘은?",
    "why": "첫 좌표가 0이 아니면 임의의 둘째 좌표가 가능하다. 첫 좌표가 0이면 원점만 가능하다. 주 열린집합이 조밀하다.",
    "choices": [
      "상은 전체 평면이다",
      "상은 \\(D(x)\\cup\\{(0,0)\\}\\), 닫힘은 전체 평면이다",
      "상은 두 좌표축이다",
      "상은 닫힌 진부분집합이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag09.harris.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H=V(xy-1)\\subset\\mathbb A^2_{\\mathbb C}\\)라 하자. 정칙사상 \\(f:H\\to\\mathbb C^*\\)가 \\(f(1,1)=2\\)를 만족하고, \\(x\\)의 유리함수로 본 \\(f(x,1/x)\\)가 무한대에서 \\(3\\)차 극점을 갖는다. \\(f(-1,-1)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "좌표환은 \\(\\mathbb C[x,x^{-1}]\\)이고 그 가역원은 \\(cx^m\\) 꼴이다. 실제로 로랑 다항식 두 개를 곱하면 각각의 최소 지수끼리, 최대 지수끼리 더해지므로 가역인 로랑 다항식에는 지수가 하나뿐이다. 극점 차수로부터 \\(m=3\\), \\(f(1,1)=2\\)로부터 \\(c=2\\)이므로 \\(f(-1,-1)=-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "ag09.harris.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기약성을 가정하지 않은 복소 아핀 대수집합 사이의 전사 정칙사상 \\(f:X\\to Y\\)에서 \\(X\\)가 기약이면 \\(Y\\)도 기약이며, 역도 항상 성립한다.",
    "why": "연속 전사상은 기약성을 보존하지만 역은 거짓이다. 두 좌표축의 합집합에서 첫 좌표로의 사영은 기약인 아핀 직선 위로 전사이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("harris-ag",2,["ag09.harris.ch02"]);
MA.challenge.registerTopic("ag09.harris.ch03",[
  {
    "id": "ag09.harris.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "사영공간 \\(\\mathbb P^2\\)에서 \\([1:2:3]\\)과 같은 점은?",
    "why": "모든 좌표에 같은 영이 아닌 스칼라를 곱한다.",
    "choices": [
      "\\([1:2:6]\\)",
      "\\([2:2:3]\\)",
      "\\([2:4:6]\\)",
      "\\([0:2:3]\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag09.harris.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(V(XZ-Y^2)\\subset\\mathbb P^2\\)의 아핀 원뿔은?",
    "why": "동일한 동차방정식을 아핀 공간에서 사용하며 꼭짓점도 포함한다.",
    "choices": [
      "\\(V(xz-y^2)\\subset\\mathbb A^3\\)",
      "\\(V(xz-y^2-1)\\)",
      "\\(V(x-y)\\)",
      "\\(\\mathbb A^3\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag09.harris.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb P^1\\times\\mathbb P^1\\)의 Segre 상을 좌표 \\([a:b:c:d]=[su:sv:tu:tv]\\)로 나타낼 때 방정식은?",
    "why": "행렬의 랭크가 \\(1\\)이므로 행렬식이 0이다. 역으로 랭크 \\(1\\)인 행렬은 두 벡터의 외적으로 분해된다.",
    "choices": [
      "\\(ab-cd=0\\)",
      "\\(ad-bc=0\\)",
      "\\(ac-bd=0\\)",
      "\\(a+d=0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag09.harris.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb P^2\\times\\mathbb P^3\\)의 차원을 구하라. 답은 정수로 입력하라.",
    "why": "곱의 차원은 \\(2+3=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ag09.harris.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb P^2\\times\\mathbb P^2\\)의 표준 Segre 매장의 대상 사영공간 차원은? 답은 정수로 입력하라.",
    "why": "좌표곱은 9개이므로 대상은 \\(\\mathbb P^8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "ag09.harris.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 사영평면에서 \\(p=[0:0:1]\\) 중심의 사영 \\([X:Y:Z]\\mapsto[X:Y]\\)에 대해 옳은 것은?",
    "why": "정의역에서 각 섬유는 중심을 뺀 직선이다. 서로 다른 두 직선을 따라 중심에 접근하면 서로 다른 극한을 얻어 연장할 수 없다.",
    "choices": [
      "전체 평면에서 정칙이다",
      "중심을 제거하면 단사이다",
      "중심을 제거하면 전사이고 중심으로 정칙 연장되지 않는다",
      "상은 한 점이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag09.harris.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 사영평면의 원뿔곡선 \\(XZ=Y^2\\)을 중심 \\([0:1:0]\\)에서 \\([X:Z]\\)로 사영한다. 옳은 것은?",
    "why": "중심은 곡선 밖에 있다. 매개화 \\([s^2:st:t^2]\\)에서 사영은 \\([s^2:t^2]\\)이므로 일반 섬유는 두 점이고 두 좌표점 위에서는 한 점이다.",
    "choices": [
      "정의되지 않는 곡선 위 점이 있다",
      "모든 섬유가 한 점이다",
      "모든 섬유가 두 점이다",
      "일반 섬유는 두 점이고 정확히 두 대상점의 섬유는 한 점이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag09.harris.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "좌표가 \\([a:b:c:d]\\)인 복소 사영공간 \\(\\mathbb P^3\\)에서 Segre 곡면 \\(\\mathbb P^1\\times\\mathbb P^1\\)에 포함되고 \\([1:0:0:0]\\)을 지나는 서로 다른 사영직선의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "직선을 생성하는 두 번째 벡터에서 첫 좌표에 해당하는 만큼 첫 번째 벡터를 빼면 두 번째 점을 \\([0:b:c:d]\\)로 쓸 수 있다. 직선의 좌표를 \\([\\lambda:\\mu]\\)라 하면 행렬식은 \\(\\lambda\\mu d-\\mu^2bc\\)이다. 항등적으로 영이려면 \\(d=0\\), \\(bc=0\\)이어야 한다. \\((b,c)\\ne(0,0)\\)이므로 둘 중 하나만 영이 아닌 두 가지 경우가 각각 한 직선을 준다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ag09.harris.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "사영 중심과 만나지 않는 닫힌 복소 사영 부분다양체 중에서, 선형 사영에 의한 상이 자리스키 닫힌집합이 아닌 예가 존재한다.",
    "why": "중심과 만나지 않으면 제한은 정칙사상이다. 사영다양체는 완비이므로 그 상은 닫혀 있다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("harris-ag",3,["ag09.harris.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ag09.harris.ch02.q01",
  "ag09.harris.ch02.q02",
  "ag09.harris.ch02.q03",
  "ag09.harris.ch02.q04",
  "ag09.harris.ch02.q05",
  "ag09.harris.ch02.q06",
  "ag09.harris.ch02.q07",
  "ag09.harris.ch02.q08",
  "ag09.harris.ch02.q09",
  "ag09.harris.ch03.q01",
  "ag09.harris.ch03.q02",
  "ag09.harris.ch03.q03",
  "ag09.harris.ch03.q04",
  "ag09.harris.ch03.q05",
  "ag09.harris.ch03.q06",
  "ag09.harris.ch03.q07",
  "ag09.harris.ch03.q08",
  "ag09.harris.ch03.q09"
] });
