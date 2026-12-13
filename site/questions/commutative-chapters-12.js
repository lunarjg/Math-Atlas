// Original bilingual chapter battles for bosch.
'use strict';
MA.challenge.registerTopic("ca12.bosch.ch08",[
  {
    "id": "ca12.bosch.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(k\\)가 표수 3인 체일 때 \\(\\operatorname{Spec} k[x]/(x^3-1)\\to\\operatorname{Spec} k\\)의 성질은?",
    "why": "\\(x^3-1=(x-1)^3\\)이므로 유한 자유이지만 비축약 섬유를 가지며 매끄럽지 않다.",
    "choices": [
      "에탈",
      "매끄럽지만 에탈 아님",
      "유한 평탄이지만 매끄럽지 않음",
      "평탄하지 않음"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca12.bosch.ch08.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(k\\)가 체일 때 사영 \\(\\mathbb A_k^4\\to\\mathbb A_k^1\\), \\((a,b,c,d)\\mapsto a\\)의 성질은?",
    "why": "상대 아핀 3차원 공간이므로 매끄럽고 상대 차원은 3이다.",
    "choices": [
      "에탈",
      "상대 차원 3인 매끄러운 사상",
      "유한 사상",
      "닫힌 몰입"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca12.bosch.ch08.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb C\\) 위 초곡면 \\(x_1x_2+x_3x_4+x_5=0\\)의 원점에서 접공간 차원은? 답은 정수로 입력하라.",
    "why": "선형화는 \\(dx_5=0\\) 하나이므로 차원은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ca12.bosch.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\mathbb Q[t]\\), \\(B=A[x]/(x^2-t)\\)이다. 밑공간의 어느 열린집합 위에서 제한 사상이 에탈인가? 가장 큰 것을 고르시오.",
    "why": "판별식은 \\(4t\\)이다. \\(t\\ne0\\)에서는 도함수가 가역이고 원점 섬유는 비축약이다.",
    "choices": [
      "\\(\\operatorname{Spec} A\\)",
      "\\(D(t-1)\\)",
      "공집합",
      "\\(D(t)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca12.bosch.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "열린 몰입 \\(D(x)\\hookrightarrow\\mathbb A^1_{\\mathbb Q}\\)은 에탈이지만 유한하지 않다.",
    "why": "열린 몰입은 에탈이다. 유한 사상의 상은 닫혀야 하지만 이 상은 닫혀 있지 않다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca12.bosch.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\operatorname{Spec}\\mathbb Q[t,x,y]/(xy-t^2+2)\\)를 \\(t\\)축 위의 스킴으로 본다. \\(X\\) 안에서 매끄럽지 않은 점들의 집합에 관한 설명으로 옳은 것은?",
    "why": "상대 야코비안 \\((y,x)\\)가 소멸하는 곳은 \\(x=y=0\\)이고, 그곳의 좌표환은 \\(\\mathbb Q[t]/(t^2-2)\\)이다. 따라서 유리수체 위 닫힌 점 하나에 해당하고, 대수적 폐포로 바꾸면 두 점이다.",
    "choices": [
      "잔여체가 \\(\\mathbb Q(\\sqrt{2})\\)인 닫힌 점 하나",
      "유리 닫힌 점 두 개",
      "\\(t=0\\)인 섬유 전체",
      "공집합"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca12.bosch.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C[t,x]/(x^4-4x-t)\\)가 정의하는 유한 사상이 에탈이 아닌 복소수 밑점은 몇 개인가? 답은 정수로 입력하라.",
    "why": "중근 조건은 \\(x^3=1\\)이고 대응하는 값은 \\(t=-3x\\)이다. 서로 다른 세 값이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ca12.bosch.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k=\\mathbb F_2(s)\\), \\(L=k[u]/(u^2-s)\\)이다. \\(\\dim_L\\Omega_{L/k}\\)와 \\([L:k]\\)의 곱은 얼마인가? 답은 정수로 입력하라.",
    "why": "\\(s\\)는 제곱이 아니므로 차수는 2이다. 관계식의 미분은 0이므로 미분 가군은 차원 1이다. 곱은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca12.bosch.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Q[[t]]\\) 위 \\(X=\\operatorname{Spec}R[x]/(tx)\\)에 대해 옳은 것은?",
    "why": "일반 섬유는 점이고 특수 섬유는 아핀 직선이다. 둘 다 매끄럽지만 \\(x\\)는 영이 아닌 \\(t\\)-torsion이므로 평탄하지 않다.",
    "choices": [
      "모든 섬유가 매끄럽지 않다",
      "사상은 에탈이다",
      "모든 섬유가 매끄럽지만 사상은 매끄럽지 않다",
      "사상은 평탄하다"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("bosch",8,["ca12.bosch.ch08"]);
MA.challenge.registerTopic("ca12.bosch.ch09",[
  {
    "id": "ca12.bosch.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb A^1_k\\)를 표준 열린집합으로 포함하는 사영 완비화는?",
    "why": "사영 직선의 한 표준 아핀 차트가 아핀 직선이다.",
    "choices": [
      "\\(\\mathbb G_{m,k}\\)",
      "\\(\\mathbb P^1_k\\)",
      "\\(\\operatorname{Spec}k\\)",
      "\\(\\mathbb A^2_k\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca12.bosch.ch09.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb P^2_{\\mathbb F_2}\\)의 유리점 수는? 답은 정수로 입력하라.",
    "why": "영이 아닌 벡터는 \\(2^3-1=7\\)개이고 가역 스칼라는 1뿐이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "ca12.bosch.ch09.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위 닫힌 부분스킴 \\(Z\\subset\\mathbb P^3_k\\)의 구조 사상에 대해 반드시 옳은 것은?",
    "why": "닫힌 몰입과 사영 공간의 구조 사상의 합성은 사영이며 따라서 고유하다.",
    "choices": [
      "고유하다",
      "유한하다",
      "에탈이다",
      "매끄럽다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca12.bosch.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[[t]]\\)의 분수체 위 점 \\([t^5:t^2:t^4]\\in\\mathbb P^2\\)를 \\(R\\) 위로 연장한다. 특수점에서 0인 동차좌표는 몇 개인가? 답은 정수로 입력하라.",
    "why": "\\(t^2\\)로 나누면 \\([t^3:1:t^2]\\)이고 특수점은 \\([0:1:0]\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca12.bosch.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "분리된 유한형 사상 \\(\\mathbb A^1_k\\to\\operatorname{Spec}k\\)은 고유하다.",
    "why": "\\(k((t))\\) 위 점 \\(x=t^{-1}\\)은 \\(k[[t]]\\) 위로 연장되지 않으므로 고유성의 값매김 판정법에 위배된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca12.bosch.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb A^1_k\\) 두 복사본을 원점 밖에서 항등사상으로 붙인 스킴의 구조 사상은?",
    "why": "\\(R=k[[t]]\\)의 분수체에서 \\(x=t\\)로 주어지는 점은 두 아핀 차트 각각에서 \\(R\\)-점으로 연장되고, 닫힌 점의 상은 서로 다른 두 원점이다. 이는 분리성의 값매김 판정법에서 유일성을 위반한다.",
    "choices": [
      "고유함",
      "유한함",
      "분리되지만 고유하지 않음",
      "분리되지 않음"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca12.bosch.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[[t]]\\) 위 \\(\\mathbb P^2_R\\)에서 분수체 위 곡선 \\(tX^3+Y^3=0\\)의 스킴론적 폐포를 취한다. 특수 섬유의 직선 \\(Y=0\\)의 중복도는? 답은 정수로 입력하라.",
    "why": "정의 다항식은 \\(t\\)로 나누어지지 않아 주 아이디얼은 \\(t\\)-포화이다. 따라서 폐포의 특수 섬유는 \\(Y^3=0\\)이고 일반점에서 길이는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ca12.bosch.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "고유 사상 \\(f:X\\to Y\\)가 열린 몰입이기도 하다. 반드시 옳은 것은?",
    "why": "고유 사상은 닫힌 상을 가지므로 열린 몰입의 상은 열린 동시에 닫힌 부분집합이다. 따라서 닫힌 몰입이기도 하다.",
    "choices": [
      "항상 전사",
      "항상 동형",
      "닫힌 몰입이기도 함",
      "항상 상이 연결됨"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca12.bosch.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[[t]]\\) 위 \\(X=\\mathbb P^1_R\\setminus\\{[1:0]\\text{인 특수 섬유의 점}\\}\\)이다. 어느 설명이 옳은가?",
    "why": "열린 부분스킴이므로 분리되고 유한형이다. 일반 섬유는 사영 직선이지만 특수 섬유는 아핀 직선이므로 고유성의 기저변환 안정성에 의해 고유하지 않다.",
    "choices": [
      "고유하다",
      "분리되지만 고유하지 않다",
      "분리되지 않는다",
      "일반 섬유가 아핀 직선이다"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("bosch",9,["ca12.bosch.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca12.bosch.ch08.q01",
  "ca12.bosch.ch08.q02",
  "ca12.bosch.ch08.q03",
  "ca12.bosch.ch08.q04",
  "ca12.bosch.ch08.q05",
  "ca12.bosch.ch08.q06",
  "ca12.bosch.ch08.q07",
  "ca12.bosch.ch08.q08",
  "ca12.bosch.ch08.q09",
  "ca12.bosch.ch09.q01",
  "ca12.bosch.ch09.q02",
  "ca12.bosch.ch09.q03",
  "ca12.bosch.ch09.q04",
  "ca12.bosch.ch09.q05",
  "ca12.bosch.ch09.q06",
  "ca12.bosch.ch09.q07",
  "ca12.bosch.ch09.q08",
  "ca12.bosch.ch09.q09"
] });
