// Original bilingual chapter battles for altman-kleiman.
'use strict';
MA.challenge.registerTopic("ca10.altman.ch06",[
  {
    "id": "ca10.altman.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 가군의 직접계 \\(\\mathbb Z\\xrightarrow{3}\\mathbb Z\\xrightarrow{3}\\cdots\\)의 직접극한은?",
    "why": "0번 단계의 원소 \\(a\\)를 \\(a\\)에, \\(n\\)번 단계의 원소를 \\(a/3^n\\)에 대응시키면 호환되는 단사 사상들의 합집합이 된다.",
    "choices": [
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Z[1/3]\\)",
      "\\(\\mathbb Z/3\\mathbb Z\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca10.altman.ch06.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "방향집합으로 지표화된 가군 직접계에서 단계 \\(i\\)의 원소가 직접극한에서 0이 되는 필요충분조건은?",
    "why": "직접극한의 동치관계에서 단계 \\(i\\)의 원소와 0이 같은 류라는 것은 어떤 공통 후속 단계 \\(j\\ge i\\)에서 상이 일치한다는 뜻이다.",
    "choices": [
      "처음부터 0이다",
      "모든 전이사상이 단사이다",
      "어떤 \\(j\\ge i\\)에서 전이사상으로 보낸 상이 0이다",
      "모든 이전 단계에서 0이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca10.altman.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A\\)가 가환환이고 \\(I_n\\)이 증가하는 아이디얼 열이다. 자연스러운 몫사상으로 이루어진 직접극한으로 가는 표준 사상 \\(A\\to\\varinjlim_n A/I_n\\)의 핵을 사용해 얻는 몫 표시는?",
    "why": "각 단계의 몫사상은 \\(A/\\bigcup_n I_n\\)으로 호환되며, 극한에서 0이 되는 원소는 정확히 합집합에 속한다.",
    "choices": [
      "\\(A/\\bigcup_n I_n\\)",
      "\\(A/\\bigcap_n I_n\\)",
      "\\(\\bigoplus_n A/I_n\\)",
      "\\(\\prod_n A/I_n\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca10.altman.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위에서 \\(V_n=k^n\\) (\\(n\\ge4\\))이고 전이사상은 처음 네 좌표만 보존하고 나머지를 0으로 보내는 \\(V_n\\to V_{n+1}\\)이다. 직접극한의 차원은? 답은 정수로 입력하라.",
    "why": "처음 네 좌표는 영구히 보존되고 다른 좌표는 다음 단계에서 사라진다. 따라서 극한은 4차원이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ca10.altman.ch06.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "고정된 \\(A\\)-가군 \\(N\\)에 대해 텐서곱 \\(N\\otimes_A-\\)는 필터된 직접극한과 교환한다.",
    "why": "텐서곱은 왼쪽 수반함자이므로 모든 작은 쌍대극한을 보존한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca10.altman.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[x_1,x_2,\\ldots]\\), \\(M=A/(x_1,x_2,\\ldots)\\), \\(N_n=A/(x_1,\\ldots,x_n)\\)이라 하자. 자연사상 \\(\\varinjlim\\operatorname{Hom}_A(M,N_n)\\to\\operatorname{Hom}_A(M,\\varinjlim N_n)\\)은?",
    "why": "각 \\(N_n\\)에서 \\(x_{n+1}\\)은 영인자가 아니므로 모든 준동형은 0이다. 극한은 \\(M\\)이고 항등사상이 존재하므로 전사가 아니다.",
    "choices": [
      "동형",
      "단사이나 전사가 아님",
      "전사이나 단사가 아님",
      "단사도 전사도 아님"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca10.altman.ch06.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "필터된 가환환 직접계 \\(A_i\\)의 극한 \\(A\\)에서 유한 표시 가군 \\(M\\)이 주어졌다. 반드시 성립하는 것은?",
    "why": "유한 표시 행렬의 유한 개 계수를 공통 단계로 올리면 그 단계에서 정의한 여핵의 기저변화가 원래 가군이다.",
    "choices": [
      "모든 단계에서 자유 가군으로 내려간다",
      "전이사상이 모두 단사이다",
      "유일한 단계에서만 정의된다",
      "어떤 단계의 유한 표시 가군의 기저변화이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca10.altman.ch06.q08",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A_n=\\mathbb Z/2^n\\mathbb Z\\) (\\(n\\ge1\\))의 전이사상을 2배 사상으로 둔다(가군으로 취급). 극한 \\(G\\)에서 \\(8g=0\\)인 원소의 개수는? 답은 정수로 입력하라.",
    "why": "각 단계를 \\(\\mathbb Q/\\mathbb Z\\)에 \\(a\\mapsto a/2^n\\)으로 매장한다. 합집합에서 8에 의해 소멸되는 원소는 정확히 \\(j/8\\)의 잉여류 8개이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "ca10.altman.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A_n=k[t]/(t^{2^n})\\), \\(n\\ge1\\), 전이사상은 \\(t\\mapsto t^2\\)이다. 극한 \\(A\\)에서 3번 단계의 \\(t^3\\)의 상을 \\(u\\)라 하자. \\(A\\)의 3번 단계 부분환에서 \\(u\\)의 소멸자 공간의 차원은? 답은 정수로 입력하라.",
    "why": "전이사상은 단항식 기저를 서로 다른 짝수 지수로 보내므로 단사이다. 따라서 3번 단계에서 \\(t^3\\)을 소멸시키는 공간은 \\(t^5,t^6,t^7\\)의 생성공간이며 차원은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("altman-kleiman",6,["ca10.altman.ch06"]);
MA.challenge.registerTopic("ca10.altman.ch15",[
  {
    "id": "ca10.altman.ch15.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(B=k[t^3,t^5]\\subset k[t]\\)에 대한 Noether 정규화 부분환은?",
    "why": "\\(t^3\\)은 초월적이고 \\(t^5\\)는 \\(X^3-(t^3)^5\\)의 근이므로 유한 정수적 확장을 얻는다.",
    "choices": [
      "\\(k\\)",
      "\\(k[t]\\)",
      "\\(k[t^3]\\)",
      "\\(k[t^3,t^5]\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca10.altman.ch15.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(B=k[x,y]/(y^4-x^3-x)\\)를 \\(k[x]\\)-가군으로 볼 때 기저는?",
    "why": "관계식이 \\(y\\)에 관한 4차 일계수 다항식이므로 나눗셈 알고리즘이 차수 4 미만인 유일한 나머지를 준다.",
    "choices": [
      "\\(1,y,y^2,y^3\\)",
      "\\(1,y,y^2\\)",
      "\\(1,x,x^2,x^3\\)",
      "\\(y,y^2,y^3,y^4\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca10.altman.ch15.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k[x]\\to k[x,x^{-1}]\\)에 대한 설명 중 옳은 것은?",
    "why": "\\(x^{-1}\\) 하나가 대수 생성원이지만, 이에 대한 일계수 관계식이 있다면 분모를 제거하여 \\(1\\in(x)\\)를 얻으므로 모순이다.",
    "choices": [
      "유한 가군 확장이다",
      "유한 생성 대수이지만 정수적이지 않다",
      "정수적이지만 유한 생성 대수가 아니다",
      "전사이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca10.altman.ch15.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(k[a,b,c]/(b^2-a,c^3-a)\\)의 Krull 차원은? 답은 정수로 입력하라.",
    "why": "두 일계수 관계식으로 차례로 몫을 취하면 \\(k[a]\\) 위의 양의 유한 계수 자유 가군이 된다. 따라서 정수적 단사 확장이며 차원은 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ca10.altman.ch15.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 확장 \\(K/k\\)에 대해 유한 단사 \\(k\\)-대수 사상 \\(k[z_1,\\ldots,z_d]\\to B\\)의 기저변화 \\(K[z_1,\\ldots,z_d]\\to K\\otimes_k B\\)도 유한 단사이다.",
    "why": "유한 가군 생성원은 기저변화 후에도 생성하고 체 확장의 평탄성은 단사성을 보존한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca10.altman.ch15.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k=\\mathbb F_2\\), \\(B=k[x,y]/(xy(x+y))\\)라 하자. 어느 원소 \\(z\\)가 \\(k[z]\\cong k[T]\\)인 Noether 정규화를 주는가?",
    "why": "세 선형 후보 각각은 한 직선 성분으로 몫을 취하면 0이 된다. 그 직선의 좌표환이 \\(k\\) 위 무한 차원이므로 유한성을 얻을 수 없다. \\(z=x^2+xy+y^2\\)이면 관계식에서 \\(x^3=zx,\\ y^3=zy\\)를 얻어 유한하고, \\(y=0\\)인 직선으로 보내면 \\(z=x^2\\)라서 초월적이다.",
    "choices": [
      "\\(x\\)",
      "\\(y\\)",
      "\\(x+y\\)",
      "\\(x^2+xy+y^2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca10.altman.ch15.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(B=k[x,y]/(xy-1)\\)에서 \\(z=x+y\\)라 하자. 옳은 설명은?",
    "why": "부정원 \\(T\\)에 대해 \\(k[T,X]/(X^2-TX+1)\\to B\\)에서 \\(T\\mapsto x+y,\\ X\\mapsto x\\)이고, 역으로 \\(x\\mapsto X,\\ y\\mapsto T-X\\)이다. 일계수 관계식으로 \\(1,X\\)는 \\(k[T]\\)-기저이므로 정규화 부분환 위 자유 계수는 2이다.",
    "choices": [
      "z는 대수적이다",
      "유한하지 않다",
      "정규화 부분환 위 자유 계수 2이다",
      "정규화 부분환 위 자유 계수 1이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca10.altman.ch15.q08",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(B=k[x,y]/(y^3-x^2y-x)\\)에서 \\(z=x^4\\)로 정규화한다. \\(B\\)의 \\(k[z]\\)-자유 계수는? 답은 정수로 입력하라.",
    "why": "일계수 관계식으로 \\(B\\)는 \\(k[x]\\) 위 계수 3이고, \\(k[x]\\)는 \\(k[x^4]\\) 위 계수 4이다. 기저의 곱으로 계수는 12이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "ca10.altman.ch15.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(B=k[t^4,t^7]\\subset k[t]\\)이고 \\(z=t^4\\)이다. \\(B/zB\\)의 \\(k\\)-차원은? 답은 정수로 입력하라.",
    "why": "모든 단항식은 \\(z^a t^{7b}\\) (\\(a\\ge0,0\\le b<4\\))로 유일하게 표현된다. 네 가지 b의 지수는 4로 나눈 나머지가 달라 자유 기저를 이루므로 몫의 차원은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("altman-kleiman",15,["ca10.altman.ch15"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca10.altman.ch06.q01",
  "ca10.altman.ch06.q02",
  "ca10.altman.ch06.q03",
  "ca10.altman.ch06.q04",
  "ca10.altman.ch06.q05",
  "ca10.altman.ch06.q06",
  "ca10.altman.ch06.q07",
  "ca10.altman.ch06.q08",
  "ca10.altman.ch06.q09",
  "ca10.altman.ch15.q01",
  "ca10.altman.ch15.q02",
  "ca10.altman.ch15.q03",
  "ca10.altman.ch15.q04",
  "ca10.altman.ch15.q05",
  "ca10.altman.ch15.q06",
  "ca10.altman.ch15.q07",
  "ca10.altman.ch15.q08",
  "ca10.altman.ch15.q09"
] });
