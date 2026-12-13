// Original bilingual chapter battles for brown-churchill.
'use strict';
MA.challenge.registerTopic("cx13.brown.ch11",[
  {
    "id": "cx13.brown.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "내각이 \\(3\\pi/2\\)인 유한 꼭짓점에 대응하는 Schwarz–Christoffel 도함수의 지수는?",
    "why": "지수는 내각을 \\(\\pi\\)로 나눈 뒤 1을 뺀 값이다.",
    "choices": [
      "\\(-1/2\\)",
      "\\(1/2\\)",
      "\\(3/2\\)",
      "\\(-3/2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx13.brown.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\operatorname{Im} z>0\\)에서 \\(0<\\arg z<\\pi\\)인 편각을 사용해 \\(f(z)=\\exp((\\log|z|+i\\arg z)/3)\\)라 정의한다. \\(f\\)의 상은?",
    "why": "반지름은 모든 양수를 취하고 편각은 원래 편각의 3분의 1이다.",
    "choices": [
      "\\(0<\\arg w<\\pi/3\\)",
      "\\(0<\\arg w<2\\pi/3\\)",
      "\\(0<\\arg w<\\pi\\)",
      "\\(-\\pi/3<\\arg w<0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx13.brown.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "볼록 팔각형의 모든 내각을 \\(\\theta_j\\)라 하자. \\(\\sum_{j=1}^{8}\\theta_j/\\pi\\)를 구하라. 정수로 답하라.",
    "why": "내각의 합은 \\((8-2)\\pi\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "cx13.brown.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 prevertex가 \\(2\\)인 사상 \\(f\\)에 대해 \\(g(z)=f(3z+1)\\)을 정의한다. 대응하는 새 prevertex는?",
    "why": "\\(3z+1=2\\)를 풀면 된다. 양의 기울기의 아핀 변환은 상반평면을 보존한다.",
    "choices": [
      "\\(7\\)",
      "\\(1\\)",
      "\\(1/3\\)",
      "\\(-1/3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx13.brown.ch11.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Schwarz–Christoffel 사상 \\(f(z)=A+CF(z)\\)의 두 연속된 유한 prevertex \\(a,b\\)에서 경계값이 \\(F(a)=1+i\\), \\(F(b)=4+5i\\)이다. 두 꼭짓점을 잇는 변의 길이가 \\(10\\)이면 \\(|C|^2\\)를 정수로 답하라.",
    "why": "평행이동 상수 \\(A\\)는 차를 취하면 소거된다. \\(|F(b)-F(a)|=|3+4i|=5\\)이므로 \\(5|C|=10\\), 따라서 \\(|C|^2=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx13.brown.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계 다각형으로의 Schwarz–Christoffel 사상에서 유한 prevertex의 지수 합이 \\(-7/4\\)이고 나머지 꼭짓점 하나의 prevertex가 무한대이다. 그 꼭짓점의 내각은?",
    "why": "\\(t=-1/z\\)로 바꾸면 도함수는 \\(t^{-1/4}\\)에 비례하는 선도항을 갖는다. 따라서 내각은 \\(3\\pi/4\\)이다.",
    "choices": [
      "\\(\\pi/4\\)",
      "\\(\\pi/2\\)",
      "\\(5\\pi/4\\)",
      "\\(3\\pi/4\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx13.brown.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 prevertex \\(x_j\\)가 유한한 유계 다각형의 Schwarz–Christoffel 사상에서 \\(f^\\prime(z)=C\\prod_j(z-x_j)^{\\alpha_j-1}\\)이다. 서로 이웃한 prevertex \\(a<b\\)가 유한한 변의 양 끝점에 대응한다. 이 변의 길이를 구하는 올바른 식은?",
    "why": "\\((a,b)\\)에서는 각 \\(t-x_j\\)의 부호가 변하지 않으므로 \\(f^\\prime(t)\\)의 편각이 일정하다. 따라서 적분에 방향 상쇄가 없고, 각 인자의 절댓값을 곱한 뒤 적분하면 된다.",
    "choices": [
      "\\(|C|\\int_a^b\\prod_j|t-x_j|^{\\alpha_j}\\,dt\\)",
      "\\(|C|\\int_a^b\\prod_j|t-x_j|^{\\alpha_j-1}\\,dt\\)",
      "\\(|C|\\prod_j\\int_a^b|t-x_j|^{\\alpha_j-1}\\,dt\\)",
      "\\(|C|(b-a)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx13.brown.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단순 유계 직교 다각형에 오목 꼭짓점이 3개 있다. 모든 내각이 \\(\\pi/2\\) 또는 \\(3\\pi/2\\)일 때 볼록 꼭짓점 수를 구하라. 정수로 답하라.",
    "why": "볼록 꼭짓점 수를 \\(m\\)이라 하면 외각 합은 \\((m-3)\\pi/2=2\\pi\\)이므로 \\(m=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "cx13.brown.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반평면의 자기동형으로 서로 다른 네 개의 실수 prevertex를 임의의 다른 네 개의 실수 prevertex에 순서대로 대응시킬 수 있다.",
    "why": "거짓이다. 자기동형은 실수 Möbius 변환이며 교차비를 보존한다. 순서가 같아도 교차비가 다르면 불가능하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("brown-churchill",11,["cx13.brown.ch11"]);
MA.challenge.registerTopic("cx13.brown.ch12",[
  {
    "id": "cx13.brown.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원판의 Poisson 적분으로 경계값 \\(g(e^{it})=2+\\cos t\\)를 확장한 조화함수의 원점 값은?",
    "why": "원점의 Poisson 커널은 1이므로 경계값의 평균인 2를 얻는다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx13.brown.ch12.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "상반평면의 Poisson 커널을 \\(P_y(s)=y/[\\pi(s^2+y^2)]\\)로 둔다. \\(P_2(0)/P_1(0)\\)은?",
    "why": "\\(P_y(0)=1/(\\pi y)\\)이므로 비는 \\(1/2\\)이다.",
    "choices": [
      "\\(1/4\\)",
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx13.brown.ch12.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "상반평면에서 실수축의 경계 함수 \\(g=\\mathbf{1}_{[-1,1]}\\)의 Poisson 확장을 \\(u\\)라 하자. \\(3u(i/\\sqrt{3})\\)을 정수로 답하라.",
    "why": "높이 \\(y\\)에서 \\(u(iy)=\\pi^{-1}\\int_{-1}^{1}y/(t^2+y^2)\\,dt=(2/\\pi)\\arctan(1/y)\\)이다. \\(y=1/\\sqrt{3}\\)이면 \\(u(iy)=2/3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx13.brown.ch12.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판의 Poisson 커널 \\(P_r(t)=(1-r^2)/(1-2r\\cos t+r^2)\\)을 \\(r=1/2\\)에서 생각하자. \\(t\\)에 대한 최댓값과 최솟값의 비는?",
    "why": "분모는 \\(t=0\\)에서 \\((1-r)^2\\)로 최소이고, \\(t=\\pi\\)에서 \\((1+r)^2\\)로 최대이다. 따라서 커널의 최댓값과 최솟값의 비는 \\(((1+r)/(1-r))^2=9\\)이다.",
    "choices": [
      "\\(1/9\\)",
      "\\(3\\)",
      "\\(1\\)",
      "\\(9\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx13.brown.ch12.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판에서 경계값 \\(g(e^{it})=6\\cos t+4\\sin(2t)\\)의 Poisson 확장을 \\(u\\)라 하자. \\(u\\)의 원점에서의 \\(x\\)방향 편미분 \\(\\partial u/\\partial x\\)를 정수로 답하라.",
    "why": "첫째 모드는 \\(6x\\), 둘째 모드는 \\(4\\operatorname{Im}(z^2)=8xy\\)로 확장된다. 원점에서 \\(x\\)방향 편미분은 \\(6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "cx13.brown.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(w=(z-i)/(z+i)\\)로 상반평면을 단위원판에 보낸다. 실수축의 Lebesgue 측도 \\(dt\\)에 대한 원판 원점의 정규화된 경계 호길이 측도의 당김 밀도는?",
    "why": "실수 \\(t\\)에서 \\(|w'(t)|=2/(1+t^2)\\)이다. 이를 \\(2\\pi\\)로 나누면 상반평면의 점 \\(i\\)에 대한 Poisson 밀도가 된다.",
    "choices": [
      "\\(1/[\\pi(1+t^2)]\\)",
      "\\(2/[\\pi(1+t^2)]\\)",
      "\\(1/[2\\pi(1+t^2)]\\)",
      "\\(1/[\\pi(1+t^2)^2]\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx13.brown.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반평면에서 음이 아닌 두 유계 가측 경계함수 \\(g,h\\)의 Poisson 확장을 각각 \\(U,V\\)라 하자. \\(g(t)\\le h(t)\\)가 거의 모든 \\(t\\)에서 성립하고 양의 Lebesgue 측도를 갖는 집합에서 부등식이 엄격하다. 반드시 성립하는 것은?",
    "why": "경계 차 \\(h-g\\)가 거의 모든 곳에서 음이 아니고 양의 측도에서 양수이다. 모든 내부점의 Poisson 밀도는 실수축 전체에서 엄격히 양수이므로, 차를 이 밀도에 대해 적분한 \\(V-U\\)도 모든 내부점에서 양수이다.",
    "choices": [
      "\\(U=V\\)일 수도 있다.",
      "\\(U<V\\)는 경계에서 가까운 내부점에서만 성립한다.",
      "모든 내부점에서 \\(U<V\\)이다.",
      "\\(V-U\\)는 양의 상수여야 한다."
    ],
    "answerIndex": 2
  },
  {
    "id": "cx13.brown.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반평면에서 양의 실수축의 지시함수의 Poisson 확장을 \\(u\\)라 하자. \\(u(z^2)\\)를 제1사분면에서 정의한다. \\(z=e^{i\\pi/8}\\)에서 \\(8u(z^2)\\)의 값을 구하라. 정수로 답하라.",
    "why": "Poisson 적분을 계산하면 \\(u(w)=1-\\arg(w)/\\pi\\)이다. 제곱은 편각을 두 배로 하므로 \\(u(z^2)=3/4\\)이고 답은 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "cx13.brown.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판의 음이 아닌 조화함수가 거의 모든 경계점에서 반지름을 따라 \\(0\\)으로 수렴하면, 그 함수는 반드시 영함수이다. 조화함수 자체의 유계성은 가정하지 않는다.",
    "why": "거짓이다. \\(u(z)=\\operatorname{Re}((1+z)/(1-z))=(1-|z|^2)/|1-z|^2\\)는 양의 조화함수이고, \\(1\\)을 제외한 모든 경계점에서 반지름 극한이 \\(0\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("brown-churchill",12,["cx13.brown.ch12"]);
