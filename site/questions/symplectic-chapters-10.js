// Original bilingual chapter battles for audin-damian.
'use strict';
MA.challenge.registerTopic("sy10.audin.ch07",[
  {
    "id": "sy10.audin.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^4\\)의 좌표 순서를 \\((q_1,q_2,p_1,p_2)\\)로 두고 \\(\\omega=dq_1\\wedge dp_1+dq_2\\wedge dp_2\\)를 사용한다. 다음 대각행렬 중 어느 것이 심플렉틱인가?",
    "why": "대각 성분을 \\((a,b,c,d)\\)라고 하면 두 쐐기곱의 계수가 각각 \\(ac,bd\\)가 된다. 네 후보 모두 행렬식은 \\(1\\)이지만, 두 계수가 모두 \\(1\\)인 것은 두 번째뿐이다.",
    "choices": [
      "\\(\\operatorname{diag}(2,1/2,1,1)\\)",
      "\\(\\operatorname{diag}(2,1,1/2,1)\\)",
      "\\(\\operatorname{diag}(1,2,1/2,1)\\)",
      "\\(\\operatorname{diag}(2,1,1,1/2)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy10.audin.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 \\(\\mathbb R^{2n}\\)에서 전단 \\((q,p)\\mapsto(q+Bp,p)\\)가 심플렉틱일 필요충분조건은?",
    "why": "당김 형식의 추가항은 \\(\\sum_{ij}B_{ij}dp_j\\wedge dp_i\\)이므로 대칭성이 필요충분하다.",
    "choices": [
      "B가 가역",
      "B가 반대칭",
      "B가 대칭",
      "B가 양의 정부호"
    ],
    "answerIndex": 2
  },
  {
    "id": "sy10.audin.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(Sp(2n,\\mathbb R)\\)의 표준 극분해에 의한 변형수축 대상은?",
    "why": "극분해의 양의 심플렉틱 인자를 거듭제곱으로 항등원까지 수축하면 직교 심플렉틱 인자만 남는다.",
    "choices": [
      "\\(U(n)\\)",
      "\\(O(2n)\\)",
      "\\(GL(n,\\mathbb R)\\)",
      "\\(SU(n)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy10.audin.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(Sp(6,\\mathbb R)\\)의 실차원을 구하라. 답은 정수로 입력하라.",
    "why": "리 대수는 대칭인 6차 정사각행렬 공간과 선형 동형이므로 차원은 \\(6\\cdot7/2=21\\)이다.",
    "written": {
      "type": "integer",
      "expected": "21"
    }
  },
  {
    "id": "sy10.audin.ch07.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 심플렉틱 선형사상은 항상 \\(\\omega^n\\)이 정하는 방향을 보존한다.",
    "why": "\\(S^*\\omega=\\omega\\)이면 \\(S^*(\\omega^n)=(S^*\\omega)^n=\\omega^n\\)이다. \\(\\omega^n\\)은 영이 아닌 최고차 형식이므로 방향이 보존된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy10.audin.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S\\in Sp(4,\\mathbb R)\\)가 비실수 고윳값 \\(2i\\)를 가진다. 복소 스펙트럼은?",
    "why": "실수성으로 켤레, 심플렉틱 조건으로 역수가 포함된다. 네 값이 서로 달라 전체 스펙트럼을 결정한다.",
    "choices": [
      "\\(2i,-2i,2,1/2\\)",
      "\\(2i,2i,-2i,-2i\\)",
      "\\(2i,-2i,i,-i\\)",
      "\\(2i,-2i,i/2,-i/2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "sy10.audin.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "라그랑주 고리 \\(L(t)=\\operatorname{diag}(e^{\\pi it},1)\\mathbb R^2\\), \\(0\\le t\\le1\\), 를 생각하자. \\(V(t)\\mathbb R^2=L(t)\\)인 연속 유니터리 경로 \\(V(t)\\) 중 \\(V(0)=V(1)\\)인 것이 있는가?",
    "why": "\\(U(t)=\\operatorname{diag}(e^{\\pi it},1)\\)라 두면 모든 올림은 \\(V(t)=U(t)O(t)\\) 꼴이고, \\(O(t)\\)는 연속 직교행렬 경로이다. 따라서 \\(\\det O(t)\\)의 부호는 일정하지만 \\(\\det U(1)=-\\det U(0)\\)이다. 그러므로 항상 \\(\\det V(1)=-\\det V(0)\\)여서 닫힌 올림은 없다.",
    "choices": [
      "있다. 라그랑주 고리이면 모든 유니터리 올림이 닫힌다.",
      "없다. 모든 유니터리 올림의 행렬식이 양 끝점에서 서로 반대이다.",
      "있다. 주어진 대각행렬 경로 자체가 닫힌다.",
      "없다. 라그랑주 경로에는 연속 유니터리 올림이 존재하지 않는다."
    ],
    "answerIndex": 1
  },
  {
    "id": "sy10.audin.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(U(t)=\\operatorname{diag}(e^{-4\\pi it},e^{2\\pi it},e^{-2\\pi it})\\)이고 \\(P(t)\\)는 임의의 대칭 양의 정부호 심플렉틱 경로로 \\(P(0)=P(1)=I\\)이다. 루프 \\(P(t)U(t)\\mathbb R^3\\)의 Maslov 지표를 구하라. 정규화는 \\(\\det(U)^2\\)의 감김수이다. 답은 정수로 입력하라.",
    "why": "\\(P(t)^s\\)로 양의 인자를 제거하는 호모토피를 얻는다. 제곱 행렬식은 \\(e^{-8\\pi it}\\)이므로 -4이다.",
    "written": {
      "type": "integer",
      "expected": "-4"
    }
  },
  {
    "id": "sy10.audin.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 심플렉틱 공간 \\(\\mathbb R^8\\)에서 \\(L=\\mathbb R^4\\times0\\)을 보존하는 심플렉틱 행렬들의 리 군 차원을 구하라. 답은 정수로 입력하라.",
    "why": "블록 행렬은 \\(\\begin{pmatrix}A&AB\\\\0&A^{-T}\\end{pmatrix}\\)이며 A는 가역, B는 대칭이다. 차원은 \\(16+10=26\\)이다.",
    "written": {
      "type": "integer",
      "expected": "26"
    }
  }
]);
MA.challenge.assignTopics("audin-damian",7,["sy10.audin.ch07"]);
MA.challenge.registerTopic("sy10.audin.ch08",[
  {
    "id": "sy10.audin.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "매끄러운 사상 \\(F:M\\to N\\)이 점 \\(y\\in N\\)에 횡단일 조건은?",
    "why": "점의 접공간은 영공간이므로 모든 원상점에서 미분이 전사여야 한다.",
    "choices": [
      "모든 원상점에서 미분이 전사",
      "모든 원상점에서 미분이 단사",
      "F가 전역적으로 단사",
      "원상이 반드시 비어 있지 않음"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy10.audin.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "심플렉틱 사상 \\(\\phi\\)의 고정점 x에서 그래프와 대각선이 횡단일 조건은?",
    "why": "두 접공간의 교집합은 \\(D\\phi_x v=v\\)인 벡터와 동형이고 두 공간은 각각 절반 차원이다.",
    "choices": [
      "\\(\\det D\\phi_x=0\\)",
      "\\(D\\phi_x=-I\\)일 때만",
      "\\(\\ker(D\\phi_x-I)=0\\)",
      "\\(\\operatorname{tr}D\\phi_x=0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sy10.audin.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Banach 다양체 사이의 매끄러운 Fredholm 사상 \\(F:X\\to Y\\)에서 \\(y_0\\)가 정칙값이다. \\(x\\in F^{-1}(y_0)\\)에서 \\(F^{-1}(y_0)\\)의 국소 차원은?",
    "why": "미분이 전사이므로 여핵은 0이고 암시함수정리에 의해 차원은 핵의 차원, 즉 지표이다.",
    "choices": [
      "여핵 차원",
      "Fredholm 지표",
      "항상 0",
      "공역 차원"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy10.audin.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매끄러운 사상 \\(F:\\mathbb R^5\\to\\mathbb R^4\\)가 \\(\\mathbb R^4\\)의 직선 \\(L\\)에 횡단이고 \\(F^{-1}(L)\\)이 비어 있지 않다. \\(F^{-1}(L)\\)의 차원을 구하라. 답은 정수로 입력하라.",
    "why": "직선 \\(L\\)의 여차원은 \\(4-1=3\\)이다. 횡단 역상 정리에 따라 역상도 정의역에서 여차원 \\(3\\)을 가지므로 차원은 \\(5-3=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "sy10.audin.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([-1,1]\\)에서 \\(0\\)에 횡단인 매끄러운 실함수에 충분히 균등하게 가까운 모든 매끄러운 함수도 \\(0\\)에 횡단이다.",
    "why": "\\(f(x)=x\\)는 \\(0\\)에 횡단이다. \\(f_n(x)=x-\\sin(nx)/n\\)은 \\(f\\)로 균등수렴하지만 \\(f_n(0)=f_n^\\prime(0)=0\\)이라서 어느 항도 \\(0\\)에 횡단이 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy10.audin.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 평면의 자율 Hamiltonian \\(H=(q^2+p^2)/2\\)의 시간 T 흐름을 생각하자. 원점에서 그래프와 대각선의 횡단성이 실패하는 양의 T는?",
    "why": "선형화는 각도 \\(\\pm T\\)의 회전이다. \\(\\det(R_T-I)=2-2\\cos T\\)이므로 정확히 양의 2π 정수배에서 실패한다.",
    "choices": [
      "\\(T=\\pi/2\\)만",
      "\\(T=(2k+1)\\pi\\), \\(k\\ge0\\)",
      "모든 양의 T",
      "\\(T=2k\\pi\\), \\(k\\ge1\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "sy10.audin.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F(x,\\lambda)=x^2-\\lambda\\)를 실수 전체에서 정의한다. 전체 사상과 매개변수별 사상 \\(F_\\lambda\\)의 0에 대한 횡단성은?",
    "why": "전체 미분은 매개변수 방향에서 -1이다. 슬라이스 미분은 2x이며 영점에서 실패하는 경우는 \\(x=\\lambda=0\\)뿐이다. 음의 매개변수는 공허하게 횡단이다.",
    "choices": [
      "전체는 횡단, 슬라이스는 0인 매개변수에서만 실패",
      "전체는 비횡단, 모든 슬라이스는 횡단",
      "전체와 모든 슬라이스가 횡단",
      "음의 매개변수에서만 실패"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy10.audin.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T^*\\mathbb R^3\\)에서 영단면과 \\(df\\)의 그래프를 비교한다. \\(f(x,y,z)=x^2+xy+y^2+z^4\\)일 때 원점에서 두 접공간 교집합의 차원을 구하라. 답은 정수로 입력하라.",
    "why": "교집합은 Hessian의 핵과 동형이다. xy 블록은 행렬식 3으로 가역이고 z 방향은 영이므로 차원은 1이다. 실제 교점은 고립되어도 횡단은 아니다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "sy10.audin.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Fredholm 연산자 \\(D:X\\to Y\\)의 지표는 -2이고 핵 차원은 3이다. 유한차원 매개변수 공간 \\(\\mathbb R^m\\)과 선형사상 A를 추가하여 \\((v,a)\\mapsto Dv+Aa\\)를 전사로 만들 수 있는 최소 m을 구하라. 답은 정수로 입력하라.",
    "why": "여핵 차원은 \\(3-(-2)=5\\)이다. A의 여핵으로의 합성이 전사여야 하므로 최소 5가 필요하고 여핵 기저의 대표를 선택하면 충분하다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("audin-damian",8,["sy10.audin.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "sy10.audin.ch07.q01",
  "sy10.audin.ch07.q02",
  "sy10.audin.ch07.q03",
  "sy10.audin.ch07.q04",
  "sy10.audin.ch07.q05",
  "sy10.audin.ch07.q06",
  "sy10.audin.ch07.q07",
  "sy10.audin.ch07.q08",
  "sy10.audin.ch07.q09",
  "sy10.audin.ch08.q01",
  "sy10.audin.ch08.q02",
  "sy10.audin.ch08.q03",
  "sy10.audin.ch08.q04",
  "sy10.audin.ch08.q05",
  "sy10.audin.ch08.q06",
  "sy10.audin.ch08.q07",
  "sy10.audin.ch08.q08",
  "sy10.audin.ch08.q09"
] });
