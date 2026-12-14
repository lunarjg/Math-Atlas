// Original bilingual chapter battles for lee-smooth.
'use strict';
MA.challenge.registerTopic("dt17.lee.ch03",[
  {
    "id": "dt17.lee.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^2\\)의 원점에서 접벡터를 나타내는 미분 연산자는?",
    "why": "방향미분은 선형이고 Leibniz 법칙을 만족한다.",
    "choices": [
      "\\(f\\mapsto f(0)\\)",
      "\\(f\\mapsto \\partial_x f(0)\\)",
      "\\(f\\mapsto 1\\)",
      "\\(f\\mapsto f(0)^2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt17.lee.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(x,y)=(xy,x+y)\\)일 때 \\(dF_{(2,3)}(1,-1)\\)은?",
    "why": "Jacobian의 두 행은 \\((3,2),(1,1)\\)이다.",
    "choices": [
      "\\((-1,0)\\)",
      "\\((5,0)\\)",
      "\\((1,0)\\)",
      "\\((1,2)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt17.lee.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "곡선 \\(\\gamma(t)=(\\cos t,\\sin t,t^2)\\)의 \\(t=0\\)에서 속도는?",
    "why": "성분별 미분 후 0을 대입한다.",
    "choices": [
      "\\((0,1,0)\\)",
      "\\((1,0,0)\\)",
      "\\((0,1,2)\\)",
      "\\((0,0,0)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt17.lee.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(v=2\\partial_x-3\\partial_y\\)가 \\((1,2)\\)에서 \\(f=x^2y\\)에 작용한 값을 구하라. 답은 정수로 입력하라.",
    "why": "\\(2\\cdot4-3\\cdot1=5\\).",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "dt17.lee.ch03.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "미분동형사상의 미분은 모든 점에서 선형 동형사상이다.",
    "why": "역사상과의 합성에 연쇄법칙을 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt17.lee.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F:\\mathbb R^2\\setminus\\{0\\}\\to\\mathbb R^2\\setminus\\{0\\}\\), \\(F(x,y)=(x^2-y^2,2xy)\\)에 대한 옳은 설명은?",
    "why": "야코비 행렬식이 \\(4(x^2+y^2)>0\\)이므로 모든 점에서 국소 미분동형이다. 복소수와 동일시하면 제곱 사상이고, 영이 아닌 각 값에는 서로 부호가 반대인 두 제곱근이 있으므로 전역 역사상은 없다.",
    "choices": [
      "미분동형사상이다.",
      "실수축에서 미분의 랭크가 떨어진다.",
      "모든 점에서 국소 미분동형이지만 전역 역사상은 없다.",
      "단사이지만 전사가 아니다."
    ],
    "answerIndex": 2
  },
  {
    "id": "dt17.lee.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F(x,y)=(x,xy)\\), \\(G(u,v)=v-u^2\\)이다. \\((1,1)\\)에서 \\(d(G\\circ F)\\)의 핵은?",
    "why": "합성은 \\(xy-x^2\\)이고 미분은 \\((a,b)\\mapsto -a+b\\)이다.",
    "choices": [
      "\\(\\{0\\}\\)",
      "\\(\\mathbb R^2\\)",
      "\\(\\operatorname{span}(1,-1)\\)",
      "\\(\\operatorname{span}(1,1)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt17.lee.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^3\\)의 원점에서 \\(v(x^2+y^2)=v(xy+z)=v(x+y)=0\\)을 만족하는 접벡터 \\(v\\)들의 실수 벡터공간 차원은? 답은 정수로 입력하라.",
    "why": "원점에서 라이프니츠 법칙에 의해 \\(v(x^2+y^2)=v(xy)=0\\)은 모든 \\(v\\)에서 성립한다. 남는 조건은 \\(v(z)=0\\)과 \\(v(x)+v(y)=0\\)이므로 자유성분이 하나이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "dt17.lee.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "좌표변환 \\(u=x+y^2,v=y-x\\)에서 \\((x,y)=(0,1)\\)의 접벡터 \\(w\\)가 \\(w(u)=2,w(v)=4\\)를 만족한다. \\(w(x)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(a=w(x),b=w(y)\\)이면 \\(a+2b=2,b-a=4\\). 행렬식은 3이고 유일해는 \\(a=-2,b=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  }
]);
MA.challenge.assignTopics("lee-smooth",3,["dt17.lee.ch03"]);
MA.challenge.registerTopic("dt17.lee.ch05",[
  {
    "id": "dt17.lee.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(S^2\\subset\\mathbb R^3\\)의 여차원은?",
    "why": "주변 차원 3에서 구면 차원 2를 뺀다.",
    "choices": [
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt17.lee.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(x,y)=x^2+y^2\\)의 정칙값이 아닌 것은?",
    "why": "미분은 원점에서만 0이다. 음수는 역상이 비어 정칙값이다.",
    "choices": [
      "\\(-1\\)",
      "\\(1\\)",
      "\\(0\\)",
      "\\(4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt17.lee.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M=\\{(x,y,z):z=xy\\}\\)의 원점에서 접공간은?",
    "why": "정의함수 \\(z-xy\\)의 미분은 원점에서 \\(dz\\)이다.",
    "choices": [
      "\\(z=0\\)",
      "\\(x=0\\)",
      "\\(y=0\\)",
      "\\(x=y=z\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt17.lee.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^7\\to\\mathbb R^3\\)인 매끄러운 사상의 비어 있지 않은 정칙값 역상의 차원을 구하라. 답은 정수로 입력하라.",
    "why": "정칙값 정리에 의해 \\(7-3=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "dt17.lee.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Hausdorff 다양체의 매장 부분다양체는 항상 주변 다양체의 닫힌 부분집합이다.",
    "why": "열린 선분 \\(\\{(x,0):0<x<1\\}\\)은 \\(\\mathbb R^2\\)의 매장 부분다양체이지만 두 끝점이 모두 빠져 있으므로 닫혀 있지 않다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt17.lee.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=\\{(x,y):x^2y^2=0\\}\\)에 대한 옳은 설명은?",
    "why": "두 좌표축의 합집합이다. 원점에서 두 축의 속도가 접공간에 포함되어야 하므로 1차원일 수 없고, 내부가 없어 2차원도 아니다.",
    "choices": [
      "매끄러운 1차원 매장 부분다양체이다.",
      "원점 근방에서 매장 부분다양체가 아니다.",
      "원점 근방에서 열린 부분집합이다.",
      "원점은 고립점이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "dt17.lee.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=\\{(x,y,z):z^3+xz+y=0\\}\\subset\\mathbb R^3\\)라 하자. 원점 근방에서 옳은 설명은?",
    "why": "정의함수의 \\(y\\)에 대한 편미분은 \\(1\\)이고, \\(M\\)은 \\((x,z)\\) 위에서 \\(y=-z^3-xz\\)의 매끄러운 그래프이다. 그러나 충분히 작은 \\(a>0\\)에 대해 \\((x,y)=(-a^2,0)\\)에 서로 다른 세 높이 \\(z=-a,0,a\\)가 대응하므로 \\((x,y)\\) 위에서 \\(z\\)의 그래프는 아니다.",
    "choices": [
      "원점 근방에서 매장 부분다양체가 아니다.",
      "원점 근방에서 \\((x,y)\\) 위에 정의된 \\(z\\)의 매끄러운 그래프이다.",
      "원점 근방에서 차원이 \\(1\\)이다.",
      "원점 근방에서 \\((x,z)\\) 위에 정의된 \\(y\\)의 매끄러운 그래프이지만 \\((x,y)\\) 위에 정의된 \\(z\\)의 그래프는 아니다."
    ],
    "answerIndex": 3
  },
  {
    "id": "dt17.lee.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^{5\\times5}\\)의 랭크 \\(2\\) 직교사영 행렬들이 이루는 매장 부분다양체를 \\(M\\), \\(P=\\operatorname{diag}(1,1,0,0,0)\\)라 하자. \\(\\dim T_PM\\)을 구하라. 답은 정수로 입력하라.",
    "why": "대칭성과 \\(P^2=P\\)를 미분하면 \\(H^T=H\\), \\(PH+HP=H\\)를 얻는다. 크기 \\(2\\), \\(3\\)의 블록으로 나누면 대각 블록은 영이고 비대각 블록은 서로 전치이다. 임의의 \\(3\\times2\\) 행렬 \\(B\\)에 대해 \\(K=\\begin{pmatrix}0&-B^T\\\\ B&0\\end{pmatrix}\\)로 두고 \\(e^{tK}Pe^{-tK}\\)를 미분하면 \\(H=\\begin{pmatrix}0&B^T\\\\ B&0\\end{pmatrix}\\)를 얻으므로 이 조건을 만족하는 모든 \\(H\\)가 실현된다. 따라서 차원은 \\(6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dt17.lee.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S^2\\) 위 함수 \\(f(x,y,z)=z^2\\)에 대해 \\(f^{-1}(1/4)\\)의 연결성분 개수에서 \\(f^{-1}(0)\\)의 연결성분 개수를 빼라. 답은 정수로 입력하라.",
    "why": "\\(f^{-1}(1/4)\\)는 높이 \\(z=\\pm1/2\\)의 두 원이며 정칙 역상이다. \\(f^{-1}(0)\\)은 적도 한 원으로, 임계값 역상이지만 매장 부분다양체이다. 따라서 \\(2-1=1\\).",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("lee-smooth",5,["dt17.lee.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "dt17.lee.ch03.q01",
  "dt17.lee.ch03.q02",
  "dt17.lee.ch03.q03",
  "dt17.lee.ch03.q04",
  "dt17.lee.ch03.q05",
  "dt17.lee.ch03.q06",
  "dt17.lee.ch03.q07",
  "dt17.lee.ch03.q08",
  "dt17.lee.ch03.q09",
  "dt17.lee.ch05.q01",
  "dt17.lee.ch05.q02",
  "dt17.lee.ch05.q03",
  "dt17.lee.ch05.q04",
  "dt17.lee.ch05.q05",
  "dt17.lee.ch05.q06",
  "dt17.lee.ch05.q07",
  "dt17.lee.ch05.q08",
  "dt17.lee.ch05.q09"
] });
