// Original bilingual chapter battles for coddington-levinson.
'use strict';
MA.challenge.registerTopic("od06.coddington.ch09",[
  {
    "id": "od06.coddington.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(L=-d^2/dx^2\\)를 \\((0,\\infty)\\)의 비가중 \\(L^2\\)에서 생각하자. 무한대 끝점의 분류는?",
    "why": "영에너지 해 \\(1,x\\)는 모두 무한대 근방에서 제곱적분 가능하지 않으므로 극한원일 수 없다.",
    "choices": [
      "극한원",
      "극한점",
      "정칙",
      "분류 불가능"
    ],
    "answerIndex": 1
  },
  {
    "id": "od06.coddington.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(L=-d^2/dx^2+2/x^2\\)의 영에너지 해 중 원점 근방에서 제곱적분 가능한 것은?",
    "why": "지표방정식은 \\(r(r-1)=2\\)이고 근은 2와 -1이다. 양의 근만 제곱적분 가능하다.",
    "choices": [
      "\\(x^{-1}\\)",
      "\\(1+x^{-1}\\)",
      "\\(x^2\\)",
      "\\(x^2+x^{-1}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "od06.coddington.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "반직선의 자유 연산자 \\(-d^2/dx^2\\)에 경계조건 \\(u(0)=0\\)을 부과한다. 스펙트럼은?",
    "why": "사인 변환으로 연산자는 \\(k^2\\)의 곱셈 연산자와 유니터리 동치이다.",
    "choices": [
      "\\([0,\\infty)\\)",
      "\\(\\mathbb R\\)",
      "\\(\\{0\\}\\)",
      "\\(( -\\infty,0]\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "od06.coddington.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "반직선에서 \\(-u''=\\lambda u\\), \\(u'(0)=-3u(0)\\)인 자기수반 문제의 음의 고유값을 구하라. 답은 정수로 입력하라.",
    "why": "감쇠해 \\(e^{-kx}\\)에 경계조건을 대입하면 \\(k=3\\), 따라서 \\(\\lambda=-9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-9"
    }
  },
  {
    "id": "od06.coddington.ch09.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "특이 끝점은 반드시 극한점이다.",
    "why": "비가중 미분 표현 \\(-(xu')'\\)에서 원점은 특이하며 영에너지 해 \\(1,\\log x\\)가 모두 원점 근방에서 제곱적분 가능하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "od06.coddington.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(L=-d^2/dx^2-1/(4x^2)\\)를 반직선에서 생각하자. 원점의 영에너지 해와 자기수반 경계조건에 대한 옳은 설명은?",
    "why": "중근 \\(r=1/2\\)에서 두 해 \\(\\sqrt{x},\\sqrt{x}\\log x\\)가 나오며 둘 다 원점 근방에서 제곱적분 가능하다. 극한원이므로 원점에 하나의 자기수반 경계조건이 필요하다.",
    "choices": [
      "두 해 모두 제곱적분 불가능하다.",
      "로그 해만 제곱적분 가능하다.",
      "극한점이므로 조건이 필요 없다.",
      "두 해 모두 제곱적분 가능하며 조건 하나가 필요하다."
    ],
    "answerIndex": 3
  },
  {
    "id": "od06.coddington.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "반직선 문제 \\(-u''+Vu\\)에서 유계 실수 퍼텐셜이 \\(V\\ge4\\)이고 \\(u'(0)=-2u(0)\\)이다. 반드시 성립하는 것은?",
    "why": "이차형식은 \\(\\int_0^\\infty (|u'+2u|^2+(V-4)|u|^2)\\,dx\\)로 음이 아니다. \\(V=4\\)이면 \\(e^{-2x}\\)가 영 고유함수이며 \\(V=5\\)이면 스펙트럼은 1 이상이다.",
    "choices": [
      "음의 고윳값이 있다.",
      "스펙트럼은 음이 아니다.",
      "영이 반드시 고윳값이다.",
      "영이 반드시 스펙트럼 밖에 있다."
    ],
    "answerIndex": 1
  },
  {
    "id": "od06.coddington.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(L=-(x^2u')'\\)를 \\((0,1)\\)의 비가중 공간에서 생각하자. \\(Lu=-6u\\)의 원점 근방 제곱적분 가능 해가 \\(x^r\\) 꼴일 때 정수 \\(r\\)을 구하라.",
    "why": "\\(r(r+1)=6\\)의 근은 2와 -3이다. 적분 조건 \\(2r>-1\\)은 2만 허용한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "od06.coddington.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R\\setminus\\{0\\}\\)에서 \\(-d^2/dx^2\\)를 정의한 최소 연산자(초기 정의역은 콤팩트 지지 매끄러운 함수)의 결핍지수 \\(n_++n_-\\)를 구하라. 답은 정수로 입력하라.",
    "why": "각 반직선에서 비실수 에너지마다 무한대에서 감쇠하는 해가 하나이며 원점 근방에서는 적분 가능하다. 따라서 각 결핍지수는 2이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("coddington-levinson",9,["od06.coddington.ch09"]);
MA.challenge.registerTopic("od06.coddington.ch10",[
  {
    "id": "od06.coddington.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(d^4/dx^4\\)의 형식적 수반은?",
    "why": "네 번 부분적분하면 부호가 \\((-1)^4=1\\)이다.",
    "choices": [
      "\\(-d^4/dx^4\\)",
      "\\(d^3/dx^3\\)",
      "\\(d^4/dx^4\\)",
      "\\(-d^2/dx^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "od06.coddington.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "비가중 복소 \\(L^2\\)에서 \\(xD\\)의 형식적 수반은? \\(D=d/dx\\)이다.",
    "why": "부분적분하면 수반의 작용은 \\(-D(xu)=-xu^{\\prime}-u\\)이다.",
    "choices": [
      "\\(-xD-I\\)",
      "\\(-xD\\)",
      "\\(xD+I\\)",
      "\\(xD-I\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "od06.coddington.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수축에서 Fourier 변환으로 정의한 자기수반 연산자 \\(D^4\\)의 스펙트럼은?",
    "why": "Fourier 기호는 \\(\\xi^4\\)이며 그 본질적 치역은 음이 아닌 실수 전체이다.",
    "choices": [
      "\\(\\mathbb R\\)",
      "\\(( -\\infty,0]\\)",
      "\\(\\{0\\}\\)",
      "\\([0,\\infty)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "od06.coddington.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "반직선에서 \\(u^{(6)}=u\\)의 복소 해 공간 중 제곱적분 가능한 부분공간의 차원을 구하라. 답은 정수로 입력하라.",
    "why": "6차 단위근 중 실수부가 음인 근은 편각 \\(2\\pi/3,\\pi,4\\pi/3\\)의 세 근이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "od06.coddington.ch10.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "형식적 자기수반성만으로 임의의 조밀한 정의역에서 연산자의 자기수반성이 보장된다.",
    "why": "반직선에서 \\(D^4\\)의 콤팩트 지지 매끄러운 함수 정의역은 대칭이지만 수반 정의역보다 작다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "od06.coddington.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "반직선에서 \\(D^4\\)의 최대 정의역을 \\(H^4(0,\\infty)\\)로 둔다. 다음 중 자기수반 실현을 주는 원점 조건은?",
    "why": "경계 형식은 \\(u'''\\bar v-u''\\bar v'+u'\\bar v''-u\\bar v'''\\)이다. \\(u=u'=0\\)은 이를 소멸시키는 최대 등방 부분공간을 준다. 다른 조건은 형식을 소멸시키지 못하거나 최대가 아니다.",
    "choices": [
      "\\(u(0)=0\\)",
      "\\(u(0)=u'(0)=0\\)",
      "\\(u(0)=u'''(0)=0\\)",
      "\\(u(0)=u'(0)=u''(0)=0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "od06.coddington.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "반직선에서 최소 연산자 \\(T=-iD\\)의 결핍지수를 \\(n_\\pm=\\dim\\ker(T^*\\mp i)\\)로 정의한다. 옳은 것은?",
    "why": "양의 결핍 방정식은 \\(u'=-u\\), 음의 것은 \\(u'=u\\)이다. 전자만 적분 가능하므로 지수는 (1,0)이고 자기수반 확장은 없다.",
    "choices": [
      "(1,1), 확장 존재",
      "(0,1), 확장 없음",
      "(1,0), 확장 없음",
      "(0,0), 본질적 자기수반"
    ],
    "answerIndex": 2
  },
  {
    "id": "od06.coddington.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "반직선에서 \\(D^4\\)에 경계조건을 부과하지 않는다. 에너지가 0일 때 제곱적분 가능한 해 공간의 복소 차원에서, 에너지가 \\(-4\\)일 때의 같은 차원을 빼라. 답은 정수로 입력하라.",
    "why": "영에너지에서는 다항식만 나타나며 영해 외에는 적분 불가능하다. \\(-4\\)에서는 특성근 \\(\\pm1\\pm i\\) 중 두 개가 감쇠하므로 답은 \\(0-2=-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "od06.coddington.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "반직선에서 \\(T=D^4-5D^2\\)의 자기수반 실현에 \\(u(0)=0\\), \\(u''(0)=-3u'(0)\\)을 부과한다. \\(u(x)=e^{-x}-e^{-2x}\\)의 고유값을 구하라. 답은 정수로 입력하라.",
    "why": "원점에서 \\(u=0,u'=1,u''=-3\\)이다. 두 지수함수에 대한 기호 값은 각각 \\(1-5=-4\\), \\(16-20=-4\\)이다. 실수 Robin형 조건과 \\(u=0\\)은 경계 형식의 최대 등방 조건이다.",
    "written": {
      "type": "integer",
      "expected": "-4"
    }
  }
]);
MA.challenge.assignTopics("coddington-levinson",10,["od06.coddington.ch10"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "od06.coddington.ch09.q01",
  "od06.coddington.ch09.q02",
  "od06.coddington.ch09.q03",
  "od06.coddington.ch09.q04",
  "od06.coddington.ch09.q05",
  "od06.coddington.ch09.q06",
  "od06.coddington.ch09.q07",
  "od06.coddington.ch09.q08",
  "od06.coddington.ch09.q09",
  "od06.coddington.ch10.q01",
  "od06.coddington.ch10.q02",
  "od06.coddington.ch10.q03",
  "od06.coddington.ch10.q04",
  "od06.coddington.ch10.q05",
  "od06.coddington.ch10.q06",
  "od06.coddington.ch10.q07",
  "od06.coddington.ch10.q08",
  "od06.coddington.ch10.q09"
] });
