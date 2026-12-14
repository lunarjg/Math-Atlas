// Original bilingual chapter battles for milne-ft.
'use strict';
MA.challenge.registerTopic("fi02.milne.ch05",[
  {
    "id": "fi02.milne.ch05.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원시 15차 단위근 \\(\\zeta\\)에 대해 어느 원소가 원시 15차 단위근인가?",
    "why": "지수와 15가 서로소여야 한다. 7만 해당한다.",
    "choices": [
      "\\(\\zeta^3\\)",
      "\\(\\zeta^5\\)",
      "\\(\\zeta^7\\)",
      "\\(\\zeta^{10}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi02.milne.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q(\\zeta_{21})\\)의 유리수체 위 차수를 구하라. 단, \\(\\zeta_{21}\\)은 원시 21차 단위근이다. 답은 정수로 입력하라.",
    "why": "원분다항식의 기약성에 의해 차수는 \\(\\varphi(21)=2\\cdot6=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "fi02.milne.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(L=\\mathbb Q(\\sqrt2,\\sqrt5)\\)에서 두 제곱근의 부호를 동시에 바꾸는 자기동형의 고정체는?",
    "why": "곱 \\(\\sqrt{10}\\)은 고정되며 고정체 차수는 2이다.",
    "choices": [
      "\\(\\mathbb Q(\\sqrt2)\\)",
      "\\(\\mathbb Q(\\sqrt{10})\\)",
      "\\(\\mathbb Q(\\sqrt5)\\)",
      "\\(L\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi02.milne.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유리수체 위에서 자와 컴퍼스로 작도 가능한 실수는?",
    "why": "\\(\\sqrt{2+\\sqrt3}\\)은 두 번의 이차 확대에 속한다. 나머지는 기약 삼차 또는 오차 다항식의 근이다.",
    "choices": [
      "\\(\\sqrt[3]2\\)",
      "\\(\\sqrt[5]3\\)",
      "\\(\\sqrt[3]7\\)",
      "\\(\\sqrt{2+\\sqrt3}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fi02.milne.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 Galois 확대의 Galois 군이 아벨 군이면 모든 중간체는 기저체 위 Galois 확대이다.",
    "why": "아벨 군의 모든 부분군은 정규 부분군이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fi02.milne.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(x^3-2\\)의 유리수체 위 분해체에서 정규 부분군에 대응하는 유일한 이차 중간체는?",
    "why": "Eisenstein 판정과 비실수 단위근으로 분해체 차수는 6이다. 군은 \\(S_3\\)이고 판별식은 \\(-108\\)이므로 이차체는 \\(\\mathbb Q(\\sqrt{-3})\\)이다.",
    "choices": [
      "\\(\\mathbb Q(\\sqrt{-3})\\)",
      "\\(\\mathbb Q(\\sqrt2)\\)",
      "\\(\\mathbb Q(i)\\)",
      "\\(\\mathbb Q(\\sqrt3)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fi02.milne.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원시 17차 단위근 \\(\\zeta\\)에 대해 \\(L=\\mathbb Q(\\zeta)\\)라 하자. \\(\\zeta\\mapsto\\zeta^4\\)가 생성하는 부분군의 고정체의 유리수체 위 차수는? 답은 정수로 입력하라.",
    "why": "\\(4^2\\equiv-1\\pmod{17}\\)이므로 부분군의 크기는 4이고 지수는 \\(16/4=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "fi02.milne.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 Galois 확대 \\(L/K\\)의 군이 \\(A_4\\)와 동형이다. 어느 차수의 중간체가 반드시 존재하지 않는가?",
    "why": "차수 2는 지수 2 부분군을 요구한다. 그러나 모든 3-cycle은 \\(C_2\\)로의 준동형에서 항등원으로 가고 이들이 \\(A_4\\)를 생성한다. 차수 3,4,6은 각각 크기 4,3,2 부분군으로 실현된다.",
    "choices": [
      "3",
      "2",
      "4",
      "6"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi02.milne.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 Galois 확대의 군이 \\(C_2^3\\)이다. 기저체 위 차수 4인 중간체의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "차수 4는 크기 2 부분군에 대응한다. 모든 비항등원은 서로 다른 크기 2 부분군을 생성하므로 \\(2^3-1=7\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  }
]);
MA.challenge.assignTopics("milne-ft",5,["fi02.milne.ch05"]);
MA.challenge.registerTopic("fi02.milne.ch06",[
  {
    "id": "fi02.milne.ch06.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소수체 안에서 유리수체의 대수적 폐포는 어느 집합인가?",
    "why": "유리수 위 대수적인 모든 복소수의 체는 대수적이며 대수적으로 닫혀 있다. 다항식의 근에 대수성의 추이성을 적용한다.",
    "choices": [
      "모든 실수",
      "모든 복소수",
      "모든 대수적 복소수",
      "모든 실대수적 수"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi02.milne.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_3\\)의 대수적 폐포 안에서 \\(x^9-x\\)의 서로 다른 근의 개수는? 답은 정수로 입력하라.",
    "why": "도함수는 \\(-1\\)이므로 중근이 없고 대수적 폐포에서 완전히 분해된다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "fi02.milne.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(t\\)가 유리수체 위 초월적일 때 \\(\\mathbb Q(t)\\) 안에서 \\(\\mathbb Q\\)의 상대 대수적 폐포는?",
    "why": "비상수 유리함수 \\(f(t)\\)에 대해 \\(t\\)는 \\(\\mathbb Q(f(t))\\) 위 대수적이다. 따라서 \\(f(t)\\)가 유리수 위 대수적이면 모순이다.",
    "choices": [
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Q(t^2)\\)",
      "\\(\\mathbb Q(t)\\)",
      "\\(\\mathbb Q(t^3)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fi02.milne.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "대수적으로 닫힌 체의 모든 부분체도 대수적으로 닫혀 있다.",
    "why": "복소수체의 부분체인 실수체에는 \\(x^2+1\\)의 근이 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi02.milne.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(K\\)의 대수적 폐포 두 개에 대해 항상 성립하는 것은?",
    "why": "대수적 폐포의 유일성 정리는 기저체를 고정하는 동형의 존재를 보장하지만 그 동형의 유일성은 보장하지 않는다.",
    "choices": [
      "집합으로 반드시 같다",
      "\\(K\\) 위 동형이다",
      "동형은 반드시 유일하다",
      "항상 유한 확대이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi02.milne.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\alpha=\\sqrt[4]{3}>0\\), \\(E=\\mathbb Q(\\alpha,i)\\)라 하자. \\(\\alpha\\mapsto i\\alpha\\)인 \\(\\mathbb Q(\\alpha)\\)의 매장을 연장하는 \\(E\\to\\mathbb C\\)의 \\(\\mathbb Q\\)-매장 중, \\(E\\)의 자기동형으로서 위수가 \\(2\\)인 것은 몇 개인가? 답은 정수로 입력하라.",
    "why": "\\(i\\)는 실수체 \\(\\mathbb Q(\\alpha)\\)에 속하지 않으므로 이 매장은 \\(i\\mapsto\\pm i\\)의 두 선택으로 연장된다. 두 상은 여전히 분해체 \\(E\\)를 생성한다. \\(i\\)를 고정하면 사상의 제곱은 \\(\\alpha\\)를 \\(-\\alpha\\)로 보내지만, \\(i\\)를 \\(-i\\)로 보내면 제곱이 두 생성원 모두를 고정한다. 따라서 위수가 \\(2\\)인 연장은 하나이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "fi02.milne.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 체 \\(k\\)와 초월원 \\(t\\)에 대해 \\(k(t)\\) 안에서 \\(k\\)의 상대 대수적 닫힘과 \\(k(t)\\)의 대수적 닫힘을 올바르게 판정한 것은?",
    "why": "\\(k\\) 위 대수적인 원소는 이미 \\(k\\)에 있다. 그러나 \\(x^2-t\\)는 \\(t\\)-진 값이 홀수인 \\(t\\)를 제곱으로 표현할 수 없으므로 근이 없다.",
    "choices": [
      "둘 다 성립",
      "둘 다 불성립",
      "상대 대수적 닫힘만 성립",
      "대수적 닫힘만 성립"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi02.milne.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K\\)의 대수적 폐포 \\(\\Omega\\)와 중간체 \\(E\\)가 있다. 모든 \\(K\\)-임베딩 \\(E\\to\\Omega\\)에 대해 옳은 것은?",
    "why": "임베딩 연장 정리로 \\(\\Omega\\) 전체에 연장된다. 상은 대수적으로 닫혀 있고 \\(K\\)를 포함하며 \\(\\Omega/K\\)가 대수적이므로 상은 전체이다.",
    "choices": [
      "항상 항등사상이다",
      "유한 확대에서만 연장된다",
      "연장은 항상 유일하다",
      "\\(\\Omega\\)의 자기동형으로 연장된다"
    ],
    "answerIndex": 3
  },
  {
    "id": "fi02.milne.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb F_2\\)의 한 대수적 폐포 안에서 \\(\\mathbb F_{2^6}\\)과 \\(\\mathbb F_{2^8}\\)의 합성체를 \\(M\\)이라 하자. \\([M:\\mathbb F_{2^2}]\\)를 구하라. 답은 정수로 입력하라.",
    "why": "유한체 포함 관계는 지수의 나눗셈 관계와 같다. 합성체는 \\(\\mathbb F_{2^{24}}\\)이고 요구 차수는 \\(24/2=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  }
]);
MA.challenge.assignTopics("milne-ft",6,["fi02.milne.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fi02.milne.ch05.q01",
  "fi02.milne.ch05.q02",
  "fi02.milne.ch05.q03",
  "fi02.milne.ch05.q04",
  "fi02.milne.ch05.q05",
  "fi02.milne.ch05.q06",
  "fi02.milne.ch05.q07",
  "fi02.milne.ch05.q08",
  "fi02.milne.ch05.q09",
  "fi02.milne.ch06.q01",
  "fi02.milne.ch06.q02",
  "fi02.milne.ch06.q03",
  "fi02.milne.ch06.q04",
  "fi02.milne.ch06.q05",
  "fi02.milne.ch06.q06",
  "fi02.milne.ch06.q07",
  "fi02.milne.ch06.q08",
  "fi02.milne.ch06.q09"
] });
