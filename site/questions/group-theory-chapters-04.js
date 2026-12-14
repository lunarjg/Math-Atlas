// Original bilingual chapter battles for robinson.
'use strict';
MA.challenge.registerTopic("gp04.robinson.ch03",[
  {
    "id": "gp04.robinson.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "군 \\(G=H\\times K\\)에서 두 인자의 교집합은 (표준 매장 아래) 무엇인가?",
    "why": "두 좌표가 모두 항등원이어야 한다.",
    "choices": [
      "\\(H\\)",
      "\\(\\{1\\}\\)",
      "\\(K\\)",
      "\\(G\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "gp04.robinson.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S_3\\)에서 \\(A_3\\)와 \\(\\langle(12)\\rangle\\)가 이루는 분해는?",
    "why": "전자는 정규이고 교집합은 자명하며 곱은 전체 군이다. 후자는 정규가 아니다.",
    "choices": [
      "직접곱",
      "자유곱",
      "직접곱이 아닌 반직접곱",
      "어느 쪽도 아님"
    ],
    "answerIndex": 2
  },
  {
    "id": "gp04.robinson.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=HK\\), \\(H,K\\trianglelefteq G\\), \\(H\\cap K=1\\)일 때 반드시 성립하는 것은?",
    "why": "교환자는 두 정규부분군 모두에 속하므로 자명하다.",
    "choices": [
      "\\([H,K]=1\\)",
      "\\(H=K\\)",
      "\\(G\\)는 순환군이다.",
      "\\(G\\)는 단순군이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "gp04.robinson.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(D_8=\\langle r,s\\mid r^4=s^2=1,\\ srs=r^{-1}\\rangle\\)라 하자. \\(D_8\\times C_3\\)에서 중심에 속하면서 위수가 정확히 \\(2\\)인 원소는 몇 개인가? 답은 정수로 입력하라.",
    "why": "\\(D_8\\)의 중심은 \\(\\{1,r^2\\}\\)이고 홀수 위수인 \\(C_3\\)에는 자명하지 않은 대합이 없다. 따라서 \\((r^2,1)\\) 하나뿐이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "gp04.robinson.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 정규부분군의 곱은 항상 정규부분군이다.",
    "why": "정규성으로 곱이 부분군이고 켤레에 의해 보존된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gp04.robinson.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=C_7\\rtimes C_3\\)에서 생성원 \\(b\\)가 \\(a\\)에 \\(bab^{-1}=a^2\\)로 작용한다. \\(G\\)의 중심은?",
    "why": "\\(2\\)의 법 7 위수는 3이다. \\(a^ib^j\\)가 \\(a\\)와 가환하면 \\(j=0\\), 이어 \\(b\\)와 가환하면 \\(2i=i\\pmod7\\)이므로 \\(i=0\\)이다.",
    "choices": [
      "\\(C_7\\)",
      "\\(C_3\\)",
      "\\(G\\)",
      "\\(\\{1\\}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gp04.robinson.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=C_4\\times C_2\\), \\(N=\\langle(2,0)\\rangle\\) (덧셈 표기)이다. 다음 중 옳은 것은?",
    "why": "몫은 \\(C_2^2\\)이다. 여부분군이 존재하면 전체 군의 모든 원소 위수가 2 이하가 되어 모순이다.",
    "choices": [
      "몫은 순환군이다.",
      "몫은 비순환군이고 여부분군은 없다.",
      "여부분군은 유일하다.",
      "여부분군은 정확히 두 개다."
    ],
    "answerIndex": 1
  },
  {
    "id": "gp04.robinson.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=C_{11}\\rtimes C_5\\)의 생성원이 \\(bab^{-1}=a^3\\)을 만족한다. \\(ab\\)의 중심화군의 위수는? 답은 정수로 입력하라.",
    "why": "\\(a^ib^j\\)가 \\(ab\\)와 가환할 필요충분조건은 \\(i+3^j\\equiv 1+3i\\pmod{11}\\)이다. 각 \\(j\\in\\{0,1,2,3,4\\}\\)에 대해 \\(2i\\equiv3^j-1\\pmod{11}\\)의 해가 유일하므로 위수는 \\(5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "gp04.robinson.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S_4\\)에서 Klein 사원군 \\(V=\\{1,(12)(34),(13)(24),(14)(23)\\}\\)의 여부분군 수를 구하라. 답은 정수로 입력하라.",
    "why": "여부분군은 위수 6이다. 그 3-Sylow 부분군은 유일하고 3-cycle로 생성된다. 따라서 여부분군은 그 3-cycle의 지지집합을 보존하는 정규화군(위수 6)과 같다. 네 점의 안정자 각각은 \\(V\\)와 자명하게 만나므로 정확히 4개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("robinson",3,["gp04.robinson.ch03"]);
MA.challenge.registerTopic("gp04.robinson.ch04",[
  {
    "id": "gp04.robinson.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(C_{12}\\times C_{18}\\)의 지수(exponent)는?",
    "why": "지수는 인자 위수의 최소공배수 \\(36\\)이다.",
    "choices": [
      "6",
      "18",
      "36",
      "216"
    ],
    "answerIndex": 2
  },
  {
    "id": "gp04.robinson.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_8\\times C_9\\times C_3\\)의 불변인자 분해는?",
    "why": "서로소인 8과 9를 합치면 72이고 3은 72를 나눈다.",
    "choices": [
      "\\(C_3\\times C_{72}\\)",
      "\\(C_2\\times C_{108}\\)",
      "\\(C_{216}\\)",
      "\\(C_6\\times C_{36}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gp04.robinson.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 아벨 군 \\(A\\)가 위수 81이고 지수가 3이다. 그 구조는?",
    "why": "모든 비자명한 순환 인자의 위수가 3이므로 네 인자가 필요하다.",
    "choices": [
      "\\(C_{81}\\)",
      "\\(C_9^2\\)",
      "\\(C_9\\times C_3^2\\)",
      "\\(C_3^4\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gp04.robinson.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_{16}\\times C_8\\times C_5\\)에서 \\(4x=0\\)인 원소의 수는? 답은 정수로 입력하라.",
    "why": "각 인자의 핵 크기는 각각 \\(4,4,1\\)이므로 곱은 16이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "gp04.robinson.ch04.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 아벨 군의 불변인자들은 자명한 인자를 제외하면 유일하다.",
    "why": "유한 아벨 군의 구조정리에서 나눗셈 사슬을 만족하는 불변인자들은 유일하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gp04.robinson.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "아벨 2-군 \\(A\\)에서 \\(|A|=128\\), \\(|A[2]|=8\\), \\(|A[4]|=32\\), \\(|A[8]|=64\\)이다. 여기서 \\(A[n]=\\ker(n\\cdot)\\)이다. 구조는?",
    "why": "핵 크기의 밑 2 로그 차이는 \\(3,2,1,1\\)이다. 이는 길이가 각각 1,2,3,4 이상인 순환 인자의 수이다. 따라서 길이는 1,2,4이다.",
    "choices": [
      "\\(C_2\\times C_8^2\\)",
      "\\(C_2\\times C_4\\times C_{16}\\)",
      "\\(C_4^2\\times C_8\\)",
      "\\(C_2^2\\times C_{32}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "gp04.robinson.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=C_4\\times C_8\\)에서 위수 4인 순환부분군 \\(H\\)에 대해 가능한 몫 \\(A/H\\)의 동형 유형 전체는?",
    "why": "몫은 위수 8이고 두 원소로 생성되므로 \\(C_8\\) 또는 \\(C_2\\times C_4\\)뿐이다. 각각 \\(H=\\langle(1,0)\\rangle\\), \\(H=\\langle(0,2)\\rangle\\)로 실현된다.",
    "choices": [
      "\\(C_8\\)",
      "\\(C_2\\times C_4\\)",
      "\\(C_8,\\ C_2\\times C_4\\)",
      "\\(C_8,\\ C_2\\times C_4,\\ C_2^3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gp04.robinson.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=C_9\\times C_3^2\\)에서 지표 3인 부분군 중 지수가 3인 부분군의 수는? 답은 정수로 입력하라.",
    "why": "그러한 부분군은 \\(A[3]\\)에 포함된다. 두 군의 위수가 모두 27이므로 반드시 같으며, \\(A[3]\\) 자체가 조건을 만족한다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "gp04.robinson.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=C_4\\times C_2^2\\)의 자기동형 수를 구하라. 답은 정수로 입력하라.",
    "why": "위수 4인 첫 생성원의 상은 8가지이다. 나머지 두 상은 \\(A[2]\\)에서 고른다. \\(A[2]\\to A/2A\\)의 상은 2차원이고 핵 크기는 2이다. 두 상의 잉여류가 그 2차원 공간의 순서 있는 기저여야 하므로 \\((4-1)(4-2)\\cdot2^2=24\\)가지이다. 전체 잉여류가 기저이면 생성한다(\\(A=B+2A\\)를 반복하면 \\(A=B\\)). 따라서 \\(8\\cdot24=192\\)이다.",
    "written": {
      "type": "integer",
      "expected": "192"
    }
  }
]);
MA.challenge.assignTopics("robinson",4,["gp04.robinson.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gp04.robinson.ch03.q01",
  "gp04.robinson.ch03.q02",
  "gp04.robinson.ch03.q03",
  "gp04.robinson.ch03.q04",
  "gp04.robinson.ch03.q05",
  "gp04.robinson.ch03.q06",
  "gp04.robinson.ch03.q07",
  "gp04.robinson.ch03.q08",
  "gp04.robinson.ch03.q09",
  "gp04.robinson.ch04.q01",
  "gp04.robinson.ch04.q02",
  "gp04.robinson.ch04.q03",
  "gp04.robinson.ch04.q04",
  "gp04.robinson.ch04.q05",
  "gp04.robinson.ch04.q06",
  "gp04.robinson.ch04.q07",
  "gp04.robinson.ch04.q08",
  "gp04.robinson.ch04.q09"
] });
