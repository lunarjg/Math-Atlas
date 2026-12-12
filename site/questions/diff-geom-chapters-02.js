// Original differential geometry chapter battles. Existing banks and grading remain unchanged.
'use strict';
(()=>{
MA.challenge.registerTopic("dg01c.petersen-s10-symmetries",[
  {
    "id": "dg01c.petersen-s10-symmetries.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "리만 대칭공간에서 각 점 \\(p\\)의 점대칭은 \\(p\\)를 고정하고 미분이 \\(-I\\)인 등거리사상이다.",
    "why": "이것이 리만 대칭공간의 점대칭 조건이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.petersen-s10-symmetries.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 완비 리만 다양체는 리만 대칭공간이다.",
    "why": "가변 가우스 곡률을 가진 완비 곡면은 국소 대칭공간조차 아니다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "dg01c.petersen-s10-symmetries.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 둥근 \\(S^3\\)의 연결 등거리사상군 \\(SO(4)\\)의 차원은?",
    "why": "반대칭 \\(4\\times4\\) 행렬의 독립 성분은 \\(4\\cdot3/2=6\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.registerTopic("dg01c.petersen-s10-parallel-curvature",[
  {
    "id": "dg01c.petersen-s10-parallel-curvature.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "국소 대칭인 리만 다양체에서는 곡률 텐서 \\(R\\)가 평행이다.",
    "why": "국소 대칭성은 \\(\\nabla R=0\\)과 동치이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.petersen-s10-parallel-curvature.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위 둥근 구면 \\(S^2\\)와 유클리드 직선의 리만 곱에서 서로 다른 인자에 속하는 단위 접벡터가 생성하는 평면의 단면곡률은?",
    "why": "리만 곱의 혼합 평면은 평탄하다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "dg01c.petersen-s10-parallel-curvature.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결된 국소 대칭 리만 다양체는 반드시 일정한 단면곡률을 갖는다.",
    "why": "\\(S^2\\times\\mathbb R\\)에서는 구면 접평면의 곡률은 1이고 혼합 평면의 곡률은 0이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.petersen-s10-holonomy",[
  {
    "id": "dg01c.petersen-s10-holonomy.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "레비치비타 접속의 평행이동은 접공간의 내적을 보존한다.",
    "why": "접속이 계량과 양립하므로 평행 벡터장들의 내적은 일정하다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.petersen-s10-holonomy.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 유클리드 \\(\\mathbb R^5\\)의 제한 홀로노미군의 차원은?",
    "why": "전역 평행 좌표 틀로 모든 폐곡선의 평행이동이 항등임을 알 수 있다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "dg01c.petersen-s10-holonomy.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위 둥근 \\(S^3\\)의 제한 홀로노미군의 차원은?",
    "why": "일정한 양의 곡률에서 곡률 작용소들이 \\(\\mathfrak{so}(3)\\)를 생성하므로 제한 홀로노미군은 \\(SO(3)\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("petersen",10,[
  "dg01c.petersen-s10-symmetries",
  "dg01c.petersen-s10-parallel-curvature",
  "dg01c.petersen-s10-holonomy"
]);
MA.challenge.registerTopic("dg01c.petersen-s11-gh-distance",[
  {
    "id": "dg01c.petersen-s11-gh-distance.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "콤팩트 거리공간 사이의 그로모프–하우스도르프 거리가 0이면 두 공간은 등거리이다.",
    "why": "이 거리는 콤팩트 거리공간의 등거리류 위에서 거리함수이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.petersen-s11-gh-distance.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "한 점 공간과 표준 거리의 닫힌 구간 \\([0,4]\\) 사이의 그로모프–하우스도르프 거리는?",
    "why": "한 점까지의 거리는 지름의 절반이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dg01c.petersen-s11-gh-distance.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 거리의 닫힌 구간 \\([0,7]\\)과 \\([0,4]\\) 사이의 그로모프–하우스도르프 거리는?",
    "why": "지름 차이의 절반이 하한이며 두 구간의 중심을 일치시켜 실수직선에 넣으면 이 하한이 달성된다.",
    "written": {
      "type": "rational",
      "expected": "3/2"
    }
  }
]);
MA.challenge.registerTopic("dg01c.petersen-s11-metric-collapse",[
  {
    "id": "dg01c.petersen-s11-metric-collapse.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "길이가 \\(1/j\\)인 원의 열에서 \\(j\\to\\infty\\)일 때 그로모프–하우스도르프 극한의 하우스도르프 차원은?",
    "why": "원의 지름이 \\(1/(2j)\\)이므로 극한은 한 점이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "dg01c.petersen-s11-metric-collapse.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "길이 1인 원과 길이 \\(1/j\\)인 원의 평탄 리만 곱의 그로모프–하우스도르프 극한의 하우스도르프 차원은?",
    "why": "두 번째 원의 지름이 0으로 수렴하여 첫 번째 원만 남는다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "dg01c.petersen-s11-metric-collapse.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단면곡률이 모두 0이고 지름이 균일하게 유계인 닫힌 2차원 리만 다양체의 그로모프–하우스도르프 극한은 반드시 2차원이다.",
    "why": "한 원 인자의 길이가 0으로 수렴하는 평탄 토러스는 1차원 원으로 붕괴한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.petersen-s11-smooth-convergence",[
  {
    "id": "dg01c.petersen-s11-smooth-convergence.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "고정된 콤팩트 매끄러운 다양체에서 양의 정부호 계량으로의 매끄러운 계량 수렴은 거리함수의 균일 수렴을 함의한다.",
    "why": "콤팩트성으로 계량의 균일한 곱셈 비교가 성립하며 곡선 길이와 거리에도 전달된다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.petersen-s11-smooth-convergence.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "매끄러운 계량 수렴에서는 곡률 텐서도 수렴한다.",
    "why": "곡률은 계량과 그 역행렬 및 2차까지의 미분으로 표현된다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.petersen-s11-smooth-convergence.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "계량의 \\(C^0\\) 수렴만으로 단면곡률의 균일 수렴이 보장된다.",
    "why": "계량의 작은 고주파 섭동은 2차 미분을 제어하지 못한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("petersen",11,[
  "dg01c.petersen-s11-gh-distance",
  "dg01c.petersen-s11-metric-collapse",
  "dg01c.petersen-s11-smooth-convergence"
]);
MA.challenge.registerTopic("dg01c.petersen-s12-sphere-theorems",[
  {
    "id": "dg01c.petersen-s12-sphere-theorems.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "차원 2 이상인 닫힌 단순연결 리만 다양체에서 모든 단면곡률이 \\(1/4<K\\le1\\)을 만족하면 위상적으로 구면이다.",
    "why": "엄격한 4분의 1 핀칭에 대한 구면 정리를 적용한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.petersen-s12-sphere-theorems.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단면곡률이 양수인 닫힌 단순연결 다양체는 모두 구면과 위상동형이다.",
    "why": "표준 푸비니–슈투디 계량의 \\(\\mathbb{CP}^2\\)는 양의 단면곡률을 가지지만 두 번째 베티 수가 1이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "dg01c.petersen-s12-sphere-theorems.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "차원 2 이상인 닫힌 단순연결 리만 다양체의 단면곡률이 \\(2<K\\le7\\)이면 엄격한 4분의 1 핀칭 구면 정리를 적용할 수 있다.",
    "why": "계량을 7배 하면 곡률은 7로 나뉘고 \\(2/7>1/4\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.petersen-s12-soul",[
  {
    "id": "dg01c.petersen-s12-soul.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "완비 연결 비콤팩트 비음이 아닌 단면곡률의 리만 다양체에는 콤팩트 영혼이 존재한다.",
    "why": "치거–그로몰 영혼 정리의 결론이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.petersen-s12-soul.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "평탄한 리만 곱 \\(S^1\\times\\mathbb R^3\\)에서 영혼의 차원은?",
    "why": "\\(S^1\\times\\{0\\}\\)은 영혼이며 전체 공간은 그 법다발이다. 영혼은 전체 공간과 호모토피 동치인 닫힌 다양체이므로 차원은 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "dg01c.petersen-s12-soul.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "영혼이 한 점인 완비 비콤팩트 비음이 아닌 단면곡률의 연결 \\(n\\)차원 리만 다양체는 \\(\\mathbb R^n\\)과 미분동형이다.",
    "why": "영혼 정리는 전체 다양체가 영혼의 법다발과 미분동형이라고 한다. 한 점의 법다발은 벡터공간이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.petersen-s12-topological-finiteness",[
  {
    "id": "dg01c.petersen-s12-topological-finiteness.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "고정된 차원과 단면곡률 하한 및 지름 상한은 닫힌 연결 리만 다양체의 베티 수 합에 균일한 상한을 준다.",
    "why": "그로모프의 베티 수 정리를 적용한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.petersen-s12-topological-finiteness.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "평탄한 3차원 토러스의 유리수 계수 베티 수의 합은?",
    "why": "베티 수는 \\(1,3,3,1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "dg01c.petersen-s12-topological-finiteness.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "고정 차원, 단면곡률 하한, 지름 상한과 양의 부피 하한을 갖는 닫힌 연결 리만 다양체의 호모토피 유형은 유한 개뿐이다.",
    "why": "그로브–피터슨 호모토피 유한성 정리를 적용한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("petersen",12,[
  "dg01c.petersen-s12-sphere-theorems",
  "dg01c.petersen-s12-soul",
  "dg01c.petersen-s12-topological-finiteness"
]);
MA.challenge.registerTopic("dg01c.pressley-s3-turning-number",[
  {
    "id": "dg01c.pressley-s3-turning-number.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "평면의 표준 방향에서 시계 방향으로 한 바퀴 도는 원의 회전수는?",
    "why": "접선각의 변화량은 \\(-2\\pi\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "dg01c.pressley-s3-turning-number.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정칙 닫힌 평면곡선의 연속적인 접선각이 한 주기 동안 \\(6\\pi\\) 증가한다. 회전수는?",
    "why": "회전수는 접선각 변화량을 \\(2\\pi\\)로 나눈 값이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dg01c.pressley-s3-turning-number.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "회전수가 1인 정칙 닫힌 평면곡선은 반드시 단순곡선이다.",
    "why": "서로 반대 방향의 작은 고리 두 개를 원에 추가하면 회전수의 변화는 상쇄되지만 자기교차가 생길 수 있다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.pressley-s3-isoperimetric",[
  {
    "id": "dg01c.pressley-s3-isoperimetric.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "반지름 3인 원이 둘러싸는 넓이를 \\(\\pi\\)로 나눈 값은?",
    "why": "넓이는 \\(\\pi r^2=9\\pi\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "dg01c.pressley-s3-isoperimetric.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "길이가 \\(8\\pi\\)인 매끄러운 단순 닫힌 평면곡선이 둘러쌀 수 있는 최대 넓이를 \\(\\pi\\)로 나눈 값은?",
    "why": "등주부등식에서 \\(A\\le L^2/(4\\pi)=16\\pi\\)이며 원에서 등호가 성립한다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "dg01c.pressley-s3-isoperimetric.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "길이 \\(10\\)인 매끄러운 단순 닫힌 평면곡선이 넓이 \\(9\\)를 둘러쌀 수 있다.",
    "why": "등주부등식에서 \\(A\\le25/\\pi<9\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.pressley-s3-four-vertex",[
  {
    "id": "dg01c.pressley-s3-four-vertex.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "매끄러운 단순 닫힌 볼록 평면곡선의 곡률에는 적어도 네 개의 정지점이 존재한다.",
    "why": "네 꼭짓점 정리를 적용한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.pressley-s3-four-vertex.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "장축과 단축 길이가 서로 다른 타원에서 곡률의 정지점은 몇 개인가?",
    "why": "곡률 \\(ab/(a^2\\sin^2t+b^2\\cos^2t)^{3/2}\\)의 미분은 한 주기에서 네 축 끝점에서만 0이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "dg01c.pressley-s3-four-vertex.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "네 꼭짓점 정리는 곡률의 정지점이 정확히 네 개라고 주장한다.",
    "why": "정리는 하한을 준다. 원의 곡률은 상수여서 모든 점이 정지점이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("pressley",3,[
  "dg01c.pressley-s3-turning-number",
  "dg01c.pressley-s3-isoperimetric",
  "dg01c.pressley-s3-four-vertex"
]);
MA.challenge.registerTopic("dg01c.pressley-s9-mean-curvature",[
  {
    "id": "dg01c.pressley-s9-mean-curvature.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "평균곡률을 \\(H=(k_1+k_2)/2\\)로 정의한다. 주곡률이 5와 -5인 점의 평균곡률은?",
    "why": "주곡률의 합이 0이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "dg01c.pressley-s9-mean-curvature.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "극소곡면의 한 점에서 주곡률 하나가 4이다. 그 점의 가우스 곡률은?",
    "why": "나머지 주곡률은 -4이므로 곱은 -16이다.",
    "written": {
      "type": "integer",
      "expected": "-16"
    }
  },
  {
    "id": "dg01c.pressley-s9-mean-curvature.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결된 극소곡면의 한 점에서 가우스 곡률이 0이면 곡면 전체가 평면이다.",
    "why": "예를 들어 \\(z\\)의 근방에서 \\(X(z)=\\operatorname{Re}\\int_0^z(1-w^4,i(1+w^4),2w^2)\\,dw\\)는 원점 근처에서 정칙인 극소곡면이다. 원점에서 2차 미분이 모두 0이지만 가우스 사상은 상수가 아니다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.pressley-s9-minimal-graphs",[
  {
    "id": "dg01c.pressley-s9-minimal-graphs.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "평면의 열린 부분집합 위의 아핀 함수의 그래프는 극소곡면이다.",
    "why": "그래프는 평면에 포함되며 두 주곡률이 모두 0이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.pressley-s9-minimal-graphs.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "위쪽 단위 법선과 형상작용소 \\(S=-dN\\)을 택한다. 그래프 \\(z=3x^2-y^2\\)의 원점에서 \\(H=(k_1+k_2)/2\\)는?",
    "why": "원점에서 기울기가 0이므로 \\(H=(6-2)/2=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dg01c.pressley-s9-minimal-graphs.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "함수 \\(f(x,y)=xy\\)가 조화함수이므로 그 그래프는 극소곡면이다.",
    "why": "극소 그래프 방정식의 좌변 \\((1+f_y^2)f_{xx}-2f_xf_yf_{xy}+(1+f_x^2)f_{yy}\\)는 \\(-2xy\\)로 항등적으로 0이 아니다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.pressley-s9-conformal-parametrization",[
  {
    "id": "dg01c.pressley-s9-conformal-parametrization.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정칙 등각 매개화로 주어진 극소곡면의 각 유클리드 좌표함수는 매개변수에 대한 조화함수이다.",
    "why": "등각 매개화에서 위치벡터의 라플라스 연산은 평균곡률 벡터에 비례한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.pressley-s9-conformal-parametrization.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매개화 \\(X(u,v)=(\\cosh v\\cos u,\\cosh v\\sin u,v)\\)에서 \\(v=0\\)일 때 첫 번째 기본형의 계수 \\(E=\\langle X_u,X_u\\rangle\\)는?",
    "why": "\\(E=\\cosh^2v\\)이므로 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "dg01c.pressley-s9-conformal-parametrization.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "같은 표준 현수면 \\(X(u,v)=(\\cosh v\\cos u,\\cosh v\\sin u,v)\\)에서 벡터 \\(X_{uu}+X_{vv}\\)의 유클리드 길이는?",
    "why": "두 이차 편미분의 수평 성분이 서로 상쇄되고 수직 성분은 모두 0이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  }
]);
MA.challenge.assignTopics("pressley",9,[
  "dg01c.pressley-s9-mean-curvature",
  "dg01c.pressley-s9-minimal-graphs",
  "dg01c.pressley-s9-conformal-parametrization"
]);
MA.challenge.registerTopic("dg01c.spivak-s3-tangent-vectors",[
  {
    "id": "dg01c.spivak-s3-tangent-vectors.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위 구면 \\(S^2\\subset\\mathbb R^3\\)의 점 \\((0,1,0)\\)에서 접공간의 차원은?",
    "why": "정칙 준위집합의 여차원은 1이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dg01c.spivak-s3-tangent-vectors.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "구면 \\(x^2+y^2+z^2=5\\)의 점 \\((1,2,0)\\)에서 접벡터인 것은?",
    "why": "접벡터 \\((a,b,c)\\)는 \\(a+2b=0\\)을 만족해야 한다.",
    "choices": [
      "\\((1,2,3)\\)",
      "\\((2,-1,0)\\)",
      "\\((0,1,0)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dg01c.spivak-s3-tangent-vectors.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "점 \\((1,2)\\)에서 유도자 \\(D=2\\partial_x-\\partial_y\\)가 함수 \\(f(x,y)=x^2y+3x\\)에 작용한 값은?",
    "why": "\\(D(f)=2(2xy+3)-x^2\\)이며 대입하면 13이다.",
    "written": {
      "type": "integer",
      "expected": "13"
    }
  }
]);
MA.challenge.registerTopic("dg01c.spivak-s3-bundle-structure",[
  {
    "id": "dg01c.spivak-s3-bundle-structure.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "3차원 매끄러운 다양체 \\(M\\)의 접다발 전체공간 \\(TM\\)의 차원은?",
    "why": "밑공간과 섬유의 차원이 각각 3이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dg01c.spivak-s3-bundle-structure.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 접다발 사영 \\(\\pi:TM\\to M\\)은 미분이 모든 점에서 전사인 매끄러운 사상이다.",
    "why": "국소 자명화에서 사영은 \\((x,v)\\mapsto x\\)이고 미분은 전사이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.spivak-s3-bundle-structure.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 매끄러운 다양체의 접다발은 자명한 벡터다발이다.",
    "why": "\\(S^2\\)에는 영점 없는 연속 접벡터장이 없으므로 접다발은 자명하지 않다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.spivak-s3-orientation",[
  {
    "id": "dg01c.spivak-s3-orientation.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "비어 있지 않은 연결된 방향 가능한 다양체에는 정확히 두 가지 방향 선택이 있다.",
    "why": "한 점의 방향 선택이 연속성에 의해 전체에 결정된다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.spivak-s3-orientation.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 방향의 \\(\\mathbb R^2\\)에서 선형 좌표변환 \\((x,y)\\mapsto(2y,3x)\\)의 야코비 행렬식은?",
    "why": "행렬은 \\(\\begin{pmatrix}0&2\\\\3&0\\end{pmatrix}\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-6"
    }
  },
  {
    "id": "dg01c.spivak-s3-orientation.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 실수 선다발의 전체공간은 방향 가능하다.",
    "why": "뫼비우스 선다발의 전체공간은 방향 불가능한 2차원 다양체이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("spivak",3,[
  "dg01c.spivak-s3-tangent-vectors",
  "dg01c.spivak-s3-bundle-structure",
  "dg01c.spivak-s3-orientation"
]);
MA.challenge.registerTopic("dg01c.spivak-s4-duals",[
  {
    "id": "dg01c.spivak-s4-duals.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 4차원 벡터공간의 쌍대공간의 차원은?",
    "why": "쌍대기저는 원래 기저와 같은 수의 원소를 갖는다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "dg01c.spivak-s4-duals.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 좌표에서 \\(\\alpha=2dx+dy\\), \\(v=3\\partial_x+\\partial_y\\)이다. \\(\\alpha(v)\\)는?",
    "why": "쌍대기저의 평가로 \\(2\\cdot3+1=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "dg01c.spivak-s4-duals.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기저 \\(v_1=\\partial_x\\), \\(v_2=\\partial_x+\\partial_y\\)에 대한 첫 번째 쌍대기저 원소는?",
    "why": "\\(dx-dy\\)는 \\(v_1\\)에서 1, \\(v_2\\)에서 0이다.",
    "choices": [
      "\\(dx\\)",
      "\\(dx+dy\\)",
      "\\(dx-dy\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("dg01c.spivak-s4-tensor-products",[
  {
    "id": "dg01c.spivak-s4-tensor-products.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 3차원 공간에서 공변 2차 텐서 전체의 차원은?",
    "why": "기저 쌍의 수는 \\(3^2=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "dg01c.spivak-s4-tensor-products.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(T=dx\\otimes dy\\)라 하자. \\(T(2\\partial_x,3\\partial_y)\\)는?",
    "why": "텐서곱의 평가값은 \\(2\\cdot3=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dg01c.spivak-s4-tensor-products.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 공변 2차 텐서는 대칭이다.",
    "why": "\\(dx\\otimes dy\\)는 두 좌표기저 벡터의 순서를 바꾸면 평가값이 1에서 0으로 변한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.spivak-s4-contraction",[
  {
    "id": "dg01c.spivak-s4-contraction.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "벡터와 공변벡터의 자연스러운 축약은 기저 선택과 무관하다.",
    "why": "축약은 쌍대공간의 평가사상이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.spivak-s4-contraction.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "혼합 텐서 \\(A\\)의 행렬이 \\(\\begin{pmatrix}2&7\\\\1&3\\end{pmatrix}\\)일 때 한 위 첨자와 한 아래 첨자를 축약한 값은?",
    "why": "축약은 대각합 \\(2+3=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "dg01c.spivak-s4-contraction.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "2차원에서 혼합 텐서 \\(T^i{}_{jk}=\\delta^i_j\\alpha_k\\)이고 \\(\\alpha_1=2\\), \\(\\alpha_2=-3\\)이다. \\(\\sum_{i=1}^2T^i{}_{i1}\\)은?",
    "why": "각 \\(i\\)에 대해 \\(\\delta^i_i=1\\)이므로 \\(2\\alpha_1=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("spivak",4,[
  "dg01c.spivak-s4-duals",
  "dg01c.spivak-s4-tensor-products",
  "dg01c.spivak-s4-contraction"
]);
MA.challenge.registerTopic("dg01c.spivak-s5-integral-curves",[
  {
    "id": "dg01c.spivak-s5-integral-curves.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수직선에서 벡터장 \\(X=2\\partial_x\\)의 적분곡선 \\(x(t)\\)가 \\(x(0)=0\\)을 만족한다. \\(x(2)\\)는?",
    "why": "\\(x(t)=2t\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "dg01c.spivak-s5-integral-curves.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수직선에서 \\(x'=-x^2\\), \\(x(0)=1\\)일 때 \\(x(1)\\)은?",
    "why": "해는 \\(x(t)=1/(1+t)\\)이다.",
    "written": {
      "type": "rational",
      "expected": "1/2"
    }
  },
  {
    "id": "dg01c.spivak-s5-integral-curves.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수직선의 모든 매끄러운 벡터장은 완비이다.",
    "why": "\\(X=x^2\\partial_x\\)의 초기값 1인 적분곡선은 \\(t=1\\)에서 발산한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.spivak-s5-flows",[
  {
    "id": "dg01c.spivak-s5-flows.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "벡터장 흐름 \\(\\phi_t\\)의 시간 0 사상은 항등사상이다.",
    "why": "각 적분곡선의 초기조건으로부터 성립한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.spivak-s5-flows.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "평면의 완비 벡터장 \\(X=\\partial_x+2\\partial_y\\)에 대해 점 \\((3,1)\\)의 시간 3 흐름에서 두 번째 좌표는?",
    "why": "두 번째 좌표는 \\(1+2t\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "dg01c.spivak-s5-flows.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "경계 없는 콤팩트 매끄러운 다양체의 모든 매끄러운 벡터장은 완비이다.",
    "why": "콤팩트성으로 유한 시간에 해가 모든 콤팩트 부분집합을 벗어날 수 없다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.spivak-s5-lie-brackets",[
  {
    "id": "dg01c.spivak-s5-lie-brackets.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 좌표에서 \\([\\partial_x,\\partial_y]\\)의 \\(\\partial_x\\) 성분은?",
    "why": "좌표 편미분은 서로 교환한다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "dg01c.spivak-s5-lie-brackets.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "교환자를 \\([X,Y]f=X(Yf)-Y(Xf)\\)로 정의한다. \\(X=\\partial_x\\), \\(Y=x^2\\partial_y\\)일 때 \\((1,0)\\)에서 \\([X,Y]\\)의 \\(\\partial_y\\) 성분은?",
    "why": "\\([X,Y]=2x\\partial_y\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dg01c.spivak-s5-lie-brackets.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\([X,Y]=XY-YX\\)를 사용한다. \\(X=x\\partial_x\\), \\(Y=3\\partial_x\\)일 때 \\([X,Y]\\)의 \\(\\partial_x\\) 성분은?",
    "why": "\\(X(3)-Y(x)=0-3=-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  }
]);
MA.challenge.assignTopics("spivak",5,[
  "dg01c.spivak-s5-integral-curves",
  "dg01c.spivak-s5-flows",
  "dg01c.spivak-s5-lie-brackets"
]);
MA.challenge.registerTopic("dg01c.spivak-s6-distributions",[
  {
    "id": "dg01c.spivak-s6-distributions.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^3\\)에서 분포 \\(D=\\operatorname{span}(\\partial_x,\\partial_z)\\)의 계수는?",
    "why": "두 좌표 벡터장이 모든 점에서 선형독립이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dg01c.spivak-s6-distributions.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "일정한 계수 1인 매끄러운 분포는 항상 국소 적분 가능하다.",
    "why": "국소 생성 벡터장의 적분곡선이 적분다양체를 이룬다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.spivak-s6-distributions.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매끄러운 벡터장 \\(X=x\\partial_x\\)가 실수직선의 모든 점에서 생성하는 부분공간들은 일정한 계수의 분포를 이룬다.",
    "why": "원점에서 차원은 0이고 다른 점에서는 1이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.spivak-s6-frobenius",[
  {
    "id": "dg01c.spivak-s6-frobenius.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "일정한 계수의 매끄러운 분포가 국소 적분 가능하면 그 국소 단면들의 리 괄호에 대해 닫혀 있다.",
    "why": "프로베니우스 정리의 필요조건이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.spivak-s6-frobenius.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X=\\partial_x\\), \\(Y=\\partial_y+x\\partial_z\\)이고 \\([X,Y]=XY-YX\\)이다. \\([X,Y]\\)의 \\(\\partial_z\\) 성분은?",
    "why": "\\(\\partial_x(x)=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "dg01c.spivak-s6-frobenius.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^3\\)의 분포 \\(D=\\operatorname{span}(\\partial_x,\\partial_y+x\\partial_z)\\)는 모든 점에서 국소 적분 가능하다.",
    "why": "두 생성자의 괄호 \\(\\partial_z\\)가 어떤 점에서도 분포에 속하지 않는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.spivak-s6-leaves",[
  {
    "id": "dg01c.spivak-s6-leaves.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^3\\)에서 \\(D=\\ker dz\\)의 최대 연결 적분다양체의 차원은?",
    "why": "각 잎은 \\(z=c\\)인 평면이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dg01c.spivak-s6-leaves.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "분포 \\(D=\\ker d(x+2y)\\)의 잎이 \\((1,2)\\)를 지나갈 때 그 잎에서 상수 함수 \\(x+2y\\)의 값은?",
    "why": "초기점에서 \\(1+2\\cdot2=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "dg01c.spivak-s6-leaves.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "프로베니우스 정리로 얻는 최대 연결 잎은 주변 다양체의 닫힌 부분집합이어야 한다.",
    "why": "토러스에서 기울기가 무리수인 직선 흐름의 잎은 조밀하지만 토러스 전체와 같지 않다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("spivak",6,[
  "dg01c.spivak-s6-distributions",
  "dg01c.spivak-s6-frobenius",
  "dg01c.spivak-s6-leaves"
]);
MA.challenge.registerTopic("dg01c.spivak-s8-oriented-integration",[
  {
    "id": "dg01c.spivak-s8-oriented-integration.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수직선에서 3에서 0으로 향하는 유향 구간 위의 1차 미분형식 \\(dx\\)의 적분값은?",
    "why": "적분값은 끝점에서 시작점을 뺀 \\(0-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "dg01c.spivak-s8-oriented-integration.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 방향으로 향한 직사각형 \\([0,2]\\times[0,3]\\) 위에서 \\(dx\\wedge dy\\)의 적분값은?",
    "why": "직사각형의 유향 넓이는 \\(2\\cdot3=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dg01c.spivak-s8-oriented-integration.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 방향의 단위 정사각형에 정의된 사상 \\(F(u,v)=(2v,u)\\)에 대해 \\(\\int_{[0,1]^2}F^*(dx\\wedge dy)\\)는?",
    "why": "당김은 \\(2dv\\wedge du=-2du\\wedge dv\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  }
]);
MA.challenge.registerTopic("dg01c.spivak-s8-stokes",[
  {
    "id": "dg01c.spivak-s8-stokes.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "경계 없는 콤팩트 유향 2차원 다양체 \\(M\\) 위에서 매끄러운 1차 형식 \\(\\alpha\\)에 대한 \\(\\int_M d\\alpha\\)는?",
    "why": "스토크스 정리에서 경계 적분이 0이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "dg01c.spivak-s8-stokes.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "반시계 방향의 단위 정사각형 경계에서 \\(2x\\,dy\\)의 적분값은?",
    "why": "외미분은 \\(2dx\\wedge dy\\)이므로 스토크스 정리로 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dg01c.spivak-s8-stokes.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 방향의 단위 정사각형에 유도된 경계 방향으로 \\(\\alpha=3y\\,dx\\)를 적분하면?",
    "why": "\\(d\\alpha=3dy\\wedge dx=-3dx\\wedge dy\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  }
]);
MA.challenge.registerTopic("dg01c.spivak-s8-de-rham",[
  {
    "id": "dg01c.spivak-s8-de-rham.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 완전 미분형식은 닫혀 있다.",
    "why": "외미분은 \\(d^2=0\\)을 만족한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.spivak-s8-de-rham.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 매끄러운 다양체의 닫힌 1차 형식은 완전형식이다.",
    "why": "원 위의 각도 1차 형식은 닫혀 있지만 원을 따라 적분한 값이 0이 아니어서 완전형식이 아니다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "dg01c.spivak-s8-de-rham.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "비어 있지 않은 연결된 매끄러운 다양체의 0차 드람 코호몰로지의 실수 벡터공간 차원은?",
    "why": "닫힌 0차 형식은 상수 함수이고 음의 차수 형식은 없다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("spivak",8,[
  "dg01c.spivak-s8-oriented-integration",
  "dg01c.spivak-s8-stokes",
  "dg01c.spivak-s8-de-rham"
]);
MA.challenge.registerTopic("dg01c.spivak-s10-lie-algebras",[
  {
    "id": "dg01c.spivak-s10-lie-algebras.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "리군 \\(SO(3)\\)의 리 대수의 실수 차원은?",
    "why": "실수 \\(3\\times3\\) 반대칭 행렬의 독립 성분은 3개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dg01c.spivak-s10-lie-algebras.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가법 리군 \\(\\mathbb R^4\\)의 리 대수에서 임의의 두 벡터의 리 괄호의 유클리드 길이는?",
    "why": "가법군은 아벨군이며 리 괄호가 항등적으로 0이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "dg01c.spivak-s10-lie-algebras.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "행렬 단위 \\(E_{ij}\\)는 \\((i,j)\\) 성분만 1인 행렬이다. 행렬 리 대수의 괄호를 \\([A,B]=AB-BA\\)로 정의한다. \\(A=\\operatorname{diag}(3,1)\\), \\(B=E_{12}\\)일 때 \\([A,B]\\)의 \\((1,2)\\) 성분은?",
    "why": "\\(AB=3E_{12}\\)이고 \\(BA=E_{12}\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.registerTopic("dg01c.spivak-s10-exponential",[
  {
    "id": "dg01c.spivak-s10-exponential.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "리군의 리 대수 원소 \\(X\\)에 대해 \\(t\\mapsto\\exp(tX)\\)는 실수 가법군에서 리군으로의 군 준동형이다.",
    "why": "이는 \\(X\\)가 생성하는 일매개 부분군이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.spivak-s10-exponential.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\)일 때 행렬 지수 \\(\\exp(3A)\\)의 \\((1,2)\\) 성분은?",
    "why": "\\(A^2=0\\)이므로 \\(\\exp(3A)=I+3A\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dg01c.spivak-s10-exponential.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 연결 리군의 지수사상은 단사이다.",
    "why": "원 리군에서 \\(\\exp(it)=e^{it}\\)는 \\(t\\)와 \\(t+2\\pi\\)를 같은 점으로 보낸다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.spivak-s10-invariance",[
  {
    "id": "dg01c.spivak-s10-invariance.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "리군의 좌불변 벡터장은 항등원에서의 값으로 유일하게 결정된다.",
    "why": "각 점의 값은 항등원에서의 값을 좌평행이동한 것이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.spivak-s10-invariance.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양의 실수 곱셈 리군에서 항등원 1에서 값이 \\(\\partial_x\\)인 좌불변 벡터장의 점 \\(x=4\\)에서 \\(\\partial_x\\) 성분은?",
    "why": "좌평행이동 \\(L_x(y)=xy\\)의 미분이 1에서 \\(x\\)를 곱한다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "dg01c.spivak-s10-invariance.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 좌불변 벡터장은 리군의 모든 우평행이동에도 불변이다.",
    "why": "양쪽 불변이려면 항등원에서의 값이 수반작용에 고정되어야 한다. 비가환 연결 리군에서는 일반적으로 성립하지 않는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("spivak",10,[
  "dg01c.spivak-s10-lie-algebras",
  "dg01c.spivak-s10-exponential",
  "dg01c.spivak-s10-invariance"
]);
MA.challenge.registerTopic("dg01c.spivak-s11-exact-sequences",[
  {
    "id": "dg01c.spivak-s11-exact-sequences.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "벡터공간의 열 \\(U\\xrightarrow{f}V\\xrightarrow{g}W\\)이 \\(V\\)에서 완전하면 \\(gf=0\\)이다.",
    "why": "\\(\\operatorname{im}f=\\ker g\\)이므로 합성은 0이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.spivak-s11-exact-sequences.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 벡터공간의 짧은 완전열 \\(0\\to\\mathbb R^2\\to V\\to\\mathbb R^3\\to0\\)에서 \\(\\dim V\\)는?",
    "why": "완전성에 의해 차원이 더해진다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "dg01c.spivak-s11-exact-sequences.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한차원 실수 벡터공간의 완전열 \\(0\\to\\mathbb R^3\\to\\mathbb R^5\\to\\mathbb R^4\\to W\\to0\\)에서 \\(\\dim W\\)는?",
    "why": "교대 차원 합이 0이므로 \\(3-5+4-\\dim W=0\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.registerTopic("dg01c.spivak-s11-duality",[
  {
    "id": "dg01c.spivak-s11-duality.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 연결 유향 4차원 다양체의 최고차 실수 코호몰로지 차원은?",
    "why": "푸앵카레 쌍대성에 의해 0차 코호몰로지 차원과 같다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "dg01c.spivak-s11-duality.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 유향 5차원 다양체에서 실수 계수 베티 수 \\(b_2=3\\)이다. \\(b_3\\)는?",
    "why": "푸앵카레 쌍대성에 의해 \\(b_2=b_{5-2}\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dg01c.spivak-s11-duality.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 유향 7차원 다양체의 오일러 지표는?",
    "why": "푸앵카레 쌍대성으로 \\(b_k=b_{7-k}\\)이며 부호가 반대인 항끼리 상쇄된다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  }
]);
MA.challenge.registerTopic("dg01c.spivak-s11-index",[
  {
    "id": "dg01c.spivak-s11-index.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 유향 구면 \\(S^2\\) 위의 고립 영점을 갖는 매끄러운 접벡터장의 영점 지표 합은?",
    "why": "푸앵카레–호프 정리로 지표 합은 \\(\\chi(S^2)=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dg01c.spivak-s11-index.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 방향 평면의 벡터장 \\(X=x\\partial_x-y\\partial_y\\)의 원점 지표는?",
    "why": "비퇴화 영점의 지표는 선형화 행렬식의 부호이며 행렬식은 -1이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "dg01c.spivak-s11-index.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "종수 3인 닫힌 연결 유향 곡면 위에서 고립 영점을 갖는 벡터장의 영점 지표 합은?",
    "why": "오일러 지표는 \\(2-2\\cdot3=-4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-4"
    }
  }
]);
MA.challenge.assignTopics("spivak",11,[
  "dg01c.spivak-s11-exact-sequences",
  "dg01c.spivak-s11-duality",
  "dg01c.spivak-s11-index"
]);
MA.challenge.registerTopic("dg01c.tu-s2-connection-forms",[
  {
    "id": "dg01c.tu-s2-connection-forms.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "벡터다발의 국소 틀에서 접속 행렬은 1차 미분형식을 성분으로 갖는다.",
    "why": "접속은 단면을 벡터다발 값 1차 형식으로 보낸다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.tu-s2-connection-forms.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 선다발의 국소 틀 \\(e\\)에서 \\(\\nabla e=3dx\\otimes e\\)라 하자. \\(\\nabla_{\\partial_x}e\\)의 \\(e\\) 계수는?",
    "why": "접속 형식 \\(3dx\\)를 \\(\\partial_x\\)에 평가하면 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dg01c.tu-s2-connection-forms.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자명 실수 선다발에서 \\(\\nabla e=0\\)이고 새로운 틀이 \\(e'=e^{2x}e\\)일 때 \\(\\nabla_{\\partial_x}e'\\)의 \\(e'\\) 계수는?",
    "why": "라이프니츠 법칙으로 \\(\\nabla e'=2dx\\otimes e'\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.registerTopic("dg01c.tu-s2-curvature-matrix",[
  {
    "id": "dg01c.tu-s2-curvature-matrix.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "국소 접속 행렬 \\(A=0\\)인 벡터다발에서 곡률 행렬 \\(F=dA+A\\wedge A\\)의 모든 성분은 0이다. 임의의 성분의 값은?",
    "why": "두 항이 모두 0이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "dg01c.tu-s2-curvature-matrix.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "선다발의 접속 형식 \\(A=4x\\,dy\\)에 대해 \\(F=dA+A\\wedge A\\)의 \\(dx\\wedge dy\\) 계수는?",
    "why": "스칼라 1차 형식의 자기 쐐기곱은 0이고 \\(dA=4dx\\wedge dy\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "dg01c.tu-s2-curvature-matrix.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자명 계수 2 다발에서 \\(E_{ij}\\)를 \\((i,j)\\) 성분만 1인 행렬이라 하자. \\(A=2E_{12}dx+3E_{21}dy\\)이고 \\(F=dA+A\\wedge A\\)이다. \\(F_{11}\\)의 \\(dx\\wedge dy\\) 계수는?",
    "why": "\\(dA=0\\)이고 \\(A\\wedge A=6(E_{11}-E_{22})dx\\wedge dy\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.registerTopic("dg01c.tu-s2-bianchi",[
  {
    "id": "dg01c.tu-s2-bianchi.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "선다발의 곡률 형식 \\(F=dA\\)는 국소적으로 닫혀 있다.",
    "why": "\\(dF=d^2A=0\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.tu-s2-bianchi.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "행렬 접속 형식 \\(A\\)와 곡률 \\(F=dA+A\\wedge A\\)는 \\(dF+A\\wedge F-F\\wedge A=0\\)을 만족한다.",
    "why": "이는 두 번째 비앙키 항등식의 행렬 형식이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.tu-s2-bianchi.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 벡터다발 접속의 곡률 행렬은 각 성분이 닫힌 2차 형식이다.",
    "why": "비앙키 항등식은 공변 외미분이 0이라고 한다. 예를 들어 \\(E_{ij}\\)를 행렬 단위로 두고 \\(A=E_{12}dx+E_{21}y\\,dz\\)이면 \\(dF=(E_{22}-E_{11})dx\\wedge dy\\wedge dz\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("tu",2,[
  "dg01c.tu-s2-connection-forms",
  "dg01c.tu-s2-curvature-matrix",
  "dg01c.tu-s2-bianchi"
]);
MA.challenge.registerTopic("dg01c.tu-s4-lie-groups",[
  {
    "id": "dg01c.tu-s4-lie-groups.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 리군 \\(GL(2,\\mathbb C)\\)의 복소 차원은?",
    "why": "복소 \\(2\\times2\\) 행렬 공간의 열린 부분집합이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "dg01c.tu-s4-lie-groups.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "리 대수 \\(\\mathfrak{sl}(2,\\mathbb R)\\)의 실수 차원은?",
    "why": "4차원 행렬공간에 대각합이 0이라는 독립 선형조건 하나를 부과한다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dg01c.tu-s4-lie-groups.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 리군 준동형의 항등원에서의 미분은 단사이다.",
    "why": "군 준동형이 상수인 경우 미분은 0이고 정의역 리 대수가 양의 차원이면 단사가 아니다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.tu-s4-de-rham-tools",[
  {
    "id": "dg01c.tu-s4-de-rham-tools.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 매끄러운 사상이 매끄럽게 호모토픽이면 드람 코호몰로지 위에 같은 당김 사상을 유도한다.",
    "why": "드람 코호몰로지는 매끄러운 호모토피에 불변이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.tu-s4-de-rham-tools.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양의 정수 \\(n\\)에 대해 \\(\\mathbb R^n\\)의 1차 드람 코호몰로지 차원은?",
    "why": "실수 공간은 수축 가능하다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "dg01c.tu-s4-de-rham-tools.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "토러스 \\(T^2\\)의 실수 1차 드람 코호몰로지 차원은?",
    "why": "두 원 인자의 1차 코호몰로지 생성자가 독립적인 기저를 준다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.registerTopic("dg01c.tu-s4-graded-algebra",[
  {
    "id": "dg01c.tu-s4-graded-algebra.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "드람 코호몰로지에서 곱은 등급 교환법칙 \\(ab=(-1)^{pq}ba\\)를 만족한다. 여기서 \\(a,b\\)의 차수는 각각 \\(p,q\\)이다.",
    "why": "미분형식의 쐐기곱이 같은 법칙을 만족한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.tu-s4-graded-algebra.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 드람 코호몰로지의 3차 동차 원소 \\(a\\)에 대해 \\(a^2\\)는? 영원소이면 0을 입력하라.",
    "why": "홀수 차수이므로 \\(a^2=-a^2\\)이고 실수 계수에서 2는 가역이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "dg01c.tu-s4-graded-algebra.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "차수가 각각 1과 3인 동차 원소의 등급 교환 부호 \\((-1)^{1\\cdot3}\\)은?",
    "why": "지수가 홀수이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  }
]);
MA.challenge.assignTopics("tu",4,[
  "dg01c.tu-s4-lie-groups",
  "dg01c.tu-s4-de-rham-tools",
  "dg01c.tu-s4-graded-algebra"
]);
MA.challenge.registerTopic("dg01c.tu-s6-principal-bundles",[
  {
    "id": "dg01c.tu-s6-principal-bundles.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "구조군이 \\(SO(3)\\)인 주다발의 각 섬유 차원은?",
    "why": "각 섬유는 구조군과 미분동형이고 \\(SO(3)\\)의 차원은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dg01c.tu-s6-principal-bundles.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "주 \\(G\\)-다발에 전역 매끄러운 단면이 존재하면 주다발은 자명하다.",
    "why": "단면 \\(s\\)를 이용해 \\((x,g)\\mapsto s(x)g\\)로 주다발 자명화를 얻는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.tu-s6-principal-bundles.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "주다발의 각 섬유 위에는 구조군의 작용에 의해 구별되는 정준 항등원 점이 존재한다.",
    "why": "섬유는 자유 추이적 군 작용을 갖는 공간이지만 원점을 지정하지 않으면 군 자체로 정준 식별되지 않는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.tu-s6-principal-connections",[
  {
    "id": "dg01c.tu-s6-principal-connections.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "주다발 접속의 수평 부분공간은 각 점에서 수직 부분공간의 직합 여공간이다.",
    "why": "접속에 의해 접공간이 수평 부분과 수직 부분으로 분해된다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.tu-s6-principal-connections.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "4차원 밑공간과 3차원 구조군을 가진 주다발에서 접속의 수평 부분공간의 차원은?",
    "why": "다발 사영의 미분은 수평 부분공간을 밑공간의 접공간에 동형으로 보낸다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "dg01c.tu-s6-principal-connections.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "주다발 접속의 곡률은 수직 벡터와 임의의 벡터에 평가할 때 비영 값이 될 수 있다.",
    "why": "주다발 곡률 2차 형식은 수평이므로 한 인자가 수직이면 평가값이 0이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("dg01c.tu-s6-chern-weil",[
  {
    "id": "dg01c.tu-s6-chern-weil.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "천–베유 이론에서 불변 다항식으로 얻은 특성류는 선택한 접속과 무관하다.",
    "why": "서로 다른 접속의 특성형식은 같은 드람 코호몰로지류를 나타낸다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "dg01c.tu-s6-chern-weil.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "차수 3의 동차 불변 다항식을 곡률 2차 형식에 적용한 천–베유 형식의 미분형식 차수는?",
    "why": "곡률 인자 세 개의 쐐기곱 차수는 \\(2\\cdot3=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dg01c.tu-s6-chern-weil.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 선다발에서 곡률을 \\(F\\)라 하고 첫째 천 형식을 \\(iF/(2\\pi)\\)로 정의한다. 닫힌 유향 곡면에서 \\(\\int F=4\\pi i\\)라면 첫째 천 수는?",
    "why": "\\(i(4\\pi i)/(2\\pi)=-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  }
]);
MA.challenge.assignTopics("tu",6,[
  "dg01c.tu-s6-principal-bundles",
  "dg01c.tu-s6-principal-connections",
  "dg01c.tu-s6-chern-weil"
]);
MA.challenge.registerKinds({
  "dg01c.petersen-s10-symmetries.q01": "theorem",
  "dg01c.petersen-s10-symmetries.q02": "theorem",
  "dg01c.petersen-s10-symmetries.q03": "calculation",
  "dg01c.petersen-s10-parallel-curvature.q01": "theorem",
  "dg01c.petersen-s10-parallel-curvature.q02": "calculation",
  "dg01c.petersen-s10-parallel-curvature.q03": "theorem",
  "dg01c.petersen-s10-holonomy.q01": "theorem",
  "dg01c.petersen-s10-holonomy.q02": "calculation",
  "dg01c.petersen-s10-holonomy.q03": "calculation",
  "dg01c.petersen-s11-gh-distance.q01": "theorem",
  "dg01c.petersen-s11-gh-distance.q02": "calculation",
  "dg01c.petersen-s11-gh-distance.q03": "calculation",
  "dg01c.petersen-s11-metric-collapse.q01": "calculation",
  "dg01c.petersen-s11-metric-collapse.q02": "calculation",
  "dg01c.petersen-s11-metric-collapse.q03": "theorem",
  "dg01c.petersen-s11-smooth-convergence.q01": "theorem",
  "dg01c.petersen-s11-smooth-convergence.q02": "theorem",
  "dg01c.petersen-s11-smooth-convergence.q03": "theorem",
  "dg01c.petersen-s12-sphere-theorems.q01": "theorem",
  "dg01c.petersen-s12-sphere-theorems.q02": "theorem",
  "dg01c.petersen-s12-sphere-theorems.q03": "theorem",
  "dg01c.petersen-s12-soul.q01": "theorem",
  "dg01c.petersen-s12-soul.q02": "calculation",
  "dg01c.petersen-s12-soul.q03": "theorem",
  "dg01c.petersen-s12-topological-finiteness.q01": "theorem",
  "dg01c.petersen-s12-topological-finiteness.q02": "calculation",
  "dg01c.petersen-s12-topological-finiteness.q03": "theorem",
  "dg01c.pressley-s3-turning-number.q01": "calculation",
  "dg01c.pressley-s3-turning-number.q02": "calculation",
  "dg01c.pressley-s3-turning-number.q03": "theorem",
  "dg01c.pressley-s3-isoperimetric.q01": "calculation",
  "dg01c.pressley-s3-isoperimetric.q02": "calculation",
  "dg01c.pressley-s3-isoperimetric.q03": "theorem",
  "dg01c.pressley-s3-four-vertex.q01": "theorem",
  "dg01c.pressley-s3-four-vertex.q02": "calculation",
  "dg01c.pressley-s3-four-vertex.q03": "theorem",
  "dg01c.pressley-s9-mean-curvature.q01": "calculation",
  "dg01c.pressley-s9-mean-curvature.q02": "calculation",
  "dg01c.pressley-s9-mean-curvature.q03": "theorem",
  "dg01c.pressley-s9-minimal-graphs.q01": "theorem",
  "dg01c.pressley-s9-minimal-graphs.q02": "calculation",
  "dg01c.pressley-s9-minimal-graphs.q03": "theorem",
  "dg01c.pressley-s9-conformal-parametrization.q01": "theorem",
  "dg01c.pressley-s9-conformal-parametrization.q02": "calculation",
  "dg01c.pressley-s9-conformal-parametrization.q03": "calculation",
  "dg01c.spivak-s3-tangent-vectors.q01": "calculation",
  "dg01c.spivak-s3-tangent-vectors.q02": "theorem",
  "dg01c.spivak-s3-tangent-vectors.q03": "calculation",
  "dg01c.spivak-s3-bundle-structure.q01": "calculation",
  "dg01c.spivak-s3-bundle-structure.q02": "theorem",
  "dg01c.spivak-s3-bundle-structure.q03": "theorem",
  "dg01c.spivak-s3-orientation.q01": "theorem",
  "dg01c.spivak-s3-orientation.q02": "calculation",
  "dg01c.spivak-s3-orientation.q03": "theorem",
  "dg01c.spivak-s4-duals.q01": "calculation",
  "dg01c.spivak-s4-duals.q02": "calculation",
  "dg01c.spivak-s4-duals.q03": "theorem",
  "dg01c.spivak-s4-tensor-products.q01": "calculation",
  "dg01c.spivak-s4-tensor-products.q02": "calculation",
  "dg01c.spivak-s4-tensor-products.q03": "theorem",
  "dg01c.spivak-s4-contraction.q01": "theorem",
  "dg01c.spivak-s4-contraction.q02": "calculation",
  "dg01c.spivak-s4-contraction.q03": "calculation",
  "dg01c.spivak-s5-integral-curves.q01": "calculation",
  "dg01c.spivak-s5-integral-curves.q02": "calculation",
  "dg01c.spivak-s5-integral-curves.q03": "theorem",
  "dg01c.spivak-s5-flows.q01": "theorem",
  "dg01c.spivak-s5-flows.q02": "calculation",
  "dg01c.spivak-s5-flows.q03": "theorem",
  "dg01c.spivak-s5-lie-brackets.q01": "calculation",
  "dg01c.spivak-s5-lie-brackets.q02": "calculation",
  "dg01c.spivak-s5-lie-brackets.q03": "calculation",
  "dg01c.spivak-s6-distributions.q01": "calculation",
  "dg01c.spivak-s6-distributions.q02": "theorem",
  "dg01c.spivak-s6-distributions.q03": "theorem",
  "dg01c.spivak-s6-frobenius.q01": "theorem",
  "dg01c.spivak-s6-frobenius.q02": "calculation",
  "dg01c.spivak-s6-frobenius.q03": "theorem",
  "dg01c.spivak-s6-leaves.q01": "calculation",
  "dg01c.spivak-s6-leaves.q02": "calculation",
  "dg01c.spivak-s6-leaves.q03": "theorem",
  "dg01c.spivak-s8-oriented-integration.q01": "calculation",
  "dg01c.spivak-s8-oriented-integration.q02": "calculation",
  "dg01c.spivak-s8-oriented-integration.q03": "calculation",
  "dg01c.spivak-s8-stokes.q01": "calculation",
  "dg01c.spivak-s8-stokes.q02": "calculation",
  "dg01c.spivak-s8-stokes.q03": "calculation",
  "dg01c.spivak-s8-de-rham.q01": "theorem",
  "dg01c.spivak-s8-de-rham.q02": "theorem",
  "dg01c.spivak-s8-de-rham.q03": "calculation",
  "dg01c.spivak-s10-lie-algebras.q01": "calculation",
  "dg01c.spivak-s10-lie-algebras.q02": "calculation",
  "dg01c.spivak-s10-lie-algebras.q03": "calculation",
  "dg01c.spivak-s10-exponential.q01": "theorem",
  "dg01c.spivak-s10-exponential.q02": "calculation",
  "dg01c.spivak-s10-exponential.q03": "theorem",
  "dg01c.spivak-s10-invariance.q01": "theorem",
  "dg01c.spivak-s10-invariance.q02": "calculation",
  "dg01c.spivak-s10-invariance.q03": "theorem",
  "dg01c.spivak-s11-exact-sequences.q01": "theorem",
  "dg01c.spivak-s11-exact-sequences.q02": "calculation",
  "dg01c.spivak-s11-exact-sequences.q03": "calculation",
  "dg01c.spivak-s11-duality.q01": "calculation",
  "dg01c.spivak-s11-duality.q02": "calculation",
  "dg01c.spivak-s11-duality.q03": "calculation",
  "dg01c.spivak-s11-index.q01": "calculation",
  "dg01c.spivak-s11-index.q02": "calculation",
  "dg01c.spivak-s11-index.q03": "calculation",
  "dg01c.tu-s2-connection-forms.q01": "theorem",
  "dg01c.tu-s2-connection-forms.q02": "calculation",
  "dg01c.tu-s2-connection-forms.q03": "calculation",
  "dg01c.tu-s2-curvature-matrix.q01": "calculation",
  "dg01c.tu-s2-curvature-matrix.q02": "calculation",
  "dg01c.tu-s2-curvature-matrix.q03": "calculation",
  "dg01c.tu-s2-bianchi.q01": "theorem",
  "dg01c.tu-s2-bianchi.q02": "theorem",
  "dg01c.tu-s2-bianchi.q03": "theorem",
  "dg01c.tu-s4-lie-groups.q01": "calculation",
  "dg01c.tu-s4-lie-groups.q02": "calculation",
  "dg01c.tu-s4-lie-groups.q03": "theorem",
  "dg01c.tu-s4-de-rham-tools.q01": "theorem",
  "dg01c.tu-s4-de-rham-tools.q02": "calculation",
  "dg01c.tu-s4-de-rham-tools.q03": "calculation",
  "dg01c.tu-s4-graded-algebra.q01": "theorem",
  "dg01c.tu-s4-graded-algebra.q02": "calculation",
  "dg01c.tu-s4-graded-algebra.q03": "calculation",
  "dg01c.tu-s6-principal-bundles.q01": "calculation",
  "dg01c.tu-s6-principal-bundles.q02": "theorem",
  "dg01c.tu-s6-principal-bundles.q03": "theorem",
  "dg01c.tu-s6-principal-connections.q01": "theorem",
  "dg01c.tu-s6-principal-connections.q02": "calculation",
  "dg01c.tu-s6-principal-connections.q03": "theorem",
  "dg01c.tu-s6-chern-weil.q01": "theorem",
  "dg01c.tu-s6-chern-weil.q02": "calculation",
  "dg01c.tu-s6-chern-weil.q03": "calculation"
});

// The coastal pass ran while these stages were unassigned. Apply only its
// existing anchors for the stages just created, without changing other banks.
const coastal = MA.coast?.fields.get("diff-geom");
if (coastal) {
  for (const key of ["petersen/10", "petersen/11", "petersen/12", "pressley/3", "pressley/9", "spivak/3", "spivak/4", "spivak/5", "spivak/6", "spivak/8", "spivak/10", "spivak/11", "tu/2", "tu/4", "tu/6"]) {
    const [book, stage] = key.split('/');
    const n = Number(stage);
    const current = new Set(MA.challenge.chapterTopics(book,n));
    const topics = [...coastal.anchors].filter(([topic, stages]) => stages.includes(key) && !current.has(topic)).map(([topic]) => topic);
    if (topics.length) MA.challenge.supplement(book,n,topics);
  }
}
})();
