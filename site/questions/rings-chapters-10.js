// Original bilingual chapter battles for farb-dennis.
'use strict';
MA.challenge.registerTopic("rg10.farb.ch03",[
  {
    "id": "rg10.farb.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(F\\) 위의 \\(M_3(F)\\)의 중심은?",
    "why": "모든 행렬 단위와 가환하는 행렬은 스칼라 행렬이다.",
    "choices": [
      "대각행렬 전체",
      "\\(FI_3\\)",
      "상삼각행렬 전체",
      "영공간"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg10.farb.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "중심 단순 \\(F\\)-대수 \\(A\\)의 차원이 36이면 차수(degree)는?",
    "why": "차수는 \\(\\sqrt{\\dim_F A}=6\\)이다.",
    "choices": [
      "3",
      "4",
      "6",
      "36"
    ],
    "answerIndex": 2
  },
  {
    "id": "rg10.farb.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한차원 중심 단순 \\(F\\)-대수 \\(A\\)와 체 확장 \\(K/F\\)에 대해 항상 성립하는 것은?",
    "why": "중심 단순성은 임의의 체 확장 아래 보존된다. 분해성은 보장되지 않는다.",
    "choices": [
      "\\(A\\otimes_F K\\)는 중심 단순이다.",
      "항상 분해된다.",
      "항상 나눗셈 대수이다.",
      "차수가 증가한다."
    ],
    "answerIndex": 0
  },
  {
    "id": "rg10.farb.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "중심 나눗셈 \\(F\\)-대수 \\(D\\)의 차원이 9이다. \\(M_4(D)\\)의 \\(F\\)-차원을 구하라. 답은 정수로 입력하라.",
    "why": "16개의 성분이 각각 9차원이므로 \\(16\\cdot9=144\\)이다.",
    "written": {
      "type": "integer",
      "expected": "144"
    }
  },
  {
    "id": "rg10.farb.ch03.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한차원 중심 단순 대수는 반드시 나눗셈 대수이다.",
    "why": "\\(M_2(F)\\)는 중심 단순이지만 영이 아닌 특이행렬을 갖는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg10.farb.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=M_3(D)\\)이고 \\(D\\)는 차수 2인 중심 나눗셈 대수이다. \\(A\\)의 최소 비영 좌아이디얼의 \\(F\\)-차원은?",
    "why": "한 열만 남긴 좌아이디얼은 단순 좌가군 \\(D^3\\)과 동형이다. 모든 최소 좌아이디얼은 이와 동형이므로 차원은 \\(3\\cdot4=12\\)이다.",
    "choices": [
      "4",
      "6",
      "9",
      "12"
    ],
    "answerIndex": 3
  },
  {
    "id": "rg10.farb.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A\\)가 차수 6인 중심 단순 \\(F\\)-대수이고 5차 체 확장 \\(K/F\\)에서 분해된다. 반드시 성립하는 것은?",
    "why": "지표는 대수의 차수와 유한 분해체의 차수를 모두 나눈다. 따라서 \\(\\operatorname{ind}(A)\\mid\\gcd(6,5)=1\\)이다.",
    "choices": [
      "\\(A\\)는 나눗셈 대수이다.",
      "\\(A\\cong M_6(F)\\)",
      "\\(\\operatorname{ind}(A)=5\\)",
      "\\(Z(A)=K\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg10.farb.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "차수 12인 중심 단순 대수 \\(A\\)에 4차 분리 체 확장 \\(L/F\\)가 단위원을 보존하며 매장된다. 중심화 대수 \\(C_A(L)\\)의 \\(L\\)-차원을 구하라. 답은 정수로 입력하라.",
    "why": "이중 중심화 정리에 의해 \\(\\dim_F C_A(L)=144/4=36\\)이다. 다시 4로 나누면 \\(\\dim_L C_A(L)=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "rg10.farb.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(D\\)를 차수가 \\(3\\)인 중심 나눗셈 \\(F\\)-대수, \\(A=M_4(D)\\)를 행렬 대수라 하자. 멱등원 \\(e\\in A\\)가 \\(\\dim_F eA=72\\)를 만족할 때 \\(\\dim_F eAe\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(e\\)의 상과 핵의 직합 분해를 이용하면 \\(D\\) 위에서 \\(e\\)를 대각화할 수 있다. \\(D\\)-랭크가 \\(r\\)이면 \\(eA\\)는 \\(r\\)개의 행으로 이루어지므로 \\(72=4r\\cdot9\\), 즉 \\(r=2\\)이다. 모서리 대수는 \\(M_2(D)\\)이므로 차원은 \\(4\\cdot9=36\\)이다.",
    "written": {
      "type": "integer",
      "expected": "36"
    }
  }
]);
MA.challenge.assignTopics("farb-dennis",3,["rg10.farb.ch03"]);
MA.challenge.registerTopic("rg10.farb.ch04",[
  {
    "id": "rg10.farb.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Brauer 군 \\(\\operatorname{Br}(F)\\)의 덧셈은 어떤 연산으로 정의되는가?",
    "why": "대표 중심 단순 대수의 텐서곱으로 정의된다.",
    "choices": [
      "직합",
      "교집합",
      "체 위의 텐서곱",
      "반대 대수"
    ],
    "answerIndex": 2
  },
  {
    "id": "rg10.farb.ch04.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Brauer 군에서 위수가 \\(4\\)인 원소 \\([A]\\)의 역원은?",
    "why": "\\(A\\otimes_F A^{\\mathrm{op}}\\cong\\operatorname{End}_F(A)\\)는 분해된다.",
    "choices": [
      "\\([A^{\\mathrm{op}}]\\)",
      "\\([M_2(A)]\\)",
      "\\([F]\\)",
      "\\([A\\otimes_F A]\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rg10.farb.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([D]\\)의 위수가 7인 중심 나눗셈 \\(F\\)-대수 \\(D\\)에 대해 \\([M_5(D)]\\)와 같은 Brauer 류는?",
    "why": "행렬 크기는 Brauer 류에 영향을 주지 않는다.",
    "choices": [
      "\\(5[D]\\)",
      "\\(0\\) (항상)",
      "\\(6[D]\\)",
      "\\([D]\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "rg10.farb.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Brauer 류 \\(\\alpha\\)의 위수가 12이다. \\(8\\alpha\\)의 위수를 구하라. 답은 정수로 입력하라.",
    "why": "순환군에서 위수는 \\(12/\\gcd(12,8)=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "rg10.farb.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 중심 단순 \\(F\\)-대수가 같은 Brauer 류에 속하면 반드시 \\(F\\)-대수로서 동형이다.",
    "why": "\\(F\\)와 \\(M_2(F)\\)는 같은 류이지만 차원이 다르다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg10.farb.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\alpha\\in\\operatorname{Br}(F)\\)의 위수가 \\(6\\)이고 \\(K/F\\)는 분리 이차 확대라 하자. 제한–쌍대제한 항등식과 위수 조건으로 배제되지 않는 제한류 \\(\\alpha_K\\)의 위수 후보 전체는?",
    "why": "위수 \\(m\\)은 6을 나누고, 쌍대제한을 적용하면 \\(2m\\alpha=0\\)이므로 3의 배수이다. 따라서 3 또는 6이다.",
    "choices": [
      "\\(\\{1,2\\}\\)",
      "\\(\\{3,6\\}\\)",
      "\\(\\{2,3\\}\\)",
      "\\(\\{6\\}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg10.farb.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\alpha,\\beta\\in\\operatorname{Br}(F)\\)의 위수가 각각 4와 9이다. \\(\\alpha+\\beta\\)의 위수는?",
    "why": "두 생성 순환부분군의 교집합은 자명하다. 따라서 합을 소멸시키는 정수는 4와 9의 공배수여야 하며 최소 양수는 36이다.",
    "choices": [
      "9",
      "13",
      "36",
      "4"
    ],
    "answerIndex": 2
  },
  {
    "id": "rg10.farb.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "중심 단순 \\(F\\)-대수 \\(A\\)의 차수는 10이고 Brauer 류의 위수는 5이다. \\(A\\cong M_r(D)\\)에서 \\(D\\)가 중심 나눗셈 대수일 때 \\(r\\)을 구하라. 답은 정수로 입력하라.",
    "why": "지수와 지표는 같은 소인수를 가지며 지수는 지표를 나눈다. 지표는 10을 나누므로 5이다. 따라서 \\(r=10/5=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "rg10.farb.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb H\\)를 실수 Hamilton 사원수 대수라 하자. \\(\\mathbb H^{\\otimes_{\\mathbb R}3}\\cong M_r(D)\\)에서 \\(D\\)가 실수 중심 나눗셈 대수일 때 \\(r\\)을 구하라. 답은 정수로 입력하라.",
    "why": "켤레 연산으로 \\(\\mathbb H\\cong\\mathbb H^{\\mathrm{op}}\\)이고 \\(\\mathbb H\\)는 비분해이므로 그 류의 위수는 2이다. 세제곱의 류는 다시 \\([\\mathbb H]\\)이고 차수는 8이다. 따라서 \\(D\\cong\\mathbb H\\), \\(r=8/2=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("farb-dennis",4,["rg10.farb.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rg10.farb.ch03.q01",
  "rg10.farb.ch03.q02",
  "rg10.farb.ch03.q03",
  "rg10.farb.ch03.q04",
  "rg10.farb.ch03.q05",
  "rg10.farb.ch03.q06",
  "rg10.farb.ch03.q07",
  "rg10.farb.ch03.q08",
  "rg10.farb.ch03.q09",
  "rg10.farb.ch04.q01",
  "rg10.farb.ch04.q02",
  "rg10.farb.ch04.q03",
  "rg10.farb.ch04.q04",
  "rg10.farb.ch04.q05",
  "rg10.farb.ch04.q06",
  "rg10.farb.ch04.q07",
  "rg10.farb.ch04.q08",
  "rg10.farb.ch04.q09"
] });
