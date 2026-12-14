// Original bilingual chapter battles for audin-damian.
'use strict';
MA.challenge.registerTopic("sy03.audin.ch03",[
  {
    "id": "sy03.audin.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 다양체의 Morse–Smale 음의 기울기 흐름에서 지표 4인 임계점의 Morse 미분은 어느 지표의 임계점으로 구성되는가?",
    "why": "미분은 지표를 1 낮춘다.",
    "choices": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy03.audin.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 다양체의 Morse–Smale 흐름에서 지표 5에서 지표 2로 가는 비상수 궤도의 시간 이동 몫 공간이 비어 있지 않다고 하자. 그 차원은?",
    "why": "횡단 교차의 차원은 3이고 시간 이동으로 1을 뺀다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 2
  },
  {
    "id": "sy03.audin.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "계수체 \\(\\mathbb F_2\\)에서 두 임계점 사이의 고립된 비매개화 궤도가 정확히 6개이다. 지표 차가 1이고 Morse–Smale 조건이 성립할 때 미분 계수는?",
    "why": "6을 2로 나눈 나머지는 0이다.",
    "choices": [
      "0",
      "1",
      "6",
      "-6"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy03.audin.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유리수 계수 Morse 복합체에서 불안정 다양체의 방향을 고정했다. 지표 차 1인 두 임계점 사이의 궤도 부호가 양 7개, 음 3개이면 미분 계수는? 답은 정수로 입력하라.",
    "why": "부호 있는 합은 7-3=4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "sy03.audin.ch03.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 다양체에서 Morse 함수라는 조건만으로 임의의 리만 계량에 대한 안정·불안정 다양체의 횡단성이 보장된다.",
    "why": "Morse 조건은 Hessian의 비퇴화 조건이며 횡단성은 별도의 Morse–Smale 조건이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy03.audin.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리수 계수 Morse 복합체에서 \\(\\partial p=2a-b\\), \\(\\partial a=3z\\)이다. \\(p,a,b,z\\)의 지표가 각각 3,2,2,1이고 \\(\\partial b=cz\\)이면 가능한 \\(c\\)는?",
    "why": "\\(\\partial^2p=(6-c)z=0\\)이다.",
    "choices": [
      "-6",
      "0",
      "3",
      "6"
    ],
    "answerIndex": 3
  },
  {
    "id": "sy03.audin.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 다양체의 Morse–Smale 흐름에서 지표 차 2인 임계점 사이의 1차원 비매개화 궤도 공간을 깨진 궤도로 콤팩트화한다. 방향을 일관되게 정했을 때 경계에 관한 올바른 설명은?",
    "why": "경계는 두 단계 깨진 궤도이며 방향 있는 경계의 총 계수는 0이다.",
    "choices": [
      "모든 경계점의 부호가 양이다.",
      "깨진 궤도의 부호 있는 총합은 0이다.",
      "경계는 지표 차 2인 고립 비상수 궤도이다.",
      "경계점은 항상 정확히 두 개이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "sy03.audin.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리수 계수 Morse 복합체에서 \\(\\dim C_2=5\\), \\(\\operatorname{rank}\\partial_2=2\\), \\(\\operatorname{rank}\\partial_3=1\\)이다. 2차 호몰로지의 차원은? 답은 정수로 입력하라.",
    "why": "핵의 차원은 3이고 상의 차원 1을 빼면 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "sy03.audin.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 부호를 사용한 Morse 미분 \\(\\partial_2:C_2\\to C_1\\)의 행렬은 \\(\\begin{pmatrix}2&4&6\\\\1&3&5\\\\0&2&4\\end{pmatrix}\\)이다. 유리수 계수를 \\(\\mathbb F_2\\) 계수로 바꾸면 핵의 차원은 얼마나 증가하는가?",
    "why": "유리수 위에서는 첫째 행과 셋째 행의 합이 둘째 행의 두 배이며 두 행은 독립이므로 랭크는 \\(2\\)이다. \\(\\mathbb F_2\\)에서는 둘째 행만 비영이므로 랭크는 \\(1\\)이다. 정의역 차원이 같으므로 핵 차원은 \\(1\\) 증가한다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("audin-damian",3,["sy03.audin.ch03"]);
MA.challenge.registerTopic("sy03.audin.ch04",[
  {
    "id": "sy03.audin.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 연결 다양체의 유리수 계수 Morse 호몰로지에서 0차 Betti 수는?",
    "why": "연결 성분이 하나이다.",
    "choices": [
      "1",
      "0",
      "2",
      "-1"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy03.audin.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 가향 종수 3 곡면에서 완전 Morse 함수의 지표 1 임계점 수는? 계수체는 유리수이다.",
    "why": "완전성으로 임계점 수는 첫 Betti 수 6과 같다.",
    "choices": [
      "2",
      "3",
      "6",
      "8"
    ],
    "answerIndex": 2
  },
  {
    "id": "sy03.audin.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 다양체의 Morse 함수에서 지표별 임계점 수가 \\((3,5,4,2)\\)이고 다른 지표의 임계점은 없다. Euler 특성은?",
    "why": "교대합은 3-5+4-2=0이다.",
    "choices": [
      "-2",
      "0",
      "2",
      "14"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy03.audin.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 가향 연결 4차원 다양체의 유리수 Betti 수가 \\(b_1=2,b_2=9\\)이다. Euler 특성은? 답은 정수로 입력하라.",
    "why": "Poincaré 쌍대성으로 \\(b_3=2,b_4=b_0=1\\)이므로 교대합은 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "sy03.audin.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 닫힌 연결 다양체의 Euler 특성이 같으면 유리수 계수 호몰로지도 차수별로 동형이다.",
    "why": "원과 2차원 토러스는 모두 Euler 특성이 0이지만 첫 Betti 수는 다르다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy03.audin.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 가향 3차원 다양체의 유리수 계수 Morse 복합체에서 임계점 수가 \\((1,5,5,1)\\)이고 \\(b_1=2\\)이다. 어느 미분의 랭크가 3인가?",
    "why": "연결성으로 \\(\\partial_1=0\\)이고 따라서 \\(b_1=5-\\operatorname{rank}\\partial_2\\)이다.",
    "choices": [
      "\\(\\partial_1\\)",
      "\\(\\partial_2\\)",
      "\\(\\partial_3\\)",
      "없음"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy03.audin.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실사영평면 \\(\\mathbb{RP}^2\\)의 Morse–Smale 쌍에서 각 지표 \\(0,1,2\\)의 임계점이 정확히 하나이다. \\(\\partial_2\\)의 랭크를 (유리수 계수, \\(\\mathbb F_2\\) 계수)의 순서로 적으면?",
    "why": "유리수에서는 비가향성이 최고차 호몰로지를 없애므로 \\(\\partial_2\\)가 랭크 \\(1\\)이다. \\(\\mathbb F_2\\)에서는 최고차 기본류가 있으므로 \\(\\partial_2\\)의 랭크는 \\(0\\)이다.",
    "choices": [
      "\\((0,0)\\)",
      "\\((0,1)\\)",
      "\\((1,0)\\)",
      "\\((1,1)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sy03.audin.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 가향 2차원 다양체에서 Morse 함수의 임계점 수가 \\((4,12,2)\\)이다. 곡면의 종수는? 답은 정수로 입력하라.",
    "why": "Euler 특성은 -6이고 \\(2-2g=-6\\)이므로 종수는 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "sy03.audin.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 가향 \\(4\\)차원 다양체의 유리수 계수 Morse 복합체에서 지표 \\(0,1,2,3,4\\)의 임계점 수는 \\((2,6,c_2,7,3)\\)이다. \\(b_1=1\\)이고 \\(b_2=5\\)일 때 \\(c_2\\)를 구하라. 답은 정수로 입력하라.",
    "why": "Poincaré 쌍대성으로 \\(b_4=b_3=1\\)이고 연결성으로 \\(b_0=1\\)이므로 \\(\\chi=5\\)이다. Morse 사슬군의 교대합은 \\(2-6+c_2-7+3=c_2-8\\)이므로 \\(c_2=13\\)이다.",
    "written": {
      "type": "integer",
      "expected": "13"
    }
  }
]);
MA.challenge.assignTopics("audin-damian",4,["sy03.audin.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "sy03.audin.ch03.q01",
  "sy03.audin.ch03.q02",
  "sy03.audin.ch03.q03",
  "sy03.audin.ch03.q04",
  "sy03.audin.ch03.q05",
  "sy03.audin.ch03.q06",
  "sy03.audin.ch03.q07",
  "sy03.audin.ch03.q08",
  "sy03.audin.ch03.q09",
  "sy03.audin.ch04.q01",
  "sy03.audin.ch04.q02",
  "sy03.audin.ch04.q03",
  "sy03.audin.ch04.q04",
  "sy03.audin.ch04.q05",
  "sy03.audin.ch04.q06",
  "sy03.audin.ch04.q07",
  "sy03.audin.ch04.q08",
  "sy03.audin.ch04.q09"
] });
