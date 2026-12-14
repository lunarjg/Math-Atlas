// Original bilingual chapter battles for bridson-haefliger.
'use strict';
MA.challenge.registerTopic("mg02.bridson.ch14",[
  {
    "id": "mg02.bridson.ch14.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 평면에서 \\(g(x,y)=(x+3,-y)\\)의 Min 집합은?",
    "why": "변위의 제곱은 \\(9+4y^2\\)이므로 최소는 \\(y=0\\)에서 달성된다.",
    "choices": [
      "\\(x=0\\)",
      "\\(y=0\\)",
      "평면 전체",
      "공집합"
    ],
    "answerIndex": 1
  },
  {
    "id": "mg02.bridson.ch14.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "완비 CAT(0) 공간의 등거리 \\(g\\)가 유계 궤도를 가지면 무엇이 반드시 성립하는가?",
    "why": "유계 궤도의 유일한 외접구 중심은 등거리 작용에 의해 보존된다.",
    "choices": [
      "모든 점이 고정된다",
      "공간이 콤팩트하다",
      "고정점이 존재한다",
      "양의 평행이동 길이를 갖는다"
    ],
    "answerIndex": 2
  },
  {
    "id": "mg02.bridson.ch14.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 직선에서 \\(g(x)=x-7\\)일 때 평행이동 길이는? 답은 정수로 입력하라.",
    "why": "모든 점의 변위가 \\(7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "mg02.bridson.ch14.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "변 길이가 1인 단체 나무에서 쌍곡형 등거리의 축 위 한 꼭짓점이 4개 변만큼 이동한다. 축에서 거리 3인 꼭짓점의 변위는? 답은 정수로 입력하라.",
    "why": "유일한 측지선은 축까지 갔다가 축을 따라 이동한 뒤 다시 벗어나므로 \\(3+4+3=10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "mg02.bridson.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "CAT(0) 공간에서 등거리의 Min 집합이 비어 있지 않으면 닫힌 볼록집합이다.",
    "why": "변위 함수는 연속이고 측지선을 따라 볼록하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "mg02.bridson.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반평면 쌍곡기하에서 \\(g(z)=z+1\\)의 분류는?",
    "why": "높이 \\(y\\)에서 수평 경로 길이는 \\(1/y\\)이므로 변위의 하한은 0이다. 고정점은 없으므로 하한은 달성되지 않는다.",
    "choices": [
      "타원형",
      "쌍곡형",
      "포물형",
      "항등 등거리"
    ],
    "answerIndex": 2
  },
  {
    "id": "mg02.bridson.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "쌍곡형 등거리 \\(g\\)의 Min 집합이 \\(Y\\times\\mathbb R\\)로 분해되고 \\(g(y,t)=(y,t+L)\\), \\(L>0\\)이다. \\(g\\)와 가환하는 등거리 \\(h\\)에 대해 반드시 참인 것은?",
    "why": "가환성은 변위 함수를 보존하며, 방향이 지정된 축들을 같은 방향의 축들로 보낸다.",
    "choices": [
      "Min 집합을 보존한다",
      "모든 축을 점별로 고정한다",
      "반드시 타원형이다",
      "축 방향을 반드시 뒤집는다"
    ],
    "answerIndex": 0
  },
  {
    "id": "mg02.bridson.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 단위 변 나무의 \\(\\ell^2\\) 거리 곱에서 \\(a,b\\)는 각 인자의 쌍곡형 등거리이다. 점 \\(x,y\\)에서 해당 축까지의 거리가 각각 \\(2,1\\)이고, \\(b\\)의 평행이동 길이는 \\(3\\)이다. \\((a^2,b^{-1})\\)에 의한 \\((x,y)\\)의 변위가 \\(13\\)일 때 \\(a\\)의 평행이동 길이는? 답은 정수로 입력하라.",
    "why": "\\(b^{-1}\\)에 의한 \\(y\\)의 변위는 \\(3+2\\cdot1=5\\)이므로 \\(a^2\\)에 의한 \\(x\\)의 변위는 \\(\\sqrt{13^2-5^2}=12\\)이다. 이는 \\(2\\ell(a)+2\\cdot2\\)이므로 \\(\\ell(a)=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "mg02.bridson.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유클리드 \\(\\mathbb R^3\\)에서 \\(g\\)는 \\(z\\)-축을 중심으로 각 \\(\\pi/2\\)만큼 회전하고, \\(h(x,y,z)=(x,y,z+2)\\)이다. 합성 \\(gh=g\\circ h\\)의 분류와 최소 변위 집합으로 옳은 것은?",
    "why": "회전으로 인한 수평 변위 제곱은 \\(2(x^2+y^2)\\)이고 수직 변위 제곱은 \\(4\\)이다. 양의 최소 변위가 \\(z\\)-축에서 정확히 달성되므로 쌍곡형이다.",
    "choices": [
      "타원형, 공간 전체",
      "포물형, \\(\\varnothing\\)",
      "쌍곡형, \\(\\mathbb R^3\\)",
      "쌍곡형, \\(z\\)-축"
    ],
    "answerIndex": 3
  }
]);
MA.challenge.assignTopics("bridson-haefliger",14,["mg02.bridson.ch14"]);
MA.challenge.registerTopic("mg02.bridson.ch15",[
  {
    "id": "mg02.bridson.ch15.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "완비 CAT(0) 공간에 \\(\\mathbb Z^3\\)이 고유하게 반단순 등거리로 작용한다. 평탄 토러스 정리가 보장하는 평탄공간은?",
    "why": "자유 아벨 군의 랭크와 보장되는 평탄공간의 차원이 같다.",
    "choices": [
      "\\(\\mathbb R\\)",
      "\\(\\mathbb R^2\\)",
      "\\(\\mathbb R^3\\)",
      "\\(\\mathbb R^4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "mg02.bridson.ch15.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "평면의 평행이동 격자가 \\((4,0),(1,3)\\)으로 생성된다. 몫 평탄 토러스의 넓이는? 답은 정수로 입력하라.",
    "why": "기본 평행사변형의 넓이는 행렬식의 절댓값 \\(12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "mg02.bridson.ch15.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z^2\\)가 실수 직선에 \\((m,n)\\cdot x=x+m+\\sqrt2 n\\)으로 작용한다. 실패하는 조건은?",
    "why": "평행이동량의 집합은 조밀하므로 유계 구간과 교차하는 이동이 무한히 많다.",
    "choices": [
      "충실성",
      "작용의 고유성",
      "반단순성",
      "공간의 완비성"
    ],
    "answerIndex": 1
  },
  {
    "id": "mg02.bridson.ch15.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 \\(\\mathbb R^4\\)에서 \\(a(x,y,u,v)=(x+1,y,-u,v)\\), \\(b(x,y,u,v)=(x,y+1,u,-v)\\)이다. \\(A=\\langle a,b\\rangle\\)의 공통 최소 변위 집합 \\(\\operatorname{Min}(A)=\\bigcap_{g\\in A}\\operatorname{Min}(g)\\)의 차원은? 답은 정수로 입력하라.",
    "why": "\\(a,b\\)의 최소 변위 집합은 각각 \\(u=0,v=0\\)이다. 그 교집합에서는 모든 \\(a^m b^n\\)의 수직 두 좌표가 고정되어, 변위가 고정된 평행이동량 \\(\\sqrt{m^2+n^2}\\)으로 최소가 된다. 따라서 공통 집합은 \\(2\\)차원이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "mg02.bridson.ch15.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "완비 CAT(0) 공간에 고유하게 반단순 등거리로 작용하는 자유 아벨 군의 공통 Min 집합은 반드시 하나의 평탄공간 자체이다.",
    "why": "반례로 나무와 직선의 곱에서 정수군이 직선 인자만 평행이동하면 공통 Min 집합은 곱 전체이다. 가지가 있는 나무를 택하면 평탄공간이 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "mg02.bridson.ch15.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "완비 CAT(0) 공간에 \\(A=\\langle a,b\\rangle\\cong\\mathbb Z^2\\)가 고유하게 반단순 등거리로 작용하고 \\(a,b\\)는 기저이다. 평탄 토러스 정리가 주는 공통 최소 변위 집합의 분해에서 한 평탄 평면 \\(F\\)를 고정하자. 부분군 \\(B=\\langle a^2b,ab^3\\rangle\\)에 대한 자연스러운 덮개 \\(F/B\\to F/A\\)의 차수는?",
    "why": "정리에 의해 \\(F\\)에서 두 작용은 격자 평행이동이다. 덮개 차수는 격자 지수 \\([A:B]=|2\\cdot3-1\\cdot1|=5\\)이다.",
    "choices": [
      "\\(1\\)",
      "\\(2\\)",
      "\\(6\\)",
      "\\(5\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "mg02.bridson.ch15.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\ell^2\\) 거리 곱 \\(X=\\mathbb R\\times\\mathbb H^2\\)에서 \\(\\mathbb H^2\\)는 쌍곡 상반평면이고, \\((m,n)\\in\\mathbb Z^2\\)는 \\((x,z)\\mapsto(x+3m,z+n)\\)으로 작용한다. \\(g=(1,1)\\)을 나타내는 등거리에 대한 올바른 결론은?",
    "why": "직선 방향 변위는 항상 \\(3\\)이다. 쌍곡 인자의 변위는 항상 양수지만 높이가 커질 때 \\(0\\)에 가까워지므로, 전체 변위의 하한은 \\(3\\)이고 달성되지 않는다. 따라서 반단순성 가정이 실패한다.",
    "choices": [
      "\\(\\ell(g)=3\\)이고 최소가 달성되지 않으므로 평탄 토러스 정리의 반단순성 가정이 실패한다",
      "\\(\\ell(g)=3\\)이고 최소가 달성되므로 \\(g\\)는 쌍곡형이다",
      "\\(\\ell(g)=0\\)이고 최소가 달성되지 않는다",
      "\\(\\ell(g)=0\\)이고 모든 점이 고정된다"
    ],
    "answerIndex": 0
  },
  {
    "id": "mg02.bridson.ch15.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "평탄 토러스 정리의 평면 인자에서 격자 기저를 이루는 두 생성원 \\(a,b\\)의 길이는 각각 5이고 \\(ab\\)의 길이는 8이다. 몫 토러스의 넓이는? 답은 정수로 입력하라.",
    "why": "평행이동 벡터의 내적은 \\((64-25-25)/2=7\\)이다. Gram 행렬식은 \\(625-49=576\\)이므로 넓이는 24이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "mg02.bridson.ch15.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "가지가 갈라지는 완비 단체 나무 두 개에 각각 쌍곡형 등거리 \\(a,b\\)가 있다. 거리 제곱합 곱에서 \\(A=\\langle(a,1),(1,b)\\rangle\\)의 공통 Min 집합은?",
    "why": "각 생성원의 Min 집합은 해당 축과 다른 나무의 곱이다. 교집합은 두 축의 곱이며 모든 군 원소의 최소 변위가 그곳에서 달성된다.",
    "choices": [
      "곱 공간 전체",
      "두 축의 곱",
      "첫 번째 축과 두 번째 나무 전체의 곱",
      "공집합"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("bridson-haefliger",15,["mg02.bridson.ch15"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "mg02.bridson.ch14.q01",
  "mg02.bridson.ch14.q02",
  "mg02.bridson.ch14.q03",
  "mg02.bridson.ch14.q04",
  "mg02.bridson.ch14.q05",
  "mg02.bridson.ch14.q06",
  "mg02.bridson.ch14.q07",
  "mg02.bridson.ch14.q08",
  "mg02.bridson.ch14.q09",
  "mg02.bridson.ch15.q01",
  "mg02.bridson.ch15.q02",
  "mg02.bridson.ch15.q03",
  "mg02.bridson.ch15.q04",
  "mg02.bridson.ch15.q05",
  "mg02.bridson.ch15.q06",
  "mg02.bridson.ch15.q07",
  "mg02.bridson.ch15.q08",
  "mg02.bridson.ch15.q09"
] });
