// Original bilingual chapter battles for walters-ergodic.
'use strict';
MA.challenge.registerTopic("dy02.walters.ch07",[
  {
    "id": "dy02.walters.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 기호 양방향 완전 시프트의 위상 엔트로피는? 로그 밑은 2이다.",
    "why": "길이 \\(n\\)인 단어가 \\(2^n\\)개이다.",
    "choices": [
      "0",
      "1",
      "2",
      "4"
    ],
    "answerIndex": 1
  },
  {
    "id": "dy02.walters.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 거리공간의 등거리 자기 사상의 위상 엔트로피는?",
    "why": "Bowen 거리가 원래 거리와 같아 분리집합 크기가 시간에 따라 증가하지 않는다.",
    "choices": [
      "0",
      "항상 양수",
      "항상 무한대",
      "공간의 지름"
    ],
    "answerIndex": 0
  },
  {
    "id": "dy02.walters.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "위상 엔트로피가 자연로그 기준 \\(\\log 5\\)인 연속 사상의 세 번째 반복의 엔트로피는?",
    "why": "반복 공식에 따라 세 배이다.",
    "choices": [
      "\\(\\log 15\\)",
      "\\(\\log 8\\)",
      "\\(\\log 125\\)",
      "\\(\\log 5\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dy02.walters.ch07.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "기호를 크기 2와 8인 두 집합으로 나누고, 서로 다른 집합 사이의 전이만 허용하는 양방향 기호계가 있다. 밑이 2인 위상 엔트로피를 정수로 구하라.",
    "why": "연속한 두 칸마다 \\(2\\cdot8=16\\)가지 선택이 가능하며 시작 집합의 선택은 지수 성장률을 바꾸지 않는다. 따라서 \\((\\log_2 16)/2=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dy02.walters.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 거리공간의 모든 자기 사상은 위상 엔트로피가 0이다.",
    "why": "분리집합 크기는 공간의 원소 수로 제한된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dy02.walters.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "인접행렬 \\(A=\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}\\)인 양방향 시프트의 위상 엔트로피는? 자연로그를 사용한다.",
    "why": "특성다항식은 \\(x^2-x-1\\)이고 엔트로피는 스펙트럼 반지름의 로그이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\log 2\\)",
      "\\(\\log 3\\)",
      "\\(\\log((1+\\sqrt5)/2)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "dy02.walters.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 공간의 연속 전사 동역학계 사이의 인자 사상이 엔트로피를 엄격히 감소시키는 예는?",
    "why": "두 기호 완전 시프트는 양의 엔트로피를 가지지만 한 점 계는 0이다.",
    "choices": [
      "위상 켤레",
      "두 기호 완전 시프트에서 한 점 계로의 상수 사상",
      "항등 인자 사상",
      "두 기호 완전 시프트의 시프트 사상 자체"
    ],
    "answerIndex": 1
  },
  {
    "id": "dy02.walters.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 기호 완전 시프트의 네 번째 반복과 네 기호 완전 시프트의 곱 계의 밑 2 위상 엔트로피는? 답은 정수로 입력하라.",
    "why": "반복 및 곱 공식으로 \\(4\\cdot1+2=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dy02.walters.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "서로소 합으로 이루어진 두 불변 콤팩트 성분에서 각각 16개와 32개 기호 완전 시프트가 작용한다. 전체 사상의 제곱의 밑 2 위상 엔트로피는? 답은 정수로 입력하라.",
    "why": "유한 불변 합의 엔트로피는 최댓값이므로 \\(2\\max(4,5)=10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  }
]);
MA.challenge.assignTopics("walters-ergodic",7,["dy02.walters.ch07"]);
MA.challenge.registerTopic("dy02.walters.ch08",[
  {
    "id": "dy02.walters.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "콤팩트 거리공간의 연속 자기 사상에 대한 변분원리에서 위상 엔트로피는 무엇과 같은가?",
    "why": "모든 불변 보렐 확률측도의 측도 엔트로피의 상한이다.",
    "choices": [
      "모든 점의 주기 평균",
      "불변 측도 엔트로피의 하한",
      "불변 보렐 확률측도 엔트로피의 상한",
      "모든 불변 측도의 개수"
    ],
    "answerIndex": 2
  },
  {
    "id": "dy02.walters.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "주기 궤도 위의 균등 확률측도의 측도 엔트로피는?",
    "why": "유한 궤도에서는 이름의 개수가 유계이다.",
    "choices": [
      "0",
      "주기",
      "주기의 로그",
      "무한대"
    ],
    "answerIndex": 0
  },
  {
    "id": "dy02.walters.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "세 기호 완전 시프트에서 어떤 Bernoulli 확률벡터가 최대 엔트로피를 주는가?",
    "why": "Shannon 엔트로피는 균등분포에서 최대이다.",
    "choices": [
      "\\((1,0,0)\\)",
      "\\((1/3,1/3,1/3)\\)",
      "\\((1/2,1/2,0)\\)",
      "\\((1/2,1/4,1/4)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dy02.walters.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기호 집합 \\(\\mathbb Z/8\\)에서, 현재 기호 \\(i\\)가 주어졌을 때 다음 기호는 \\(i,i+1,i+3,i+5\\) 중 균등하게 고르는 정상 Markov 측도를 생각하자. 밑이 2인 이동의 측도 엔트로피는? 답은 정수로 입력하라.",
    "why": "생성분할의 Markov 엔트로피율은 한 단계 조건부 Shannon 엔트로피이다. 모든 행에 확률 1/4이 네 개이므로 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dy02.walters.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양의 위상 엔트로피를 가진 모든 콤팩트 거리 동역학계에서 모든 불변 확률측도의 엔트로피가 양수이다.",
    "why": "완전 시프트의 상수 수열에 집중된 Dirac 측도는 엔트로피가 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "dy02.walters.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 기호 완전 시프트에서 균등 Bernoulli 측도와 고정점 Dirac 측도를 각각 절반씩 혼합한다. 밑 2 측도 엔트로피는?",
    "why": "불변 측도에서 엔트로피의 아핀성으로 \\(1/2\\)이다.",
    "choices": [
      "0",
      "1",
      "\\(1/2\\)",
      "\\(3/2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dy02.walters.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 거리공간의 연속 사상에서 유한 위상 엔트로피를 가정한다. 최대 엔트로피 측도의 존재를 보장하는 추가 조건은?",
    "why": "불변 확률측도 공간은 약별 위상에서 비어 있지 않은 콤팩트 공간이고 상반연속 함수는 최댓값을 갖는다.",
    "choices": [
      "고정점 존재",
      "위상 엔트로피가 양수",
      "공간이 무한집합",
      "불변 측도 공간에서 엔트로피 함수가 상반연속"
    ],
    "answerIndex": 3
  },
  {
    "id": "dy02.walters.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "네 기호 완전 시프트에서 확률벡터 \\((1/2,1/4,1/8,1/8)\\)인 Bernoulli 측도를 사용한다. 시프트의 여덟 번째 반복의 밑 2 측도 엔트로피는? 답은 정수로 입력하라.",
    "why": "Shannon 엔트로피는 \\(1/2+1/2+3/8+3/8=7/4\\)이고 반복 공식으로 14이다.",
    "written": {
      "type": "integer",
      "expected": "14"
    }
  },
  {
    "id": "dy02.walters.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "서로소인 4개 기호와 64개 기호 완전 시프트의 합에서 각 성분의 균등 Bernoulli 측도를 각각 \\(1/4,3/4\\)의 가중치로 혼합한다. 밑 2 위상 엔트로피와 혼합 측도의 엔트로피의 차는? 답은 정수로 입력하라.",
    "why": "위상 엔트로피는 6이고 아핀성에 의해 혼합 측도 엔트로피는 \\(2/4+18/4=5\\)이다. 차는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("walters-ergodic",8,["dy02.walters.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "dy02.walters.ch07.q01",
  "dy02.walters.ch07.q02",
  "dy02.walters.ch07.q03",
  "dy02.walters.ch07.q04",
  "dy02.walters.ch07.q05",
  "dy02.walters.ch07.q06",
  "dy02.walters.ch07.q07",
  "dy02.walters.ch07.q08",
  "dy02.walters.ch07.q09",
  "dy02.walters.ch08.q01",
  "dy02.walters.ch08.q02",
  "dy02.walters.ch08.q03",
  "dy02.walters.ch08.q04",
  "dy02.walters.ch08.q05",
  "dy02.walters.ch08.q06",
  "dy02.walters.ch08.q07",
  "dy02.walters.ch08.q08",
  "dy02.walters.ch08.q09"
] });
