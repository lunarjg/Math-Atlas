// Original bilingual chapter battles for papadopoulos-metric.
'use strict';
MA.challenge.registerTopic("mg06.papadopoulos.ch03",[
  {
    "id": "mg06.papadopoulos.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "거리공간 \\((X,d)\\)의 공집합이 아닌 부분집합 \\(A\\)에 대해 \\(f(x)=\\inf_{a\\in A}d(x,a)\\)라 하자. \\(A\\)가 닫혀 있다는 가정 없이 반드시 성립하는 것은?",
    "why": "각 \\(a\\in A\\)에 대해 \\(d(x,a)\\le d(x,y)+d(y,a)\\)이다. 하한을 취하고 \\(x,y\\)를 바꾸어 적용하면 \\(|f(x)-f(y)|\\le d(x,y)\\)를 얻는다.",
    "choices": [
      "함수 \\(f\\)는 항상 일대일이다.",
      "함수 \\(f\\)는 항상 상수이다.",
      "함수 \\(f\\)는 \\(1\\)-Lipschitz이다.",
      "함수 \\(f\\)의 영점 집합은 반드시 \\(A\\)와 같다."
    ],
    "answerIndex": 2
  },
  {
    "id": "mg06.papadopoulos.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 거리에서 \\(f(x,y)=x+2y\\)의 최소 Lipschitz 상수는?",
    "why": "Cauchy–Schwarz 부등식에서 상계가 나오며 방향 \\((1,2)\\)에서 등호가 성립한다.",
    "choices": [
      "\\(2\\)",
      "\\(\\sqrt5\\)",
      "\\(3\\)",
      "\\(5\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "mg06.papadopoulos.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 집합에 보통 거리를 주고 \\(f(n)=(-1)^n\\)으로 둔다. 최소 Lipschitz 상수는?",
    "why": "출력 거리는 최대 2이고 입력 거리는 최소 1이다. 인접 정수에서 등호가 성립한다.",
    "choices": [
      "0",
      "1",
      "\\(\\sqrt2\\)",
      "2"
    ],
    "answerIndex": 3
  },
  {
    "id": "mg06.papadopoulos.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실직선 위에서 \\(f(x)=\\max\\{2x,0\\}\\), \\(g(t)=\\min\\{t,0\\}\\)이다. 합성 \\(g\\circ f\\)의 최적 Lipschitz 상수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(f(x)\\ge0\\)인 모든 \\(x\\)에 대해 \\(g(f(x))=0\\)이므로 합성은 상수이고, 최적 상수는 \\(0\\)이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "mg06.papadopoulos.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "보통 거리를 갖는 \\(X=\\{0,1,4\\}\\)에서 \\(f(0)=0,f(1)=4,f(4)=6\\)이다. 상에 정의된 역함수의 최적 Lipschitz 상수의 두 배를 구하라. 답은 정수로 입력하라.",
    "why": "서로 다른 두 점을 비교하는 역함수의 거리 비율은 \\(1/4,4/6,3/2\\)이다. 최댓값이 \\(3/2\\)이므로 그 두 배는 \\(3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "mg06.papadopoulos.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "보통 거리의 \\([0,1]\\)에서 \\(f(x)=x^2\\)이다. \\(f^{-1}\\)가 Hölder 연속인 최대 지수는?",
    "why": "제곱근 차이는 입력 차이의 제곱근 이하이다. 0과 t를 비교하면 더 큰 지수에서는 비가 발산한다.",
    "choices": [
      "\\(1/2\\)",
      "\\(2/3\\)",
      "\\(1\\)",
      "\\(2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "mg06.papadopoulos.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "완비 거리공간에서 1/2-축소사상 f가 \\(d(x,f(x))=6\\)을 만족한다. 고정점 p까지 거리의 보편적 최적 상계는?",
    "why": "삼각부등식으로 \\(d(x,p)\\le6+d(x,p)/2\\)이다. 실수선의 \\(f(t)=t/2,x=12\\)에서 달성된다.",
    "choices": [
      "6",
      "9",
      "12",
      "18"
    ],
    "answerIndex": 2
  },
  {
    "id": "mg06.papadopoulos.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "보통 거리의 실수선에서 \\(f(x)=2x+|x|\\)이다. \\(\\operatorname{Lip}(f)\\operatorname{Lip}(f^{-1})\\)를 구하라. 답은 정수로 입력하라.",
    "why": "두 반직선의 기울기는 1과 3이며 0을 가로지르는 할선 기울기는 그 가중평균이다. 따라서 두 최적 상수는 3과 1이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "mg06.papadopoulos.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "공집합이 아닌 완비 거리공간에서 서로 다른 두 점 사이의 거리를 항상 엄격히 줄이는 모든 자기 사상은 고정점을 갖는다.",
    "why": "반례: \\(X=[1,\\infty),f(x)=x+1/x\\). 서로 다른 x,y의 거리 비는 \\(1-1/(xy)\\)로 1 미만이고 고정점은 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("papadopoulos-metric",3,["mg06.papadopoulos.ch03"]);
MA.challenge.registerTopic("mg06.papadopoulos.ch04",[
  {
    "id": "mg06.papadopoulos.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "평면의 맨해튼 거리에서 \\((1,-2),(4,2)\\) 사이 거리는?",
    "why": "좌표 차이의 절댓값 합은 3+4=7이다.",
    "choices": [
      "5",
      "7",
      "4",
      "25"
    ],
    "answerIndex": 1
  },
  {
    "id": "mg06.papadopoulos.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "길이 \\(10\\)인 구간 \\([0,10]\\)의 두 끝을 하나로 붙이고 길이로 잰 최단경로 거리를 사용한다. 원래 좌표 \\(2\\)와 \\(9\\)에 해당하는 점 사이의 거리는?",
    "why": "두 방향의 호 길이는 \\(9-2=7\\)과 \\(10-7=3\\)이다. 최단경로 거리는 작은 값 \\(3\\)이다.",
    "choices": [
      "3",
      "5",
      "7",
      "9"
    ],
    "answerIndex": 0
  },
  {
    "id": "mg06.papadopoulos.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "보통 거리 d를 갖는 실수선에서 \\(\\rho=\\min(d,2)\\)이다. \\(\\rho(0,5)+\\rho(5,6)\\)는?",
    "why": "각 항은 2와 1이다.",
    "choices": [
      "6",
      "4",
      "2",
      "3"
    ],
    "answerIndex": 3
  },
  {
    "id": "mg06.papadopoulos.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "세 점 A,B,C의 거리가 \\(d(A,B)=4,d(B,C)=7,d(A,C)=t\\)이다. 거리공간을 만드는 양의 정수 t의 개수는?",
    "why": "삼각부등식은 \\(3\\le t\\le11\\)과 동치이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "mg06.papadopoulos.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수선에서 집합 \\(A=\\{0,4\\},B=\\{1,2,7\\}\\)의 Hausdorff 거리를 구하라. 답은 정수로 입력하라.",
    "why": "A에서 B까지 최근접 거리의 최댓값은 2, 반대 방향은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "mg06.papadopoulos.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수선의 \\(d_p(x,y)=|x-y|^p\\)가 거리인 동시에 보통 거리와 전역 bi-Lipschitz 동치가 되는 양의 p는?",
    "why": "p>1은 0,1,2의 삼각부등식을 위반한다. 0<p<1에서는 거리 비 \\(t^{p-1}\\)가 0 근처에서 발산한다. p=1만 가능하다.",
    "choices": [
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(2\\)",
      "All positive p"
    ],
    "answerIndex": 1
  },
  {
    "id": "mg06.papadopoulos.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "네 꼭짓점의 단위 정사각형 순환 그래프에 최단경로 거리 d를 준다. 같은 꼭짓점의 유클리드 거리 e에 대해 항등사상의 왜곡 \\(\\operatorname{Lip}(id_{d\\to e})\\operatorname{Lip}(id_{e\\to d})\\)은?",
    "why": "인접점의 두 거리는 1이고 대각점은 각각 2와 제곱근 2이다. 최적 상수는 1과 제곱근 2이다.",
    "choices": [
      "1",
      "\\(2\\)",
      "\\(\\sqrt2\\)",
      "\\(2\\sqrt2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "mg06.papadopoulos.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "세 점의 서로 다른 거리들이 2,3,4이다. \\(\\rho(x,y)=d(x,y)^2\\)를 간선 가중치로 하는 완전 그래프의 최단경로 거리 δ를 만든다. \\(\\sum_{\\{x,y\\}}(\\rho(x,y)-\\delta(x,y))\\)를 구하라. 합은 서로 다른 비순서 점쌍 전체에 대해 취한다. 답은 정수로 입력하라.",
    "why": "가중치 4,9,16 중 16만 우회 경로 13으로 줄어든다. 차이의 합은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "mg06.papadopoulos.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "같은 집합 위의 두 완비 거리함수가 같은 위상을 유도하면 항등사상은 반드시 양방향 Lipschitz이다.",
    "why": "\\(\\mathbb R\\)에서 \\(d(x,y)=|x-y|\\)와 \\(\\rho(x,y)=|x^3-y^3|\\)를 잡는다. 세제곱 함수는 실직선의 자기 위상동형이며 \\((\\mathbb R,\\rho)\\)를 보통의 완비 실직선으로 보내는 등거리 동형이다. 따라서 두 거리는 완비이고 위상은 같지만, \\(y=0\\)일 때 비율 \\(\\rho(x,0)/d(x,0)=x^2\\)는 위로 유계가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("papadopoulos-metric",4,["mg06.papadopoulos.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "mg06.papadopoulos.ch03.q01",
  "mg06.papadopoulos.ch03.q02",
  "mg06.papadopoulos.ch03.q03",
  "mg06.papadopoulos.ch03.q04",
  "mg06.papadopoulos.ch03.q05",
  "mg06.papadopoulos.ch03.q06",
  "mg06.papadopoulos.ch03.q07",
  "mg06.papadopoulos.ch03.q08",
  "mg06.papadopoulos.ch03.q09",
  "mg06.papadopoulos.ch04.q01",
  "mg06.papadopoulos.ch04.q02",
  "mg06.papadopoulos.ch04.q03",
  "mg06.papadopoulos.ch04.q04",
  "mg06.papadopoulos.ch04.q05",
  "mg06.papadopoulos.ch04.q06",
  "mg06.papadopoulos.ch04.q07",
  "mg06.papadopoulos.ch04.q08",
  "mg06.papadopoulos.ch04.q09"
] });
