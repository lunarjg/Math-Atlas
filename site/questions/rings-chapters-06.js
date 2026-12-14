// Original bilingual chapter battles for lam2.
'use strict';
MA.challenge.registerTopic("rg06.lam2.ch03",[
  {
    "id": "rg06.lam2.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "오른쪽 \\(R\\)-가군 \\(R_R\\)의 자기준동형은 무엇으로 주어지는가?",
    "why": "\\(f(r)=f(1)r\\)이므로 왼쪽 곱셈이다.",
    "choices": [
      "오른쪽 곱셈",
      "왼쪽 곱셈",
      "환의 자기동형만",
      "중심 원소에 의한 곱셈만"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg06.lam2.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(P\\)가 사영 가군이고 \\(M\\twoheadrightarrow P\\)가 전사이면 무엇이 성립하는가?",
    "why": "항등사상을 들어 올리면 절단 사상을 얻는다.",
    "choices": [
      "핵이 영이다",
      "M이 반드시 자유 가군이다",
      "전사가 분할된다",
      "P가 반드시 단순하다"
    ],
    "answerIndex": 2
  },
  {
    "id": "rg06.lam2.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R\\)이 환이고 \\(I\\)가 오른쪽 아이디얼일 때 \\(\\operatorname{Hom}_R(R/I,M)\\)의 원소를 결정하는 자료는? 모든 가군은 오른쪽 가군이다.",
    "why": "\\(1+I\\)의 상 \\(m\\)은 정확히 \\(mI=0\\)을 만족해야 한다.",
    "choices": [
      "\\(mI=0\\)인 원소 \\(m\\)",
      "임의의 부분가군",
      "임의의 원소",
      "가군의 생성원만"
    ],
    "answerIndex": 0
  },
  {
    "id": "rg06.lam2.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\operatorname{Hom}_{\\mathbb Z}(\\mathbb Z/12,\\mathbb Z/18)\\)의 원소 수를 구하라. 답은 정수로 입력하라.",
    "why": "생성원의 상은 12에 의해 소멸되는 원소이며 그 수는 \\(\\gcd(12,18)=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "rg06.lam2.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 단사 가군의 부분가군은 단사 가군이다.",
    "why": "\\(\\mathbb Z\\subset\\mathbb Q\\)에서 유리수 가군은 가분이므로 단사이지만 정수 가군은 가분이 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg06.lam2.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[t]/(t^3)\\), \\(M=R/(t^2)\\)라 하자. \\(M\\to R\\to M\\)으로 분해되는 자기준동형들의 집합은?",
    "why": "첫 사상의 생성원 상은 \\((t)\\)에 속한다. 따라서 합성은 \\(bt\\)의 곱셈이며 모두 실제로 얻어진다.",
    "choices": [
      "항등사상만",
      "영사상만",
      "모든 자기준동형",
      "\\(b\\in k\\)에 대한 \\(bt\\)의 곱셈"
    ],
    "answerIndex": 3
  },
  {
    "id": "rg06.lam2.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R\\)이 체 위의 상삼각 \\(2\\times2\\) 행렬환이다. 오른쪽 가군 \\(e_{11}R\\)의 부분가군 \\(ke_{12}\\)에 대한 포함은 왜 분할되지 않는가?",
    "why": "수축 \\(p\\)가 있다면 \\(p(e_{11})=p(e_{11})e_{11}=0\\)이므로 \\(p(e_{12})=0\\)이 되어 모순이다.",
    "choices": [
      "부분가군이 아니기 때문이다",
      "모든 해당 수축 후보가 생성원을 영으로 보내기 때문이다",
      "원래 가군이 사영이 아니기 때문이다",
      "포함이 단사가 아니기 때문이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg06.lam2.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb F_2[t]/(t^4)\\), \\(M=R/(t^3)\\oplus R/(t)\\)이다. \\(M\\)의 자기동형 개수를 구하라. 답은 정수로 입력하라.",
    "why": "대각 블록의 상수항은 모두 1이어야 한다. 실제로 \\(M/tM\\)에서 유도된 행렬은 하삼각이고 Nakayama 보조정리로 가역성 판정이 가능하다. 첫 대각 블록은 4가지, 둘째는 1가지, 두 비대각 블록은 각각 2가지이므로 16이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "rg06.lam2.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Z\\), \\(A=\\mathbb Z/8\\oplus\\mathbb Z/6\\), \\(B=\\mathbb Z/4\\oplus\\mathbb Z/9\\)이다. \\(A\\to B\\)인 준동형 중 상의 크기가 홀수인 것의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "4차 성분으로의 사상은 영이어야 한다. 8차 성분에서 9차 성분으로의 사상도 영이며, 6차 성분에서 9차 성분으로는 최대공약수에 따라 3가지이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("lam2",3,["rg06.lam2.ch03"]);
MA.challenge.registerTopic("rg06.lam2.ch04",[
  {
    "id": "rg06.lam2.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "오른쪽 Ore 조건을 만족하는 정칙원 집합 \\(S\\)에 대해 어떤 등식이 요구되는가?",
    "why": "각 \\(r\\in R,s\\in S\\)에 대해 \\(rs'=sr'\\)인 공통 오른쪽 배수가 필요하다.",
    "choices": [
      "\\(rs'=sr'\\), \\(s'\\in S,r'\\in R\\)",
      "\\(rs=sr\\)",
      "\\(r\\in S\\)",
      "\\(s+r\\in S\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rg06.lam2.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=M_2(k)\\)에서 모든 정칙원을 역원화한 고전적 몫환은?",
    "why": "특이행렬은 영인자이고 가역행렬은 이미 역원을 가지므로 변화가 없다.",
    "choices": [
      "체 k",
      "영환",
      "\\(M_2(k)\\)",
      "가환 다항식환"
    ],
    "answerIndex": 2
  },
  {
    "id": "rg06.lam2.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R\\)이 오른쪽 Ore 정역이고 \\(Q\\)가 그 오른쪽 분수 나눗셈환일 때 무엇이 성립하는가?",
    "why": "정역의 비영 원소를 역원화하므로 표준 사상은 단사이다.",
    "choices": [
      "Q는 반드시 가환이다",
      "\\(R\\to Q\\)는 단사이다",
      "R은 반드시 체이다",
      "모든 오른쪽 아이디얼은 양쪽 아이디얼이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg06.lam2.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=M_3(\\mathbb Z)\\)에서 비영 정수 스칼라 행렬을 역원화한다. 결과 환의 유리수 벡터공간 차원을 구하라.",
    "why": "공통 분모를 취하면 결과는 \\(M_3(\\mathbb Q)\\)이고 행렬 단위가 기저이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "rg06.lam2.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 비가환 정역에서 비영 원소 집합은 오른쪽 Ore 조건을 만족한다.",
    "why": "자유 결합대수 \\(k\\langle x,y\\rangle\\)에서 \\(xR\\cap yR=0\\)이다. 서로 다른 첫 글자를 가진 단어는 선형독립이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg06.lam2.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x][y;\\sigma]\\), \\(\\sigma(x)=x+1\\), \\(yf=\\sigma(f)y\\)라 하자. \\(S=k[x]\\setminus\\{0\\}\\)를 역원화한 환에서 \\(y x^{-1}\\)은?",
    "why": "\\(yx=(x+1)y\\)의 양변에 적절한 역원을 곱하면 \\((x+1)^{-1}y\\)이다. \\(\\sigma\\)는 분수체로 확장되므로 이 역원화는 존재한다.",
    "choices": [
      "\\(x^{-1}y\\)",
      "\\((x+1)y\\)",
      "\\(xy\\)",
      "\\((x+1)^{-1}y\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "rg06.lam2.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R\\)은 체 위의 상삼각 2차 행렬환이고 \\(e=e_{11}\\)이다. 단위원을 보존하며 \\(e\\)를 역원화하는 보편적 환은?",
    "why": "가역 멱등원은 1이다. 따라서 \\(e_{22}\\)와 \\(e_{12}=e_{12}e_{22}\\)가 사라진다. 좌상단 성분 사상은 이 조건을 만족하며 보편적이다.",
    "choices": [
      "좌상단 성분의 체",
      "우하단 성분의 체 (우하단 사상을 통해)",
      "원래 행렬환",
      "영환"
    ],
    "answerIndex": 0
  },
  {
    "id": "rg06.lam2.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=M_2(\\mathbb Z)\\), \\(S\\)는 비영 정수 스칼라 행렬의 집합이다. \\(A=\\begin{pmatrix}2&4\\\\1&2\\end{pmatrix}\\)에 대해 오른쪽 가군 \\(R/AR\\)을 \\(S\\)에서 국소화한 뒤 얻는 유리수 차원을 구하라.",
    "why": "국소화는 정확하고 \\(Q=M_2(\\mathbb Q)\\)이다. \\(A\\)의 계수는 1이므로 \\(AQ\\)의 각 열은 1차원 공간에 속한다. 따라서 몫의 차원은 \\(4-2=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "rg06.lam2.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Q[x][D;d/dx]\\)에서 \\(Df=fD+f'\\)이라 하자. 영이 아닌 다항식을 가역화하여 얻는 \\(\\mathbb Q(x)[D;d/dx]\\)에서 \\(D^2x^{-2}\\)를 계수가 왼쪽에 있는 표준형으로 쓴다. \\(D^0\\)항은 \\(cx^{-4}\\)이다. 정수 \\(c\\)를 구하라.",
    "why": "국소화된 계수체에서도 \\(Df=fD+f'\\)이므로 \\(D^2f=fD^2+2f' D+f''\\)이다. \\(f=x^{-2}\\)이면 둘째 도함수는 \\(6x^{-4}\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("lam2",4,["rg06.lam2.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rg06.lam2.ch03.q01",
  "rg06.lam2.ch03.q02",
  "rg06.lam2.ch03.q03",
  "rg06.lam2.ch03.q04",
  "rg06.lam2.ch03.q05",
  "rg06.lam2.ch03.q06",
  "rg06.lam2.ch03.q07",
  "rg06.lam2.ch03.q08",
  "rg06.lam2.ch03.q09",
  "rg06.lam2.ch04.q01",
  "rg06.lam2.ch04.q02",
  "rg06.lam2.ch04.q03",
  "rg06.lam2.ch04.q04",
  "rg06.lam2.ch04.q05",
  "rg06.lam2.ch04.q06",
  "rg06.lam2.ch04.q07",
  "rg06.lam2.ch04.q08",
  "rg06.lam2.ch04.q09"
] });
