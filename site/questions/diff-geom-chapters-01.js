// Original differential geometry chapter battles. Existing banks and grading remain unchanged.
'use strict';
(()=>{
MA.challenge.registerTopic("dg01a.carmo-rg-s10-normal-jacobi",[
  {
    "id": "dg01a.carmo-rg-s10-normal-jacobi.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위속력 측지선을 따라 정의된 수직 야코비 장이 \\(J(0)=0\\)이면 초기 미분 \\(J'(0)\\)도 반드시 영벡터인가?",
    "why": "아니다. 초기 미분은 임의의 수직 벡터일 수 있다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "dg01a.carmo-rg-s10-normal-jacobi.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단면곡률 \\(K=4\\)인 공간에서 단위속력 측지선을 따라 \\(J(0)=0,\\|J'(0)\\|=1\\)인 수직 야코비 장의 \\(t=\\pi/4\\)에서 길이는?",
    "why": "스칼라 해는 \\(\\sin(2t)/2\\)이므로 길이는 \\(1/2\\)이다.",
    "written": {
      "type": "rational",
      "expected": "1/2"
    }
  },
  {
    "id": "dg01a.carmo-rg-s10-normal-jacobi.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단면곡률 \\(K=-9\\)인 공간에서 단위속력 측지선의 수직 평행 단위벡터장 \\(E\\)에 대해 \\(J(0)=0,J'(0)=2E(0)\\)이다. \\(J(t)\\)는?",
    "why": "방정식 \\(f''-9f=0\\)과 초기조건 \\(f(0)=0,f'(0)=2\\)를 만족하는 해는 \\(2\\sinh(3t)/3\\)이다.",
    "choices": [
      "\\(2\\sin(3t)E(t)/3\\)",
      "\\(2\\sinh(3t)E(t)\\)",
      "\\(2\\sinh(3t)E(t)/3\\)",
      "\\(2tE(t)\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("dg01a.carmo-rg-s10-rauch-order",[
  {
    "id": "dg01a.carmo-rg-s10-rauch-order.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "라우흐 비교에서 같은 크기의 초기 미분과 영 초기값을 갖는 수직 야코비 장은 더 높은 단면곡률 쪽에서 더 빨리 수축하는 방향으로 비교되는가? 비교 구간은 두 장에 공액점이 없는 구간이다.",
    "why": "높은 곡률 쪽의 길이가 낮은 곡률 쪽의 길이 이하이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.carmo-rg-s10-rauch-order.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단면곡률 \\(K\\le 0\\)인 완비 다양체에서 단위속력 측지선의 수직 야코비 장이 \\(J(0)=0,\\|J'(0)\\|=3\\)을 만족한다. \\(t=2\\)에서 라우흐 비교로 얻는 가장 큰 보기의 하한은?",
    "why": "유클리드 모형과 비교하면 \\(\\|J(t)\\|\\ge 3t\\)이다.",
    "choices": [
      "\\(3\\)",
      "\\(6\\)",
      "\\(9\\)",
      "\\(12\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dg01a.carmo-rg-s10-rauch-order.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단면곡률 상한이 \\(1\\)이라는 사실만으로 영 초기값을 가진 모든 영이 아닌 수직 야코비 장의 첫 양의 영점이 \\(\\pi\\) 이하라고 결론 내릴 수 있는가?",
    "why": "상한은 공액점까지의 거리 하한을 준다. 평탄 공간에서는 이러한 영점이 아예 없을 수 있다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01a.carmo-rg-s10-exponential-comparison",[
  {
    "id": "dg01a.carmo-rg-s10-exponential-comparison.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단면곡률 \\(K\\le 0\\)인 완비 단일연결 리만 다양체에서 지수사상의 미분은 영이 아닌 접벡터를 영벡터로 보낼 수 없는가?",
    "why": "공액점이 없으므로 지수사상의 미분은 모든 점에서 가역이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.carmo-rg-s10-exponential-comparison.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 공간의 지수사상은 접공간의 유클리드 거리보다 항상 엄밀히 큰 거리를 만드는가?",
    "why": "지수사상은 평행이동이며 거리를 보존한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "dg01a.carmo-rg-s10-exponential-comparison.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "곡률 \\(K=1\\)인 구면에서 반지름 \\(t=\\pi/6\\)에 있는 측지 극좌표의 각방향 길이 계수는 얼마인가? 각도는 라디안이다.",
    "why": "극좌표 계수는 \\(\\sin t\\)이므로 \\(1/2\\)이다.",
    "written": {
      "type": "rational",
      "expected": "1/2"
    }
  }
]);
MA.challenge.assignTopics("carmo-rg",10,[
  "dg01a.carmo-rg-s10-normal-jacobi",
  "dg01a.carmo-rg-s10-rauch-order",
  "dg01a.carmo-rg-s10-exponential-comparison"
]);
MA.challenge.registerTopic("dg01a.carmo-rg-s12-closed-geodesics",[
  {
    "id": "dg01a.carmo-rg-s12-closed-geodesics.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 음의 단면곡률 다양체에서 자명하지 않은 자유 호모토피류마다 닫힌 측지선 대표가 존재하는가?",
    "why": "길이 최소화로 닫힌 측지선을 얻는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.carmo-rg-s12-closed-geodesics.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 음의 단면곡률 다양체에서 같은 자명하지 않은 자유 호모토피류의 닫힌 측지선은 시작점 이동을 제외하면 유일한가? 일정한 속력으로 한 주기를 매개화한다.",
    "why": "엄밀한 음의 곡률은 서로 다른 평행한 축의 존재를 배제한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.carmo-rg-s12-closed-geodesics.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 음의 단면곡률 다양체의 원시 닫힌 측지선 길이가 \\(7\\)이다. 같은 방향으로 세 번 순회하는 자유 호모토피류의 최소 길이는?",
    "why": "축의 세제곱 변환은 같은 축에서 이동거리를 세 배로 만든다.",
    "choices": [
      "\\(7\\)",
      "\\(14\\)",
      "\\(21\\)",
      "\\(49\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("dg01a.carmo-rg-s12-preissmann",[
  {
    "id": "dg01a.carmo-rg-s12-preissmann.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "프라이스만 정리에 따르면 닫힌 음의 단면곡률 다양체의 기본군의 자명하지 않은 아벨 부분군은 무엇과 동형인가?",
    "why": "모든 자명하지 않은 아벨 부분군은 무한 순환군이다.",
    "choices": [
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Q\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dg01a.carmo-rg-s12-preissmann.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 음의 단면곡률 다양체의 기본군에 \\(\\mathbb Z^2\\)가 부분군으로 들어갈 수 있는가?",
    "why": "프라이스만 정리에 위배된다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "dg01a.carmo-rg-s12-preissmann.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 음의 단면곡률 다양체의 기본군에서 비자명 원소 \\(a,b\\)가 가환하고 \\(a^2=b^3\\)이다. 두 원소가 생성하는 군의 생성자 \\(c\\)를 적절히 고르면 어떤 표현이 가능한가?",
    "why": "프라이스만 정리에 의해 \\(a=c^u,b=c^v\\)이며 \\(\\gcd(u,v)=1\\)이다. \\(2u=3v\\)이므로 부호를 맞추면 \\(u=3,v=2\\)이다.",
    "choices": [
      "\\(a=c^2,b=c^3\\)",
      "\\(a=c,b=c\\)",
      "\\(a=c^3,b=c^2\\)",
      "\\(a=c^6,b=c^4\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("dg01a.carmo-rg-s12-obstructions",[
  {
    "id": "dg01a.carmo-rg-s12-obstructions.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "평탄한 이차원 토러스의 기본군은 프라이스만 정리의 결론을 만족하는가?",
    "why": "기본군 자체가 \\(\\mathbb Z^2\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "dg01a.carmo-rg-s12-obstructions.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 음의 단면곡률 다양체의 기본군은 유한 위수의 비자명 원소를 가질 수 없는가?",
    "why": "그 원소가 생성하는 비자명 유한 순환군은 프라이스만 정리에 모순이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.carmo-rg-s12-obstructions.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "종수 \\(2\\)인 닫힌 가향 곡면과 원의 곱은 엄밀히 음인 단면곡률 계량을 가질 수 있는가?",
    "why": "곡면 기본군의 무한 위수 원소와 원의 생성자가 \\(\\mathbb Z^2\\) 부분군을 만든다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("carmo-rg",12,[
  "dg01a.carmo-rg-s12-closed-geodesics",
  "dg01a.carmo-rg-s12-preissmann",
  "dg01a.carmo-rg-s12-obstructions"
]);
MA.challenge.registerTopic("dg01a.carmo-rg-s13-pinching",[
  {
    "id": "dg01a.carmo-rg-s13-pinching.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "완비 단일연결 리만 다양체의 차원이 \\(n\\ge2\\)이고 단면곡률이 \\(1/4<K\\le1\\)이면 위상적으로 \\(S^n\\)인가?",
    "why": "고전적인 구면 정리의 가정이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.carmo-rg-s13-pinching.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "완비 단일연결 다양체의 단면곡률이 \\(3\\le K\\le 10\\)이면 구면 정리의 엄밀한 사분의 일 핀칭 조건을 만족하도록 계량을 상수배할 수 있는가?",
    "why": "계량을 \\(10\\)배하면 곡률 범위가 \\([3/10,1]\\)이 된다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.carmo-rg-s13-pinching.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단면곡률 범위가 \\([a,36]\\)인 완비 단일연결 다양체에 고전적인 엄밀한 사분의 일 핀칭 구면 정리를 적용하려 한다. 정수 \\(a\\)의 가능한 최솟값은?",
    "why": "정규화 후 하한은 \\(a/36\\)이므로 \\(a>9\\)가 필요하다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  }
]);
MA.challenge.registerTopic("dg01a.carmo-rg-s13-cut-injectivity",[
  {
    "id": "dg01a.carmo-rg-s13-cut-injectivity.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "반지름 \\(3\\)인 표준 구면 \\(S^4\\)의 주입반경을 \\(\\pi\\)의 배수로 나타낼 때 그 정수 계수는?",
    "why": "대척점까지 거리가 \\(3\\pi\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dg01a.carmo-rg-s13-cut-injectivity.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단면곡률 \\(1\\)인 표준 실사영공간 \\(\\mathbb RP^3\\)의 주입반경을 \\(\\pi\\)로 나눈 값은?",
    "why": "대척점 동일시로 절단 거리는 \\(\\pi/2\\)이다.",
    "written": {
      "type": "rational",
      "expected": "1/2"
    }
  },
  {
    "id": "dg01a.carmo-rg-s13-cut-injectivity.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 완비 다양체에서 주입반경은 첫 공액점까지의 최소 거리와 반드시 일치하는가?",
    "why": "평탄 토러스에는 공액점이 없지만 주입반경은 유한하다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01a.carmo-rg-s13-sphere-hypotheses",[
  {
    "id": "dg01a.carmo-rg-s13-sphere-hypotheses.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "고전적인 구면 정리에서 단일연결 가정을 제외해도 다양체 자체가 반드시 구면과 위상동형인가?",
    "why": "표준 실사영공간은 상수 양의 곡률이지만 기본군이 비자명하다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "dg01a.carmo-rg-s13-sphere-hypotheses.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소사영평면의 표준 푸비니–슈투디 계량을 단면곡률 범위 \\([1/4,1]\\)로 정규화하면 엄밀한 하한 \\(K>1/4\\)은 실패하는가?",
    "why": "최소 단면곡률이 정확히 \\(1/4\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.carmo-rg-s13-sphere-hypotheses.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "구면 정리의 가정을 만족하는 닫힌 단일연결 육차원 다양체의 정수 계수 최고차 호몰로지의 계수는?",
    "why": "\\(S^6\\)와 위상동형이므로 \\(H_6\\cong\\mathbb Z\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("carmo-rg",13,[
  "dg01a.carmo-rg-s13-pinching",
  "dg01a.carmo-rg-s13-cut-injectivity",
  "dg01a.carmo-rg-s13-sphere-hypotheses"
]);
MA.challenge.registerTopic("dg01a.chavel-s6-plane",[
  {
    "id": "dg01a.chavel-s6-plane.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 평면의 매끄러운 단순 닫힌 곡선이 둘러싼 넓이 \\(A\\)와 길이 \\(L\\)은 \\(L^2\\ge4\\pi A\\)를 만족하는가?",
    "why": "평면 등주부등식이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.chavel-s6-plane.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 평면에서 둘레 \\(6\\pi\\)인 영역이 가질 수 있는 최대 넓이를 \\(\\pi\\)로 나누어라.",
    "why": "반지름 \\(3\\)인 원판에서 최대값 \\(9\\pi\\)를 얻는다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "dg01a.chavel-s6-plane.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유클리드 평면에서 서로 겹치지 않는 단위원판 두 개의 합집합에 대해 등주 결손 \\((L^2-4\\pi A)/(8\\pi^2)\\)은?",
    "why": "\\(L=4\\pi,A=2\\pi\\)를 대입하면 \\(1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.registerTopic("dg01a.chavel-s6-sphere",[
  {
    "id": "dg01a.chavel-s6-sphere.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위 구면의 원판형 영역에 대해 \\(L^2\\ge A(4\\pi-A)\\)인가?",
    "why": "구면 등주부등식이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.chavel-s6-sphere.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위 구면에서 넓이 \\(\\pi\\)인 영역의 최소 둘레 제곱을 \\(\\pi^2\\)로 나눈 값은?",
    "why": "구면 모자에서 등호가 성립하여 \\(\\pi(4\\pi-\\pi)=3\\pi^2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dg01a.chavel-s6-sphere.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "곡률 \\(1\\)인 단위 구면에서 두 개의 서로소 구면 모자가 각각 넓이 \\(\\pi\\)를 갖는다. 두 경계 길이의 합을 \\(L\\)이라 할 때, 같은 총넓이의 단일 구면 모자의 경계 길이 \\(L_0\\)에 대한 비 \\(L^2/L_0^2\\)는?",
    "why": "각 모자의 둘레 제곱은 \\(3\\pi^2\\)이고 넓이 \\(2\\pi\\)인 모자의 둘레 제곱은 \\(4\\pi^2\\)이다. 따라서 비는 \\(12/4=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.registerTopic("dg01a.chavel-s6-hyperbolic",[
  {
    "id": "dg01a.chavel-s6-hyperbolic.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "곡률 \\(-1\\)인 쌍곡평면에서는 넓이 \\(A\\)에 대해 \\(L^2\\ge4\\pi A+A^2\\)인가?",
    "why": "쌍곡평면 등주부등식이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.chavel-s6-hyperbolic.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "같은 양의 넓이를 가진 쌍곡평면 원판과 유클리드 원판 중 쌍곡 원판의 둘레가 더 짧은가? 쌍곡 곡률은 \\(-1\\)이다.",
    "why": "쌍곡 원판의 둘레 제곱에는 양의 항 \\(A^2\\)가 더해진다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "dg01a.chavel-s6-hyperbolic.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "곡률 \\(-1\\)인 쌍곡평면에서 넓이 \\(2\\pi\\)인 원판의 둘레 제곱을 \\(\\pi^2\\)로 나누어라.",
    "why": "\\(4\\pi(2\\pi)+(2\\pi)^2=12\\pi^2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  }
]);
MA.challenge.assignTopics("chavel",6,[
  "dg01a.chavel-s6-plane",
  "dg01a.chavel-s6-sphere",
  "dg01a.chavel-s6-hyperbolic"
]);
MA.challenge.registerTopic("dg01a.chavel-s7-unit-bundle",[
  {
    "id": "dg01a.chavel-s7-unit-bundle.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "이차원 리만 다양체에서 단위접다발의 각 섬유의 차원은?",
    "why": "섬유는 단위원 \\(S^1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "dg01a.chavel-s7-unit-bundle.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "삼차원 리만 다양체의 단위접다발 차원은?",
    "why": "밑공간 차원 \\(3\\)과 섬유 차원 \\(2\\)를 더한다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "dg01a.chavel-s7-unit-bundle.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "부피 \\(5\\)인 닫힌 삼차원 리만 다양체에서 계량을 \\(4g\\)로 바꾸었다. 새 단위접다발의 전체 운동학적 측도를 \\(\\pi\\)로 나눈 값은? 섬유는 새 계량의 단위구면 표준 넓이 측도를 사용한다.",
    "why": "밑공간 부피가 \\(4^{3/2}=8\\)배가 되고 단위 이차원 구면 섬유의 넓이는 \\(4\\pi\\)이므로 \\(5\\cdot8\\cdot4=160\\)이다.",
    "written": {
      "type": "integer",
      "expected": "160"
    }
  }
]);
MA.challenge.registerTopic("dg01a.chavel-s7-liouville",[
  {
    "id": "dg01a.chavel-s7-liouville.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 리만 다양체의 측지 흐름은 표준 리우빌 측도를 보존하는가?",
    "why": "측지 흐름의 불변 측도이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.chavel-s7-liouville.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "각 점에서 단위접벡터를 그 반대 벡터로 보내는 사상은 운동학적 측도를 보존하는가?",
    "why": "각 구면 섬유의 대척사상은 등거리사상이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.chavel-s7-liouville.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "곡면의 단위접섬유에서 고정 단위벡터와 이루는 각을 \\(\\theta\\)라 할 때 균일 각도 측도에 대한 \\(\\cos^2\\theta\\)의 평균은?",
    "why": "\\(\\cos^2\\theta=(1+\\cos2\\theta)/2\\)를 한 주기 적분한다.",
    "written": {
      "type": "rational",
      "expected": "1/2"
    }
  }
]);
MA.challenge.registerTopic("dg01a.chavel-s7-boundary-flux",[
  {
    "id": "dg01a.chavel-s7-boundary-flux.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "경계를 통과하는 단위벡터의 운동학적 유량 밀도에는 경계 단위법선과의 내적의 절댓값이 나타나는가?",
    "why": "경계에 수직인 속력 성분이 유량을 결정한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.chavel-s7-boundary-flux.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "안쪽 법선 기준 각도 \\(\\theta\\in[-\\pi/2,\\pi/2]\\)의 유입 밀도 \\(\\cos\\theta\\)를 적분한 값은?",
    "why": "원시함수 \\(\\sin\\theta\\)의 양 끝 차이는 \\(2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dg01a.chavel-s7-boundary-flux.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "길이 \\(5\\)인 곡면 경계에서 표준 각도 유입 밀도 \\(\\cos\\theta\\)를 전체 안쪽 반원에 적분한 총 유량은?",
    "why": "각 점의 적분은 \\(2\\)이므로 총량은 \\(10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  }
]);
MA.challenge.assignTopics("chavel",7,[
  "dg01a.chavel-s7-unit-bundle",
  "dg01a.chavel-s7-liouville",
  "dg01a.chavel-s7-boundary-flux"
]);
MA.challenge.registerTopic("dg01a.chavel-s8-curvature-upper",[
  {
    "id": "dg01a.chavel-s8-curvature-upper.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가우스곡률 \\(K\\le0\\)인 완비 단일연결 곡면의 매끄러운 원판 영역에는 평면 등주부등식이 성립하는가?",
    "why": "비양곡률 곡면의 등주 비교 결과이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.chavel-s8-curvature-upper.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가우스곡률 \\(K\\le-1\\)인 완비 단일연결 곡면에서 넓이 \\(4\\pi\\)인 원판 영역에 대한 하한 \\((4\\pi A+A^2)/(\\pi^2)\\)을 구하라.",
    "why": "두 항은 각각 \\(16\\)과 \\(16\\)이다.",
    "written": {
      "type": "integer",
      "expected": "32"
    }
  },
  {
    "id": "dg01a.chavel-s8-curvature-upper.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "가우스곡률 상한이 \\(0\\)인 모든 닫힌 곡면에서 위상 조건 없이 모든 영역에 평면 등주부등식을 적용할 수 있는가?",
    "why": "평탄 토러스에서 전체 면적에 가까운 영역은 경계 길이가 작을 수 있다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01a.chavel-s8-bol-fiala",[
  {
    "id": "dg01a.chavel-s8-bol-fiala.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "원판 영역의 등주 비교에서 곡률 상한 \\(\\kappa\\)가 등장하는 식은 \\(L^2\\ge4\\pi A-\\kappa A^2\\)인가? 적용 가정은 충족한다고 하자.",
    "why": "상한이 양수이면 제곱 면적 항을 뺀다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.chavel-s8-bol-fiala.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가우스곡률 상한 \\(\\kappa=1/2\\), 넓이 \\(A=2\\pi\\)일 때 비교식 \\((4\\pi A-\\kappa A^2)/\\pi^2\\)의 값은?",
    "why": "\\(8-2=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dg01a.chavel-s8-bol-fiala.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "가우스곡률 \\(K\\le-2\\)인 완비 단일연결 곡면의 매끄러운 원판 영역의 둘레가 \\(6\\pi\\)이다. 등주 비교가 주는 넓이 상한을 \\(\\pi\\)로 나눈 값은?",
    "why": "\\(x=A/\\pi\\ge0\\)이면 \\(36\\ge4x+2x^2\\)이다. 양의 근은 \\(-1+\\sqrt{19}\\)이다.",
    "choices": [
      "\\(\\sqrt{19}\\)",
      "\\(\\sqrt{19}-1\\)",
      "\\(\\sqrt{19}+1\\)",
      "\\(6\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("dg01a.chavel-s8-variation",[
  {
    "id": "dg01a.chavel-s8-variation.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "경계가 매끄러운 곡면 영역을 바깥 단위법선 속력 \\(1\\)로 움직이면 초기 넓이 변화율은 경계 길이인가?",
    "why": "넓이의 일차 변분 공식이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.chavel-s8-variation.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가우스–보네 정리에서 양의 방향으로 매개화한 매끄러운 원판 경계의 측지곡률 적분은 \\(2\\pi-\\int_D K\\,dA\\)인가? 측지곡률은 안쪽 법선 기준이다.",
    "why": "원판의 오일러 지표는 \\(1\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.chavel-s8-variation.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가우스곡률 적분이 \\(-\\pi\\)인 매끄러운 원판에서 양의 방향 경계의 측지곡률 적분을 \\(\\pi\\)로 나누어라. 측지곡률은 안쪽 법선 기준이다.",
    "why": "가우스–보네에 의해 \\(2\\pi-(-\\pi)=3\\pi\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("chavel",8,[
  "dg01a.chavel-s8-curvature-upper",
  "dg01a.chavel-s8-bol-fiala",
  "dg01a.chavel-s8-variation"
]);
MA.challenge.registerTopic("dg01a.chavel-s9-volume-tubes",[
  {
    "id": "dg01a.chavel-s9-volume-tubes.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 삼차원 공간에서 직선을 중심으로 한 일정 반지름 관의 수직 단면은 유클리드 원판인가?",
    "why": "직교 분해로 수직 단면의 계량이 유클리드 계량이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.chavel-s9-volume-tubes.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 삼차원 공간에서 길이 \\(3\\)인 직선 구간 위의 반지름 \\(2\\)인 수직 원판들의 합집합 부피를 \\(\\pi\\)로 나누어라. 끝 반구는 제외한다.",
    "why": "원기둥 부피는 \\(3\\pi\\cdot2^2=12\\pi\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "dg01a.chavel-s9-volume-tubes.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유클리드 사차원 공간의 넓이 \\(6\\)인 평면 직사각형 위에서 수직 반지름 \\(1\\) 원판들을 합친 사차원 부피를 \\(\\pi\\)로 나누어라.",
    "why": "직교 곱 영역이므로 \\(6\\pi\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.registerTopic("dg01a.chavel-s9-triangle-comparison",[
  {
    "id": "dg01a.chavel-s9-triangle-comparison.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "완비 다양체의 단면곡률이 \\(K\\ge0\\)일 때 두 최소 측지선으로 이루어진 경첩의 맞은편 거리는 같은 두 길이와 끼인각을 가진 유클리드 경첩보다 크지 않은가?",
    "why": "토포노고프 경첩 비교의 방향이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.chavel-s9-triangle-comparison.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단면곡률 \\(K\\ge0\\)인 완비 다양체에서 길이 \\(3,4\\)인 최소 측지선이 직각을 이룬다. 맞은편 거리의 유클리드 비교 상한은?",
    "why": "피타고라스 정리로 \\(5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "dg01a.chavel-s9-triangle-comparison.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단면곡률 \\(K\\ge0\\)인 완비 다양체의 비퇴화 최소 측지 삼각형에서 한 꼭짓점에 인접한 변 길이는 \\(5,8\\), 맞은편 변은 \\(7\\)이다. 그 꼭짓점 비교각의 코사인은?",
    "why": "유클리드 코사인 법칙으로 \\((25+64-49)/(2\\cdot5\\cdot8)=1/2\\)이다. 실제 각은 비교각 이상이다.",
    "written": {
      "type": "rational",
      "expected": "1/2"
    }
  }
]);
MA.challenge.registerTopic("dg01a.chavel-s9-finiteness",[
  {
    "id": "dg01a.chavel-s9-finiteness.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "고정 차원 닫힌 다양체에 단면곡률 절댓값 상한, 지름 상한, 부피의 양의 하한을 주면 미분동형 유형이 유한한가?",
    "why": "치거 유한성 정리의 조건이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.chavel-s9-finiteness.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "치거 유한성 정리는 주어진 경계 아래 가능한 리만 계량 자체가 유한하다고 말하는가?",
    "why": "유한한 것은 미분동형 유형이며 계량은 연속적으로 변할 수 있다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "dg01a.chavel-s9-finiteness.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위 정사각형 평탄 토러스의 한 변을 \\(1/m\\)으로 줄여 만든 직사각형 토러스는 \\(m\\to\\infty\\)일 때 부피의 공통 양의 하한을 잃는가?",
    "why": "넓이는 \\(1/m\\)으로 영에 접근한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("chavel",9,[
  "dg01a.chavel-s9-volume-tubes",
  "dg01a.chavel-s9-triangle-comparison",
  "dg01a.chavel-s9-finiteness"
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s2-hinge",[
  {
    "id": "dg01a.cheeger-ebin-s2-hinge.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단면곡률 하한 \\(K\\ge-1\\)인 완비 다양체에서 최소 측지선 경첩의 맞은편 길이는 곡률 \\(-1\\) 모형의 같은 경첩보다 크지 않은가?",
    "why": "경첩 비교는 곡률 하한에 대해 이 방향이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s2-hinge.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단면곡률 \\(K\\ge0\\)인 완비 다양체에서 길이 \\(3,5\\)의 최소 측지선이 \\(120^\\circ\\)를 이룬다. 맞은편 거리의 유클리드 비교 상한은?",
    "why": "코사인 법칙으로 제곱은 \\(9+25+15=49\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "dg01a.cheeger-ebin-s2-hinge.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단면곡률 하한 \\(K\\ge0\\)이 최소 경첩의 맞은편 거리에 유클리드 비교 하한도 보장하는가?",
    "why": "구면의 작은 직각 경첩은 유클리드 비교 길이보다 짧다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s2-angles",[
  {
    "id": "dg01a.cheeger-ebin-s2-angles.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단면곡률 \\(K\\ge0\\)인 완비 다양체의 비퇴화 최소 측지 삼각형의 각은 같은 세 변을 가진 유클리드 삼각형의 대응각 이상인가?",
    "why": "토포노고프 삼각형 비교이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s2-angles.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "세 변의 길이가 모두 같은 비퇴화 최소 측지 삼각형에서 단면곡률 하한이 \\(0\\)이면 각의 비교 하한은 몇 도인가?",
    "why": "유클리드 정삼각형의 각은 \\(60^\\circ\\)이다.",
    "written": {
      "type": "integer",
      "expected": "60"
    }
  },
  {
    "id": "dg01a.cheeger-ebin-s2-angles.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위 구면에서 서로 직교하는 세 단위 위치벡터를 꼭짓점으로 하고 짧은 대원호로 연결한 삼각형의 각 초과는 몇 도인가?",
    "why": "각이 모두 직각이므로 \\(270-180=90\\)이다.",
    "written": {
      "type": "integer",
      "expected": "90"
    }
  }
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s2-model-comparison",[
  {
    "id": "dg01a.cheeger-ebin-s2-model-comparison.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 평면에서는 토포노고프의 곡률 하한 \\(0\\) 경첩 비교에 등호가 성립하는가?",
    "why": "비교 모형 자체이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s2-model-comparison.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "곡률이 \\(-1\\)인 쌍곡평면을 단면곡률 하한 \\(0\\)인 다양체로 간주하여 토포노고프 비교를 적용할 수 있는가?",
    "why": "\\(-1\\ge0\\)이 아니므로 가정이 실패한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s2-model-comparison.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위 구면에서 북극에서 출발하여 서로 직각인 길이 \\(\\pi/2\\)의 최소 측지선 두 개의 끝점 사이 거리를 \\(\\pi/4\\)로 나눈 값은?",
    "why": "적도에서 경도 차가 \\(\\pi/2\\)인 두 점 사이 거리는 \\(\\pi/2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("cheeger-ebin",2,[
  "dg01a.cheeger-ebin-s2-hinge",
  "dg01a.cheeger-ebin-s2-angles",
  "dg01a.cheeger-ebin-s2-model-comparison"
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s3-quotients",[
  {
    "id": "dg01a.cheeger-ebin-s3-quotients.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "리 군이 다양체에 추이적으로 작용하면 모든 점이 하나의 궤도에 속하는가?",
    "why": "추이적 작용의 정의이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s3-quotients.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "동차공간 \\(SO(5)/SO(4)\\)의 실차원은?",
    "why": "차원 차이는 \\(10-6=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "dg01a.cheeger-ebin-s3-quotients.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "동차공간 \\(SU(4)/S(U(1)\\times U(3))\\)의 실차원은?",
    "why": "분자는 \\(15\\), 분모는 \\(1+9-1=9\\)차원이므로 차이는 \\(6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s3-invariant-metrics",[
  {
    "id": "dg01a.cheeger-ebin-s3-invariant-metrics.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "동차 리만 다양체에서 추이적인 등거리사상군의 작용은 스칼라곡률을 모든 점에서 같게 만드는가?",
    "why": "스칼라곡률은 등거리사상 불변량이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s3-invariant-metrics.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "동차공간 \\(G/H\\)의 원점 접공간에서 등방군 \\(H\\)에 불변인 양의 정부호 내적은 \\(G\\)-불변 리만 계량을 정의하는가?",
    "why": "추이적인 작용으로 내적을 옮기며 등방군 불변성이 잘 정의됨을 보장한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s3-invariant-metrics.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "동차 리만 다양체는 반드시 모든 단면에서 동일한 단면곡률을 갖는가?",
    "why": "표준 곱 계량을 가진 \\(S^2\\times S^2\\)에는 곡률 \\(1\\)인 접평면과 곡률 \\(0\\)인 혼합평면이 있다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s3-bi-invariant",[
  {
    "id": "dg01a.cheeger-ebin-s3-bi-invariant.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "양쪽 불변 계량을 가진 리 군에서 좌측 불변 벡터장들의 레비치비타 접속은 \\(\\nabla_XY=[X,Y]/2\\)인가?",
    "why": "내적의 수반 불변성을 코줄 공식에 대입한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s3-bi-invariant.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양쪽 불변 양의 정부호 계량에서 직교정규 좌측 불변 벡터장 \\(X,Y\\)의 교환자 길이가 \\(3\\)이다. 구면의 곡률을 양으로 정하는 관례에서 단면곡률은?",
    "why": "단면곡률은 교환자 길이 제곱의 사분의 일이다.",
    "written": {
      "type": "rational",
      "expected": "9/4"
    }
  },
  {
    "id": "dg01a.cheeger-ebin-s3-bi-invariant.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "아벨 리 군의 양쪽 불변 리만 계량의 단면곡률은 영인가?",
    "why": "리 괄호가 모두 영이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("cheeger-ebin",3,[
  "dg01a.cheeger-ebin-s3-quotients",
  "dg01a.cheeger-ebin-s3-invariant-metrics",
  "dg01a.cheeger-ebin-s3-bi-invariant"
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s6-rigidity",[
  {
    "id": "dg01a.cheeger-ebin-s6-rigidity.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "완비 단일연결 다양체에서 \\(1/4<K\\le1\\)이면 고전적 구면 정리의 결론은 위상동형인가?",
    "why": "고전 정리는 구면과의 위상동형을 준다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s6-rigidity.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "고전적 엄밀 핀칭 정리의 하한을 \\(K\\ge1/4\\)로 완화해도 결론이 항상 성립하는가?",
    "why": "표준 복소사영평면은 경계 핀칭의 반례이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s6-rigidity.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 \\(\\mathbb CP^2\\)와 표준 \\(S^4\\)가 위상동형이 아님을 직접 구별하는 불변량은?",
    "why": "\\(H_2(\\mathbb CP^2;\\mathbb Z)\\cong\\mathbb Z\\)인 반면 \\(H_2(S^4;\\mathbb Z)=0\\)이다. 둘 다 단일연결이고 닫힌 가향 사차원 다양체이다.",
    "choices": [
      "실차원",
      "기본군",
      "이차 정수 호몰로지",
      "최고차 정수 호몰로지"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s6-rank-one-models",[
  {
    "id": "dg01a.cheeger-ebin-s6-rank-one-models.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소사영공간 \\(\\mathbb CP^2\\)의 실차원은?",
    "why": "복소차원의 두 배이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "dg01a.cheeger-ebin-s6-rank-one-models.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 복소사영평면의 이차 정수 호몰로지의 계수는?",
    "why": "복소사영평면의 세포는 차원 \\(0,2,4\\)에 하나씩 있다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "dg01a.cheeger-ebin-s6-rank-one-models.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 복소사영공간의 단면곡률 최댓값을 \\(4\\)로 정규화하면 복소차원 \\(2\\) 이상에서 최솟값은?",
    "why": "푸비니–슈투디 계량의 핀칭 비율은 \\(1/4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s6-covering",[
  {
    "id": "dg01a.cheeger-ebin-s6-covering.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "국소 등거리 피복은 단면곡률 범위를 보존하는가?",
    "why": "곡률은 국소 계량에 의해 정해진다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s6-covering.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 연결 다양체의 곡률이 \\(1/4<K\\le1\\)이면 그 보편피복은 고전적 구면 정리에 의해 위상적 구면인가?",
    "why": "피복은 완비이며 같은 곡률 경계를 만족한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s6-covering.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "곡률 \\(1\\)인 표준 \\(\\mathbb RP^5\\)의 보편피복 차수는?",
    "why": "대척사상으로 얻는 이중 피복이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("cheeger-ebin",6,[
  "dg01a.cheeger-ebin-s6-rigidity",
  "dg01a.cheeger-ebin-s6-rank-one-models",
  "dg01a.cheeger-ebin-s6-covering"
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s7-strong-pinching",[
  {
    "id": "dg01a.cheeger-ebin-s7-strong-pinching.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "미분가능 구면 정리의 결론인 표준 구면과의 미분동형은 위상동형도 함의하는가?",
    "why": "미분동형은 특히 위상동형이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s7-strong-pinching.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "고전적 미분가능 구면 정리의 한 형태는 차원에 따른 충분히 강한 양의 곡률 핀칭 상수를 사용한다는 설명이 옳은가?",
    "why": "이 장의 정리는 곡률 범위가 상수 양의 곡률에 충분히 가까울 때 표준 매끄러운 구면을 얻는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s7-strong-pinching.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "고전적 위상 구면 정리의 결론만으로 고차원에서 매끄러운 구조가 표준이라고 자동으로 결론 내릴 수 있는가?",
    "why": "이국적 구면은 위상동형과 미분동형의 차이를 보여 준다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s7-metric-rescale",[
  {
    "id": "dg01a.cheeger-ebin-s7-metric-rescale.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "양의 상수 \\(c\\)에 의한 계량 확대 \\(g\\mapsto cg\\)는 다양체의 매끄러운 구조를 바꾸지 않는가?",
    "why": "계량만 바뀌고 매끄러운 아틀라스는 그대로이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s7-metric-rescale.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "곡률 범위가 \\([18,20]\\)일 때 최대 곡률을 \\(1\\)로 정규화한 뒤의 최소 곡률은?",
    "why": "계량을 \\(20\\)배하여 최소 곡률을 \\(18/20\\)으로 만든다.",
    "written": {
      "type": "rational",
      "expected": "9/10"
    }
  },
  {
    "id": "dg01a.cheeger-ebin-s7-metric-rescale.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "완비 단일연결 \\(n\\)-차원 다양체에 대해 정규화 곡률 범위 \\((\\delta_n,1]\\)에서 미분가능 구면 정리가 성립한다고 하자. 어떤 조건이 단면곡률 범위 \\([a,b]\\), \\(0<a\\le b\\)에 대해 이 정리의 가정을 직접 보장하는가?",
    "why": "계량을 \\(b\\)배하면 단면곡률 범위가 \\([a/b,1]\\)이 된다. 엄밀한 하한을 위해 \\(a>b\\delta_n\\)이 필요하다.",
    "choices": [
      "\\(a+b>\\delta_n\\)",
      "\\(ab>\\delta_n\\)",
      "\\(b/a<\\delta_n\\)",
      "\\(a>b\\delta_n\\)"
    ],
    "answerIndex": 3
  }
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s7-smooth-consequences",[
  {
    "id": "dg01a.cheeger-ebin-s7-smooth-consequences.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 구면과 미분동형인 다양체에는 표준 구면의 둥근 계량을 당겨올 수 있는가?",
    "why": "미분동형을 통한 당김은 매끄러운 리만 계량을 준다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s7-smooth-consequences.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 \\(S^8\\)과 미분동형인 다양체의 실수 계수 베티 수들의 합은?",
    "why": "차원 \\(0,8\\)에서만 각각 \\(1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dg01a.cheeger-ebin-s7-smooth-consequences.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "구면과 미분동형이라는 결론은 주어진 리만 계량이 반드시 상수 단면곡률이라는 뜻인가?",
    "why": "둥근 계량의 충분히 작은 비상수 매끄러운 변형도 같은 매끄러운 다양체 위에 있다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("cheeger-ebin",7,[
  "dg01a.cheeger-ebin-s7-strong-pinching",
  "dg01a.cheeger-ebin-s7-metric-rescale",
  "dg01a.cheeger-ebin-s7-smooth-consequences"
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s8-soul",[
  {
    "id": "dg01a.cheeger-ebin-s8-soul.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "완비 연결 비콤팩트 비음 단면곡률 다양체의 영혼은 콤팩트한 경계 없는 부분다양체로 잡을 수 있는가?",
    "why": "영혼 정리의 결론이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s8-soul.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "영혼 정리에 따르면 원래 다양체는 영혼의 법다발 전체 공간과 미분동형인가?",
    "why": "법다발이 비콤팩트 다양체의 매끄러운 유형을 기술한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s8-soul.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "완비 연결 비콤팩트 비음 단면곡률 사차원 다양체의 영혼이 \\(S^1\\)이면 반드시 성립하는 것은?",
    "why": "법다발 전체 공간은 영단면으로 변형수축한다. 따라서 원과 호모토피 동치이지만 주어진 계량이 표준 곱 계량일 필요는 없다.",
    "choices": [
      "단일연결이다.",
      "기본군이 \\(\\mathbb Z\\)이다.",
      "주어진 계량의 단면곡률은 모두 영이다.",
      "사차원 정수 호몰로지가 \\(\\mathbb Z\\)이다."
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s8-convexity",[
  {
    "id": "dg01a.cheeger-ebin-s8-convexity.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "완전 볼록 부분집합은 그 안의 두 점을 잇는 모든 측지선 구간을 포함해야 하는가?",
    "why": "완전 볼록성은 최소 측지선뿐 아니라 모든 측지선 구간에 대한 조건이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s8-convexity.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 곱 계량의 \\(S^2\\times\\mathbb R\\)에서 \\(S^2\\times\\{0\\}\\)은 완전 측지 부분다양체인가?",
    "why": "곱 접속에서 실수 성분의 초기 속력이 영이면 계속 영이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s8-convexity.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 곱 계량의 \\(S^2\\times\\mathbb R\\)에서 \\(S^2\\times\\{0\\}\\)은 완전 볼록한가?",
    "why": "측지선의 실수 좌표는 매개변수의 일차식이므로 두 끝이 영이면 항상 영이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s8-soul-topology",[
  {
    "id": "dg01a.cheeger-ebin-s8-soul-topology.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 곱 \\(S^2\\times\\mathbb R^3\\)의 영혼으로 \\(S^2\\times\\{0\\}\\)을 선택할 때 영혼의 차원은?",
    "why": "영혼은 이차원 구면이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dg01a.cheeger-ebin-s8-soul-topology.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "오차원 비음 단면곡률 다양체가 이차원 영혼을 갖는다면 그 법다발의 섬유 차원은?",
    "why": "여차원은 \\(5-2=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dg01a.cheeger-ebin-s8-soul-topology.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "영혼이 이차원 토러스인 완비 비콤팩트 비음 단면곡률 다양체의 이차 정수 호몰로지의 계수는?",
    "why": "법다발은 영단면으로 변형수축되고 토러스의 최고차 호몰로지 계수는 \\(1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("cheeger-ebin",8,[
  "dg01a.cheeger-ebin-s8-soul",
  "dg01a.cheeger-ebin-s8-convexity",
  "dg01a.cheeger-ebin-s8-soul-topology"
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s9-universal-cover",[
  {
    "id": "dg01a.cheeger-ebin-s9-universal-cover.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 연결 비양 단면곡률 다양체의 보편피복은 유클리드 공간과 미분동형인가?",
    "why": "카르탕–하다마르 정리에 따른다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s9-universal-cover.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 연결 비양 단면곡률 다양체의 이차 호모토피군의 계수를 구하라. 자명군의 계수는 영이다.",
    "why": "보편피복이 축약 가능하므로 모든 이차 이상의 호모토피군은 자명하다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "dg01a.cheeger-ebin-s9-universal-cover.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "양의 차원을 가진 닫힌 단일연결 다양체가 비양 단면곡률 계량을 가질 수 있는가?",
    "why": "그 자체가 유클리드 공간과 미분동형이어야 하므로 콤팩트성과 모순이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s9-fundamental-group",[
  {
    "id": "dg01a.cheeger-ebin-s9-fundamental-group.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 비양 단면곡률 다양체의 기본군은 비자명 유한 위수 원소를 갖지 않는가?",
    "why": "유한 위수 등거리사상은 하다마르 공간에서 고정점을 가지지만 비자명 피복변환은 고정점이 없다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s9-fundamental-group.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "평탄 토러스의 기본군은 비양 단면곡률 가정 아래 \\(\\mathbb Z^2\\)가 가능하다는 예인가?",
    "why": "이차원 평탄 토러스의 기본군은 정확히 \\(\\mathbb Z^2\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s9-fundamental-group.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 비양 단면곡률 다양체의 기본군으로 다음 중 불가능한 것은? 군은 추상군으로 주어진다.",
    "why": "유한 위수의 비자명 원소는 하다마르 보편피복에서 고정점을 가져야 하므로 자유로운 피복변환이 될 수 없다. 나머지는 평탄 토러스의 기본군으로 실현된다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^3\\)",
      "\\(\\mathbb Z\\times(\\mathbb Z/2)\\)",
      "\\(\\mathbb Z^4\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("dg01a.cheeger-ebin-s9-flat-strips",[
  {
    "id": "dg01a.cheeger-ebin-s9-flat-strips.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "완비 단일연결 비양 단면곡률 다양체에서 유계 거리를 유지하는 서로 다른 두 완전 측지선의 상이 평탄 띠를 경계 짓는가? 같은 방향으로 단위속력 매개화하며 상은 서로 다르다고 하자.",
    "why": "평탄 띠 정리이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s9-flat-strips.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "엄밀히 음인 단면곡률 다양체의 보편피복에서 양의 폭을 가진 평탄 띠가 존재할 수 있는가?",
    "why": "평탄 띠의 내부 접평면은 곡률 영이므로 엄밀한 음의 곡률에 모순이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "dg01a.cheeger-ebin-s9-flat-strips.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 평면에서 평행한 두 직선 사이 거리가 \\(2\\)이고 양쪽 직선 위 대응 구간 길이가 \\(3\\)일 때 수직 끝변으로 닫은 평탄 띠 직사각형의 넓이는?",
    "why": "폭과 길이의 곱은 \\(6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("cheeger-ebin",9,[
  "dg01a.cheeger-ebin-s9-universal-cover",
  "dg01a.cheeger-ebin-s9-fundamental-group",
  "dg01a.cheeger-ebin-s9-flat-strips"
]);
MA.challenge.registerTopic("dg01a.jost-s7-symmetric",[
  {
    "id": "dg01a.jost-s7-symmetric.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "리만 대칭공간에서 각 점을 중심으로 하는 측지 대칭은 등거리사상인가?",
    "why": "리만 대칭공간의 정의이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.jost-s7-symmetric.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "리만 대칭공간에서 곡률 텐서의 공변미분은 영인가?",
    "why": "점대칭의 미분이 음의 항등이므로 홀수 차수의 공변 곡률미분 텐서는 영이어야 한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.jost-s7-symmetric.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 리만 대칭공간은 일정한 단면곡률을 갖는가?",
    "why": "단위 구면 두 개의 리만 곱은 대칭공간이지만 혼합 접평면의 곡률은 영이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01a.jost-s7-kahler",[
  {
    "id": "dg01a.jost-s7-kahler.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "켈러 다양체의 복소구조 \\(J\\)는 레비치비타 접속에 대해 평행인가?",
    "why": "켈러 조건의 동치 표현은 \\(\\nabla J=0\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.jost-s7-kahler.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소차원 \\(3\\)인 켈러 다양체의 실차원은?",
    "why": "복소차원의 두 배이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dg01a.jost-s7-kahler.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "에르미트 계량이 주어진 복소 다양체는 그 기본 이차형식의 닫힘 조건을 확인하지 않아도 항상 켈러인가?",
    "why": "에르미트 조건만으로는 \\(d\\omega=0\\)이 따라오지 않는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01a.jost-s7-kahler-form",[
  {
    "id": "dg01a.jost-s7-kahler-form.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "켈러 형식을 \\(\\omega(X,Y)=g(JX,Y)\\)로 정의할 때 단위벡터 \\(X\\)에 대해 \\(\\omega(X,JX)=1\\)인가?",
    "why": "\\(J\\)가 등거리이므로 \\(g(JX,JX)=1\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.jost-s7-kahler-form.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 \\(\\mathbb C^2\\)에서 \\(\\omega=dx_1\\wedge dy_1+dx_2\\wedge dy_2\\)일 때 \\(\\omega^2\\)의 복소 방향 부피형식 \\(dx_1\\wedge dy_1\\wedge dx_2\\wedge dy_2\\)에 대한 계수는?",
    "why": "두 혼합항이 같은 부호로 더해진다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dg01a.jost-s7-kahler-form.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소차원 \\(3\\)인 켈러 다양체에서 복소 방향 리만 부피형식에 대한 \\(\\omega^3\\)의 계수는? \\(\\omega(X,Y)=g(JX,Y)\\)로 정한다.",
    "why": "\\(\\omega^3=3!\\,dV_g\\)이므로 \\(6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("jost",7,[
  "dg01a.jost-s7-symmetric",
  "dg01a.jost-s7-kahler",
  "dg01a.jost-s7-kahler-form"
]);
MA.challenge.registerTopic("dg01a.jost-s8-morse-index",[
  {
    "id": "dg01a.jost-s8-morse-index.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "함수 \\(f(x,y)=2x^2-3y^2\\)의 원점에서 모스 지수는?",
    "why": "헤세 행렬에 음의 고윳값이 하나 있다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "dg01a.jost-s8-morse-index.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "함수 \\(f(x,y,z)=2xy-z^2\\)의 원점에서 모스 지수는?",
    "why": "헤세 행렬의 고윳값은 \\(2,-2,-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dg01a.jost-s8-morse-index.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "함수 \\(f(x,y,z,w)=x^2+4xy+y^2-2z^2+3w^2\\)의 원점에서 모스 지수는?",
    "why": "헤세 행렬의 첫 블록은 \\(\\begin{pmatrix}2&4\\\\4&2\\end{pmatrix}\\)이며 고윳값은 \\(6,-2\\)이다. 나머지 고윳값은 \\(-4,6\\)이므로 음의 고윳값은 두 개이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.registerTopic("dg01a.jost-s8-morse-flow",[
  {
    "id": "dg01a.jost-s8-morse-flow.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "음의 기울기 흐름 \\(\\dot x=-\\nabla f(x)\\)을 따라 함수값은 증가하지 않는가?",
    "why": "연쇄법칙으로 변화율은 기울기 길이 제곱의 음수이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.jost-s8-morse-flow.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 계량에서 \\(f(x,y,z)=-x^2-y^2+z^2\\)의 원점에 대한 음의 기울기 흐름의 불안정 다양체 차원은?",
    "why": "음의 헤세 방향 두 개가 순방향 흐름에서 팽창한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dg01a.jost-s8-morse-flow.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 구면 \\(S^2\\) 위의 모스 함수가 지수 \\(0,1,2\\)인 임계점을 각각 \\(2,3,3\\)개 가진다. 이 수들의 교대합은?",
    "why": "\\(2-3+3=2\\)이며 오일러 지표와 일치한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.registerTopic("dg01a.jost-s8-floer-complex",[
  {
    "id": "dg01a.jost-s8-floer-complex.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 등급을 가진 호몰로지형 플뢰어 사슬복합체에서 미분이 차수를 하나 낮춘다는 관례를 사용하면 미분의 제곱은 영이어야 하는가?",
    "why": "사슬복합체의 핵심 조건이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.jost-s8-floer-complex.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정칙성과 콤팩트성 등 필요한 조건이 갖춰진 플뢰어 이론에서 미분은 일반적으로 지수 차가 하나인 궤적의 계수와 관련되는가?",
    "why": "평행이동으로 나눈 영차원 궤적 공간의 계수가 미분을 정의한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01a.jost-s8-floer-complex.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "계수체 \\(\\mathbb F_2\\) 위에서 \\(C_1\\)의 차원이 \\(3\\), 미분 \\(d_1:C_1\\to C_0\\)의 계수가 \\(1\\), \\(d_2:C_2\\to C_1\\)의 계수가 \\(1\\)이다. \\(d_1d_2=0\\)일 때 \\(H_1\\)의 차원은?",
    "why": "핵의 차원 \\(3-1=2\\)에서 상의 차원 \\(1\\)을 뺀다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("jost",8,[
  "dg01a.jost-s8-morse-index",
  "dg01a.jost-s8-morse-flow",
  "dg01a.jost-s8-floer-complex"
]);
MA.challenge.registerTopic("dg01b.jost-s11-ginzburg-landau",[
  {
    "id": "dg01b.jost-s11-ginzburg-landau.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 스칼라장 \\(u\\)의 퍼텐셜 \\(V(u)=(1-\\lvert u\\rvert^2)^2/4\\)에서 \\(u=1\\)일 때 \\(V\\)의 값은?",
    "why": "\\(\\lvert u\\rvert^2=1\\)이므로 퍼텐셜은 0이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "dg01b.jost-s11-ginzburg-landau.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수장 \\(u\\)의 에너지 밀도가 \\((u')^2/2+(1-u^2)^2/4\\)이다. 상수장 \\(u=3\\)의 밀도는?",
    "why": "미분항은 0이고 \\((1-9)^2/4=16\\)이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "dg01b.jost-s11-ginzburg-landau.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "국소 위상 변환 \\(u\\mapsto e^{i\\theta}u\\)는 \\(\\lvert u\\rvert^2\\)를 보존한다.",
    "why": "복소 지수의 절댓값이 1이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01b.jost-s11-seiberg-witten",[
  {
    "id": "dg01b.jost-s11-seiberg-witten.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "스핀 구조의 일반화인 스핀복소 구조에서 스피너와 함께 등장하는 선다발은?",
    "why": "스핀복소 구조에는 행렬식 복소 선다발이 수반된다.",
    "choices": [
      "행렬식 복소 선다발",
      "실수 접선다발",
      "정규 직교 틀다발",
      "밀도 다발"
    ],
    "answerIndex": 0
  },
  {
    "id": "dg01b.jost-s11-seiberg-witten.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "세이버그–위튼 방정식을 \\(D_A\\psi=0, F_A^+=q(\\psi)\\)로 쓰고 \\(q(0)=0\\)이라 하자. \\(\\psi=0\\)인 해에서는 \\(F_A^+=0\\)이다.",
    "why": "두 번째 방정식에 영 스피너를 대입한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.jost-s11-seiberg-witten.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "향이 주어진 유클리드 4공간에서 호지 별 연산자 \\(*\\)의 2형식 위 고윳값 \\(+1\\)의 중복도는?",
    "why": "2형식 공간은 차원 6이며 자기쌍대 부분과 반자기쌍대 부분의 차원은 각각 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.registerTopic("dg01b.jost-s11-sigma-model",[
  {
    "id": "dg01b.jost-s11-sigma-model.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "비선형 시그마 모형의 보손 에너지 \\(E(\\phi)=\\frac12\\int_M\\lvert d\\phi\\rvert^2\\)는 상수 사상에서 0이다.",
    "why": "상수 사상의 미분은 영이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.jost-s11-sigma-model.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 계량의 평탄한 단위 정사각형에서 \\(\\phi(x,y)=(2x,3y)\\)의 디리클레 에너지 \\(\\int\\lvert d\\phi\\rvert^2\\)는? 계수 \\(1/2\\)는 넣지 않는다.",
    "why": "미분의 제곱 노름은 \\(4+9=13\\)이며 면적은 1이다.",
    "written": {
      "type": "integer",
      "expected": "13"
    }
  },
  {
    "id": "dg01b.jost-s11-sigma-model.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "2차원 정의역의 계량을 \\(g\\mapsto 9g\\)로 바꾸고 표적 계량과 사상은 고정한다. 디리클레 에너지의 배율은?",
    "why": "미분의 제곱 노름은 \\(1/9\\)배, 면적 요소는 9배가 되어 상쇄된다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("jost",11,[
  "dg01b.jost-s11-ginzburg-landau",
  "dg01b.jost-s11-seiberg-witten",
  "dg01b.jost-s11-sigma-model"
]);
MA.challenge.registerTopic("dg01b.kn1-s2-horizontal-distribution",[
  {
    "id": "dg01b.kn1-s2-horizontal-distribution.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "주다발 \\(P\\to M\\)의 연결에서 수평 공간은 수직 공간의 직접합 보공간이다.",
    "why": "정의에 의해 \\(T_pP=H_p\\oplus V_p\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.kn1-s2-horizontal-distribution.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "바탕 다양체의 차원이 7이고 구조군의 차원이 3인 주다발에서 수평 공간의 차원은?",
    "why": "수평 공간은 사영의 미분을 통해 바탕의 접공간과 동형이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "dg01b.kn1-s2-horizontal-distribution.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "주다발 연결의 수평 공간은 언제나 적분가능하다.",
    "why": "곡률이 0이 아닐 수 있으며, 이때 수평 분포는 적분가능하지 않다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01b.kn1-s2-connection-form",[
  {
    "id": "dg01b.kn1-s2-connection-form.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "오른쪽 주군 작용을 쓰고 기본 수직 벡터를 \\(A^*_p=\\frac{d}{dt}\\big\\vert_{t=0}p\\exp(tA)\\)로 정의한다. 연결 형식 \\(\\omega(A^*)\\)는?",
    "why": "연결 형식은 기본 수직 벡터에서 생성원을 재현한다.",
    "choices": [
      "\\(-A\\)",
      "\\(0\\)",
      "\\(A\\)",
      "\\(2A\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dg01b.kn1-s2-connection-form.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가환 구조군의 국소 연결 형식이 \\(A=3x\\,dy-2y\\,dx\\)이다. 곡률을 \\(F=dA\\)로 정의할 때 \\(F\\)의 \\(dx\\wedge dy\\) 계수는?",
    "why": "\\(dA=3dx\\wedge dy-2dy\\wedge dx=5dx\\wedge dy\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "dg01b.kn1-s2-connection-form.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "행렬값 연결 \\(A=Xdx+Ydy\\)에서 \\(X=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}\\), \\(Y=\\begin{pmatrix}0&3\\\\0&0\\end{pmatrix}\\)이다. \\(F=dA+A\\wedge A\\)의 \\(dx\\wedge dy\\) 계수 행렬의 (1,2) 성분은?",
    "why": "상수 행렬이므로 \\(F=[X,Y]dx\\wedge dy\\)이고 해당 성분은 \\(3-(-3)=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.registerTopic("dg01b.kn1-s2-holonomy",[
  {
    "id": "dg01b.kn1-s2-holonomy.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "한 점에서 시작해 같은 점으로 돌아오는 곡선의 평행이동은 해당 섬유의 자기동형을 준다.",
    "why": "평행이동의 역은 역방향 곡선에 따른 평행이동이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.kn1-s2-holonomy.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "곡률이 0인 연결은 바탕의 기본군과 무관하게 항상 자명한 홀로노미를 갖는다.",
    "why": "원 위 평탄한 선다발 연결은 비자명한 단일값 변환을 가질 수 있다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "dg01b.kn1-s2-holonomy.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결이 평탄하고 바탕이 연결이며 단일연결일 때 전체 홀로노미군은?",
    "why": "평탄한 연결의 평행이동은 끝점을 고정한 호모토피에 불변이고 모든 고리가 수축된다.",
    "choices": [
      "무한 순환군",
      "2차 순환군",
      "자명군",
      "구조군 전체가 반드시 된다"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("kn1",2,[
  "dg01b.kn1-s2-horizontal-distribution",
  "dg01b.kn1-s2-connection-form",
  "dg01b.kn1-s2-holonomy"
]);
MA.challenge.registerTopic("dg01b.kn1-s6-affine-transformations",[
  {
    "id": "dg01b.kn1-s6-affine-transformations.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "아핀 연결을 보존하는 미분동형사상은 아핀 매개변수를 갖는 측지선을 측지선으로 보낸다.",
    "why": "연결 보존에 의해 측지선 방정식이 그대로 옮겨진다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.kn1-s6-affine-transformations.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 평탄 연결을 갖는 평면에서 아핀 변환 \\(f(x,y)=(2x+y,3y-1)\\)의 야코비 행렬식은?",
    "why": "선형 부분은 삼각행렬이며 대각성분의 곱은 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dg01b.kn1-s6-affine-transformations.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 평탄 연결을 보존하는 모든 평면 아핀 변환은 유클리드 등거리변환이다.",
    "why": "균일 확대는 연결을 보존하지만 길이를 보존하지 않는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01b.kn1-s6-isometries",[
  {
    "id": "dg01b.kn1-s6-isometries.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "리만 등거리변환은 레비치비타 연결을 보존한다.",
    "why": "계량 적합성과 비틀림이 없다는 성질에 의한 유일성을 적용한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.kn1-s6-isometries.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 평면에서 벡터장 \\(X=-3y\\partial_x+3x\\partial_y\\)의 흐름은 회전이다. 반시계 방향을 양으로 할 때 각속도는?",
    "why": "흐름 방정식은 \\(x'=-3y, y'=3x\\)이므로 각속도는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dg01b.kn1-s6-isometries.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 유클리드 4공간의 킬링 벡터장 공간의 차원은?",
    "why": "평행이동 4개와 반대칭 선형 생성원 \\(4\\cdot3/2=6\\)개가 있다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  }
]);
MA.challenge.registerTopic("dg01b.kn1-s6-conformal-transformations",[
  {
    "id": "dg01b.kn1-s6-conformal-transformations.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "등각 미분동형사상 \\(f\\)가 \\(f^*g=e^{2u}g\\)를 만족하면 접벡터 사이의 각을 보존한다.",
    "why": "각의 코사인 공식에서 양의 공통 배율이 소거된다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.kn1-s6-conformal-transformations.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 3공간에서 \\(f(x)=4x\\)가 계량을 몇 배로 바꾸는가? 즉 \\(f^*g=cg\\)의 \\(c\\)를 구하라.",
    "why": "각 접벡터가 4배가 되므로 내적은 16배이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "dg01b.kn1-s6-conformal-transformations.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "평탄한 3차원 계량을 \\(\\tilde g=25g\\)로 바꾸었다. 같은 영역의 부피 배율은?",
    "why": "길이가 5배이고 3차원 부피는 \\(5^3=125\\)배이다.",
    "written": {
      "type": "integer",
      "expected": "125"
    }
  }
]);
MA.challenge.assignTopics("kn1",6,[
  "dg01b.kn1-s6-affine-transformations",
  "dg01b.kn1-s6-isometries",
  "dg01b.kn1-s6-conformal-transformations"
]);
MA.challenge.registerTopic("dg01b.kn2-s8-first-variation",[
  {
    "id": "dg01b.kn2-s8-first-variation.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "끝점을 고정한 매끄러운 정칙 곡선의 길이 변분에서 단위속력 측지선은 임계점이다.",
    "why": "제1변분의 경계항과 가속도 항이 모두 사라진다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.kn2-s8-first-variation.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 평면의 곡선족 \\(\\gamma_s(t)=((2+s)t,0)\\), \\(0\\le t\\le 3\\)에서 \\(s=0\\)의 길이 제1변분은?",
    "why": "0 근방에서 길이는 \\(3(2+s)\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dg01b.kn2-s8-first-variation.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "끝점을 고정한 길이 함수의 임계점은 반드시 전역 최소점이다.",
    "why": "구면의 긴 대원 호는 측지선이지만 더 짧은 호가 존재한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01b.kn2-s8-second-variation",[
  {
    "id": "dg01b.kn2-s8-second-variation.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위속력 측지선의 길이 제2변분에서 평행한 방향의 변분과 수직 방향의 변분은 역할이 다르다.",
    "why": "길이의 매개화 불변성 때문에 지표형식은 수직 성분에 적용된다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.kn2-s8-second-variation.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "평면의 단위속력 직선 구간 \\(0\\le t\\le1\\)에서 수직 변분장 \\(V=t(1-t)E\\), \\(E\\)는 평행 단위벡터이다. 지표형식 \\(I(V,V)=\\int_0^1(1-2t)^2dt\\)의 값은?",
    "why": "적분하면 \\(1-2+4/3=1/3\\)이다.",
    "written": {
      "type": "rational",
      "expected": "1/3"
    }
  },
  {
    "id": "dg01b.kn2-s8-second-variation.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단면곡률 \\(K=4\\)인 곡면의 단위속력 측지선에서 \\(0\\le t\\le\\pi\\), 수직장 \\(V=\\sin(t)E\\)를 택한다. \\(I=\\int_0^\\pi((f')^2-Kf^2)dt\\)의 부호는?",
    "why": "사인과 코사인의 제곱 적분이 같으므로 \\(I=-3\\pi/2\\)이다.",
    "choices": [
      "양수",
      "0",
      "정의되지 않음",
      "음수"
    ],
    "answerIndex": 3
  }
]);
MA.challenge.registerTopic("dg01b.kn2-s8-conjugate-points",[
  {
    "id": "dg01b.kn2-s8-conjugate-points.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "측지선 내부에 시작점의 켤레점이 존재하면 그 측지선 전체는 길이 최소가 될 수 없다.",
    "why": "켤레점 이후까지 연장하면 지표형식에 음의 방향이 존재한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.kn2-s8-conjugate-points.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "곡률 \\(K=9\\)인 구면의 단위속력 측지선에서 첫 켤레점까지의 거리는?",
    "why": "수직 야코비 방정식 \\(f''+9f=0\\)에서 처음 양의 영점은 \\(\\pi/3\\)이다.",
    "choices": [
      "\\(2\\pi/3\\)",
      "\\(3\\pi\\)",
      "\\(\\pi/9\\)",
      "\\(\\pi/3\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "dg01b.kn2-s8-conjugate-points.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단면곡률 1인 5차원 단위구면의 단위속력 측지선에서 거리 \\(\\pi\\)에 있는 켤레점의 중복도는?",
    "why": "시작점에서 영인 수직 야코비 장은 4차원이며 모두 거리 \\(\\pi\\)에서 사라진다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("kn2",8,[
  "dg01b.kn2-s8-first-variation",
  "dg01b.kn2-s8-second-variation",
  "dg01b.kn2-s8-conjugate-points"
]);
MA.challenge.registerTopic("dg01b.kn2-s9-complex-structures",[
  {
    "id": "dg01b.kn2-s9-complex-structures.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 차원 4인 복소 다양체의 실수 차원은?",
    "why": "각 복소 좌표가 두 실수 좌표를 준다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "dg01b.kn2-s9-complex-structures.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 다양체의 정칙 좌표 전이 함수의 미분은 복소 선형이다.",
    "why": "정칙성에 의해 코시–리만 방정식이 성립한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.kn2-s9-complex-structures.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "거의 복소 구조 \\(J^2=-\\mathrm{Id}\\)만 주어지면 항상 정칙 좌표계가 존재한다.",
    "why": "적분가능성이 추가로 필요하며 니옌하위스 텐서가 장애가 된다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01b.kn2-s9-hermitian-kahler",[
  {
    "id": "dg01b.kn2-s9-hermitian-kahler.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "켈러 계량의 기본 2형식 \\(\\omega(X,Y)=g(JX,Y)\\)는 닫혀 있다.",
    "why": "이는 켈러 조건의 한 표현이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.kn2-s9-hermitian-kahler.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 복소평면에서 \\(J\\partial_x=\\partial_y\\), 계량 \\(g=7(dx^2+dy^2)\\)이다. \\(\\omega= g(J\\cdot,\\cdot)\\)의 \\(dx\\wedge dy\\) 계수는?",
    "why": "\\(\\omega(\\partial_x,\\partial_y)=g(\\partial_y,\\partial_y)=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "dg01b.kn2-s9-hermitian-kahler.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 2공간에서 표준 켈러 계량을 임의의 양의 함수 \\(h\\)로 곱해도 항상 켈러 계량이다.",
    "why": "\\(d(h\\omega)=dh\\wedge\\omega\\)이며 예를 들어 \\(h=e^{x_1}\\)이면 영이 아니다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01b.kn2-s9-complex-forms",[
  {
    "id": "dg01b.kn2-s9-complex-forms.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 좌표 \\(z=x+iy\\)에서 \\(d\\bar z\\)의 형은?",
    "why": "반정칙 좌표의 미분은 (0,1)형이다.",
    "choices": [
      "\\((2,0)\\)",
      "\\((1,1)\\)",
      "\\((1,0)\\)",
      "\\((0,1)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "dg01b.kn2-s9-complex-forms.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 3차원 접공간에서 복소수 위 (1,2)형 외형식 공간의 차원은?",
    "why": "\\(\\binom31\\binom32=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "dg01b.kn2-s9-complex-forms.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소평면에서 \\(f=z^2\\bar z\\)라 하자. \\(z=2\\)에서 \\(\\bar\\partial f=a\\,d\\bar z\\)의 계수 \\(a\\)는?",
    "why": "\\(z\\)를 고정하고 \\(\\bar z\\)로 미분하면 \\(z^2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("kn2",9,[
  "dg01b.kn2-s9-complex-structures",
  "dg01b.kn2-s9-hermitian-kahler",
  "dg01b.kn2-s9-complex-forms"
]);
MA.challenge.registerTopic("dg01b.kn2-s10-quotients",[
  {
    "id": "dg01b.kn2-s10-quotients.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 리 부분군 \\(H\\)에 대해 리 군 \\(G\\)의 몫 \\(G/H\\)는 매끄러운 다양체이다.",
    "why": "닫힌 부분군 정리와 매끄러운 몫 정리를 적용한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.kn2-s10-quotients.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "동차공간 \\(SO(6)/SO(5)\\)의 실수 차원은?",
    "why": "\\(15-10=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "dg01b.kn2-s10-quotients.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "추이적으로 작용하는 리 군 \\(G\\)에서 점 \\(p\\)의 안정자군을 \\(H\\)라 하자. 궤도 사상의 항등원에서 미분의 핵은?",
    "why": "안정자군의 리 대수는 궤도 사상의 미분에서 사라지는 방향이다.",
    "choices": [
      "\\(T_pM\\)",
      "\\(\\mathfrak g\\)",
      "\\(\\mathfrak h\\)",
      "항상 영공간"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("dg01b.kn2-s10-invariant-metrics",[
  {
    "id": "dg01b.kn2-s10-invariant-metrics.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "동차공간의 군 불변 계량은 기준점의 내적에 의해 유일하게 결정된다.",
    "why": "추이적 작용으로 기준점 내적을 모든 점에 옮긴다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.kn2-s10-invariant-metrics.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(SO(2)\\)가 표준 회전으로 \\(\\mathbb R^2\\)에 작용할 때 모든 회전에 불변인 양의 정부호 대칭 행렬은?",
    "why": "90도 회전과 가환하는 대칭 행렬은 스칼라 행렬이다.",
    "choices": [
      "모든 행렬식 1인 행렬",
      "임의의 양의 대각행렬",
      "\\(cI,\\ c>0\\)",
      "임의의 대칭행렬"
    ],
    "answerIndex": 2
  },
  {
    "id": "dg01b.kn2-s10-invariant-metrics.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 회전 표현 \\(\\mathbb R^2\\)와 자명한 실수 표현 \\(\\mathbb R\\)의 직접합 위 \\(SO(2)\\) 불변 대칭 쌍선형 형식 공간의 차원은?",
    "why": "회전 부분에는 스칼라 한 개, 자명 부분에는 한 개, 혼합 항은 0이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.registerTopic("dg01b.kn2-s10-reductive-spaces",[
  {
    "id": "dg01b.kn2-s10-reductive-spaces.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환원적 동차공간의 분해 \\(\\mathfrak g=\\mathfrak h\\oplus\\mathfrak m\\)에서 \\(\\mathfrak m\\)은 \\(\\mathrm{Ad}(H)\\) 불변이다.",
    "why": "이는 환원적 분해의 정의 조건이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.kn2-s10-reductive-spaces.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 부분군 \\(H\\)에 대해서는 하르 평균으로 \\(\\mathfrak g\\) 위 \\(\\mathrm{Ad}(H)\\) 불변 내적을 만들 수 있다.",
    "why": "임의의 양의 내적을 정규화된 하르 측도로 평균한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.kn2-s10-reductive-spaces.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "환원적 동차공간의 표준 연결에서 비틀림을 \\(T(X,Y)=-[X,Y]_{\\mathfrak m}\\)로 둔다. \\([\\mathfrak m,\\mathfrak m]\\subseteq\\mathfrak h\\)이면 비틀림은?",
    "why": "모든 괄호의 \\(\\mathfrak m\\) 성분이 0이다.",
    "choices": [
      "항상 비영 텐서",
      "영 텐서",
      "항등 사상",
      "계량 텐서"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("kn2",10,[
  "dg01b.kn2-s10-quotients",
  "dg01b.kn2-s10-invariant-metrics",
  "dg01b.kn2-s10-reductive-spaces"
]);
MA.challenge.registerTopic("dg01b.kn2-s11-geodesic-symmetry",[
  {
    "id": "dg01b.kn2-s11-geodesic-symmetry.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "리만 대칭공간에서 점 \\(p\\)의 측지 대칭은 \\(p\\)를 고정하며 미분은 \\(-\\mathrm{Id}\\)이다.",
    "why": "이는 측지 대칭의 특징이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.kn2-s11-geodesic-symmetry.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 직선에서 점 \\(p=5\\)의 측지 대칭이 \\(x=8\\)을 보내는 점은?",
    "why": "대칭은 \\(x\\mapsto 2p-x\\)이므로 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dg01b.kn2-s11-geodesic-symmetry.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위구면에서 \\(p\\)의 측지 대칭은 주변 유클리드 공간의 직교변환 \\(x\\mapsto 2\\langle x,p\\rangle p-x\\)의 제한이다.",
    "why": "이 변환은 \\(p\\)를 고정하고 접공간에서 부호를 뒤집는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01b.kn2-s11-symmetric-lie-algebras",[
  {
    "id": "dg01b.kn2-s11-symmetric-lie-algebras.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "리 대수의 대합 자기동형 \\(\\sigma\\)의 고윳값 \\(+1,-1\\) 공간을 각각 \\(\\mathfrak h,\\mathfrak m\\)이라 한다. \\([\\mathfrak m,\\mathfrak m]\\)은 어디에 포함되는가?",
    "why": "두 음의 고윳값의 곱은 양이므로 괄호는 고정 공간에 속한다.",
    "choices": [
      "반드시 \\(\\mathfrak m\\)",
      "어느 쪽에도 포함되지 않음",
      "\\(\\mathfrak h\\)",
      "반드시 영공간"
    ],
    "answerIndex": 2
  },
  {
    "id": "dg01b.kn2-s11-symmetric-lie-algebras.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathfrak{so}(5)\\)에서 \\(\\mathrm{diag}(1,1,1,-1,-1)\\)에 의한 켤레작용의 음의 고유공간 차원은?",
    "why": "두 블록 사이의 반대칭 행렬 성분은 \\(3\\cdot2=6\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dg01b.kn2-s11-symmetric-lie-algebras.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대칭 리 대수 분해에서 \\([\\mathfrak h,\\mathfrak m]\\subseteq\\mathfrak m\\)이다.",
    "why": "자기동형이 괄호를 보존하며 고윳값의 곱은 음이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01b.kn2-s11-parallel-curvature",[
  {
    "id": "dg01b.kn2-s11-parallel-curvature.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "리만 대칭공간의 곡률 텐서는 평행하다.",
    "why": "점 대칭의 미분이 음의 항등이므로 홀수 차수 공변 텐서 \\(\\nabla R\\)는 그 점에서 영이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.kn2-s11-parallel-curvature.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 리만 대칭공간은 양의 단면곡률을 갖는다.",
    "why": "유클리드 공간과 쌍곡공간도 대칭공간이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "dg01b.kn2-s11-parallel-curvature.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위 2구면 두 개의 곱에서 서로 다른 인자의 단위 접벡터가 생성하는 평면의 단면곡률은? 구면의 곡률을 양으로 정한다.",
    "why": "곱 연결은 인자 사이의 혼합 곡률을 0으로 만든다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  }
]);
MA.challenge.assignTopics("kn2",11,[
  "dg01b.kn2-s11-geodesic-symmetry",
  "dg01b.kn2-s11-symmetric-lie-algebras",
  "dg01b.kn2-s11-parallel-curvature"
]);
MA.challenge.registerTopic("dg01b.lee-riem-s10-jacobi-equation",[
  {
    "id": "dg01b.lee-riem-s10-jacobi-equation.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "측지선의 매끄러운 측지선 변분에서 얻은 변분장은 야코비 장이다.",
    "why": "측지선 방정식을 변분 매개변수로 미분하면 야코비 방정식이 된다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.lee-riem-s10-jacobi-equation.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "평탄한 평면에서 단위속력 측지선을 따라 야코비 장 \\(J=fE\\)가 있고 \\(E\\)는 평행 단위벡터이다. \\(f(0)=2,f'(0)=3\\)이면 \\(f(4)\\)는?",
    "why": "\\(f''=0\\)이므로 \\(f(t)=2+3t\\)이다.",
    "written": {
      "type": "integer",
      "expected": "14"
    }
  },
  {
    "id": "dg01b.lee-riem-s10-jacobi-equation.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 야코비 장은 측지선의 접벡터에 수직이다.",
    "why": "측지선의 속도장 자체도 야코비 장이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01b.lee-riem-s10-model-fields",[
  {
    "id": "dg01b.lee-riem-s10-model-fields.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단면곡률 \\(K\\)가 일정한 곡면에서 단위속력 측지선에 수직인 평행 단위장 \\(E\\)에 대해 \\(J=fE\\)의 방정식은? 구면의 곡률을 양으로 둔다.",
    "why": "곡률항은 \\(KJ\\)이므로 스칼라 방정식은 \\(f''+Kf=0\\)이다.",
    "choices": [
      "\\(f''+Kf=0\\)",
      "\\(f''-Kf=0\\)",
      "\\(f'+Kf=0\\)",
      "\\(f''+K=0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "dg01b.lee-riem-s10-model-fields.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단면곡률 \\(-4\\)에서 수직 야코비 장의 스칼라 계수 \\(f\\)가 \\(f(0)=0,f'(0)=1\\)을 만족한다. 단위속력일 때 \\(f(t)\\)는?",
    "why": "\\(f''-4f=0\\)의 초기조건 해는 \\(\\sinh(2t)/2\\)이다.",
    "choices": [
      "\\(\\cosh(2t)\\)",
      "\\(2\\sinh(t)\\)",
      "\\(\\sin(2t)/2\\)",
      "\\(\\sinh(2t)/2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "dg01b.lee-riem-s10-model-fields.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단면곡률 0인 6차원 다양체의 측지선에서 한 점의 초기값과 공변 초기미분을 자유롭게 택할 때 전체 야코비 장 공간의 차원은?",
    "why": "2계 선형 방정식에서 각각 6차원의 초기자료가 필요하다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  }
]);
MA.challenge.registerTopic("dg01b.lee-riem-s10-exponential-map",[
  {
    "id": "dg01b.lee-riem-s10-exponential-map.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "측지선 끝점이 시작점과 켤레라는 것은 양 끝점에서 영인 비영 야코비 장이 존재한다는 뜻이다.",
    "why": "이는 측지선의 켤레점 판정 조건이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.lee-riem-s10-exponential-map.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 공간에는 양의 거리에서 시작점의 켤레점이 없다.",
    "why": "아핀 함수인 야코비 장이 서로 다른 두 매개변수에서 영이면 항등적으로 영이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.lee-riem-s10-exponential-map.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "곡률 4인 4차원 구면에서 길이 \\(\\pi/2\\)인 단위속력 측지선의 끝점과 시작점에서 모두 영인 야코비 장 공간의 차원은?",
    "why": "수직 방향은 3개이며 모두 첫 켤레거리에서 영이 되고 접선 방향은 제외된다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("lee-riem",10,[
  "dg01b.lee-riem-s10-jacobi-equation",
  "dg01b.lee-riem-s10-model-fields",
  "dg01b.lee-riem-s10-exponential-map"
]);
MA.challenge.registerTopic("dg01b.lee-riem-s11-cartan-hadamard",[
  {
    "id": "dg01b.lee-riem-s11-cartan-hadamard.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "완비 연결 단일연결 리만 다양체의 단면곡률이 모두 0 이하이면 한 점의 지수사상은 전역 미분동형이다.",
    "why": "카르탕–아다마르 정리를 적용한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.lee-riem-s11-cartan-hadamard.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 완비 평탄 다양체는 단일연결이다.",
    "why": "평탄 원환면은 완비이지만 기본군이 자명하지 않다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "dg01b.lee-riem-s11-cartan-hadamard.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "완비 연결 3차원 비양의 단면곡률 다양체의 보편피복은 어떤 다양체와 미분동형인가?",
    "why": "보편피복에 올린 계량은 완비이며 단일연결이므로 카르탕–아다마르 정리를 적용한다.",
    "choices": [
      "\\(\\mathbb R^3\\)",
      "\\(S^3\\)",
      "\\(S^2\\times S^1\\)",
      "\\(T^3\\)"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("dg01b.lee-riem-s11-bonnet-myers",[
  {
    "id": "dg01b.lee-riem-s11-bonnet-myers.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "완비 연결 리만 다양체의 차원이 2 이상이고 리치 곡률에 양의 균일 하한이 있으면 다양체는 콤팩트하다.",
    "why": "보네–마이어스 정리와 호프–리노 정리의 귀결이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.lee-riem-s11-bonnet-myers.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "완비 연결 5차원 다양체에서 \\(\\mathrm{Ric}\\ge16g\\)이다. 보네–마이어스 정리로 얻는 지름 상한은?",
    "why": "\\(\\mathrm{Ric}\\ge(n-1)kg\\)에서 \\(k=4\\)이므로 상한은 \\(\\pi/2\\)이다.",
    "choices": [
      "\\(\\pi/4\\)",
      "\\(\\pi/2\\)",
      "\\(4\\pi\\)",
      "\\(2\\pi\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dg01b.lee-riem-s11-bonnet-myers.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "완비 연결 4차원 다양체에서 \\(\\mathrm{Ric}\\ge3g\\)이다. 기본군에 대해 반드시 성립하는 것은?",
    "why": "같은 하한을 갖는 보편피복도 콤팩트이므로 피복의 섬유는 유한하다.",
    "choices": [
      "항상 자명군이다",
      "항상 비가환군이다",
      "유한군이다",
      "무한 순환군이다"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("dg01b.lee-riem-s11-space-forms",[
  {
    "id": "dg01b.lee-riem-s11-space-forms.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "완비 연결 단일연결인 일정한 양의 단면곡률 다양체는 같은 차원과 곡률의 표준 구면과 등거리이다.",
    "why": "일정한 단면곡률 공간의 분류 정리이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.lee-riem-s11-space-forms.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단면곡률 25인 완비 단일연결 3차원 공간형의 구면 반지름은?",
    "why": "반지름 \\(r\\)인 구면의 곡률은 \\(1/r^2\\)이다.",
    "written": {
      "type": "rational",
      "expected": "1/5"
    }
  },
  {
    "id": "dg01b.lee-riem-s11-space-forms.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "같은 차원과 같은 일정한 단면곡률을 갖는 완비 연결 다양체는 단일연결 가정 없이도 항상 서로 등거리이다.",
    "why": "단위 3구면과 실사영 3공간은 국소적으로 같은 곡률을 가지나 기본군이 다르다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("lee-riem",11,[
  "dg01b.lee-riem-s11-cartan-hadamard",
  "dg01b.lee-riem-s11-bonnet-myers",
  "dg01b.lee-riem-s11-space-forms"
]);
MA.challenge.registerTopic("dg01b.oneill-s2-orthonormal-frames",[
  {
    "id": "dg01b.oneill-s2-orthonormal-frames.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 3공간에서 \\(u=(2,1,2)\\)의 노름은?",
    "why": "노름 제곱은 \\(4+1+4=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dg01b.oneill-s2-orthonormal-frames.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 오른손 방향의 3공간에서 \\(u=(1,2,0),v=(0,0,3)\\)의 벡터곱 \\(u\\times v\\)를 정수 벡터로 구하라.",
    "why": "성분별 행렬식을 계산하면 \\((6,-3,0)\\)이다.",
    "written": {
      "type": "integer-vector",
      "expected": "(6,-3,0)"
    }
  },
  {
    "id": "dg01b.oneill-s2-orthonormal-frames.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정규직교 틀의 모든 벡터를 음으로 바꾸어도 3차원에서 방향은 그대로이다.",
    "why": "변환 행렬의 행렬식은 \\((-1)^3=-1\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01b.oneill-s2-frenet-frames",[
  {
    "id": "dg01b.oneill-s2-frenet-frames.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위속력 곡선의 곡률을 \\(\\kappa=\\lVert T'\\rVert\\)로 정의하면 음수가 될 수 없다.",
    "why": "노름은 항상 음이 아닌 실수이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.oneill-s2-frenet-frames.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "반지름 6인 유클리드 원의 곡률은? 부호 없는 곡률을 사용한다.",
    "why": "원에서 곡률은 반지름의 역수이다.",
    "written": {
      "type": "rational",
      "expected": "1/6"
    }
  },
  {
    "id": "dg01b.oneill-s2-frenet-frames.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "곡선 \\(\\gamma(t)=(3\\cos t,3\\sin t,4t)\\)의 부호 없는 곡률은?",
    "why": "속력은 5, 가속도 노름은 3이며 서로 수직이므로 \\(\\kappa=3/25\\)이다.",
    "written": {
      "type": "rational",
      "expected": "3/25"
    }
  }
]);
MA.challenge.registerTopic("dg01b.oneill-s2-connection-forms",[
  {
    "id": "dg01b.oneill-s2-connection-forms.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정규직교 틀 \\(E_i\\)에서 연결 계수 \\(\\omega_{ij}(X)=\\langle D_X E_i,E_j\\rangle\\)는 \\(\\omega_{ij}=-\\omega_{ji}\\)를 만족한다.",
    "why": "내적 \\(\\langle E_i,E_j\\rangle\\)가 상수이므로 미분이 영이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.oneill-s2-connection-forms.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "3차원 정규직교 틀의 반대칭 연결 형식 행렬에서 독립적인 비대각 성분의 개수는?",
    "why": "상삼각 성분은 \\(3\\cdot2/2=3\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dg01b.oneill-s2-connection-forms.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유클리드 3공간에서 \\(E_1=(\\cos(4x),\\sin(4x),0),E_2=(-\\sin(4x),\\cos(4x),0)\\)이다. \\(\\omega_{12}(\\partial_x)=\\langle D_{\\partial_x}E_1,E_2\\rangle\\)는?",
    "why": "\\(D_{\\partial_x}E_1=4E_2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("oneill",2,[
  "dg01b.oneill-s2-orthonormal-frames",
  "dg01b.oneill-s2-frenet-frames",
  "dg01b.oneill-s2-connection-forms"
]);
MA.challenge.registerTopic("dg01b.oneill-s3-euclidean-isometries",[
  {
    "id": "dg01b.oneill-s3-euclidean-isometries.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 공간의 평행이동은 두 점 사이의 거리를 보존한다.",
    "why": "두 점의 차벡터가 변하지 않는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.oneill-s3-euclidean-isometries.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 평면에서 직선 \\(x=3\\)에 대한 반사가 점 \\((7,-2)\\)를 보내는 점을 구하라.",
    "why": "반사는 \\((x,y)\\mapsto(6-x,y)\\)이다.",
    "written": {
      "type": "integer-vector",
      "expected": "(-1,-2)"
    }
  },
  {
    "id": "dg01b.oneill-s3-euclidean-isometries.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 등거리변환은 언제나 원점을 고정한다.",
    "why": "영이 아닌 벡터만큼의 평행이동은 원점을 고정하지 않는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01b.oneill-s3-orientation",[
  {
    "id": "dg01b.oneill-s3-orientation.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 방향의 유클리드 3공간에서 직교변환이 방향을 보존할 필요충분조건은?",
    "why": "직교행렬의 행렬식은 양 또는 음의 1이고 양의 경우에만 방향을 보존한다.",
    "choices": [
      "대각합이 0이다",
      "모든 성분이 양수이다",
      "행렬식이 -1이다",
      "행렬식이 1이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "dg01b.oneill-s3-orientation.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(x,y,z)=(-x,y,-z+2)\\)의 미분 행렬식은?",
    "why": "선형 부분의 행렬식은 \\((-1)\\cdot1\\cdot(-1)=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "dg01b.oneill-s3-orientation.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "평면에서 원점 중심 반시계 90도 회전 후 \\((2,1)\\)만큼 평행이동한다. 점 \\((3,-4)\\)의 최종 좌표는?",
    "why": "회전 결과는 \\((4,3)\\)이며 평행이동 후 \\((6,4)\\)이다.",
    "written": {
      "type": "integer-vector",
      "expected": "(6,4)"
    }
  }
]);
MA.challenge.registerTopic("dg01b.oneill-s3-congruence-curves",[
  {
    "id": "dg01b.oneill-s3-congruence-curves.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 등거리변환은 곡선의 호길이를 보존한다.",
    "why": "미분이 각 접벡터의 노름을 보존한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.oneill-s3-congruence-curves.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "길이가 같은 모든 정칙 곡선 구간은 유클리드 등거리변환으로 합동이다.",
    "why": "같은 길이의 직선 구간과 원호는 곡률이 서로 다르다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "dg01b.oneill-s3-congruence-curves.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "오른손 프레네 틀로 비틀림을 \\(B'=-\\tau N\\)으로 정의한다. 방향을 뒤집는 유클리드 등거리변환을 적용하면 부호 있는 비틀림은 반대가 된다.",
    "why": "벡터곱으로 정한 종법선은 방향을 뒤집는 직교변환에서 추가 음의 부호를 얻는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("oneill",3,[
  "dg01b.oneill-s3-euclidean-isometries",
  "dg01b.oneill-s3-orientation",
  "dg01b.oneill-s3-congruence-curves"
]);
MA.challenge.registerTopic("dg01b.oneill-s4-surface-patches",[
  {
    "id": "dg01b.oneill-s4-surface-patches.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정칙 곡면 매개화의 두 편미분 벡터는 각 점에서 선형독립이다.",
    "why": "정칙성은 미분의 계수가 2라는 뜻이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.oneill-s4-surface-patches.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "곡면 패치 \\(r(u,v)=(u,v,2u+3v)\\)에서 표준 오른손 벡터곱 \\(r_u\\times r_v\\)를 구하라.",
    "why": "\\(r_u=(1,0,2),r_v=(0,1,3)\\)이므로 벡터곱은 \\((-2,-3,1)\\)이다.",
    "written": {
      "type": "integer-vector",
      "expected": "(-2,-3,1)"
    }
  },
  {
    "id": "dg01b.oneill-s4-surface-patches.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매끄러운 사상 \\(r(u,v)=(u^2,v,0)\\)은 모든 \\((u,v)\\)에서 정칙 곡면 패치이다.",
    "why": "\\(u=0\\)에서 \\(r_u=0\\)이므로 계수가 2보다 작다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01b.oneill-s4-surface-differentials",[
  {
    "id": "dg01b.oneill-s4-surface-differentials.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "곡면 좌표에서 \\(f(u,v)=u^2+2v\\)이다. \\((u,v)=(3,1)\\)에서 \\(df(\\partial_u)\\)의 값은?",
    "why": "\\(\\partial_u f=2u\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dg01b.oneill-s4-surface-differentials.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "좌표 1형식 \\(\\alpha=u^2dv+3vdu\\)에 대해 \\((u,v)=(4,2)\\)에서 \\(d\\alpha\\)의 \\(du\\wedge dv\\) 계수는?",
    "why": "\\(d\\alpha=(2u-3)du\\wedge dv\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "dg01b.oneill-s4-surface-differentials.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "곡면 좌표에서 \\(X=2\\partial_u-\\partial_v\\), \\(Y=\\partial_u+3\\partial_v\\)이다. \\((du\\wedge dv)(X,Y)\\)는?",
    "why": "교대형식의 값은 \\(2\\cdot3-(-1)\\cdot1=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  }
]);
MA.challenge.registerTopic("dg01b.oneill-s4-integration",[
  {
    "id": "dg01b.oneill-s4-integration.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "곡면의 향을 뒤집으면 같은 2형식의 적분 부호가 바뀐다.",
    "why": "향이 있는 적분의 정의에 의해 부호가 반전된다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.oneill-s4-integration.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(du\\wedge dv\\) 방향의 직사각형 \\(0\\le u\\le2,0\\le v\\le3\\)에서 \\(2u\\,du\\wedge dv\\)의 적분은?",
    "why": "\\(\\int_0^2 2u\\,du=4\\)이고 \\(v\\) 구간 길이는 3이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "dg01b.oneill-s4-integration.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 \\(du\\wedge dv\\) 방향의 단위 정사각형에서 양의 경계 방향으로 \\(\\alpha=3u\\,dv-2v\\,du\\)를 적분한 값은?",
    "why": "스토크스 정리에 의해 \\(d\\alpha=5du\\wedge dv\\)의 면적 적분과 같다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("oneill",4,[
  "dg01b.oneill-s4-surface-patches",
  "dg01b.oneill-s4-surface-differentials",
  "dg01b.oneill-s4-integration"
]);
MA.challenge.registerTopic("dg01b.petersen-s4-space-form-curvature",[
  {
    "id": "dg01b.petersen-s4-space-form-curvature.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "반지름 4인 표준 구면의 단면곡률은? 단위구면의 곡률을 +1로 둔다.",
    "why": "구면의 단면곡률은 반지름 제곱의 역수이다.",
    "written": {
      "type": "rational",
      "expected": "1/16"
    }
  },
  {
    "id": "dg01b.petersen-s4-space-form-curvature.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단면곡률 \\(-2\\)인 5차원 공간형의 스칼라 곡률은?",
    "why": "스칼라 곡률은 \\(n(n-1)K=5\\cdot4\\cdot(-2)\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-40"
    }
  },
  {
    "id": "dg01b.petersen-s4-space-form-curvature.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단면곡률 3인 4차원 공간형에서 \\(\\mathrm{Ric}=\\lambda g\\)의 \\(\\lambda\\)는?",
    "why": "\\(\\lambda=(4-1)\\cdot3=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  }
]);
MA.challenge.registerTopic("dg01b.petersen-s4-warped-products",[
  {
    "id": "dg01b.petersen-s4-warped-products.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "곱 계량 \\(dt^2+g_N\\)은 뒤틀림 함수가 1인 뒤틀린 곱 계량이다.",
    "why": "일반 형식 \\(dt^2+f(t)^2g_N\\)에 \\(f=1\\)을 대입한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.petersen-s4-warped-products.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "계량 \\(dt^2+e^{6t}dx^2\\)의 가우스 곡률은? 표준 구면의 곡률은 양수로 둔다.",
    "why": "뒤틀림 함수 \\(f=e^{3t}\\)에 대해 \\(K=-f''/f=-9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-9"
    }
  },
  {
    "id": "dg01b.petersen-s4-warped-products.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(t>0\\)에서 계량 \\(dt^2+t^2g_{S^2}\\)을 생각하자. 단위구면 계량 \\(g_{S^2}\\) 대신 \\(4g_{S^2}\\)를 쓰면 \\(t=2\\)에서 섬유에 접하는 평면의 단면곡률은? 구면 곡률은 양이다.",
    "why": "섬유 계량의 곡률은 \\(1/4\\)이고 \\(f=t\\)이므로 \\((1/4-(f')^2)/f^2=-3/16\\)이다.",
    "written": {
      "type": "rational",
      "expected": "-3/16"
    }
  }
]);
MA.challenge.registerTopic("dg01b.petersen-s4-lie-group-metrics",[
  {
    "id": "dg01b.petersen-s4-lie-group-metrics.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환 리 군의 양쪽 불변 리만 계량은 평탄하다.",
    "why": "리 대수의 괄호가 영이므로 양쪽 불변 계량의 곡률도 영이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.petersen-s4-lie-group-metrics.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양쪽 불변 리만 계량에서 왼쪽 불변 벡터장에 대한 레비치비타 연결은 \\(\\nabla_XY=[X,Y]/2\\)이다.",
    "why": "코쥘 공식과 내적의 수반 불변성을 적용한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.petersen-s4-lie-group-metrics.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "양쪽 불변 계량을 갖는 리 군에서 정규직교 왼쪽 불변 벡터장 \\(X,Y\\)가 \\(\\lVert[X,Y]\\rVert=6\\)을 만족한다. 단위구면을 양의 곡률로 정할 때 이 평면의 단면곡률은?",
    "why": "양쪽 불변 계량의 단면곡률은 \\(\\lVert[X,Y]\\rVert^2/4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  }
]);
MA.challenge.assignTopics("petersen",4,[
  "dg01b.petersen-s4-space-form-curvature",
  "dg01b.petersen-s4-warped-products",
  "dg01b.petersen-s4-lie-group-metrics"
]);
MA.challenge.registerTopic("dg01b.petersen-s6-hessian-comparison",[
  {
    "id": "dg01b.petersen-s6-hessian-comparison.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 공간에서 원점까지의 거리 \\(r\\)에 대해 \\(r=5\\)인 점의 단위 방사수직 벡터 \\(X\\)에서 \\(\\mathrm{Hess}\\,r(X,X)\\)는?",
    "why": "유클리드 거리의 방사수직 헤시안은 \\(1/r\\)이다.",
    "written": {
      "type": "rational",
      "expected": "1/5"
    }
  },
  {
    "id": "dg01b.petersen-s6-hessian-comparison.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "완비 단일연결 비양의 단면곡률 다양체에서 원점이 아닌 곳의 거리 함수는 방사수직 단위벡터에서 헤시안이 \\(1/r\\) 이상이다.",
    "why": "절단점이 없으며 유클리드 모형에 대한 헤시안 비교를 적용한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.petersen-s6-hessian-comparison.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위구면에서 한 점까지의 거리가 \\(\\pi/2\\)인 곳에서 거리 함수의 방사수직 단위벡터에 대한 헤시안은?",
    "why": "구면 모형에서 방사수직 헤시안은 \\(\\cot r\\)이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  }
]);
MA.challenge.registerTopic("dg01b.petersen-s6-jacobi-comparison",[
  {
    "id": "dg01b.petersen-s6-jacobi-comparison.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단면곡률 0인 모형에서 초기조건 \\(f(0)=0,f'(0)=1\\)인 수직 야코비 계수는 \\(f(t)=t\\)이다.",
    "why": "평탄 모형의 방정식은 \\(f''=0\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.petersen-s6-jacobi-comparison.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단면곡률 \\(-1\\)인 모형과 0인 모형에서 초기조건이 같은 단위속력 수직 야코비 장의 계수를 각각 \\(\\sinh t,t\\)라 한다. \\(t>0\\)에서 어느 쪽이 더 큰가?",
    "why": "\\(\\cosh t>1\\)이므로 \\(\\sinh t-t\\)는 양수이다.",
    "choices": [
      "항상 같다",
      "양쪽 모두 0이다",
      "곡률 0 모형",
      "곡률 -1 모형"
    ],
    "answerIndex": 3
  },
  {
    "id": "dg01b.petersen-s6-jacobi-comparison.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단면곡률이 0 이하인 완비 단일연결 다양체에서 방사 측지선에 수직인 야코비 장 \\(J\\)가 \\(J(0)=0\\)이면 \\(\\lVert J(t)\\rVert\\ge t\\lVert D_tJ(0)\\rVert\\)이다. 여기서 \\(t\\ge0\\)이고 측지선은 단위속력이다.",
    "why": "라우흐 비교에서 유클리드 모형은 같은 초기미분을 갖고 노름이 선형으로 증가한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01b.petersen-s6-positive-curvature-topology",[
  {
    "id": "dg01b.petersen-s6-positive-curvature-topology.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "콤팩트 연결 리만 다양체에서 단면곡률이 모든 점과 평면에서 양이면 양의 균일 하한이 존재한다.",
    "why": "단위 2평면 다발의 콤팩트성과 단면곡률의 연속성을 사용한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.petersen-s6-positive-curvature-topology.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "싱 정리에 의해 콤팩트 연결 방향가능 짝수차원 양의 단면곡률 리만 다양체는 단일연결이다.",
    "why": "짝수차원 방향가능 경우의 싱 정리이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.petersen-s6-positive-curvature-topology.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 연결 방향가능 홀수차원 양의 단면곡률 리만 다양체도 항상 단일연결이다.",
    "why": "표준 실사영 3공간은 방향가능하고 양의 곡률을 가지지만 기본군의 차수가 2이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("petersen",6,[
  "dg01b.petersen-s6-hessian-comparison",
  "dg01b.petersen-s6-jacobi-comparison",
  "dg01b.petersen-s6-positive-curvature-topology"
]);
MA.challenge.registerTopic("dg01b.petersen-s9-bochner-formula",[
  {
    "id": "dg01b.petersen-s9-bochner-formula.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "함수에 대한 라플라시안을 \\(\\Delta=\\mathrm{div}\\,\\mathrm{grad}\\)로 정의하면 닫힌 리만 다양체에서 \\(\\int_M\\Delta f=0\\)이다.",
    "why": "발산 정리를 적용하며 경계항이 없다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.petersen-s9-bochner-formula.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 평면에서 \\(f(x,y)=x^2+3y^2\\)이다. \\(\\Delta=\\partial_x^2+\\partial_y^2\\)일 때 \\(\\Delta f\\)는?",
    "why": "두 이계미분은 2와 6이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "dg01b.petersen-s9-bochner-formula.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 평면에서 \\(f(x,y)=2xy\\)이다. 보흐너 공식에 등장하는 헤시안의 제곱 노름 \\(\\lVert\\mathrm{Hess}\\,f\\rVert^2\\)은? 표준 계량을 쓴다.",
    "why": "두 비대각 성분이 각각 2이고 대각 성분은 0이므로 제곱합은 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.registerTopic("dg01b.petersen-s9-harmonic-one-forms",[
  {
    "id": "dg01b.petersen-s9-harmonic-one-forms.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 리만 다양체에서 조화 1형식은 닫힌 형식이면서 여닫힌 형식이다.",
    "why": "호지 라플라시안의 이차형식은 외미분과 그 수반의 제곱 노름 합이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.petersen-s9-harmonic-one-forms.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 리만 다양체에서 리치 곡률이 음이 아니면 모든 조화 1형식은 평행하다.",
    "why": "보흐너 항등식을 적분하면 공변미분의 제곱 노름과 리치 항의 적분 합이 0이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.petersen-s9-harmonic-one-forms.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 방향가능 5차원 리만 다양체에서 리치 곡률이 모든 점에서 양의 정부호이다. 첫 실수 베티 수는?",
    "why": "보흐너 소멸 정리로 조화 1형식이 모두 영이고 호지 정리를 적용한다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  }
]);
MA.challenge.registerTopic("dg01b.petersen-s9-parallel-forms",[
  {
    "id": "dg01b.petersen-s9-parallel-forms.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "레비치비타 연결에 대해 평행인 미분형식은 닫혀 있다.",
    "why": "외미분은 비틀림 없는 공변미분의 교대화이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01b.petersen-s9-parallel-forms.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 평탄 4차원 원환면에서 평행 2형식 공간의 실수 차원은?",
    "why": "상수 좌표 2형식의 기저는 \\(\\binom42=6\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dg01b.petersen-s9-parallel-forms.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 리만 다양체에 \\(\\mathrm{Ric}\\ge0\\)이고 어느 한 점에서 리치 텐서가 양의 정부호이다. 조화 1형식에 대해 무엇이 성립하는가?",
    "why": "보흐너 정리로 평행이고 그 점의 양의 리치 항 때문에 그 점에서 영이며 연결성으로 전역에서 영이다.",
    "choices": [
      "반드시 비영인 것이 존재한다",
      "모두 일정한 비영 노름을 갖는다",
      "모두 영이다",
      "차원이 반드시 1이다"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("petersen",9,[
  "dg01b.petersen-s9-bochner-formula",
  "dg01b.petersen-s9-harmonic-one-forms",
  "dg01b.petersen-s9-parallel-forms"
]);
MA.challenge.registerKinds({
  "dg01a.carmo-rg-s10-normal-jacobi.q01": "definition",
  "dg01a.carmo-rg-s10-normal-jacobi.q02": "calculation",
  "dg01a.carmo-rg-s10-normal-jacobi.q03": "theorem",
  "dg01a.carmo-rg-s10-rauch-order.q01": "theorem",
  "dg01a.carmo-rg-s10-rauch-order.q02": "theorem",
  "dg01a.carmo-rg-s10-rauch-order.q03": "theorem",
  "dg01a.carmo-rg-s10-exponential-comparison.q01": "theorem",
  "dg01a.carmo-rg-s10-exponential-comparison.q02": "theorem",
  "dg01a.carmo-rg-s10-exponential-comparison.q03": "calculation",
  "dg01a.carmo-rg-s12-closed-geodesics.q01": "theorem",
  "dg01a.carmo-rg-s12-closed-geodesics.q02": "theorem",
  "dg01a.carmo-rg-s12-closed-geodesics.q03": "theorem",
  "dg01a.carmo-rg-s12-preissmann.q01": "theorem",
  "dg01a.carmo-rg-s12-preissmann.q02": "theorem",
  "dg01a.carmo-rg-s12-preissmann.q03": "theorem",
  "dg01a.carmo-rg-s12-obstructions.q01": "theorem",
  "dg01a.carmo-rg-s12-obstructions.q02": "theorem",
  "dg01a.carmo-rg-s12-obstructions.q03": "theorem",
  "dg01a.carmo-rg-s13-pinching.q01": "theorem",
  "dg01a.carmo-rg-s13-pinching.q02": "theorem",
  "dg01a.carmo-rg-s13-pinching.q03": "calculation",
  "dg01a.carmo-rg-s13-cut-injectivity.q01": "calculation",
  "dg01a.carmo-rg-s13-cut-injectivity.q02": "calculation",
  "dg01a.carmo-rg-s13-cut-injectivity.q03": "theorem",
  "dg01a.carmo-rg-s13-sphere-hypotheses.q01": "theorem",
  "dg01a.carmo-rg-s13-sphere-hypotheses.q02": "theorem",
  "dg01a.carmo-rg-s13-sphere-hypotheses.q03": "calculation",
  "dg01a.chavel-s6-plane.q01": "theorem",
  "dg01a.chavel-s6-plane.q02": "calculation",
  "dg01a.chavel-s6-plane.q03": "calculation",
  "dg01a.chavel-s6-sphere.q01": "theorem",
  "dg01a.chavel-s6-sphere.q02": "calculation",
  "dg01a.chavel-s6-sphere.q03": "calculation",
  "dg01a.chavel-s6-hyperbolic.q01": "theorem",
  "dg01a.chavel-s6-hyperbolic.q02": "theorem",
  "dg01a.chavel-s6-hyperbolic.q03": "calculation",
  "dg01a.chavel-s7-unit-bundle.q01": "calculation",
  "dg01a.chavel-s7-unit-bundle.q02": "calculation",
  "dg01a.chavel-s7-unit-bundle.q03": "calculation",
  "dg01a.chavel-s7-liouville.q01": "theorem",
  "dg01a.chavel-s7-liouville.q02": "theorem",
  "dg01a.chavel-s7-liouville.q03": "calculation",
  "dg01a.chavel-s7-boundary-flux.q01": "theorem",
  "dg01a.chavel-s7-boundary-flux.q02": "calculation",
  "dg01a.chavel-s7-boundary-flux.q03": "calculation",
  "dg01a.chavel-s8-curvature-upper.q01": "theorem",
  "dg01a.chavel-s8-curvature-upper.q02": "calculation",
  "dg01a.chavel-s8-curvature-upper.q03": "theorem",
  "dg01a.chavel-s8-bol-fiala.q01": "theorem",
  "dg01a.chavel-s8-bol-fiala.q02": "calculation",
  "dg01a.chavel-s8-bol-fiala.q03": "theorem",
  "dg01a.chavel-s8-variation.q01": "theorem",
  "dg01a.chavel-s8-variation.q02": "theorem",
  "dg01a.chavel-s8-variation.q03": "calculation",
  "dg01a.chavel-s9-volume-tubes.q01": "theorem",
  "dg01a.chavel-s9-volume-tubes.q02": "calculation",
  "dg01a.chavel-s9-volume-tubes.q03": "calculation",
  "dg01a.chavel-s9-triangle-comparison.q01": "theorem",
  "dg01a.chavel-s9-triangle-comparison.q02": "calculation",
  "dg01a.chavel-s9-triangle-comparison.q03": "calculation",
  "dg01a.chavel-s9-finiteness.q01": "theorem",
  "dg01a.chavel-s9-finiteness.q02": "theorem",
  "dg01a.chavel-s9-finiteness.q03": "theorem",
  "dg01a.cheeger-ebin-s2-hinge.q01": "theorem",
  "dg01a.cheeger-ebin-s2-hinge.q02": "calculation",
  "dg01a.cheeger-ebin-s2-hinge.q03": "theorem",
  "dg01a.cheeger-ebin-s2-angles.q01": "theorem",
  "dg01a.cheeger-ebin-s2-angles.q02": "calculation",
  "dg01a.cheeger-ebin-s2-angles.q03": "calculation",
  "dg01a.cheeger-ebin-s2-model-comparison.q01": "theorem",
  "dg01a.cheeger-ebin-s2-model-comparison.q02": "theorem",
  "dg01a.cheeger-ebin-s2-model-comparison.q03": "calculation",
  "dg01a.cheeger-ebin-s3-quotients.q01": "theorem",
  "dg01a.cheeger-ebin-s3-quotients.q02": "calculation",
  "dg01a.cheeger-ebin-s3-quotients.q03": "calculation",
  "dg01a.cheeger-ebin-s3-invariant-metrics.q01": "theorem",
  "dg01a.cheeger-ebin-s3-invariant-metrics.q02": "definition",
  "dg01a.cheeger-ebin-s3-invariant-metrics.q03": "theorem",
  "dg01a.cheeger-ebin-s3-bi-invariant.q01": "theorem",
  "dg01a.cheeger-ebin-s3-bi-invariant.q02": "calculation",
  "dg01a.cheeger-ebin-s3-bi-invariant.q03": "theorem",
  "dg01a.cheeger-ebin-s6-rigidity.q01": "theorem",
  "dg01a.cheeger-ebin-s6-rigidity.q02": "theorem",
  "dg01a.cheeger-ebin-s6-rigidity.q03": "theorem",
  "dg01a.cheeger-ebin-s6-rank-one-models.q01": "calculation",
  "dg01a.cheeger-ebin-s6-rank-one-models.q02": "calculation",
  "dg01a.cheeger-ebin-s6-rank-one-models.q03": "calculation",
  "dg01a.cheeger-ebin-s6-covering.q01": "theorem",
  "dg01a.cheeger-ebin-s6-covering.q02": "theorem",
  "dg01a.cheeger-ebin-s6-covering.q03": "calculation",
  "dg01a.cheeger-ebin-s7-strong-pinching.q01": "theorem",
  "dg01a.cheeger-ebin-s7-strong-pinching.q02": "theorem",
  "dg01a.cheeger-ebin-s7-strong-pinching.q03": "theorem",
  "dg01a.cheeger-ebin-s7-metric-rescale.q01": "theorem",
  "dg01a.cheeger-ebin-s7-metric-rescale.q02": "calculation",
  "dg01a.cheeger-ebin-s7-metric-rescale.q03": "theorem",
  "dg01a.cheeger-ebin-s7-smooth-consequences.q01": "theorem",
  "dg01a.cheeger-ebin-s7-smooth-consequences.q02": "calculation",
  "dg01a.cheeger-ebin-s7-smooth-consequences.q03": "theorem",
  "dg01a.cheeger-ebin-s8-soul.q01": "theorem",
  "dg01a.cheeger-ebin-s8-soul.q02": "theorem",
  "dg01a.cheeger-ebin-s8-soul.q03": "theorem",
  "dg01a.cheeger-ebin-s8-convexity.q01": "theorem",
  "dg01a.cheeger-ebin-s8-convexity.q02": "theorem",
  "dg01a.cheeger-ebin-s8-convexity.q03": "theorem",
  "dg01a.cheeger-ebin-s8-soul-topology.q01": "calculation",
  "dg01a.cheeger-ebin-s8-soul-topology.q02": "calculation",
  "dg01a.cheeger-ebin-s8-soul-topology.q03": "calculation",
  "dg01a.cheeger-ebin-s9-universal-cover.q01": "theorem",
  "dg01a.cheeger-ebin-s9-universal-cover.q02": "calculation",
  "dg01a.cheeger-ebin-s9-universal-cover.q03": "theorem",
  "dg01a.cheeger-ebin-s9-fundamental-group.q01": "theorem",
  "dg01a.cheeger-ebin-s9-fundamental-group.q02": "theorem",
  "dg01a.cheeger-ebin-s9-fundamental-group.q03": "theorem",
  "dg01a.cheeger-ebin-s9-flat-strips.q01": "theorem",
  "dg01a.cheeger-ebin-s9-flat-strips.q02": "theorem",
  "dg01a.cheeger-ebin-s9-flat-strips.q03": "calculation",
  "dg01a.jost-s7-symmetric.q01": "theorem",
  "dg01a.jost-s7-symmetric.q02": "theorem",
  "dg01a.jost-s7-symmetric.q03": "theorem",
  "dg01a.jost-s7-kahler.q01": "theorem",
  "dg01a.jost-s7-kahler.q02": "calculation",
  "dg01a.jost-s7-kahler.q03": "theorem",
  "dg01a.jost-s7-kahler-form.q01": "definition",
  "dg01a.jost-s7-kahler-form.q02": "calculation",
  "dg01a.jost-s7-kahler-form.q03": "calculation",
  "dg01a.jost-s8-morse-index.q01": "calculation",
  "dg01a.jost-s8-morse-index.q02": "calculation",
  "dg01a.jost-s8-morse-index.q03": "calculation",
  "dg01a.jost-s8-morse-flow.q01": "theorem",
  "dg01a.jost-s8-morse-flow.q02": "calculation",
  "dg01a.jost-s8-morse-flow.q03": "calculation",
  "dg01a.jost-s8-floer-complex.q01": "theorem",
  "dg01a.jost-s8-floer-complex.q02": "definition",
  "dg01a.jost-s8-floer-complex.q03": "calculation",
  "dg01b.jost-s11-ginzburg-landau.q01": "calculation",
  "dg01b.jost-s11-ginzburg-landau.q02": "calculation",
  "dg01b.jost-s11-ginzburg-landau.q03": "theorem",
  "dg01b.jost-s11-seiberg-witten.q01": "theorem",
  "dg01b.jost-s11-seiberg-witten.q02": "theorem",
  "dg01b.jost-s11-seiberg-witten.q03": "calculation",
  "dg01b.jost-s11-sigma-model.q01": "theorem",
  "dg01b.jost-s11-sigma-model.q02": "calculation",
  "dg01b.jost-s11-sigma-model.q03": "calculation",
  "dg01b.kn1-s2-horizontal-distribution.q01": "theorem",
  "dg01b.kn1-s2-horizontal-distribution.q02": "calculation",
  "dg01b.kn1-s2-horizontal-distribution.q03": "theorem",
  "dg01b.kn1-s2-connection-form.q01": "definition",
  "dg01b.kn1-s2-connection-form.q02": "calculation",
  "dg01b.kn1-s2-connection-form.q03": "calculation",
  "dg01b.kn1-s2-holonomy.q01": "theorem",
  "dg01b.kn1-s2-holonomy.q02": "theorem",
  "dg01b.kn1-s2-holonomy.q03": "theorem",
  "dg01b.kn1-s6-affine-transformations.q01": "theorem",
  "dg01b.kn1-s6-affine-transformations.q02": "calculation",
  "dg01b.kn1-s6-affine-transformations.q03": "theorem",
  "dg01b.kn1-s6-isometries.q01": "theorem",
  "dg01b.kn1-s6-isometries.q02": "calculation",
  "dg01b.kn1-s6-isometries.q03": "calculation",
  "dg01b.kn1-s6-conformal-transformations.q01": "theorem",
  "dg01b.kn1-s6-conformal-transformations.q02": "calculation",
  "dg01b.kn1-s6-conformal-transformations.q03": "calculation",
  "dg01b.kn2-s8-first-variation.q01": "theorem",
  "dg01b.kn2-s8-first-variation.q02": "calculation",
  "dg01b.kn2-s8-first-variation.q03": "theorem",
  "dg01b.kn2-s8-second-variation.q01": "theorem",
  "dg01b.kn2-s8-second-variation.q02": "calculation",
  "dg01b.kn2-s8-second-variation.q03": "theorem",
  "dg01b.kn2-s8-conjugate-points.q01": "theorem",
  "dg01b.kn2-s8-conjugate-points.q02": "theorem",
  "dg01b.kn2-s8-conjugate-points.q03": "calculation",
  "dg01b.kn2-s9-complex-structures.q01": "calculation",
  "dg01b.kn2-s9-complex-structures.q02": "theorem",
  "dg01b.kn2-s9-complex-structures.q03": "theorem",
  "dg01b.kn2-s9-hermitian-kahler.q01": "theorem",
  "dg01b.kn2-s9-hermitian-kahler.q02": "calculation",
  "dg01b.kn2-s9-hermitian-kahler.q03": "theorem",
  "dg01b.kn2-s9-complex-forms.q01": "theorem",
  "dg01b.kn2-s9-complex-forms.q02": "calculation",
  "dg01b.kn2-s9-complex-forms.q03": "calculation",
  "dg01b.kn2-s10-quotients.q01": "theorem",
  "dg01b.kn2-s10-quotients.q02": "calculation",
  "dg01b.kn2-s10-quotients.q03": "theorem",
  "dg01b.kn2-s10-invariant-metrics.q01": "theorem",
  "dg01b.kn2-s10-invariant-metrics.q02": "theorem",
  "dg01b.kn2-s10-invariant-metrics.q03": "calculation",
  "dg01b.kn2-s10-reductive-spaces.q01": "theorem",
  "dg01b.kn2-s10-reductive-spaces.q02": "theorem",
  "dg01b.kn2-s10-reductive-spaces.q03": "theorem",
  "dg01b.kn2-s11-geodesic-symmetry.q01": "theorem",
  "dg01b.kn2-s11-geodesic-symmetry.q02": "calculation",
  "dg01b.kn2-s11-geodesic-symmetry.q03": "theorem",
  "dg01b.kn2-s11-symmetric-lie-algebras.q01": "theorem",
  "dg01b.kn2-s11-symmetric-lie-algebras.q02": "calculation",
  "dg01b.kn2-s11-symmetric-lie-algebras.q03": "theorem",
  "dg01b.kn2-s11-parallel-curvature.q01": "theorem",
  "dg01b.kn2-s11-parallel-curvature.q02": "theorem",
  "dg01b.kn2-s11-parallel-curvature.q03": "calculation",
  "dg01b.lee-riem-s10-jacobi-equation.q01": "theorem",
  "dg01b.lee-riem-s10-jacobi-equation.q02": "calculation",
  "dg01b.lee-riem-s10-jacobi-equation.q03": "theorem",
  "dg01b.lee-riem-s10-model-fields.q01": "theorem",
  "dg01b.lee-riem-s10-model-fields.q02": "theorem",
  "dg01b.lee-riem-s10-model-fields.q03": "calculation",
  "dg01b.lee-riem-s10-exponential-map.q01": "theorem",
  "dg01b.lee-riem-s10-exponential-map.q02": "theorem",
  "dg01b.lee-riem-s10-exponential-map.q03": "calculation",
  "dg01b.lee-riem-s11-cartan-hadamard.q01": "theorem",
  "dg01b.lee-riem-s11-cartan-hadamard.q02": "theorem",
  "dg01b.lee-riem-s11-cartan-hadamard.q03": "theorem",
  "dg01b.lee-riem-s11-bonnet-myers.q01": "theorem",
  "dg01b.lee-riem-s11-bonnet-myers.q02": "theorem",
  "dg01b.lee-riem-s11-bonnet-myers.q03": "theorem",
  "dg01b.lee-riem-s11-space-forms.q01": "theorem",
  "dg01b.lee-riem-s11-space-forms.q02": "calculation",
  "dg01b.lee-riem-s11-space-forms.q03": "theorem",
  "dg01b.oneill-s2-orthonormal-frames.q01": "calculation",
  "dg01b.oneill-s2-orthonormal-frames.q02": "calculation",
  "dg01b.oneill-s2-orthonormal-frames.q03": "theorem",
  "dg01b.oneill-s2-frenet-frames.q01": "definition",
  "dg01b.oneill-s2-frenet-frames.q02": "calculation",
  "dg01b.oneill-s2-frenet-frames.q03": "calculation",
  "dg01b.oneill-s2-connection-forms.q01": "theorem",
  "dg01b.oneill-s2-connection-forms.q02": "calculation",
  "dg01b.oneill-s2-connection-forms.q03": "calculation",
  "dg01b.oneill-s3-euclidean-isometries.q01": "theorem",
  "dg01b.oneill-s3-euclidean-isometries.q02": "calculation",
  "dg01b.oneill-s3-euclidean-isometries.q03": "theorem",
  "dg01b.oneill-s3-orientation.q01": "theorem",
  "dg01b.oneill-s3-orientation.q02": "calculation",
  "dg01b.oneill-s3-orientation.q03": "calculation",
  "dg01b.oneill-s3-congruence-curves.q01": "theorem",
  "dg01b.oneill-s3-congruence-curves.q02": "theorem",
  "dg01b.oneill-s3-congruence-curves.q03": "definition",
  "dg01b.oneill-s4-surface-patches.q01": "theorem",
  "dg01b.oneill-s4-surface-patches.q02": "calculation",
  "dg01b.oneill-s4-surface-patches.q03": "theorem",
  "dg01b.oneill-s4-surface-differentials.q01": "calculation",
  "dg01b.oneill-s4-surface-differentials.q02": "calculation",
  "dg01b.oneill-s4-surface-differentials.q03": "calculation",
  "dg01b.oneill-s4-integration.q01": "theorem",
  "dg01b.oneill-s4-integration.q02": "calculation",
  "dg01b.oneill-s4-integration.q03": "calculation",
  "dg01b.petersen-s4-space-form-curvature.q01": "calculation",
  "dg01b.petersen-s4-space-form-curvature.q02": "calculation",
  "dg01b.petersen-s4-space-form-curvature.q03": "calculation",
  "dg01b.petersen-s4-warped-products.q01": "theorem",
  "dg01b.petersen-s4-warped-products.q02": "calculation",
  "dg01b.petersen-s4-warped-products.q03": "calculation",
  "dg01b.petersen-s4-lie-group-metrics.q01": "theorem",
  "dg01b.petersen-s4-lie-group-metrics.q02": "theorem",
  "dg01b.petersen-s4-lie-group-metrics.q03": "calculation",
  "dg01b.petersen-s6-hessian-comparison.q01": "calculation",
  "dg01b.petersen-s6-hessian-comparison.q02": "theorem",
  "dg01b.petersen-s6-hessian-comparison.q03": "calculation",
  "dg01b.petersen-s6-jacobi-comparison.q01": "theorem",
  "dg01b.petersen-s6-jacobi-comparison.q02": "theorem",
  "dg01b.petersen-s6-jacobi-comparison.q03": "theorem",
  "dg01b.petersen-s6-positive-curvature-topology.q01": "theorem",
  "dg01b.petersen-s6-positive-curvature-topology.q02": "theorem",
  "dg01b.petersen-s6-positive-curvature-topology.q03": "theorem",
  "dg01b.petersen-s9-bochner-formula.q01": "definition",
  "dg01b.petersen-s9-bochner-formula.q02": "calculation",
  "dg01b.petersen-s9-bochner-formula.q03": "calculation",
  "dg01b.petersen-s9-harmonic-one-forms.q01": "theorem",
  "dg01b.petersen-s9-harmonic-one-forms.q02": "theorem",
  "dg01b.petersen-s9-harmonic-one-forms.q03": "calculation",
  "dg01b.petersen-s9-parallel-forms.q01": "theorem",
  "dg01b.petersen-s9-parallel-forms.q02": "calculation",
  "dg01b.petersen-s9-parallel-forms.q03": "theorem"
});

// The coastal pass ran while these stages were unassigned. Apply only its
// existing anchors for the stages just created, without changing other banks.
const coastal = MA.coast?.fields.get("diff-geom");
if (coastal) {
  for (const key of ["carmo-rg/10", "carmo-rg/12", "carmo-rg/13", "chavel/6", "chavel/7", "chavel/8", "chavel/9", "cheeger-ebin/2", "cheeger-ebin/3", "cheeger-ebin/6", "cheeger-ebin/7", "cheeger-ebin/8", "cheeger-ebin/9", "jost/7", "jost/8", "jost/11", "kn1/2", "kn1/6", "kn2/8", "kn2/9", "kn2/10", "kn2/11", "lee-riem/10", "lee-riem/11", "oneill/2", "oneill/3", "oneill/4", "petersen/4", "petersen/6", "petersen/9"]) {
    const [book, stage] = key.split('/');
    const n = Number(stage);
    const current = new Set(MA.challenge.chapterTopics(book,n));
    const topics = [...coastal.anchors].filter(([topic, stages]) => stages.includes(key) && !current.has(topic)).map(([topic]) => topic);
    if (topics.length) MA.challenge.supplement(book,n,topics);
  }
}
})();
