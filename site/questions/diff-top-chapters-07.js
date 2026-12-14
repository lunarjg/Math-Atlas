// Original bilingual chapter battles for lee-smooth.
'use strict';
MA.challenge.registerTopic("dt07.lee.ch15",[
  {
    "id": "dt07.lee.ch15.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 지향 평면에서 순서기저 \\(((1,2),(3,4))\\)의 지향은?",
    "why": "열벡터 행렬의 행렬식은 \\(4-6=-2\\)이므로 음이다.",
    "choices": [
      "양",
      "음",
      "둘 다",
      "기저가 아님"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt07.lee.ch15.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 지향의 \\([0,1]^3\\)에서 면 \\(y=0\\)의 유도 지향을 \\((\\partial_x,\\partial_z)\\)와 비교하여 같으면 1, 반대면 -1을 입력하라. 바깥 법선 우선 관례를 쓴다. 답은 정수로 입력하라.",
    "why": "바깥 법선은 \\(-\\partial_y\\)이고 이를 앞에 붙인 기저의 행렬식은 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "dt07.lee.ch15.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 지향 다양체에서 두 양의 최고차 형식 \\(\\omega,\\eta\\)에 대해 반드시 성립하는 것은?",
    "why": "최고차 외대수는 각 점에서 1차원이며 양의 형식끼리의 비는 매끄럽고 양수이다.",
    "choices": [
      "\\(\\eta=-\\omega\\)",
      "\\(\\eta=\\omega\\)",
      "\\(\\eta=f\\omega,\\ f>0\\)",
      "\\(\\eta=f\\omega,\\ f<0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt07.lee.ch15.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 지향가능 다양체의 지향은 한 점에서 지정하면 유일하게 결정된다.",
    "why": "두 지향의 상대 부호는 국소 상수이며 연결성으로 전역 상수이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt07.lee.ch15.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 지향 원 \\(S^1\\)에서 사상 \\(z\\mapsto\\bar z\\)의 성질은?",
    "why": "각도 좌표에서 \\(t\\mapsto-t\\)이므로 미분의 부호가 음이다.",
    "choices": [
      "지향 반전 미분동형",
      "지향 보존 미분동형",
      "상수 사상",
      "국소 미분동형이 아님"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt07.lee.ch15.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 지향의 \\(S^2\\times S^1\\)에 곱 지향을 준다. 첫 인자에는 대척사상, 둘째에는 복소켤레를 적용한 곱 사상의 지향은?",
    "why": "구면 대척사상의 차수는 \\((-1)^{2+1}=-1\\)이고 켤레도 반전한다. 곱 미분의 부호는 두 부호의 곱이다.",
    "choices": [
      "첫 인자 때문에 반전",
      "둘째 인자 때문에 반전",
      "점마다 다름",
      "보존"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt07.lee.ch15.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M\\)은 표준 지향을 기준으로 삼은 원 \\(C_1,C_2,C_3,C_4\\)의 서로소 합이다. 미분동형 \\(F\\)는 \\(C_i\\)를 \\(C_{i+1}\\)로 보내며 첨자는 4를 법으로 본다. 이 네 제한의 차수가 순서대로 \\(-1,+1,-1,+1\\)일 때, \\(F\\)가 지향을 보존하도록 \\(M\\)에 지향을 주는 방법은 몇 가지인가? 답은 정수로 입력하라.",
    "why": "표준 지향에 대한 부호를 \\(\\varepsilon_i\\)라 하면 \\(\\varepsilon_{i+1}=\\deg(F|_{C_i})\\varepsilon_i\\)이다. 차수의 곱이 1이므로 처음 부호를 고르면 모순 없이 나머지가 정해져 두 가지다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dt07.lee.ch15.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "띠 \\([0,1]\\times(-1,1)\\)의 양 끝을 \\((0,t)\\sim(1,-t)\\)로 붙인 매끄러운 다양체에 대해 옳은 것은?",
    "why": "중심 원을 따라 좌표기저를 전달하면 접합에서 횡방향이 반전된다. 연속 지향은 이 부호 변화를 허용하지 않는다.",
    "choices": [
      "곱 좌표가 전역 지향을 준다",
      "지향 불가능하다",
      "경계가 있으므로 지향 불가능하다",
      "중심 원이 수축 가능하므로 지향 가능하다"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt07.lee.ch15.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 지향의 원판 4개에서 각각 내부에 폐포가 서로소인 작은 열린 원판 2개를 제거한다. 모든 경계 원을 평면에서 반시계면 +1, 시계면 -1로 세었을 때 부호 합은? 바깥 법선 우선 관례를 쓴다. 답은 정수로 입력하라.",
    "why": "각 바깥 경계는 반시계, 안쪽 두 경계는 시계이므로 \\(4(1-2)=-4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-4"
    }
  }
]);
MA.challenge.assignTopics("lee-smooth",15,["dt07.lee.ch15"]);
MA.challenge.registerTopic("dt07.lee.ch16",[
  {
    "id": "dt07.lee.ch16.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 지향 정사각형 \\([0,1]^2\\)에서 \\(6xy\\,dx\\wedge dy\\)의 적분에 2를 곱한 값은? 답은 정수로 입력하라.",
    "why": "반복적분은 \\(6/4=3/2\\)이므로 두 배는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dt07.lee.ch16.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "사상 \\(F(u,v)=(2v,3u)\\)에 의한 \\(dx\\wedge dy\\)의 당김은?",
    "why": "\\(2dv\\wedge3du=-6du\\wedge dv\\)이다.",
    "choices": [
      "\\(6du\\wedge dv\\)",
      "\\(5du\\wedge dv\\)",
      "\\(-6du\\wedge dv\\)",
      "\\(0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt07.lee.ch16.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 지향 다양체에서 최고차 형식 \\(\\omega\\)와 종속 단위 분할 \\(\\rho_i\\)를 사용한 적분 공식은?",
    "why": "단위 분할의 합이 1이고 국소 유한이므로 각 좌표 적분을 합하면 원래 적분이다.",
    "choices": [
      "\\(\\sum_i\\int_M\\rho_i\\omega\\)",
      "\\(\\sum_i\\int_M\\omega\\)",
      "\\(\\int_M\\omega/2\\)",
      "\\(0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt07.lee.ch16.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "경계 없는 콤팩트 지향 매끄러운 다양체에서 완전 최고차 형식의 적분은 항상 0이다.",
    "why": "Stokes 정리에 의해 원시형식의 경계 적분과 같고 경계는 비어 있다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt07.lee.ch16.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 지향 단위원판의 유도 경계에서 \\(x\\,dy-y\\,dx\\)의 적분은?",
    "why": "외미분은 \\(2dx\\wedge dy\\)이므로 Stokes 정리로 \\(2\\pi\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\pi\\)",
      "\\(-2\\pi\\)",
      "\\(2\\pi\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt07.lee.ch16.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 지향 직육면체 \\([0,2]\\times[0,3]\\times[0,1]\\)의 유도 경계에서 \\(x^2dy\\wedge dz+zdx\\wedge dy\\)의 적분은? 답은 정수로 입력하라.",
    "why": "모서리가 있는 영역에 대한 Stokes 정리로 \\(\\int(2x+1)dx\\,dy\\,dz=3(4+2)=18\\)이다.",
    "written": {
      "type": "integer",
      "expected": "18"
    }
  },
  {
    "id": "dt07.lee.ch16.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "뚫린 평면에서 \\(\\alpha=(-y\\,dx+x\\,dy)/(x^2+y^2)\\)가 완전형식이 아닌 이유는?",
    "why": "반시계 단위원에서 적분은 \\(2\\pi\\)이다. 완전 1-형식은 닫힌 곡선에서 적분이 0이다.",
    "choices": [
      "외미분이 0이 아니다",
      "닫힌 곡선에서 적분이 0이 아닌 경우가 있다",
      "원점에서도 매끄럽다",
      "모든 닫힌 형식은 완전하지 않다"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt07.lee.ch16.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 지향의 닫힌 단위원판에서 서로 만나지 않는 두 내부 원판의 내부를 제거한 영역을 \\(M\\)이라 하자. 첫 원판의 중심과 반지름은 각각 \\(p\\), \\(1/4\\)이고 두 번째 원판의 중심은 \\(q\\)이다. \\(\\beta=16(x\\,dy-y\\,dx)/\\pi\\)이고 \\(\\alpha_s=d\\arg(z-s)/(2\\pi)\\)일 때, \\(\\beta+3\\alpha_p-4\\alpha_q\\)를 바깥 경계와 \\(p\\)를 둘러싼 안쪽 경계에 적분한 뒤 두 값을 더하라. 두 경계는 유도 지향을 사용한다. 답은 정수로 입력하라.",
    "why": "Stokes 정리와 \\(d\\beta=32dx\\wedge dy/\\pi\\)로 두 경계의 \\(\\beta\\) 적분의 합은 \\(32-2=30\\)이다. 바깥 경계의 감김수는 \\((1,1)\\), 안쪽은 \\((-1,0)\\)이므로 나머지 적분의 합은 \\((3-4)-3=-4\\)이고 최종 답은 \\(26\\)이다.",
    "written": {
      "type": "integer",
      "expected": "26"
    }
  },
  {
    "id": "dt07.lee.ch16.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 경계 없는 지향 다양체 사이의 지향 반전 미분동형 \\(F:M\\to N\\)과 \\(\\int_N\\omega=7\\)인 최고차 형식에 대해 \\(\\int_M F^*\\omega\\)는?",
    "why": "지향을 고려한 변수변환 공식은 반전 미분동형에 대해 음의 부호를 준다. 절댓값 야코비안을 사용하는 밀도 적분과 다르다.",
    "choices": [
      "\\(7\\)",
      "\\(0\\)",
      "\\(-7\\)",
      "\\(49\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("lee-smooth",16,["dt07.lee.ch16"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "dt07.lee.ch15.q01",
  "dt07.lee.ch15.q02",
  "dt07.lee.ch15.q03",
  "dt07.lee.ch15.q04",
  "dt07.lee.ch15.q05",
  "dt07.lee.ch15.q06",
  "dt07.lee.ch15.q07",
  "dt07.lee.ch15.q08",
  "dt07.lee.ch15.q09",
  "dt07.lee.ch16.q01",
  "dt07.lee.ch16.q02",
  "dt07.lee.ch16.q03",
  "dt07.lee.ch16.q04",
  "dt07.lee.ch16.q05",
  "dt07.lee.ch16.q06",
  "dt07.lee.ch16.q07",
  "dt07.lee.ch16.q08",
  "dt07.lee.ch16.q09"
] });
