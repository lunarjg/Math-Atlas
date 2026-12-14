// Original bilingual chapter battles for dixon-mortimer.
'use strict';
MA.challenge.registerTopic("fg11.dixon.ch06",[
  {
    "id": "fg11.dixon.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Steiner 계 \\(S(3,4,10)\\)의 정의에서 각 3점 부분집합을 포함하는 블록 수는?",
    "why": "정의에 의해 정확히 하나이다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg11.dixon.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Witt 계 \\(S(5,8,24)\\)에서 고정된 4점을 포함하는 블록 수는?",
    "why": "남은 20점을 각 블록이 4개씩 분할하므로 5이다.",
    "choices": [
      "4",
      "6",
      "5",
      "8"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg11.dixon.ch06.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 12점 작용에서 \\(M_{12}\\)의 추이성은?",
    "why": "이 작용은 예리한 5중 추이 작용이다.",
    "choices": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answerIndex": 3
  },
  {
    "id": "fg11.dixon.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Steiner 계 \\(S(2,3,15)\\)의 블록 수를 구하라. 답은 정수로 입력하라.",
    "why": "점 쌍 105개를 블록당 3개씩 세면 35이다.",
    "written": {
      "type": "integer",
      "expected": "35"
    }
  },
  {
    "id": "fg11.dixon.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Steiner 계 \\(S(4,7,23)\\)에서 서로 다른 두 블록이 4점을 공유할 수 있다.",
    "why": "공유한 4점은 유일한 블록에 속해야 하므로 불가능하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg11.dixon.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "가상의 Steiner 계 \\(S(3,5,17)\\)에 대한 정수 조건 검토로 옳은 것은?",
    "why": "고정된 한 점을 포함하는 블록 수는 \\(\\binom{16}{2}/\\binom{4}{2}=20\\)이지만 전체 블록 수는 \\(680/10=68\\)이다. 고정된 두 점을 포함하는 블록 수는 15/3=5이다. 따라서 이 수들은 모순을 주지 않는다.",
    "choices": [
      "점당 블록 수가 정수가 아니다.",
      "쌍당 블록 수가 정수가 아니다.",
      "전체 블록 수가 정수가 아니다.",
      "제시된 세 정수 조건으로는 비존재를 결론낼 수 없다."
    ],
    "answerIndex": 3
  },
  {
    "id": "fg11.dixon.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Witt 설계 \\(S(5,8,24)\\)에서 두 점을 고정한다. 두 점을 모두 포함하는 블록에서 두 점을 삭제하여 남은 22점 위에 얻는 설계는?",
    "why": "남은 임의의 세 점을 고정한 두 점과 합치면 다섯 점이 된다. 그 다섯 점을 포함하는 원래 블록은 유일하므로 삭제한 뒤 각 세 점은 유일한 크기 6의 블록에 속한다.",
    "choices": [
      "\\(S(2,6,22)\\)",
      "\\(S(3,6,22)\\)",
      "\\(S(3,7,22)\\)",
      "\\(S(4,6,22)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg11.dixon.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Witt 계 \\(S(5,6,12)\\)에서 고정된 블록과 정확히 4점을 공유하는 다른 블록 수는? 답은 정수로 입력하라.",
    "why": "각 4점 집합은 8/2=4개 블록에 속한다. 고정 블록을 빼면 3개이고 다른 블록은 5점을 공유할 수 없으므로 \\(15\\cdot3=45\\)이다.",
    "written": {
      "type": "integer",
      "expected": "45"
    }
  },
  {
    "id": "fg11.dixon.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 24점 작용의 \\(M_{24}\\)에서 순서 있는 5점 튜플의 안정자 차수에서 순서 있는 4점 튜플의 안정자 차수를 빼라. 군의 차수는 244823040이다. 답은 정수로 입력하라.",
    "why": "5중 추이성에 의해 안정자 차수는 각각 48과 960이므로 차이는 -912이다.",
    "written": {
      "type": "integer",
      "expected": "-912"
    }
  }
]);
MA.challenge.assignTopics("dixon-mortimer",6,["fg11.dixon.ch06"]);
MA.challenge.registerTopic("fg11.dixon.ch07",[
  {
    "id": "fg11.dixon.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "3중 추이 군에서 한 점의 안정자는 나머지 점들 위에서 어떤 작용을 하는가?",
    "why": "첫 점을 고정한 순서 있는 3점 튜플에 추이성을 적용하면 2중 추이성이 나온다.",
    "choices": [
      "정칙 작용",
      "2중 추이 작용",
      "자명한 작용",
      "반드시 예리한 2중 추이 작용"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg11.dixon.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "차수 9의 예리한 2중 추이 순열군의 군 차수는?",
    "why": "서로 다른 순서 있는 점 쌍마다 군 원소가 하나씩 대응하므로 72이다.",
    "choices": [
      "36",
      "81",
      "72",
      "90"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg11.dixon.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한체 \\(\\mathbb F_7\\) 위의 아핀 군 \\(x\\mapsto ax+b\\), \\(a\\ne0\\)에서 서로 다른 두 점을 모두 고정하는 원소는?",
    "why": "두 고정점 방정식을 빼면 a=1이고 이어 b=0이다.",
    "choices": [
      "항등원",
      "모든 비항등 평행이동",
      "모든 확대",
      "항등원이 아닌 대합"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg11.dixon.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S_8\\)에서 서로 다른 다섯 점을 각각 고정하는 홀순열은 몇 개인가? 답은 정수로 입력하라.",
    "why": "남은 세 점을 순열화하는 군은 \\(S_3\\)이다. 그 가운데 홀순열은 세 전치뿐이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "fg11.dixon.ch07.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 2중 추이 순열군은 원시적이다.",
    "why": "한 점을 포함하는 블록이 다른 점도 포함하면 점 안정자의 추이성에 의해 모든 점을 포함한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg11.dixon.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\operatorname{AGL}(1,11)\\)의 3점 집합 \\(\\{0,1,3\\}\\)을 집합으로 보존하는 원소 수는?",
    "why": "0과 1의 상을 순서대로 정하면 6개 후보가 생긴다. 3의 상은 \\(3v-2u\\)이다. 후보 (0,1),(0,3),(1,0),(1,3),(3,0),(3,1)에서 각각 3,9,9,7,5,8이므로 항등원만 가능하다.",
    "choices": [
      "1",
      "2",
      "3",
      "6"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg11.dixon.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자연스러운 6점 작용의 \\(A_6\\)에서 순서 있는 4점 튜플의 안정자와 순서 있는 5점 튜플의 궤도 수의 쌍은? (안정자 차수, 궤도 수)",
    "why": "4점을 고정하면 남은 두 점의 교환은 홀순열이므로 안정자는 자명하다. 5점 튜플은 720개이고 안정자는 자명하므로 궤도는 720/360=2개이다.",
    "choices": [
      "(2,1)",
      "(1,1)",
      "(1,2)",
      "(2,2)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg11.dixon.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\operatorname{PGL}(2,7)\\)의 사영직선 작용에서 순서 있는 서로 다른 4점 튜플의 궤도 수를 구하라. 답은 정수로 입력하라.",
    "why": "예리한 3중 추이성으로 처음 세 점을 무한대, 0, 1로 유일하게 보낼 수 있다. 네 번째 점은 남은 5점 중 하나이므로 궤도는 5개이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "fg11.dixon.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\operatorname{AGL}(2,3)\\)의 9점 작용에서 순서 있는 비공선 3점 튜플의 궤도 크기에서 순서 있는 공선 3점 튜플의 궤도 크기를 빼라. 모든 튜플의 점은 서로 다르다. 답은 정수로 입력하라.",
    "why": "첫 두 점은 9·8가지이다. 세 번째 점은 비공선이면 6가지, 공선이면 1가지이다. 아핀 기저의 이동과 직선 위 세 점의 유일한 관계에 의해 각각 한 궤도이다. 차이는 432-72=360이다.",
    "written": {
      "type": "integer",
      "expected": "360"
    }
  }
]);
MA.challenge.assignTopics("dixon-mortimer",7,["fg11.dixon.ch07"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fg11.dixon.ch06.q01",
  "fg11.dixon.ch06.q02",
  "fg11.dixon.ch06.q03",
  "fg11.dixon.ch06.q04",
  "fg11.dixon.ch06.q05",
  "fg11.dixon.ch06.q06",
  "fg11.dixon.ch06.q07",
  "fg11.dixon.ch06.q08",
  "fg11.dixon.ch06.q09",
  "fg11.dixon.ch07.q01",
  "fg11.dixon.ch07.q02",
  "fg11.dixon.ch07.q03",
  "fg11.dixon.ch07.q04",
  "fg11.dixon.ch07.q05",
  "fg11.dixon.ch07.q06",
  "fg11.dixon.ch07.q07",
  "fg11.dixon.ch07.q08",
  "fg11.dixon.ch07.q09"
] });
