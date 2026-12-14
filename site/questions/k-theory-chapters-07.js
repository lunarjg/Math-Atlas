// Original bilingual chapter battles for swan.
'use strict';
MA.challenge.registerTopic("kt07.swan.ch02",[
  {
    "id": "kt07.swan.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수의 한 객체 가법 범주에서 사상 아이디얼 \\(6\\mathbb Z\\)로 몫을 취한다. \\([4]\\circ[5]\\)의 최소 비음수 대표는?",
    "why": "합성은 곱셈이므로 \\(20\\equiv2\\pmod6\\)이다.",
    "choices": [
      "0",
      "2",
      "4",
      "5"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt07.swan.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "아벨군 범주에서 유한 아벨군을 통한 인수분해 사상들의 아이디얼로 몫을 취한다. \\(\\mathbb Z\\to\\mathbb Z\\) 중 영이 되는 사상은?",
    "why": "유한군에서 무비틀림군으로 가는 사상은 영이다.",
    "choices": [
      "0",
      "2",
      "6",
      "12"
    ],
    "answerIndex": 0
  },
  {
    "id": "kt07.swan.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 생성 아벨군의 Serre 몫에서 유한군을 죽인다. \\(\\mathbb Z\\oplus\\mathbb Z/5\\)와 동형인 객체는?",
    "why": "유한 부분은 사라지고 유리수화로 자유 계수가 보존된다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/7\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt07.swan.ch02.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z/12\\)에서 아이디얼 \\((4)\\)로 몫을 취한 환의 원소 수는? 답은 정수로 입력하라.",
    "why": "몫은 \\(\\mathbb Z/4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "kt07.swan.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 생성 아벨군을 유한군으로 Serre 몫한 범주에서 \\(\\operatorname{Hom}(\\mathbb Z^2,\\mathbb Z^3\\oplus\\mathbb Z/4)\\)의 유리수 벡터공간 차원은? 답은 정수로 입력하라.",
    "why": "유리수화 후 사상은 3행 2열 행렬이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "kt07.swan.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[t]/(t^3)\\), \\(M=R/(t^2)\\)이다. 유한 생성 가군 범주를 사영 가군을 통한 사상으로 몫한 안정 범주에서 \\(\\operatorname{End}(M)\\)은?",
    "why": "원래 자기준동형환은 \\(k[t]/(t^2)\\)이다. 자유 가군을 통한 사상은 정확히 \\((t)\\)에 속한다. 실제로 \\(M\\to R\\)의 상은 \\((t)\\)에 놓이고 곱셈 \\(t\\)는 이를 통해 인수분해된다.",
    "choices": [
      "\\(0\\)",
      "\\(k\\)",
      "\\(k[t]/(t^2)\\)",
      "\\(k\\times k\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt07.swan.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 생성 아벨군의 유한군에 대한 Serre 몫에서 행렬 \\(A=\\begin{pmatrix}2&4\\\\1&2\\end{pmatrix}\\)이 유도하는 사상의 핵과 여핵의 자유 계수 쌍은?",
    "why": "유리수화는 정확하고 행렬의 계수는 1이므로 두 차원 모두 1이다.",
    "choices": [
      "(0,0)",
      "(0,1)",
      "(1,1)",
      "(1,2)"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt07.swan.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자기 사상환이 \\(\\mathbb Q[t]\\)인 한 대상 전가법 범주에서 사상 아이디얼 \\((t^2(t-1))\\)로 몫을 취한 뒤, \\(t-1\\)로 표시되는 자기 사상을 가역화한다. 얻어진 자기 사상환의 유리수체 위 차원은? 답은 정수로 입력하라.",
    "why": "가역화 전에는 중국인의 나머지 정리에 따라 \\(\\mathbb Q[t]/(t^2)\\times\\mathbb Q\\)이다. 첫째 인자에서 \\(t-1\\)은 단원이고 둘째에서는 0이다. 따라서 국소화하면 첫째 인자만 남아 차원은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "kt07.swan.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 생성 아벨군에서 유한군을 통한 사상을 죽이는 아이디얼 몫과 유한군에 대한 Serre 몫은 동일한 몫 함자를 통해 얻어진다.",
    "why": "아이디얼 몫에서 \\(\\operatorname{End}(\\mathbb Z)=\\mathbb Z\\)이므로 곱셈 2는 가역이 아니다. Serre 몫에서는 여핵이 유한이므로 가역이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("swan",2,["kt07.swan.ch02"]);
MA.challenge.registerTopic("kt07.swan.ch04",[
  {
    "id": "kt07.swan.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(k^4\\)의 멱등 자기준동형의 계수가 3이다. 핵의 차원은?",
    "why": "계수-퇴화차원 정리에 의해 1이다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt07.swan.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k[t]\\)-가군 \\(k[t]/(t^2)\\)의 자기준동형환에서 멱등원은?",
    "why": "자기준동형환은 국소환이므로 멱등원은 0과 1뿐이다.",
    "choices": [
      "\\(0,1\\)",
      "\\(0,t\\)",
      "\\(1,1+t\\)",
      "\\(0,1,t\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "kt07.swan.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k[t]\\)-가군 \\(k[t]/(t^2(t-1))\\)의 직합 분해는?",
    "why": "서로소인 두 인수에 중국인의 나머지 정리를 적용한다.",
    "choices": [
      "\\(k[t]/(t)^{\\oplus3}\\)",
      "\\(k[t]/(t^3)\\)",
      "\\(k[t]/(t^2)\\oplus k[t]/(t-1)\\)",
      "\\(k[t]/(t-1)^{\\oplus3}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt07.swan.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z/72\\)의 분해 불가능한 유한 아벨군 직합 인수의 수는? 답은 정수로 입력하라.",
    "why": "\\(72=8\\cdot9\\)이므로 두 소수 거듭제곱 순환군으로 분해된다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "kt07.swan.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[t]/(t^4)\\)에서 \\(M=R/(t^2)\\oplus R/(t^3)\\)이다. \\(\\dim_k\\operatorname{End}_R(M)\\)은? 답은 정수로 입력하라.",
    "why": "각 사상 공간 차원은 두 길이의 최솟값이다. 따라서 \\(2+2+2+3=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "kt07.swan.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "멱영 선형사상 \\(T\\)의 핵 차원이 \\(\\dim\\ker T=3,\\dim\\ker T^2=5,\\dim\\ker T^3=6\\)이고 \\(T^3=0\\)이다. 분해 불가능한 Jordan 블록의 크기 목록은?",
    "why": "연속 차분 3,2,1은 각각 크기가 1,2,3 이상인 블록의 수이다. 따라서 각 크기가 하나씩이다.",
    "choices": [
      "(4,1,1)",
      "(2,2,2)",
      "(3,3)",
      "(3,2,1)"
    ],
    "answerIndex": 3
  },
  {
    "id": "kt07.swan.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M\\oplus\\mathbb Z/4\\cong N\\oplus\\mathbb Z/4\\)이고 \\(M,N\\)은 유한 아벨군이다. 반드시 성립하는 결론은?",
    "why": "유한 아벨군은 유한 길이이므로 Krull–Schmidt 유일성으로 공통 인수를 소거할 수 있다. 나머지 조건은 예를 들어 \\(M=N=\\mathbb Z/3\\) 또는 \\(M=N=(\\mathbb Z/2)^2\\)에서 실패한다.",
    "choices": [
      "\\(M\\cong N\\)",
      "\\(M=0\\)",
      "\\(M\\)은 순환군이다.",
      "\\(M\\)은 2-군이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "kt07.swan.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=\\mathbb Z/4\\oplus(\\mathbb Z/3)^{\\oplus2}\\)에서 상의 위수가 3인 멱등 자기 사상은 몇 개인가? 답은 정수로 입력하라.",
    "why": "이 자기 사상은 2-일차 성분에서는 0이며, 3-일차 벡터공간에서는 한 직선을 다른 직선을 따라 사영하는 사상이다. 상이 될 직선이 네 개이고 그 여공간인 직선이 세 개이므로 모두 12개이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "kt07.swan.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Noether 환 위의 모든 유한 생성 분해 불가능 가군의 자기준동형환은 국소환이다.",
    "why": "반례는 \\(\\mathbb Z\\) 위의 \\(\\mathbb Z\\)이다. 멱등원이 0,1뿐이므로 분해 불가능하지만 자기준동형환 \\(\\mathbb Z\\)에는 여러 극대 아이디얼이 있다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("swan",4,["kt07.swan.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "kt07.swan.ch02.q01",
  "kt07.swan.ch02.q02",
  "kt07.swan.ch02.q03",
  "kt07.swan.ch02.q04",
  "kt07.swan.ch02.q05",
  "kt07.swan.ch02.q06",
  "kt07.swan.ch02.q07",
  "kt07.swan.ch02.q08",
  "kt07.swan.ch02.q09",
  "kt07.swan.ch04.q01",
  "kt07.swan.ch04.q02",
  "kt07.swan.ch04.q03",
  "kt07.swan.ch04.q04",
  "kt07.swan.ch04.q05",
  "kt07.swan.ch04.q06",
  "kt07.swan.ch04.q07",
  "kt07.swan.ch04.q08",
  "kt07.swan.ch04.q09"
] });
