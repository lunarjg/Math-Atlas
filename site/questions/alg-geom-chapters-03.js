// Original bilingual chapter battles for harris-ag.
'use strict';
MA.challenge.registerTopic("ag03.harris.ch09",[
  {
    "id": "ag03.harris.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "대수적으로 닫힌 체 \\(k\\) 위에서 \\(3\\times4\\) 행렬의 랭크가 1 이하인 조건을 정의하는 소행렬식의 크기는?",
    "why": "랭크가 1 이하일 필요충분조건은 모든 2차 소행렬식의 소멸이다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag03.harris.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "대수적으로 닫힌 체 위의 affine \\(5\\times3\\) 행렬 공간에서 랭크 2 이하인 다양체의 차원을 구하라. 답은 정수로 입력하라.",
    "why": "차원 공식 \\(r(m+n-r)\\)에 대입하면 \\(2(5+3-2)=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "ag03.harris.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "대수적으로 닫힌 체 위에서 랭크가 1 이하인 \\(2\\times5\\) 행렬의 원뿔을 사영화한 다양체는?",
    "why": "외적 표현은 Segre 매장 \\(\\mathbb P^1\\times\\mathbb P^4\\)을 준다.",
    "choices": [
      "\\(\\mathbb P^5\\)",
      "\\(\\mathbb P^2\\times\\mathbb P^3\\)",
      "\\(\\mathbb P^1\\times\\mathbb P^4\\)",
      "\\(\\mathbb P^9\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag03.harris.ch09.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "대수적으로 닫힌 체 위의 일반 \\(4\\times6\\) 행렬에서 서로 다른 행·열 인덱스 집합으로 정해지는 3차 소행렬식은 몇 개인가? 답은 정수로 입력하라.",
    "why": "행과 열을 독립적으로 선택하므로 \\(\\binom43\\binom63=80\\)이다.",
    "written": {
      "type": "integer",
      "expected": "80"
    }
  },
  {
    "id": "ag03.harris.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "대수적으로 닫힌 체 위에서 랭크 1 이하인 affine \\(3\\times3\\) 행렬의 집합은 선형 부분공간이다.",
    "why": "\\(E_{11}\\)과 \\(E_{22}\\)는 속하지만 그 합의 랭크는 2이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag03.harris.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 체 위에서 \\(X\\subset\\mathbb P^{19}\\)를 \\(4\\times5\\) 행렬의 랭크 3 이하인 사영 다양체라 하자. 특이좌의 차원은?",
    "why": "특이좌는 랭크 2 이하이고 사영 차원은 \\(2(4+5-2)-1=13\\)이다.",
    "choices": [
      "11",
      "12",
      "13",
      "14"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag03.harris.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 체 위에서 affine \\(4\\times4\\) 행렬의 랭크 2 이하인 다양체를 3차 소행렬식으로 정의한다. 랭크 1인 점에서 Zariski 접공간의 차원은?",
    "why": "3차 소행렬식의 모든 편미분은 부호를 제외하면 2차 소행렬식이거나 0이다. 모두 소멸하므로 접공간은 전체 16차원 공간이다.",
    "choices": [
      "9",
      "12",
      "15",
      "16"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag03.harris.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 체 \\(k\\) 위에서 랭크가 3인 \\(6\\times7\\) 행렬 \\(A:k^7\\to k^6\\)를 고정하자. \\(\\operatorname{im}A\\)를 포함하는 \\(k^6\\)의 4차원 부분공간들의 매개공간 차원을 구하라. 답은 정수로 입력하라.",
    "why": "고정된 상으로 몫을 취하면 3차원 공간의 직선을 선택하는 문제이므로 \\(\\operatorname{Gr}(1,3)\\)의 차원 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ag03.harris.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 체 위의 affine \\(3\\times3\\) 행렬 공간에서 랭크 2 이하인 다양체를 대각행렬 부분공간과 교차시킨다. 축소된 교차의 기약성분은?",
    "why": "대각좌표에서 조건은 \\(xyz=0\\)이므로 세 좌표평면이 기약성분이다.",
    "choices": [
      "한 평면",
      "세 좌표평면",
      "세 좌표직선",
      "한 기약 곡면"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("harris-ag",9,["ag03.harris.ch09"]);
MA.challenge.registerTopic("ag03.harris.ch13",[
  {
    "id": "ag03.harris.ch13.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "대수적으로 닫힌 체 \\(k\\) 위의 표준 등급환 \\(k[x,y,z]\\)의 Hilbert 다항식은?",
    "why": "차수 \\(t\\)인 단항식의 수는 \\(\\binom{t+2}{2}\\)이다.",
    "choices": [
      "\\(\\binom{t+2}{2}\\)",
      "\\(t+2\\)",
      "\\(\\binom{t+3}{3}\\)",
      "\\(3t\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag03.harris.ch13.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "대수적으로 닫힌 체 위의 사영 곡선의 표준 등급 좌표환의 Hilbert 다항식이 \\(7t-4\\)이다. 곡선의 차수는? 답은 정수로 입력하라.",
    "why": "곡선의 차수는 Hilbert 다항식의 일차항 계수인 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "ag03.harris.ch13.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "대수적으로 닫힌 체 위의 표준 등급환 \\(S=k[x_0,x_1,x_2,x_3]\\)에서 0이 아닌 4차 동차식 \\(f\\)에 대한 \\(S/(f)\\)의 Hilbert 다항식은?",
    "why": "곱셈 사상에 의한 완전열에서 \\(P(t)=\\binom{t+3}{3}-\\binom{t-1}{3}\\)이다.",
    "choices": [
      "\\(4t\\)",
      "\\(\\binom{t+3}{3}-\\binom{t-1}{3}\\)",
      "\\(\\binom{t+2}{2}\\)",
      "\\(\\binom{t+3}{3}-\\binom{t}{3}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag03.harris.ch13.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "대수적으로 닫힌 체 위의 \\(\\mathbb P^3\\)에 있는 서로 다른 9개 축소점의 표준 등급 좌표환의 Hilbert 다항식의 상수값은? 답은 정수로 입력하라.",
    "why": "0차원 축소 스킴의 Hilbert 다항식은 점의 개수이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "ag03.harris.ch13.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "대수적으로 닫힌 체 위에서 같은 Hilbert 다항식을 가진 두 사영 스킴은 반드시 동형이다. 표준 등급 좌표환을 사용한다.",
    "why": "평면의 매끄러운 이차곡선과 서로 다른 두 직선의 합집합은 모두 \\(2t+1\\)을 갖지만 하나는 기약이고 다른 하나는 가약이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag03.harris.ch13.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 체 \\(k\\) 위에서 \\(S=k[x_0,\\ldots,x_4]\\)의 차수 2와 3인 동차식이 정칙열을 이룬다. 이들이 \\(\\mathbb P^4_k\\)에서 정의하는 완전교차의 표준 등급 좌표환의 Hilbert 다항식의 최고차항은?",
    "why": "사영 차원은 2이고 차수는 \\(2\\cdot3=6\\)이므로 최고차항은 \\(6t^2/2!=3t^2\\)이다.",
    "choices": [
      "\\(6t^2\\)",
      "\\(t^3\\)",
      "\\(3t^2\\)",
      "\\(6t\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag03.harris.ch13.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 체 위의 \\(\\mathbb P^3\\)에서 서로 다른 두 평면의 축소 합집합의 표준 등급 좌표환의 Hilbert 다항식은?",
    "why": "교차는 직선이므로 합집합 완전열에서 \\(2\\binom{t+2}{2}-(t+1)=(t+1)^2\\)이다.",
    "choices": [
      "\\(t^2+t+1\\)",
      "\\(2t+2\\)",
      "\\((t+1)(t+2)\\)",
      "\\((t+1)^2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag03.harris.ch13.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 체 위의 \\(\\mathbb P^2\\)에서 0이 아닌 5차 동차식으로 정의된 곡선의 표준 등급 좌표환을 사용한다. 이 곡선의 산술종수를 구하라. 답은 정수로 입력하라.",
    "why": "Hilbert 다항식은 \\(\\binom{t+2}{2}-\\binom{t-3}{2}=5t-5\\)이다. \\(P(t)=5t+1-p_a\\)에서 \\(p_a=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ag03.harris.ch13.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 체 \\(k\\) 위에서 표준 등급환 \\(R=k[x,y,z]/(x^2,xy,xz)\\)를 생각하자. Hilbert 다항식은?",
    "why": "차수 2 이상에서는 \\(x\\)를 포함하는 모든 단항식이 소멸한다. 따라서 큰 \\(t\\)에서 \\(H_R(t)=t+1\\)이다.",
    "choices": [
      "\\(t+1\\)",
      "\\(t+2\\)",
      "\\(2t+1\\)",
      "\\(1\\)"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("harris-ag",13,["ag03.harris.ch13"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ag03.harris.ch09.q01",
  "ag03.harris.ch09.q02",
  "ag03.harris.ch09.q03",
  "ag03.harris.ch09.q04",
  "ag03.harris.ch09.q05",
  "ag03.harris.ch09.q06",
  "ag03.harris.ch09.q07",
  "ag03.harris.ch09.q08",
  "ag03.harris.ch09.q09",
  "ag03.harris.ch13.q01",
  "ag03.harris.ch13.q02",
  "ag03.harris.ch13.q03",
  "ag03.harris.ch13.q04",
  "ag03.harris.ch13.q05",
  "ag03.harris.ch13.q06",
  "ag03.harris.ch13.q07",
  "ag03.harris.ch13.q08",
  "ag03.harris.ch13.q09"
] });
