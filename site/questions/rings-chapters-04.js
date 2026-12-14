// Original bilingual chapter battles for lam1.
'use strict';
MA.challenge.registerTopic("ri04.lam.ch07",[
  {
    "id": "ri04.lam.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환 \\(\\mathbb Z/27\\mathbb Z\\)의 Jacobson 근기는?",
    "why": "유일한 극대 아이디얼은 \\((3)\\)이다.",
    "choices": [
      "\\((0)\\)",
      "\\((3)\\)",
      "\\((9)\\)",
      "\\((1)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ri04.lam.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\)에 대해 \\(M_2(k)\\)는 어떤 환인가?",
    "why": "단순 Artin 환이므로 반국소이지만 비자명한 멱등원이 있어 국소가 아니다.",
    "choices": [
      "국소이지만 반국소가 아님",
      "국소이며 가환",
      "반국소이지만 국소가 아님",
      "반국소가 아님"
    ],
    "answerIndex": 2
  },
  {
    "id": "ri04.lam.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "국소환 \\(R\\)에서 멱등원 \\(e\\)에 대해 반드시 성립하는 것은?",
    "why": "\\(e\\) 또는 \\(1-e\\)가 가역이고 \\(e(1-e)=0\\)이므로 결론이 따른다.",
    "choices": [
      "\\(e=0\\) 또는 \\(e=1\\)",
      "\\(e\\in J(R)\\) 항상",
      "\\(e\\)는 항상 가역",
      "\\(e=1-e\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ri04.lam.ch07.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z/60\\mathbb Z\\)의 극대 아이디얼 개수를 구하라. 답은 정수로 입력하라.",
    "why": "서로 다른 소인수는 \\(2,3,5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ri04.lam.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=\\mathbb F_3[t]/(t^4)\\)에서 가역원 개수를 구하라. 답은 정수로 입력하라.",
    "why": "상수항은 2가지, 나머지 계수는 각각 3가지이므로 \\(2\\cdot3^3=54\\)이다.",
    "written": {
      "type": "integer",
      "expected": "54"
    }
  },
  {
    "id": "ri04.lam.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S=\\{n\\in\\mathbb Z: \\gcd(n,35)=1\\}\\), \\(R=S^{-1}\\mathbb Z\\)라 하자. 옳은 것은?",
    "why": "극대 아이디얼은 \\(5R,7R\\)이고 근기는 그 교집합 \\(35R\\)이다. 정역이므로 비자명한 멱등원은 없다.",
    "choices": [
      "\\(R\\)은 국소환이다.",
      "\\(J(R)=0\\)",
      "\\(R\\)에는 비자명한 멱등원이 있다.",
      "\\(J(R)=35R\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ri04.lam.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위 상삼각 \\(2\\times2\\) 행렬환 \\(T\\)에서 \\(e=\\operatorname{diag}(1,0)\\)이다. 옳은 것은?",
    "why": "\\(eTe\\cong k\\)이므로 국소이다. 그러나 \\(eE_{12}=E_{12}\\), \\(E_{12}e=0\\)이므로 중심 멱등원이 아니다.",
    "choices": [
      "\\(e\\in J(T)\\)",
      "\\(eTe\\)는 국소이고 \\(e\\)는 중심에 속하지 않는다.",
      "\\(T\\)는 국소이다.",
      "\\(e\\)는 중심에 속한다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ri04.lam.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M_2(\\mathbb F_5)\\)에서 랭크가 \\(1\\)인 멱등행렬의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "랭크가 \\(1\\)인 멱등사상은 상과 핵이 서로 다른 두 직선인 사영이며, 순서 있는 두 직선이 사영을 유일하게 정한다. 직선은 \\((5^2-1)/(5-1)=6\\)개이고, 각각과 다른 직선은 \\(5\\)개이므로 답은 \\(30\\)이다.",
    "written": {
      "type": "integer",
      "expected": "30"
    }
  },
  {
    "id": "ri04.lam.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "반국소 정역 \\(R\\)에서 \\(R/J(R)\\)가 두 체의 직접곱이면 두 비자명한 멱등원은 모두 \\(R\\)로 들어 올려진다.",
    "why": "정역의 멱등원은 0과 1뿐이므로 몫환의 비자명한 멱등원은 들어 올려지지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("lam1",7,["ri04.lam.ch07"]);
MA.challenge.registerTopic("ri04.lam.ch08",[
  {
    "id": "ri04.lam.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "반완전환의 표준 판정 조건은?",
    "why": "반국소성과 \\(J(R)\\)을 법으로 한 멱등원 lifting이 정확한 조건이다.",
    "choices": [
      "모든 아이디얼이 주 아이디얼",
      "근기가 영",
      "반국소이고 근기를 법으로 멱등원이 들어 올려짐",
      "모든 가군이 자유 가군"
    ],
    "answerIndex": 2
  },
  {
    "id": "ri04.lam.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\)에 대해 \\(k[[t]]\\)의 분류로 옳은 것은?",
    "why": "국소환이므로 반완전이다. 그러나 \\(t^n\\ne0\\)이므로 근기는 T-멱영이 아니어서 좌완전이 아니다.",
    "choices": [
      "반완전이지만 좌완전은 아님",
      "좌완전이지만 반완전은 아님",
      "반완전이 아님",
      "반단순 Artin 환"
    ],
    "answerIndex": 0
  },
  {
    "id": "ri04.lam.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\) 위 유한차원 결합 단위원 대수 \\(A\\)에 대해 반드시 성립하는 것은?",
    "why": "유한차원 대수는 좌우 Artin 환이므로 좌우 완전이다.",
    "choices": [
      "항상 국소환",
      "항상 반단순",
      "항상 가환",
      "좌우 완전환"
    ],
    "answerIndex": 3
  },
  {
    "id": "ri04.lam.ch08.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R=k[x]/(x^6)\\)에서 \\(J(R)^n=0\\)인 최소 양의 정수 \\(n\\)을 구하라.",
    "why": "\\(J(R)=(x)\\)이고 \\(x^5\\ne0\\), \\(x^6=0\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ri04.lam.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=M_3(k)\\times k\\)에서 서로 동형이 아닌 단순 좌가군의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "각 단순 Artin 인자가 하나의 동형류를 준다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ri04.lam.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k\\oplus V\\)에서 \\(V\\)는 무한차원 \\(k\\)-벡터공간이고 곱은 \\((a,v)(b,w)=(ab,aw+bv)\\)이다. 옳은 것은?",
    "why": "근기 \\(0\\oplus V\\)의 제곱은 0이고 잉여환은 체이므로 완전이다. 무한차원 부분공간의 엄격한 내림 사슬은 아이디얼 사슬이므로 Artin 환은 아니다.",
    "choices": [
      "반국소가 아니다",
      "완전이지만 Artin 환은 아니다",
      "반완전이지만 완전은 아니다",
      "반단순이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ri04.lam.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\prod_{n\\ge1} k\\)에서 \\(k\\)는 체이다. 옳은 것은?",
    "why": "좌표 사영의 핵은 극대 아이디얼이고 그 교집합은 0이다. 극대 아이디얼이 무한히 많으므로 반국소가 아니며 반완전도 아니다.",
    "choices": [
      "근기가 영이 아니므로 반완전이 아니다",
      "근기가 영이므로 완전이다",
      "근기는 영이지만 반완전이 아니다",
      "국소환이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ri04.lam.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x]/(x^5)\\times k[y]/(y^3)\\)에서 \\(M=R/J(R)^2\\)의 사영 덮개 \\(P\\to M\\)의 핵의 \\(k\\)-차원을 구하라. 답은 정수로 입력하라.",
    "why": "자연 사상 \\(R\\to M\\)은 사영 가군에서 출발하며 핵 \\(J(R)^2\\)는 작은 부분가군이므로 사영 덮개이다. 핵의 차원은 \\(3+1=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ri04.lam.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "가환 Noether 환이 반완전이고 모든 소 아이디얼이 극대이면 완전환이다.",
    "why": "가환 Noether 환의 Krull 차원이 0이면 Artin 환이다. 따라서 근기는 멱영이고 환은 완전이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("lam1",8,["ri04.lam.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ri04.lam.ch07.q01",
  "ri04.lam.ch07.q02",
  "ri04.lam.ch07.q03",
  "ri04.lam.ch07.q04",
  "ri04.lam.ch07.q05",
  "ri04.lam.ch07.q06",
  "ri04.lam.ch07.q07",
  "ri04.lam.ch07.q08",
  "ri04.lam.ch07.q09",
  "ri04.lam.ch08.q01",
  "ri04.lam.ch08.q02",
  "ri04.lam.ch08.q03",
  "ri04.lam.ch08.q04",
  "ri04.lam.ch08.q05",
  "ri04.lam.ch08.q06",
  "ri04.lam.ch08.q07",
  "ri04.lam.ch08.q08",
  "ri04.lam.ch08.q09"
] });
