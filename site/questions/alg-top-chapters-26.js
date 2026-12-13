// Original bilingual chapter battles for may.
'use strict';
MA.challenge.registerTopic("at26.may.ch06",[
  {
    "id": "at26.may.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "포함 \\(\\{0\\}\\hookrightarrow[0,1]\\)의 호모토피 연장 성질(HEP)을 보이는 근거는?",
    "why": "끝점은 구간의 CW 부분복합체이다.",
    "choices": [
      "모든 연속 단사 사상은 HEP를 갖는다.",
      "CW 부분복합체의 포함은 cofibration이다.",
      "정의역이 콤팩트하면 충분하다.",
      "공역이 연결이면 충분하다."
    ],
    "answerIndex": 1
  },
  {
    "id": "at26.may.ch06.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(X=[0,1]\\), \\(A=\\{0,1\\}\\)이다. \\(f(x)=2x\\)와 경계 호모토피 \\(h(0,t)=3t, h(1,t)=2+5t\\)를 공간 변수에 대해 아핀인 실수값 호모토피로 연장한다. \\(H(1/2,1)\\)은? 답은 정수로 입력하라.",
    "why": "끝값 3과 7의 평균은 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "at26.may.ch06.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "상수 사상 \\(S^1\\to *\\)의 사상기둥(mapping cylinder)은 어느 공간과 위상동형인가?",
    "why": "원의 한쪽 끝을 점으로 축약한 원뿔은 닫힌 원판이다.",
    "choices": [
      "원",
      "구면",
      "닫힌 원판",
      "토러스"
    ],
    "answerIndex": 2
  },
  {
    "id": "at26.may.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "포함 \\((0,1]\\hookrightarrow[0,1]\\)은 HEP를 갖는다.",
    "why": "초기 사상을 0으로 두고 부분공간에서 h(x,t)=t/x로 두면 양의 시간에 0으로 연속 연장할 수 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "at26.may.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "CW 쌍 \\((X,A)\\)에서 \\(f:X\\to Y\\)의 제한이 \\(A\\)에서 상수 사상으로 호모토픽이다. 반드시 가능한 것은?",
    "why": "HEP로 제한의 호모토피를 연장하면 마지막 사상은 A에서 상수이므로 몫을 통해 인수분해된다.",
    "choices": [
      "\\(f\\)를 \\(X/A\\)를 통해 인수분해되는 사상으로 호모토피한다.",
      "\\(f\\) 자체가 반드시 몫을 통해 인수분해된다.",
      "X가 축약 가능하다.",
      "A가 X의 변형 수축이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "at26.may.ch06.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "포함 \\(S^1\\hookrightarrow D^2\\)에 대해 초기 사상 \\(D^2\\to S^1\\)을 상수로 둔다. 경계 호모토피의 마지막 사상이 항등사상이 되도록 지정할 수 없는 이유는?",
    "why": "상수 사상과 항등사상의 차수는 각각 0과 1이므로 경계 호모토피 자체가 존재하지 않는다. HEP의 실패가 아니다.",
    "choices": [
      "포함이 cofibration이 아니다.",
      "공역이 콤팩트하다.",
      "HEP는 실수값 사상에만 적용된다.",
      "경계에서 요구한 호모토피가 존재하지 않는다."
    ],
    "answerIndex": 3
  },
  {
    "id": "at26.may.ch06.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "완전 그래프 \\(K_5\\)에서 세 꼭짓점으로 이루어진 삼각형과 나머지 두 꼭짓점을 잇는 한 변을 합쳐 부분복합체 \\(A\\)를 만든다. \\(A\\) 전체를 한 점으로 축약할 때, 몫 사상 \\(q:K_5\\to K_5/A\\)가 유도하는 \\(q_*:H_1(K_5;\\mathbb Z)\\to H_1(K_5/A;\\mathbb Z)\\)의 여핵의 자유 계수는? 답은 정수로 입력하라.",
    "why": "부분복합체의 포함은 cofibration이므로 \\(H_1(K_5/A;\\mathbb Z)\\cong H_1(K_5,A;\\mathbb Z)\\)이다. 상대 호몰로지의 긴 완전열에서 여핵은 \\(H_0(A;\\mathbb Z)\\to H_0(K_5;\\mathbb Z)\\)의 핵과 동형이다. 이 사상은 두 성분의 계수를 합하므로 핵의 자유 계수는 \\(1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "at26.may.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A\\)가 \\(X\\)의 비어 있지 않은 CW 부분복합체이고 축약 가능하다. 몫 사상 \\(q:X\\to X/A\\)에 대한 올바른 결론은?",
    "why": "A의 수축을 X의 항등사상에서 시작하도록 연장한다. 마지막 사상은 몫을 통해 인수분해되어 역호모토피 동치를 준다. 연장 호모토피를 q와 합성하면 A에서 항상 몫의 기준점이므로 몫에서도 호모토피가 내려간다.",
    "choices": [
      "항상 위상동형이다.",
      "호모토피 동치이다.",
      "항상 덮개 사상이다.",
      "X가 반드시 축약 가능하다."
    ],
    "answerIndex": 1
  },
  {
    "id": "at26.may.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "차수 6인 사상 \\(f:S^1\\to S^1\\)의 사상기둥에서 정의역 쪽 원을 축약하여 공간 C를 만든다. \\(H_1(C;\\mathbb Z)\\)의 원소 개수는? 답은 정수로 입력하라.",
    "why": "정의역 쪽 포함은 cofibration이고 몫은 사상원뿔이다. 원에 차수 6으로 2-셀을 붙인 CW 모형의 경계는 6배 사상이므로 H1은 Z/6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("may",6,["at26.may.ch06"]);
MA.challenge.registerTopic("at26.may.ch07",[
  {
    "id": "at26.may.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "곱 사영 \\(p:B\\times F\\to B\\)에서 초기 올림이 \\(g(z)=(h(z,0),u(z))\\)이다. 항상 호모토피 \\(h\\)를 올리는 식은?",
    "why": "두 번째 좌표를 고정하면 초기 조건과 사영 조건을 모두 만족한다.",
    "choices": [
      "\\((h(z,0),u(z))\\)",
      "\\((h(z,1),u(z))\\)",
      "\\((h(z,t),u(z))\\)",
      "\\((h(z,t),t)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at26.may.ch07.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "덮개 사상 \\(p:\\mathbb R\\to S^1, p(s)=e^{2\\pi i s}\\)에서 경로 \\(\\gamma(t)=e^{2\\pi i(2t+3t^2)}\\)를 4에서 시작하여 올린다. 끝점은? 답은 정수로 입력하라.",
    "why": "유일한 올림은 4+2t+3t²이므로 끝점은 9이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "at26.may.ch07.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연속 사상 \\(f:X\\to Y\\)를 \\(X\\xrightarrow{j}E_f\\xrightarrow{p}Y\\)로 인수분해한다. 여기서 \\(E_f=\\{(x,\\gamma):\\gamma(0)=f(x)\\}\\)이고 \\(j\\)는 상수 경로를 붙이는 사상이다. 이 표준 인수분해에서 \\(p\\)의 식은?",
    "why": "표준 fibration은 끝점 평가이다. 상수 경로의 끝점은 \\(f(x)\\)이므로 \\(p\\circ j=f\\)이다. 시작점 평가는 일반적으로 fibration이 아니다. 예를 들어 \\(f:\\{*\\}\\to S^1\\)이면 시작점 평가는 상수여서 비상수 경로를 올리지 못한다.",
    "choices": [
      "\\((x,\\gamma)\\mapsto\\gamma(1)\\)",
      "\\((x,\\gamma)\\mapsto\\gamma(0)\\)",
      "\\((x,\\gamma)\\mapsto x\\)",
      "\\((x,\\gamma)\\mapsto \\gamma\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at26.may.ch07.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 전사 연속 사상은 경로 올리기 성질을 갖는다.",
    "why": "이산 위상을 준 실수에서 보통 위상의 실수로 가는 항등 함수는 연속 전사이지만 비상수 경로를 올릴 수 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "at26.may.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(p:\\mathbb R\\to[0,\\infty), p(x)=x^2\\)가 Hurewicz fibration이 아닌 이유는?",
    "why": "경로연결 밑공간 위 fibration의 섬유들은 호모토피 동치이다. 0의 섬유는 한 점, 1의 섬유는 두 점이다.",
    "choices": [
      "전사가 아니다.",
      "두 섬유의 경로성분 개수가 다르다.",
      "연속이 아니다.",
      "밑공간이 경로연결이 아니다."
    ],
    "answerIndex": 1
  },
  {
    "id": "at26.may.ch07.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(p:E\\to B\\)가 Hurewicz fibration이고 \\(B\\)가 비어 있지 않고 축약 가능하다. 임의의 \\(b\\in B\\)에 대해 반드시 성립하는 것은?",
    "why": "Hurewicz fibration의 당김은 밑공간의 호모토피 동치에 대해 전체 공간의 호모토피 동치를 준다. 점 b의 포함에 적용하면 결론을 얻는다.",
    "choices": [
      "p는 위상동형이다.",
      "E는 반드시 축약 가능하다.",
      "모든 섬유는 서로 위상동형이다.",
      "\\(p^{-1}(b)\\hookrightarrow E\\)는 호모토피 동치이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "at26.may.ch07.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f:S^1\\to S^1\\)가 차수 4인 표준 덮개이다. 경로공간 인수분해의 끝점 fibration에서 1 위의 섬유의 경로성분 개수는? 답은 정수로 입력하라.",
    "why": "호모토피 섬유의 \\((x,\\gamma)\\)에서 \\(x\\)부터 \\(\\gamma\\)를 올려 \\(\\widetilde\\gamma\\)를 얻는다. 시간 \\(s\\)에 쌍을 \\((\\widetilde\\gamma(s),t\\mapsto\\gamma(s+(1-s)t))\\)로 바꾸면 호모토피 섬유는 \\(1\\) 위의 상수 경로 쌍 네 개로 강하게 변형 수축한다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "at26.may.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연속 사상 \\(f:X\\to Y\\)의 경로공간 인수분해에서 \\(j:X\\to E_f\\)는 상수 경로를 붙이고 \\(p:E_f\\to Y\\)는 끝점을 평가한다. 경로공간에는 compact-open 위상을 사용한다. 모든 \\(f\\)에 대해 옳은 설명은?",
    "why": "\\((x,\\gamma)\\mapsto(x,t\\mapsto\\gamma((1-s)t))\\)는 상수 경로 부분공간으로의 강한 변형 수축을 준다. 그러나 \\(f:\\{*\\}\\to S^1\\)의 경우 끝점이 \\(f(*)\\)가 아닌 경로도 있으므로, 끝점을 고정한 채 모든 경로를 상수 경로 부분공간으로 보낼 수는 없다.",
    "choices": [
      "상수 경로 부분공간은 강한 변형 수축이지만, 그 수축을 항상 끝점 고정으로 택할 수 있는 것은 아니다.",
      "상수 경로 부분공간으로의 강한 변형 수축을 항상 끝점 고정으로 택할 수 있다.",
      "\\(j\\)는 일반적으로 호모토피 동치가 아니다.",
      "\\(p\\)의 모든 섬유에는 상수 경로가 있다."
    ],
    "answerIndex": 0
  },
  {
    "id": "at26.may.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(p:S^1\\to S^1, p(z)=z^6\\)을 \\(g:S^1\\to S^1, g(w)=w^4\\)를 따라 당긴 덮개 공간의 경로성분 개수는? 답은 정수로 입력하라.",
    "why": "당김 덮개의 한 바퀴 모노드로미는 6개 섬유점의 번호에 4를 더한다. 궤도 개수는 gcd(6,4)=2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("may",7,["at26.may.ch07"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at26.may.ch06.q01",
  "at26.may.ch06.q02",
  "at26.may.ch06.q03",
  "at26.may.ch06.q04",
  "at26.may.ch06.q05",
  "at26.may.ch06.q06",
  "at26.may.ch06.q07",
  "at26.may.ch06.q08",
  "at26.may.ch06.q09",
  "at26.may.ch07.q01",
  "at26.may.ch07.q02",
  "at26.may.ch07.q03",
  "at26.may.ch07.q04",
  "at26.may.ch07.q05",
  "at26.may.ch07.q06",
  "at26.may.ch07.q07",
  "at26.may.ch07.q08",
  "at26.may.ch07.q09"
] });
