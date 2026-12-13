// Original bilingual chapter battles for switzer.
'use strict';
MA.challenge.registerTopic("at17.switzer.ch07",[
  {
    "id": "at17.switzer.ch07.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "축소 정수 호몰로지에서 \\(X=S^2\\vee S^4\\)일 때 \\(\\widetilde H_4(X)\\)는?",
    "why": "쐐기합 공리에 의해 4차 구면만 기여한다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at17.switzer.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "축소 코호몰로지 이론 \\(E\\)에서 \\(E^1(X)\\)와 자연스럽게 동형인 군은?",
    "why": "현수 동형은 코호몰로지 차수를 1만큼 올린다.",
    "choices": [
      "\\(E^0(\\Sigma X)\\)",
      "\\(E^1(\\Sigma X)\\)",
      "\\(E^2(\\Sigma X)\\)",
      "\\(E^3(\\Sigma X)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at17.switzer.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "세 점으로 이루어진 이산 공간의 축소 유리수 0차 호몰로지 차원은? 답을 정수로 입력하라.",
    "why": "증대 사상의 핵은 차원 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at17.switzer.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "축소 호몰로지 이론 \\(E\\)에서 정수 \\(n\\)이 짝수이면 \\(E_n(S^0)\\cong\\mathbb Q\\)이고 홀수이면 0이다. \\(E_5(S^1\\vee S^3\\vee S^6)\\)의 유리 벡터 공간 차원을 구하라. 답을 정수로 입력하라.",
    "why": "현수 동형과 유한 쐐기합 공리에 따라 \\(E_4(S^0)\\), \\(E_2(S^0)\\), \\(E_{-1}(S^0)\\)을 더한다. 처음 두 항만 살아남는다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at17.switzer.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기점이 0차 셀인 수축 가능한 CW 복합체 \\(X\\)와 \\(Y\\)에 대해 모든 축소 호몰로지 이론 \\(E\\)는 모든 기점 보존 사상 \\(X\\to Y\\)를 각 차수에서 동형으로 보낸다.",
    "why": "두 공간 모두 기점을 0차 셀로 택하면 점과 기점을 보존하는 호모토피 동치이다. 양쪽의 축소 호몰로지는 모두 0이므로 유도 준동형은 동형이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at17.switzer.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)는 차수 6인 사상 \\(S^2\\to S^2\\)의 사상 원뿔이다. 축소 정수 코호몰로지에서 3차 군은?",
    "why": "코호몰로지 완전열에서 6배 사상의 여핵이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/3\\)",
      "\\(\\mathbb Z/6\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at17.switzer.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=S^2\\times S^4\\)이고 \\(A=(S^2\\times\\{*\\})\\cup(\\{*\\}\\times S^4)\\)이다. 쌍 \\((X,A)\\)의 완전열에서 \\(H_6(X;\\mathbb Z)\\to H_6(X,A;\\mathbb Z)\\)는 어떤 사상인가?",
    "why": "\\(A\\simeq S^2\\vee S^4\\)이므로 \\(H_6(A)=H_5(A)=0\\)이고 주어진 사상은 동형이다. \\(X/A\\cong S^2\\wedge S^4\\cong S^6\\)이므로 두 군은 \\(\\mathbb Z\\)이다.",
    "choices": [
      "\\(\\mathbb Z\\to\\mathbb Z\\)인 동형",
      "\\(\\mathbb Z\\to\\mathbb Z\\)인 영사상",
      "\\(\\mathbb Z\\to\\mathbb Z/2\\)인 전사",
      "\\(\\mathbb Z\\to\\mathbb Z\\)인 지수 2의 단사"
    ],
    "answerIndex": 0
  },
  {
    "id": "at17.switzer.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "보통 정수 코호몰로지에서 무한 쐐기합 \\(X=\\bigvee_{j\\ge1}S^2\\)의 축소 2차 군은?",
    "why": "코호몰로지 쐐기합 공리는 직합이 아니라 직곱을 준다.",
    "choices": [
      "\\(\\bigoplus_{j\\ge1}\\mathbb Z\\)",
      "\\(\\prod_{j\\ge1}\\mathbb Z\\)",
      "\\(\\mathbb Q\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at17.switzer.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)는 \\(S^2\\vee S^2\\)에 두 3차 셀을 붙인 CW 복합체이다. 정수 셀 경계 행렬이 \\(\\begin{pmatrix}2&4\\\\0&6\\end{pmatrix}\\)이다. \\(H^3(X;\\mathbb Z)\\)의 원소 수는? 답을 정수로 입력하라.",
    "why": "코경계는 전치 행렬이며 여핵의 크기는 행렬식 절댓값 12이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  }
]);
MA.challenge.assignTopics("switzer",7,["at17.switzer.ch07"]);
MA.challenge.registerTopic("at17.switzer.ch08",[
  {
    "id": "at17.switzer.ch08.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "순차 스펙트럼에서 구조 사상은 \\(\\Sigma E_j\\to E_{j+1}\\)이고 \\(\\pi_k E=\\operatorname{colim}_j\\pi_{k+j}(E_j)\\)이다. \\(E_j=K(\\mathbb Z,j)\\)인 표준 Eilenberg–Mac Lane 스펙트럼에서 \\(\\pi_0 E\\)는?",
    "why": "표준 구조 사상은 해당 정수 군 사이에 동형을 유도한다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Q\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at17.switzer.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\Omega\\)-스펙트럼 \\(E\\)의 수반 구조 사상 \\(E_j\\to\\Omega E_{j+1}\\)은 약한 호모토피 동치이다. \\(\\pi_2(E_0)\\cong\\mathbb Z/5\\)이면 \\(\\pi_3(E_1)\\)는 어떤 군과 동형인가?",
    "why": "수반 구조 사상은 \\(\\pi_2(E_0)\\cong\\pi_2(\\Omega E_1)\\)을 유도하고, 루프 공간의 차수 이동으로 우변은 \\(\\pi_3(E_1)\\)이다.",
    "choices": [
      "\\(\\mathbb Z/5\\)",
      "\\(\\mathbb Z/25\\)",
      "\\(\\mathbb Z\\)",
      "\\(0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at17.switzer.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "안정 차수 규약 \\(\\pi_k(\\Sigma^r E)=\\pi_{k-r}(E)\\)를 사용한다. \\(H\\mathbb Q\\)의 유일한 비영 호모토피 군은 0차에 있다. \\(\\Sigma^7H\\mathbb Q\\)의 비영 군 차수는? 답을 정수로 입력하라.",
    "why": "차수 이동으로 \\(k-7=0\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "at17.switzer.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "순차 스펙트럼에서 구조 사상은 \\(\\Sigma E_j\\to E_{j+1}\\)이고 \\(\\pi_k E=\\operatorname{colim}_j\\pi_{k+j}(E_j)\\)이다. \\(E_j=S^{j+4}\\)이고 구조 사상은 표준 현수 동형이다. \\(\\pi_4 E\\)의 정수 자유 계수(rank)는? 답을 정수로 입력하라.",
    "why": "구면의 차수 군은 정수이고 현수는 차수를 보존한다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "at17.switzer.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "순차 스펙트럼에서 구조 사상은 \\(\\Sigma E_j\\to E_{j+1}\\)이고 \\(\\pi_k E=\\operatorname{colim}_j\\pi_{k+j}(E_j)\\)이다. 모든 구조 사상이 상수 사상인 순차 스펙트럼은 각 층이 비수축 공간이더라도 모든 안정 호모토피 군이 0이다.",
    "why": "직접극한의 모든 전이 사상이 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at17.switzer.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "순차 스펙트럼에서 구조 사상은 \\(\\Sigma E_j\\to E_{j+1}\\)이고 \\(\\pi_k E=\\operatorname{colim}_j\\pi_{k+j}(E_j)\\)이다. \\(E_j=S^j\\)이고 각 구조 사상은 차수 2인 사상이다. \\(\\pi_0 E\\)는?",
    "why": "충분히 큰 층에서 정수 군의 전이 사상은 2배이다. 직접극한은 2를 가역화한 정수환의 덧셈군이다.",
    "choices": [
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Z[1/2]\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at17.switzer.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "안정 호모토피 범주에서 \\(H\\mathbb Z\\)의 5배 자기 사상의 여섬유를 \\(C\\)라 한다. \\(\\pi_k(\\Sigma^{-2}C)=\\pi_{k+2}(C)\\) 규약에서 \\(\\Sigma^{-2}C\\)의 비영 안정 호모토피 군은?",
    "why": "완전열에서 0차 여핵만 남고 역현수로 차수가 -2가 된다.",
    "choices": [
      "\\(\\pi_2=\\mathbb Z/5\\)",
      "\\(\\pi_{-2}=\\mathbb Z/5\\)",
      "\\(\\pi_{-1}=\\mathbb Z\\)",
      "\\(\\pi_0=\\mathbb Z/5\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at17.switzer.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "순차 스펙트럼에서 구조 사상은 \\(\\Sigma E_j\\to E_{j+1}\\)이고 \\(\\pi_k E=\\operatorname{colim}_j\\pi_{k+j}(E_j)\\)이다. \\(f:E\\to F\\)가 모든 \\(j\\ge 10\\)에서 층별 약한 호모토피 동치이다. 반드시 성립하는 것은?",
    "why": "직접극한은 공종인 꼬리 부분만으로 계산되므로 모든 안정 호모토피 군에서 동형이다. 초기 층의 동치는 필요하지 않다.",
    "choices": [
      "모든 층에서 위상동형이다.",
      "0차 안정 군만 동형이다.",
      "안정 약한 동치이다.",
      "초기 층도 반드시 약한 동치이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "at17.switzer.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "구면 스펙트럼 \\(S\\)의 안정 군은 \\(\\pi_0 S=\\mathbb Z\\), \\(\\pi_1 S=\\mathbb Z/2\\), \\(\\pi_2 S=\\mathbb Z/2\\)이다. 4배 자기 사상의 여섬유 \\(M\\)에 대해 \\(\\pi_2 M\\)의 원소 수는? 답을 정수로 입력하라.",
    "why": "완전열에서 2차의 여핵과 1차의 핵이 각각 크기 2이므로 확장군의 크기는 4이다. 분할 여부는 필요 없다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("switzer",8,["at17.switzer.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at17.switzer.ch07.q01",
  "at17.switzer.ch07.q02",
  "at17.switzer.ch07.q03",
  "at17.switzer.ch07.q04",
  "at17.switzer.ch07.q05",
  "at17.switzer.ch07.q06",
  "at17.switzer.ch07.q07",
  "at17.switzer.ch07.q08",
  "at17.switzer.ch07.q09",
  "at17.switzer.ch08.q01",
  "at17.switzer.ch08.q02",
  "at17.switzer.ch08.q03",
  "at17.switzer.ch08.q04",
  "at17.switzer.ch08.q05",
  "at17.switzer.ch08.q06",
  "at17.switzer.ch08.q07",
  "at17.switzer.ch08.q08",
  "at17.switzer.ch08.q09"
] });
