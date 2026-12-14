// Original bilingual chapter battles for bartle.
'use strict';
MA.challenge.registerTopic("mt34.bartle.ch01",[
  {
    "id": "mt34.bartle.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수의 계수측도에서 \\(\\{2,4,8\\}\\)의 측도는?",
    "why": "서로 다른 원소가 세 개이다.",
    "choices": [
      "1",
      "2",
      "3",
      "8"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt34.bartle.ch01.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\delta_2\\)가 2에서의 Dirac 측도일 때 \\(\\delta_2((2,5])\\)는?",
    "why": "구간은 2를 포함하지 않는다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt34.bartle.ch01.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "길이 측도에서 \\([0,4]\\cup[3,7]\\)의 측도는?",
    "why": "합집합은 \\([0,7]\\)이다.",
    "choices": [
      "6",
      "7",
      "8",
      "9"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt34.bartle.ch01.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 측도공간에서 \\(\\mu(X)=19\\), \\(\\mu(A)=12\\)이다. \\(\\mu(X\\setminus A)\\)를 구하여라. 답은 정수로 입력하라.",
    "why": "서로소 분할에 의해 \\(19-12=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "mt34.bartle.ch01.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "측도는 공집합에 0을 부여한다.",
    "why": "측도의 정의에 포함된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt34.bartle.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb N=\\{1,2,\\ldots\\}\\)에서 \\(\\mu(A)=\\sum_{n\\in A}2^{-n}\\)이다. \\(\\mu(A)=1\\)을 만족하는 집합은?",
    "why": "전체 급수의 합은 1이고 어떤 원소를 빼도 양의 질량이 감소한다.",
    "choices": [
      "짝수 집합",
      "홀수 집합",
      "\\(\\mathbb N\\setminus\\{10\\}\\)",
      "\\(\\mathbb N\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "mt34.bartle.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb N\\)의 모든 부분집합에서 유한 집합에는 0, 무한 집합에는 1을 부여하는 함수에 대한 설명으로 옳은 것은?",
    "why": "짝수와 홀수는 서로소 무한 집합이므로 합집합의 값 1은 값의 합 2와 다르다.",
    "choices": [
      "확률측도이다.",
      "유한 가법성도 실패한다.",
      "유한 가법적이지만 가산 가법적이지 않다.",
      "단조성이 실패한다."
    ],
    "answerIndex": 1
  },
  {
    "id": "mt34.bartle.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R\\)에서 \\(\\mu=3\\delta_{-1}+5\\delta_1+7\\delta_2\\), \\(T(t)=t^2\\)라 하자. \\(T_*\\mu\\)가 상측도일 때 \\((T_*\\mu)(\\{1\\})-(T_*\\mu)(\\{4\\})\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(1\\)의 원상은 질량 \\(3,5\\)를, \\(4\\)의 원상은 \\(2\\)에서의 질량 \\(7\\)만 받으므로 차는 \\(1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "mt34.bartle.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 측도공간에서 \\(\\mu(A)=8\\), \\(\\mu(B)=11\\), \\(\\mu(A\\triangle B)=13\\)이다. \\(\\mu(A\\setminus B)-\\mu(A\\cap B)\\)를 구하여라. 답은 정수로 입력하라.",
    "why": "교집합의 측도는 \\((8+11-13)/2=3\\)이고 차집합은 5이다. 따라서 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("bartle",1,["mt34.bartle.ch01"]);
MA.challenge.registerTopic("mt34.bartle.ch13",[
  {
    "id": "mt34.bartle.ch13.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Lebesgue 측도에서 다음 중 영집합은?",
    "why": "유리수는 가산 집합이다.",
    "choices": [
      "\\([0,1]\\)",
      "\\((0,1)\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb R\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt34.bartle.ch13.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A\\)가 Lebesgue 가측이면 반드시 가측인 집합은?",
    "why": "가측 집합족은 여집합에 닫혀 있다.",
    "choices": [
      "\\(\\mathbb R\\setminus A\\)",
      "임의의 집합과의 교집합",
      "임의의 집합과의 합집합",
      "임의의 집합을 뺀 차집합"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt34.bartle.ch13.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(m^*(N)=0\\)일 때 모든 \\(S\\subset N\\)에 대해 옳은 것은?",
    "why": "외측도의 단조성으로 \\(m^*(S)=0\\)이며 모든 외측도 영집합은 Carathéodory 가측이다.",
    "choices": [
      "반드시 열린 집합이다.",
      "반드시 닫힌 집합이다.",
      "반드시 가산이다.",
      "Lebesgue 가측이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "mt34.bartle.ch13.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(E=[-1,0]\\cup[2,4]\\)라 하자. \\(\\{3-2x:x\\in E\\}\\)의 르베그 측도를 구하라. 답은 정수로 입력하라.",
    "why": "서로소인 두 상 구간은 \\([3,5]\\)와 \\([-5,-1]\\)이고 길이의 합은 \\(2+4=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "mt34.bartle.ch13.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 Borel 집합은 Lebesgue 가측이다.",
    "why": "Lebesgue 가측 집합족은 열린 집합을 포함하는 시그마 대수이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt34.bartle.ch13.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(V\\subset[0,1]\\)이 Lebesgue 비가측이고 \\(N\\)이 영집합이다. 반드시 성립하는 것은?",
    "why": "만약 대칭차가 가측이면 \\(V=(V\\triangle N)\\triangle N\\)도 가측이 되어 모순이다.",
    "choices": [
      "\\(V\\cap N\\)은 비가측이다.",
      "\\(V\\triangle N\\)은 비가측이다.",
      "\\(V\\cup[0,1]\\)은 비가측이다.",
      "\\(V\\setminus V\\)는 비가측이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "mt34.bartle.ch13.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(E_n=[n,\\infty)\\) (\\(n\\ge1\\))에 대해 \\(m(\\bigcap_n E_n)=0\\)이지만 \\(\\lim_n m(E_n)=\\infty\\)이다. 이 예가 보여 주는 것은?",
    "why": "감소열의 위로부터 연속성에는 어떤 항의 유한 측도 조건이 필요하다.",
    "choices": [
      "가측 집합은 가산 교집합에 닫혀 있지 않다.",
      "Lebesgue 측도는 가산 가법적이지 않다.",
      "위로부터 연속성에서 유한 측도 가정을 일반적으로 생략할 수 없다.",
      "아래로부터 연속성이 실패한다."
    ],
    "answerIndex": 2
  },
  {
    "id": "mt34.bartle.ch13.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(E=\\bigcup_{n=1}^{\\infty}(n,n+6/2^n)\\)일 때 \\(4m(E)\\)를 구하여라. 답은 정수로 입력하라.",
    "why": "첫 두 구간의 합집합은 \\((1,4)\\)이다. 세 번째 구간도 그 안에 있고, 네 번째 이후 구간은 서로소이며 앞의 합집합과도 서로소이다. 따라서 \\(m(E)=3+\\sum_{n=4}^{\\infty}6/2^n=15/4\\)이다. 따라서 요구한 값은 15이다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  },
  {
    "id": "mt34.bartle.ch13.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F_0=[0,12]\\)에서 시작하여 각 단계마다 남은 각 닫힌 구간의 가운데 열린 3분의 1을 제거한다. \\(F=\\bigcap_{n\\ge0}F_n\\)일 때 \\(m(F)-m(F_1)\\)을 구하여라. 답은 정수로 입력하라.",
    "why": "각 단계의 길이는 \\(12(2/3)^n\\)이다. 위로부터 연속성으로 극한 집합의 측도는 0이고 첫 단계의 측도는 8이다. 따라서 -8이다.",
    "written": {
      "type": "integer",
      "expected": "-8"
    }
  }
]);
MA.challenge.assignTopics("bartle",13,["mt34.bartle.ch13"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "mt34.bartle.ch01.q01",
  "mt34.bartle.ch01.q02",
  "mt34.bartle.ch01.q03",
  "mt34.bartle.ch01.q04",
  "mt34.bartle.ch01.q05",
  "mt34.bartle.ch01.q06",
  "mt34.bartle.ch01.q07",
  "mt34.bartle.ch01.q08",
  "mt34.bartle.ch01.q09",
  "mt34.bartle.ch13.q01",
  "mt34.bartle.ch13.q02",
  "mt34.bartle.ch13.q03",
  "mt34.bartle.ch13.q04",
  "mt34.bartle.ch13.q05",
  "mt34.bartle.ch13.q06",
  "mt34.bartle.ch13.q07",
  "mt34.bartle.ch13.q08",
  "mt34.bartle.ch13.q09"
] });
