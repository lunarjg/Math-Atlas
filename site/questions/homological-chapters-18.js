// Original bilingual chapter battles for cartan-eilenberg.
'use strict';
MA.challenge.registerTopic("ha18.cartan.ch09",[
  {
    "id": "ha18.cartan.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위의 결합대수 \\(A\\)에서 항상 성립하는 식은?",
    "why": "결합법칙이 정의에 포함된다. 가환성이나 멱등성은 요구되지 않는다.",
    "choices": [
      "\\(ab=ba\\)",
      "\\(a^2=a\\)",
      "\\((ab)c=a(bc)\\)",
      "\\(ab=0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha18.cartan.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "왼쪽 \\(A\\)-가군 \\(M\\)에 대응하는 대수 준동형의 공역은?",
    "why": "작용 \\(a\\mapsto(m\\mapsto am)\\)은 합성과 곱셈을 보존한다.",
    "choices": [
      "\\(\\operatorname{End}_k(M)\\)",
      "\\(k\\)",
      "\\(M\\)",
      "\\(A^{\\mathrm{op}}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha18.cartan.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=M_2(k)\\)의 중심은?",
    "why": "행렬 단위들과 가환하려면 대각행렬이며 두 대각 성분이 같아야 한다.",
    "choices": [
      "모든 대각행렬",
      "\\(kI_2\\)",
      "모든 상삼각행렬",
      "영공간"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha18.cartan.ch09.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=k[t]/(t^5)\\)의 체 \\(k\\) 위 차원을 구하라. 답은 정수로 입력하라.",
    "why": "\\(1,t,t^2,t^3,t^4\\)의 잉여류가 기저이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ha18.cartan.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 단위원을 가진 결합 \\(k\\)-대수에서 왼쪽 정규표현은 충실하다.",
    "why": "왼쪽 곱셈이 영이면 단위원에 적용하여 \\(a=a1=0\\)을 얻는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha18.cartan.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A\\)를 체 위의 유한차원 단위원 대수라 하자. \\(ab=1\\)이면 반드시 무엇이 성립하는가?",
    "why": "왼쪽 곱셈에 대해 \\(L_aL_b=I\\)이므로 유한차원성에 의해 \\(L_bL_a=I\\)이다. 단위원에 적용한다.",
    "choices": [
      "\\(a=b\\)",
      "\\(a^2=1\\)",
      "\\(b^2=1\\)",
      "\\(ba=1\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha18.cartan.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A\\)가 체 위의 상삼각 \\(2\\times2\\) 행렬 대수이고 \\(e=E_{11}\\)일 때, 왼쪽 아이디얼 \\(Ae\\)에 대한 설명 중 옳은 것은?",
    "why": "\\(Ae=ke\\)이며 \\(A=Ae\\oplus A(1-e)\\)이므로 사영가군이다. 그러나 \\(eE_{12}=E_{12}\\notin Ae\\)이다.",
    "choices": [
      "양쪽 아이디얼이며 자유가군이다.",
      "사영가군이지만 양쪽 아이디얼은 아니다.",
      "차원이 2이다.",
      "왼쪽 아이디얼이 아니다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ha18.cartan.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[x]/(x^6)\\), \\(M=A/(x^4)\\), \\(N=A/(x^2)\\)일 때 \\(\\dim_k\\operatorname{Hom}_A(N,M)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "준동형은 \\(1\\)의 상으로 결정되고 그 상은 \\(x^2\\)에 의해 소멸되어야 한다. 가능한 상은 \\(x^2,x^3\\)의 선형결합이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ha18.cartan.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=M_3(k)\\)이고 \\(M=k^3\\)은 표준 왼쪽 가군이다. \\(\\dim_k\\operatorname{End}_A(M\\oplus M\\oplus M)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "행렬 단위들과 가환하는 선형사상은 스칼라뿐이다. 따라서 세 복사본 사이의 아홉 블록 각각에 스칼라 하나가 대응한다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  }
]);
MA.challenge.assignTopics("cartan-eilenberg",9,["ha18.cartan.ch09"]);
MA.challenge.registerTopic("ha18.cartan.ch10",[
  {
    "id": "ha18.cartan.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=\\mathbb F_3[s]/(s^2-1)\\)에서 \\(\\mathbb F_3\\)-대수 증강 \\(A\\to\\mathbb F_3\\)은 몇 개인가?",
    "why": "\\(s\\)의 상은 제곱이 1인 원소여야 한다. \\(\\mathbb F_3\\)에서 그러한 원소는 1과 \\(-1\\)뿐이며 모두 증강을 정의한다.",
    "choices": [
      "2",
      "0",
      "1",
      "3"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha18.cartan.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "증대사상 \\(\\varepsilon\\)으로 정의되는 자명한 왼쪽 가군 \\(k\\)의 작용은?",
    "why": "스칼라 작용을 증대사상을 따라 당겨오면 \\(a\\cdot c=\\varepsilon(a)c\\)이다.",
    "choices": [
      "\\(a\\cdot c=0\\)",
      "\\(a\\cdot c=c\\)",
      "\\(a\\cdot c=\\varepsilon(a)c\\)",
      "\\(a\\cdot c=\\varepsilon(a)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha18.cartan.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "군대수 \\(kG\\)의 표준 증대사상은 각 군 원소 \\(g\\)를 어디로 보내는가?",
    "why": "표준 증대는 계수의 합을 취하므로 각 기저 원소의 상은 \\(1\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(1\\)",
      "\\(-1\\)",
      "\\(g^{-1}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha18.cartan.ch10.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=k[x,y]/(x^2,y^3)\\)에서 두 변수를 영으로 보내는 증대의 핵의 차원을 구하라. 답은 정수로 입력하라.",
    "why": "단항식 기저의 크기는 \\(2\\cdot3=6\\)이고 상수항 하나를 제외한다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ha18.cartan.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k\\times k\\)에서 첫째 사영으로 증강한다. 증강 아이디얼에 속하는 영도 항등원도 아닌 멱등원이 존재한다.",
    "why": "\\((0,1)\\)은 첫째 사영의 핵에 속하며, 영이 아닌 멱등원이지만 \\(A\\)의 항등원은 \\((1,1)\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha18.cartan.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[t]/(t^3)\\)의 증대가 \\(t\\mapsto0\\)일 때 자명한 가군 \\(k\\)에 대한 설명은?",
    "why": "사영이라면 증대가 가군 사상으로 분할된다. 그러나 \\(t\\)에 의해 소멸되는 원소는 \\((t^2)\\)에 속하여 증대값이 영이므로 \\(1\\)의 올림이 될 수 없다.",
    "choices": [
      "자유가군이다.",
      "사영가군이지만 자유가군은 아니다.",
      "증대의 핵과 동형이다.",
      "사영가군이 아니다."
    ],
    "answerIndex": 3
  },
  {
    "id": "ha18.cartan.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군 \\(G\\)와 체 \\(k\\)에 대해 표준 증대 \\(kG\\to k\\)가 왼쪽 가군 사상으로 분할될 필요충분조건은?",
    "why": "분할에서 \\(1\\)의 상은 모든 군 원소에 의해 고정되므로 \\(c\\sum_{g\\in G}g\\) 꼴이다. 증대값이 \\(1\\)이려면 \\(c|G|=1\\)이어야 한다.",
    "choices": [
      "군이 가환일 때에만",
      "\\(|G|\\cdot1_k\\ne0\\)일 때에만",
      "군이 순환군일 때에만",
      "항상"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha18.cartan.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[x,y,z]/(x^2,xy,y^2,z^3)\\)에서 변수들을 영으로 보내는 증대의 핵을 \\(I\\)라 하자. \\(\\dim_k\\operatorname{Tor}_1^A(k,k)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "증대 완전열에 텐서곱을 적용하면 \\(\\operatorname{Tor}_1^A(k,k)\\cong I/I^2\\)이다. 관계식에 일차항이 없으므로 세 변수의 잉여류가 기저이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ha18.cartan.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[s]/(s(s-1)^2)\\)이고 \\(k_0,k_1\\)은 각각 \\(s=0,1\\)에서의 증강으로 주어진 가군이다. \\(\\dim_k\\operatorname{Tor}_2^A(k_0,k_1)\\)는? 답은 정수로 입력하라.",
    "why": "중국인의 나머지 정리로 \\(A\\cong k\\times k[s]/((s-1)^2)\\)이다. \\(k_0\\)는 첫째 인자의 정칙 가군에 해당하고 \\(A\\)의 직합인자이므로 사영이며, 양의 Tor가 소멸한다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  }
]);
MA.challenge.assignTopics("cartan-eilenberg",10,["ha18.cartan.ch10"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ha18.cartan.ch09.q01",
  "ha18.cartan.ch09.q02",
  "ha18.cartan.ch09.q03",
  "ha18.cartan.ch09.q04",
  "ha18.cartan.ch09.q05",
  "ha18.cartan.ch09.q06",
  "ha18.cartan.ch09.q07",
  "ha18.cartan.ch09.q08",
  "ha18.cartan.ch09.q09",
  "ha18.cartan.ch10.q01",
  "ha18.cartan.ch10.q02",
  "ha18.cartan.ch10.q03",
  "ha18.cartan.ch10.q04",
  "ha18.cartan.ch10.q05",
  "ha18.cartan.ch10.q06",
  "ha18.cartan.ch10.q07",
  "ha18.cartan.ch10.q08",
  "ha18.cartan.ch10.q09"
] });
