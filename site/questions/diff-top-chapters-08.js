// Original bilingual chapter battles for lee-smooth.
'use strict';
MA.challenge.registerTopic("dt08.lee.ch11",[
  {
    "id": "dt08.lee.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "평면에서 \\(\\alpha=2dx-3dy\\)를 \\(\\partial_y\\)에 적용한 값은?",
    "why": "\\(dx(\\partial_y)=0\\), \\(dy(\\partial_y)=1\\)이다.",
    "choices": [
      "\\(2\\)",
      "\\(3\\)",
      "\\(-3\\)",
      "\\(0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt08.lee.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "평면에서 \\(f(x,y)=x^2y\\)이다. \\((2,3)\\)에서 \\(df(\\partial_x+\\partial_y)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(df=2xy\\,dx+x^2dy\\)이므로 \\(12+4=16\\)이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "dt08.lee.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "좌표 \\(u=x+y\\), \\(v=y\\)에서 \\(dx\\)는?",
    "why": "\\(x=u-v\\)를 미분한다.",
    "choices": [
      "\\(du+dv\\)",
      "\\(du-dv\\)",
      "\\(dv\\)",
      "\\(du\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt08.lee.ch11.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "매끄러운 사상 \\(F:M\\to N\\)은 각 점 \\(p\\)에서 선형 사상 \\(T^*_{F(p)}N\\to T_p^*M\\)을 유도한다.",
    "why": "\\(dF_p\\)의 쌍대 사상은 항상 정의된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt08.lee.ch11.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실직선에서 \\(F(t)=t^3\\)일 때 \\(F^*(dx)\\)는?",
    "why": "연쇄법칙으로 \\(d(x\\circ F)=3t^2dt\\)이다.",
    "choices": [
      "\\(dt\\)",
      "\\(t^3dt\\)",
      "\\(3t\\,dt\\)",
      "\\(3t^2dt\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt08.lee.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "사상 \\(F(x,y)=(xy,x+y)\\)와 대상 좌표 \\((u,v)\\)에서 \\(\\beta=u\\,dv-v\\,du\\)를 생각하자. \\((2,3)\\)에서 \\(F^*\\beta(\\partial_x-2\\partial_y)\\)는? 답은 정수로 입력하라.",
    "why": "\\(F^*\\beta=xy(dx+dy)-(x+y)(y\\,dx+x\\,dy)\\)이다. 해당 벡터에서 \\(6(-1)-5(3-4)=-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "dt08.lee.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "평면의 1-형식 \\(\\alpha=y\\,dx+x\\,dy\\)와 \\(\\beta=y\\,dx-x\\,dy\\) 중 전역적으로 함수의 미분인 것은?",
    "why": "\\(\\alpha=d(xy)\\)이다. \\(\\beta=df\\)라면 혼합 편미분이 각각 \\(1\\)과 \\(-1\\)이 되어 모순이다.",
    "choices": [
      "\\(\\alpha\\)만",
      "\\(\\beta\\)만",
      "둘 다",
      "둘 다 아님"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt08.lee.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매끄러운 사상 \\(F:\\mathbb R^3\\to\\mathbb R^2\\)의 점 \\(p\\)에서 여접 사상 \\((dF_p)^*\\)가 단사이다. \\(p\\)를 지나는 준위집합 \\(F^{-1}(F(p))\\)의 국소 구조와 접공간은?",
    "why": "유한차원에서 쌍대 사상의 단사성은 원래 사상의 전사성을 뜻한다. 따라서 부분침수 정리(submersion theorem)에 의해 준위집합은 \\(p\\) 근방에서 \\(1\\)차원 부분다양체이고 접공간은 \\(\\ker dF_p\\)이다.",
    "choices": [
      "\\(2\\)차원 부분다양체이고 접공간은 \\(\\ker dF_p\\)이다.",
      "\\(1\\)차원 부분다양체이고 접공간은 \\(\\ker dF_p\\)이다.",
      "\\(p\\)는 준위집합의 고립점이다.",
      "준위집합은 \\(p\\) 근방에서 열린 집합이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "dt08.lee.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점에서 좌표변환 \\(u=2x+y+x^2\\), \\(v=x+y\\)를 사용한다. 원점의 여접벡터 \\(5dx+3dy=A\\,du+B\\,dv\\)에서 \\(A-B\\)를 구하라. 답은 정수로 입력하라.",
    "why": "야코비 행렬식은 \\(1\\)이므로 국소 좌표이다. \\(2A+B=5\\), \\(A+B=3\\)에서 \\(A=2\\), \\(B=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("lee-smooth",11,["dt08.lee.ch11"]);
MA.challenge.registerTopic("dt08.lee.ch12",[
  {
    "id": "dt08.lee.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "텐서 타입을 (반변 차수, 공변 차수)로 표기한다. 벡터 \\(X\\)와 여접벡터 \\(\\alpha,\\beta\\)의 텐서곱 \\(X\\otimes\\alpha\\otimes\\beta\\)의 타입은?",
    "why": "\\(X\\)는 벡터이고 \\(\\alpha,\\beta\\)는 여접벡터이므로 반변 인자 하나와 공변 인자 둘이다.",
    "choices": [
      "\\((2,1)\\)",
      "\\((0,3)\\)",
      "\\((1,2)\\)",
      "\\((3,0)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt08.lee.ch12.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "평면에서 \\(T=dx\\otimes dy+2dy\\otimes dx\\)이다. \\(T(\\partial_x+\\partial_y,3\\partial_x-\\partial_y)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "텐서곱의 정의로 \\(1(-1)+2(1)(3)=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "dt08.lee.ch12.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실벡터공간에서 교대 쌍선형 형식 \\(B\\)에 대해 항상 성립하는 것은?",
    "why": "교대성의 정의로 \\(B(v,v)=0\\)이다.",
    "choices": [
      "모든 \\(v\\)에 대해 \\(B(v,v)=0\\)",
      "모든 \\(v,w\\)에 대해 \\(B(v,w)=0\\)",
      "항상 양의 정부호이다.",
      "항상 비퇴화이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "dt08.lee.ch12.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실벡터공간의 모든 대칭 공변 2-텐서는 양의 준정부호이다.",
    "why": "실직선에서 \\(-dx\\otimes dx\\)는 대칭이지만 \\(\\partial_x\\)에 대한 대각값은 \\(-1\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt08.lee.ch12.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "벡터 \\(X\\)와 여접벡터 \\(\\alpha\\)의 텐서곱 \\(X\\otimes\\alpha\\)를 완전히 수축하면?",
    "why": "표준 수축은 벡터와 여접벡터의 자연스러운 쌍대 평가이다.",
    "choices": [
      "\\(X\\)",
      "\\(\\alpha\\)",
      "\\(0\\)",
      "\\(\\alpha(X)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt08.lee.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "사상 \\(F(s,t)=(s^2+t,st)\\)와 대상 텐서 \\(g=du\\otimes du+dv\\otimes dv\\)에 대해 \\((2,1)\\)에서 \\((F^*g)(\\partial_s,\\partial_t)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "미분의 두 열은 \\((4,1)\\)과 \\((1,2)\\)이다. 유클리드 내적으로 \\(4+2=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dt08.lee.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 평면에서 두 공변 2-텐서 \\(S,T\\)가 모든 벡터 \\(v\\)에서 \\(S(v,v)=T(v,v)\\)를 만족하고, \\(S(\\partial_x,\\partial_y)-T(\\partial_x,\\partial_y)=4\\)이다. \\(S(\\partial_y,\\partial_x)-T(\\partial_y,\\partial_x)\\)의 값은?",
    "why": "\\(D=S-T\\)라 하면 모든 \\(v\\)에서 \\(D(v,v)=0\\)이다. \\(v=\\partial_x+\\partial_y\\)에서 전개하면 두 교차항의 합이 \\(0\\)이므로 나머지 교차항은 \\(-4\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(-4\\)",
      "\\(4\\)",
      "\\(8\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt08.lee.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F(x,y)=(x,xy,y^2)\\)이고 \\(g\\)는 \\(\\mathbb R^3\\)의 표준 유클리드 계량이다. 당김 \\(F^*g\\)가 양의 정부호가 아닌 점들의 집합은?",
    "why": "당김이 양의 정부호일 필요충분조건은 \\(dF\\)가 단사인 것이다. 두 열은 \\((1,y,0)\\)과 \\((0,x,2y)\\)이므로 두 번째 열이 영벡터일 때만 선형 종속이다.",
    "choices": [
      "\\(x=0\\)인 직선 전체",
      "\\(y=0\\)인 직선 전체",
      "원점만",
      "공집합"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt08.lee.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "평면에서 \\(S=\\partial_x\\otimes dx\\otimes dy+3\\partial_y\\otimes dx\\otimes dy-2\\partial_x\\otimes dy\\otimes dx\\)이다. 벡터 인자와 마지막 여접 인자를 수축한 1-형식을 \\(\\gamma\\)라 할 때 \\(\\gamma(2\\partial_x-\\partial_y)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "각 항의 수축은 각각 \\(0\\), \\(3dx\\), \\(-2dy\\)이다. 따라서 \\(6+2=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.assignTopics("lee-smooth",12,["dt08.lee.ch12"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "dt08.lee.ch11.q01",
  "dt08.lee.ch11.q02",
  "dt08.lee.ch11.q03",
  "dt08.lee.ch11.q04",
  "dt08.lee.ch11.q05",
  "dt08.lee.ch11.q06",
  "dt08.lee.ch11.q07",
  "dt08.lee.ch11.q08",
  "dt08.lee.ch11.q09",
  "dt08.lee.ch12.q01",
  "dt08.lee.ch12.q02",
  "dt08.lee.ch12.q03",
  "dt08.lee.ch12.q04",
  "dt08.lee.ch12.q05",
  "dt08.lee.ch12.q06",
  "dt08.lee.ch12.q07",
  "dt08.lee.ch12.q08",
  "dt08.lee.ch12.q09"
] });
