// Original bilingual chapter battles for lee-smooth.
'use strict';
MA.challenge.registerTopic("dt02.lee.ch07",[
  {
    "id": "dt02.lee.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "양의 실수의 곱셈군에서 \\(L_2\\)의 \\(x=3\\)에서의 미분은?",
    "why": "좌측 평행이동은 \\(x\\mapsto2x\\)이므로 미분은 \\(v\\mapsto2v\\)이다.",
    "choices": [
      "\\(v\\mapsto3v\\)",
      "\\(v\\mapsto2v\\)",
      "\\(v\\mapsto v/2\\)",
      "\\(v\\mapsto v\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt02.lee.ch07.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 Lie 군 \\(GL(3,\\mathbb R)\\)에서 대칭행렬로 이루어진 항등원 접공간의 부분공간 차원은? 답은 정수로 입력하라.",
    "why": "대각 성분 3개와 독립적인 비대각 성분 3개가 있다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dt02.lee.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "덧셈군 \\(\\mathbb R^2\\)의 좌불변 벡터장은?",
    "why": "평행이동의 미분은 항등사상이므로 좌불변 벡터장의 성분은 상수이다.",
    "choices": [
      "\\(x\\partial_x\\)",
      "\\(y\\partial_x+\\partial_y\\)",
      "\\(2\\partial_x-\\partial_y\\)",
      "\\(x\\partial_y-y\\partial_x\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt02.lee.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(GL(3,\\mathbb R)\\)에서 역원 사상의 항등원에서의 미분은?",
    "why": "\\(g(t)g(t)^{-1}=I\\)를 미분하면 두 접벡터의 합이 영이다.",
    "choices": [
      "\\(A\\mapsto -A\\)",
      "\\(A\\mapsto A\\)",
      "\\(A\\mapsto A^T\\)",
      "\\(A\\mapsto 0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt02.lee.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 연결 Lie 군은 가환군이다.",
    "why": "\\(SO(3)\\)은 연결이지만 서로 다른 축의 회전은 일반적으로 교환하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt02.lee.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "군 \\(G=\\{(a,b):a>0\\}\\)의 곱이 \\((a,b)(c,d)=(ac,b+ad)\\)이다. 항등원 \\((1,0)\\)에서 \\(\\partial_a+2\\partial_b\\)인 우불변 벡터장은?",
    "why": "우측 평행이동은 \\((c,d)\\mapsto(ca,d+cb)\\)이다. 항등원에서 \\((1,2)\\)를 미분으로 보내면 \\((a,b+2)\\)이다.",
    "choices": [
      "\\(a\\partial_a+(b+2)\\partial_b\\)",
      "\\(a\\partial_a+2a\\partial_b\\)",
      "\\(a\\partial_a+b\\partial_b\\)",
      "\\(\\partial_a+2\\partial_b\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt02.lee.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(SL(4,\\mathbb R)\\)의 항등원 접공간에서 \\(D=\\operatorname{diag}(2,2,3,3)\\)와 가환하는 행렬들로 이루어진 부분공간의 차원은? 답은 정수로 입력하라.",
    "why": "\\(D\\)와 가환하려면 서로 다른 고윳값에 대응하는 두 블록 사이의 성분이 모두 0이어야 한다. 남은 두 \\(2\\times2\\) 블록의 자유도는 8이고, 행렬식의 항등원 미분이 주는 독립적인 대각합 제약 하나를 빼면 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "dt02.lee.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원군 \\(S^1\\)에서 \\(\\mathbb R\\)의 덧셈군으로 가는 매끄러운 군 준동형의 가능한 상은?",
    "why": "상은 콤팩트 부분군이다. 영이 아닌 원소가 있으면 그 정수배가 무한히 커지므로 불가능하다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(\\{0\\}\\)",
      "\\(\\mathbb R\\)",
      "\\(\\mathbb Q\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt02.lee.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=GL(2,\\mathbb R)\\)에서 준동형 \\(F(g)=g\\otimes g\\)를 생각하자. 항등원에서 \\(dF_I\\)의 계수(rank)는? 답은 정수로 입력하라.",
    "why": "미분은 \\(A\\otimes I+I\\otimes A\\)이다. 두 번째 인자에 대한 부분 대각합을 취하면 \\(2A+\\operatorname{tr}(A)I\\)이다. 이것이 영이면 대각합을 취해 \\(4\\operatorname{tr}(A)=0\\), 따라서 \\(A=0\\)이다. 정의역 차원이 4이므로 계수는 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("lee-smooth",7,["dt02.lee.ch07"]);
MA.challenge.registerTopic("dt02.lee.ch09",[
  {
    "id": "dt02.lee.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R\\)에서 벡터장 \\(X=3\\partial_x\\)의 흐름은?",
    "why": "미분방정식 \\(x'=3\\)을 초기조건과 함께 풀면 된다.",
    "choices": [
      "\\(\\Phi_t(x)=x+3t\\)",
      "\\(\\Phi_t(x)=3tx\\)",
      "\\(\\Phi_t(x)=e^{3t}x\\)",
      "\\(\\Phi_t(x)=x+t^3\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt02.lee.ch09.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^3\\)에서 \\(X=x\\partial_x\\)의 흐름이 모든 시간에 고정하는 점들의 집합은 몇 차원인가? 답은 정수로 입력하라.",
    "why": "고정점은 벡터장의 영점인 평면 \\(x=0\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dt02.lee.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R\\) 위 벡터장 \\(X=x^2\\partial_x\\)의 시간 0에서 \\(x=1\\)을 지나는 최대 적분곡선의 시간 구간은?",
    "why": "해는 \\(x(t)=1/(1-t)\\)이며 \\(t=1\\)에서 발산한다.",
    "choices": [
      "\\((-1,1)\\)",
      "\\(\\mathbb R\\)",
      "\\((-\\infty,1)\\)",
      "\\((0,1)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt02.lee.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "경계 없는 다양체 위의 콤팩트 지지 매끄러운 벡터장은 완비이다.",
    "why": "지지집합 밖에서는 곡선이 정지하고, 유한 시간에 콤팩트 집합을 벗어나 발산할 수 없으므로 연장 정리가 적용된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt02.lee.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^2\\)에서 \\(X=-y\\partial_x+x\\partial_y\\)의 원점 아닌 점을 지나는 적분곡선은?",
    "why": "반지름은 일정하고 각속도는 1이다.",
    "choices": [
      "직선",
      "반시계 방향 원",
      "시계 방향 원",
      "로그 나선"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt02.lee.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=\\mathbb R^2\\setminus\\{0\\}\\)에서 다음 중 완비인 벡터장은?",
    "why": "상수 벡터장은 적절한 초기점에서 제거된 원점에 도달한다. 세 번째는 양의 x축에서 유한 시간에 발산한다. 마지막은 전 시간에 정의되는 양의 배율의 확대·축소이다.",
    "choices": [
      "\\(\\partial_x\\)",
      "\\(\\partial_y\\)",
      "\\(x^2\\partial_x\\)",
      "\\(x\\partial_x+y\\partial_y\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt02.lee.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "열린 구간 \\(M=(-2,1)\\)에서 벡터장 \\(X=(1+x^2)^{-1}\\partial_x\\)를 생각하자. 시간 0에서 \\(x=-1\\)을 지나는 최대 적분곡선의 시간 구간의 길이는? 답은 정수로 입력하라.",
    "why": "\\(H(x)=x+x^3/3\\)을 흐름을 따라 미분하면 1이다. 따라서 시간 구간의 끝은 \\(H(-2)-H(-1)\\), \\(H(1)-H(-1)\\)이고, 양쪽에서 제외된 경계점에 도달하므로 더 연장할 수 없다. 구간 길이는 \\(H(1)-H(-2)=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dt02.lee.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(GL(2,\\mathbb R)\\)에서 \\(X(g)=gA\\)이고 \\(A^2=0,\\ A\\ne0\\)이다. 전역 흐름은?",
    "why": "\\(e^{tA}=I+tA\\)이고 역행렬은 \\(I-tA\\)이다. 따라서 \\(g(I+tA)\\)는 모든 시간에 군 안에 있으며 미분방정식을 만족한다.",
    "choices": [
      "\\(g(I+tA)\\)",
      "\\((I+tA)g\\)",
      "\\(g+tA\\)",
      "\\(g(I+t^2A)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt02.lee.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "격자 \\(\\Lambda=\\mathbb Z(2,1,0)+\\mathbb Z(0,3,1)+\\mathbb Z(1,0,2)\\)를 갖는 토러스 \\(\\mathbb R^3/\\Lambda\\)에서 상수 벡터 \\((1,1,1)\\)이 유도하는 흐름의 최소 양의 주기는? 답은 정수로 입력하라.",
    "why": "시간 \\(t\\)가 주기일 조건은 \\(t(1,1,1)\\in\\Lambda\\)이다. 격자 생성벡터에 대한 이 벡터의 좌표는 \\((4t/13,3t/13,5t/13)\\)이다. 처음 두 좌표의 차이로 \\(t/13\\)이 정수여야 하며, \\(t=13\\)이면 세 좌표가 모두 정수이다.",
    "written": {
      "type": "integer",
      "expected": "13"
    }
  }
]);
MA.challenge.assignTopics("lee-smooth",9,["dt02.lee.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "dt02.lee.ch07.q01",
  "dt02.lee.ch07.q02",
  "dt02.lee.ch07.q03",
  "dt02.lee.ch07.q04",
  "dt02.lee.ch07.q05",
  "dt02.lee.ch07.q06",
  "dt02.lee.ch07.q07",
  "dt02.lee.ch07.q08",
  "dt02.lee.ch07.q09",
  "dt02.lee.ch09.q01",
  "dt02.lee.ch09.q02",
  "dt02.lee.ch09.q03",
  "dt02.lee.ch09.q04",
  "dt02.lee.ch09.q05",
  "dt02.lee.ch09.q06",
  "dt02.lee.ch09.q07",
  "dt02.lee.ch09.q08",
  "dt02.lee.ch09.q09"
] });
