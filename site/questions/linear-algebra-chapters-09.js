// Original bilingual chapter battles for roman-ala.
'use strict';
MA.challenge.registerTopic("la09.roman.ch07",[
  {
    "id": "la09.roman.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(F\\) 위에서 \\(T\\)의 최소다항식이 \\((x-1)^2\\)이다. 반드시 성립하는 것은?",
    "why": "\\(T-I\\)는 영이 아닌 제곱영 연산자이다.",
    "choices": [
      "\\(T=I\\)",
      "\\(T\\)는 대각화 불가능하다.",
      "\\(T\\)는 비가역이다.",
      "\\(T-I\\)는 가역이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "la09.roman.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R\\) 위에서 특성다항식과 최소다항식이 모두 \\(x^2+1\\)인 연산자의 유리 표준형 블록 수는?",
    "why": "불변인자의 곱과 최대 불변인자가 같으므로 블록은 하나이다.",
    "choices": [
      "1",
      "2",
      "3",
      "0"
    ],
    "answerIndex": 0
  },
  {
    "id": "la09.roman.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소수 위에서 Jordan 블록 크기가 4, 2, 2이고 고윳값이 모두 0이다. \\(\\operatorname{rank}T^2\\)는?",
    "why": "각 블록의 계수는 각각 2, 0, 0이다.",
    "choices": [
      "4",
      "3",
      "2",
      "6"
    ],
    "answerIndex": 2
  },
  {
    "id": "la09.roman.ch07.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(F\\) 위의 순환 연산자의 최소다항식이 \\(x^5+x+1\\)이다. 공간의 차원을 구하라. 답은 정수로 입력하라.",
    "why": "순환 가군은 \\(F[x]/(x^5+x+1)\\)과 동형이므로 차원은 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "la09.roman.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 위에서 \\(T\\)의 특성다항식이 \\((x+2)^3(x-1)^2\\)이다. \\(\\operatorname{tr}T\\)를 구하라. 답은 정수로 입력하라.",
    "why": "대수적 중복도를 포함한 합은 \\(3(-2)+2=-4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-4"
    }
  },
  {
    "id": "la09.roman.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F\\) 위에서 불변인자가 \\(x(x-1),x^2(x-1)^3\\)인 연산자를 생각하자. \\(T\\)의 영 고윳값에 대한 Jordan 블록 크기는?",
    "why": "서로소인 일차 인자의 거듭제곱으로 분해하면 영 일차 성분은 \\(F[x]/(x)\\)와 \\(F[x]/(x^2)\\)이다.",
    "choices": [
      "3",
      "1, 1, 1",
      "2, 2",
      "2, 1"
    ],
    "answerIndex": 3
  },
  {
    "id": "la09.roman.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 3인 체에서 \\(T\\)의 최소다항식이 \\((x-1)^5\\)이다. \\(T^3\\)의 최소다항식은?",
    "why": "\\(N=T-I\\)이면 \\(T^3-I=N^3\\)이다. \\(N^3\\ne0\\)이고 \\(N^6=0\\)이므로 지수는 2이다.",
    "choices": [
      "\\((x-1)^5\\)",
      "\\((x-1)^2\\)",
      "\\(x-1\\)",
      "\\((x-1)^3\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "la09.roman.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "멱영 연산자 \\(N\\)에 대해 \\(\\dim\\ker N=4\\), \\(\\dim\\ker N^2=7\\), \\(\\dim\\ker N^3=9\\), \\(\\dim\\ker N^4=10\\)이다. 크기가 정확히 2인 Jordan 블록 수를 구하라. 답은 정수로 입력하라.",
    "why": "크기 2 이상은 \\(7-4=3\\)개, 크기 3 이상은 \\(9-7=2\\)개이므로 차이는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "la09.roman.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한차원 실수 공간의 두 연산자가 같은 특성다항식과 최소다항식을 가지면 반드시 닮음이다.",
    "why": "멱영 Jordan 크기 (3,3)과 (3,2,1)은 모두 특성다항식 \\(x^6\\), 최소다항식 \\(x^3\\)을 갖지만 핵 차원이 다르다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("roman-ala",7,["la09.roman.ch07"]);
MA.challenge.registerTopic("la09.roman.ch11",[
  {
    "id": "la09.roman.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 공간에서 Gram 행렬이 \\(\\operatorname{diag}(1,-1)\\)인 대칭 쌍선형형식에 대해 \\((1,1)\\)은 무엇인가?",
    "why": "자기 자신과의 값은 0이나 \\((1,0)\\)과의 값은 1이다.",
    "choices": [
      "radical의 원소",
      "비등방 벡터",
      "radical에 속하지 않는 등방 벡터",
      "영벡터"
    ],
    "answerIndex": 2
  },
  {
    "id": "la09.roman.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기저변환 행렬 \\(P\\)의 열이 새 기저의 옛 좌표이다. 쌍선형형식의 옛 Gram 행렬이 \\(G\\)이면 새 행렬은?",
    "why": "두 인자의 좌표가 각각 \\(Pu,Pv\\)이므로 값은 \\(u^tP^tGPv\\)이다.",
    "choices": [
      "\\(P^tGP\\)",
      "\\(P^{-1}GP\\)",
      "\\(PGP^t\\)",
      "\\(P^{-1}G\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "la09.roman.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(F\\) 위의 5차원 공간에서 교대 쌍선형형식이 가질 수 없는 계수는?",
    "why": "교대형식은 표수 2에서도 비퇴화 2차원 블록과 radical로 분해되므로 계수는 짝수이다.",
    "choices": [
      "0",
      "2",
      "4",
      "5"
    ],
    "answerIndex": 3
  },
  {
    "id": "la09.roman.ch11.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 위에서 Gram 행렬이 \\(\\operatorname{diag}(2,-3,0,0)\\)인 형식의 radical 차원을 구하라. 답은 정수로 입력하라.",
    "why": "영 대각 성분이 두 개이므로 핵 차원은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "la09.roman.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 대칭형식 \\(B\\)의 양의 지수가 2, 음의 지수가 5, 영 지수가 1이다. 부호수(양의 지수 빼기 음의 지수)를 구하라. 답은 정수로 입력하라.",
    "why": "정의에 따라 \\(2-5=-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "la09.roman.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb F_2^2\\)에서 대칭형식 \\(B\\)의 Gram 행렬은 \\(I_2\\)이다. \\(q(v)=B(v,v)\\)로 놓을 때 옳은 것은?",
    "why": "\\(q(a,b)=a+b\\)이므로 극화 \\(q(u+v)-q(u)-q(v)\\)는 영이다. 그러나 \\(B\\)는 비퇴화이며 교대형식이 아니다.",
    "choices": [
      "\\(B\\)는 교대형식이다.",
      "\\(q\\)의 극화는 영이지만 \\(B\\)는 비퇴화이다.",
      "\\(q\\)는 항등적으로 0이다.",
      "\\(B\\)의 radical은 1차원이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "la09.roman.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "비퇴화 대칭형식을 갖는 실수 6차원 공간에서 3차원 부분공간 \\(W\\)에 대한 제한형식의 radical 차원이 2이다. \\(\\dim(W+W^\\perp)\\)는?",
    "why": "비퇴화성으로 \\(\\dim W^\\perp=3\\)이고 교집합은 제한형식의 radical이다. 따라서 \\(3+3-2=4\\)이다.",
    "choices": [
      "2",
      "3",
      "4",
      "6"
    ],
    "answerIndex": 2
  },
  {
    "id": "la09.roman.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 대칭형식의 관성 지수가 \\((4,3,2)\\) (양, 음, 영)이다. \\(B\\)가 항등적으로 0인 부분공간의 최대 차원을 구하라. 답은 정수로 입력하라.",
    "why": "radical로 몫을 취하면 부호 \\((4,3)\\)이다. 완전 등방 부분공간은 양·음 성분 각각에 단사로 사영되므로 최대 3차원이며, 양·음 단위벡터를 짝지어 달성한다. radical 2차원을 더하면 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "la09.roman.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 체 위에서 비퇴화 대칭 쌍선형형식은 대각 Gram 행렬을 갖는 기저를 허용한다.",
    "why": "표수 2에서 행렬 \\(\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}\\)은 대칭이고 비퇴화이며 교대이다. 모든 벡터의 자기 pairing이 0이므로 대각 Gram 행렬은 영행렬이어야 하여 모순이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("roman-ala",11,["la09.roman.ch11"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "la09.roman.ch07.q01",
  "la09.roman.ch07.q02",
  "la09.roman.ch07.q03",
  "la09.roman.ch07.q04",
  "la09.roman.ch07.q05",
  "la09.roman.ch07.q06",
  "la09.roman.ch07.q07",
  "la09.roman.ch07.q08",
  "la09.roman.ch07.q09",
  "la09.roman.ch11.q01",
  "la09.roman.ch11.q02",
  "la09.roman.ch11.q03",
  "la09.roman.ch11.q04",
  "la09.roman.ch11.q05",
  "la09.roman.ch11.q06",
  "la09.roman.ch11.q07",
  "la09.roman.ch11.q08",
  "la09.roman.ch11.q09"
] });
