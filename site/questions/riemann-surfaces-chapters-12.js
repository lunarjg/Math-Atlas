// Original bilingual chapter battles for varolin.
'use strict';
MA.challenge.registerTopic("rs12.varolin.ch11",[
  {
    "id": "rs12.varolin.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가중 내적 \\(\\langle f,g\\rangle_\\phi=\\int f\\bar g e^{-\\phi}dA\\)에서 가중치에 양의 상수 \\(c\\)를 더하면 노름의 제곱은 어떻게 변하는가?",
    "why": "적분의 밀도가 \\(e^{-c}\\)배가 된다.",
    "choices": [
      "\\(e^c\\)배",
      "\\(e^{-c}\\)배",
      "불변",
      "0이 된다"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs12.varolin.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\bar\\partial u=f\\,d\\bar z\\)의 두 매끄러운 해의 차이는 무엇인가?",
    "why": "차이의 바 미분이 0이므로 정칙이다.",
    "choices": [
      "항상 상수",
      "항상 반정칙",
      "정칙함수",
      "항상 0"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs12.varolin.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb C\\)에서 \\(\\phi=|z|^2\\)인 가중 공간의 최소 노름 해 \\(u\\)는 어떤 부분공간에 직교하는가?",
    "why": "해집합은 가중 제곱적분 정칙함수 공간의 아핀 평행이동이다. 최소 노름 원소는 그 방향 공간에 직교한다.",
    "choices": [
      "가중 제곱적분 정칙함수 공간",
      "모든 매끄러운 함수",
      "모든 콤팩트 지지 함수",
      "전체 가중 공간"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs12.varolin.ch11.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\phi(z)=7|z|^2+\\operatorname{Re}(z^3)\\)일 때 \\(\\phi_{z\\bar z}\\)를 구하라. 답은 정수로 입력하라.",
    "why": "정칙함수의 실수부는 조화함수이고 혼합 미분은 0이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "rs12.varolin.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소차원 1에서는 모든 매끄러운 \\((0,1)\\)-형식이 \\(\\bar\\partial\\)-닫혀 있다.",
    "why": "\\((0,2)\\)-형식은 차원 때문에 항상 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs12.varolin.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C\\)에서 \\(\\phi=|z|^2\\), \\(f=z^2\\)일 때 \\(u_{\\bar z}=f\\)의 가중 최소 노름 해는?",
    "why": "\\(z^2\\bar z\\)는 해이다. 각도 직교성 때문에 정칙 공간으로의 사영은 \\(z\\) 성분뿐이며, 그 계수는 \\(\\int |z|^4e^{-|z|^2}dA/\\int |z|^2e^{-|z|^2}dA=2\\)이다.",
    "choices": [
      "\\(z^2\\bar z\\)",
      "\\(z^2\\bar z-z\\)",
      "\\(z^2\\bar z-2z^2\\)",
      "\\(z^2\\bar z-2z\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs12.varolin.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 연결 리만곡면에서 전역 매끄러운 실함수 \\(\\phi\\)를 이용해 모든 점에서 \\(i\\partial\\bar\\partial\\phi>0\\)를 얻으려 한다. 무엇이 옳은가?",
    "why": "이 형식은 완전형식이므로 Stokes 정리에 의해 적분이 0이다. 엄밀한 양성은 양의 적분을 강제하므로 모순이다.",
    "choices": [
      "종수 0이면 가능",
      "모든 종수에서 불가능",
      "종수 1에서만 가능",
      "상수를 더하면 가능"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs12.varolin.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점 근방에서 정칙인 0이 아닌 \\(u\\)가 \\(\\int_{|z|<\\epsilon}|u|^2|z|^{-10}dA<\\infty\\)를 만족한다. 가능한 최소 영점 차수는? 답은 정수로 입력하라.",
    "why": "차수가 \\(k\\)이면 방사 적분은 \\(\\int_0^\\epsilon r^{2k-9}dr\\)와 비교된다. 수렴 조건은 \\(2k-9>-1\\), 즉 \\(k>4\\)이다. \\(z^5\\)가 달성한다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "rs12.varolin.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "밀도 \\(e^{-3|z|^2}\\)에 대해 \\(D^*\\)를 \\(D=\\partial_{\\bar z}\\)의 가중 형식적 수반이라 한다. \\(g=z^2+2\\bar z\\)일 때 \\(|D^*g(1)|^2\\)을 구하라. 답은 정수로 입력하라.",
    "why": "부분적분으로 \\(D^*g=-\\partial_z g+3\\bar z g\\)이므로 \\(|-2+3(1+2)|^2=49\\)이다.",
    "written": {
      "type": "integer",
      "expected": "49"
    }
  }
]);
MA.challenge.assignTopics("varolin",11,["rs12.varolin.ch11"]);
MA.challenge.registerTopic("rs12.varolin.ch12",[
  {
    "id": "rs12.varolin.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정칙 매장의 정의에 필요한 조건은?",
    "why": "정칙 매장은 단사 몰입이며 상으로의 위상동형이다.",
    "choices": [
      "전사만",
      "단사만",
      "단사 몰입 및 상으로의 위상동형",
      "미분이 항상 0"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs12.varolin.ch12.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb C\\)에서 \\(z\\mapsto(e^z,e^{2z})\\)가 매장이 아닌 이유는?",
    "why": "\\(z\\mapsto z+2\\pi i\\)로 바꿔도 두 성분이 모두 그대로이다.",
    "choices": [
      "단사가 아니다",
      "원점에서 미분이 영이다",
      "정칙이 아니다",
      "상은 한 점이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs12.varolin.ch12.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 연결 리만곡면에서 \\(\\mathbb C^N\\)으로 가는 정칙사상은?",
    "why": "각 좌표함수가 최대절댓값 원리에 의해 상수이다.",
    "choices": [
      "항상 매장",
      "항상 몰입",
      "항상 전사",
      "항상 상수"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs12.varolin.ch12.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb P^1\\)의 완전선형계 \\(|\\mathcal O(4)|\\)가 정의하는 매장의 표적 사영공간 차원은? 답은 정수로 입력하라.",
    "why": "단면 공간은 차원 5이며 사영화하면 차원 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "rs12.varolin.ch12.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "리만곡면에서 \\(\\mathbb C^N\\)으로 가는 proper 단사 정칙 몰입은 정칙 매장이다.",
    "why": "Proper 사상은 이 공간들 사이에서 닫힌 사상이므로 단사이면 상으로의 위상동형이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs12.varolin.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C^*\\)에서 \\(F(z)=(z^2,z^{-3})\\)에 대한 옳은 설명은?",
    "why": "두 좌표가 같으면 비율의 2제곱과 3제곱이 1이므로 비율은 1이다. 첫 좌표 미분은 0이 아니며, 원점이나 무한대로 접근하면 한 좌표가 발산한다. 따라서 proper 매장이다.",
    "choices": [
      "단사가 아니다",
      "몰입이 아니다",
      "proper 정칙 매장이다",
      "매장이지만 proper가 아니다"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs12.varolin.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 1인 콤팩트 리만곡면에서 차수 2인 선다발의 완전선형계가 매장을 주지 못하는 이유는?",
    "why": "Riemann–Roch로 단면 차원은 2이다. 점 하나를 빼면 차원이 1이므로 기점은 없다. 따라서 표적은 \\(\\mathbb P^1\\)이고 사상 차수는 2이므로 단사가 아니다.",
    "choices": [
      "단면이 없다",
      "표적이 사영직선이고 사상 차수가 2이다",
      "모든 단면이 상수이다",
      "선다발의 차수가 음수이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs12.varolin.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 4인 콤팩트 리만곡면의 차수 9인 선다발 \\(L\\)에 대해 \\(h^0(L)-h^0(L(-p-q))\\)를 구하라. \\(p,q\\)는 서로 다른 점이다. 답은 정수로 입력하라.",
    "why": "두 차수 9와 7은 모두 정준다발 차수 6보다 크다. Serre 쌍대성과 Riemann–Roch로 각각 6과 4이므로 차이는 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "rs12.varolin.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F:\\mathbb P^1\\to\\mathbb P^2\\), \\(F([s:t])=[s^4:s^3t:t^4]\\)의 미분이 영인 점은 몇 개인가? 답은 정수로 입력하라.",
    "why": "\\(s\\ne0\\)에서 사상은 \\(z\\mapsto(z,z^4)\\)이다. \\(s=0\\)에서는 좌표로 표현한 사상 \\(w\\mapsto(w^4,w^3)\\)의 미분이 \\(w=0\\)에서 영이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("varolin",12,["rs12.varolin.ch12"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rs12.varolin.ch11.q01",
  "rs12.varolin.ch11.q02",
  "rs12.varolin.ch11.q03",
  "rs12.varolin.ch11.q04",
  "rs12.varolin.ch11.q05",
  "rs12.varolin.ch11.q06",
  "rs12.varolin.ch11.q07",
  "rs12.varolin.ch11.q08",
  "rs12.varolin.ch11.q09",
  "rs12.varolin.ch12.q01",
  "rs12.varolin.ch12.q02",
  "rs12.varolin.ch12.q03",
  "rs12.varolin.ch12.q04",
  "rs12.varolin.ch12.q05",
  "rs12.varolin.ch12.q06",
  "rs12.varolin.ch12.q07",
  "rs12.varolin.ch12.q08",
  "rs12.varolin.ch12.q09"
] });
