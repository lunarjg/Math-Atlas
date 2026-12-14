// Original bilingual chapter battles for miranda.
'use strict';
MA.challenge.registerTopic("rs06.miranda.ch01",[
  {
    "id": "rs06.miranda.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소평면 위 두 좌표 \\(u=2z+i\\), \\(v=3z-i\\) 사이의 좌표전환 \\(u\\mapsto v\\)는?",
    "why": "\\(z=(u-i)/2\\)을 \\(v=3z-i\\)에 대입하면 \\(v=(3u-5i)/2\\)이다.",
    "choices": [
      "\\((2u+5i)/3\\)",
      "\\((3u-5i)/2\\)",
      "\\((3u+i)/2\\)",
      "\\((u-i)/2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs06.miranda.ch01.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 복소구조를 가진 원판에서 어느 함수가 원점 근방의 정칙 차트인가?",
    "why": "세제곱과 제곱은 원점 근방에서 단사가 아니고 켤레는 정칙이 아니다. 지수함수는 원점에서 도함수가 1이다.",
    "choices": [
      "\\(z^3\\)",
      "\\(\\bar z\\)",
      "\\(e^z\\)",
      "\\(z^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs06.miranda.ch01.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 콤팩트 리만곡면에서 복소평면으로 가는 정칙 함수에 대해 반드시 성립하는 것은?",
    "why": "절댓값이 최댓값을 가지므로 최대절댓값 원리에 의해 상수이다.",
    "choices": [
      "상수이다.",
      "전사이다.",
      "항상 단사이다.",
      "극점을 가진다."
    ],
    "answerIndex": 0
  },
  {
    "id": "rs06.miranda.ch01.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(w=z+3\\) 좌표에서 \\(f(z)=z^2\\)를 나타낼 때 \\(w\\)의 일차항 계수는? 답은 정수로 입력하라.",
    "why": "\\((w-3)^2=w^2-6w+9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-6"
    }
  },
  {
    "id": "rs06.miranda.ch01.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "서로 겹치는 두 차트의 전이가 정칙 쌍정칙이면 그 전이의 도함수는 어디서도 0이 아니다.",
    "why": "역함수와의 합성에 연쇄법칙을 적용하면 도함수의 곱이 1이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs06.miranda.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 복소평면을 원점 이외에서 항등사상으로 붙인다. 결과에 대한 옳은 판정은?",
    "why": "전이는 정칙이지만 두 원점의 모든 근방이 만나므로 하우스도르프가 아니다.",
    "choices": [
      "비연결이다.",
      "전이가 비정칙이다.",
      "콤팩트 리만곡면이다.",
      "하우스도르프 조건이 실패한다."
    ],
    "answerIndex": 3
  },
  {
    "id": "rs06.miranda.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 복소평면에서 \\(u=z+\\bar z/2\\)를 전역 실좌표로 사용한다. 표준 차트와의 관계는?",
    "why": "실좌표로는 \\((x,y)\\mapsto(3x/2,y/2)\\)이므로 방향을 보존하는 미분동형이지만 켤레항 때문에 정칙이 아니다.",
    "choices": [
      "방향을 뒤집는 쌍정칙 전이",
      "방향을 보존하지만 정칙이 아닌 전이",
      "표준 구조와 호환되는 정칙 전이",
      "실좌표로도 단사가 아닌 전이"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs06.miranda.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점 근방에서 \\(f(z)=z^4(1+z)\\), \\(w=z(1+z)^{1/4}\\) (원점에서 근의 값 1)이다. \\(f\\)의 0에서의 국소 차수와 \\(df/dw\\)의 영점 차수의 합은? 답은 정수로 입력하라.",
    "why": "\\(w'(0)=1\\)이고 \\(f=w^4\\)이므로 차수는 각각 4와 3이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "rs06.miranda.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "반지름 2인 두 원판을 \\(w=1/z\\)로 겹치는 부분에서 붙여 얻는 구면에서 \\(f=z^3+z^{-2}\\)의 모든 극점 차수의 합에 음수를 붙인 값은? 답은 정수로 입력하라.",
    "why": "원점에서 2차 극점, 다른 차트의 원점에서 \\(w^{-3}+w^2\\)로 3차 극점이다. 다른 극점은 없다.",
    "written": {
      "type": "integer",
      "expected": "-5"
    }
  }
]);
MA.challenge.assignTopics("miranda",1,["rs06.miranda.ch01"]);
MA.challenge.registerTopic("rs06.miranda.ch03",[
  {
    "id": "rs06.miranda.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb C/(\\mathbb Z+i\\mathbb Z)\\)에서 \\(z\\)와 같은 점을 나타내는 것은?",
    "why": "차이가 격자에 속하는 것은 정수 실수부와 허수부를 가진 경우뿐이다.",
    "choices": [
      "\\(z+1/2\\)",
      "\\(z+i/3\\)",
      "\\(z-2+i\\)",
      "\\(z+(1+i)/2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs06.miranda.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "곡선 \\(y^2=x+2\\)의 점 \\((-2,0)\\)에서 국소 정칙 좌표는?",
    "why": "\\(x=y^2-2\\)로 표현되므로 y가 좌표이고 나머지는 원점에서 미분이 0이다.",
    "choices": [
      "\\(y\\)",
      "\\(x\\)",
      "\\(y^2\\)",
      "\\(y^3\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs06.miranda.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(xy=1\\)인 복소 아핀 곡면과 쌍정칙인 공간은?",
    "why": "x로 사영하면 역함수는 \\(x\\mapsto(x,1/x)\\)이다.",
    "choices": [
      "복소평면",
      "리만구면",
      "단위원판",
      "원점을 뺀 복소평면"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs06.miranda.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(y^2=x^5-1\\)에서 \\(y=0\\)인 아핀 점의 개수는? 답은 정수로 입력하라.",
    "why": "5개의 서로 다른 5제곱근이 각각 한 점을 준다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "rs06.miranda.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(z\\mapsto 2z\\)는 정사각 격자 토러스에서 단사인 자기 사상을 유도한다.",
    "why": "격자를 보존하지만 0과 1/2의 서로 다른 동치류가 같은 점으로 간다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs06.miranda.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "아핀 곡선 \\(y^2=x^2(x+1)\\)의 원점에 대한 올바른 설명은?",
    "why": "원점 근방에서 \\(y=\\pm x\\sqrt{1+x}\\)로 두 가지가 만나므로 원래 곡선은 그 점에서 위상적 원판이 아니다.",
    "choices": [
      "기울기가 수직인 매끄러운 한 가지이다.",
      "서로 다른 두 정칙 가지가 만난다.",
      "고립점이다.",
      "x 사영이 원점 근방에서 쌍정칙이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "rs06.miranda.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\mathbb C/(2i\\mathbb Z)\\) 위에서 식 \\([z]\\mapsto e^{az}\\)가 잘 정의된 정칙함수를 주는 \\(a\\)의 필요충분조건은?",
    "why": "대표원을 \\(2i\\)만큼 바꿨을 때 함수값의 비가 \\(e^{2ia}\\)이다. 이것이 \\(1\\)일 필요충분조건은 \\(2ia\\in2\\pi i\\mathbb Z\\), 즉 \\(a\\in\\pi\\mathbb Z\\)이다.",
    "choices": [
      "\\(a\\in\\mathbb Z\\)",
      "\\(a\\in i\\pi\\mathbb Z\\)",
      "\\(a\\in\\pi\\mathbb Z\\)",
      "\\(a\\in(\\pi/2)\\mathbb Z\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs06.miranda.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정사각 격자 토러스에서 \\(z\\mapsto(3+2i)z\\)가 유도하는 사상의 한 점 위 원상 개수는? 답은 정수로 입력하라.",
    "why": "격자 위 행렬은 \\(\\begin{pmatrix}3&-2\\\\2&3\\end{pmatrix}\\)이고 지표는 행렬식의 절댓값 13이다. 비영 도함수로 분기하지 않는다.",
    "written": {
      "type": "integer",
      "expected": "13"
    }
  },
  {
    "id": "rs06.miranda.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "곡선 \\(y^3=x^4(1+x)\\)의 원점 근방 정규화에서 함수 \\(y^3-x^4+x^2y^2\\)의 소멸 차수는? 답은 정수로 입력하라.",
    "why": "정규화 매개변수로 \\(x=t^3\\), \\(y=t^4(1+t^3)^{1/3}\\)를 쓰고, 세제곱근은 \\(t=0\\)에서 \\(1\\)인 가지를 택한다. 곡선 방정식으로 앞 두 항의 차는 \\(x^5=t^{15}\\)이다. 나머지 항은 \\(t^{14}(1+t^3)^{2/3}\\)이며 괄호의 인자는 단원이므로 전체 소멸 차수는 \\(14\\)이다.",
    "written": {
      "type": "integer",
      "expected": "14"
    }
  }
]);
MA.challenge.assignTopics("miranda",3,["rs06.miranda.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rs06.miranda.ch01.q01",
  "rs06.miranda.ch01.q02",
  "rs06.miranda.ch01.q03",
  "rs06.miranda.ch01.q04",
  "rs06.miranda.ch01.q05",
  "rs06.miranda.ch01.q06",
  "rs06.miranda.ch01.q07",
  "rs06.miranda.ch01.q08",
  "rs06.miranda.ch01.q09",
  "rs06.miranda.ch03.q01",
  "rs06.miranda.ch03.q02",
  "rs06.miranda.ch03.q03",
  "rs06.miranda.ch03.q04",
  "rs06.miranda.ch03.q05",
  "rs06.miranda.ch03.q06",
  "rs06.miranda.ch03.q07",
  "rs06.miranda.ch03.q08",
  "rs06.miranda.ch03.q09"
] });
