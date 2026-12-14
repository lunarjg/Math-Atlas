// Original bilingual chapter battles for marshall.
'use strict';
MA.challenge.registerTopic("cx21.marshall.ch14",[
  {
    "id": "cx21.marshall.ch14.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "좌표 \\(w=1/z\\)에서 미분형식 \\(z^{-3}dz\\)의 표현은?",
    "why": "\\(dz=-w^{-2}dw\\)이므로 \\(-w\\,dw\\)이다.",
    "choices": [
      "\\(w\\,dw\\)",
      "\\(-w\\,dw\\)",
      "\\(-w^{-1}dw\\)",
      "\\(w^3dw\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx21.marshall.ch14.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "곡선 \\(y^2=x-2\\) 위의 점 \\((2,0)\\) 근방에서 국소 좌표가 되는 함수는?",
    "why": "\\(y\\)로 매개화하면 \\(x=2+y^2\\)이다. 나머지 함수는 그 점에서 미분이 0이다.",
    "choices": [
      "\\(x\\)",
      "\\(y^2\\)",
      "\\(y\\)",
      "\\((x-2)^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx21.marshall.ch14.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "덮개 \\(p(z)=z^7\\) (\\(\\mathbb C^*\\)에서 자신으로)의 덮개변환 중 항등변환이 아닌 것은 몇 개인가? 답은 정수로 입력하라.",
    "why": "덮개변환은 \\(z\\mapsto \\zeta z\\), \\(\\zeta^7=1\\)이다. 항등변환을 제외하면 6개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "cx21.marshall.ch14.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 복소 좌표의 전이함수가 \\(w=\\bar z+1\\)이다. 이 전이함수에 대한 판정은?",
    "why": "복소켤레는 반정칙이며 열린집합에서 정칙이 아니므로 이 좌표들은 복소 아틀라스로 양립하지 않는다.",
    "choices": [
      "복소 아틀라스로 양립하지 않는다",
      "정칙 전이함수이다",
      "상수 함수이다",
      "국소적으로 단사이지 않다"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx21.marshall.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "국소 좌표에서 사상 \\(f(t)=3+t^4+t^5\\)의 \\(t=0\\)에서의 분기 지수(국소 차수)는? 답은 정수로 입력하라.",
    "why": "\\(f(t)-3=t^4(1+t)\\)의 영점 차수는 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx21.marshall.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)를 \\(y^2=x(x-1)(x-2)(x-3)(x-4)\\)의 매끄러운 콤팩트 리만 곡면이라 하자. \\(x:X\\to\\mathbb P^1\\)의 분기값 집합은?",
    "why": "다섯 단순근에서 제곱근이 분기한다. 무한대에서 \\(u=1/x\\)를 쓰면 우변의 극점 차수가 5로 홀수이므로 역시 분기한다.",
    "choices": [
      "\\(\\{0,1,2,3,4\\}\\)",
      "\\(\\{\\infty\\}\\)",
      "\\(\\{0,4,\\infty\\}\\)",
      "\\(\\{0,1,2,3,4,\\infty\\}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx21.marshall.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결된 3겹 비분기 덮개의 두 루프에 대한 모노드로미가 \\((12)\\), \\((123)\\)이다. 덮개변환군은?",
    "why": "두 순열은 \\(S_3\\)를 생성한다. 덮개변환은 섬유에서 모노드로미와 가환하며, \\(S_3\\)의 중심은 자명하다. 연결성으로 섬유에서의 작용은 충실하다.",
    "choices": [
      "\\(C_3\\)",
      "자명군",
      "\\(S_3\\)",
      "\\(C_2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx21.marshall.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 2인 콤팩트 리만 곡면 위의 연결된 5겹 정칙 덮개에 분기값이 네 개 있다. 그중 두 분기값 위의 국소 차수는 각각 \\(4,1\\)이고, 나머지 두 분기값 위의 국소 차수는 각각 \\(2,1,1,1\\)이다. 덮는 곡면의 종수를 정수로 입력하라.",
    "why": "국소 차수 \\(e\\)인 점의 분기 기여는 \\(e-1\\)이므로 총 기여는 \\(2(4-1)+2(2-1)=8\\)이다. 리만–후르비츠 공식으로 \\(2g-2=5(2\\cdot 2-2)+8=18\\)이므로 \\(g=10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "cx21.marshall.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "격자 몫 사이의 사상 \\([z]\\mapsto[2iz]\\)는 \\(\\mathbb C/(\\mathbb Z+i\\mathbb Z)\\)에서 \\(\\mathbb C/(\\mathbb Z+2i\\mathbb Z)\\)로 가는 차수 4의 비분기 정칙 덮개이다.",
    "why": "곱셈 \\(2i\\)는 출발 격자를 \\(\\langle-2,2i\\rangle_{\\mathbb Z}\\)로 보내므로 몫 사상이 정의된다. 다만 이 격자의 도착 격자 안 지수는 2이므로 덮개 차수는 4가 아니라 2이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("marshall",14,["cx21.marshall.ch14"]);
MA.challenge.registerTopic("cx21.marshall.ch15",[
  {
    "id": "cx21.marshall.ch15.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb H=\\{\\operatorname{Im}z>0\\}\\)에서 \\(z\\mapsto z+3\\)이 생성하는 군의 몫을 나타내는 함수는?",
    "why": "\\(e^{2\\pi iz/3}\\)의 상은 뚫린 단위원판이고 섬유는 정확히 3의 정수배 평행이동 궤도이다.",
    "choices": [
      "\\(z^3\\)",
      "\\(e^{2\\pi z/3}\\)",
      "\\(e^{2\\pi iz/3}\\)",
      "\\(z+3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx21.marshall.ch15.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb H\\)에서 \\(T(z)=4z\\)가 생성하는 군에 대한 설명은?",
    "why": "비자명한 거듭제곱은 내부 고정점이 없다. 콤팩트 집합에서는 절댓값이 양의 하한과 유한한 상한을 가지므로 유한한 거듭제곱만 교차한다.",
    "choices": [
      "자유롭고 제대로 불연속적으로 작용한다",
      "내부 고정점이 있다",
      "유한군이다",
      "모든 궤도가 조밀하다"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx21.marshall.ch15.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "보편덮개 \\(\\mathbb C\\to\\mathbb C^*\\), \\(p(z)=e^z\\)에서 루프 \\(\\gamma(t)=2e^{-6\\pi it}\\), \\(0\\le t\\le1\\), 의 올림을 \\(\\log 2\\)에서 시작한다. 끝점과 시작점의 차이가 \\(2\\pi i k\\)일 때 정수 \\(k\\)는?",
    "why": "올림은 \\(\\log 2-6\\pi it\\)이므로 \\(k=-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "cx21.marshall.ch15.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb C\\)에서 \\(z\\mapsto z+1\\), \\(z\\mapsto z+\\sqrt2\\)가 생성하는 군의 몫이 자연스러운 덮개 몫이 되지 못하는 이유는?",
    "why": "평행이동량 \\(m+n\\sqrt2\\) 중 0이 아닌 값이 0에 임의로 가까워지므로 제대로 불연속적인 작용이 아니다.",
    "choices": [
      "모든 원소가 고정점을 가진다",
      "군이 비가환이다",
      "생성원이 반정칙이다",
      "작용이 제대로 불연속적이지 않다"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx21.marshall.ch15.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\Lambda=\\mathbb Z+i\\mathbb Z\\), \\(\\Lambda^{\\prime}=\\langle 2,1+3i\\rangle_{\\mathbb Z}\\)라 하자. 자연 덮개 \\(\\mathbb C/\\Lambda^{\\prime}\\to\\mathbb C/\\Lambda\\)의 차수는? 답은 정수로 입력하라.",
    "why": "격자 지수는 기저 행렬의 행렬식 절댓값 \\(|2\\cdot3-0\\cdot1|=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "cx21.marshall.ch15.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\mathbb C\\setminus\\{0,1\\}\\)의 보편덮개는 왜 \\(\\mathbb C\\)일 수 없는가?",
    "why": "복소평면의 정칙 자기동형은 아핀 사상이다. 고정점 없는 비항등 아핀 사상은 평행이동이므로 덮개변환군은 가환이어야 한다. 그러나 \\(\\pi_1(X)\\)는 두 생성원의 비가환 자유군이다.",
    "choices": [
      "복소평면이 콤팩트이므로",
      "덮개변환군의 가환성이 기본군과 모순되므로",
      "복소평면이 단일연결이 아니므로",
      "모든 아핀 사상이 반정칙이므로"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx21.marshall.ch15.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb H\\)를 \\(z\\mapsto e^{2\\pi}z\\)로 생성된 군으로 나눈 몫은 어느 영역과 쌍정칙인가?",
    "why": "\\(0<\\operatorname{Im}\\log z<\\pi\\)인 로그 가지를 취하면 생성원은 실수 방향으로 \\(2\\pi\\)만큼 이동한다. \\(w=e^{i\\log z}\\)는 정확히 궤도를 식별하며 \\(e^{-\\pi}<|w|<1\\)을 얻는다.",
    "choices": [
      "\\(0<|w|<1\\)",
      "\\(\\mathbb C^*\\)",
      "\\(e^{-\\pi}<|w|<1\\)",
      "\\(\\mathbb C\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx21.marshall.ch15.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 3인 닫힌 리만 곡면에서 세 점을 빼서 얻은 곡면을 \\(Y\\)라 하자. 원판 보편덮개의 곡률 \\(-1\\) 푸앵카레 계량을 몫에 내리면 세 끝은 첨점이 된다. 몫의 넓이가 \\(k\\pi\\)일 때 정수 \\(k\\)를 구하라.",
    "why": "첨점인 세 끝을 포함한 유한 넓이 가우스–보네 공식은 \\(-A=2\\pi\\chi(Y)\\)이다. \\(\\chi(Y)=2-2\\cdot3-3=-7\\)이므로 \\(A=14\\pi\\)이다.",
    "written": {
      "type": "integer",
      "expected": "14"
    }
  },
  {
    "id": "cx21.marshall.ch15.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C\\)에서 유계 평면 영역으로 가는 비상수 정칙 사상이 존재하지 않으므로, 유계 평면 영역의 보편덮개는 항상 단위원판과 쌍정칙이다.",
    "why": "리우빌 정리로 평면형을 제외한다. 구면형도 콤팩트 구면에서 비상수 복소값 정칙 함수가 존재하지 않아 제외된다. 균일화 정리로 원판형만 남는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("marshall",15,["cx21.marshall.ch15"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx21.marshall.ch14.q01",
  "cx21.marshall.ch14.q02",
  "cx21.marshall.ch14.q03",
  "cx21.marshall.ch14.q04",
  "cx21.marshall.ch14.q05",
  "cx21.marshall.ch14.q06",
  "cx21.marshall.ch14.q07",
  "cx21.marshall.ch14.q08",
  "cx21.marshall.ch14.q09",
  "cx21.marshall.ch15.q01",
  "cx21.marshall.ch15.q02",
  "cx21.marshall.ch15.q03",
  "cx21.marshall.ch15.q04",
  "cx21.marshall.ch15.q05",
  "cx21.marshall.ch15.q06",
  "cx21.marshall.ch15.q07",
  "cx21.marshall.ch15.q08",
  "cx21.marshall.ch15.q09"
] });
