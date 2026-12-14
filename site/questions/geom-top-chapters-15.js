// Original bilingual chapter battles for hempel-3m.
'use strict';
MA.challenge.registerTopic("gt15.hempel.ch01",[
  {
    "id": "gt15.hempel.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 연결 가향 3차원 다양체의 오일러 지표는?",
    "why": "푸앵카레 쌍대성으로 차원 0과 3, 1과 2의 베티 수가 각각 상쇄된다.",
    "choices": [
      "-1",
      "0",
      "1",
      "2"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt15.hempel.ch01.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S^2\\times S^1\\)에서 \\(S^2\\times\\{p\\}\\)를 따라 자른 다양체는?",
    "why": "원에서 한 점을 따라 자르면 닫힌 구간이 된다.",
    "choices": [
      "\\(D^3\\sqcup D^3\\)",
      "\\(S^1\\times D^2\\)",
      "\\(S^2\\times[0,1]\\)",
      "\\(S^3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt15.hempel.ch01.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "속 3인 핸들바디의 기본군은?",
    "why": "핸들바디는 원 세 개의 쐐기합으로 변형수축된다.",
    "choices": [
      "\\(F_3\\)",
      "\\(\\mathbb Z^3\\)",
      "\\(\\mathbb Z/3\\mathbb Z\\)",
      "\\(F_2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt15.hempel.ch01.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "경계 원이 세 개인 콤팩트 연결 곡면 \\(P\\)에 대해 \\(P\\times S^1\\)의 경계는 연결 성분이 몇 개인가? 답은 정수로 입력하라.",
    "why": "\\(S^1\\)에는 경계가 없으므로 \\(\\partial(P\\times S^1)=(\\partial P)\\times S^1\\)이다. 따라서 경계는 원환면 세 개의 서로소 합이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "gt15.hempel.ch01.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "고체 원환면 \\(S^1\\times D^2\\)의 경계 포함 사상은 기본군에서 단사이다.",
    "why": "\\(\\{p\\}\\times\\partial D^2\\)로 주어지는 자오선은 경계 원환면에서 자명하지 않지만, 고체 원환면 안에서는 \\(\\{p\\}\\times D^2\\)를 경계로 가지므로 자명하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt15.hempel.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 고체 토러스를 붙인다. 두 번째 자오선이 첫 번째 경계의 자오선 \\(m\\), 경도 \\(l\\)에 대해 \\(2m+5l\\)로 간다. 결과의 기본군은?",
    "why": "첫 고체 토러스에서 \\(m\\)은 자명하고 \\(l\\)이 생성원이다. 반 캄펜 정리로 \\(l^5=1\\)만 추가된다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Z/7\\mathbb Z\\)",
      "\\(\\mathbb Z/5\\mathbb Z\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt15.hempel.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 가향 3차원 다양체 \\(M\\)의 \\(H_1(M;\\mathbb Z)=\\mathbb Z^2\\oplus\\mathbb Z/7\\mathbb Z\\)이다. \\(H_2(M;\\mathbb Z)\\)는?",
    "why": "쌍대성으로 \\(H_2\\cong H^1\\)이고 보편계수정리에서 \\(H^1\\cong\\operatorname{Hom}(H_1,\\mathbb Z)\\)이다. 비틀림은 사라진다.",
    "choices": [
      "\\(\\mathbb Z^2\\oplus\\mathbb Z/7\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/7\\mathbb Z\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt15.hempel.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=(S^2\\times[-1,1])/{\\sim}\\)에서 \\((x,t)\\sim(-x,-t)\\)라 하자. 상대 호몰로지의 차원 차이 \\(\\dim_{\\mathbb F_2}H_2(M,\\partial M;\\mathbb F_2)-\\dim_{\\mathbb Q}H_2(M,\\partial M;\\mathbb Q)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "대합은 \\(S^2\\)와 구간의 방향을 각각 뒤집으므로 곱의 방향을 보존하며 자유롭게 작용한다. \\(t\\)를 \\(0\\)으로 수축하는 변형이 몫으로 내려가므로 \\(M\\)은 \\(\\mathbb{RP}^2\\)로 변형 수축한다. Poincaré–Lefschetz 쌍대성에 의해 문제의 두 차원은 각각 \\(\\mathbb F_2\\), \\(\\mathbb Q\\) 계수의 \\(H^1(\\mathbb{RP}^2)\\)의 차원과 같아서 차이는 \\(1-0=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "gt15.hempel.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S^2\\times S^1\\) 두 개와 렌즈 공간 \\(L(6,1)\\)의 연결합을 취한다. 그 기본군의 아벨화에서 \\(\\mathbb F_3\\)의 덧셈군으로 가는 군 준동형의 개수는? 답은 정수로 입력하라.",
    "why": "반 캄펜 정리와 아벨화로 \\(\\mathbb Z^2\\oplus\\mathbb Z/6\\mathbb Z\\)를 얻는다. 세 생성원의 상은 각각 독립적으로 3가지이다.",
    "written": {
      "type": "integer",
      "expected": "27"
    }
  }
]);
MA.challenge.assignTopics("hempel-3m",1,["gt15.hempel.ch01"]);
MA.challenge.registerTopic("gt15.hempel.ch08",[
  {
    "id": "gt15.hempel.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(F_2\\)의 지표 4인 부분군의 자유 계수는?",
    "why": "Nielsen–Schreier 공식은 \\(1+4(2-1)=5\\)이다.",
    "choices": [
      "3",
      "4",
      "5",
      "8"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt15.hempel.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S_4\\)가 \\(\\{1,2,3,4\\}\\)에 표준적으로 작용한다. 점 \\(1\\)을 고정하는 부분군과 집합 \\(\\{1,2\\}\\)를 보존하는 부분군의 교집합은 \\(S_4\\)에서 지표가 얼마인가?",
    "why": "두 조건을 만족하면 \\(1\\)뿐 아니라 \\(2\\)도 고정되며, \\(3,4\\)만 자유롭게 순열할 수 있다. 따라서 교집합은 위수 \\(2\\)이고 그 지표는 \\(24/2=12\\)이다.",
    "choices": [
      "12",
      "3",
      "6",
      "8"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt15.hempel.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=\\langle a,b\\mid a^2=b^3=1\\rangle\\)에서 \\(\\langle b\\rangle\\)의 위수는?",
    "why": "자유곱의 정규형 정리로 두 인자가 단사적으로 포함된다.",
    "choices": [
      "1",
      "3",
      "6",
      "2"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt15.hempel.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(p:S^1\\times S^2\\to S^1\\times S^2\\), \\(p(z,x)=(z^6,x)\\)라 하자. 첫 좌표로의 사영이 감김수 \\(4\\)인 매장 원 \\(\\gamma\\)의 전체 역상 \\(p^{-1}(\\gamma)\\)에는 연결 성분이 몇 개인가? 답은 정수로 입력하라.",
    "why": "\\(\\gamma\\)를 한 바퀴 돌면 덮개 층 번호가 \\(\\mathbb Z/6\\mathbb Z\\)에서 \\(4\\)만큼 증가한다. 이 순열의 궤도는 \\(\\{0,2,4\\}\\)와 \\(\\{1,3,5\\}\\)이므로 역상은 원 두 개로 이루어진다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "gt15.hempel.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한생성군의 모든 부분군은 유한생성이다.",
    "why": "\\(F(a,b)\\to\\mathbb Z\\)에서 \\(a\\mapsto1,b\\mapsto0\\)인 사상의 핵은 Schreier 방법으로 \\(a^nba^{-n}\\) (정수 \\(n\\))을 자유 기저로 가지므로 유한생성이 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt15.hempel.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=\\pi_1(\\Sigma_2\\times S^1)\\)에서 \\(\\Sigma_2\\)는 닫힌 가향 속 2 곡면이고 \\(H=\\pi_1(\\Sigma_2)\\times\\{0\\}\\)이다. 옳은 것은?",
    "why": "곡면군은 네 생성원을 가지며 직접곱의 인자라 정규이다. 몫은 \\(\\mathbb Z\\)이므로 무한 지표이다.",
    "choices": [
      "유한 지표이고 정규이다",
      "무한 지표이고 유한생성이 아니다",
      "무한 지표인 유한생성 정규부분군이다",
      "무한 지표이지만 정규가 아니다"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt15.hempel.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F_2\\)에서 비자명한 유한생성 정규부분군 \\(N\\)이 무한 지표라고 가정한다. 어떤 결론이 옳은가?",
    "why": "유한생성 부분군의 Schreier 덮개 그래프는 유한 핵심 그래프를 가진다. 정규성이 있으면 비자명한 순환 축의 덮개 변환 이동으로 모든 꼭짓점이 핵심에 속한다. 따라서 덮개가 유한이어야 하므로 모순이다.",
    "choices": [
      "항상 무한 순환군이다",
      "계수 2인 자유군이다",
      "몫군은 반드시 유한 순환군이다",
      "그러한 부분군은 존재하지 않는다"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt15.hempel.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자유군 \\(G=F(a,b)\\)가 네 점에 \\(a=(1234)\\), \\(b=(13)\\)으로 작용한다. 점 \\(1\\)의 안정자를 \\(H\\)라 할 때, 정규핵 \\(\\bigcap_{g\\in G}gHg^{-1}\\)의 \\(G\\)에서의 지표를 구하라. 답은 정수로 입력하라.",
    "why": "작용이 추이적이므로 안정자의 켤레들의 교집합은 작용의 핵이다. 영상에서 \\(a\\)는 위수 \\(4\\), \\(b\\)는 위수 \\(2\\)이고 \\(bab=a^{-1}\\)이다. 따라서 영상은 \\(\\langle a\\rangle\\)과 \\(\\langle a\\rangle b\\)의 합집합이고, \\(b\\notin\\langle a\\rangle\\)이므로 위수는 \\(8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "gt15.hempel.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=F(a,b)\\times\\mathbb Z\\)에서 \\(H\\)는 \\(a\\mapsto1,b\\mapsto0\\)으로 정의한 \\(F(a,b)\\to\\mathbb Z/5\\mathbb Z\\)의 핵과 \\(2\\mathbb Z\\)의 직접곱이다. \\(H\\)의 최소 생성원 수는? 답은 정수로 입력하라.",
    "why": "첫 인자의 지표는 5이므로 자유 계수는 6이다. 따라서 7개로 생성되며 아벨화가 \\(\\mathbb Z^7\\)이므로 7개 미만으로는 불가능하다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  }
]);
MA.challenge.assignTopics("hempel-3m",8,["gt15.hempel.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt15.hempel.ch01.q01",
  "gt15.hempel.ch01.q02",
  "gt15.hempel.ch01.q03",
  "gt15.hempel.ch01.q04",
  "gt15.hempel.ch01.q05",
  "gt15.hempel.ch01.q06",
  "gt15.hempel.ch01.q07",
  "gt15.hempel.ch01.q08",
  "gt15.hempel.ch01.q09",
  "gt15.hempel.ch08.q01",
  "gt15.hempel.ch08.q02",
  "gt15.hempel.ch08.q03",
  "gt15.hempel.ch08.q04",
  "gt15.hempel.ch08.q05",
  "gt15.hempel.ch08.q06",
  "gt15.hempel.ch08.q07",
  "gt15.hempel.ch08.q08",
  "gt15.hempel.ch08.q09"
] });
