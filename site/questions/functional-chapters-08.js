// Original bilingual chapter battles for maccluer.
'use strict';
MA.challenge.registerTopic("fa08.maccluer.ch03",[
  {
    "id": "fa08.maccluer.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Banach 공간 X에서 노름공간 Y로 가는 유계 선형사상 T_n이 모든 x에서 점별 유계이다. 반드시 성립하는 것은?",
    "why": "균등유계 정리는 정의역의 완비성으로 연산자 노름의 균등유계를 준다.",
    "choices": [
      "노름 수렴",
      "\\(\\sup_n\\|T_n\\|<\\infty\\)",
      "모든 사상이 전사",
      "모든 사상이 단사"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa08.maccluer.ch03.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 Banach 공간 사이의 유계 선형 전사에 대해 반드시 성립하는 것은?",
    "why": "열린사상 정리에 의해 열린집합의 상은 열린집합이다.",
    "choices": [
      "단사이다",
      "등거리이다",
      "열린사상이다",
      "핵이 영공간이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa08.maccluer.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Banach 공간 사이의 모든 점에서 정의된 선형 사상 \\(T:X\\to Y\\)가 노름 수렴하는 수열을 그 극한의 상으로 약수렴시키는 경우, 무엇이 성립하는가?",
    "why": "\\(x_n\\to x\\)이고 \\(Tx_n\\to y\\)가 노름 수렴이면 \\(Tx_n\\)은 \\(Tx\\)와 \\(y\\)로 모두 약수렴한다. 약극한의 유일성으로 그래프가 닫혀 있으므로 닫힌 그래프 정리를 적용한다.",
    "choices": [
      "T는 유계이다",
      "T는 전사이다",
      "T는 단사이다",
      "T는 콤팩트이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa08.maccluer.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\ell^2\\)에서 \\(T_n x=n^{-1}x_n\\)이다. \\(6\\sup_{n\\ge2}\\|T_n\\|\\)을 구하여라. 답은 정수로 입력하라.",
    "why": "좌표 함수의 노름은 1이므로 최대는 1/2이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "fa08.maccluer.ch03.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유계 선형 전사가 열린사상이면 반드시 단사이다.",
    "why": "좌표 사영 \\(\\mathbb R^2\\to\\mathbb R\\)은 열린 전사지만 핵이 자명하지 않다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa08.maccluer.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Banach 공간 \\(\\ell^2\\)에서 \\(T_nx=n^2x_n\\)이라 하자. 유한 지지 벡터 \\(x\\)마다 \\((T_nx)\\)가 유계이다. 옳은 결론은?",
    "why": "유한 지지 조건으로 조밀한 부분집합에서만 유계성이 성립한다. \\(x_n=1/n\\)인 벡터는 제곱합 가능하지만 \\(T_nx=n\\)이므로 전체 Banach 공간에서는 점별 유계가 아니다.",
    "choices": [
      "전체 공간에서 균등 유계성 원리를 적용할 수 있다.",
      "전체 공간이 완비가 아니라는 점이 문제이다.",
      "개별 연산자는 각각 불연속이다.",
      "조밀 집합에서의 유계성만으로 전체 공간의 점별 유계성이 따르지 않는다."
    ],
    "answerIndex": 3
  },
  {
    "id": "fa08.maccluer.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Banach 공간 X의 닫힌 부분공간 M과 Banach 공간 Y에 대해 유계 선형 전사 \\(T:X\\to Y\\)의 핵이 M이다. 반드시 옳은 것은?",
    "why": "몫공간은 Banach 공간이고 유도 사상은 유계 전단사이므로 역도 유계이다.",
    "choices": [
      "M은 반드시 유한차원",
      "유도 사상 \\(X/M\\to Y\\)의 역은 유계",
      "T는 반드시 등거리",
      "M은 반드시 여차원 1"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa08.maccluer.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=C^1[0,1]\\)에 sup 노름을 주고 \\(D:X\\to C[0,1]\\)를 미분으로 둔다. \\(f_n(t)=\\sin(nt)/n\\)일 때 \\(\\|Df_n\\|_\\infty/\\|f_n\\|_\\infty\\)를 n=7에서 구하여라. 답은 정수로 입력하라.",
    "why": "미분의 그래프는 적분 공식으로 닫혀 있지만 정의역은 불완비이다. n=7에서 사인과 코사인의 절댓값 최대는 모두 1이므로 비는 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "fa08.maccluer.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^3\\)에 유클리드 노름을 주고 \\(T(x,y,z)=(x+y,x-y)\\)로 둔다. 모든 \\(\\|b\\|_2\\le 1\\)에 대해 \\(Tx=b\\)인 해의 최소 노름의 최댓값을 r이라 할 때 \\(8r^2\\)을 구하여라. 답은 정수로 입력하라.",
    "why": "최소 노름 해는 z=0이고 나머지 좌표는 \\((b_1+b_2)/2,(b_1-b_2)/2\\)이다. 따라서 \\(r^2=1/2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("maccluer",3,["fa08.maccluer.ch03"]);
MA.challenge.registerTopic("fa08.maccluer.ch05",[
  {
    "id": "fa08.maccluer.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원을 가진 복소 Banach 대수에서 \\(\\|a\\|<1\\)이면 어떤 원소가 반드시 가역인가?",
    "why": "Neumann 급수 \\(\\sum_{n=0}^\\infty a^n\\)가 1-a의 역원이다.",
    "choices": [
      "a",
      "\\(a^2\\)",
      "\\(1-a\\)",
      "\\(a^*a\\) (별 연산이 존재하는 경우)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa08.maccluer.ch05.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "C* 대수의 정의적 노름 항등식은?",
    "why": "C* 항등식은 모든 원소에 대해 성립한다.",
    "choices": [
      "\\(\\|a^*a\\|=\\|a\\|^2\\)",
      "\\(\\|a+b\\|=\\|a\\|+\\|b\\|\\)",
      "\\(\\|ab\\|=\\|a\\|\\|b\\|\\)",
      "\\(a^*a=aa^*\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa08.maccluer.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C[0,1]\\)에서 점별 곱을 사용한다. \\(f(t)=t-2\\)의 스펙트럼은?",
    "why": "연속함수의 가역성은 영점이 없는 것과 동치이므로 스펙트럼은 치역이다.",
    "choices": [
      "\\([-1,2]\\)",
      "\\(\\{-2,-1\\}\\)",
      "\\([0,1]\\)",
      "\\([-2,-1]\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fa08.maccluer.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 연산자 노름을 갖는 \\(M_2(\\mathbb C)\\)에서 \\(A=\\operatorname{diag}(-4,2)\\)이다. \\(\\|A^*A\\|\\)를 구하여라. 답은 정수로 입력하라.",
    "why": "대각 성분은 16과 4이므로 노름은 16이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "fa08.maccluer.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원을 가진 C* 대수에서 모든 자기수반 원소의 스펙트럼은 실수에 포함된다.",
    "why": "자기수반 원소에 대한 스펙트럼 정리의 기본 귀결이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa08.maccluer.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원을 가진 C* 대수에서 \\(a^*a=1\\)이다. 반드시 옳은 것은?",
    "why": "\\(aa^*\\)는 자기수반이고 \\((aa^*)^2=a(a^*a)a^*=aa^*\\)이다. 단측 이동의 예에서처럼 반드시 단위원일 필요는 없다.",
    "choices": [
      "a는 반드시 가역",
      "\\(aa^*\\)는 사영",
      "a는 반드시 자기수반",
      "\\(aa^*=0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa08.maccluer.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원을 보존하는 복소 대수 준동형 \\(\\phi:A\\to B\\)가 두 단위원 Banach 대수 사이에 있다. 연속성을 가정하지 않을 때 반드시 옳은 것은?",
    "why": "가역 원소의 역원도 준동형으로 보내면 역원이므로 스펙트럼은 커질 수 없다.",
    "choices": [
      "항상 등거리",
      "항상 단사",
      "\\(\\sigma_B(\\phi(a))\\subseteq\\sigma_A(a)\\)",
      "항상 전사"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa08.maccluer.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\begin{pmatrix}0&3\\\\0&0\\end{pmatrix}\\)에 대해 표준 연산자 노름과 스펙트럼 반지름 r을 사용한다. \\(\\|A^*A\\|-r(A)^2\\)를 구하여라. 답은 정수로 입력하라.",
    "why": "A는 제곱이 0이므로 스펙트럼 반지름은 0이다. \\(A^*A\\)의 대각 성분은 0,9이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "fa08.maccluer.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C[0,1]\\)에서 \\(f(t)=2+t\\), \\(g(t)=1-t\\)이다. \\(12\\|(f-g)^{-1}-f^{-1}\\|_\\infty\\)를 구하여라. 답은 정수로 입력하라.",
    "why": "차는 \\((1-t)/((1+2t)(2+t))\\)이다. 분자는 감소하고 양의 분모는 증가하므로 최대는 t=0에서 1/2이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("maccluer",5,["fa08.maccluer.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fa08.maccluer.ch03.q01",
  "fa08.maccluer.ch03.q02",
  "fa08.maccluer.ch03.q03",
  "fa08.maccluer.ch03.q04",
  "fa08.maccluer.ch03.q05",
  "fa08.maccluer.ch03.q06",
  "fa08.maccluer.ch03.q07",
  "fa08.maccluer.ch03.q08",
  "fa08.maccluer.ch03.q09",
  "fa08.maccluer.ch05.q01",
  "fa08.maccluer.ch05.q02",
  "fa08.maccluer.ch05.q03",
  "fa08.maccluer.ch05.q04",
  "fa08.maccluer.ch05.q05",
  "fa08.maccluer.ch05.q06",
  "fa08.maccluer.ch05.q07",
  "fa08.maccluer.ch05.q08",
  "fa08.maccluer.ch05.q09"
] });
