// Original bilingual chapter battles for marshall.
'use strict';
MA.challenge.registerTopic("complex-marshall-03.ch12",[
  {
    "id": "complex-marshall-03.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원판에서 정사각형 내부로의 등각 전단사 \\(f\\)에 대해 경계 확장에 관한 옳은 설명은?",
    "why": "정사각형 경계는 Jordan 곡선이므로 Carathéodory 정리에 의해 폐포 사이의 위상동형으로 확장된다.",
    "choices": [
      "꼭짓점에서는 연속 확장이 불가능하다.",
      "폐포 사이의 위상동형으로 확장된다.",
      "모든 경계점이 한 점으로 간다.",
      "경계 확장은 반드시 미분동형이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "complex-marshall-03.ch12.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원판에서 Jordan 영역으로의 등각 전단사가 경계점 \\(1,i,-1\\)을 각각 \\(A,B,C\\)로 보낸다. 양의 경계 방향에서 가능한 순서는?",
    "why": "정칙 등각사상은 방향을 보존하며 경계 위상동형도 양의 순환 순서를 보존한다.",
    "choices": [
      "A,B,C",
      "A,C,B",
      "두 순서 모두 가능",
      "세 점이 일치해야 한다"
    ],
    "answerIndex": 0
  },
  {
    "id": "complex-marshall-03.ch12.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원판에서 유계 Jordan 영역으로의 등각 전단사 \\(f\\)와 내부점 \\(w\\)가 주어진다. 양의 방향으로 한 바퀴 도는 단위원의 경계상 \\(f(e^{it})\\)의 \\(w\\)에 대한 감김수는? 답은 정수로 입력하라.",
    "why": "경계 확장은 양의 방향의 Jordan 곡선을 한 번 매개화하므로 내부점에 대한 감김수는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "complex-marshall-03.ch12.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유계 조르당 영역 \\(\\Omega\\)에서 단위원판으로 가는 등각 전단사 두 개가 \\(\\partial\\Omega\\) 위의 경계값에서 일치하면 \\(\\Omega\\)에서도 일치한다.",
    "why": "Carathéodory 정리로 두 사상은 폐포까지 연속이다. 두 사상의 차는 경계에서 0이므로 최대절댓값 원리에 의해 내부에서도 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "complex-marshall-03.ch12.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "같은 유계 Jordan 영역으로 가는 두 등각 전단사 \\(f,g\\)가 \\(f(0)=g(0)\\)을 만족한다. 두 사상이 같음을 보장하는 추가 조건은?",
    "why": "\\(g^{-1}\\circ f\\)는 원점을 고정하는 원판 자기동형이므로 회전이다. 도함수의 편각이 같으면 회전 인자가 1이다.",
    "choices": [
      "\\(|f'(0)|=|g'(0)|\\)",
      "두 사상 모두 경계에서 연속",
      "\\(f'(0)/g'(0)>0\\)",
      "두 사상의 상의 넓이가 같다"
    ],
    "answerIndex": 2
  },
  {
    "id": "complex-marshall-03.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "영역 \\(\\Omega=\\mathbb D\\setminus[0,1)\\)으로의 Riemann 사상에 대해 옳은 것은?",
    "why": "경계는 국소 연결이므로 연속 확장이 존재한다. 그러나 경계가 Jordan 곡선이 아니므로 폐포 사이의 위상동형은 불가능하다.",
    "choices": [
      "영역이 단일연결이 아니다.",
      "경계 확장은 위상동형이다.",
      "연속 경계 확장이 존재하지 않는다.",
      "연속 경계 확장은 존재하지만 일대일이 아니다."
    ],
    "answerIndex": 3
  },
  {
    "id": "complex-marshall-03.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계 조르당 영역의 경계에 서로 다른 네 점 \\(A_1,A_2,A_3,A_4\\)가 양의 순서로 놓여 있다. \\(1,i,-1,-i\\)를 이 네 점에 전단사로 대응시키는 24가지 중 양의 순환 순서를 보존하는 대응의 개수를 정수로 입력하라. 실제 등각 전단사로 실현되는지는 묻지 않는다.",
    "why": "첫 점의 상을 네 가지로 고르면 나머지 상은 순환 순서에 의해 강제된다. 따라서 4개이며, 순서 보존은 네 점의 등각 실현을 보장하지 않는다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "complex-marshall-03.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원판 자기동형 \\(h\\)가 경계에서 \\(1,i,-1\\)을 각각 \\(1,i,-1\\)로 보낸다. 추가로 \\(h(-i)=e^{5\\pi i/3}\\)를 요구하면?",
    "why": "원판 자기동형은 Möbius 변환이며 서로 다른 세 점을 고정하면 항등이다. 따라서 네 번째 조건은 불가능하다.",
    "choices": [
      "정확히 두 해가 있다.",
      "해가 없다.",
      "항등사상이 해이다.",
      "무한히 많은 해가 있다."
    ],
    "answerIndex": 1
  },
  {
    "id": "complex-marshall-03.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계 조르당 영역 \\(\\Omega\\)의 서로 다른 경계점 \\(A,B\\)에 대해 \\(f(1)=A\\), \\(f(-1)=B\\)를 만족하는 등각 전단사 \\(f:\\mathbb D\\to\\Omega\\)를 생각하자. 가능한 \\(f(0)\\) 전체가 이루는 집합의 실차원을 정수로 입력하라.",
    "why": "하나의 사상 \\(f_0\\)를 고르면 모든 해는 \\(f_0\\circ h\\)이고, \\(h\\)는 경계의 \\(\\pm1\\)을 각각 고정한다. 그런 자기동형의 형태는 \\(h(z)=(z+t)/(1+tz)\\), \\(-1<t<1\\)이고, 가능한 값은 \\(f_0((-1,1))\\)이라는 실차원 1의 매끄러운 곡선을 이룬다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("marshall",12,["complex-marshall-03.ch12"]);
MA.challenge.registerTopic("complex-marshall-03.ch16",[
  {
    "id": "complex-marshall-03.ch16.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "국소좌표 \\(z\\)에서 \\(f(z)=z^{-3}(1+z)\\), \\(g(z)=z^5\\)이다. 원점에서 \\(fg\\)의 차수는?",
    "why": "차수는 곱에서 더해져 \\(-3+5=2\\)이다.",
    "choices": [
      "-8",
      "-2",
      "2",
      "8"
    ],
    "answerIndex": 2
  },
  {
    "id": "complex-marshall-03.ch16.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "리만 구면에서 \\(f(z)=(z^4-1)/(z^2-1)\\)을 유리형 함수로 본다. 무한대에서의 차수(극은 음수)는? 답은 정수로 입력하라.",
    "why": "약분하면 \\(z^2+1\\)이고 무한대의 좌표 \\(w=1/z\\)에서 \\(w^{-2}(1+w^2)\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "complex-marshall-03.ch16.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "콤팩트 연결 리만 곡면 위의 비상수 유리형 함수가 차수 2와 3인 극을 각각 하나씩 갖고 다른 극은 없다. 구면으로의 사상 차수는?",
    "why": "무한대의 원상에서 국소 사상 차수의 합은 극의 차수 합인 5이다.",
    "choices": [
      "2",
      "3",
      "5",
      "6"
    ],
    "answerIndex": 2
  },
  {
    "id": "complex-marshall-03.ch16.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 연결 리만 곡면 위에서 영점도 극도 없는 유리형 함수는 상수이다.",
    "why": "극이 없으므로 전역 정칙이며 최대절댓값 원리에 의해 상수이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "complex-marshall-03.ch16.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "서로 다른 점 \\(P,Q\\)에 대해 \\(\\operatorname{div}(f)=2P-2Q\\)이다. \\(1/f^3\\)의 배수자는?",
    "why": "역수는 배수자의 부호를 바꾸고 세제곱은 계수를 3배 하므로 \\(6Q-6P\\)이다.",
    "choices": [
      "\\(2Q-2P\\)",
      "\\(6P-6Q\\)",
      "\\(3Q-3P\\)",
      "\\(6Q-6P\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "complex-marshall-03.ch16.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 1인 콤팩트 연결 리만 곡면에서 서로 다른 점 \\(P,Q\\)에 대해 배수자 \\(P-Q\\)를 갖는 유리형 함수가 존재하는가?",
    "why": "존재하면 극이 단순극 하나이므로 사상 차수가 1이다. 차수 1인 정칙 사상은 쌍정칙이므로 구면과 종수가 같아야 한다. 모순이다.",
    "choices": [
      "항상 존재한다.",
      "존재하지 않는다.",
      "P와 Q가 충분히 가까우면 존재한다.",
      "상수 함수로 실현된다."
    ],
    "answerIndex": 1
  },
  {
    "id": "complex-marshall-03.ch16.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 2인 콤팩트 연결 리만 곡면에서 구면으로의 차수 3인 정칙 사상이 있다. 한 점의 국소 사상 차수가 3이고 다른 모든 분기점의 국소 사상 차수는 2이다. 국소 사상 차수가 2인 점은 몇 개인가? 답은 정수로 입력하라.",
    "why": "Riemann–Hurwitz 공식에 의해 총 분기 기여는 \\(2\\cdot2-2+2\\cdot3=8\\)이다. 차수 3인 점의 기여 2를 빼면 6이며 나머지는 각각 1을 기여한다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "complex-marshall-03.ch16.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 연결 리만 곡면 위의 영이 아닌 유리형 함수 \\(f,g\\)가 같은 배수자를 가지며 어떤 점 \\(P\\)에서 \\(f(P)=g(P)=2\\)이다. 옳은 결론은?",
    "why": "비율 \\(f/g\\)는 모든 점에서 차수가 0이므로 정칙이고 영점이 없다. 콤팩트성으로 상수이며 P에서 1이므로 항등적으로 1이다.",
    "choices": [
      "\\(f=g\\)",
      "\\(f=-g\\)",
      "\\(f=2g\\)",
      "서로 다른 함수일 수 있다."
    ],
    "answerIndex": 0
  },
  {
    "id": "complex-marshall-03.ch16.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 연결 리만 곡면 위의 차수 7인 유리형 함수 \\(f\\)에 대해 값 0의 원상은 국소 차수 3,2,2인 세 점이다. \\(h=1/f^2\\)의 무한대 원상에서 국소 차수에서 1을 뺀 값들의 합은? 답은 정수로 입력하라.",
    "why": "극은 정확히 f의 영점이며 극의 차수는 각각 6,4,4이다. 따라서 합은 \\((6-1)+(4-1)+(4-1)=11\\)이다.",
    "written": {
      "type": "integer",
      "expected": "11"
    }
  }
]);
MA.challenge.assignTopics("marshall",16,["complex-marshall-03.ch16"]);
