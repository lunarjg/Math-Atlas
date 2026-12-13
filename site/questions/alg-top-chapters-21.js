// Original bilingual chapter battles for switzer.
'use strict';
MA.challenge.registerTopic("at21.switzer.ch09",[
  {
    "id": "at21.switzer.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "기점 연결 CW 복합체 \\(X=S^2\\vee S^3\\)에서 \\([X,K(\\mathbb Z,2)]_*\\)는 어느 군과 자연스럽게 동형인가?",
    "why": "표현 정리에 의해 축소 2차 정수 코호몰로지이며 2차 구면만 기여한다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at21.switzer.ch09.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "기점 CW 복합체에서 \\(\\widetilde H^1(-;\\mathbb Z)\\)를 표현하는 공간은?",
    "why": "\\(S^1\\)은 \\(K(\\mathbb Z,1)\\)이다.",
    "choices": [
      "\\(S^2\\)",
      "\\(\\mathbb RP^\\infty\\)",
      "\\(S^1\\)",
      "\\(K(\\mathbb Z,3)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at21.switzer.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "축소 복소 K 이론의 군 \\(\\widetilde K^0(S^4)\\)와 축소 정수 코호몰로지의 군 \\(\\widetilde H^0(S^4;\\mathbb Z)\\)를 순서대로 고르면?",
    "why": "Bott 주기성으로 첫 군은 정수군이고 연결성으로 둘째 군은 영이다.",
    "choices": [
      "\\((\\mathbb Z,0)\\)",
      "\\((0,\\mathbb Z)\\)",
      "\\((0,0)\\)",
      "\\((\\mathbb Z,\\mathbb Z)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at21.switzer.ch09.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기점 연결 CW 복합체에서 반변 함자 \\(F(X)=\\bigoplus_{n\\ge1}\\widetilde H^n(X;\\mathbb F_2)\\)를 생각하자. Brown 표현가능성의 장애를 직접 보여 주는 것은?",
    "why": "각 구면에서 해당 차수의 비영인 코호몰로지류를 택하면 \\(\\prod_{n\\ge1}F(S^n)\\)의 원소가 되지만, 유한 개 차수에만 지지되는 \\(F(\\bigvee_{n\\ge1}S^n)\\)의 원소에서는 올 수 없다. 표현가능한 반변 함자는 쐐기를 곱으로 보낸다.",
    "choices": [
      "유한 쐐기 \\(S^2\\vee S^2\\)",
      "한 점",
      "항등 사상",
      "\\(\\bigvee_{n\\ge1}S^n\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at21.switzer.ch09.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 기점 CW 복합체에서 자연변환 \\(\\widetilde H^2(-;\\mathbb Z)\\to\\widetilde H^2(-;\\mathbb Z)\\)가 주어지고, \\(S^2\\)의 생성원을 3배로 보낸다. 가능한 변환은?",
    "why": "Yoneda에 의해 보편류의 상으로 결정된다. \\(H^2(K(\\mathbb Z,2);\\mathbb Z)=\\mathbb Z\\)이고 구면 생성원으로의 제한은 동형이므로 모든 공간에서 3배이다.",
    "choices": [
      "공간마다 임의로 다르다",
      "항상 3배",
      "항상 영",
      "항상 항등"
    ],
    "answerIndex": 1
  },
  {
    "id": "at21.switzer.ch09.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기점 Moore 공간 \\(X=S^2\\cup_4 e^3\\)에서 \\([X,K(\\mathbb Z,3)]_*\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "셀 코체인 미분은 4배이므로 3차 코호몰로지는 \\(\\mathbb Z/4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "at21.switzer.ch09.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기점 토러스 \\(T^3\\)에서 \\([T^3,K(\\mathbb F_2,2)]_*\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "Künneth 공식으로 2차 코호몰로지의 차원은 3이므로 원소 수는 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "at21.switzer.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기점 공간 \\(X=\\mathbb CP^2\\times S^2\\)와, 자연 연산 \\(Sq^2\\)를 표현하는 기점 사상 \\(f:K(\\mathbb F_2,2)\\to K(\\mathbb F_2,4)\\)를 생각하자. 합성 \\(f\\circ g\\)가 기점 영호모토픽이 아닌 기점 호모토피류 \\([g]\\in[X,K(\\mathbb F_2,2)]_*\\)의 수는? 답은 정수로 입력하라.",
    "why": "Künneth 공식에 의해 \\(H^2(X;\\mathbb F_2)\\)의 기저는 두 인자의 생성원에서 오는 \\(a,b\\)이며 \\(a^2\\ne0\\), \\(b^2=0\\)이다. 표현 정리와 불안정성 공식에 의해 합성은 \\((\\alpha a+\\beta b)^2=\\alpha a^2\\)에 대응하므로 \\(\\alpha=1\\)일 때의 두 류만 조건을 만족한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at21.switzer.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기점 CW 복합체에서 표현 공간 Y가 \\(\\widetilde E^0\\)를 표현한다면, 모든 양의 n에 대해 \\(\\widetilde E^{-n}(X)\\)는 \\([X,\\Omega^nY]_*\\)로 표현된다. 여기서 E는 현수 동형을 갖는 축소 일반화 코호몰로지 이론이다.",
    "why": "현수 동형으로 \\(\\widetilde E^{-n}(X)\\cong\\widetilde E^0(\\Sigma^nX)\\)이고 현수-루프 수반을 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("switzer",9,["at21.switzer.ch09"]);
MA.challenge.registerTopic("at21.switzer.ch20",[
  {
    "id": "at21.switzer.ch20.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 가향 구조를 준 \\(S^2\\)의 가향 매끄러운 코보디즘류는?",
    "why": "표준 방향의 3차원 공의 경계이므로 영이다.",
    "choices": [
      "영",
      "위수 2",
      "위수 3",
      "무한 위수"
    ],
    "answerIndex": 0
  },
  {
    "id": "at21.switzer.ch20.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "비가향 매끄러운 코보디즘에서 \\(\\mathbb RP^2\\)가 경계가 아님을 검출하는 Stiefel–Whitney 수는?",
    "why": "\\(w_1=a\\)이고 \\(a^2\\)의 기본류 평가는 1이다. Stiefel–Whitney 수는 경계에서 영이다.",
    "choices": [
      "Euler 특성의 2배",
      "차원",
      "\\(\\langle w_1^2,[\\mathbb RP^2]_2\\rangle\\)",
      "0"
    ],
    "answerIndex": 2
  },
  {
    "id": "at21.switzer.ch20.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 방향을 준 \\(\\mathbb CP^2\\)와 그 반대 방향의 분리합집합은 가향 코보디즘에서 어떤 류인가?",
    "why": "곱 \\(\\mathbb CP^2\\times[0,1]\\)의 방향 있는 경계이므로 영이다.",
    "choices": [
      "생성원의 2배",
      "영",
      "위수 2인 비영류",
      "무한 위수"
    ],
    "answerIndex": 1
  },
  {
    "id": "at21.switzer.ch20.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단일연결 닫힌 가향 매끄러운 4차원 다양체 \\(M\\)의 Euler 특성이 8이고, 실수 교차형식의 양의 고유값 개수가 4이다. \\(\\mathbb CP^2\\)에는 복소 방향을 줄 때, 가향 코보디즘류 \\([M]\\)은?",
    "why": "단일연결성과 Poincaré 쌍대성으로 \\(b_1=b_3=0\\)이므로 \\(b_2=8-2=6\\)이다. 따라서 \\(b_2^-=6-4=2\\)이고 서명은 \\(4-2=2\\)이다. 서명은 \\(\\Omega_4^{SO}\\cong\\mathbb Z\\)를 주며 복소 방향의 \\(\\mathbb CP^2\\)의 서명은 1이다.",
    "choices": [
      "\\(0\\)",
      "\\([\\mathbb CP^2]\\)",
      "\\(-2[\\mathbb CP^2]\\)",
      "\\(2[\\mathbb CP^2]\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at21.switzer.ch20.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매끄러운 비가향 코보디즘에서 \\([\\mathbb RP^2\\times\\mathbb RP^2]\\)와 \\([\\mathbb RP^4]\\)를 구별하는 Stiefel–Whitney 수는?",
    "why": "곱에서 \\(w_1=a+b\\)이므로 4제곱은 0이다. 사영 4공간에서는 \\(w_1=c\\)이고 \\(c^4\\)의 평가는 1이다. Whitney 곱 공식과 \\(w(T\\mathbb RP^n)=(1+a)^{n+1}\\)로 나머지 세 수는 양쪽에서 각각 0, 1, 0이다.",
    "choices": [
      "\\(w_1^4\\)",
      "\\(w_1w_3\\)",
      "\\(w_4\\)",
      "\\(w_1^2w_2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at21.switzer.ch20.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "비가향 코보디즘군 \\(\\Omega_2^O\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "Thom의 다항식 환 계산에서 차수 2 생성원 하나만 기여하므로 2개이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at21.switzer.ch20.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 방향의 \\(\\mathbb CP^4\\)의 Pontryagin 수 \\(\\langle p_1^2,[\\mathbb CP^4]\\rangle\\)는? 답은 정수로 입력하라.",
    "why": "안정 접다발 공식으로 \\(p_1=5h^2\\)이며 \\(\\langle h^4,[\\mathbb CP^4]\\rangle=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "25"
    }
  },
  {
    "id": "at21.switzer.ch20.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Thom의 정리 \\(\\Omega_*^O=\\mathbb F_2[x_i:i>0,\\ i\\ne 2^k-1]\\)에서 \\(|x_i|=i\\)이다. 10차 코보디즘군의 원소 수는? 답은 정수로 입력하라.",
    "why": "허용 분할은 10, 8+2, 6+4, 6+2+2, 5+5, 4+4+2, 4+2+2+2, 2+2+2+2+2이다. 따라서 차원 8, 원소 수 256이다.",
    "written": {
      "type": "integer",
      "expected": "256"
    }
  },
  {
    "id": "at21.switzer.ch20.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결된 닫힌 가향 매끄러운 4차원 다양체의 모든 Stiefel–Whitney 수가 영이면 반드시 가향 경계이다.",
    "why": "같은 복소 방향의 연결합 \\(\\mathbb CP^2\\mathbin{\\#}\\mathbb CP^2\\)는 두 인자의 분리합집합과 가향 코보디즘이다. 따라서 모든 mod 2 특성수가 상쇄되지만 서명은 2이므로 가향 경계가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("switzer",20,["at21.switzer.ch20"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at21.switzer.ch09.q01",
  "at21.switzer.ch09.q02",
  "at21.switzer.ch09.q03",
  "at21.switzer.ch09.q04",
  "at21.switzer.ch09.q05",
  "at21.switzer.ch09.q06",
  "at21.switzer.ch09.q07",
  "at21.switzer.ch09.q08",
  "at21.switzer.ch09.q09",
  "at21.switzer.ch20.q01",
  "at21.switzer.ch20.q02",
  "at21.switzer.ch20.q03",
  "at21.switzer.ch20.q04",
  "at21.switzer.ch20.q05",
  "at21.switzer.ch20.q06",
  "at21.switzer.ch20.q07",
  "at21.switzer.ch20.q08",
  "at21.switzer.ch20.q09"
] });
