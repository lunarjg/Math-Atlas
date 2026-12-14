// Original bilingual chapter battles for roman-ft.
'use strict';
MA.challenge.registerTopic("fd08.roman.ch01",[
  {
    "id": "fd08.roman.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(x^3-2\\)를 \\(x-2\\)로 나눈 나머지는?",
    "why": "나머지 정리에 의해 \\(8-2=6\\)이다.",
    "choices": [
      "2",
      "6",
      "8",
      "0"
    ],
    "answerIndex": 1
  },
  {
    "id": "fd08.roman.ch01.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q[x]\\)에서 기약인 다항식은?",
    "why": "\\(x^4+6x+3\\)은 소수 \\(3\\)에 대한 Eisenstein 판정법을 만족한다. 나머지는 각각 유리근, 제곱인수, 두 제곱의 차를 이용한 인수분해를 갖는다.",
    "choices": [
      "\\(x^3-8\\)",
      "\\(x^4+2x^2+1\\)",
      "\\(x^4+6x+3\\)",
      "\\(x^4-9\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fd08.roman.ch01.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_3[x]\\)에서 \\(x^6+1\\)의 서로 다른 기약인수의 개수는?",
    "why": "\\(x^6+1=(x^2+1)^3\\)이고 이 이차식은 근이 없다.",
    "choices": [
      "1",
      "2",
      "3",
      "6"
    ],
    "answerIndex": 0
  },
  {
    "id": "fd08.roman.ch01.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Q[x]\\)에서 \\(x^4+4\\)의 기약인수 차수의 다중집합은?",
    "why": "\\(x^4+4=(x^2+2x+2)(x^2-2x+2)\\)이고 두 판별식은 모두 -4이다.",
    "choices": [
      "\\((4)\\)",
      "\\((2,2)\\)",
      "\\((1,3)\\)",
      "\\((1,1,2)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fd08.roman.ch01.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb F_2[x]\\)에서 \\(x^8+x\\)와 \\(x^4+x\\)의 일계수 최대공약수는?",
    "why": "특성 \\(2\\)에서 \\(x^8+x=(x^4+x)^2+(x^2+x)\\)이고 \\(x^4+x=(x^2+x)(x^2+x+1)\\)이다. 따라서 나머지 \\(x^2+x\\)가 일계수 최대공약수이다.",
    "choices": [
      "\\(1\\)",
      "\\(x\\)",
      "\\(x^4+x\\)",
      "\\(x^2+x\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fd08.roman.ch01.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\((x-2)^4\\)의 \\(x^3\\) 계수를 입력하라. 답은 정수로 입력하라.",
    "why": "이항정리에 의해 \\(4(-2)=-8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-8"
    }
  },
  {
    "id": "fd08.roman.ch01.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_5\\)에서 서로 다른 일계수 기약 이차식의 개수는? 답은 정수로 입력하라.",
    "why": "전체 25개 중 중복을 허용한 두 근의 무순서 쌍에 대응하는 가약식은 \\(5\\cdot6/2=15\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "fd08.roman.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Q[x]\\)에서 \\(A(x)(x^2+1)+B(x)(x^2-3x+2)=1\\)이고 \\(\\deg A<2\\)이다. \\(A\\)의 일차항 계수에 \\(10\\)을 곱한 정수를 입력하라.",
    "why": "\\(x=1,2\\)를 대입하면 \\(A(1)=1/2\\), \\(A(2)=1/5\\)이다. 일차항의 계수는 \\(1/5-1/2=-3/10\\)이므로 입력할 값은 \\(-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "fd08.roman.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb F_2(t)\\) 위의 모든 기약 다항식은 중근이 없다.",
    "why": "\\(x^2-t\\)는 \\(\\mathbb F_2[t]\\)에서 t에 대한 Eisenstein 판정법과 Gauss 보조정리로 기약이지만 도함수가 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("roman-ft",1,["fd08.roman.ch01"]);
MA.challenge.registerTopic("fd08.roman.ch05",[
  {
    "id": "fd08.roman.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(x^2-7\\)의 유리수 위 분해체는?",
    "why": "두 근은 \\(\\pm\\sqrt7\\)이다.",
    "choices": [
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Q(\\sqrt7)\\)",
      "\\(\\mathbb Q(i)\\)",
      "\\(\\mathbb Q(\\sqrt{-7})\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fd08.roman.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q(\\sqrt2,\\sqrt3)/\\mathbb Q\\)의 갈루아 군은?",
    "why": "두 제곱근의 부호를 독립적으로 바꿀 수 있으며 모든 비항등원은 위수 2이다.",
    "choices": [
      "\\(C_2\\)",
      "\\(C_4\\)",
      "\\(C_2\\times C_2\\)",
      "\\(S_3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fd08.roman.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q(\\sqrt[3]2)\\)의 유리수 위 자기동형 개수는?",
    "why": "실수 세제곱근을 택하면 체는 실수체에 포함되며 다른 두 근은 비실수이다.",
    "choices": [
      "1",
      "2",
      "3",
      "6"
    ],
    "answerIndex": 0
  },
  {
    "id": "fd08.roman.ch05.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(x^3-3\\)의 유리수 위 분해체에서 유일한 이차 부분체는?",
    "why": "Eisenstein으로 삼차식은 기약이다. 실근이 생성하는 3차 체에 원시 3제곱근을 첨가하면 차수 6의 분해체를 얻는다. 군은 \\(S_3\\)이고 유일한 지수 2 부분군은 \\(A_3\\)이다. 그 고정체는 \\(\\mathbb Q(\\sqrt{-3})\\)이다.",
    "choices": [
      "\\(\\mathbb Q(\\sqrt3)\\)",
      "\\(\\mathbb Q(i)\\)",
      "\\(\\mathbb Q(\\sqrt2)\\)",
      "\\(\\mathbb Q(\\sqrt{-3})\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fd08.roman.ch05.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 갈루아 확대 \\(L/\\mathbb Q\\)의 갈루아 군을 \\(S_4\\)와 동일시하고 \\(E=L^{\\langle(1\\,2)\\rangle}\\)라 하자. \\(\\mathbb Q\\)를 고정하는 \\(E\\)의 자기동형은 몇 개인가?",
    "why": "\\(H=\\langle(1\\,2)\\rangle\\)라 하자. \\(E\\)의 자기동형은 \\(L\\)의 자기동형으로 연장되고, \\(E\\)를 보존하는 연장들의 군은 \\(N_{S_4}(H)\\)이다. 이 정규화군은 \\(\\{1,2\\}\\)와 \\(\\{3,4\\}\\)를 각각 보존하는 네 순열로 이루어진다. 제한 사상의 핵은 \\(H\\)이므로 답은 \\(4/2=2\\)이다.",
    "choices": [
      "1",
      "2",
      "4",
      "12"
    ],
    "answerIndex": 1
  },
  {
    "id": "fd08.roman.ch05.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Q(\\sqrt{11})/\\mathbb Q\\)의 차수는? 답은 정수로 입력하라.",
    "why": "11은 유리수의 제곱이 아니므로 최소다항식은 이차이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "fd08.roman.ch05.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\zeta\\)가 원시 7제곱근일 때 \\(\\mathbb Q(\\zeta)/\\mathbb Q\\)의 갈루아 군 위수는? 답은 정수로 입력하라.",
    "why": "7번째 원분다항식의 차수는 6이고 모든 근이 이 체에 있다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "fd08.roman.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(x^4-2\\)의 유리수 위 분해체 L에서 \\([L:\\mathbb Q]\\)를 구하라. 답은 정수로 입력하라.",
    "why": "양의 실근 a의 최소다항식은 Eisenstein으로 차수 4이다. 모든 근은 \\(a,-a,ia,-ia\\)이며 실수체 \\(\\mathbb Q(a)\\)에 i를 첨가하면 차수가 두 배가 된다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "fd08.roman.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(L/\\mathbb Q\\)가 갈루아 군이 \\(C_6\\)인 유한 갈루아 확대이면, 그 이차 중간체와 삼차 중간체의 합성체는 \\(L\\)이다.",
    "why": "두 중간체에 대응하는 부분군의 위수는 각각 \\(3\\)과 \\(2\\)이다. 교집합이 자명하므로 그 교집합의 고정체인 합성체는 \\(L\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("roman-ft",5,["fd08.roman.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fd08.roman.ch01.q01",
  "fd08.roman.ch01.q02",
  "fd08.roman.ch01.q03",
  "fd08.roman.ch01.q04",
  "fd08.roman.ch01.q05",
  "fd08.roman.ch01.q06",
  "fd08.roman.ch01.q07",
  "fd08.roman.ch01.q08",
  "fd08.roman.ch01.q09",
  "fd08.roman.ch05.q01",
  "fd08.roman.ch05.q02",
  "fd08.roman.ch05.q03",
  "fd08.roman.ch05.q04",
  "fd08.roman.ch05.q05",
  "fd08.roman.ch05.q06",
  "fd08.roman.ch05.q07",
  "fd08.roman.ch05.q08",
  "fd08.roman.ch05.q09"
] });
