// Original bilingual chapter battles for isaacs-fgt.
'use strict';
MA.challenge.registerTopic("fg01.isaacs.ch02",[
  {
    "id": "fg01.isaacs.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한군 \\(G\\)의 부분군 \\(H\\)가 준정규일 필요충분조건은?",
    "why": "\\(H\\)에서 시작해 \\(G\\)에서 끝나고 각 항이 바로 다음 항에 정규인 사슬이 있어야 한다.",
    "choices": [
      "각 항이 바로 다음 항에 정규인 사슬이 H에서 G까지 존재한다.",
      "임의의 포함 사슬이 H에서 G까지 존재한다.",
      "H의 지수가 홀수이다.",
      "H가 가환군이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "fg01.isaacs.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한군 \\(G\\)의 Sylow 부분군 \\(P\\)가 준정규이면?",
    "why": "정규 사슬을 따라 Sylow 부분군의 유일성을 귀납적으로 적용한다.",
    "choices": [
      "반드시 중심에 속한다",
      "정규이다",
      "반드시 순환군이다",
      "반드시 자명하다"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg01.isaacs.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(D_8\\)을 위수 8인 이면군이라 하자. 반사로 생성된 부분군의 최소 준정규 사슬 길이는? 답은 정수로 입력하라.",
    "why": "반사 부분군은 정규가 아니지만 중심의 위수 2인 부분군과 생성하는 위수 4인 부분군에 정규이다. 길이는 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "fg01.isaacs.ch02.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(F(S_3\\times C_5)\\)의 위수는? 여기서 \\(F\\)는 Fitting 부분군이다. 답은 정수로 입력하라.",
    "why": "직접곱의 Fitting 부분군은 각 인자의 Fitting 부분군의 곱이며 \\(F(S_3)=C_3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  },
  {
    "id": "fg01.isaacs.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한군 \\(G\\)에서 \\(K\\)가 \\(H\\)의 특성 부분군이고 \\(H\\)가 \\(G\\)의 정규 부분군이면 \\(K\\)도 \\(G\\)에 정규이다.",
    "why": "\\(G\\)의 원소에 의한 켤레 작용은 \\(H\\)의 자기동형을 유도하므로 특성 부분군 \\(K\\)를 보존한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg01.isaacs.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군 \\(G\\)에서 준정규인 멱영 부분군 \\(H\\)에 대해 반드시 성립하는 것은?",
    "why": "준정규인 p-부분군은 \\(O_p(G)\\)에 포함된다. H의 Sylow 부분군은 특성 부분군이므로 각각 이 결과를 적용한다.",
    "choices": [
      "\\(H=F(G)\\)",
      "\\(H\\le Z(G)\\)",
      "\\(H\\le F(G)\\)",
      "\\(H\\trianglelefteq G\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg01.isaacs.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=S_4\\)라 하고 \\(P=\\langle(123)\\rangle\\)라 하자. \\(P\\)가 준정규인 \\(G\\)의 부분군 가운데 위수가 가장 큰 것은 얼마인가?",
    "why": "그런 부분군 \\(U\\)에서 \\(P\\)는 Sylow 3-부분군이므로 정규이다. 따라서 \\(U\\le N_G(P)\\)이다. 정규화 부분군은 집합 \\(\\{1,2,3\\}\\)의 모든 순열로 이루어진 위수 6의 군이고 실제로 \\(P\\)가 그 안에 정규이다.",
    "choices": [
      "3",
      "4",
      "12",
      "6"
    ],
    "answerIndex": 3
  },
  {
    "id": "fg01.isaacs.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군 \\(G\\)의 부분군 \\(H\\)에 대해 정규 폐포 \\(\\langle H^G\\rangle\\)가 멱영이라고 하자. \\(H\\)에 대해 반드시 성립하는 것은?",
    "why": "유한 멱영군의 모든 부분군은 준정규이다. 따라서 \\(H\\)에서 정규 폐포까지의 준정규 사슬 끝에 \\(G\\)를 붙이면 된다.",
    "choices": [
      "\\(H\\)는 준정규이다.",
      "\\(H\\)는 정규이다.",
      "\\(H\\)는 중심에 놓인다.",
      "\\(H\\)는 반드시 Sylow 부분군이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "fg01.isaacs.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=(\\mathbb F_3)^2\\rtimes C_4\\)에서 생성원 \\(t\\)가 벡터공간에 \\(\\operatorname{diag}(-1,1)\\)로 작용한다. \\(F(G)\\)의 위수는? 답은 정수로 입력하라.",
    "why": "정규 3-부분군 \\((\\mathbb F_3)^2\\)은 \\(F(G)\\)에 들어간다. \\(F(G)\\)의 Sylow 2-부분군은 이 3-부분군과 교환하므로 \\(C_4\\)로 사영하면 작용의 핵 \\(\\langle t^2\\rangle\\)에 들어간다. \\(t^2\\) 자체가 중심 원소이므로 위수는 \\(9\\cdot2=18\\)이다.",
    "written": {
      "type": "integer",
      "expected": "18"
    }
  }
]);
MA.challenge.assignTopics("isaacs-fgt",2,["fg01.isaacs.ch02"]);
MA.challenge.registerTopic("fg01.isaacs.ch03",[
  {
    "id": "fg01.isaacs.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정규 부분군 \\(N\\trianglelefteq G\\)의 보수 부분군 \\(H\\)의 조건은?",
    "why": "곱이 전체 군이고 교집합이 자명해야 한다.",
    "choices": [
      "\\(NH=N\\)",
      "\\(NH=G,\\ N\\cap H=1\\)",
      "\\(N\\cap H=N\\)",
      "\\(H\\le N\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg01.isaacs.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_7\\rtimes C_3\\)에서 생성원의 작용이 \\(x\\mapsto x^2\\)이다. 군의 구조는?",
    "why": "2는 7을 법으로 위수 3이며 작용이 비자명하므로 비가환이다.",
    "choices": [
      "순환군",
      "가환 비순환군",
      "비가환군",
      "존재하지 않는 군"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg01.isaacs.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=C_{11}\\rtimes C_2\\)에서 \\(C_2\\)가 역원을 취하는 작용을 한다. 교환자 부분군 \\([G,G]\\)의 위수는? 답은 정수로 입력하라.",
    "why": "몫 \\(G/C_{11}\\)이 가환이므로 교환자는 \\(C_{11}\\)에 들어간다. 반사 생성원 \\(t\\)와 회전 생성원 \\(x\\)에 대해 \\(txt^{-1}x^{-1}=x^{-2}\\)이며 이는 \\(C_{11}\\)을 생성한다.",
    "written": {
      "type": "integer",
      "expected": "11"
    }
  },
  {
    "id": "fg01.isaacs.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_4\\times C_2\\)에서 첫 번째 인자의 보수 부분군은 몇 개인가? 답은 정수로 입력하라.",
    "why": "보수는 \\(C_2\\to C_4\\)인 준동형의 그래프이며 생성원의 상은 두 가지이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "fg01.isaacs.ch03.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한군의 정규 Hall 부분군은 항상 보수 부분군을 갖는다.",
    "why": "Schur–Zassenhaus 정리의 존재 부분이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg01.isaacs.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G\\)가 위수 420인 군이고 \\(N\\trianglelefteq G\\)의 위수가 35라고 하자. \\(N\\)의 보수 부분군에 관해 무엇이 반드시 성립하는가?",
    "why": "\\(35\\)와 지수 \\(12\\)는 서로소이므로 Schur–Zassenhaus로 보수가 존재한다. \\(N\\)은 Sylow 5, 7-부분군이 각각 유일하므로 순환군이며 가해이다. 따라서 모든 보수는 공액이고 \\(G=NH\\)이므로 고정한 보수 \\(H\\)를 다른 보수로 켤레 보내는 원소를 \\(N\\) 안에서 고를 수 있다.",
    "choices": [
      "보수는 존재하지 않는다.",
      "모든 보수의 위수는 35이다.",
      "모든 보수가 정규이다.",
      "보수가 존재하고 모두 N의 원소에 의해 서로 켤레이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "fg01.isaacs.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "사원수군 \\(Q_8=\\{\\pm1,\\pm i,\\pm j,\\pm k\\}\\)에 대해 \\(G=Q_8\\times C_2\\), \\(N=\\langle i\\rangle\\times\\{1\\}\\)이라 하자. \\(N\\)의 보수는 몇 개인가?",
    "why": "보수는 \\(G/N\\cong C_2^2\\)와 동형이어야 한다. 그러나 위수가 2 이하인 원소들은 \\(\\{\\pm1\\}\\times C_2\\)에 모두 속하며, 위수 4인 그런 부분군은 이것뿐이다. 이 부분군은 \\(N\\)과 비자명하게 교차한다.",
    "choices": [
      "0",
      "1",
      "2",
      "4"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg01.isaacs.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(V=C_5^2\\)에 \\(C_4\\)의 생성원이 대각행렬 \\(\\operatorname{diag}(2,1)\\)로 작용한다. 반직접곱에서 중심은?",
    "why": "작용이 충실하므로 중심 원소의 보수 성분은 자명하다. 고정공간은 두 번째 좌표축이다.",
    "choices": [
      "\\(V\\)",
      "\\(\\{0\\}\\times C_5\\)",
      "\\(C_4\\)",
      "자명군"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg01.isaacs.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_7^2\\rtimes C_3\\)에서 생성원이 \\(\\operatorname{diag}(2,4)\\)로 작용한다. 정규 Hall 7-부분군의 보수는 몇 개인가? 답은 정수로 입력하라.",
    "why": "모든 보수는 Schur–Zassenhaus로 공액이다. 고정공간이 0이므로 7-부분군에 의한 공액 궤도 크기는 49이다.",
    "written": {
      "type": "integer",
      "expected": "49"
    }
  }
]);
MA.challenge.assignTopics("isaacs-fgt",3,["fg01.isaacs.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fg01.isaacs.ch02.q01",
  "fg01.isaacs.ch02.q02",
  "fg01.isaacs.ch02.q03",
  "fg01.isaacs.ch02.q04",
  "fg01.isaacs.ch02.q05",
  "fg01.isaacs.ch02.q06",
  "fg01.isaacs.ch02.q07",
  "fg01.isaacs.ch02.q08",
  "fg01.isaacs.ch02.q09",
  "fg01.isaacs.ch03.q01",
  "fg01.isaacs.ch03.q02",
  "fg01.isaacs.ch03.q03",
  "fg01.isaacs.ch03.q04",
  "fg01.isaacs.ch03.q05",
  "fg01.isaacs.ch03.q06",
  "fg01.isaacs.ch03.q07",
  "fg01.isaacs.ch03.q08",
  "fg01.isaacs.ch03.q09"
] });
