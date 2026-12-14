// Original bilingual chapter battles for range.
'use strict';
MA.challenge.registerTopic("sc02.range.ch03",[
  {
    "id": "sc02.range.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb C^3\\)의 한 점에서 \\((2,1)\\)형식 공간의 복소 차원은?",
    "why": "기저 선택 수는 \\(\\binom32\\binom31=9\\)이다.",
    "choices": [
      "\\(3\\)",
      "\\(6\\)",
      "\\(9\\)",
      "\\(18\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sc02.range.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\alpha=z_1d\\bar z_2\\)일 때 \\(\\partial\\alpha\\)는?",
    "why": "계수에 \\(\\partial\\)를 적용하면 된다.",
    "choices": [
      "\\(0\\)",
      "\\(dz_1\\wedge d\\bar z_2\\)",
      "\\(d\\bar z_1\\wedge d\\bar z_2\\)",
      "\\(dz_2\\wedge d\\bar z_1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sc02.range.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "에르미트 행렬 \\(H=\\begin{pmatrix}2&i\\\\-i&1\\end{pmatrix}\\)의 성질은?",
    "why": "선도 주행렬식이 \\(2\\)와 \\(1\\)이므로 양의 정부호이다.",
    "choices": [
      "양의 정부호",
      "음의 정부호",
      "부정부호",
      "특이행렬"
    ],
    "answerIndex": 0
  },
  {
    "id": "sc02.range.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\alpha=dz_2\\wedge dz_1\\wedge d\\bar z_2\\)를 \\(dz_1\\wedge d\\bar z_2\\wedge dz_2\\)의 배수로 쓸 때 정수 계수를 구하라.",
    "why": "두 번의 인접 교환이 필요하므로 부호는 양수이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "sc02.range.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(u=3|z_1|^2-5|z_2|^2\\)의 복소 Hessian \\((u_{z_j\\bar z_k})\\)의 행렬식을 구하라. 답은 정수로 입력하라.",
    "why": "대각성분은 3과 -5이고 비대각성분은 0이다.",
    "written": {
      "type": "integer",
      "expected": "-15"
    }
  },
  {
    "id": "sc02.range.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C^2\\)에서 표준 Kähler 형식을 \\(\\omega_0\\)라 하자. 실수 매끄러운 함수 \\(f\\)에 대해 \\(e^f\\omega_0\\)가 Kähler일 필요충분조건은?",
    "why": "닫힘은 \\(df\\wedge\\omega_0=0\\)과 동치이다. 실수 4차원에서 이 쐐기곱은 1형식에서 3형식으로의 동형이므로 \\(df=0\\)이다.",
    "choices": [
      "\\(f\\)가 조화함수",
      "\\(f\\)가 유계",
      "\\(f\\)가 다중조화함수",
      "\\(f\\)가 상수"
    ],
    "answerIndex": 3
  },
  {
    "id": "sc02.range.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\alpha=\\bar z_1 dz_2\\), \\(\\beta=z_2d\\bar z_1\\)라 하자. \\(\\alpha+\\beta\\)에 대한 옳은 설명은?",
    "why": "합은 \\(d(z_2\\bar z_1)\\)이므로 닫혀 있다. 그러나 \\(\\partial\\beta=dz_2\\wedge d\\bar z_1\\) 및 \\(\\bar\\partial\\alpha=-\\partial\\beta\\)는 각각 0이 아니다.",
    "choices": [
      "닫혀 있지 않다",
      "닫혀 있지만 두 성분은 각각 닫혀 있지 않다",
      "두 성분이 각각 닫혀 있다",
      "순수 (1,0)형이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "sc02.range.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C^3\\)의 한 점에서 \\(\\omega=dz_1\\wedge d\\bar z_1+dz_2\\wedge d\\bar z_2\\)라 하자. \\((1,1)\\)-형식에 대한 사상 \\(\\alpha\\mapsto\\alpha\\wedge\\omega\\)의 핵의 복소 차원은? 답은 정수로 입력하라.",
    "why": "\\(\\alpha=\\sum a_{jk}dz_j\\wedge d\\bar z_k\\)로 쓰자. \\(12,21\\) 항의 쐐기곱은 \\(0\\)이고 \\(11,22\\) 항은 같은 기저 벡터에 계수 \\(a_{11}+a_{22}\\)를 준다. \\(33,13,31,23,32\\) 항은 각각 다른 항이 기여하지 않는 기저 벡터에 기여하므로 해당 계수는 모두 \\(0\\)이어야 한다. 따라서 \\(a_{12},a_{21}\\), \\(a_{11}=-a_{22}\\)의 세 자유도가 있다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "sc02.range.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C^2\\)에서 \\(u\\)가 매끄러운 강한 다중준조화함수이고 \\(\\phi:\\mathbb R\\to\\mathbb R\\)가 \\(\\phi^\\prime>0\\)을 만족하는 매끄러운 함수이면, 합성함수 \\(\\phi\\circ u\\)도 강한 다중준조화함수이다.",
    "why": "\\(u(z)=|z_1|^2+|z_2|^2\\), \\(\\phi(t)=1-e^{-t}\\)로 두자. \\((r,0)\\)에서 방향 \\((1,0)\\)에 대한 \\(\\phi\\circ u\\)의 복소 헤시안 값은 \\(e^{-r^2}(1-r^2)\\)이고, \\(r>1\\)에서 음수이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("range",3,["sc02.range.ch03"]);
MA.challenge.registerTopic("sc02.range.ch04",[
  {
    "id": "sc02.range.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "다중원판의 반복 Cauchy 적분에서 각 원의 방향은?",
    "why": "각 변수의 Cauchy 공식은 양의 경계 방향을 사용한다.",
    "choices": [
      "반시계 방향",
      "시계 방향",
      "교대로 반시계와 시계",
      "방향이 무관하다"
    ],
    "answerIndex": 0
  },
  {
    "id": "sc02.range.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(n\\ge2\\)일 때 \\(\\mathbb C^n\\)의 Bochner–Martinelli 경계 적분 핵은 적분 변수에서 어떤 형인가?",
    "why": "핵은 \\(n\\)개의 정칙 미분과 \\(n-1\\)개의 반정칙 미분을 포함한다.",
    "choices": [
      "\\((n,n)\\)",
      "\\((n-1,n)\\)",
      "\\((n,n-1)\\)",
      "\\((1,0)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sc02.range.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "이중원판 \\(|z_1|<1,\\ |z_2|<2\\)의 반복 코시 공식에 쓰이는 구별 경계는 어느 집합인가?",
    "why": "각 일변수 적분은 해당 변수의 경계 원을 따른다. 두 원의 곱인 \\(|z_1|=1,\\ |z_2|=2\\)의 토러스는 전체 위상적 경계의 진부분집합이다.",
    "choices": [
      "\\(\\{|z_1|=1,\\ |z_2|\\le 2\\}\\)",
      "\\(\\{|z_1|=1,\\ |z_2|=2\\}\\)",
      "\\(\\{|z_1|\\le1,\\ |z_2|=2\\}\\)",
      "\\(\\{|z_1|^2+|z_2|^2=5\\}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sc02.range.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양의 방향 단위원 두 개에서 \\((2\\pi i)^{-2}\\int\\int \\frac{(z_1+z_2)^4}{z_1^3z_2^3}\\,dz_1dz_2\\)를 구하라. 적분은 반복 적분이다. 답은 정수로 입력하라.",
    "why": "\\(z_1^2z_2^2\\)의 계수는 \\(\\binom42=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "sc02.range.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위공 \\(B\\subset\\mathbb C^2\\)에서 정규화된 Bochner–Martinelli 핵 \\(K(\\zeta,z)\\)를 사용한다. \\(\\int_{\\partial B}(2\\zeta_1-7)K(\\zeta,0)\\)의 값을 구하라. 경계는 바깥 방향이다. 답은 정수로 입력하라.",
    "why": "정칙함수에 대한 복원 공식으로 원점 값 -7을 얻는다.",
    "written": {
      "type": "integer",
      "expected": "-7"
    }
  },
  {
    "id": "sc02.range.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(n\\ge2\\)이고 \\(0<r<1\\)이다. 닫힌 껍질 \\(r\\le |z|\\le1\\)의 근방에서 정칙인 함수에 대해 열린 껍질 내부의 점을 평가할 때 Bochner–Martinelli 공식의 안쪽 구면 경계 항을 제거할 수 있는 이유는?",
    "why": "Hartogs 확장으로 안쪽 공까지 정칙 확장된다. 평가점은 안쪽 공 밖에 있으므로 그 공에서 핵과 함수의 곱은 닫혀 있고 Stokes 정리에 의해 안쪽 적분은 0이다.",
    "choices": [
      "안쪽 구면의 면적이 0이다",
      "핵이 안쪽 구면에서 항상 0이다",
      "모든 경계 성분의 적분이 각각 0이다",
      "Hartogs 확장과 Stokes 정리를 적용할 수 있다"
    ],
    "answerIndex": 3
  },
  {
    "id": "sc02.range.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 이중원판 근방에서 정칙인 \\(f\\)에 대해 \\(g(z)=f(z,z^2)\\)라 하자. \\(g\\)의 원점에서의 2차 Taylor 계수를 복원하는 반복 Cauchy 적분의 핵은? 공통 정규화는 \\((2\\pi i)^{-2}\\)이다.",
    "why": "합성에서 2차 계수는 \\(f\\)의 \\(z_1^2\\) 및 \\(z_2\\) 계수의 합이다. 각 계수에 반복 Cauchy 공식을 적용한다.",
    "choices": [
      "\\(\\frac1{\\zeta_1^3\\zeta_2}+\\frac1{\\zeta_1\\zeta_2^2}\\)",
      "\\(\\frac1{\\zeta_1^2\\zeta_2^2}\\)",
      "\\(\\frac2{\\zeta_1^3\\zeta_2}+\\frac1{\\zeta_1\\zeta_2^2}\\)",
      "\\(\\frac1{\\zeta_1^3\\zeta_2^2}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "sc02.range.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 원 모두 양의 방향을 주고, \\(I(R)=\\frac{1}{(2\\pi i)^2}\\int_{|z_1|=R}\\int_{|z_2|=1}\\frac{z_1+z_2}{(z_1-1/2)(z_1-2)(z_2-1/2)}\\,dz_2\\,dz_1\\)라 하자. \\(3[I(3)-I(1)]\\)을 구하라. 답은 정수로 입력하라.",
    "why": "안쪽 코시 적분으로 분자의 \\(z_2\\)는 \\(1/2\\)로 바뀐다. 바깥 적분의 반지름을 \\(1\\)에서 \\(3\\)으로 키우면 \\(z_1=2\\)의 기여만 새로 더해지며 그 값은 \\((2+1/2)/(2-1/2)=5/3\\)이다. 따라서 답은 \\(5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "sc02.range.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C^2\\) 단위공에서 닫힌 단위공에서 매끄러운 모든 함수는 Bochner–Martinelli 경계 적분만으로 내부에서 복원된다.",
    "why": "반례는 \\(f(z)=1-|z|^2\\)이다. 경계에서는 0이지만 원점에서는 1이다. 일반적으로 내부의 \\(\\bar\\partial f\\) 항이 필요하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("range",4,["sc02.range.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "sc02.range.ch03.q01",
  "sc02.range.ch03.q02",
  "sc02.range.ch03.q03",
  "sc02.range.ch03.q04",
  "sc02.range.ch03.q05",
  "sc02.range.ch03.q06",
  "sc02.range.ch03.q07",
  "sc02.range.ch03.q08",
  "sc02.range.ch03.q09",
  "sc02.range.ch04.q01",
  "sc02.range.ch04.q02",
  "sc02.range.ch04.q03",
  "sc02.range.ch04.q04",
  "sc02.range.ch04.q05",
  "sc02.range.ch04.q06",
  "sc02.range.ch04.q07",
  "sc02.range.ch04.q08",
  "sc02.range.ch04.q09"
] });
