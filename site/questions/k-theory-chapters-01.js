// Original bilingual chapter battles for hatcher-vbkt.
'use strict';
MA.challenge.registerTopic("kt01.hatcher.ch02",[
  {
    "id": "kt01.hatcher.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 비축소 \\(K^0(S^2)\\)의 가법군은?",
    "why": "랭크 부분과 축소군이 각각 \\(\\mathbb Z\\)이다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt01.hatcher.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 \\(\\widetilde K^0(S^5)\\)는?",
    "why": "복소 Bott 주기성과 홀수 구면의 소멸을 적용한다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(0\\)",
      "\\(\\mathbb Z^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt01.hatcher.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 \\(\\widetilde{KO}^0(S^1)\\)는?",
    "why": "뫼비우스 선다발의 축소류가 위수 2인 생성원이다.",
    "choices": [
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)",
      "\\(0\\)",
      "\\(\\mathbb Z/4\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "kt01.hatcher.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 벡터다발 \\(E,F\\)의 랭크가 각각 7, 3이다. 가상다발 \\([E]-[F]\\)의 랭크는? 답은 정수로 입력하라.",
    "why": "랭크는 Grothendieck 군에서 가법적이므로 7에서 3을 뺀다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "kt01.hatcher.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 CW 복합체 위에서 복소 다발의 K-류가 같으면 같은 랭크의 자명다발을 양쪽에 더해 동형으로 만들 수 있다.",
    "why": "Grothendieck 군의 정의로 공통 다발을 더할 수 있고, 그 다발의 여다발을 더하면 자명다발이 된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "kt01.hatcher.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=S^2\\times S^2\\)에서 두 인자의 복소 축소 Bott 류를 당겨온 것을 \\(a,b\\)라 하자. \\(ab\\)에 대한 옳은 설명은?",
    "why": "Künneth 정리에 의해 \\(1,a,b,ab\\)는 정수 기저이고 \\(a^2=b^2=0\\)이다.",
    "choices": [
      "영이다.",
      "위수가 2이다.",
      "\\(a+b\\)와 같다.",
      "영이 아니고 제곱이 영이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "kt01.hatcher.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb{CP}^2\\)의 tautological 복소 선다발을 \\(L\\), \\(x=[L]-1\\)이라 하자. \\([L^{\\otimes 3}]-1\\)은?",
    "why": "환은 \\(\\mathbb Z[x]/(x^3)\\)이고 \\((1+x)^3-1\\)을 전개한다.",
    "choices": [
      "\\(3x\\)",
      "\\(3x+3x^2\\)",
      "\\(x^2\\)",
      "\\(3x+x^2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt01.hatcher.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)를 차수 \\(6\\)인 사상 \\(S^4\\to S^4\\)의 사상뿔이라 하자. 복소 축소 \\(\\widetilde K^1(X)\\)의 원소는 몇 개인가? 답은 정수로 입력하라.",
    "why": "여원섬유열의 K-이론 완전열에서 \\(\\widetilde K^1(X)\\)는 \\(\\widetilde K^0(S^4)\\) 사이의 유도 사상의 여핵이다. 이는 \\(\\widetilde K^1(S^4)=0\\)이기 때문이다. 차수 \\(6\\)인 사상은 Bott 생성원에 \\(6\\)을 곱하므로 여핵은 \\(\\mathbb Z/6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "kt01.hatcher.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=S^9\\vee S^9\\vee S^{10}\\)이고 \\(p:X\\to S^9\\)는 첫 두 구면에서 각각 항등사상이며 마지막 구면을 기점으로 보낸다. 실수 축소 K-이론에서 \\(\\widetilde{KO}^0(X)/\\operatorname{im}p^*\\)의 원소는 몇 개인가? 답은 정수로 입력하라.",
    "why": "여덟 겹 주기성과 쐐기합 분해로 \\(\\widetilde{KO}^0(X)=(\\mathbb Z/2)^3\\)이다. 두 항등 성분으로 인해 \\(p^*\\)는 비영 원소를 \\((1,1,0)\\)에 보내므로 상의 원소가 두 개다. 따라서 몫에는 \\(8/2=4\\)개의 원소가 있다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("hatcher-vbkt",2,["kt01.hatcher.ch02"]);
MA.challenge.registerTopic("kt01.hatcher.ch04",[
  {
    "id": "kt01.hatcher.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "안정 실수 J-준동형의 차수 \\(k\\)에서의 공역은?",
    "why": "안정화된 구면 자기 사상으로부터 \\(\\pi_k^S\\)를 얻는다.",
    "choices": [
      "\\(\\pi_k^S\\)",
      "\\(\\pi_{k+1}^S\\)",
      "\\(\\pi_k(O)\\)",
      "\\(H_k(S^0;\\mathbb Z)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "kt01.hatcher.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k=3\\)에서 안정 실수 J의 정의역은?",
    "why": "정의역은 \\(\\pi_3(O)\\cong\\mathbb Z\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z/24\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt01.hatcher.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "안정 실수 J의 차수 2에서 상은?",
    "why": "Bott 주기성으로 \\(\\pi_2(O)=0\\)이다.",
    "choices": [
      "\\(\\mathbb Z/2\\)",
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/24\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt01.hatcher.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "차수 1의 안정 실수 J의 상의 원소 수는? 답은 정수로 입력하라.",
    "why": "회전 루프의 J-상은 안정 Hopf 류 \\(\\eta\\)이며 위수 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "kt01.hatcher.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "안정 실수 J는 모든 양의 차수에서 전사이다.",
    "why": "차수 6에서 정의역은 영이지만 \\(\\pi_6^S\\cong\\mathbb Z/2\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt01.hatcher.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S^4\\) 위 안정 실수 다발 \\(E,F\\)의 클러칭 류는 각각 \\(7g,5g\\)이며 \\(g\\)는 \\(\\pi_3(O)\\)의 생성원이다. 가상 차이 \\([E]-[F]\\)의 안정 J-상은 위수가 얼마인가?",
    "why": "클러칭과 안정 J는 안정 다발의 덧셈과 호환된다. 차이에 대응하는 \\(2g\\)의 J-상은 위수 \\(24\\)인 생성원의 두 배이므로 위수는 \\(12\\)이다.",
    "choices": [
      "\\(2\\)",
      "\\(6\\)",
      "\\(12\\)",
      "\\(24\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt01.hatcher.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "차수 \\(7\\)의 안정 실수 J-준동형에서 정의역 생성원을 \\(g\\)라 하자. \\(J(8ng)=J(40g)\\)일 정수 \\(n\\)의 필요충분조건은?",
    "why": "\\(J(g)\\)의 위수는 \\(240\\)이다. 그러므로 \\(240\\mid 8(n-5)\\)와 동치이며 이는 \\(30\\mid n-5\\)라는 뜻이다.",
    "choices": [
      "\\(n\\equiv5\\pmod{8}\\)",
      "\\(n\\equiv5\\pmod{24}\\)",
      "\\(n\\equiv5\\pmod{240}\\)",
      "\\(n\\equiv5\\pmod{30}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "kt01.hatcher.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "차수 11의 안정 실수 J에서 생성원 \\(g\\)에 대해 \\(J(21g)\\)의 위수는? Adams의 J-상 위수 정리를 사용하라. 답은 정수로 입력하라.",
    "why": "\\(B_6=1/42\\)이므로 \\(B_6/12=1/504\\)의 분모가 상의 위수이다. 따라서 \\(504/\\gcd(504,21)=24\\)이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "kt01.hatcher.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "차수 15의 안정 실수 J의 정의역을 생성원으로 \\(\\mathbb Z\\)와 동일시한다. 핵과 \\(64\\mathbb Z\\)의 교집합의 최소 양의 원소는? 답은 정수로 입력하라.",
    "why": "\\(B_8=-1/30\\)이므로 상의 위수는 \\(480\\)이다. 교집합의 생성원은 \\(\\operatorname{lcm}(480,64)=960\\)이다.",
    "written": {
      "type": "integer",
      "expected": "960"
    }
  }
]);
MA.challenge.assignTopics("hatcher-vbkt",4,["kt01.hatcher.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "kt01.hatcher.ch02.q01",
  "kt01.hatcher.ch02.q02",
  "kt01.hatcher.ch02.q03",
  "kt01.hatcher.ch02.q04",
  "kt01.hatcher.ch02.q05",
  "kt01.hatcher.ch02.q06",
  "kt01.hatcher.ch02.q07",
  "kt01.hatcher.ch02.q08",
  "kt01.hatcher.ch02.q09",
  "kt01.hatcher.ch04.q01",
  "kt01.hatcher.ch04.q02",
  "kt01.hatcher.ch04.q03",
  "kt01.hatcher.ch04.q04",
  "kt01.hatcher.ch04.q05",
  "kt01.hatcher.ch04.q06",
  "kt01.hatcher.ch04.q07",
  "kt01.hatcher.ch04.q08",
  "kt01.hatcher.ch04.q09"
] });
