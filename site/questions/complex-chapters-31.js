// Original bilingual chapter battles for brown-churchill.
'use strict';
MA.challenge.registerTopic("cx31.brown.ch05",[
  {
    "id": "cx31.brown.ch05.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\sum_{n=1}^\\infty z^n/n\\)의 수렴반경은?",
    "why": "계수의 연속항 비의 극한이 1이므로 반경은 1이다.",
    "choices": [
      "0",
      "1",
      "2",
      "\\(\\infty\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx31.brown.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(1/(z-2)\\)의 원점 중심 Taylor 급수에서 \\(z^2\\)의 계수는?",
    "why": "\\(-\\frac12\\sum_{n\\ge0}(z/2)^n\\)을 사용하면 계수는 \\(-1/8\\)이다.",
    "choices": [
      "\\(1/8\\)",
      "\\(-1/4\\)",
      "\\(-1/8\\)",
      "\\(1/4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx31.brown.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(z^3e^{2z}\\)의 원점에서의 영점 차수를 구하라. 답은 정수로 입력하라.",
    "why": "지수함수의 상수항이 1이므로 첫 비영항은 \\(z^3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx31.brown.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(1/(z-3)\\)의 \\(|z|>3\\)에서의 Laurent 전개는?",
    "why": "\\(z^{-1}(1-3/z)^{-1}\\)에 기하급수를 적용한다.",
    "choices": [
      "\\(\\sum_{n\\ge0}3^nz^{-n-1}\\)",
      "\\(-\\sum_{n\\ge0}3^nz^{-n-1}\\)",
      "\\(\\sum_{n\\ge0}z^n/3^{n+1}\\)",
      "\\(\\sum_{n\\ge0}3^nz^{-n}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx31.brown.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\cos z-1+z^2/2\\)의 \\(z^4\\) 계수의 역수를 구하라. 답은 정수로 입력하라.",
    "why": "코사인 전개의 상수항과 이차항이 소거되고 \\(z^4\\)의 계수는 \\(1/4!\\)이다. 역수는 \\(24\\)이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "cx31.brown.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=1/(z-1)+2/(z-4)\\)의 \\(1<|z|<4\\)에서 Laurent 상수항은?",
    "why": "첫 항은 음의 거듭제곱만 가지며 둘째 항의 Taylor 상수항은 \\(-1/2\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(-3/2\\)",
      "\\(1/2\\)",
      "\\(-1/2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx31.brown.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=3/(z-2)-5/(z+1)\\)의 \\(|z|>2\\)에서 Laurent 전개의 \\(z^{-2}\\) 계수를 구하라. 답은 정수로 입력하라.",
    "why": "각 항을 역거듭제곱으로 전개하면 계수는 \\(3\\cdot2-5\\cdot(-1)=11\\)이다.",
    "written": {
      "type": "integer",
      "expected": "11"
    }
  },
  {
    "id": "cx31.brown.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점 근처에서 \\(F(z)=\\sum_{k\\ge1}(4^kz^{2k}+3^kz^{3k})\\)라 하고 \\(G(z)=F(z)-F(-z)\\)라 하자. \\(G\\)의 원점 멱급수의 수렴 반지름은?",
    "why": "\\(4^k z^{2k}\\) 항은 모두 소거되고 홀수 \\(k\\)인 \\(2\\cdot3^kz^{3k}\\)만 남는다. 남은 항의 공비는 \\(9z^6\\)이므로 반지름은 \\(3^{-1/3}\\)이다.",
    "choices": [
      "\\(1/2\\)",
      "\\(1/3\\)",
      "\\(3^{-1/3}\\)",
      "\\(1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx31.brown.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점 중심 Laurent 급수가 \\(0<|z|<2\\)에서 \\(e^{1/z}\\)를 나타내면 음의 차수 계수 중 유한 개만 비영일 수 있다.",
    "why": "지수급수와 Laurent 전개의 유일성에 의해 모든 \\(n\\ge1\\)에 대해 \\(z^{-n}\\)의 계수는 \\(1/n!\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("brown-churchill",5,["cx31.brown.ch05"]);
MA.challenge.registerTopic("cx31.brown.ch08",[
  {
    "id": "cx31.brown.ch08.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(w=z^2\\)에 의한 제1사분면(축 제외)의 상은?",
    "why": "편각이 \\((0,\\pi/2)\\)에서 \\((0,\\pi)\\)로 두 배가 되고 모든 양의 절댓값이 가능하다.",
    "choices": [
      "\\(\\operatorname{Im}w>0\\)",
      "\\(\\operatorname{Re}w>0\\)",
      "\\(\\operatorname{Im}w<0\\)",
      "\\(\\operatorname{Re}w<0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx31.brown.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(w=e^z\\)에 의한 직선 \\(\\operatorname{Re}z=\\log 2\\)의 상은?",
    "why": "절댓값은 2이고 허수부가 모든 실수를 움직이므로 원 전체를 얻는다.",
    "choices": [
      "\\(|w|<2\\)",
      "\\(\\operatorname{Re}w=2\\)",
      "\\(|w|=2\\)",
      "\\(|w|>2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx31.brown.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(0<\\operatorname{Im}z<5\\pi\\)에서 \\(e^z=-1\\)의 서로 다른 해 개수를 구하라. 답은 정수로 입력하라.",
    "why": "해는 \\(z=(2k+1)\\pi i\\)이고 허용되는 허수부는 \\(\\pi,3\\pi\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx31.brown.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(w=1/z\\)에 의한 \\(\\operatorname{Re}z>1\\)의 상은?",
    "why": "\\(w=u+iv\\)라 하면 \\(u/(u^2+v^2)>1\\)은 \\((u-1/2)^2+v^2<1/4\\)와 동치이다. 이 원판은 0을 포함하지 않는다.",
    "choices": [
      "\\(|w+1/2|<1/2\\)",
      "\\(|w-1/2|<1/2\\)",
      "\\(|w-1|<1\\)",
      "\\(|w-1/2|>1/2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx31.brown.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(w=z^4\\)에서 \\(w=16\\)의 원상 중 실수인 점은 몇 개인가? 답은 정수로 입력하라.",
    "why": "실수 방정식 \\(z^4=16\\)의 해는 \\(2,-2\\)뿐이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx31.brown.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "주로그 \\(\\operatorname{Log}\\)의 편각 범위를 \\((-\\pi,\\pi)\\)로 정한다. \\(D=\\{z:1<|z|<e^2,\\ \\operatorname{Im}z<0\\}\\)의 \\(w=\\operatorname{Log}z\\)에 의한 상은?",
    "why": "실수부는 \\(\\log|z|\\), 허수부는 주편각이다. 역함수 \\(e^w\\)로 직사각형의 모든 점이 얻어진다.",
    "choices": [
      "\\(0<\\operatorname{Re}w<2,\\ 0<\\operatorname{Im}w<\\pi\\)",
      "\\(1<\\operatorname{Re}w<e^2,\\ -\\pi<\\operatorname{Im}w<0\\)",
      "\\(0<\\operatorname{Re}w<2,\\ -2\\pi<\\operatorname{Im}w<0\\)",
      "\\(0<\\operatorname{Re}w<2,\\ -\\pi<\\operatorname{Im}w<0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx31.brown.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T(z)=(z-i)/(z+i)\\)라 하자. \\(T(z)^7=1/128\\)의 서로 다른 해 중 \\(\\operatorname{Re}z<0\\), \\(\\operatorname{Im}z>1\\)을 모두 만족하는 해는 몇 개인가? 답은 정수로 입력하라.",
    "why": "\\(w=T(z)\\)인 일곱 후보는 \\(w=e^{2\\pi i k/7}/2\\)이다. \\(z=i(1+w)/(1-w)\\)에서 실수부가 음수일 조건은 \\(\\operatorname{Im}w>0\\)이며, 허수부가 \\(1\\)보다 클 조건은 \\(\\cos(2\\pi k/7)>1/2\\)이다. 두 조건을 만족하는 것은 \\(k=1\\)뿐이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "cx31.brown.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(w=z^2\\)가 전단사 정칙 사상으로 \\(\\mathbb C\\setminus[0,\\infty)\\)에 보내는 영역은?",
    "why": "상반평면의 편각 \\((0,\\pi)\\)는 두 배가 되어 \\((0,2\\pi)\\)를 정확히 한 번 덮는다. 역함수는 이 편각 범위의 제곱근 가지이다.",
    "choices": [
      "\\(\\operatorname{Im}z>0\\)",
      "\\(\\operatorname{Re}z>0\\)",
      "\\(\\operatorname{Re}z>0,\\ \\operatorname{Im}z>0\\)",
      "\\(z\\ne0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx31.brown.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 열린집합 \\(D\\subset\\mathbb C\\setminus\\{0\\}\\)에서 정칙 로그가 존재하면 \\(z\\mapsto z^2\\)는 \\(D\\)에서 반드시 단사이다.",
    "why": "반례는 \\(D=\\mathbb C\\setminus(-\\infty,0]\\)이다. 주로그가 존재하지만 \\(i,-i\\)가 모두 속하고 제곱은 모두 \\(-1\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("brown-churchill",8,["cx31.brown.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx31.brown.ch05.q01",
  "cx31.brown.ch05.q02",
  "cx31.brown.ch05.q03",
  "cx31.brown.ch05.q04",
  "cx31.brown.ch05.q05",
  "cx31.brown.ch05.q06",
  "cx31.brown.ch05.q07",
  "cx31.brown.ch05.q08",
  "cx31.brown.ch05.q09",
  "cx31.brown.ch08.q01",
  "cx31.brown.ch08.q02",
  "cx31.brown.ch08.q03",
  "cx31.brown.ch08.q04",
  "cx31.brown.ch08.q05",
  "cx31.brown.ch08.q06",
  "cx31.brown.ch08.q07",
  "cx31.brown.ch08.q08",
  "cx31.brown.ch08.q09"
] });
