// Original bilingual chapter battles for cannas-lsg.
'use strict';
MA.challenge.registerTopic("sy05.cannas.ch04",[
  {
    "id": "sy05.cannas.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "생성함수 관례 \\(p=S_q,\\ P=-S_Q\\)에서, \\(S=qQ\\)가 생성하는 사상은?",
    "why": "\\(p=Q,\\ P=-q\\)를 대입한다.",
    "choices": [
      "\\((q,p)\\mapsto(-p,q)\\)",
      "\\((q,p)\\mapsto(p,-q)\\)",
      "\\((q,p)\\mapsto(p,q)\\)",
      "\\((q,p)\\mapsto(q,-p)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy05.cannas.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "좌표 \\((q,p,Q,P)\\)에서 표준 심플렉틱 사상 모두의 그래프를 라그랑주 부분다양체로 만드는 고정된 주변 심플렉틱 형식은?",
    "why": "그래프에 제한하면 두 심플렉틱 형식의 차가 0이고 차원은 절반이다.",
    "choices": [
      "\\(dq\\wedge dp+dQ\\wedge dP\\)",
      "\\(dq\\wedge dQ+dp\\wedge dP\\)",
      "\\(dq\\wedge dp-dQ\\wedge dP\\)",
      "\\(dq\\wedge dQ\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sy05.cannas.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(p=S_q(q,Q),\\ P=-S_Q(q,Q)\\)에서 \\(Q\\)를 매끄럽게 풀어 \\((q,p)\\)에서 \\((Q,P)\\)로 가는 국소 사상을 정의할 수 있게 하는 조건은?",
    "why": "혼합 도함수가 가역이면 음함수 정리로 \\(p=S_q(q,Q)\\)에서 \\(Q\\)를 풀 수 있다.",
    "choices": [
      "\\(\\det S_{qQ}\\ne0\\)",
      "\\(S_{qq}=0\\)",
      "\\(S_{QQ}=0\\)",
      "\\(S_q=0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy05.cannas.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "생성함수 관례 \\(p=S_q,\\ P=-S_Q\\)에서, \\(S=2qQ+Q^2\\)이고 \\((q,p)=(3,4)\\)일 때 \\(P\\)는? 답은 정수로 입력하라.",
    "why": "\\(Q=2,\\ P=-2q-2Q=-10\\).",
    "written": {
      "type": "integer",
      "expected": "-10"
    }
  },
  {
    "id": "sy05.cannas.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "생성함수 \\(S(q,Q)=3qQ+Q^2\\)가 \\(p=S_q\\), \\(P=-S_Q\\)로 사상을 정의한다. 같은 부호 관례에서 \\(Q\\)를 첫째 변수, \\(q\\)를 둘째 변수로 쓰는 역함수의 생성함수에서 \\(qQ\\)의 계수를 구하라. 답은 정수로 입력하라.",
    "why": "역함수의 생성함수는 상수 차이를 제외하면 \\(-S(q,Q)\\)이다. \\(P=(-S)_Q\\), \\(p=-(-S)_q\\)이므로 계수는 \\(-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "sy05.cannas.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "생성함수 관례 \\(p=S_q,\\ P=-S_Q\\)에서, \\(S=qQ^2\\)의 관계가 입력의 열린 영역에서 단일값 심플렉틱 사상을 정의하도록 가지를 선택하려 한다. 가능한 영역과 가지는?",
    "why": "\\(p=Q^2\\)이고 \\(S_{qQ}=2Q\\)이다. 양의 가지는 \\(p>0\\)에서 매끄럽고 역도 존재한다.",
    "choices": [
      "\\(p<0\\)",
      "모든 입력, 양의 가지",
      "\\(p=0\\)을 포함하는 열린 영역",
      "\\(p>0,\\ Q=\\sqrt p\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "sy05.cannas.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원통 \\(T^*S^1\\)에서 각도 \\(q\\)의 주기는 \\(2\\pi\\)이다. 사상 \\((q,p)\\mapsto(q,p+1)\\)에 대한 옳은 설명은?",
    "why": "심플렉틱 형식은 보존되지만 리우빌 형식 \\(p\\,dq\\)의 변화량은 \\(dq\\)로, 원을 따라 적분하면 \\(2\\pi\\)이므로 완전형식이 아니다.",
    "choices": [
      "심플렉틱이 아니다",
      "심플렉틱이지만 리우빌 형식의 변화량은 완전형식이 아니다",
      "리우빌 형식을 그대로 보존한다",
      "그래프는 라그랑주가 아니다"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy05.cannas.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "생성함수 관례 \\(p=S_q,\\ P=-S_Q\\)에서, 두 사상의 생성함수가 각각 \\(S(q,u)=q u+u^2\\), \\(T(u,Q)=uQ\\)이다. 첫 사상 뒤에 둘째를 적용한다. 입력 \\((q,p)=(2,3)\\)의 최종 위치 \\(Q\\)는? 답은 정수로 입력하라.",
    "why": "\\(u=p=3\\)이고 중간 운동량은 \\(-q-2u=-8\\)이다. 둘째 사상에서 이것이 \\(Q\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-8"
    }
  },
  {
    "id": "sy05.cannas.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "항등 심플렉틱 사상의 그래프는 \\(p=S_q,\\ P=-S_Q\\) 형태의 매끄러운 생성함수 \\(S(q,Q)\\)로 모든 점 근방에서 표현된다.",
    "why": "항등사상에서는 \\(Q=q\\)이므로 그래프의 \\((q,Q)\\) 사영은 국소 미분동형이 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("cannas-lsg",4,["sy05.cannas.ch04"]);
MA.challenge.registerTopic("sy05.cannas.ch05",[
  {
    "id": "sy05.cannas.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 측도 공간의 가역 측도 보존 사상에서 양의 측도 집합에 대한 Poincaré 재귀 정리의 결론은?",
    "why": "집합 안의 거의 모든 점은 그 집합으로 무한히 자주 돌아온다.",
    "choices": [
      "모든 점이 주기적이다",
      "모든 점이 한 번에 돌아온다",
      "집합 안의 거의 모든 점이 무한히 자주 돌아온다",
      "모든 궤도가 조밀하다"
    ],
    "answerIndex": 2
  },
  {
    "id": "sy05.cannas.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 직선의 르베그 측도를 보존하는 \\(T(x)=x+2\\)에 대해 재귀 정리를 직접 적용할 수 없는 이유는?",
    "why": "전체 측도가 무한하다.",
    "choices": [
      "전체 측도가 무한하다",
      "사상이 가역이 아니다",
      "사상이 측도를 보존하지 않는다",
      "사상이 연속이 아니다"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy05.cannas.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 심플렉틱 다양체에서 심플렉틱 미분동형이 보존하는 자연스러운 유한 측도는?",
    "why": "심플렉틱 형식의 최고 외적 거듭제곱이 부피형식이다.",
    "choices": [
      "임의의 리만 부피",
      "임의의 확률측도",
      "모든 부분다양체의 길이",
      "리우빌 부피"
    ],
    "answerIndex": 3
  },
  {
    "id": "sy05.cannas.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "원 \\(\\mathbb R/\\mathbb Z\\)에서 \\(T(x)=x+3/8\\)의 최소 양의 귀환 시간은? 답은 정수로 입력하라.",
    "why": "\\(8\\mid 3n\\)의 최소 양의 해는 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "sy05.cannas.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원 \\(\\mathbb R/\\mathbb Z\\)에 전체 값이 1인 호길이 측도를 준다. \\(T(x)=x+1/6\\) 및 \\(A=[0,1/2)\\)에 대해, 한 번 적용 후 \\(A\\)에 돌아오는 \\(A\\) 안의 점들의 측도에 \\(6\\)을 곱한 값을 구하라. 답은 정수로 입력하라.",
    "why": "귀환점들의 집합은 \\([0,1/3)\\)이다. 따라서 측도에 \\(6\\)을 곱한 값은 \\(6/3=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "sy05.cannas.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "곱위상을 준 원환대 \\((\\mathbb R/\\mathbb Z)\\times(1,2)\\)에서 \\(T(q,p)=(q+\\sqrt2,p)\\)이라 하자. 옳은 설명은?",
    "why": "\\(\\sqrt2\\)가 무리수이므로 각 \\(p\\)에서 궤도는 자기 원 위에서 조밀하다. 따라서 초기점 근처로 임의로 늦게 돌아오지만, 양의 시간에 정확히 돌아오지는 않는다.",
    "choices": [
      "모든 궤도는 원환대에서 조밀하다.",
      "모든 점은 위상적으로 재귀적이고 주기점은 없다.",
      "위상적으로 재귀적인 점이 없다.",
      "모든 재귀점은 주기점이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "sy05.cannas.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 측도 공간에서 가역 측도 보존 사상 \\(T\\)와 가측 집합 \\(A\\)를 생각하자. \\(B=A\\setminus\\bigcup_{n\\ge1}T^{-n}A\\)라 할 때 재귀 증명의 핵심은?",
    "why": "두 반복상이 만나면 \\(B\\)의 점이 양의 시간 뒤 \\(B\\subset A\\)로 돌아오므로 모순이다. 따라서 유한 측도에서 \\(B\\)의 측도는 0이다.",
    "choices": [
      "B는 반드시 공집합이다",
      "B는 반드시 불변이다",
      "B의 전방 반복상들은 서로소이다",
      "A의 모든 반복상들은 서로소이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "sy05.cannas.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "토러스 \\((\\mathbb R/\\mathbb Z)^2\\)에서 \\(T(x,y)=(x+y,y+1/3)\\)이다. 점 \\((0,1/4)\\)의 최소 양의 정확한 귀환 시간은? 답은 정수로 입력하라.",
    "why": "두 번째 좌표 때문에 \\(n=3k\\)이다. 첫 좌표 변화는 \\(n/4+n(n-1)/6=3k/4+k(3k-1)/2\\)이고 둘째 항은 정수이다. 따라서 \\(4\\mid k\\)이며 최소 시간은 12이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "sy05.cannas.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 리우빌 부피를 갖는 심플렉틱 다양체의 심플렉틱 미분동형은 모든 점을 위상적으로 재귀적으로 만든다.",
    "why": "반례로 표준 면적 토러스에서 정수 행렬 \\(A=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}\\)의 안정 고유직선 위의 충분히 작은 비영점은 원점으로 수렴하지만 원점과 다르다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("cannas-lsg",5,["sy05.cannas.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "sy05.cannas.ch04.q01",
  "sy05.cannas.ch04.q02",
  "sy05.cannas.ch04.q03",
  "sy05.cannas.ch04.q04",
  "sy05.cannas.ch04.q05",
  "sy05.cannas.ch04.q06",
  "sy05.cannas.ch04.q07",
  "sy05.cannas.ch04.q08",
  "sy05.cannas.ch04.q09",
  "sy05.cannas.ch05.q01",
  "sy05.cannas.ch05.q02",
  "sy05.cannas.ch05.q03",
  "sy05.cannas.ch05.q04",
  "sy05.cannas.ch05.q05",
  "sy05.cannas.ch05.q06",
  "sy05.cannas.ch05.q07",
  "sy05.cannas.ch05.q08",
  "sy05.cannas.ch05.q09"
] });
