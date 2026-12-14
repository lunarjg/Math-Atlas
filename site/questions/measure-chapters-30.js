// Original bilingual chapter battles for rca.
'use strict';
MA.challenge.registerTopic("mt30.rudin.ch14",[
  {
    "id": "mt30.rudin.ch14.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z)=z^2\\)가 국소적으로 등각이 아닌 점은?",
    "why": "\\(f^{\\prime}(z)=2z\\)는 원점에서만 0이다.",
    "choices": [
      "0",
      "1",
      "-1",
      "\\(i\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt30.rudin.ch14.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "우반평면의 등각 자기동형 중 \\(1/3\\)과 \\(3\\)을 서로 바꾸는 사상은?",
    "why": "역수 사상은 실수부가 \\(x>0\\)인 점을 실수부 \\(x/(x^2+y^2)>0\\)인 점으로 보내고 자기 자신이 역이다. 두 점을 서로 바꾸며, 나머지 보기는 \\(3\\)을 \\(1/3\\)으로 보내지 않는다.",
    "choices": [
      "\\(9z\\)",
      "\\(1/z\\)",
      "\\(z+8/3\\)",
      "\\(-1/z\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt30.rudin.ch14.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판의 자기동형 \\(f\\)가 \\(f(0)=0\\)을 만족한다. 가능한 형태는?",
    "why": "Schwarz 보조정리를 사상과 역함수에 적용하면 회전이다.",
    "choices": [
      "\\(z^2\\)",
      "\\(z/2\\)",
      "\\(e^{i\\theta}z\\), \\(\\theta\\in\\mathbb R\\)",
      "\\(z+1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt30.rudin.ch14.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z)=3z+2i\\)의 실수 Jacobian 행렬식은? 답은 정수로 입력하라.",
    "why": "정칙함수의 Jacobian은 \\(|f^{\\prime}|^2=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "mt30.rudin.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "부채꼴 \\(0<\\arg z<\\pi/5\\)를 상반평면으로 등각 전단사시키는 양의 정수 거듭제곱 \\(z^n\\)의 지수는?",
    "why": "각도 범위가 \\((0,n\\pi/5)\\)이므로 전단사 조건은 \\(n=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "mt30.rudin.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판에서 \\(f(0)=1/2\\)인 정칙 자기 사상 중 \\(|f^{\\prime}(0)|\\)의 최댓값은?",
    "why": "\\(g=(f-1/2)/(1-f/2)\\)에 Schwarz 보조정리를 적용하면 \\(|f^{\\prime}(0)|\\le3/4\\)이다. 역 원판 자기동형으로 등호를 달성한다.",
    "choices": [
      "\\(1/4\\)",
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(3/4\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "mt30.rudin.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "천공 원판 \\(0<|z|<1\\)과 단위원판 사이에 등각 전단사가 없는 이유로 옳은 것은?",
    "why": "그러한 사상은 유계이므로 원점에서 제거 가능하다. 연장값은 최대절댓값 원리에 의해 원판 내부에 있고, 전사성 때문에 다른 점에서도 같은 값을 갖는다. 이는 국소 개방성과 천공 원판에서의 단사성에 모순이다.",
    "choices": [
      "두 영역 모두 유계이기 때문이다.",
      "제거 가능 특이점과 개방사상 정리가 단사성에 모순을 준다.",
      "천공 원판에는 정칙함수가 없다.",
      "단위원판은 연결되지 않는다."
    ],
    "answerIndex": 1
  },
  {
    "id": "mt30.rudin.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f\\)가 단위원판에서 \\(\\operatorname{Re}w>0\\)으로의 등각 전단사이고 \\(f(0)=2\\), \\(f^{\\prime}(0)>0\\)이다. \\(f^{\\prime\\prime}(0)\\)은? 답은 정수로 입력하라.",
    "why": "\\((f-2)/(f+2)\\)는 원점을 고정하는 원판 자기동형이며 도함수가 양수이므로 항등이다. 따라서 \\(f=2(1+z)/(1-z)=2+4z+4z^2+\\cdots\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "mt30.rudin.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단순연결 영역에서 도함수가 어디서나 0이 아닌 정칙함수는 반드시 단사이다.",
    "why": "\\(e^z\\)는 복소평면에서 도함수가 0이 아니지만 \\(2\\pi i\\) 주기를 갖는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("rca",14,["mt30.rudin.ch14"]);
MA.challenge.registerTopic("mt30.rudin.ch15",[
  {
    "id": "mt30.rudin.ch15.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(z^3\\sin z\\)의 원점 영점 차수는?",
    "why": "\\(\\sin z=z+O(z^3)\\)이므로 차수는 4이다.",
    "choices": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt30.rudin.ch15.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "항등적으로 0이 아닌 정칙함수의 영점이 정의역 내부에 집적될 수 없는 정리는?",
    "why": "항등정리에 따르면 내부 집적점이 있으면 함수는 항등적으로 0이다.",
    "choices": [
      "항등정리",
      "Liouville 정리",
      "Schwarz 보조정리",
      "Riemann 사상 정리"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt30.rudin.ch15.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(|z^3|<8\\)이라는 부등식만으로 \\(z^3-8\\)이 영이 아님을 보장할 수 있는 원은?",
    "why": "보기 중 \\(|z|=3/2\\)에서만 \\(|z|^3<8\\)이므로 역삼각부등식이 적용된다.",
    "choices": [
      "\\(|z|=2\\)",
      "\\(|z|=3\\)",
      "\\(|z|=4\\)",
      "\\(|z|=3/2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "mt30.rudin.ch15.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=(z-1)^3(z+2)^2\\)에 대해 양의 방향 원 \\(|z|=3/2\\)에서 \\((2\\pi i)^{-1}\\int f^{\\prime}/f\\,dz\\)의 값은? 답은 정수로 입력하라.",
    "why": "편각 원리에 의해 내부 영점 1의 중복도 3을 센다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "mt30.rudin.ch15.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=z^2(z+2)\\)의 영점 중 열린 좌반평면에 속하는 영점만 중복도를 포함하여 모두 더하라. 답은 정수로 입력하라.",
    "why": "이중영점 \\(0\\)은 경계에 있으므로 단순영점 \\(-2\\)만 기여한다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "mt30.rudin.ch15.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계이고 항등적으로 0이 아닌 단위원판 정칙함수의 영점열이 될 수 있는 것은? \\(n\\ge2\\)이고 각 영점은 단순하다.",
    "why": "Blaschke 조건 \\(\\sum_n(1-|a_n|)<\\infty\\)이 필요충분하다. 두 번째 열만 원판 내부의 서로 다른 점들로 이루어지고 이 급수가 수렴한다.",
    "choices": [
      "\\(1-1/n\\)",
      "\\(1-1/n^2\\)",
      "\\(1/n\\)",
      "\\(e^{i/n}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt30.rudin.ch15.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "전해석함수 \\(f\\)가 영점이 없고 \\(|f(z)|\\le e^{2|z|+1}\\)을 만족한다. 반드시 성립하는 것은?",
    "why": "Hadamard 인수분해 정리에 의해 성장 차수가 1 이하이고 영점이 없으므로 \\(f=e^{az+b}\\)이다. 상수함수도 포함된다.",
    "choices": [
      "\\(f\\equiv1\\)",
      "\\(f(z)=az+b\\), \\(a\\ne0\\)",
      "\\(f(z)=e^{az+b}\\)",
      "\\(f(z)=e^{z^2}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt30.rudin.ch15.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=e^z-1-z\\)의 원점 Taylor 전개에서 영이 아닌 첫 항을 \\(P(z)\\)라 하자. \\(|z|<1/2\\)에서 \\(f(z)+1/100\\)의 영점 개수를 중복도를 포함하여 구하라. 답은 정수로 입력하라.",
    "why": "\\(P(z)=z^2/2\\)의 경계 절댓값은 \\(1/8\\)이다. \\(n\\ge3\\)이면 \\(n!\\ge6\\)이므로 나머지 항의 절댓값 합은 \\(\\frac16\\sum_{n\\ge3}2^{-n}=1/24\\) 이하이다. 여기에 \\(1/100\\)을 더해도 \\(1/8\\)보다 작으므로 루셰 정리에 의해 영점은 두 개이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "mt30.rudin.ch15.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판에서 정칙함수열 \\(f_n\\)이 콤팩트 집합마다 균등하게 항등적으로 0이 아닌 함수 \\(f\\)로 수렴한다. 모든 \\(f_n\\)이 영점이 없으면 \\(f\\)도 영점이 없다.",
    "why": "Hurwitz 정리이다. 만약 극한에 영점이 있으면 작은 원에서 Rouché 정리를 적용하여 충분히 큰 \\(n\\)에 대해 영점이 존재함을 얻는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("rca",15,["mt30.rudin.ch15"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "mt30.rudin.ch14.q01",
  "mt30.rudin.ch14.q02",
  "mt30.rudin.ch14.q03",
  "mt30.rudin.ch14.q04",
  "mt30.rudin.ch14.q05",
  "mt30.rudin.ch14.q06",
  "mt30.rudin.ch14.q07",
  "mt30.rudin.ch14.q08",
  "mt30.rudin.ch14.q09",
  "mt30.rudin.ch15.q01",
  "mt30.rudin.ch15.q02",
  "mt30.rudin.ch15.q03",
  "mt30.rudin.ch15.q04",
  "mt30.rudin.ch15.q05",
  "mt30.rudin.ch15.q06",
  "mt30.rudin.ch15.q07",
  "mt30.rudin.ch15.q08",
  "mt30.rudin.ch15.q09"
] });
