// Original bilingual chapter battles for kurzweil.
'use strict';
MA.challenge.registerTopic("fg06.kurzweil.ch07",[
  {
    "id": "fg06.kurzweil.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한군 \\(G\\)의 부분군 \\(H\\)에 대한 이송 \\(G\\to H/[H,H]\\)의 핵에 항상 포함되는 부분군은?",
    "why": "이송은 아벨군으로 가는 준동형이므로 \\(G\\)의 모든 교환자를 자명한 원소로 보낸다.",
    "choices": [
      "\\(Z(G)\\)",
      "\\([G,G]\\)",
      "\\(H\\)",
      "\\(G\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg06.kurzweil.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한군 \\(G\\)의 중심 부분군 \\(H\\)가 \\(C_{27}\\)과 동형이다. \\([G:H]=12\\)일 때 \\(H\\)로의 이송에 의한 \\(H\\)의 상은 어떤 군과 동형인가?",
    "why": "중심 부분군에서 이송은 \\(12\\)제곱 사상이다. 위수 \\(27\\)인 순환군의 경우 상의 위수는 \\(27/\\gcd(27,12)=9\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z/3\\mathbb Z\\)",
      "\\(\\mathbb Z/9\\mathbb Z\\)",
      "\\(\\mathbb Z/27\\mathbb Z\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg06.kurzweil.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(O^p(G)\\)를 p-군 몫을 갖는 정규부분군들의 교집합으로 정의한다. 어느 설명이 옳은가?",
    "why": "대각 사상으로 해당 몫은 유한 p-군들의 직접곱에 매장된다.",
    "choices": [
      "p-군 몫을 주는 가장 작은 정규부분군",
      "가장 큰 정규 p-부분군",
      "항상 교환자부분군",
      "항상 Sylow 부분군"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg06.kurzweil.ch07.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=S_3\\), \\(H=\\langle(12)\\rangle\\)이다. 이송의 핵은?",
    "why": "전치의 잉여류 작용은 고정점 하나와 길이 2 궤도 하나를 갖는다. 고정점 인자는 전치이고 다른 인자는 항등원이다. 따라서 이송은 부호 사상과 같다.",
    "choices": [
      "\\(1\\)",
      "\\(H\\)",
      "\\(A_3\\)",
      "\\(S_3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg06.kurzweil.ch07.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P\\in\\operatorname{Syl}_p(G)\\)이고 \\(P\\le Z(N_G(P))\\)라 하자. 어느 부분군이 \\(O^p(G)\\)와 같은가?",
    "why": "Burnside 정리에 의해 정규 \\(p\\)-보충군 \\(K\\)가 존재한다. \\(G/K\\)는 \\(p\\)-군이므로 \\(O^p(G)\\le K\\)이다. 반대로 위수가 \\(p\\)와 서로소인 \\(K\\)는 모든 \\(p\\)-군 몫에서 자명해지므로 두 부분군은 같다.",
    "choices": [
      "\\(P\\)",
      "\\(Z(G)\\)",
      "\\(N_G(P)\\)",
      "정규 \\(p\\)-보충군"
    ],
    "answerIndex": 3
  },
  {
    "id": "fg06.kurzweil.ch07.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(G=C_{30}\\)에서 \\(|G/O^2(G)|\\)는? 답은 정수로 입력하라.",
    "why": "홀수 차수 부분군의 차수는 15이고 최대 2-군 몫의 차수는 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "fg06.kurzweil.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=A_4\\times C_9\\)에서 \\(|G/O^3(G)|\\)는? 답은 정수로 입력하라.",
    "why": "Klein 4군의 모든 원소는 3-군 몫에서 소멸한다. 이를 죽이면 C3과 C9의 직접곱이 남으므로 차수는 27이다.",
    "written": {
      "type": "integer",
      "expected": "27"
    }
  },
  {
    "id": "fg06.kurzweil.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=S_4\\)이고 \\(H\\)는 정규 Klein 사원군이라 하자. 이송 \\(V:G\\to H\\)의 핵의 위수는? 답은 정수로 입력하라.",
    "why": "\\(H\\)가 정규이므로 잉여류 대표를 \\(G\\)의 원소로 켤레시키면 이송 공식의 각 인자도 켤레로 옮겨간다. 한편 이송의 공역은 아벨군이므로 \\(V(gxg^{-1})=V(x)\\)이다. 따라서 이송의 값은 모두 \\(G\\)의 켤레 작용에 고정된다. \\(H\\)의 세 비항등원은 서로 켤레이므로 가능한 값은 항등원뿐이며 핵의 위수는 \\(24\\)이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "fg06.kurzweil.ch07.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한군에서 p-군 몫으로 가는 모든 준동형은 p와 서로소인 차수의 원소를 항등원으로 보낸다.",
    "why": "상의 차수는 원래 차수와 p의 거듭제곱을 모두 나눈다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("kurzweil",7,["fg06.kurzweil.ch07"]);
MA.challenge.registerTopic("fg06.kurzweil.ch08",[
  {
    "id": "fg06.kurzweil.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "군 A가 군 G에 자기동형으로 작용한다. 고정점 집합은 무엇인가?",
    "why": "고정된 원소의 곱과 역원도 고정된다.",
    "choices": [
      "항상 공집합",
      "G의 부분군",
      "항상 G의 중심",
      "항상 G의 정규부분군"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg06.kurzweil.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_2\\)가 \\(C_7\\)에 역원으로 작용한다. 고정점 부분군은?",
    "why": "고정 원소의 제곱은 항등원이며 홀수 차수 군에는 비자명한 그런 원소가 없다.",
    "choices": [
      "\\(1\\)",
      "\\(C_7\\)",
      "\\(C_2\\)",
      "\\(C_3\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg06.kurzweil.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "A가 G에 자기동형으로 작용할 때 \\(\\ker(A\\to\\operatorname{Aut}(G))\\)는?",
    "why": "작용의 핵은 모든 원소를 고정하는 작용자들의 집합이다.",
    "choices": [
      "G의 고정점 부분군",
      "A의 중심",
      "모든 G 원소를 고정하는 A의 원소들",
      "G의 교환자부분군"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg06.kurzweil.ch08.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=C_2\\)가 \\(G=C_4\\)에 역원으로 작용하고 \\(N=2G\\)이다(덧셈 표기). 고정점 사상 \\(C_G(A)\\to C_{G/N}(A)\\)의 상은?",
    "why": "고정점은 0과 2이고 둘 다 N에 속한다. 몫 전체가 고정되지만 상은 자명하다.",
    "choices": [
      "\\(0\\)",
      "\\(G/N\\)",
      "\\(G\\)",
      "\\(A\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg06.kurzweil.ch08.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=C_3\\)가 \\(V=\\mathbb F_2^3\\)의 좌표를 순환시킨다. \\([V,A]\\)는 어떤 부분공간인가?",
    "why": "차이 사상의 핵은 대각선으로 차원 1이다. 상은 좌표합 0인 차원 2 공간에 포함되므로 일치한다.",
    "choices": [
      "대각선",
      "영공간",
      "전체 V",
      "좌표합이 0인 공간"
    ],
    "answerIndex": 3
  },
  {
    "id": "fg06.kurzweil.ch08.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_3\\)가 \\(C_5^6\\)의 좌표를 두 개의 서로소 3-순환으로 순열시킨다. 고정점 부분군의 차수는? 답은 정수로 입력하라.",
    "why": "각 순환에서 하나의 좌표값을 자유롭게 고르므로 5의 제곱이다.",
    "written": {
      "type": "integer",
      "expected": "25"
    }
  },
  {
    "id": "fg06.kurzweil.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=C_2\\)가 \\(V=\\mathbb F_3^4\\)에서 첫 두 좌표를 교환하고 셋째 좌표의 부호를 바꾸며 넷째를 고정한다. \\(V\\rtimes A\\)의 중심 차수는? 답은 정수로 입력하라.",
    "why": "작용은 충실하므로 중심 원소의 A 성분은 항등원이다. V 성분은 고정되어야 하며 첫 두 좌표가 같고 셋째가 0이므로 차원 2이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "fg06.kurzweil.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_2\\)가 \\(V=\\mathbb F_5^3\\)에 \\(\\operatorname{diag}(-1,-1,1)\\)로 작용한다. 반직접곱에서 V 밖에 있는 차수 2 원소의 개수는? 답은 정수로 입력하라.",
    "why": "비자명한 작용자를 a라 하면 (v,a)의 제곱은 (v+av,1)이다. 셋째 좌표만 0이어야 하므로 25개이다.",
    "written": {
      "type": "integer",
      "expected": "25"
    }
  },
  {
    "id": "fg06.kurzweil.ch08.q09",
    "language": "ko",
    "difficulty": 1,
    "prompt": "자기동형 작용은 원소의 차수를 보존한다.",
    "why": "자기동형과 그 역함수가 모두 준동형이므로 차수가 같다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("kurzweil",8,["fg06.kurzweil.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fg06.kurzweil.ch07.q01",
  "fg06.kurzweil.ch07.q02",
  "fg06.kurzweil.ch07.q03",
  "fg06.kurzweil.ch07.q04",
  "fg06.kurzweil.ch07.q05",
  "fg06.kurzweil.ch07.q06",
  "fg06.kurzweil.ch07.q07",
  "fg06.kurzweil.ch07.q08",
  "fg06.kurzweil.ch07.q09",
  "fg06.kurzweil.ch08.q01",
  "fg06.kurzweil.ch08.q02",
  "fg06.kurzweil.ch08.q03",
  "fg06.kurzweil.ch08.q04",
  "fg06.kurzweil.ch08.q05",
  "fg06.kurzweil.ch08.q06",
  "fg06.kurzweil.ch08.q07",
  "fg06.kurzweil.ch08.q08",
  "fg06.kurzweil.ch08.q09"
] });
