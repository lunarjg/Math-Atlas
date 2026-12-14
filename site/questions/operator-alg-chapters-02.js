// Original bilingual chapter battles for murphy-cstar.
'use strict';
MA.challenge.registerTopic("oa02.murphy.ch03",[
  {
    "id": "oa02.murphy.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=M_2(\\mathbb C)\\oplus\\mathbb C\\)에서 \\((e_{12},0)\\)이 생성하는 닫힌 양쪽 아이디얼은?",
    "why": "행렬 단위의 곱으로 모든 행렬 단위를 얻으며 두 번째 성분은 항상 0이다.",
    "choices": [
      "\\(0\\)",
      "\\(M_2(\\mathbb C)\\oplus0\\)",
      "\\(0\\oplus\\mathbb C\\)",
      "\\(A\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa02.murphy.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C([0,1])\\) 위의 다음 복소 선형 범함수 중 상태는?",
    "why": "양의 가중치의 합이 1인 평가 범함수의 조합은 양이고 단위원에서 1이다. 나머지는 양성 또는 정규화에 실패한다.",
    "choices": [
      "\\(f\\mapsto2f(0)\\)",
      "\\(f\\mapsto f(0)-f(1)\\)",
      "\\(f\\mapsto(f(0)+2f(1))/3\\)",
      "\\(f\\mapsto-f(1)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "oa02.murphy.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=C([0,1])\\), \\(I=\\{f:f(1/2)=0\\}\\)일 때 \\(A/I\\)와 *-동형인 대수는?",
    "why": "중점에서의 평가는 전사 *-준동형이며 핵은 I이다.",
    "choices": [
      "\\(\\mathbb C\\)",
      "\\(\\mathbb C^2\\)",
      "\\(M_2(\\mathbb C)\\)",
      "\\(C([0,1])\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "oa02.murphy.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M_3(\\mathbb C)\\)에서 양의 범함수 \\(\\phi(a)=2a_{11}+5a_{33}\\)의 노름은? 답은 정수로 입력하라.",
    "why": "양의 범함수의 노름은 단위원에서의 값이므로 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "oa02.murphy.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 단위원 C*-대수에서 상태의 핵은 양쪽 아이디얼이다.",
    "why": "정규화된 행렬 트레이스에서 \\(e_{12}\\)는 핵에 있지만 \\(e_{21}e_{12}=e_{22}\\)는 핵에 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa02.murphy.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A\\)가 단위원 C*-대수이고 \\(I\\)가 진 닫힌 양쪽 아이디얼이다. 상태 \\(\\phi\\)가 \\(\\phi(i^*i)=0\\)을 모든 \\(i\\in I\\)에 대해 만족한다. 반드시 성립하는 것은?",
    "why": "Cauchy–Schwarz로 \\(\\phi(i)=0\\)이다. 몫의 양의 원소는 양의 원소로 들어 올릴 수 있으므로 유도 범함수는 양이고 단위원에서 1이다.",
    "choices": [
      "I는 영 아이디얼이다.",
      "상태는 충실하다.",
      "몫은 가환이다.",
      "상태는 몫의 유일한 유도 상태를 정의한다."
    ],
    "answerIndex": 3
  },
  {
    "id": "oa02.murphy.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=M_2(\\mathbb C)\\)에서 \\(\\phi(a)=a_{11}\\)이다. \\(N=\\{a:\\phi(a^*a)=0\\}\\)의 정확한 구조는?",
    "why": "첫 번째 열이 0인 행렬들의 공간이다. 왼쪽 곱은 이를 보존하지만 \\(e_{12}e_{21}=e_{11}\\)이므로 오른쪽 곱은 보존하지 않는다.",
    "choices": [
      "오른쪽 아이디얼이지만 왼쪽 아이디얼은 아니다.",
      "왼쪽 아이디얼이지만 오른쪽 아이디얼은 아니다.",
      "영 아이디얼이다.",
      "전체 대수이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "oa02.murphy.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C([0,1])\\)의 양의 범함수 \\(\\phi(f)=f(0)+2f(1/2)+3f(1)\\)를 생각하자. \\(V\\)는 \\(p'(0)=p'(1)\\)인 차수 3 이하의 복소 다항식의 공간이다. \\(N=\\{p\\in V:\\phi(|p|^2)=0\\}\\)일 때 \\(V/N\\)의 복소 차원은? 답은 정수로 입력하라.",
    "why": "도함숫값에 대한 조건 하나가 독립이므로 \\(\\dim V=3\\)이다. 세 가중치가 양수이므로 \\(N\\)의 원소는 \\(0,1/2,1\\)에서 영이어서 \\(q(t)=t(t-1/2)(t-1)\\)의 상수배이다. \\(q'(0)=q'(1)=1/2\\)이므로 \\(\\dim N=1\\)이고 답은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "oa02.murphy.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=M_4(\\mathbb C)\\)에서 \\(\\phi(a)=\\operatorname{Tr}(Da)\\), \\(D=vv^*+ww^*\\), \\(v=(1,1,0,0)^T\\), \\(w=(0,1,1,0)^T\\)이다. \\(\\phi(a^*a)=0\\)인 행렬들의 복소 차원은? 답은 정수로 입력하라.",
    "why": "조건은 \\(\\|av\\|^2+\\|aw\\|^2=0\\)이다. 독립인 두 벡터를 소멸시키므로 2차원 몫에서 4차원 공간으로 가는 선형사상과 같아 차원은 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.assignTopics("murphy-cstar",3,["oa02.murphy.ch03"]);
MA.challenge.registerTopic("oa02.murphy.ch05",[
  {
    "id": "oa02.murphy.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원 *-표현 \\(\\pi:M_3(\\mathbb C)\\to B(H)\\)에서 \\(H\\ne0\\)이다. 반드시 성립하는 것은?",
    "why": "핵은 양쪽 아이디얼이고 단순 대수에서 비영 표현의 핵은 0이다.",
    "choices": [
      "충실하다.",
      "항상 기약이다.",
      "항상 1차원이다.",
      "영 표현이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "oa02.murphy.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C([0,1])\\)의 상태 \\(\\phi(f)=f(1/3)\\)에 대한 GNS 표현은 무엇과 유니터리 동치인가?",
    "why": "GNS 몫은 한 점에서의 평가로 복소수와 등거리 동형이며 이미 완비이다.",
    "choices": [
      "\\(f\\mapsto f(0)\\)",
      "\\(f\\mapsto f(1)\\)",
      "\\(f\\mapsto f(1/3)\\)",
      "\\(f\\mapsto\\operatorname{diag}(f(0),f(1))\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "oa02.murphy.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C([0,1])\\)의 상태 \\(\\phi(f)=\\int_0^1 f(t)\\,dt\\)의 GNS 힐베르트 공간은?",
    "why": "GNS 노름은 Lebesgue 제곱적분 노름이며 연속함수는 그 노름에서 조밀하다.",
    "choices": [
      "균등 노름을 갖춘 \\(C([0,1])\\)",
      "\\(L^2([0,1],dt)\\)",
      "\\(L^1([0,1],dt)\\)",
      "\\(\\mathbb C\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa02.murphy.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb C^5\\) 위의 상태 \\(\\phi(z)=(z_1+z_4)/2\\)의 GNS 힐베르트 공간의 복소 차원은? 답은 정수로 입력하라.",
    "why": "양의 가중치가 있는 두 좌표만 GNS 몫에 남는다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "oa02.murphy.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원 C*-대수의 충실한 상태에 대한 GNS 표현은 충실하다.",
    "why": "\\(\\pi(a)=0\\)이면 순환벡터에 작용시켜 \\(\\phi(a^*a)=0\\)을 얻고 충실성으로 a는 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "oa02.murphy.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M_2(\\mathbb C)\\) 위의 상태 \\(\\phi(a)=\\langle ae_1,e_1\\rangle\\)(내적은 첫 변수에서 선형)에 대한 GNS 표현과 상태의 충실성은?",
    "why": "첫 번째 열로 GNS 공간을 \\(\\mathbb C^2\\)와 동일시하면 표현은 표준 행렬 작용이다. 그러나 \\(\\phi(e_{22})=0\\)이다.",
    "choices": [
      "둘 다 충실하다.",
      "상태만 충실하다.",
      "표현만 충실하다.",
      "둘 다 충실하지 않다."
    ],
    "answerIndex": 2
  },
  {
    "id": "oa02.murphy.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=C([0,1])\\)의 단위원 표현 \\(\\pi(f)=M_f\\)가 \\(L^2([0,1],dt)\\)에서 곱셈으로 주어진다. 옳은 것은?",
    "why": "연속인 비영 함수는 양의 측도의 열린 부분에서 비영이므로 표현은 충실하다. 구간의 절반에 지지된 함수들의 공간은 진 비영 불변 부분공간이다.",
    "choices": [
      "기약이고 충실하지 않다.",
      "기약이고 충실하다.",
      "가약이고 충실하지 않다.",
      "가약이고 충실하다."
    ],
    "answerIndex": 3
  },
  {
    "id": "oa02.murphy.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M_3(\\mathbb C)\\oplus M_2(\\mathbb C)\\)가 \\((\\mathbb C^3\\otimes\\mathbb C^7)\\oplus(\\mathbb C^2\\otimes\\mathbb C^5)\\) 위에 각 블록의 첫 텐서 인자에 표준적으로 작용한다. 전체 공간을 생성하려면 벡터를 최소 몇 개 택해야 하는가? 생성은 택한 벡터들의 대수 작용 궤도의 복소 선형생성을 뜻한다. 답은 정수로 입력하라.",
    "why": "벡터 하나는 각 블록의 중복도 인자에서 각각 최대 3차원과 2차원을 생성한다. 중앙 사영으로 두 블록을 따로 다룰 수 있으므로 7차원과 5차원의 중복도 공간을 각각 3개 이하와 2개 이하의 기저 묶음으로 나누어, 그 기저들을 첫 인자의 서로 다른 기저벡터와 짝지으면 벡터 3개로 충분하다. 두 개로는 어느 블록도 다 생성할 수 없다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "oa02.murphy.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M_4(\\mathbb C)\\)의 상태 \\(\\phi(a)=(a_{11}+a_{22}+a_{33})/3\\)에 대한 GNS 표현을 \\(\\pi\\)라 하자. 가환자 \\(\\pi(M_4(\\mathbb C))\\prime\\)의 복소 차원은? 답은 정수로 입력하라.",
    "why": "GNS 공간은 세 열의 직합이며 각 열에 표준 표현이 작용한다. Schur 보조정리로 가환자는 세 복제 사이의 스칼라 블록 행렬이므로 차원은 9이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  }
]);
MA.challenge.assignTopics("murphy-cstar",5,["oa02.murphy.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "oa02.murphy.ch03.q01",
  "oa02.murphy.ch03.q02",
  "oa02.murphy.ch03.q03",
  "oa02.murphy.ch03.q04",
  "oa02.murphy.ch03.q05",
  "oa02.murphy.ch03.q06",
  "oa02.murphy.ch03.q07",
  "oa02.murphy.ch03.q08",
  "oa02.murphy.ch03.q09",
  "oa02.murphy.ch05.q01",
  "oa02.murphy.ch05.q02",
  "oa02.murphy.ch05.q03",
  "oa02.murphy.ch05.q04",
  "oa02.murphy.ch05.q05",
  "oa02.murphy.ch05.q06",
  "oa02.murphy.ch05.q07",
  "oa02.murphy.ch05.q08",
  "oa02.murphy.ch05.q09"
] });
