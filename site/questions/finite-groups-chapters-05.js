// Original bilingual chapter battles for wilson-fsg.
'use strict';
MA.challenge.registerTopic("fg05.wilson.ch03",[
  {
    "id": "fg05.wilson.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(SL_3(5)\\)의 중심의 크기는?",
    "why": "스칼라 행렬의 조건은 \\(a^3=1\\)이고 \\(\\gcd(3,4)=1\\)이다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg05.wilson.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(Sp_4(3)\\)의 자연 가군에서 모든 1차원 부분공간은 어떤 성질을 갖는가?",
    "why": "교대형식은 모든 벡터에서 자기 자신과의 값이 0이다.",
    "choices": [
      "비퇴화",
      "완전 등방",
      "최대 완전 등방",
      "서로 직교"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg05.wilson.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(a\\in\\mathbb F_{16}^{\\times}\\)의 위수가 \\(5\\)이다. 표준 에르미트 형식에 대한 \\(SU_3(4)\\)의 원소는?",
    "why": "\\(a^{4+1}=1\\)이므로 모든 보기의 대각행렬은 에르미트 형식을 보존한다. 행렬식이 \\(1\\)인 것은 대각성분이 \\(a,a^{-1},1\\)인 경우뿐이다.",
    "choices": [
      "\\(\\operatorname{diag}(a,1,1)\\)",
      "\\(\\operatorname{diag}(a,a,1)\\)",
      "\\(\\operatorname{diag}(a,a^{-1},1)\\)",
      "\\(\\operatorname{diag}(a,a,a)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg05.wilson.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb F_3^4\\)의 1차원 부분공간 수를 구하라. 답은 정수로 입력하라.",
    "why": "각 직선에는 비영벡터가 2개이므로 \\((81-1)/2=40\\)이다.",
    "written": {
      "type": "integer",
      "expected": "40"
    }
  },
  {
    "id": "fg05.wilson.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(GL_2(5)\\)의 사영직선 작용의 핵은 모든 가역 스칼라 행렬로 이루어진다.",
    "why": "두 좌표 직선을 고정하면 대각행렬이고 두 기저벡터의 합이 생성하는 직선도 고정하면 두 대각성분이 같다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg05.wilson.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(PGL_2(7)\\)에서 \\(x\\mapsto 3x\\)의 상은 \\(PSL_2(7)\\)에 속하는가?",
    "why": "대표 행렬의 행렬식은 3이며 제곱류는 스칼라 변경에 불변이다. 3은 비제곱이다.",
    "choices": [
      "속한다: 차수가 짝수이므로",
      "속한다: 무한대를 고정하므로",
      "속하지 않는다: 대각행렬이므로",
      "속하지 않는다: 행렬식이 비제곱이므로"
    ],
    "answerIndex": 3
  },
  {
    "id": "fg05.wilson.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(SL_2(5)\\)의 행렬 \\(\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}\\)은 사영직선에서 몇 점을 고정하는가?",
    "why": "고정되는 사영점은 고유직선이다. 유일한 고유값은 \\(1\\)이고 그 고유공간은 첫째 표준기저 벡터가 생성하는 한 직선뿐이다.",
    "choices": [
      "1",
      "2",
      "4",
      "5"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg05.wilson.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(Sp_4(3)\\)의 자연 가군에서 고정된 직선과 직교하지 않는 직선의 수는? 답은 정수로 입력하라.",
    "why": "직교여공간은 3차원이다. 따라서 \\((3^4-3^3)/(3-1)=27\\)이다.",
    "written": {
      "type": "integer",
      "expected": "27"
    }
  },
  {
    "id": "fg05.wilson.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(SL_3(2)\\)에서 고정된 1차원 부분공간과 이를 포함하지 않는 고정된 2차원 부분공간을 동시에 보존하는 부분군의 크기는? 답은 정수로 입력하라.",
    "why": "두 공간은 직합을 이루므로 안정자는 블록 대각형이다. \\(GL_1(2)\\times GL_2(2)\\)의 크기는 \\(1\\cdot 6=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("wilson-fsg",3,["fg05.wilson.ch03"]);
MA.challenge.registerTopic("fg05.wilson.ch04",[
  {
    "id": "fg05.wilson.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "분할형 \\(G_2(q)\\)의 근계에서 긴 단순근과 짧은 단순근의 길이 제곱의 비는?",
    "why": "\\(G_2\\) 근계의 길이 제곱 비는 3이다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg05.wilson.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "분할 옥토니언 대수의 자기동형군 \\(G_2(q)\\)의 자연 작용에서 반드시 고정되는 벡터는?",
    "why": "전사적인 대수 자기동형은 곱셈 항등원을 보존한다.",
    "choices": [
      "곱셈 항등원",
      "모든 노름 1 벡터",
      "모든 영인자",
      "모든 자취 0 벡터"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg05.wilson.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단순연결 분할형 \\(E_6(7)\\)의 중심의 크기는?",
    "why": "중심의 크기는 \\(\\gcd(3,q-1)=3\\)이다.",
    "choices": [
      "1",
      "2",
      "6",
      "3"
    ],
    "answerIndex": 3
  },
  {
    "id": "fg05.wilson.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(F_4\\) 근계에는 양의 근이 24개 있다. 전체 근의 수는? 답은 정수로 입력하라.",
    "why": "각 양의 근에는 정확히 하나의 음의 근이 대응한다. 따라서 48이다.",
    "written": {
      "type": "integer",
      "expected": "48"
    }
  },
  {
    "id": "fg05.wilson.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "분할형 \\(G_2(q)\\)의 Weyl 군은 긴 근을 짧은 근으로 보낼 수 있다.",
    "why": "Weyl 군은 근계의 유클리드 내적을 보존하므로 길이가 다른 근을 서로 보낼 수 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg05.wilson.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단순연결 분할형 \\(E_7(5)\\)의 56차원 최소 가군에서 중심의 비항등원이 \\(-I\\)로 작용한다. 이 표현에 관한 옳은 설명은?",
    "why": "중심의 크기는 2이고 표수 5에서 \\(-I\\ne I\\)이다. 따라서 선형 표현은 중심을 죽이지 않지만 사영화는 모든 스칼라를 죽이므로 몫을 통해 인수분해된다.",
    "choices": [
      "선형 표현은 중심 몫으로 내려간다",
      "선형 표현은 내려가지 않지만 사영 표현은 내려간다",
      "선형 표현과 사영 표현 모두 내려가지 않는다",
      "중심 몫의 모든 원소는 사영적으로 항등이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg05.wilson.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "분할형 \\(G_2(3)\\)의 Borel 부분군을 \\(B\\)라 하자. Bruhat 분해에서 \\(B\\)의 이중잉여류 중 크기가 가장 큰 것은 어느 Weyl 군 원소에 대응하는가?",
    "why": "이중잉여류의 크기는 \\(|B|3^{\\ell(w)}\\)이다. 최대 길이 6인 최장 원소가 유일한 최대를 준다.",
    "choices": [
      "항등원",
      "짧은 단순근 반사",
      "최장 원소",
      "긴 단순근 반사"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg05.wilson.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G_2(2)\\)의 크기가 \\(2^6(2^6-1)(2^2-1)\\)이고 그 유도부분군의 지수가 2일 때, 유도부분군 크기의 홀수 부분을 구하라. 답은 정수로 입력하라.",
    "why": "지수 2로 나누어도 홀수 부분은 변하지 않는다. \\(63\\cdot3=189\\)이다.",
    "written": {
      "type": "integer",
      "expected": "189"
    }
  },
  {
    "id": "fg05.wilson.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "분할형 \\(G_2(3)\\)의 건물에서 한 종류의 최대 포물형 부분군을 \\(P\\)라 하자. \\([G_2(3):P]\\)를 구하라. 답은 정수로 입력하라.",
    "why": "Weyl 군은 차수 12인 이면군이고 포물형 Weyl 부분군은 차수 2이다. 최소 길이 대표는 길이 0부터 5까지 하나씩 있다. 따라서 \\(1+3+9+27+81+243=364\\)이다.",
    "written": {
      "type": "integer",
      "expected": "364"
    }
  }
]);
MA.challenge.assignTopics("wilson-fsg",4,["fg05.wilson.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fg05.wilson.ch03.q01",
  "fg05.wilson.ch03.q02",
  "fg05.wilson.ch03.q03",
  "fg05.wilson.ch03.q04",
  "fg05.wilson.ch03.q05",
  "fg05.wilson.ch03.q06",
  "fg05.wilson.ch03.q07",
  "fg05.wilson.ch03.q08",
  "fg05.wilson.ch03.q09",
  "fg05.wilson.ch04.q01",
  "fg05.wilson.ch04.q02",
  "fg05.wilson.ch04.q03",
  "fg05.wilson.ch04.q04",
  "fg05.wilson.ch04.q05",
  "fg05.wilson.ch04.q06",
  "fg05.wilson.ch04.q07",
  "fg05.wilson.ch04.q08",
  "fg05.wilson.ch04.q09"
] });
