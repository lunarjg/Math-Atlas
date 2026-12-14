// Original bilingual chapter battles for donaldson.
'use strict';
MA.challenge.registerTopic("rs10.donaldson.ch02",[
  {
    "id": "rs10.donaldson.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 연결 가향 곡면 중 오일러 표수가 0인 것은?",
    "why": "종수 \\(g\\)에 대해 \\(\\chi=2-2g\\)이므로 \\(g=1\\)이다.",
    "choices": [
      "구면",
      "원환면",
      "종수 2 곡면",
      "종수 3 곡면"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs10.donaldson.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원환면에서 열린 원판 하나를 제거한 곡면의 기본군은?",
    "why": "이 곡면은 두 원의 쐐기합으로 변형 수축된다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(F_2\\)",
      "자명군"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs10.donaldson.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 연결 가향 곡면에서 비분리 단순 닫힌 곡선을 따라 자르면 무엇이 생기는가?",
    "why": "연결성은 유지되고 경계 두 개가 생긴다. 오일러 표수는 보존되므로 종수는 1 감소한다.",
    "choices": [
      "종수가 1 감소한 연결 곡면, 경계 2개",
      "종수가 같은 연결 곡면, 경계 1개",
      "두 연결 성분",
      "종수가 1 증가한 닫힌 곡면"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs10.donaldson.ch02.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 4인 닫힌 연결 가향 곡면을 분리 단순 닫힌 곡선 하나를 따라 잘랐다. 한 성분의 오일러 표수가 \\(-3\\)이면 다른 성분의 종수는?",
    "why": "각 성분의 경계는 하나이다. 첫 성분은 \\(1-2g=-3\\)에서 종수 2이고 두 종수의 합은 4이다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs10.donaldson.ch02.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 가향 곡면 S가 종수 2 곡면의 연결된 비분기 3겹 피복이다. S의 기본군의 아벨화는?",
    "why": "피복에서 \\(\\chi(S)=3(-2)=-6\\)이므로 종수 4이고 아벨화의 랭크는 8이다.",
    "choices": [
      "\\(\\mathbb Z^3\\)",
      "\\(\\mathbb Z^4\\)",
      "\\(\\mathbb Z^6\\)",
      "\\(\\mathbb Z^8\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs10.donaldson.ch02.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "종수 3인 콤팩트 연결 가향 곡면의 경계 성분이 4개이다. 오일러 표수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(\\chi=2-6-4=-8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-8"
    }
  },
  {
    "id": "rs10.donaldson.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 2인 닫힌 연결 가향 곡면에서 폐포가 서로소인 열린 원판 3개를 제거한다. 결과의 연결된 비분기 4겹 피복에서 각 경계 원의 역상이 하나의 원일 수 있는가? 가능하면 피복의 종수, 불가능하면 \\(-1\\)을 입력하라. 답은 정수로 입력하라.",
    "why": "기저의 \\(\\chi\\)는 \\(-5\\)이고 피복의 \\(\\chi\\)는 \\(-20\\)이다. 경계 3개이므로 \\(2-2g-3=-20\\)이라는 식은 정수 해가 없다. 따라서 이런 피복은 존재하지 않는다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "rs10.donaldson.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 \\(4\\)인 닫힌 연결 가향 곡면에서 두 개의 가향 단순 닫힌 곡선의 유리 호몰로지류 \\(a,b\\)가 대수적 교차수 \\(a\\cdot b=1\\)을 갖는다. \\(a,b\\)와 각각 교차수가 \\(0\\)인 유리 호몰로지류들이 이루는 부분공간의 차원은? 답은 정수로 입력하라.",
    "why": "\\(\\operatorname{span}_{\\mathbb Q}\\{a,b\\}\\)에서 교차 형식의 행렬은 \\(\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}\\)이므로 두 교차 조건은 독립이다. 전체 제1 호몰로지 차원이 \\(8\\)이므로 공통 영공간의 차원은 \\(6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "rs10.donaldson.ch02.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 연결 가향 곡면의 정수 계수 제1 호몰로지군에는 비틀림이 없다.",
    "why": "종수 \\(g\\)인 곡면의 제1 호몰로지는 자유 아벨군 \\(\\mathbb Z^{2g}\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("donaldson",2,["rs10.donaldson.ch02"]);
MA.challenge.registerTopic("rs10.donaldson.ch09",[
  {
    "id": "rs10.donaldson.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "균일화 정리에 따르면 종수 2인 콤팩트 연결 리만 곡면의 보편 피복은 어느 리만 곡면과 쌍정칙인가?",
    "why": "종수 2 이상인 콤팩트 리만 곡면은 쌍곡형이다.",
    "choices": [
      "리만 구면",
      "복소평면",
      "단위원판",
      "뚫린 복소평면"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs10.donaldson.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 연결 리만 곡면에서 곡률이 항상 \\(-1\\)인 등각 계량이 존재할 때 종수에 대한 조건은?",
    "why": "Gauss–Bonnet에 의해 \\(-\\operatorname{Area}=2\\pi\\chi<0\\)이므로 종수는 2 이상이다.",
    "choices": [
      "\\(g=0\\)",
      "\\(g\\ge2\\)",
      "\\(g=1\\)",
      "모든 종수"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs10.donaldson.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 리만 곡면의 보편 피복이 \\(\\mathbb C\\)와 쌍정칙이다. 이 좌표에서 항등이 아닌 갑판변환은 반드시 어떤 꼴인가?",
    "why": "\\(\\mathbb C\\)의 쌍정칙 자기동형은 \\(z\\mapsto az+b\\) 꼴이다. \\(a\\ne1\\)이면 고정점이 생기지만, 항등이 아닌 갑판변환은 고정점이 없으므로 \\(a=1\\), \\(b\\ne0\\)이다.",
    "choices": [
      "\\(z\\mapsto z+b\\), \\(b\\ne0\\)",
      "\\(z\\mapsto az\\), \\(a\\ne1\\)",
      "\\(z\\mapsto \\bar z+b\\)",
      "\\(z\\mapsto z^2+b\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs10.donaldson.ch09.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 종수 2 리만 곡면 X에서 리만 곡면인 원환면 T로 가는 차수 2의 정칙 분기 피복이 있다. X와 T의 균일화 유형 및 총 분기 차수의 올바른 조합은?",
    "why": "X는 원판형, T는 평면형이다. Riemann–Hurwitz에서 \\(-2=2\\cdot0-R\\)이므로 \\(R=2\\)이다.",
    "choices": [
      "둘 다 원판형, 0",
      "둘 다 평면형, 2",
      "X 원판형, T 평면형, 2",
      "X 원판형, T 평면형, 4"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs10.donaldson.ch09.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 연결 리만 곡면 X의 종수가 2 이상이다. 비상수 정칙 자기 사상에 대해 반드시 성립하는 것은?",
    "why": "Riemann–Hurwitz에서 \\(2g-2=d(2g-2)+R\\)이고 \\(R\\ge0\\)이므로 \\(d=1\\), \\(R=0\\)이다. 따라서 쌍정칙이다.",
    "choices": [
      "차수는 반드시 2 이상이다",
      "분기점이 반드시 존재한다",
      "상수 사상과 호모토픽이다",
      "쌍정칙이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs10.donaldson.ch09.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 연결 리만 곡면의 곡률 \\(-1\\)인 계량의 넓이가 \\(20\\pi\\)이다. 종수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(20\\pi=4\\pi(g-1)\\)이므로 \\(g=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "rs10.donaldson.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 연결 리만 곡면 X에서 종수 2인 콤팩트 연결 리만 곡면 Y로 가는 차수 3의 정칙 사상이 있다. 정확히 두 분기점(정의역에서 센다)이 있고 각각 국소 차수가 2이다. X의 곡률 \\(-1\\) 계량의 넓이를 \\(\\pi\\)로 나눈 정수를 구하라.",
    "why": "Riemann–Hurwitz에서 \\(\\chi(X)=3(-2)-2=-8\\)이다. 종수 5이므로 균일화에 의해 쌍곡 계량이 존재하며 넓이는 \\(16\\pi\\)이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "rs10.donaldson.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 곡면의 매끄러운 계량 \\(g\\)의 가우스 곡률이 항상 \\(-9\\)이고, \\(e^{2u}g\\)의 가우스 곡률은 항상 \\(-1\\)이라고 하자. 매끄러운 함수 \\(u\\)에 대해 곡률 변환식 \\(\\Delta_g u=e^{2u}-9\\)를 사용할 수 있다. 여기서 \\(\\Delta_g=\\operatorname{div}_g\\nabla_g\\)이다. \\(e^u\\)의 최댓값을 구하라. 답은 정수로 입력하라.",
    "why": "최댓점에서 \\(\\Delta_g u\\le0\\)이므로 \\(e^{2u_{\\max}}\\le9\\)이다. 최솟점에서는 \\(\\Delta_g u\\ge0\\)이므로 \\(e^{2u_{\\min}}\\ge9\\)이다. 따라서 \\(e^u\\)는 상수 \\(3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "rs10.donaldson.ch09.q09",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단순 연결 리만 곡면은 모두 리만 구면과 쌍정칙이다.",
    "why": "복소평면과 단위원판도 단순 연결이며 비콤팩트이므로 반례이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("donaldson",9,["rs10.donaldson.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rs10.donaldson.ch02.q01",
  "rs10.donaldson.ch02.q02",
  "rs10.donaldson.ch02.q03",
  "rs10.donaldson.ch02.q04",
  "rs10.donaldson.ch02.q05",
  "rs10.donaldson.ch02.q06",
  "rs10.donaldson.ch02.q07",
  "rs10.donaldson.ch02.q08",
  "rs10.donaldson.ch02.q09",
  "rs10.donaldson.ch09.q01",
  "rs10.donaldson.ch09.q02",
  "rs10.donaldson.ch09.q03",
  "rs10.donaldson.ch09.q04",
  "rs10.donaldson.ch09.q05",
  "rs10.donaldson.ch09.q06",
  "rs10.donaldson.ch09.q07",
  "rs10.donaldson.ch09.q08",
  "rs10.donaldson.ch09.q09"
] });
