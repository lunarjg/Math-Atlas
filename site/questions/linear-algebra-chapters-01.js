// Original bilingual chapter battles for hoffman.
'use strict';
MA.challenge.registerTopic("la01.hoffman.ch06",[
  {
    "id": "la01.hoffman.ch06.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 대각행렬 \\(\\operatorname{diag}(2,2,-1)\\)의 최소다항식은?",
    "why": "서로 다른 대각 성분에서 한 번씩 영이 되어야 한다.",
    "choices": [
      "\\((x-2)^2(x+1)\\)",
      "\\((x-2)(x+1)\\)",
      "\\(x-2\\)",
      "\\((x+1)^2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "la01.hoffman.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소수체에서 \\(T^2=T\\)인 연산자의 가능한 고유값 집합은?",
    "why": "고유값은 \\(\\lambda^2=\\lambda\\)를 만족한다.",
    "choices": [
      "\\(\\{-1,1\\}\\)",
      "\\(\\{0,2\\}\\)",
      "\\(\\{0,1\\}\\)",
      "\\(\\{1,2\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "la01.hoffman.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 3차원 공간에서 특성다항식이 \\((x-1)(x^2+1)\\)인 연산자에 대해 옳은 것은?",
    "why": "실수 고유값은 1뿐이고 그 대수적 중복도가 1이다.",
    "choices": [
      "실수 고유공간들의 합은 1차원이다.",
      "실수에서 대각화 가능하다.",
      "실수 고유값이 없다.",
      "최소다항식은 \\(x-1\\)이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "la01.hoffman.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "7차원 공간의 연산자 \\(N\\)이 \\(N^2=0\\)이고 \\(\\operatorname{rank}N=3\\)이다. \\(\\dim(\\ker N/\\operatorname{im}N)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(N^2=0\\)이므로 \\(\\operatorname{im}N\\subseteq\\ker N\\)이다. 계수-영차원 정리로 몫의 차원은 \\((7-3)-3=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "la01.hoffman.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소수 행렬의 최소다항식이 \\(x^2-4\\)이면 대각화 가능하다.",
    "why": "최소다항식이 서로 다른 두 일차인수의 곱이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "la01.hoffman.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소수 5차원 연산자의 특성다항식이 \\((x-2)^3(x+1)^2\\)이고 각 고유공간의 차원이 각각 2, 1이다. 최소다항식은?",
    "why": "2의 블록 크기는 2,1이고 -1의 블록 크기는 2이다. 각 최대 크기가 최소다항식의 지수이다.",
    "choices": [
      "\\((x-2)^3(x+1)^2\\)",
      "\\((x-2)(x+1)\\)",
      "\\((x-2)^2(x+1)\\)",
      "\\((x-2)^2(x+1)^2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "la01.hoffman.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 연산자 \\(T\\)의 최소다항식이 \\((x^2+1)^2(x-3)\\)이다. \\(\\ker(T^2+I)\\)와 \\(\\ker(T-3I)\\)의 합에 대해 옳은 것은?",
    "why": "서로소 인수이므로 교집합은 0이다. 합이 전체라면 \\((T^2+I)(T-3I)=0\\)이 되어 최소성에 모순이다.",
    "choices": [
      "전체 공간이다.",
      "진부분공간이며 직합이다.",
      "교집합이 0이 아니다.",
      "두 번째 영공간은 0이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "la01.hoffman.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소수 연산자 \\(T\\)의 특성다항식은 \\((x-1)^4(x+2)^3\\)이고 최소다항식은 \\((x-1)^2(x+2)\\)이다. \\(\\dim\\ker(T-I)=2\\)일 때 \\(\\operatorname{rank}((T-I)(T+2I))\\)를 구하라. 답은 정수로 입력하라.",
    "why": "고유값 \\(1\\)의 일차 성분에서 \\(T+2I\\)는 가역이고 \\(T-I\\)의 계수는 \\(4-2=2\\)이다. 고유값 \\(-2\\)의 일차 성분에서는 최소다항식의 지수가 \\(1\\)이므로 \\(T+2I=0\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "la01.hoffman.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소수 8차원 공간에서 \\(T\\)의 최소다항식은 \\((x-4)^3\\)이다. \\(\\dim\\ker(T-4I)=3\\), \\(\\dim\\ker((T-4I)^2)=6\\)일 때 크기 3인 Jordan 블록의 수는? 답은 정수로 입력하라.",
    "why": "세 번째 영차원 증가량은 \\(8-6=2\\)이며 이는 크기 3 이상인 블록 수이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("hoffman",6,["la01.hoffman.ch06"]);
MA.challenge.registerTopic("la01.hoffman.ch07",[
  {
    "id": "la01.hoffman.ch07.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유리수체에서 순환 연산자의 특성다항식이 \\(x^3-2\\)이다. 상수가 아닌 불변인자 목록은?",
    "why": "순환 연산자는 특성다항식 하나를 불변인자로 갖는다.",
    "choices": [
      "\\(x^3-2\\)",
      "\\(x,x^2-2\\)",
      "\\(x-2,x^2\\)",
      "\\(x^2-2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "la01.hoffman.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소수에서 \\(J_4(0)\\)의 제곱의 Jordan 블록 크기는? 여기서 \\(J_s(a)\\)는 크기 s의 표준 Jordan 블록이다.",
    "why": "제곱은 길이 2인 두 사슬을 만든다.",
    "choices": [
      "4",
      "3, 1",
      "2, 2",
      "2, 1, 1"
    ],
    "answerIndex": 2
  },
  {
    "id": "la01.hoffman.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유리 표준형의 불변인자가 \\(x+1,(x+1)(x^2+1)\\)인 유리수 행렬에 대해 옳은 것은?",
    "why": "최대 불변인자가 최소다항식이다. 복소수에서 서로 다른 일차인수로 분해된다.",
    "choices": [
      "유리수에서 대각화 가능하다.",
      "복소수에서 대각화 가능하다.",
      "순환 연산자이다.",
      "최소다항식의 차수는 4이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "la01.hoffman.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유리수 행렬의 불변인자가 \\(x^2+1,(x^2+1)^3\\)이다. 행렬의 크기를 구하라. 답은 정수로 입력하라.",
    "why": "차수의 합은 \\(2+6=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "la01.hoffman.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유리수 행렬 두 개가 복소수체에서 서로 유사하면 유리수체에서도 서로 유사하다.",
    "why": "불변인자는 스칼라 확장에서도 유지되며 유리수체에서의 유사성을 결정한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "la01.hoffman.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리수체에서 \\(p=x^2+1\\), \\(q=x-2\\)라 하자. 초등인자가 \\(p,p^2,q^3\\)인 연산자의 불변인자는?",
    "why": "각 소인수의 거듭제곱을 지수 오름차순으로 오른쪽에 맞춰 곱한다.",
    "choices": [
      "\\(p,p^2,q^3\\)",
      "\\(pq^3,p^2\\)",
      "\\(p^3q^3\\)",
      "\\(p,p^2q^3\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "la01.hoffman.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(u\\)가 부정원이고 \\(F=\\mathbb F_2(u)\\)라 하자. \\(C\\)는 \\(x^4+u\\)의 동반행렬이고 \\(\\alpha\\)는 대수적 폐포에서 \\(\\alpha^4=u\\)를 만족한다. \\(F\\)에서의 초등인자 목록과 대수적 폐포에서의 Jordan 형을 차례대로 올바르게 짝지은 것은? \\(J_s(a)\\)는 크기 \\(s\\)의 Jordan 블록이다.",
    "why": "\\(x^4+u\\)는 \\(\\mathbb F_2[u]\\)에서 소원소 \\(u\\)에 관한 Eisenstein 판정으로 \\(F\\) 위 기약이며, 동반행렬의 최소다항식이다. 대수적 폐포에서는 \\((x-\\alpha)^4\\)가 되므로 크기 \\(4\\)인 블록 하나가 나온다.",
    "choices": [
      "\\([x^4+u]\\), \\(J_4(\\alpha)\\)",
      "\\([x^4+u]\\), \\(J_2(\\alpha)\\oplus J_2(\\alpha)\\)",
      "\\([x^2+u,x^2+u]\\), \\(J_4(\\alpha)\\)",
      "\\([x^2+u,x^2+u]\\), \\(\\alpha I_4\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "la01.hoffman.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리수체에서 \\(p=x^2+2\\)이고 연산자 \\(A\\)의 특성다항식은 \\(p^5\\)이다. \\(\\dim\\ker p(A)=4\\), \\(\\dim\\ker(p(A)^2)=8\\)이다. 최소다항식의 차수는? 답은 정수로 입력하라.",
    "why": "차수 2로 나눈 영차원 증가량은 2,2이다. 따라서 초등인자는 두 개이며 둘 다 지수 2 이상이다. 지수 합이 5이므로 지수는 2,3이다. 최소다항식은 \\(p^3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "la01.hoffman.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소수에서 \\(A=J_3(2)\\oplus J_2(-2)\\)이다. \\(A^2\\)와 가환하는 모든 복소수 행렬의 벡터공간 차원을 구하라. 답은 정수로 입력하라.",
    "why": "제곱 후 두 고유값은 4로 합쳐지고 각 블록 크기는 유지된다. 블록 사이 가환 사상의 차원은 두 크기의 최솟값이다. 따라서 \\(3+2+2+2=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  }
]);
MA.challenge.assignTopics("hoffman",7,["la01.hoffman.ch07"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "la01.hoffman.ch06.q01",
  "la01.hoffman.ch06.q02",
  "la01.hoffman.ch06.q03",
  "la01.hoffman.ch06.q04",
  "la01.hoffman.ch06.q05",
  "la01.hoffman.ch06.q06",
  "la01.hoffman.ch06.q07",
  "la01.hoffman.ch06.q08",
  "la01.hoffman.ch06.q09",
  "la01.hoffman.ch07.q01",
  "la01.hoffman.ch07.q02",
  "la01.hoffman.ch07.q03",
  "la01.hoffman.ch07.q04",
  "la01.hoffman.ch07.q05",
  "la01.hoffman.ch07.q06",
  "la01.hoffman.ch07.q07",
  "la01.hoffman.ch07.q08",
  "la01.hoffman.ch07.q09"
] });
