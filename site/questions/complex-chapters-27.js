// Original bilingual chapter battles for remmert.
'use strict';
MA.challenge.registerTopic("cx27.remmert.ch03",[
  {
    "id": "cx27.remmert.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "열린 단위원판에서 \\(f_n(z)=z^n\\)의 수렴은?",
    "why": "반지름 \\(r<1\\)인 닫힌 원판에서는 상한이 \\(r^n\\)이고 전체 원판에서는 상한이 1이다.",
    "choices": [
      "균등 수렴",
      "국소 균등 수렴하지만 균등 수렴하지 않음",
      "점별 수렴하지 않음",
      "점별 수렴하지만 국소 균등 수렴하지 않음"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx27.remmert.ch03.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소평면에서 \\(f_n(z)=n+z\\)의 구면 국소 균등 극한은?",
    "why": "콤팩트 집합에서 \\(|z|\\le M\\)이면 \\(|n+z|\\ge n-M\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(z\\)",
      "\\(\\infty\\)",
      "존재하지 않음"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx27.remmert.ch03.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f_n(z)=1/(z+n)\\)은 어느 집합에서 유클리드 거리로 균등하게 0에 수렴하는가? \\(n\\ge1\\).",
    "why": "오른쪽 반평면에서는 분모의 절댓값이 적어도 n이다. 나머지 집합에는 극점이 있다.",
    "choices": [
      "\\(\\operatorname{Re}z>0\\)",
      "\\(\\mathbb C\\)",
      "\\(\\operatorname{Re}z<0\\)",
      "\\(\\mathbb R\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx27.remmert.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f_n(z)=3z^2+z^n/n\\), \\(n\\ge3\\). 단위원판에서 극한 함수의 0에서의 이계도함수 값은? 답은 정수로 입력하라.",
    "why": "나머지 항은 균등하게 0으로 가므로 극한은 \\(3z^2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "cx27.remmert.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\sum_{k=0}^n (z/2)^k\\)의 국소 균등 극한을 \\(|z|<2\\)에서 f라 하자. \\(f(3/2)\\)는? 답은 정수로 입력하라.",
    "why": "기하급수의 합은 \\(1/(1-z/2)\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx27.remmert.ch03.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판에서 \\(f_n(z)=nz/(1+nz)\\)라 하고 극점에서는 값을 \\(\\infty\\)로 둔다. 구면 거리에 대한 수렴을 옳게 설명한 것은?",
    "why": "0이 아닌 점에서 \\(f_n(z)-1=-1/(1+nz)\\)는 0을 피하는 콤팩트 집합마다 균등하게 0으로 수렴한다. 0에서는 극한이 0이므로 극한 함수의 불연속성 때문에 원판 전체에서 국소 균등 수렴할 수 없다.",
    "choices": [
      "0에서 점별 극한이 존재하지 않는다.",
      "원판 전체에서 국소 균등 수렴한다.",
      "0이 아닌 어떤 점의 근방에서도 균등 수렴하지 않는다.",
      "원판에서 점별 수렴하며, 정확히 0을 제외한 곳에서 국소 균등 수렴한다."
    ],
    "answerIndex": 3
  },
  {
    "id": "cx27.remmert.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판의 정칙함수열 \\(g_n\\)이 모든 콤팩트 집합에서 균등 유계이고 \\(g_n(1/k)\\to0\\)이다(모든 정수 \\(k\\ge2\\)). 반드시 성립하는 것은?",
    "why": "국소 유계성으로 모든 부분열에서 국소 균등 수렴 부분열을 얻는다. 항등정리에 의해 그 극한은 0이다. 따라서 전체 열이 국소 균등하게 0으로 수렴한다.",
    "choices": [
      "전체 원판에서 균등 수렴",
      "0으로 국소 균등 수렴",
      "각 함수가 항등적으로 0",
      "모든 도함수가 전체 원판에서 균등 수렴"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx27.remmert.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f_n(z)=(z^2-1)^3+z/n\\)이라 하자. 충분히 큰 n에 대해 \\(|z-1|<1/2\\) 안의 영점 수를 중복도 포함하여 구하라. 답은 정수로 입력하라.",
    "why": "경계에서 극한 다항식은 영점이 없고 섭동은 균등하게 0으로 간다. 루셰 정리에 의해 1의 중복도인 3을 얻는다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx27.remmert.ch03.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정칙함수열이 영역에서 유한값 함수로 국소 균등 구면 수렴하면 그 극한은 정칙이다.",
    "why": "구면 극한은 연속이고 콤팩트 집합에서 유한값으로 유계이다. 따라서 그 집합에서 유클리드 균등 수렴도 성립하여 정칙성이 보존된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("remmert",3,["cx27.remmert.ch03"]);
MA.challenge.registerTopic("cx27.remmert.ch05",[
  {
    "id": "cx27.remmert.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "주로그 \\(\\operatorname{Log}\\)의 정의역을 \\(\\mathbb C\\setminus(-\\infty,0]\\)로 잡는다. \\(\\operatorname{Log}(-i)\\)는?",
    "why": "절댓값은 1이고 주편각은 \\(-\\pi/2\\)이다.",
    "choices": [
      "\\(i\\pi/2\\)",
      "\\(3i\\pi/2\\)",
      "\\(-i\\pi/2\\)",
      "\\(0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx27.remmert.ch05.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소함수 \\(\\sin z\\)의 영점 집합은?",
    "why": "지수 표현에서 \\(e^{2iz}=1\\)이므로 \\(z=k\\pi\\)이다.",
    "choices": [
      "\\(\\pi\\mathbb Z\\)",
      "\\(i\\pi\\mathbb Z\\)",
      "\\(2\\pi\\mathbb Z\\)",
      "\\(\\pi/2+\\pi\\mathbb Z\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx27.remmert.ch05.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(e^z\\)가 단사인 영역은?",
    "why": "같은 지수값을 갖는 두 점의 차는 \\(2\\pi i\\)의 정수배이다. 첫 영역의 허수부 폭은 \\(2\\pi\\)이며 경계는 제외된다.",
    "choices": [
      "\\(|\\operatorname{Im}z|<\\pi\\)",
      "\\(|\\operatorname{Im}z|<2\\pi\\)",
      "\\(\\operatorname{Re}z>0\\)",
      "\\(\\mathbb C\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx27.remmert.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(e^z=2\\)의 해 중 \\(-3\\pi<\\operatorname{Im}z<5\\pi\\)인 해의 개수는? 답은 정수로 입력하라.",
    "why": "해는 \\(\\log 2+2k\\pi i\\)이며 가능한 k는 -1, 0, 1, 2이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx27.remmert.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\cosh z-1\\)의 0에서의 영점 차수는? 답은 정수로 입력하라.",
    "why": "테일러 전개의 첫 비영항은 \\(z^2/2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx27.remmert.ch05.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "환형 영역 \\(1<|z|<2\\)에서 정칙 제곱근을 갖는 함수는?",
    "why": "중심을 도는 원에서 제곱의 감김수는 짝수여야 한다. 각 후보의 감김수는 1, -1, 3, -2이며 마지막 함수의 제곱근은 \\(1/z\\)이다.",
    "choices": [
      "\\(z\\)",
      "\\(1/z\\)",
      "\\(z^3\\)",
      "\\(1/z^2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx27.remmert.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "주로그의 정의역을 \\(D=\\mathbb C\\setminus(-\\infty,0]\\)라 하자. \\(z\\in D\\), \\(z^2\\in D\\)이고 \\(\\operatorname{Log}(z^2)=2\\operatorname{Log}z-2\\pi i\\)인 점들의 집합은? 선택지에서 \\(\\arg z\\)는 주편각을 뜻한다.",
    "why": "주편각을 \\(\\theta\\in(-\\pi,\\pi)\\)라 하면 두 배 편각이 \\(\\pi\\)를 초과할 때 정확히 \\(2\\pi\\)를 뺀다. 경계는 절단선 때문에 제외된다.",
    "choices": [
      "\\(-\\pi<\\arg z<-\\pi/2\\)",
      "\\(0<\\arg z<\\pi/2\\)",
      "\\(\\pi/2<\\arg z<\\pi\\)",
      "\\(|\\arg z|<\\pi/2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx27.remmert.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\tan(2z)-\\frac12\\tan z\\)의 극점 중 \\(|z|<2\\pi\\)에 있는 극점의 수를 중복도 포함하여 구하라. 답은 정수로 입력하라.",
    "why": "정수 \\(k\\)에 대한 두 극점 집합 \\(z=(2k+1)\\pi/4\\)와 \\(z=(2k+1)\\pi/2\\)는 겹치지 않는다. 홀수는 다른 홀수의 두 배가 될 수 없기 때문이다. 모두 단순 극점이며 원판에는 첫 집합에서 8개, 둘째 집합에서 4개가 들어간다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "cx27.remmert.ch05.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소평면의 연결 영역에서 영점이 없는 정칙함수가 정칙 세제곱근과 정칙 다섯제곱근을 모두 가지면 정칙 로그도 갖는다.",
    "why": "\\(\\mathbb C\\setminus\\{0\\}\\)에서 \\(f(z)=z^{15}\\)는 세제곱근 \\(z^5\\)와 다섯제곱근 \\(z^3\\)을 갖는다. 그러나 단위원을 따라 0에 대한 감김수가 15이며, 정칙 로그가 존재한다면 감김수는 0이어야 한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("remmert",5,["cx27.remmert.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx27.remmert.ch03.q01",
  "cx27.remmert.ch03.q02",
  "cx27.remmert.ch03.q03",
  "cx27.remmert.ch03.q04",
  "cx27.remmert.ch03.q05",
  "cx27.remmert.ch03.q06",
  "cx27.remmert.ch03.q07",
  "cx27.remmert.ch03.q08",
  "cx27.remmert.ch03.q09",
  "cx27.remmert.ch05.q01",
  "cx27.remmert.ch05.q02",
  "cx27.remmert.ch05.q03",
  "cx27.remmert.ch05.q04",
  "cx27.remmert.ch05.q05",
  "cx27.remmert.ch05.q06",
  "cx27.remmert.ch05.q07",
  "cx27.remmert.ch05.q08",
  "cx27.remmert.ch05.q09"
] });
