// Original bilingual chapter battles for brown-churchill.
'use strict';
MA.challenge.registerTopic("cx40.brown.ch01",[
  {
    "id": "cx40.brown.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\((2-i)(1+3i)\\)의 값은?",
    "why": "전개하면 \\(2+6i-i+3=5+5i\\)이다.",
    "choices": [
      "\\(5-5i\\)",
      "\\(5+5i\\)",
      "\\(-1+5i\\)",
      "\\(2+6i\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx40.brown.ch01.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(|z-2i|=|z+4|\\)의 자취는?",
    "why": "\\(z=x+iy\\)로 놓고 제곱하면 \\(-4y+4=8x+16\\), 즉 \\(2x+y=-3\\)이다.",
    "choices": [
      "\\(x+2y=3\\)",
      "\\(2x-y=-3\\)",
      "\\(2x+y=-3\\)",
      "\\(x^2+y^2=4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx40.brown.ch01.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(z\\mapsto i\\bar z\\)가 나타내는 기하 변환은?",
    "why": "\\(x+iy\\mapsto y+ix\\)이므로 직선 \\(y=x\\)에 대한 반사이다.",
    "choices": [
      "직선 \\(y=x\\)에 대한 반사",
      "원점 중심 90도 회전",
      "실축 반사",
      "원점 반사"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx40.brown.ch01.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(z=3-4i\\)일 때 \\(z\\bar z\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(3^2+4^2=25\\)이다.",
    "written": {
      "type": "integer",
      "expected": "25"
    }
  },
  {
    "id": "cx40.brown.ch01.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\((1+i)^6\\)의 허수부를 구하라. 답은 정수로 입력하라.",
    "why": "\\((1+i)^2=2i\\)이므로 세제곱은 \\(-8i\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-8"
    }
  },
  {
    "id": "cx40.brown.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(z\\)가 원 \\(|z-(1+i)|=2\\) 위를 움직일 때 \\(\\operatorname{Re}((1-i)z)\\)의 최댓값은?",
    "why": "\\(z=1+i+\\xi\\), \\(|\\xi|=2\\)로 두면 \\(\\operatorname{Re}((1-i)z)=2+\\operatorname{Re}((1-i)\\xi)\\le 2+2\\sqrt2\\)이다. \\(\\xi=\\sqrt2(1+i)\\)일 때 등호가 성립한다.",
    "choices": [
      "\\(2\\sqrt2\\)",
      "\\(4\\)",
      "\\(2+\\sqrt2\\)",
      "\\(2+2\\sqrt2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx40.brown.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(z\\ne0\\)이고 \\(z+1/z\\)가 실수이다. 가능한 모든 \\(z\\)의 집합은?",
    "why": "허수부는 \\(y(1-1/|z|^2)\\)이다. 따라서 실축에서 원점을 뺀 집합과 단위원의 합집합이다.",
    "choices": [
      "단위원만",
      "원점을 제외한 실축과 단위원의 합집합",
      "허축만",
      "원점을 제외한 실축만"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx40.brown.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(z^4=-16\\)의 네 근 중 실수부가 양수인 근들의 곱의 실수부를 구하라. 답은 정수로 입력하라.",
    "why": "해당 근은 \\(2e^{i\\pi/4},2e^{-i\\pi/4}\\)이며 곱은 \\(4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx40.brown.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "서로 다른 복소수 \\(a,b,c\\)가 \\(a+b+c=0\\)과 \\(|a|=|b|=|c|\\)를 만족하면, 세 점은 정삼각형을 이룬다.",
    "why": "공통 절댓값을 \\(r>0\\)이라 하자. \\(|a+b|=|c|=r\\)이므로 제곱을 전개하면 \\(\\operatorname{Re}(a\\bar b)=-r^2/2\\)이고 따라서 \\(|a-b|^2=3r^2\\)이다. 나머지 두 변에도 같은 계산을 적용할 수 있다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("brown-churchill",1,["cx40.brown.ch01"]);
MA.challenge.registerTopic("cx40.brown.ch03",[
  {
    "id": "cx40.brown.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(e^{2+3i}\\)의 절댓값은?",
    "why": "\\(|e^{x+iy}|=e^x\\)이다.",
    "choices": [
      "\\(e^3\\)",
      "\\(1\\)",
      "\\(e^2\\)",
      "\\(e^5\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx40.brown.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "주편각을 \\((-\\pi,\\pi)\\)로 택할 때 \\(\\operatorname{Log}(-1-i)\\)는?",
    "why": "절댓값은 \\(\\sqrt2\\), 주편각은 \\(-3\\pi/4\\)이다.",
    "choices": [
      "\\(\\tfrac12\\ln2-3\\pi i/4\\)",
      "\\(\\ln2+3\\pi i/4\\)",
      "\\(\\tfrac12\\ln2+5\\pi i/4\\)",
      "\\(-3\\pi i/4\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx40.brown.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\sin(iy)\\)의 값은? 단 \\(y\\in\\mathbb R\\).",
    "why": "지수 정의에서 \\((e^{-y}-e^y)/(2i)=i\\sinh y\\)이다.",
    "choices": [
      "\\(\\sinh y\\)",
      "\\(-i\\sinh y\\)",
      "\\(i\\cosh y\\)",
      "\\(i\\sinh y\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx40.brown.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(i^i\\)의 주값을 \\(\\exp(i\\operatorname{Log}i)\\)로 정의한다. 이 주값에 대해 \\((2/\\pi)\\ln|i^i|\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(\\operatorname{Log}i=i\\pi/2\\)이므로 주값은 \\(e^{-\\pi/2}\\)이다. 절댓값의 실수 로그에 \\(2/\\pi\\)를 곱하면 \\(-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "cx40.brown.ch03.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\operatorname{Log}(e^{-7})\\)의 실수부를 구하라. 주로그를 사용한다. 답은 정수로 입력하라.",
    "why": "양의 실수에서 주로그는 실수 로그와 같으므로 \\(-7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-7"
    }
  },
  {
    "id": "cx40.brown.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(D=\\mathbb C\\setminus(-\\infty,0]\\)에서 주로그를 사용한다. \\(z,w,zw\\in D\\)일 때 \\(\\operatorname{Log}(zw)=\\operatorname{Log}z+\\operatorname{Log}w\\)의 필요충분조건은?",
    "why": "실수부는 항상 일치한다. 편각의 합이 주편각 범위에 있을 때에만 보정 \\(2\\pi i\\)가 필요 없다.",
    "choices": [
      "\\(|zw|<1\\)",
      "\\(-\\pi<\\operatorname{Arg}z+\\operatorname{Arg}w<\\pi\\)",
      "\\(\\operatorname{Arg}z=\\operatorname{Arg}w\\)",
      "\\(\\operatorname{Re}(zw)>0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx40.brown.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\{z:1<|z|<3\\}\\)에서 연속 함수 \\(L\\)이 \\(e^{L(z)}=z^2\\)를 만족할 수 있는가?",
    "why": "\\(z=2e^{it}\\)에서 \\(\\operatorname{Im}L(z)-2t\\)는 연속인 \\(2\\pi\\mathbb Z\\) 값 함수이므로 상수이다. 한 바퀴 후 허수부가 \\(4\\pi\\) 증가해야 하므로 모순이다.",
    "choices": [
      "가능, 제곱이므로",
      "가능, 원점이 영역 밖이므로",
      "불가능, 원을 한 바퀴 돌면 로그의 허수부가 변하므로",
      "불가능, 지수함수가 0이 되므로"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx40.brown.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "한쪽 경계만 포함하는 세로 띠 \\(-\\pi<\\operatorname{Re}z\\le 2\\pi\\)에서 \\(\\cos z=5/4\\)의 해 개수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(w=e^{iz}\\)로 두면 \\(2w^2-5w+2=0\\)이므로 \\(w=2\\) 또는 \\(w=1/2\\)이다. 둘 다 양의 실수이므로 \\(\\operatorname{Re}z\\in2\\pi\\mathbb Z\\)이고 주어진 띠에서는 \\(0\\)과 \\(2\\pi\\)만 가능하다. 각 실수부에 허수부 \\(\\pm\\ln 2\\)가 대응하므로 해는 총 \\(4\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx40.brown.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\sin z\\)가 실수이고 \\(|\\sin z|<1\\)이면 \\(z\\)는 실수이다.",
    "why": "\\(z=x+iy\\)로 쓰면 \\(\\sin z\\)의 허수부는 \\(\\cos x\\,\\sinh y\\)이다. \\(y\\ne0\\)이라면 \\(\\sin z\\)가 실수라는 조건으로부터 \\(\\cos x=0\\)이고, 따라서 \\(|\\sin z|=\\cosh y>1\\)이 되어 모순이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("brown-churchill",3,["cx40.brown.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx40.brown.ch01.q01",
  "cx40.brown.ch01.q02",
  "cx40.brown.ch01.q03",
  "cx40.brown.ch01.q04",
  "cx40.brown.ch01.q05",
  "cx40.brown.ch01.q06",
  "cx40.brown.ch01.q07",
  "cx40.brown.ch01.q08",
  "cx40.brown.ch01.q09",
  "cx40.brown.ch03.q01",
  "cx40.brown.ch03.q02",
  "cx40.brown.ch03.q03",
  "cx40.brown.ch03.q04",
  "cx40.brown.ch03.q05",
  "cx40.brown.ch03.q06",
  "cx40.brown.ch03.q07",
  "cx40.brown.ch03.q08",
  "cx40.brown.ch03.q09"
] });
