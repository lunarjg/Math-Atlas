// Original bilingual chapter battles for ms.
'use strict';
MA.challenge.registerTopic("dt05.ms.ch15",[
  {
    "id": "dt05.ms.ch15.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기저는 \\(\\mathbb{CP}^2\\)이고 \\(x=c_1(\\mathcal O(1))\\)이다. 복소 선다발 \\(L\\)의 \\(c_1(L)=3x\\)이다. 실수화 \\(L_{\\mathbb R}\\)의 \\(p_1\\)은?",
    "why": "\\(p_1(L_{\\mathbb R})=c_1(L)^2=9x^2\\)이다.",
    "choices": [
      "\\(3x^2\\)",
      "\\(-9x^2\\)",
      "\\(9x^2\\)",
      "\\(0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt05.ms.ch15.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기저는 \\(\\mathbb{CP}^2\\)이고 \\(x=c_1(\\mathcal O(1))\\)이다. 복소 다발 \\(E\\)의 \\(c_1=2x,c_2=3x^2\\)이다. 켤레 다발 \\(\\bar E\\)의 실수화의 \\(p_1\\)은?",
    "why": "켤레는 \\(c_1\\)의 부호만 바꾸며 \\(p_1=c_1^2-2c_2=-2x^2\\)이다.",
    "choices": [
      "\\(2x^2\\)",
      "\\(-2x^2\\)",
      "\\(4x^2\\)",
      "\\(-6x^2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt05.ms.ch15.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb{CP}^4\\)에서 \\(x=c_1(\\mathcal O(1))\\)이다. 접다발의 \\(p_2\\)에서 \\(x^4\\)의 계수는? 답은 정수로 입력하라.",
    "why": "오일러 완전열로 \\(p(T)=(1+x^2)^5\\)이므로 계수는 \\(\\binom52=10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "dt05.ms.ch15.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 다발 \\(V\\)에 대해 \\(V\\oplus\\mathbb R^3\\)가 자명하다. 반드시 성립하는 것은?",
    "why": "안정화는 Pontrjagin 류를 보존하므로 모든 양의 차수 Pontrjagin 류가 사라진다.",
    "choices": [
      "모든 양의 차수 Pontrjagin 류가 0이다.",
      "V는 반드시 자명하다.",
      "V의 랭크는 3이다.",
      "기저공간은 축약 가능하다."
    ],
    "answerIndex": 0
  },
  {
    "id": "dt05.ms.ch15.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 지향을 준 복소 선다발의 실수화에서 지향을 뒤집으면 \\(p_1\\)도 부호가 바뀐다.",
    "why": "Pontrjagin 류는 지향과 무관하다. Euler 류만 지향 반전에 따라 부호가 바뀐다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt05.ms.ch15.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb{CP}^2\\) 위 복소 랭크 2 다발 \\(E\\)가 \\(c_1=0,c_2=-4x^2\\)를 만족한다. \\(E_{\\mathbb R}\\)가 지향된 실수 랭크 2 다발 두 개의 직합이라면 가능한 Euler 류 쌍은? \\(x=c_1(\\mathcal O(1))\\)이고 복소 지향을 사용한다.",
    "why": "Euler 류의 곱은 \\(-4x^2\\), 제곱의 합은 \\(p_1=8x^2\\)이어야 한다. 따라서 계수는 2와 -2이며, \\(\\mathcal O(2)\\oplus\\mathcal O(-2)\\)가 이 자료를 실현한다.",
    "choices": [
      "\\((x,-4x)\\)",
      "\\((2x,2x)\\)",
      "\\((0,-4x)\\)",
      "\\((2x,-2x)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt05.ms.ch15.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb{CP}^4\\)에서 \\(x=c_1(\\mathcal O(1))\\)이다. 양의 정수 \\(k\\)에 대해 \\(V=(\\mathcal O(1)\\oplus\\mathcal O(2)\\oplus\\mathcal O(k))_{\\mathbb R}\\)이고 \\(p_2(V)=84x^4\\)이다. \\(k\\)를 구하라.",
    "why": "총 Pontrjagin 류는 \\((1+x^2)(1+4x^2)(1+k^2x^2)\\)이다. \\(x^4\\)의 계수는 \\(4+5k^2\\)이므로 \\(k^2=16\\)이고 \\(k=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "dt05.ms.ch15.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb{CP}^4\\) 위 실수 다발 \\(V\\)가 \\(T\\mathbb{CP}^4\\oplus V\\) 자명 조건을 만족한다. \\(p_2(V)\\)는? \\(x=c_1(\\mathcal O(1))\\).",
    "why": "정수 코호몰로지에 비틀림이 없으므로 곱 공식으로 \\(p(V)=(1+x^2)^{-5}=1-5x^2+15x^4\\)이다.",
    "choices": [
      "\\(-10x^4\\)",
      "\\(15x^4\\)",
      "\\(25x^4\\)",
      "\\(10x^4\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt05.ms.ch15.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb{CP}^2\\times\\mathbb{CP}^2\\)의 두 양의 생성원을 \\(x,y\\)라 하자. \\(E=\\mathcal O(1,2)\\oplus\\mathcal O(2,-1)\\)에서 \\(\\mathcal O(a,b)\\)의 첫 Chern 류는 \\(ax+by\\)이다. \\(p_2(E_{\\mathbb R})\\)의 \\(x^2y^2\\) 계수는? 답은 정수로 입력하라.",
    "why": "\\(p_2=((x+2y)(2x-y))^2=(2x^2+3xy-2y^2)^2\\)이므로 계수는 \\(9-8=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("ms",15,["dt05.ms.ch15"]);
MA.challenge.registerTopic("dt05.ms.ch16",[
  {
    "id": "dt05.ms.ch16.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 지향을 준 \\(M=\\mathbb{CP}^2\\)의 Chern 수 \\(\\langle c_2,[M]\\rangle\\)는?",
    "why": "최고 Chern 수는 Euler 지표이며 세 개의 짝수 차원 세포가 있으므로 3이다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt05.ms.ch16.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 지향의 \\(M=\\mathbb{CP}^3\\)에서 \\(\\langle c_1^3,[M]\\rangle\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(c_1=4x\\)이고 \\(\\langle x^3,[M]\\rangle=1\\)이므로 64이다.",
    "written": {
      "type": "integer",
      "expected": "64"
    }
  },
  {
    "id": "dt05.ms.ch16.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 지향의 \\(M=\\mathbb{CP}^2\\)의 지향만 반전한 \\(-M\\)의 Pontrjagin 수 \\(\\langle p_1,[-M]\\rangle\\)은?",
    "why": "\\(p_1=3x^2\\)는 그대로이고 기본류만 부호가 바뀌므로 -3이다.",
    "choices": [
      "-3",
      "3",
      "0",
      "-9"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt05.ms.ch16.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 지향을 준 \\(M=\\mathbb{CP}^1\\times\\mathbb{CP}^1\\)에서 \\(\\langle c_1^2,[M]\\rangle\\)은?",
    "why": "\\(c_1=2x+2y\\), \\(x^2=y^2=0\\)이고 \\(\\langle xy,[M]\\rangle=1\\)이므로 8이다.",
    "choices": [
      "0",
      "4",
      "16",
      "8"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt05.ms.ch16.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 거의 복소 다양체의 거의 복소 구조 \\(J\\)를 \\(-J\\)로 바꾸고 각각 유도된 복소 지향을 사용하면 모든 Chern 수는 그대로이다.",
    "why": "복소 차원 \\(n\\)에서 각 최고차 Chern 단항식과 기본류가 모두 \\((-1)^n\\)배 되므로 평가값은 같다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt05.ms.ch16.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 지향의 \\(M=\\mathbb{CP}^2\\times\\mathbb{CP}^2\\)에서 \\(\\langle p_1^2,[M]\\rangle\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(p_1=3x^2+3y^2\\)이고 \\(x^3=y^3=0\\)이다. 제곱의 최고차 항은 \\(18x^2y^2\\)이며 그 평가는 18이다.",
    "written": {
      "type": "integer",
      "expected": "18"
    }
  },
  {
    "id": "dt05.ms.ch16.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 지향의 매끄러운 3차 초곡면 \\(X\\subset\\mathbb{CP}^3\\)의 Pontrjagin 수는? \\(h\\)는 초평면류의 제한이다.",
    "why": "법다발은 \\(\\mathcal O(3)|_X\\)이므로 \\(p_1(TX)=(4-9)h^2\\)이다. \\(\\langle h^2,[X]\\rangle=3\\)이므로 -15이다.",
    "choices": [
      "-5",
      "-15",
      "15",
      "12"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt05.ms.ch16.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "지향된 닫힌 실수 4차원 다양체 \\(M\\)의 Euler 지표는 3, 부호수는 -1이다. 주어진 지향을 유도하는 거의 복소 구조가 있다면 그 Chern 수 \\(\\langle c_1^2,[M]\\rangle\\)는?",
    "why": "최고 Chern 수는 \\(\\chi(M)=3\\)이고 부호수 정리에 따라 \\(\\langle p_1,[M]\\rangle=3\\sigma(M)=-3\\)이다. \\(p_1=c_1^2-2c_2\\)이므로 필요한 Chern 수는 \\(-3+6=3\\)이다.",
    "choices": [
      "-9",
      "-3",
      "3",
      "9"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt05.ms.ch16.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 지향의 매끄러운 4차 초곡면 \\(X\\subset\\mathbb{CP}^4\\)에서 \\(\\langle c_1c_2,[X]\\rangle\\)을 구하라. \\(h\\)는 초평면류의 제한이다. 답은 정수로 입력하라.",
    "why": "접다발과 법다발의 완전열에서 \\(c(TX)=(1+h)^5/(1+4h)\\)이다. 따라서 \\(c_1=h\\), \\(c_2=(10-20+16)h^2=6h^2\\)이고 \\(\\langle h^3,[X]\\rangle=4\\)이므로 24이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  }
]);
MA.challenge.assignTopics("ms",16,["dt05.ms.ch16"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "dt05.ms.ch15.q01",
  "dt05.ms.ch15.q02",
  "dt05.ms.ch15.q03",
  "dt05.ms.ch15.q04",
  "dt05.ms.ch15.q05",
  "dt05.ms.ch15.q06",
  "dt05.ms.ch15.q07",
  "dt05.ms.ch15.q08",
  "dt05.ms.ch15.q09",
  "dt05.ms.ch16.q01",
  "dt05.ms.ch16.q02",
  "dt05.ms.ch16.q03",
  "dt05.ms.ch16.q04",
  "dt05.ms.ch16.q05",
  "dt05.ms.ch16.q06",
  "dt05.ms.ch16.q07",
  "dt05.ms.ch16.q08",
  "dt05.ms.ch16.q09"
] });
