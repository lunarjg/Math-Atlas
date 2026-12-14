// Original bilingual chapter battles for warner.
'use strict';
MA.challenge.registerTopic("dt12.warner.ch03",[
  {
    "id": "dt12.warner.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Lie 군 \\(G\\)의 왼쪽 불변 벡터장 \\(X\\)를 유일하게 결정하는 자료는?",
    "why": "\\(X_g=(dL_g)_eX_e\\)이다.",
    "choices": [
      "군의 차원",
      "\\(X_e\\)",
      "군의 연결성",
      "군의 중심"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt12.warner.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가환 Lie 군의 Lie 대수에서 항상 성립하는 것은?",
    "why": "군의 교환자가 자명하므로 Lie 괄호도 영이다.",
    "choices": [
      "\\([X,Y]=X\\)",
      "\\([X,Y]=Y\\)",
      "\\([X,Y]=0\\)",
      "차원이 1이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "dt12.warner.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Lie 군 준동형 \\(f:G\\to H\\)의 항등원에서의 미분에 대해 항상 옳은 것은?",
    "why": "준동형은 관련된 왼쪽 불변 벡터장의 괄호를 보존한다.",
    "choices": [
      "\\(df_e[X,Y]=[df_eX,df_eY]\\)",
      "항상 단사이다.",
      "항상 전사이다.",
      "항상 영사상이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "dt12.warner.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(3\\times3\\) 실수 행렬 \\(N\\)의 \\((1,2)\\), \\((2,3)\\) 성분이 각각 \\(2\\), \\(3\\)이고 나머지 성분은 모두 \\(0\\)이다. 행렬 지수 \\(\\exp(2N)\\)의 \\((1,3)\\) 성분을 구하라. 답은 정수로 입력하라.",
    "why": "\\(N^3=0\\)이므로 \\(\\exp(2N)=I+2N+2N^2\\)이다. \\(N^2\\)의 \\((1,3)\\) 성분이 \\(2\\cdot3=6\\)이므로 답은 \\(12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "dt12.warner.ch03.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 Lie 군 \\(GL(3,\\mathbb R)\\)의 차원을 구하라. 답은 정수로 입력하라.",
    "why": "모든 실수 3차 정사각행렬 공간의 열린 부분집합이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "dt12.warner.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 Lie 군 \\(G\\)에서 \\(\\operatorname{Ad}_g=I\\)인 원소 \\(g\\)에 대해 반드시 옳은 것은?",
    "why": "켤레 사상은 모든 지수 원소를 고정한다. 항등원 근방의 지수 원소들이 연결 군을 생성하므로 모든 원소를 고정한다.",
    "choices": [
      "항등원이다.",
      "유한 위수이다.",
      "어떤 비자명한 일매개 부분군도 포함하지 않는 군에 속한다.",
      "중심에 속한다."
    ],
    "answerIndex": 3
  },
  {
    "id": "dt12.warner.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Lie 군 \\(G\\)의 왼쪽 불변 벡터장 \\(X\\)의 흐름을 \\(\\Phi_t\\)라 하자. 두 영이 아닌 시각 \\(s,t\\)에 대해 \\(s/t\\)가 무리수이고, \\(\\Phi_s\\)와 \\(\\Phi_t\\)는 군 준동형이다. 반드시 성립하는 것은?",
    "why": "두 준동형은 항등원을 고정한다. 따라서 흐름의 합성 법칙으로 \\(\\Phi_u(e)=e\\)가 조밀한 부분군 \\(s\\mathbb Z+t\\mathbb Z\\)의 모든 \\(u\\)에서 성립하고, 연속성으로 모든 \\(u\\)에서 성립한다. \\(u=0\\)에서 미분하면 \\(X_e=0\\)이고, 왼쪽 불변성으로 \\(X=0\\)이다.",
    "choices": [
      "군은 가환이다.",
      "\\(X=0\\)",
      "군은 콤팩트이다.",
      "군은 이산이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "dt12.warner.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "양의 실수 \\(a\\)와 실수 \\(b\\)의 군에서 곱을 \\((a,b)(c,d)=(ac,b+ad)\\)로 둔다. 항등원에서 각각 \\((2,3)\\), \\((-1,4)\\)인 왼쪽 불변 벡터장 \\(X,Y\\)에 대해 \\([Y,X]_e\\)의 두 번째 성분을 구하라. 답은 정수로 입력하라.",
    "why": "왼쪽 불변 기저는 \\(A=a\\partial_a,B=a\\partial_b\\)이고 \\([A,B]=B\\)이다. 따라서 계수는 \\((-1)3-4\\cdot2=-11\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-11"
    }
  },
  {
    "id": "dt12.warner.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "양의 차원을 갖는 Lie 군의 Lie 대수가 가환이고 연결 성분이 정확히 두 개이면 그 Lie 군은 가환이다.",
    "why": "\\(O(2)\\)의 항등 성분은 가환인 회전군 \\(SO(2)\\)이므로 그 Lie 대수는 가환이다. 그러나 반사는 회전을 그 역원으로 켤레변환하므로 \\(O(2)\\)는 가환이 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("warner",3,["dt12.warner.ch03"]);
MA.challenge.registerTopic("dt12.warner.ch04",[
  {
    "id": "dt12.warner.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "방향이 주어진 다양체 \\(M\\)의 방향을 뒤집으면 콤팩트 지지 최고차 형식의 적분은 어떻게 변하는가?",
    "why": "방향 반전은 적분의 부호를 바꾼다.",
    "choices": [
      "항상 0이 된다.",
      "변하지 않는다.",
      "부호가 바뀐다.",
      "절댓값이 두 배가 된다."
    ],
    "answerIndex": 2
  },
  {
    "id": "dt12.warner.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 방향의 평면에서 \\(d(x^2dy-y dx)\\)는?",
    "why": "\\(d(x^2dy)=2x dx\\wedge dy\\), \\(-dy\\wedge dx=dx\\wedge dy\\)이다.",
    "choices": [
      "\\((2x+1)dx\\wedge dy\\)",
      "\\((2x-1)dx\\wedge dy\\)",
      "\\(2x dx\\wedge dy\\)",
      "\\(0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt12.warner.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 방향의 단위원판의 유도 경계 방향은?",
    "why": "바깥쪽 법선 우선 관례에 따르면 양의 접선은 반시계 방향이다.",
    "choices": [
      "시계 방향",
      "반시계 방향",
      "방향이 없다.",
      "점마다 방향이 교대한다."
    ],
    "answerIndex": 1
  },
  {
    "id": "dt12.warner.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 방향의 직사각형 \\(D=[0,2]\\times[0,3]\\)에서 \\(F(u,v)=(v,2u)\\)라 하자. \\(\\int_D F^*(dx\\wedge dy)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(F^*(dx\\wedge dy)=dv\\wedge2du=-2du\\wedge dv\\)이다. 직사각형의 넓이는 \\(6\\)이므로 적분값은 \\(-12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-12"
    }
  },
  {
    "id": "dt12.warner.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(x\\)가 증가하는 방향의 경로 \\(\\gamma(t)=(t,t^2)\\), \\(0\\le t\\le2\\)를 따라 \\(d(xy)\\)를 적분하라. 답은 정수로 입력하라.",
    "why": "끝점의 함수값 차이는 \\(2\\cdot4-0=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "dt12.warner.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 연결 방향 다양체 \\(M\\)은 경계가 없고 차원은 \\(n\\ge1\\)이다. 양의 부피형식 \\(\\omega\\)에 대해 반드시 옳은 것은?",
    "why": "최고차 형식은 닫혀 있다. 적분은 양수이나 완전형식의 적분은 Stokes 정리로 영이므로 완전하지 않다.",
    "choices": [
      "닫혀 있지 않다.",
      "항상 완전하다.",
      "적분이 영이다.",
      "닫혀 있지만 완전하지 않다."
    ],
    "answerIndex": 3
  },
  {
    "id": "dt12.warner.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 방향의 \\(\\mathbb R\\)에서 매끄러운 콤팩트 지지 1-형식 \\(f(x)dx\\)의 적분이 0이 아니다. 옳은 것은?",
    "why": "누적 적분은 원시함수이다. 그러나 콤팩트 지지 원시함수라면 양 끝에서 영이므로 전체 적분이 영이어야 한다.",
    "choices": [
      "원시함수가 없다.",
      "콤팩트 지지 원시함수가 있다.",
      "원시함수는 있지만 콤팩트 지지 원시함수는 없다.",
      "닫힌 형식이 아니다."
    ],
    "answerIndex": 2
  },
  {
    "id": "dt12.warner.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 방향의 고리 영역 \\(1\\le x^2+y^2\\le4\\)에서 \\(\\alpha=(xdy-y dx)/(2\\pi)\\)라 하자. 유도 방향을 갖는 전체 경계에서 \\(\\alpha\\)의 적분에 2를 곱한 값을 구하라. 답은 정수로 입력하라.",
    "why": "\\(d\\alpha=dx\\wedge dy/\\pi\\)이다. 고리의 면적은 \\(3\\pi\\)이므로 Stokes 정리로 적분은 3이고 두 배는 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dt12.warner.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "경계가 비어 있지 않은 콤팩트 연결 방향 다양체에서, 경계 근방에서 영인 닫힌 \\(1\\)-형식은 항상 완전하다.",
    "why": "원환면 \\(\\mathbb R^2/\\mathbb Z^2\\)에서 수평 원을 만나지 않는 작은 원판의 내부를 제거한다. 원판의 좌표 근방에서 \\(dx=dh\\)이므로, 그 근방에 지지되고 원판 주변에서 \\(1\\)인 절단함수 \\(\\chi\\)를 택하면 \\(dx-d(\\chi h)\\)는 경계 근방에서 영이다. 그러나 수평 원을 따라 적분하면 여전히 \\(1\\)이므로 완전하지 않다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("warner",4,["dt12.warner.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "dt12.warner.ch03.q01",
  "dt12.warner.ch03.q02",
  "dt12.warner.ch03.q03",
  "dt12.warner.ch03.q04",
  "dt12.warner.ch03.q05",
  "dt12.warner.ch03.q06",
  "dt12.warner.ch03.q07",
  "dt12.warner.ch03.q08",
  "dt12.warner.ch03.q09",
  "dt12.warner.ch04.q01",
  "dt12.warner.ch04.q02",
  "dt12.warner.ch04.q03",
  "dt12.warner.ch04.q04",
  "dt12.warner.ch04.q05",
  "dt12.warner.ch04.q06",
  "dt12.warner.ch04.q07",
  "dt12.warner.ch04.q08",
  "dt12.warner.ch04.q09"
] });
