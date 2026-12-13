// Original bilingual chapter battles for conway.
'use strict';
MA.challenge.registerTopic("cx22.conway.ch01",[
  {
    "id": "cx22.conway.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(z=2-i\\)의 역원은?",
    "why": "켤레를 곱하면 \\(1/z=(2+i)/5\\)이다.",
    "choices": [
      "\\((2-i)/5\\)",
      "\\((2+i)/5\\)",
      "\\(2+i\\)",
      "\\((-2+i)/5\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx22.conway.ch01.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원 전체에서 역원 사상 \\(z\\mapsto 1/z\\)와 일치하는 기하적 변환은?",
    "why": "\\(|z|=1\\)이면 \\(z\\bar z=1\\)이어서 \\(1/z=\\bar z\\)이다. 켤레를 취하는 것은 실수축에 대한 반사이다.",
    "choices": [
      "원점 대칭",
      "허수축 대칭",
      "실수축 대칭",
      "반시계 방향 90도 회전"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx22.conway.ch01.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(z^6=1\\)의 해 중 실수부가 음수인 해의 개수는? 답은 정수로 입력하라.",
    "why": "편각은 \\(k\\pi/3\\)이며 \\(k=2,3,4\\)에서만 실수부가 음수이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx22.conway.ch01.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(|z-1|=|z+3|\\)의 자취는?",
    "why": "두 점의 수직이등분선이므로 \\(\\operatorname{Re}z=-1\\)이다.",
    "choices": [
      "\\(\\operatorname{Re}z=-1\\)",
      "\\(\\operatorname{Re}z=1\\)",
      "\\(\\operatorname{Im}z=-1\\)",
      "\\(|z|=2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx22.conway.ch01.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(z=1+i\\)일 때 \\(|z^8|\\)을 구하라. 답은 정수로 입력하라.",
    "why": "절댓값의 곱셈성으로 \\((\\sqrt2)^8=16\\)이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "cx22.conway.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(w=1/z\\)에서 직선 \\(\\operatorname{Re}z=2\\)의 상은?",
    "why": "\\(w=u+iv\\)라 하면 \\(u/(u^2+v^2)=2\\)이므로 \\((u-1/4)^2+v^2=1/16\\)이다. 역원은 0이 될 수 없으며 나머지 점은 모두 역변환된다.",
    "choices": [
      "\\(|w-1/2|=1/2\\)",
      "\\(|w-1/4|=1/4\\)",
      "\\(\\operatorname{Re}w=1/2\\)",
      "\\(|w-1/4|=1/4,\\ w\\ne0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx22.conway.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(z^{30}=1\\)이고 \\(z^4\\)의 곱셈 위수가 정확히 5인 복소수 \\(z\\)의 개수는? 답은 정수로 입력하라.",
    "why": "\\(d=\\operatorname{ord}(z)\\)는 30의 약수이고 \\(d/\\gcd(d,4)=5\\)이다. 가능한 위수는 5, 10뿐이다. 각각 원시근이 4개이므로 합은 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "cx22.conway.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "0 아닌 복소수 \\(a,b\\)가 \\(|a+b|=|a-b|\\)와 \\(|a+ib|=3|a-ib|\\)를 만족한다. \\(a/b\\)의 가능한 값 전체는?",
    "why": "첫 번째 등식을 제곱하고 빼면 \\(\\operatorname{Re}(a\\bar b)=0\\)이므로 \\(a/b=it\\)인 실수 \\(t\\)가 있다. 두 번째 등식은 \\(|t+1|=3|t-1|\\)이고, 이를 제곱하면 \\((2t-1)(t-2)=0\\)이 된다. 두 근은 모두 원래 등식을 만족한다.",
    "choices": [
      "\\(\\{-2i,-i/2\\}\\)",
      "\\(\\{i/2,2i\\}\\)",
      "\\(\\{-i/2,i/2\\}\\)",
      "\\(\\{1/2,2\\}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx22.conway.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "서로 다른 세 복소수가 한 직선 위에 있고 모두 0이 아니면, 그 역원들도 반드시 한 직선 위에 있다.",
    "why": "반례로 \\(1,1+i,1-i\\)를 택하면 역원은 \\(1,(1-i)/2,(1+i)/2\\)로 일직선 위에 있지 않다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("conway",1,["cx22.conway.ch01"]);
MA.challenge.registerTopic("cx22.conway.ch12",[
  {
    "id": "cx22.conway.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z)=z^2\\)를 열린 단위원판에 제한한 상은?",
    "why": "절댓값은 제곱되며 원판의 모든 점은 원판 안에 제곱근을 갖는다.",
    "choices": [
      "열린 단위원판",
      "닫힌 단위원판",
      "원점을 뺀 열린 단위원판",
      "오른쪽 반원판"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx22.conway.ch12.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "전해석함수 \\(e^z+2\\)의 상은?",
    "why": "지수함수는 모든 0 아닌 복소수를 취하고 0은 취하지 않는다.",
    "choices": [
      "\\(\\mathbb C\\)",
      "\\(\\mathbb C\\setminus\\{0\\}\\)",
      "\\(\\mathbb C\\setminus\\{2\\}\\)",
      "\\(\\{w:\\operatorname{Re}w>2\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx22.conway.ch12.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z)=z^4(z-2)\\)에 대해 원점의 충분히 작은 고정 근방에서 충분히 작은 0 아닌 값 \\(w\\)의 서로 다른 원상 개수는? 답은 정수로 입력하라.",
    "why": "원점의 영점 차수는 4이다. 국소 표준형 \\(f=h^4\\)에서 \\(h\\)는 원점 근방의 쌍정칙 좌표이므로 작은 0 아닌 값마다 서로 다른 원상이 4개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx22.conway.ch12.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=z+1/z\\)를 \\(\\mathbb C\\setminus\\{0\\}\\)에 정의한다. 상은?",
    "why": "임의의 \\(w\\)에 대해 \\(z^2-wz+1=0\\)은 근을 가지며 상수항이 1이므로 근은 0이 아니다.",
    "choices": [
      "\\(\\mathbb C\\setminus\\{0\\}\\)",
      "\\(\\mathbb C\\setminus\\{-2,2\\}\\)",
      "\\(\\mathbb C\\setminus[-2,2]\\)",
      "\\(\\mathbb C\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx22.conway.ch12.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=\\sin z\\)에서 \\(f(z)=0\\)인 점 중 \\(|z|<10\\)인 서로 다른 점의 개수는? 답은 정수로 입력하라.",
    "why": "영점은 \\(k\\pi\\)이며 \\(k=-3,-2,-1,0,1,2,3\\)만 조건을 만족한다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "cx22.conway.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(D\\)가 0을 포함하는 연결 열린집합이고, 비상수 정칙함수 \\(f:D\\to\\mathbb C\\)가 \\(f(0)=0\\)과 \\(\\operatorname{Re}(e^{f(z)})\\ge0\\)을 만족한다. 반드시 성립하는 것은?",
    "why": "\\(e^f\\)는 도함수가 \\(e^f f^{\\\\prime}\\)이므로 비상수이다. 열린사상 정리에 의해 그 상은 닫힌 오른쪽 반평면의 경계와 만나지 않으므로 \\(\\cos(\\operatorname{Im} f)>0\\)이다. \\(0\\)을 포함하는 연결집합 \\(\\operatorname{Im}f(D)\\)는 양의 코사인의 한 성분인 \\((-\\pi/2,\\pi/2)\\) 안에 있다.",
    "choices": [
      "모든 \\(z\\in D\\)에서 \\(\\operatorname{Im} f(z)\\ge0\\)이다.",
      "모든 \\(z\\in D\\)에서 \\(|\\operatorname{Im} f(z)|<\\pi/2\\)이다.",
      "\\(f(D)\\)는 수평 띠 \\(\\{w:|\\operatorname{Im} w|<\\pi/2\\}\\) 전체이다.",
      "모든 \\(z\\in D\\)에서 \\(\\operatorname{Re} f(z)=0\\)이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "cx22.conway.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "전해석함수 \\(f\\)가 \\(e^{f(z)}=e^{3z}\\), \\(f(0)=4\\pi i\\)를 만족한다. \\(f(1)=3+2\\pi i k\\)에서 정수 \\(k\\)를 구하라.",
    "why": "\\(f(z)-3z\\)의 상은 이산집합 \\(2\\pi i\\mathbb Z\\)에 포함된다. 연결성 또는 열린사상 정리로 상수이고 초기값으로 \\(4\\pi i\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx22.conway.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "전해석함수 \\(f\\)에 대해 \\(G(z)=f(z)+1/f(z)\\)가 모든 복소수에서 정칙이며 값 2를 취하지 않는다고 하자. \\(f\\)에 대해 반드시 성립하는 것은?",
    "why": "\\(f\\)의 영점에서는 \\(1/f\\)의 극을 \\(f\\)가 상쇄하지 못하므로 \\(f\\)는 0을 취하지 않는다. 또한 \\(G-2=(f-1)^2/f\\)이므로 \\(f\\)는 1도 취하지 않는다. 소 피카르 정리에 따라 \\(f\\)는 상수이다.",
    "choices": [
      "\\(f\\)는 \\(0\\)을 적어도 한 번 취한다.",
      "\\(f\\)는 차수 1의 다항식이다.",
      "\\(f\\)는 상수이다.",
      "\\(f\\)는 \\(1\\)을 적어도 한 번 취한다."
    ],
    "answerIndex": 2
  },
  {
    "id": "cx22.conway.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결성을 가정하지 않은 열린집합 위에서도, 전체적으로 비상수인 해석함수는 반드시 열린사상이다.",
    "why": "서로소인 두 열린 원판에서 각각 \\(f=0\\)과 \\(f=1\\)로 정의하면 해석적이고 전체적으로 비상수이지만 각 원판의 상은 한 점이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("conway",12,["cx22.conway.ch12"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx22.conway.ch01.q01",
  "cx22.conway.ch01.q02",
  "cx22.conway.ch01.q03",
  "cx22.conway.ch01.q04",
  "cx22.conway.ch01.q05",
  "cx22.conway.ch01.q06",
  "cx22.conway.ch01.q07",
  "cx22.conway.ch01.q08",
  "cx22.conway.ch01.q09",
  "cx22.conway.ch12.q01",
  "cx22.conway.ch12.q02",
  "cx22.conway.ch12.q03",
  "cx22.conway.ch12.q04",
  "cx22.conway.ch12.q05",
  "cx22.conway.ch12.q06",
  "cx22.conway.ch12.q07",
  "cx22.conway.ch12.q08",
  "cx22.conway.ch12.q09"
] });
