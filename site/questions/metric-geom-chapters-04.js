// Original bilingual chapter battles for bridson-haefliger.
'use strict';
MA.challenge.registerTopic("mg04.bridson.ch04",[
  {
    "id": "mg04.bridson.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(N(x,y)=|x+y|+|x-y|\\)와 같은 식은?",
    "why": "절댓값이 큰 좌표를 기준으로 부호를 나누면 두 항의 합은 그 절댓값의 두 배이다.",
    "choices": [
      "\\(|x|+|y|\\)",
      "\\(2|x+y|\\)",
      "\\(2\\max(|x|,|y|)\\)",
      "\\(\\sqrt{x^2+y^2}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "mg04.bridson.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^2\\)에 최대 노름을 준다. \\((0,0)\\)과 \\((4,2)\\)의 거리 중점인 점은?",
    "why": "양 끝점까지 거리가 모두 2여야 한다. \\((2,0)\\)은 이를 만족한다.",
    "choices": [
      "\\((1,1)\\)",
      "\\((2,0)\\)",
      "\\((2,3)\\)",
      "\\((3,1)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "mg04.bridson.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(N(x,y)=|x|+2|y|\\)에서 선형함수 \\(f(x,y)=3x-4y\\)의 쌍대 노름은?",
    "why": "\\(|f|\\le 3N\\)이고 \\((1,0)\\)에서 등호이다.",
    "choices": [
      "\\(2\\)",
      "\\(4\\)",
      "\\(7\\)",
      "\\(3\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "mg04.bridson.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(N(x,y,z)=|x-y|+|y-z|+|z|\\)에서 \\((3,-1,2)\\)의 노름을 구하라. 답은 정수로 입력하라.",
    "why": "가역 선형 좌표변환으로 얻은 노름이며 값은 \\(4+3+2=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "mg04.bridson.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 노름공간에서 아핀 선분은 상수 속도 측지선이다.",
    "why": "두 매개변수 사이 거리는 \\(|t-s|N(v-u)\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "mg04.bridson.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(N(x,y)=\\max(|x|,|y|,|x+y|)\\)에서 \\((0,0)\\)과 \\((2,0)\\) 사이 측지선에 관한 옳은 설명은?",
    "why": "시작점에서 거리 \\(s\\in[0,2]\\)인 측지선 위의 점을 \\((a,b)\\)라 하자. 양 끝점까지의 거리로부터 \\(|a|\\le s\\)와 \\(|2-a|\\le2-s\\)이므로 \\(a=s\\)이다. 좌표의 합에도 같은 경계를 적용하면 \\(|s+b|\\le s\\)와 \\(|2-s-b|\\le2-s\\)이므로 \\(b=0\\)이다.",
    "choices": [
      "유일하다",
      "중점이 무한히 많다",
      "측지선이 없다",
      "중점은 정확히 두 개이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "mg04.bridson.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 지지 실수 수열 공간에 합 노름을 준다. \\(s_n=\\sum_{k=1}^n2^{-k}e_k\\)에 대한 옳은 설명은?",
    "why": "꼬리 합은 0으로 수렴하지만 좌표별 극한은 무한 지지를 갖는다. 따라서 코시이나 공간 안에서 수렴하지 않는다.",
    "choices": [
      "코시가 아니다",
      "공간 안에서 수렴한다",
      "코시이지만 공간 안에서 수렴하지 않는다",
      "유계가 아니다"
    ],
    "answerIndex": 2
  },
  {
    "id": "mg04.bridson.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(N(x,y)=|x+y|+2|x-y|\\)에서 \\(T(x,y)=(2x+y,x+2y)\\)의 연산자 노름을 구하라. 답은 정수로 입력하라.",
    "why": "합 좌표는 3배, 차 좌표는 그대로이다. 비율은 최대 3이며 \\(x=y\\ne0\\)에서 달성된다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "mg04.bridson.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^3\\)의 합 노름에서 \\(u=(2,-3,4)\\)와 부분공간 \\(H=\\{(t,t,t):t\\in\\mathbb R\\}\\) 사이 거리를 구하라. 답은 정수로 입력하라.",
    "why": "\\(|2-t|+|-3-t|+|4-t|\\ge7\\)이며 중앙값 \\(t=2\\)에서 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  }
]);
MA.challenge.assignTopics("bridson-haefliger",4,["mg04.bridson.ch04"]);
MA.challenge.registerTopic("mg04.bridson.ch05",[
  {
    "id": "mg04.bridson.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 거리공간의 곱에 합 거리를 준다. 두 좌표 거리가 각각 3, 5이면 곱 거리는?",
    "why": "정의에 따라 \\(3+5=8\\)이다.",
    "choices": [
      "\\(5\\)",
      "\\(8\\)",
      "\\(34\\)",
      "\\(15\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "mg04.bridson.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수선 두 개를 각각 원점에서 붙이고 경로 거리를 준다. 서로 다른 복사본의 좌표 -3과 4 사이 거리는?",
    "why": "모든 경로는 접합점을 지나므로 \\(3+4=7\\)이다.",
    "choices": [
      "\\(1\\)",
      "\\(4\\)",
      "\\(5\\)",
      "\\(7\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "mg04.bridson.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "거리 \\(d\\)를 \\(\\min(d,2)\\)로 바꾼다. 항상 보존되는 것은?",
    "why": "반지름 2 미만의 열린 공은 같으므로 위상이 같다. 실수선에서는 지름과 큰 거리 및 측지성이 달라진다.",
    "choices": [
      "위상",
      "지름",
      "모든 거리",
      "측지공간 성질"
    ],
    "answerIndex": 0
  },
  {
    "id": "mg04.bridson.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "길이가 13인 거리 원에서 호 길이 좌표 2와 11 사이의 내재적 거리를 구하라. 답은 정수로 입력하라.",
    "why": "두 호의 길이는 9와 4이므로 최솟값은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "mg04.bridson.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "최대 곱 거리에서 두 완비 거리공간의 곱은 완비이다.",
    "why": "코시 수열의 각 좌표가 코시이고 좌표별 극한으로 최대 거리에서도 수렴한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "mg04.bridson.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\mathbb R\\setminus\\{0\\}\\)에 유클리드 부분공간 거리를 준다. \\(X\\)의 완비화에 관한 옳은 설명은?",
    "why": "실수선에서 조밀하므로 완비화는 실수선이다. 원래 공간은 -1과 1을 잇는 연속 경로조차 없지만 완비화는 측지공간이다.",
    "choices": [
      "두 원점이 추가된다",
      "한 점이 추가되고 측지공간이 된다",
      "완비화도 비연결이다",
      "이미 완비이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "mg04.bridson.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R\\)에서 양의 정수 평행이동으로 생성되는 군의 궤도 공간에 \\(\\bar d([x],[y])=\\inf_{n\\in\\mathbb Z}|x-y-n|\\)을 준다. 옳은 설명은?",
    "why": "가장 가까운 정수까지 거리는 최대 \\(1/2\\)이고 반정수에서 달성된다. 반정수 차이의 두 점 사이에는 서로 다른 두 최단 호가 있다.",
    "choices": [
      "지름은 1이다",
      "서로 다른 모든 궤도의 거리는 0이다",
      "지름은 \\(1/2\\)이고 측지선은 항상 유일하지는 않다",
      "완비가 아니다"
    ],
    "answerIndex": 2
  },
  {
    "id": "mg04.bridson.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 실직선 복사본의 원점끼리, 또 좌표 \\(6\\)인 점끼리 붙인다. 경로 거리에서 첫 복사본의 좌표 \\(1\\)인 점과 둘째 복사본의 좌표 \\(4\\)인 점의 거리를 구하라. 답은 정수로 입력하라.",
    "why": "경로는 먼저 붙인 점을 지나야 한다. 처음 지나는 점의 좌표가 \\(a\\in\\{0,6\\}\\)이면 공통 좌표 사상이 \\(1\\)-Lipschitz이므로 길이는 \\(|1-a|+|4-a|\\) 이상이다. 각 붙인 점을 거치는 직접 경로가 이 하한을 달성하므로 거리는 \\(\\min(5,7)=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "mg04.bridson.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "둘레가 \\(14\\)인 거리 원에서 호 길이 좌표가 각각 \\(\\{0,4,9\\}\\), \\(\\{2,6\\}\\)인 집합을 \\(A,B\\)라 하자. 두 집합 사이의 하우스도르프 거리를 구하라. 답은 정수로 입력하라.",
    "why": "원의 짧은 호를 이용하면 \\(A\\)의 각 점에서 \\(B\\)까지의 거리는 \\(2,2,3\\)이고, \\(B\\)의 각 점에서 \\(A\\)까지의 거리는 \\(2,2\\)이다. 두 방향의 최댓값 중 큰 값인 \\(3\\)이 하우스도르프 거리이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("bridson-haefliger",5,["mg04.bridson.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "mg04.bridson.ch04.q01",
  "mg04.bridson.ch04.q02",
  "mg04.bridson.ch04.q03",
  "mg04.bridson.ch04.q04",
  "mg04.bridson.ch04.q05",
  "mg04.bridson.ch04.q06",
  "mg04.bridson.ch04.q07",
  "mg04.bridson.ch04.q08",
  "mg04.bridson.ch04.q09",
  "mg04.bridson.ch05.q01",
  "mg04.bridson.ch05.q02",
  "mg04.bridson.ch05.q03",
  "mg04.bridson.ch05.q04",
  "mg04.bridson.ch05.q05",
  "mg04.bridson.ch05.q06",
  "mg04.bridson.ch05.q07",
  "mg04.bridson.ch05.q08",
  "mg04.bridson.ch05.q09"
] });
