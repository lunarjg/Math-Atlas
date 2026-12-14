// Original bilingual chapter battles for cannas-lsg.
'use strict';
MA.challenge.registerTopic("sy04.cannas.ch23",[
  {
    "id": "sy04.cannas.ch23.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Hamilton 작용의 등변 모멘트 사상 \\(\\mu\\)가 \\(d\\mu^\\xi=-\\iota_{\\xi_M}\\omega\\)를 만족한다. 정칙값 \\(\\eta\\)의 준위에 속한 \\(x\\)에서 \\(T_x\\mu^{-1}(\\eta)\\)를 모든 경우에 주는 공식은?",
    "why": "미분의 핵은 궤도 접공간의 심플렉틱 직교공간이다.",
    "choices": [
      "\\(T_x(Gx)\\)",
      "\\(T_x(Gx)^\\omega\\)",
      "\\(T_x M\\)",
      "\\(\\{0\\}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy04.cannas.ch23.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실차원 \\(18\\)인 심플렉틱 다양체에서 \\(3\\)차원 토러스의 Hamilton 작용이 비어 있지 않은 정칙 모멘트 준위 위에서 자유롭다. 축소 공간의 실차원은? 답은 정수로 입력하라.",
    "why": "준위의 여차원과 몫을 취하는 토러스의 차원은 각각 \\(3\\)이므로 \\(18-3-3=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "sy04.cannas.ch23.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb C\\)에서 \\(\\omega=dx\\wedge dy\\), 작용 \\(z\\mapsto e^{it}z\\), \\(d\\mu=-\\iota_X\\omega\\), \\(\\mu(0)=0\\)일 때 moment map은?",
    "why": "\\(X=-y\\partial_x+x\\partial_y\\)이므로 음의 내부곱은 \\(x\\,dx+y\\,dy\\)이다.",
    "choices": [
      "\\(-|z|^2/2\\)",
      "\\(|z|^2\\)",
      "\\(|z|^2/2\\)",
      "\\(0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sy04.cannas.ch23.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 군의 매끄러운 작용은 고유 작용이다.",
    "why": "군의 콤팩트성과 다양체의 하우스도르프 성질로 작용 사상이 고유하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy04.cannas.ch23.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Hamilton 작용이 정칙 영준위 \\(Z\\)에서 자유롭고 고유하며, 축소 공간의 실차원이 양수이다. 포함 \\(i:Z\\hookrightarrow M\\)과 몫 사상 \\(\\pi:Z\\to Z/G\\)로 정의한 축소 형식 \\(\\omega_{\\mathrm{red}}\\)의 특성식은?",
    "why": "포함 \\(i\\)와 몫 사상 \\(\\pi\\)에 대해 제한 형식은 기본 형식이므로 유일하게 내려간다.",
    "choices": [
      "\\(\\pi^*\\omega_{red}=i^*\\omega\\)",
      "\\(\\omega_{red}=0\\)",
      "\\(\\pi^*\\omega_{red}=2i^*\\omega\\)",
      "임의의 닫힌 2형식"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy04.cannas.ch23.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 \\(\\mathbb C^2\\)에서 원이 가중치 \\((2,3)\\)으로 작용하고 \\(\\mu=(2|z_1|^2+3|z_2|^2)/2\\)이다. 양의 준위에 대한 판정은?",
    "why": "원점만 임계점이고 좌표축에서는 비자명한 유한 안정자가 존재한다.",
    "choices": [
      "비정칙이고 자유",
      "정칙이고 자유",
      "비정칙이고 고유하지 않음",
      "정칙이고 고유하지만 자유롭지 않음"
    ],
    "answerIndex": 3
  },
  {
    "id": "sy04.cannas.ch23.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 \\(\\mathbb C^4\\)에서 원이 가중치 \\((6,10,15,7)\\)로 작용하고 \\(\\mu(z)=\\sum_j w_j|z_j|^2/2\\)이다. \\(\\mu^{-1}(1)\\)에서 비영 좌표의 집합을 지지집합이라고 하자. 크기가 \\(2\\) 이상이고 안정자가 비자명한 지지집합을 모두 고려하여, 각 지지집합의 안정자 위수를 한 번씩 더한 값을 구하라. 답은 정수로 입력하라.",
    "why": "모든 지지집합은 양의 준위에서 실현되고 안정자 위수는 활성 가중치의 최대공약수이다. \\((6,10),(6,15),(10,15)\\)의 위수는 각각 \\(2,3,5\\)이다. 다른 두 원소 지지집합과 크기 \\(3\\) 이상의 지지집합은 최대공약수가 \\(1\\)이어서 합은 \\(10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "sy04.cannas.ch23.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실차원 \\(30\\)인 심플렉틱 다양체의 \\(SU(3)\\) Hamilton 작용에 대한 등변 모멘트 사상이 역상이 비어 있지 않은 정칙값 \\(\\eta\\)를 갖는다. \\(\\eta\\)의 공수반 안정자가 최대 토러스이며 그 준위에서 자유롭게 작용할 때 축소 공간의 실차원은? 답은 정수로 입력하라.",
    "why": "\\(SU(3)\\)의 차원이 \\(8\\)이므로 정칙 준위의 여차원은 \\(8\\)이다. 그 준위에 작용하는 최대 토러스는 \\(2\\)차원이므로 \\(30-8-2=20\\)이다.",
    "written": {
      "type": "integer",
      "expected": "20"
    }
  },
  {
    "id": "sy04.cannas.ch23.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "비가환 콤팩트 Lie 군 \\(G\\)의 Hamilton 작용에서 \\(\\mu\\)는 등변 모멘트 사상이다. 정칙값 \\(\\eta\\)의 공수반 안정자 \\(G_\\eta\\)가 \\(G\\)의 진부분군이고, \\(G_\\eta\\)는 \\(Z=\\mu^{-1}(\\eta)\\)에서 자유롭게 작용한다. \\(x\\in Z\\)에서 제한 형식 \\(\\omega|_{T_xZ}\\)의 핵을 항상 주는 식은?",
    "why": "\\(V=T_x(Gx)\\)로 두면 \\(T_xZ=V^\\omega\\)이므로 핵은 \\(V^\\omega\\cap V\\)이다. 등변성에 의해 궤도 방향 \\(\\xi_M(x)\\)가 준위에 접할 조건은 \\(\\xi\\)가 \\(\\eta\\)의 무한소 공수반 안정자에 속하는 것이므로 이 교집합은 \\(T_x(G_\\eta x)\\)이다.",
    "choices": [
      "\\(T_x(Gx)\\)",
      "\\(T_x(G_\\eta x)\\)",
      "\\(T_xZ\\)",
      "\\(\\{0\\}\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("cannas-lsg",23,["sy04.cannas.ch23"]);
MA.challenge.registerTopic("sy04.cannas.ch24",[
  {
    "id": "sy04.cannas.ch24.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 \\(\\mathbb C^4\\)에서 대각 원 작용의 모멘트 사상을 \\(\\mu(z)=\\sum_j|z_j|^2/2\\)로 정규화한다. 양의 값에서 축소한 공간의 미분동형 유형은?",
    "why": "준위는 7차원 구면이고 Hopf 몫은 복소 사영 3공간이다.",
    "choices": [
      "\\(S^6\\)",
      "\\(\\mathbb{CP}^4\\)",
      "\\(\\mathbb{CP}^3\\)",
      "\\(\\mathbb R^6\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sy04.cannas.ch24.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 단위 구면의 곱 \\(S^2\\times S^2\\)에 표준 넓이 형식의 합을 준다. 원은 첫 번째 구면만 수직축을 중심으로 회전시키며, 모멘트 사상은 첫 번째 구면의 높이이다. 높이 \\(0\\)에서 축소한 공간의 실차원은? 답은 정수로 입력하라.",
    "why": "영준위는 첫 번째 구면의 적도와 두 번째 구면의 곱이다. 원이 적도에 자유롭고 추이적으로 작용하므로 몫은 실차원 \\(2\\)인 두 번째 구면이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "sy04.cannas.ch24.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원 작용을 갖는 다양체 \\(Q\\)의 여접다발에서 정준 \\(1\\)형식을 \\(\\theta\\), \\(\\omega=-d\\theta\\)로 둔다. \\(X_Q\\)는 밑공간 작용의 생성벡터장, \\(X\\)는 여접 올림의 생성벡터장이다. \\(d\\mu=\\iota_X\\omega\\)이고 영단면에서 \\(\\mu=0\\)일 때, \\(p\\in T_q^*Q\\)에서 \\(\\mu(q,p)\\)는?",
    "why": "정준 \\(1\\)형식의 불변성과 Cartan 공식으로 \\(\\iota_X\\omega=d(\\theta(X))\\)이다. \\(\\theta_{(q,p)}(X)=p(X_Q(q))\\)이고 영단면에서 사라진다.",
    "choices": [
      "\\(p(X_Q(q))\\)",
      "\\(-p(X_Q(q))\\)",
      "\\(0\\)",
      "\\(p(X_Q(q))^2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy04.cannas.ch24.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "특이 moment 준위의 축소 공간은 반드시 하나의 매끄러운 심플렉틱 다양체이다.",
    "why": "고유 Hamilton 작용의 특이 축소는 일반적으로 서로 다른 차원의 심플렉틱 층을 가질 수 있다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy04.cannas.ch24.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자유·고유 작용을 갖는 \\(Q\\)의 여접 올림을 표준 moment map의 영준위에서 축소하면 무엇과 정준 심플렉틱 동형인가?",
    "why": "영준위의 공변벡터는 궤도 방향을 소멸시키므로 몫의 공변벡터와 대응한다.",
    "choices": [
      "\\(TQ/G\\)",
      "\\(Q/G\\)",
      "\\(T^*Q\\)",
      "\\(T^*(Q/G)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "sy04.cannas.ch24.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 \\(\\mathbb C^4\\)에서 \\(T^2\\)의 가중치가 순서대로 \\((1,0),(1,0),(0,1),(0,1)\\)이다. moment map은 각 가중치에 \\(|z_j|^2/2\\)를 곱한 합이다. 준위 \\((1,2)\\)에서 축소한 공간의 두 번째 Betti 수는? 답은 정수로 입력하라.",
    "why": "독립적인 두 Hopf 몫으로 \\(\\mathbb{CP}^1\\times\\mathbb{CP}^1\\)을 얻고 Künneth 공식으로 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "sy04.cannas.ch24.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 \\(\\mathbb C^2\\)에서 원의 가중치가 \\((1,-1)\\), \\(\\mu=(|z_1|^2-|z_2|^2)/2\\)이다. 영준위 축소의 궤도형 층은?",
    "why": "원점은 고정점이다. 그 밖에는 두 좌표가 모두 비영이고 원 작용이 자유롭다. 곱 \\(z_1z_2\\)가 원점 이외의 궤도를 \\(\\mathbb C^\\times\\)와 일대일로 대응시키므로, 연결된 실차원 \\(2\\)인 층 하나가 더 있다.",
    "choices": [
      "0차원 층 하나와 2차원 층 하나",
      "4차원 층 하나",
      "1차원 층 두 개",
      "0차원 층만 존재"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy04.cannas.ch24.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 \\(\\mathbb C^4\\)에서 \\(T^2\\) 가중치가 \\((1,0),(0,1),(1,1),(1,1)\\)이다. moment map은 가중치와 \\(|z_j|^2/2\\)의 곱의 합이다. 준위 \\((2,3)\\)에서 두 번째 원과 첫 번째 원으로 순차 축소할 때 최종 몫의 실차원은? 답은 정수로 입력하라.",
    "why": "두 번째 모멘트가 \\(3\\)인 준위는 정칙이고 두 번째 원은 가중치가 \\(1\\)인 비영 좌표에 자유롭게 작용한다. 두 모멘트 조건을 모두 만족하면 \\(z_2\\ne0\\)이고 \\(z_1,z_3,z_4\\) 중 적어도 하나가 비영이므로 활성 가중치에 정수 기저가 들어 있다. 따라서 전체 작용이 자유롭고 값이 정칙이며, 1단계 몫에서의 잔여 작용도 해당 준위에서 자유롭고 정칙이다. 단계별 축소로 실차원은 \\(8-2-2=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "sy04.cannas.ch24.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 \\(\\mathbb C^2\\)의 대각 원 작용에서 \\(\\mu=(|z_1|^2+|z_2|^2)/2\\)이다. 서로 다른 양의 준위 \\(a,b\\)의 몫을 각각 \\([z_1:z_2]\\)로 \\(\\mathbb{CP}^1\\)과 동일시한다. 축소 형식의 관계는?",
    "why": "반지름을 \\(\\sqrt{b/a}\\)배 하는 사상은 표준 형식을 \\(b/a\\)배 하며 몫에서는 사영좌표를 보존한다.",
    "choices": [
      "\\(\\omega_b=\\omega_a\\)",
      "\\(\\omega_b=(b/a)\\omega_a\\)",
      "\\(\\omega_b=(a/b)\\omega_a\\)",
      "\\(\\omega_b=0\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("cannas-lsg",24,["sy04.cannas.ch24"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "sy04.cannas.ch23.q01",
  "sy04.cannas.ch23.q02",
  "sy04.cannas.ch23.q03",
  "sy04.cannas.ch23.q04",
  "sy04.cannas.ch23.q05",
  "sy04.cannas.ch23.q06",
  "sy04.cannas.ch23.q07",
  "sy04.cannas.ch23.q08",
  "sy04.cannas.ch23.q09",
  "sy04.cannas.ch24.q01",
  "sy04.cannas.ch24.q02",
  "sy04.cannas.ch24.q03",
  "sy04.cannas.ch24.q04",
  "sy04.cannas.ch24.q05",
  "sy04.cannas.ch24.q06",
  "sy04.cannas.ch24.q07",
  "sy04.cannas.ch24.q08",
  "sy04.cannas.ch24.q09"
] });
