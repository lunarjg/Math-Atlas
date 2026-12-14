// Original bilingual chapter battles for roman-ft.
'use strict';
MA.challenge.registerTopic("fi04.roman.ch11",[
  {
    "id": "fi04.roman.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소수체에서 원시 15차 단위근의 개수는?",
    "why": "\\(\\varphi(15)=2\\cdot4=8\\)이다.",
    "choices": [
      "4",
      "6",
      "8",
      "14"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi04.roman.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표수 0인 체에서 \\(\\zeta\\)가 원시 18차 단위근일 때 \\(\\zeta^{12}\\)의 위수는?",
    "why": "위수는 \\(18/\\gcd(18,12)=3\\)이다.",
    "choices": [
      "3",
      "6",
      "9",
      "18"
    ],
    "answerIndex": 0
  },
  {
    "id": "fi04.roman.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_{13}\\)에서 단위근이 가질 수 있는 가장 큰 위수는?",
    "why": "곱셈군은 위수 12인 순환군이다.",
    "choices": [
      "6",
      "11",
      "13",
      "12"
    ],
    "answerIndex": 3
  },
  {
    "id": "fi04.roman.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\zeta\\)가 복소수체에서 원시 20제곱근일 때 \\([\\mathbb Q(\\zeta+\\zeta^{-1}):\\mathbb Q]\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(\\mathbb Q(\\zeta)\\)의 차수는 \\(\\varphi(20)=8\\)이다. \\(\\zeta\\)는 실수체 \\(\\mathbb Q(\\zeta+\\zeta^{-1})\\)에 속하지 않지만 그 위에서 이차방정식 \\(X^2-(\\zeta+\\zeta^{-1})X+1=0\\)을 만족한다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "fi04.roman.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표수 3인 체의 대수적 폐포에는 원시 9차 단위근이 존재한다.",
    "why": "\\(X^9-1=(X-1)^9\\)이므로 유일한 근은 1이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi04.roman.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb F_2\\) 위에서 21차 원분다항식의 모든 기약인수의 차수는?",
    "why": "원시근의 Frobenius 궤도 길이는 21을 법으로 하는 2의 위수이다. \\(2^6\\equiv1\\pmod{21}\\)이고 6의 진약수 1,2,3은 조건을 만족하지 않는다.",
    "choices": [
      "3",
      "6",
      "7",
      "12"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi04.roman.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Q(\\zeta_{16})/\\mathbb Q\\)의 Galois 군과 동형인 군은? 여기서 \\(\\zeta_{16}\\)은 원시 16차 단위근이고 \\(C_n\\)은 위수 n인 순환군이다.",
    "why": "단위군에서 3은 위수 4이고 -1은 그 생성 부분군 밖에 있는 위수 2의 원소이다. 두 원소가 위수 8인 단위군을 생성한다.",
    "choices": [
      "\\(C_8\\)",
      "\\(C_2^3\\)",
      "\\(C_4\\times C_2\\)",
      "\\(C_4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi04.roman.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소수체에서 원시 12차 및 35차 단위근을 각각 \\(\\alpha,\\beta\\)라 하자. \\([\\mathbb Q(\\alpha,\\beta):\\mathbb Q]\\)를 구하라. 답은 정수로 입력하라.",
    "why": "서로소인 위수 때문에 곱은 원시 420차 단위근이고 두 근은 그 거듭제곱으로 복원된다. 따라서 차수는 \\(\\varphi(420)=4\\cdot24=96\\)이다.",
    "written": {
      "type": "integer",
      "expected": "96"
    }
  },
  {
    "id": "fi04.roman.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb F_5\\) 위에서 \\(X^{180}-1\\)의 분해체 차수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(X^{180}-1=(X^{36}-1)^5\\)이므로 분해체는 같다. \\(5^2,5^3,5^6\\)은 36을 법으로 각각 25, 17, 1이고 \\(5\\not\\equiv1\\pmod{36}\\)이다. 따라서 36을 법으로 한 5의 위수가 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("roman-ft",11,["fi04.roman.ch11"]);
MA.challenge.registerTopic("fi04.roman.ch12",[
  {
    "id": "fi04.roman.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표수 7인 체에서 Artin–Schreier 다항식의 표준 형태는?",
    "why": "표수 p에서는 \\(X^p-X-a\\)를 사용한다.",
    "choices": [
      "\\(X^7-a\\)",
      "\\(X^7-X-a\\)",
      "\\(X^6-X-a\\)",
      "\\(X^7+X-a\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi04.roman.ch12.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표수 0이고 원시 5차 단위근을 포함하는 체 F에서 \\(X^5-a\\)가 기약이라고 하자. 한 근을 첨가한 확대의 Galois 군은? \\(C_n\\)은 위수 n인 순환군이다.",
    "why": "모든 근이 한 근과 단위근의 곱으로 주어져 분해체이며, 차수 5의 Galois 군은 순환군이다.",
    "choices": [
      "\\(C_4\\)",
      "\\(C_{10}\\)",
      "\\(C_5\\)",
      "\\(S_5\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi04.roman.ch12.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q(\\sqrt[3]{2})/\\mathbb Q\\)가 순환 확대가 아닌 이유는?",
    "why": "실수체 안의 확대이므로 두 비실수 켤레근을 포함하지 않아 정규가 아니다.",
    "choices": [
      "정규가 아니다",
      "분리적이지 않다",
      "차수가 2이다",
      "초월 확대이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "fi04.roman.ch12.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_{2^{12}}/\\mathbb F_2\\)의 중간체 중 양 끝 체를 제외한 중간체의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "차수는 12의 진약수 중 1을 제외한 2,3,4,6이다. 각각 하나씩 존재한다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "fi04.roman.ch12.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표수 5인 임의의 체 \\(F\\)에서 \\(X^5-X-a\\)와 \\(X^5-X-(a+1)\\)는 같은 분해체를 갖는다.",
    "why": "\\(F=\\mathbb F_5\\), \\(a=0\\)이면 첫 다항식은 이미 분해되지만 두 번째 다항식은 \\(b^5-b=0\\)인 \\(\\mathbb F_5\\)에서 근을 갖지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi04.roman.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F=\\mathbb C(t)\\)에서 \\(u^6=t^4\\)인 근 u를 첨가한다. 확대의 차수는?",
    "why": "\\(u^3=\\pm t^2\\)이고 두 부호 모두 t에서의 값매김이 2이므로 세제곱이 아니다. 해당 삼차식은 기약이다.",
    "choices": [
      "2",
      "3",
      "4",
      "6"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi04.roman.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F=\\mathbb F_3(t)\\)에서 \\(X^3-X-t^{-2}\\)의 분해체의 Galois 군은? \\(C_n\\)은 위수 n인 순환군이다.",
    "why": "유리함수 b가 t=0에서 극을 가지면 \\(b^3-b\\)의 극 차수는 3의 배수이다. 극이 없으면 우변의 극을 만들 수 없다. 따라서 근이 없고 삼차식은 기약이며 Artin–Schreier 확대이다.",
    "choices": [
      "\\(C_1\\)",
      "\\(C_2\\)",
      "\\(S_3\\)",
      "\\(C_3\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fi04.roman.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F=\\mathbb C(t)\\)이고 \\(u^{12}=t\\)라 하자. \\(F(u^2)\\cap F(u^3+u^9)\\)의 \\(F\\) 위 차수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(X^{12}-t\\)는 Eisenstein 기약이고 \\(u\\mapsto\\zeta_{12}^j u\\)가 모든 자동사상을 준다. \\(u^2\\)의 안정자는 \\(6\\mid j\\)인 원소들이다. \\(u^3,u^9\\)가 \\(F\\) 위 선형 독립이므로 합의 안정자는 \\(4\\mid j\\)인 원소들이다. 두 안정자가 생성하는 군은 짝수 \\(j\\) 전체에 대응하므로 지수가 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "fi04.roman.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F=\\mathbb F_2(t)\\)에서 \\(a^2-a=t\\), \\(b^2-b=t^{-1}\\)인 근을 택한다. \\([F(a,b):F]\\)를 구하라. 답은 정수로 입력하라.",
    "why": "t, 역수, 두 원소의 합은 각각 홀수 차수의 극을 가지므로 Artin–Schreier 상에 속하지 않는다. 두 이차 확대는 비자명하고 서로 다르므로 합성체 차수는 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("roman-ft",12,["fi04.roman.ch12"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fi04.roman.ch11.q01",
  "fi04.roman.ch11.q02",
  "fi04.roman.ch11.q03",
  "fi04.roman.ch11.q04",
  "fi04.roman.ch11.q05",
  "fi04.roman.ch11.q06",
  "fi04.roman.ch11.q07",
  "fi04.roman.ch11.q08",
  "fi04.roman.ch11.q09",
  "fi04.roman.ch12.q01",
  "fi04.roman.ch12.q02",
  "fi04.roman.ch12.q03",
  "fi04.roman.ch12.q04",
  "fi04.roman.ch12.q05",
  "fi04.roman.ch12.q06",
  "fi04.roman.ch12.q07",
  "fi04.roman.ch12.q08",
  "fi04.roman.ch12.q09"
] });
