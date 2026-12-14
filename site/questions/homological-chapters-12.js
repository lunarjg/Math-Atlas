// Original bilingual chapter battles for brown-coh.
'use strict';
MA.challenge.registerTopic("ha12.brown.ch05",[
  {
    "id": "ha12.brown.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "자명한 정수 계수에서 차수 2와 3인 클래스의 cup product 차수는?",
    "why": "차수는 합인 \\(2+3=5\\)이다.",
    "choices": [
      "2",
      "3",
      "5",
      "6"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha12.brown.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자명한 유리수 계수의 군 코호몰로지에서 \\(a,b,c\\)의 차수가 모두 홀수라 하자. \\(abc\\)와 항상 같은 표현은?",
    "why": "\\(a\\)를 끝으로 옮기면 홀수 차수인 두 인자를 지나며 부호가 두 번 바뀐다.",
    "choices": [
      "\\(bca\\)",
      "\\(-bca\\)",
      "\\(bac\\)",
      "\\(acb\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha12.brown.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자명한 계수 \\(\\mathbb F_2\\)에서 \\(H^*(C_2;\\mathbb F_2)\\)의 환 구조는?",
    "why": "표준 주기적 해소에서 차수 1 생성원의 모든 거듭제곱이 영이 아니다.",
    "choices": [
      "\\(\\mathbb F_2[t], |t|=1\\)",
      "\\(\\mathbb F_2[t]/(t^2), |t|=1\\)",
      "\\(\\mathbb F_2\\)",
      "\\(\\mathbb F_2[t], |t|=2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha12.brown.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(H^*(\\mathbb Z^3;\\mathbb Q)=\\Lambda(a,b,c)\\)에서 \\((a+2b)(2a+b+c)\\)의 \\(ab\\) 계수는? 답은 정수로 입력하라.",
    "why": "\\(ab\\)를 만드는 항은 \\(ab+4ba\\)이고 \\(ba=-ab\\)이므로 계수는 \\(-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "ha12.brown.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H^*(\\mathbb Z^4;\\mathbb Q)\\)에서 차수 2 부분의 차원은? 답은 정수로 입력하라.",
    "why": "외대수의 기저는 두 생성원의 쌍으로 주어져 \\(\\binom42=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ha12.brown.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H^*(\\mathbb Z^3;\\mathbb Q)=\\Lambda(a,b,c)\\)에서 \\(u=a+b\\), \\(v=b+c\\)이다. \\(uv(a-c)\\)는?",
    "why": "\\(uv=ab+ac+bc\\)이고 곱하면 \\(-abc+ bca=0\\)이다.",
    "choices": [
      "\\(abc\\)",
      "\\(-abc\\)",
      "\\(2abc\\)",
      "\\(0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha12.brown.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=H^*(C_5\\times\\mathbb Z;\\mathbb F_5)=\\Lambda(a,b)\\otimes\\mathbb F_5[t]\\), \\(|a|=|b|=1, |t|=2\\)이다. \\(x=t+ab\\)의 제곱은?",
    "why": "짝수 차수이므로 교차항은 더해지고 \\((ab)^2=0\\)이다.",
    "choices": [
      "\\(t^2\\)",
      "\\(t^2+abt\\)",
      "\\(t^2+2abt\\)",
      "\\(t^2-abt\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha12.brown.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H^*(\\mathbb Z^4;\\mathbb Q)=\\Lambda(a,b,c,d)\\)에서 \\(x=2ab-3cd+ac\\)이다. \\(x^2=k abcd\\)일 때 \\(k\\)는? 답은 정수로 입력하라.",
    "why": "반복 생성원이 있는 항은 모두 사라지고 \\(2(2)(-3)=-12\\)만 남는다.",
    "written": {
      "type": "integer",
      "expected": "-12"
    }
  },
  {
    "id": "ha12.brown.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 군의 자명한 정수 계수 코호몰로지에서 홀수 차수 클래스의 제곱은 항상 영이다.",
    "why": "등급 가환성은 \\(2x^2=0\\)만 보장한다. \\(C_2\\times C_2\\)에서 mod 2 Bockstein의 정수 차수 3 클래스 \\(x=\\beta(ab)\\)는 환원 \\(a^2b+ab^2\\)를 가지며 그 제곱은 다항식 환에서 영이 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("brown-coh",5,["ha12.brown.ch05"]);
MA.challenge.registerTopic("ha12.brown.ch06",[
  {
    "id": "ha12.brown.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한군 \\(G\\)와 자명한 유리수 계수에 대해 \\(H^n(G;\\mathbb Q)\\), \\(n>0\\)은?",
    "why": "군의 위수가 가역이므로 평균화로 고차 코호몰로지가 소멸한다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Z/|G|\\)",
      "항상 무한 차원"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha12.brown.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "부분군 \\(H\\le G\\)의 지수가 7이다. 자명한 정수 계수에서 \\(\\operatorname{cor}_H^G\\operatorname{res}_H^G\\)는?",
    "why": "제한 후 이송은 지수배이다.",
    "choices": [
      "항등",
      "영 사상",
      "7배",
      "49배"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha12.brown.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(P\\)가 유한군 \\(G\\)의 Sylow 3-부분군일 때 자명한 \\(\\mathbb F_3\\) 계수 제한 사상은?",
    "why": "지수가 3과 서로소이므로 이송과의 합성이 가역 스칼라배이다.",
    "choices": [
      "항상 영",
      "항상 단사",
      "항상 전사",
      "항상 동형"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha12.brown.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "자명한 정수 계수에서 \\(H^2(C_{18};\\mathbb Z)\\)의 원소 수는?",
    "why": "주기적 해소에서 \\(H^2(C_{18};\\mathbb Z)=\\mathbb Z/18\\)이다.",
    "written": {
      "type": "integer",
      "expected": "18"
    }
  },
  {
    "id": "ha12.brown.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=C_2\\)가 \\(M=\\mathbb Z^2\\)의 좌표를 맞바꾼다. \\(H^0(\\{1\\};M)\\)에서 원소 \\((2,3)\\)의 이송 \\(\\operatorname{cor}_{\\{1\\}}^G\\)의 첫째 좌표는? 답은 정수로 입력하라.",
    "why": "0차 이송은 두 군 원소에 의한 상의 합이므로 \\((2,3)+(3,2)=(5,5)\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ha12.brown.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M\\)을 \\(S_3\\)의 부호로 작용하는 1차원 \\(\\mathbb F_3\\)-가군이라 하자. \\(\\dim_{\\mathbb F_3}H^2(S_3;M)\\)은?",
    "why": "정규 부분군 \\(C_3\\)에서 \\(M\\)의 작용은 자명하고 지수 2는 가역이다. 따라서 \\(C_3\\)의 2차 코호몰로지에서 몫군의 불변원을 구하면 된다. 몫군의 생성원은 Bockstein 생성원에 \\(-1\\), 계수에도 \\(-1\\)로 작용하므로 전체 작용은 항등이다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha12.brown.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=C_9\\), \\(H=C_3\\)이고 자명한 정수 계수를 사용한다. \\(H^2\\)의 생성원을 표준 생성원(부분군 생성원은 군 생성원의 세제곱)을 각각 \\(1/9\\), \\(1/3\\)으로 보내는 캐릭터로 정한다. 이송은 \\(H\\)의 생성원을 어디로 보내는가?",
    "why": "부분군 생성원은 군 생성원의 세제곱이다. 제한은 생성원을 생성원으로 보내므로 지수 공식에 의해 이송은 \\(3\\bmod9\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(1\\)",
      "\\(3\\)",
      "\\(6\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha12.brown.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=S_3\\), \\(H=C_3\\)에서 자명한 \\(\\mathbb F_3\\) 계수를 사용한다. \\(1\\le n\\le12\\) 중 제한 사상의 상이 영이 아닌 차수의 개수는? 답은 정수로 입력하라.",
    "why": "상은 역원 작용의 불변 부분이다. \\(H^*(H)=\\Lambda(a)\\otimes\\mathbb F_3[b]\\)에서 두 생성원 모두 부호가 바뀐다. 따라서 차수는 3 또는 0 mod 4이고 해당 차수는 3,4,7,8,11,12이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ha12.brown.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 유한군과 모든 진부분군에 대해 자명한 정수 계수의 제한 사상은 모든 양의 차수에서 단사가 아니다.",
    "why": "반례로 \\(C_6\\)의 \\(C_3\\) 부분군을 취하면 차수 1의 두 군이 모두 영이어서 제한은 단사이다. 더 강하게 \\(G=S_3\\), \\(H=C_2\\)의 차수 2 제한은 \\(\\mathbb Z/2\\) 사이의 동형이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("brown-coh",6,["ha12.brown.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ha12.brown.ch05.q01",
  "ha12.brown.ch05.q02",
  "ha12.brown.ch05.q03",
  "ha12.brown.ch05.q04",
  "ha12.brown.ch05.q05",
  "ha12.brown.ch05.q06",
  "ha12.brown.ch05.q07",
  "ha12.brown.ch05.q08",
  "ha12.brown.ch05.q09",
  "ha12.brown.ch06.q01",
  "ha12.brown.ch06.q02",
  "ha12.brown.ch06.q03",
  "ha12.brown.ch06.q04",
  "ha12.brown.ch06.q05",
  "ha12.brown.ch06.q06",
  "ha12.brown.ch06.q07",
  "ha12.brown.ch06.q08",
  "ha12.brown.ch06.q09"
] });
