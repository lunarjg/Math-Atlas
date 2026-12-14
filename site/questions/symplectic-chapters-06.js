// Original bilingual chapter battles for mcduff-salamon.
'use strict';
MA.challenge.registerTopic("sy06.mcduff.ch06",[
  {
    "id": "sy06.mcduff.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "심플렉틱 섬유화의 구조군에 속하는 전이사상이 보존해야 하는 것은?",
    "why": "구조군은 섬유의 심플렉틱 형식을 보존하는 미분동형사상으로 이루어진다.",
    "choices": [
      "모든 리만 계량",
      "섬유의 심플렉틱 형식",
      "모든 점",
      "모든 함수"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy06.mcduff.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "심플렉틱 섬유 \\((F,\\omega_F)\\)의 곱 섬유화 \\(F\\times B\\)에서, \\(\\pi:F\\times B\\to B\\)를 기저 사영이라 하자. \\(\\omega_F\\)를 첫째 사영으로 당겨올 때, \\(\\omega_F+\\pi^*\\sigma\\)가 심플렉틱 형식이 되기 위한 충분조건은?",
    "why": "두 형식이 각각 심플렉틱이면 접공간의 직합에서 닫힘과 비퇴화성이 성립한다.",
    "choices": [
      "기저 형식이 영이다",
      "기저 형식이 임의의 2-형식이다",
      "기저 형식이 심플렉틱이다",
      "섬유 형식이 정확형식이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "sy06.mcduff.ch06.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "섬유 차원이 6이고 기저 차원이 4인 매끄러운 섬유다발의 전체 공간 차원을 구하라. 답은 정수로 입력하라.",
    "why": "국소 곱 구조에서 차원은 6+4=10이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "sy06.mcduff.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "심플렉틱 곡면 섬유 \\(F\\)의 심플렉틱 면적은 5이고 닫힌 형식 \\(\\Omega\\)가 섬유의 심플렉틱 형식을 확장한다. 심플렉틱 방향을 반대로 한 \\(F\\) 위에서 \\(\\Omega\\)의 적분값을 구하라. 답은 정수로 입력하라.",
    "why": "방향 반전은 적분의 부호를 바꾼다.",
    "written": {
      "type": "integer",
      "expected": "-5"
    }
  },
  {
    "id": "sy06.mcduff.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 2-형식이 각 섬유에서 심플렉틱이면 전체 공간에서도 반드시 비퇴화이다.",
    "why": "양의 차원 기저를 갖는 곱에서 섬유 형식의 당김은 수평 방향을 핵에 포함한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy06.mcduff.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 심플렉틱 곡면 \\(F\\)와 닫힌 연결 기저 \\(B\\)의 곱에서 \\(\\pi:F\\times B\\to B\\)라 하자. 결합류 \\(u\\)는 섬유에 제한하면 \\([\\omega_F]\\)이고 \\(\\pi_!(u^2)=0\\)이다. \\(u=[\\omega_F]+\\pi^*b\\)로 쓸 수 있다고 가정할 때 \\(b\\in H^2(B;\\mathbb R)\\)에 대해 무엇이 성립하는가? 첫 항은 첫째 사영의 당김으로 본다.",
    "why": "\\([\\omega_F]^2=0\\)이고 순수 기저 항의 섬유 적분은 0이다. 따라서 \\(\\pi_!(u^2)=2(\\int_F\\omega_F)b\\)이다. 면적이 양수이므로 \\(b=0\\)이다.",
    "choices": [
      "\\(b=0\\)",
      "\\(b\\ne0\\)",
      "면적이 0이다",
      "모든 b가 가능하다"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy06.mcduff.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "토러스 \\(\\mathbb R^2/\\mathbb Z^2\\)에서 표준 면적형식을 사용한다. 다음 중 매핑 토러스의 심플렉틱 monodromy가 될 수 있지만 항등사상과 아이소토픽하지 않은 것은?",
    "why": "전단은 행렬식 1이고 정수 격자를 보존하며 첫 호몰로지에 비자명하게 작용한다. 평행이동과 항등은 항등에 아이소토픽이고 반사는 면적형식을 반전한다.",
    "choices": [
      "\\((x,y)\\mapsto(x+1/2,y)\\)",
      "\\((x,y)\\mapsto(x,y)\\)",
      "\\((x,y)\\mapsto(-x,y)\\)",
      "\\((x,y)\\mapsto(x+y,y)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "sy06.mcduff.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 전체 공간을 갖는 심플렉틱 섬유화 위에 섬유 형식을 확장하는 닫힌 2-형식이 있고 기저가 심플렉틱이다. 전체 공간의 심플렉틱 형식을 얻는 일반적인 방법은?",
    "why": "확장 형식의 수직 직교 여공간에서 기저 형식의 큰 양의 배수를 더하면 비퇴화가 된다. 콤팩트성으로 균일한 상수를 택하며 닫힘은 유지된다.",
    "choices": [
      "확장 형식을 항상 그대로 사용",
      "기저 형식의 당김의 충분히 큰 양의 배수를 더함",
      "기저 형식의 당김만 사용",
      "확장 형식을 영으로 바꿈"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy06.mcduff.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 닫힌 곡면의 곱에서 섬유 면적은 3, 기저 면적은 2이다. \\(\\Omega=2\\omega_F-4\\omega_B\\)일 때 곱 방향에 대한 \\(\\int\\Omega^2\\)를 구하라. 답은 정수로 입력하라.",
    "why": "각 인자 형식의 제곱은 0이고 교차항은 \\(-16\\omega_F\\wedge\\omega_B\\)이다. 따라서 적분값은 \\(-16\\cdot3\\cdot2=-96\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-96"
    }
  }
]);
MA.challenge.assignTopics("mcduff-salamon",6,["sy06.mcduff.ch06"]);
MA.challenge.registerTopic("sy06.mcduff.ch07",[
  {
    "id": "sy06.mcduff.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "심플렉틱 4차원 다양체의 한 점 blowup에서 예외구면의 자기교차수는?",
    "why": "예외구면의 법다발은 차수 -1인 복소 선다발이다.",
    "choices": [
      "1",
      "0",
      "-1",
      "2"
    ],
    "answerIndex": 2
  },
  {
    "id": "sy06.mcduff.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 심플렉틱 4차원 다양체를 연결된 심플렉틱 곡면을 따라 표준 심플렉틱 합으로 붙일 때 필요한 조건은?",
    "why": "곡면은 같은 종수와 면적을 가져야 하고 법다발의 Euler 수는 서로 반대여야 한다.",
    "choices": [
      "종수와 면적이 같고 자기교차수가 서로 반대",
      "면적만 같음",
      "자기교차수가 모두 양수",
      "종수가 서로 다름"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy06.mcduff.ch07.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 연결 심플렉틱 4차원 다양체 \\(X\\)의 둘째 Betti 수가 8이다. 서로 다른 세 점에서 심플렉틱 블로업을 한 뒤 둘째 Betti 수는? 답은 정수로 입력하라.",
    "why": "각 블로업은 2차 호몰로지에 예외구면이 생성하는 독립인 한 차원을 더한다. 따라서 \\(8+3=11\\)이다.",
    "written": {
      "type": "integer",
      "expected": "11"
    }
  },
  {
    "id": "sy06.mcduff.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "면적 9인 매장 심플렉틱 곡면 위의 한 점에서 예외구면 면적이 2인 적합한 blowup을 한다. 곡면의 proper transform 면적은? 답은 정수로 입력하라.",
    "why": "곡면은 해당 점에서 중복도 1이므로 면적은 9-2=7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "sy06.mcduff.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 연결 심플렉틱 4차원 다양체의 한 점에서 블로업을 하면 기본군의 동형 유형은 변하지 않는다.",
    "why": "위상적으로 블로업은 \\(\\overline{\\mathbb{CP}}^{\\,2}\\)와의 연결합이다. \\(\\overline{\\mathbb{CP}}^{\\,2}\\)가 단순연결이므로 van Kampen 정리에 의해 기본군은 변하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy06.mcduff.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "서로 횡단하며 양의 교차를 하는 두 매장 심플렉틱 곡면 \\(C,D\\)가 정확히 세 점에서 만난다. 한 교차점에서 두 곡면이 복소 좌표축인 적합한 blowup을 한다. proper transform의 교차수는?",
    "why": "기존 류를 블로업 공간의 직교 부분에 옮긴 류를 \\(C,D\\), 예외류를 \\(E\\)라 쓰면, \\(C\\cdot E=D\\cdot E=0\\)이고 \\(E^2=-1\\)이다. 두 엄밀변환의 교차수는 \\((C-E)\\cdot(D-E)=3-1=2\\)이다.",
    "choices": [
      "0",
      "4",
      "3",
      "2"
    ],
    "answerIndex": 3
  },
  {
    "id": "sy06.mcduff.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자기교차수 4, 면적 10인 심플렉틱 곡면을 서로 다른 두 점에서 적합하게 blowup한다. 예외 면적은 각각 1과 2이다. 변환된 곡면을 따라 합을 만들기 위한 상대 곡면의 조건은? 종수는 같다고 가정한다.",
    "why": "변환된 곡면의 자기교차수는 4-2=2이고 면적은 10-1-2=7이다. 상대 곡면은 자기교차수 -2와 면적 7이 필요하다.",
    "choices": [
      "자기교차수 2, 면적 7",
      "자기교차수 -2, 면적 7",
      "자기교차수 -4, 면적 10",
      "자기교차수 -2, 면적 10"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy06.mcduff.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb{CP}^2\\)의 직선 면적을 5로 정규화한다. 서로 다른 두 점의 blowup에서 예외 면적을 모두 3으로 지정하려 한다. 두 점을 지나는 직선의 proper transform이 심플렉틱이어야 한다면 무엇이 문제인가?",
    "why": "전체 부피 제곱 적분은 25-9-9=7로 양수지만 직선의 변환 면적은 5-3-3=-1이다. 지정된 방향의 심플렉틱 곡면일 수 없다.",
    "choices": [
      "변환 직선의 면적이 음수",
      "전체 제곱 적분이 음수",
      "예외구면 자기교차수가 양수",
      "직선의 종수가 증가"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy06.mcduff.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Euler 특성수가 각각 12와 18인 닫힌 심플렉틱 4차원 다양체를 종수 3인 곡면을 따라 적합하게 심플렉틱 합한다. 이후 한 점을 blowup한다. 최종 Euler 특성수는? 답은 정수로 입력하라.",
    "why": "곡면 Euler 특성수는 -4이다. 관상 근방 두 개를 제거하고 Euler 특성수 0인 경계를 붙이므로 합의 값은 12+18-2(-4)=38이다. blowup 후 39이다.",
    "written": {
      "type": "integer",
      "expected": "39"
    }
  }
]);
MA.challenge.assignTopics("mcduff-salamon",7,["sy06.mcduff.ch07"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "sy06.mcduff.ch06.q01",
  "sy06.mcduff.ch06.q02",
  "sy06.mcduff.ch06.q03",
  "sy06.mcduff.ch06.q04",
  "sy06.mcduff.ch06.q05",
  "sy06.mcduff.ch06.q06",
  "sy06.mcduff.ch06.q07",
  "sy06.mcduff.ch06.q08",
  "sy06.mcduff.ch06.q09",
  "sy06.mcduff.ch07.q01",
  "sy06.mcduff.ch07.q02",
  "sy06.mcduff.ch07.q03",
  "sy06.mcduff.ch07.q04",
  "sy06.mcduff.ch07.q05",
  "sy06.mcduff.ch07.q06",
  "sy06.mcduff.ch07.q07",
  "sy06.mcduff.ch07.q08",
  "sy06.mcduff.ch07.q09"
] });
