// Original bilingual chapter battles for swan.
'use strict';
MA.challenge.registerTopic("kt02.swan.ch10",[
  {
    "id": "kt02.swan.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환 국소환 \\(R\\)의 Picard 군은?",
    "why": "가역 가군은 유한 생성 사영이며 국소환 위에서 자유 랭크 1이다.",
    "choices": [
      "자명군",
      "무한 순환군",
      "위수 2인 군",
      "환에 관계없이 비가환군"
    ],
    "answerIndex": 0
  },
  {
    "id": "kt02.swan.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "상수 랭크 3인 유한 생성 사영 가군 \\(P\\)의 determinant는?",
    "why": "최고 외대수 거듭제곱 \\(\\bigwedge^3 P\\)는 가역 가군이다.",
    "choices": [
      "\\(P^{\\otimes 3}\\)",
      "\\(\\bigwedge^2 P\\)",
      "\\(\\bigwedge^3 P\\)",
      "\\(P^*\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt02.swan.ch10.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위에서 \\(P=k^7\\)일 때 \\(\\dim_k\\det P\\)는? 답은 정수로 입력하라.",
    "why": "최고 외대수 거듭제곱의 기저는 전체 기저의 쐐기곱 하나이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "kt02.swan.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\operatorname{Pic}(R)\\cong\\mathbb Z/15\\)이고 가역 가군 \\(L\\)의 류가 6이다. \\(L\\)의 류의 위수는? 답은 정수로 입력하라.",
    "why": "위수는 \\(15/\\gcd(15,6)=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "kt02.swan.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가환환 위의 가역 가군 \\(L\\)의 Picard 역원은?",
    "why": "평가 사상 \\(L\\otimes L^*\\to R\\)은 국소적으로 동형이므로 동형이다.",
    "choices": [
      "\\(L\\oplus L\\)",
      "\\(L^*\\)",
      "\\(R\\oplus L\\)",
      "\\(L\\otimes L\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt02.swan.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "가환환 위의 상수 랭크 2, 3 사영 가군 \\(P,Q\\)에 대해 \\(\\det(P\\otimes Q)\\)는?",
    "why": "국소 기저의 전이행렬에 대해 Kronecker 곱의 determinant 공식은 \\((\\det A)^3(\\det B)^2\\)이다.",
    "choices": [
      "\\(\\det P\\otimes\\det Q\\)",
      "\\((\\det P)^2\\otimes(\\det Q)^3\\)",
      "\\((\\det P)^6\\)",
      "\\((\\det P)^3\\otimes(\\det Q)^2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "kt02.swan.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "가환환 \\(R\\) 위에서 상수 랭크 사영 가군 \\(P\\)가 \\(P\\oplus R^2\\cong R^5\\)를 만족한다. 반드시 성립하는 것은?",
    "why": "랭크는 3이고 직합 determinant 공식으로 \\(\\det P\\cong R\\)이다. 일반 환에서는 자유성이 따르지 않는다.",
    "choices": [
      "\\(\\operatorname{rank}P=3,\\ \\det P\\cong R\\)",
      "\\(P\\cong R^2\\)",
      "\\(\\det P\\not\\cong R\\)",
      "\\(\\operatorname{rank}P=5\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "kt02.swan.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\operatorname{Pic}(R)\\cong\\mathbb Z/12\\)에서 가역 가군 \\(L,M\\)의 류가 각각 2, 3이다. \\(\\det(L^{\\oplus a}\\oplus M^{\\oplus 2})\\cong R\\)인 최소 양의 정수 \\(a\\)는?",
    "why": "직합 determinant의 류는 \\(2a+6\\)이므로 \\(a\\equiv3\\pmod6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "kt02.swan.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=C(\\mathbb{CP}^2,\\mathbb C)\\)이고 \\(P\\)는 표준 복소 선다발 \\(L\\)과 그 쌍대의 직합 \\(L\\oplus L^*\\)의 연속 단면 가군이다. \\(\\det P\\cong R\\)이고 \\(P\\cong R^2\\)이다.",
    "why": "행렬식 다발 \\(L\\otimes L^*\\)는 자명하지만, \\(u=c_1(L)\\)에 대해 \\(c_2(L\\oplus L^*)=-u^2\\ne0\\)이다. 따라서 다발은 자명하지 않으며, Serre–Swan 정리에 따라 단면 가군은 자유롭지 않다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("swan",10,["kt02.swan.ch10"]);
MA.challenge.registerTopic("kt02.swan.ch14",[
  {
    "id": "kt02.swan.ch14.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 위에서 \\(U\\oplus k^4\\cong V\\oplus k^4\\)이고 두 벡터공간이 유한 차원이면?",
    "why": "차원에서 4를 소거하면 두 차원이 같으므로 동형이다.",
    "choices": [
      "반드시 둘 다 영공간이다",
      "\\(U\\cong V\\)",
      "차원이 서로 다르다",
      "동형 여부를 알 수 없다"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt02.swan.ch14.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가환 국소환 위의 유한 생성 사영 가군 \\(P,Q,T\\)가 \\(P\\oplus T\\cong Q\\oplus T\\)를 만족한다. 이유를 포함한 올바른 결론은?",
    "why": "세 가군은 자유이며 잉여체로 기저변환하여 랭크를 소거할 수 있다.",
    "choices": [
      "소거 불가: 국소환은 체가 아니다",
      "소거 가능: 모든 가군이 자유이다",
      "소거 가능: 유한 생성 사영 가군이 자유이다",
      "소거 불가: determinant가 정의되지 않는다"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt02.swan.ch14.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "주 아이디얼 정역 \\(R\\) 위의 유한 생성 사영 가군 \\(P\\)에 대해 \\(P\\oplus R^3\\cong R^{11}\\)이다. \\(a\\)가 영이 아닌 비단원일 때 \\(P/aP\\)의 최소 생성원 수는? 답은 정수로 입력하라.",
    "why": "\\(R\\)이 주 아이디얼 정역이므로 \\(P\\)는 랭크 \\(11-3=8\\)인 자유 가군이고, 따라서 \\(P/aP\\)는 여덟 원소로 생성된다. \\(a\\)를 포함하는 극대 아이디얼로 더 나누면 차원 \\(8\\)인 벡터공간이 되므로 그보다 적게 생성할 수 없다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "kt02.swan.ch14.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Krull 차원이 5인 가환 Noether 환에서 Bass 소거 정리의 표준 조건 \\(r>d\\)를 만족하는 최소 상수 랭크 \\(r\\)은? 답은 정수로 입력하라.",
    "why": "정리의 충분조건은 \\(r>5\\)이므로 최소값은 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "kt02.swan.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가환환 위의 유한 생성 사영 가군 \\(P\\)가 안정 자유라는 정의에 해당하는 것은?",
    "why": "어떤 유한 자유 가군을 더했을 때 자유가 되는 것이 안정 자유의 정의이다.",
    "choices": [
      "\\(P\\otimes P\\cong P\\)",
      "\\(P\\oplus P\\cong P\\)",
      "\\(P\\)가 단순 가군이다",
      "어떤 \\(a,b\\geq0\\)에 대해 \\(P\\oplus R^a\\cong R^b\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "kt02.swan.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "가환 Noether 환 \\(R\\)의 Krull 차원이 3이다. 상수 랭크 4인 유한 생성 사영 가군 \\(P,Q\\)와 유한 생성 사영 가군 \\(T\\)에 대해 \\(P\\oplus T\\cong Q\\oplus T\\)이다. 어떤 논증이 타당한가?",
    "why": "\\(T\\)의 사영 여가군을 양변에 더해 자유 가군을 얻고 Bass 소거 정리를 반복 적용한다.",
    "choices": [
      "여가군을 더한 뒤 Bass 소거를 적용한다",
      "랭크가 같다는 사실만으로 동형이다",
      "모든 사영 가군은 자유이다",
      "안정 동형은 언제나 실제 동형이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "kt02.swan.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=C(S^2,\\mathbb R)\\)이고 \\(P\\)는 접다발의 연속 단면 가군이다. 올바른 설명은?",
    "why": "법선 직선다발은 자명하고 접다발과의 합은 자명 랭크 3 다발이다. 털공 정리로 접다발은 자명하지 않다.",
    "choices": [
      "\\(P\\cong R^2\\)",
      "\\(P\\oplus R\\not\\cong R^3\\)",
      "\\(P\\oplus R\\cong R^3\\)이지만 \\(P\\not\\cong R^2\\)",
      "\\(P\\)는 사영이 아니다"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt02.swan.ch14.q08",
    "language": "ko",
    "difficulty": 2,
    "prompt": "크룰 차원이 \\(2\\)인 가환 뇌터 환에서 랭크 \\(3\\)인 안정 자유 가군 \\(P\\)가 실제로 자유라는 것을 Bass 소거 정리로 확인했다. \\(P\\oplus R^2\\)의 자유 랭크는? 답은 정수로 입력하라.",
    "why": "랭크는 직합에서 더해져 \\(3+2=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "kt02.swan.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "임의의 가환환에서 가역 가군 \\(L\\)이 \\(L\\oplus R^n\\cong R^{n+1}\\)을 만족하면 \\(L\\cong R\\)이다.",
    "why": "양변의 determinant를 취하면 \\(L\\cong R\\)이다. 높은 랭크의 안정 자유 가군과 달리 랭크 1에서는 determinant가 가군 자체이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("swan",14,["kt02.swan.ch14"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "kt02.swan.ch10.q01",
  "kt02.swan.ch10.q02",
  "kt02.swan.ch10.q03",
  "kt02.swan.ch10.q04",
  "kt02.swan.ch10.q05",
  "kt02.swan.ch10.q06",
  "kt02.swan.ch10.q07",
  "kt02.swan.ch10.q08",
  "kt02.swan.ch10.q09",
  "kt02.swan.ch14.q01",
  "kt02.swan.ch14.q02",
  "kt02.swan.ch14.q03",
  "kt02.swan.ch14.q04",
  "kt02.swan.ch14.q05",
  "kt02.swan.ch14.q06",
  "kt02.swan.ch14.q07",
  "kt02.swan.ch14.q08",
  "kt02.swan.ch14.q09"
] });
