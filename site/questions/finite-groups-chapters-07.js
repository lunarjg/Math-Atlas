// Original bilingual chapter battles for aschbacher.
'use strict';
MA.challenge.registerTopic("fg07.aschbacher.ch01",[
  {
    "id": "fg07.aschbacher.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(S_5\\)에서 \\((1234)\\)의 중심화군의 위수는?",
    "why": "가환하는 순열은 유일한 고정점 \\(5\\)를 고정한다. 길이 \\(4\\)인 궤도에서는 \\(1\\)의 상이 순열을 결정하므로 네 가지이다.",
    "choices": [
      "2",
      "4",
      "5",
      "8"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg07.aschbacher.ch01.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "위수가 \\(21\\)인 군이 여덟 점으로 이루어진 집합에 충실하게 작용한다. 전체 군에 의해 고정되는 점은 몇 개인가?",
    "why": "위수 \\(7\\)인 부분군도 자명하게 작용할 수 없으므로 길이 \\(7\\)인 궤도를 가진다. 이 궤도를 포함하는 전체 군의 궤도는 크기가 \\(7\\) 이상이며 \\(21\\)의 약수이므로 정확히 \\(7\\)이다. 나머지 한 점은 전체 군에 의해 고정된다.",
    "choices": [
      "1",
      "0",
      "2",
      "3"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg07.aschbacher.ch01.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S_5\\)에서 \\(H=\\langle(12345)\\rangle\\)의 정규화군 위수는?",
    "why": "중심화군은 H이고 네 자기동형이 모두 순열로 실현된다. 따라서 20이다.",
    "choices": [
      "5",
      "10",
      "20",
      "60"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg07.aschbacher.ch01.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(C_{24}=\\langle g\\rangle\\)의 부분군 \\(\\langle g^3\\rangle\\)을 생성하는 원소는 몇 개인가? 답은 정수로 입력하라.",
    "why": "이 부분군의 위수는 \\(8\\)이다. \\(g^3\\)의 홀수 거듭제곱 네 개가 정확히 생성원이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "fg07.aschbacher.ch01.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S_4\\)가 두 원소 부분집합에 작용한다. \\((12)\\)가 고정하는 부분집합 수는? 답은 정수로 입력하라.",
    "why": "고정되는 쌍은 12와 34뿐이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "fg07.aschbacher.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "위수 \\(56\\)인 군에 Sylow 7-부분군이 8개 있다. Sylow 2-부분군 개수는?",
    "why": "위수 7인 비항등원 48개를 제외하면 항등원을 포함해 8개만 남는다. 모든 Sylow 2-부분군은 이 집합과 같으므로 유일하다.",
    "choices": [
      "1",
      "3",
      "7",
      "8"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg07.aschbacher.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=S_4\\), \\(H=\\langle(12),(34)\\rangle\\)이다. \\(G/H\\)의 왼쪽 잉여류 작용의 상의 위수는?",
    "why": "핵은 H의 정규핵이다. H의 비항등원은 두 전치와 한 이중전치인데 각각의 켤레류 전체가 H에 들어가지 않는다. 핵은 자명하다.",
    "choices": [
      "6",
      "8",
      "12",
      "24"
    ],
    "answerIndex": 3
  },
  {
    "id": "fg07.aschbacher.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S_5\\)에서 위수 6인 원소를 포함하는 서로 다른 순환부분군의 수는? 답은 정수로 입력하라.",
    "why": "위수 6인 원소는 서로소인 3-순환과 전치의 곱뿐이다. 3점 선택 10가지와 방향 2가지로 20개이며 각 부분군의 생성원은 2개이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "fg07.aschbacher.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군의 서로 다른 두 극대부분군의 교집합은 항상 군의 정규부분군이다.",
    "why": "\\(S_4\\)에서 서로 다른 두 점의 안정화군은 극대이고 교집합은 나머지 두 점의 전치가 생성하는 부분군이다. 이는 정규가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("aschbacher",1,["fg07.aschbacher.ch01"]);
MA.challenge.registerTopic("fg07.aschbacher.ch06",[
  {
    "id": "fg07.aschbacher.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(C_7\\rtimes C_3\\)에서 생성원이 \\(a\\mapsto a^2\\)로 작용한다. 교환자부분군의 위수는?",
    "why": "몫은 가환이고 교환자 \\(bab^{-1}a^{-1}=a\\)가 핵을 생성한다.",
    "choices": [
      "1",
      "7",
      "3",
      "21"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg07.aschbacher.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_4\\)를 핵 \\(C_2\\)와 몫 \\(C_2\\)의 확대라고 보자. 몫의 비항등원의 올림 중 위수 2인 것은 몇 개인가?",
    "why": "두 올림 모두 홀수 거듭제곱이므로 위수 4이다.",
    "choices": [
      "0",
      "1",
      "2",
      "4"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg07.aschbacher.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_4=\\langle t\\rangle\\)가 \\(t\\)를 \\(\\operatorname{diag}(1,-1)\\)로 보내는 작용으로 \\(V=\\mathbb F_3^2\\)에 작용한다. \\(V\\rtimes C_4\\)의 중심의 위수는?",
    "why": "중심 원소의 작용 성분은 작용의 핵인 \\(\\langle t^2\\rangle\\)에 속해야 한다. 벡터 성분은 \\(t\\)의 고정벡터여야 하므로 세 가지가 가능하여 중심의 위수는 여섯이다.",
    "choices": [
      "1",
      "2",
      "6",
      "12"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg07.aschbacher.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb F_2[C_3]\\) 정칙 가군에서 불변벡터 공간의 차원은? 답은 정수로 입력하라.",
    "why": "세 기저의 계수가 모두 같아야 하므로 차원은 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "fg07.aschbacher.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_5\\rtimes C_4\\)에서 C4가 C5에 충실하게 작용한다. 위수 4인 원소 수는? 답은 정수로 입력하라.",
    "why": "몫의 두 생성원 위의 각 5개 올림은 기하급수 합이 0이므로 위수 4이다. 다른 몫 원소 위에는 위수 4인 원소가 없다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "fg07.aschbacher.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(V=\\mathbb F_2^3\\), \\(T=I+N\\)이고 N은 크기 3인 영멱 Jordan 블록이다. \\(C_4\\)가 T로 작용할 때 \\(V\\rtimes C_4\\)의 교환자부분군 위수는?",
    "why": "특성 2에서 T의 위수는 4이다. 두 인자가 가환이므로 교환자부분군은 \\((T-I)V=NV\\)이며 차원 2이다.",
    "choices": [
      "1",
      "2",
      "4",
      "8"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg07.aschbacher.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_2\\)가 \\(V=\\mathbb F_2^3\\)에 \\(T=I+N\\)으로 작용하며 \\(N^2=0\\), \\(\\operatorname{rank}N=1\\)이다. 이 작용을 유도하는 확대에서 생성원의 올림 t가 \\(t^2=u\\in\\ker N\\)을 만족한다. 분해되는 조건은? 분해를 허용하는 u의 전체 집합을 고르시오.",
    "why": "올림 vt의 제곱은 가법 표기로 \\(Nv+u\\)이다. 따라서 위수 2인 올림이 존재할 필요충분조건은 \\(u\\in NV\\)이다.",
    "choices": [
      "\\(\\{0\\}\\)",
      "\\(NV\\)",
      "\\(\\ker N\\setminus NV\\)",
      "\\(\\ker N\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg07.aschbacher.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_2=\\langle t\\rangle\\)가 \\(V=mathbb F_3^4\\)에 \\(\\operatorname{diag}(1,1,-1,-1)\\)로 작용한다. \\(G=V\\rtimes C_2\\), \\(H=\\langle t\\rangle\\)라 할 때 \\(N_G(H)\\)의 위수는? 답은 정수로 입력하라.",
    "why": "위수 \\(2\\)인 부분군을 정규화하는 것은 그 생성원과 가환하는 것과 같다. \\(vt^j\\)가 \\(t\\)와 가환할 필요충분조건은 \\(v\\)가 고정벡터인 것이다. 고정벡터는 \\(3^2\\)개이고 \\(j\\)는 두 가지이므로 답은 \\(18\\)이다.",
    "written": {
      "type": "integer",
      "expected": "18"
    }
  },
  {
    "id": "fg07.aschbacher.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군 확대 \\(1\\to V\\to G\\to C_p\\to1\\)에서 V가 기본 가환 p-군이고 몫의 V 위 작용이 자명하면 확대는 반드시 분해된다.",
    "why": "\\(C_{p^2}\\)에서 유일한 위수 p 부분군을 핵으로 취하면 작용은 자명하지만 몫 생성원의 모든 올림은 위수 p²이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("aschbacher",6,["fg07.aschbacher.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fg07.aschbacher.ch01.q01",
  "fg07.aschbacher.ch01.q02",
  "fg07.aschbacher.ch01.q03",
  "fg07.aschbacher.ch01.q04",
  "fg07.aschbacher.ch01.q05",
  "fg07.aschbacher.ch01.q06",
  "fg07.aschbacher.ch01.q07",
  "fg07.aschbacher.ch01.q08",
  "fg07.aschbacher.ch01.q09",
  "fg07.aschbacher.ch06.q01",
  "fg07.aschbacher.ch06.q02",
  "fg07.aschbacher.ch06.q03",
  "fg07.aschbacher.ch06.q04",
  "fg07.aschbacher.ch06.q05",
  "fg07.aschbacher.ch06.q06",
  "fg07.aschbacher.ch06.q07",
  "fg07.aschbacher.ch06.q08",
  "fg07.aschbacher.ch06.q09"
] });
