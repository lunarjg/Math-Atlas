// Original bilingual chapter battles for isaacs-fgt.
'use strict';
MA.challenge.registerTopic("fg09.isaacs.ch09",[
  {
    "id": "fg09.isaacs.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한군 \\(G\\)에서 \\(H\\triangleleft K\\triangleleft G\\)이다. 반드시 성립하는 것은?",
    "why": "주어진 사슬이 준정규 사슬이다. 정규성은 추이적이지 않다.",
    "choices": [
      "H는 G의 정규부분군",
      "H는 G의 준정규부분군",
      "H는 G의 특성부분군",
      "H는 G의 극대부분군"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg09.isaacs.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 \\(p\\)-군의 임의의 진부분군 \\(H\\)에 대해 옳은 것은?",
    "why": "정규화군 조건에 의해 \\(H<N_G(H)\\)이다.",
    "choices": [
      "\\(N_G(H)=H\\)",
      "\\(H\\triangleleft G\\)",
      "\\(H<N_G(H)\\)",
      "\\(C_G(H)=G\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg09.isaacs.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H\\)가 유한군 \\(G\\)의 준정규 \\(p\\)-부분군이다. 반드시 어디에 포함되는가?",
    "why": "준정규 사슬을 따라 귀납하면 \\(H\\le O_p(G)\\)이다. 각 단계의 최대 정규 p-부분군은 특성부분군이다.",
    "choices": [
      "\\(O_p(G)\\)",
      "\\(Z(G)\\)",
      "\\(G\\prime\\)",
      "\\(O_{p\\prime}(G)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg09.isaacs.ch09.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(S_4\\)에서 이중 전치들로 이루어진 Klein 4군의 지수를 구하라. 답은 정수로 입력하라.",
    "why": "차수가 24와 4이므로 지수는 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "fg09.isaacs.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "준정규부분군 \\(H\\le G\\)와 부분군 \\(L\\le G\\)에 대해 \\(H\\cap L\\)은 \\(L\\)에서 준정규이다.",
    "why": "준정규 사슬의 각 항을 L과 교차시키면 정규 포함관계가 보존된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg09.isaacs.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=S_3\\times C_2\\)에서 \\(H=\\langle((12),1)\\rangle\\)이다. H가 준정규가 아닌 이유는?",
    "why": "첫째 인자로의 사영은 준정규성을 보존하지만 전치 부분군은 \\(S_3\\)에서 극대이며 정규가 아니다.",
    "choices": [
      "H의 차수가 소수이다",
      "G가 가해군이다",
      "H의 지수가 짝수이다",
      "첫째 인자로의 상이 극대 비정규부분군이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "fg09.isaacs.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군 G의 준정규부분군 A,B가 각각 서로 다른 소수 p,q의 거듭제곱 차수를 갖는다. 반드시 성립하는 것은?",
    "why": "각각 \\(O_p(G),O_q(G)\\)에 포함된다. 두 정규부분군의 교환자는 자명한 교집합에 속한다.",
    "choices": [
      "\\(A=B\\)",
      "\\([A,B]=1\\)",
      "\\(AB=G\\)",
      "\\(A\\le Z(G)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg09.isaacs.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=S_4\\times C_3\\)의 준정규 2-부분군 중 차수 2인 것의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "모두 2-core인 Klein 4군에 포함되고 그 안의 세 차수 2 부분군은 모두 준정규이다. 실제로 \\(S_4\\)를 정규 Klein 4군으로 나눈 몫은 \\(S_3\\)이고, \\(S_3\\times C_3\\)의 최대 정규 2-부분군은 자명하다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "fg09.isaacs.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=\\langle r,s\\mid r^8=s^2=1,\\ srs=r^{-1}\\rangle\\)에서 \\(H=\\langle s\\rangle\\)의 최소 준정규 사슬 길이(엄격한 포함의 수)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(H\\)를 포함하는 부분군은 모두 \\(K_d=\\langle r^d,s\\rangle\\) 꼴이며 \\(d\\mid8\\)이다. \\(e\\mid d\\)이면 \\(K_d\\)가 \\(K_e\\)에서 정규일 조건은 \\(r^esr^{-e}=r^{2e}s\\)가 \\(K_d\\)에 속하는 것, 즉 \\(d\\mid2e\\)이다. 따라서 엄격한 정규 포함마다 지수는 \\(2\\)이며 \\(K_8\\triangleleft K_4\\triangleleft K_2\\triangleleft K_1\\)의 길이 \\(3\\)이 최소이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("isaacs-fgt",9,["fg09.isaacs.ch09"]);
MA.challenge.registerTopic("fg09.isaacs.ch10",[
  {
    "id": "fg09.isaacs.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "부분군 H에 대한 표준 이송의 공역은?",
    "why": "이송은 \\(G\\to H/H\\prime\\)인 준동형이다.",
    "choices": [
      "\\(G/H\\)",
      "\\(Z(G)\\)",
      "\\(H/H\\prime\\)",
      "\\(H\\prime\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg09.isaacs.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H\\le Z(G)\\), \\([G:H]=m\\)일 때 \\(h\\in H\\)의 이송값을 주는 일반 공식은?",
    "why": "모든 잉여류가 고정되고 각 인자가 h이므로 곱은 \\(h^m\\)이다.",
    "choices": [
      "\\(h^m\\)",
      "\\(h^{-1}\\)",
      "\\(1\\)",
      "\\(h\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg09.isaacs.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=S_3\\), \\(H=A_3\\)일 때 이송의 상은?",
    "why": "이송은 아벨 군으로 가므로 \\(G/G\\prime\\cong C_2\\)를 거친다. 공역은 차수 3이므로 상은 자명하다.",
    "choices": [
      "\\(C_2\\)",
      "\\(C_3\\)",
      "\\(S_3\\)",
      "\\(1\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fg09.isaacs.ch10.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(G=C_{30}=\\langle x\\rangle\\), \\(H=\\langle x^5\\rangle\\)이다. 이송 \\(V(x)\\)의 차수를 구하라. 답은 정수로 입력하라.",
    "why": "잉여류 순환 하나의 길이는 5이므로 \\(V(x)=x^5\\)이며 차수는 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "fg09.isaacs.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한군 G에서 이송의 핵은 항상 G의 교환자부분군을 포함한다.",
    "why": "공역이 아벨 군이므로 모든 교환자가 핵에 속한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg09.isaacs.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P\\)가 유한군 G의 Sylow p-부분군이고 \\(P\\le Z(N_G(P))\\)이다. Burnside 이송 정리가 보장하는 것은?",
    "why": "정규화군 중심 조건은 Burnside 정규 p-여군 정리의 가정이다. P 자체가 정규일 필요는 없다.",
    "choices": [
      "P가 정규이다",
      "G가 아벨 군이다",
      "정규 p-여군이 존재한다",
      "G가 p-군이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg09.isaacs.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=D_{10}=\\langle r,s\\mid r^5=s^2=1,srs=r^{-1}\\rangle\\), \\(H=\\langle s\\rangle\\)이다. 이송의 핵은?",
    "why": "s의 잉여류 작용은 고정점 하나와 길이 2인 순환 두 개를 갖는다. 따라서 \\(V(s)=s\\)이고 r은 차수 때문에 핵에 속한다.",
    "choices": [
      "\\(G\\)",
      "\\(\\langle r\\rangle\\)",
      "\\(H\\)",
      "\\(1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg09.isaacs.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=C_8\\times C_6\\), \\(H=C_8\\times\\{1\\}\\)이다. 이송의 핵의 차수를 구하라. 답은 정수로 입력하라.",
    "why": "아벨 군에서 이송은 6제곱 사상이다. 첫 인자에서 핵의 차수는 \\(\\gcd(8,6)=2\\), 둘째 인자는 전부 핵이므로 12이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "fg09.isaacs.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=C_9\\rtimes C_2\\)에서 둘째 인자의 생성자이 역원 작용을 한다. \\(H=C_9\\)에 대한 이송의 상의 차수를 구하라. 답은 정수로 입력하라.",
    "why": "H는 정규이고 지수 2이다. \\(h\\in H\\)의 이송은 \\(hh^{-1}=1\\)이며 차수 2인 생성자의 상도 자명하다. 따라서 상의 차수는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("isaacs-fgt",10,["fg09.isaacs.ch10"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fg09.isaacs.ch09.q01",
  "fg09.isaacs.ch09.q02",
  "fg09.isaacs.ch09.q03",
  "fg09.isaacs.ch09.q04",
  "fg09.isaacs.ch09.q05",
  "fg09.isaacs.ch09.q06",
  "fg09.isaacs.ch09.q07",
  "fg09.isaacs.ch09.q08",
  "fg09.isaacs.ch09.q09",
  "fg09.isaacs.ch10.q01",
  "fg09.isaacs.ch10.q02",
  "fg09.isaacs.ch10.q03",
  "fg09.isaacs.ch10.q04",
  "fg09.isaacs.ch10.q05",
  "fg09.isaacs.ch10.q06",
  "fg09.isaacs.ch10.q07",
  "fg09.isaacs.ch10.q08",
  "fg09.isaacs.ch10.q09"
] });
