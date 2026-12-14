// Original bilingual chapter battles for milne-ft.
'use strict';
MA.challenge.registerTopic("fi03.milne.ch07",[
  {
    "id": "fi03.milne.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Galois 확대 \\(L/K\\)의 군을 \\(G=\\operatorname{Gal}(L/K)\\)라 하자. 유한 Galois 부분확대 \\(E/K\\)에 대응하는 항등원의 기본 열린 근방은?",
    "why": "제한 사상의 핵은 \\(E\\)를 점별로 고정하는 군이다.",
    "choices": [
      "\\(G\\setminus\\operatorname{Gal}(L/E)\\)",
      "\\(\\operatorname{Gal}(L/E)\\)",
      "\\(\\varnothing\\)",
      "\\(\\operatorname{Gal}(E/K)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi03.milne.ch07.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(L/K\\)가 무한 Galois 확대이고 중간체 \\(E\\)의 차수가 \\([E:K]=15\\)이다. \\(G=\\operatorname{Gal}(L/K)\\)라 할 때 \\([G:\\operatorname{Gal}(L/E)]\\)를 구하라. 답은 정수로 입력하라.",
    "why": "유한 중간체에 대한 지수는 확대 차수와 같다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  },
  {
    "id": "fi03.milne.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가법 위상군 \\(G=\\mathbb Z_2\\)에서 \\(H=8\\mathbb Z_2\\)의 몫군은?",
    "why": "8을 법으로 하는 축소 사상의 핵이 H이다.",
    "choices": [
      "\\(C_2\\)",
      "\\(C_4\\)",
      "\\(C_8\\)",
      "\\(C_{16}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi03.milne.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Krull 위상을 갖는 Galois 군의 모든 열린 부분군은 닫혀 있다.",
    "why": "여집합은 나머지 열린 잉여류들의 합집합이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fi03.milne.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=\\prod_{n\\ge1}C_2\\)에 곱 위상을 준다. 유한 지지 원소들의 부분군 \\(H\\)의 폐포는?",
    "why": "기본 열린 집합은 유한 좌표만 제한하므로 유한 지지 원소를 포함한다.",
    "choices": [
      "\\(\\{1\\}\\)",
      "\\(C_2\\times\\{1\\}\\times\\cdots\\)",
      "\\(H\\)",
      "\\(G\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fi03.milne.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(L=\\bigcup_{n\\ge1}\\mathbb F_{3^{n!}}\\)이고 \\(G=\\operatorname{Gal}(L/\\mathbb F_3)\\)이다. Frobenius를 \\(F\\)라 할 때 \\(\\langle F^{12},F^{18}\\rangle\\)의 폐포의 고정체 차수를 구하라. 답은 정수로 입력하라.",
    "why": "최대공약수는 6이므로 생성군은 \\(\\langle F^6\\rangle\\)이다. 고정 원소는 \\(x^{3^6}=x\\)의 근이며 폐포를 취해도 고정체는 같다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "fi03.milne.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "무한 Galois 확대 \\(L/K\\)의 Krull 군을 가법군 \\(\\widehat{\\mathbb Z}^{\\,2}\\)와 동일시하자. 닫힌 부분군 \\(H=\\{(t,0):t\\in\\widehat{\\mathbb Z}\\}\\), \\(J=\\{(t,3t):t\\in\\widehat{\\mathbb Z}\\}\\)에 대해 \\(E=L^H\\), \\(D=L^J\\)라 하자. 순서쌍 \\(([E\\cap D:K],ED)\\)는?",
    "why": "합 \\(H+J=\\widehat{\\mathbb Z}\\times3\\widehat{\\mathbb Z}\\)는 닫혀 있고 지수가 3이므로 교집합체의 차수는 3이다. \\(3t=0\\)이면 \\(t=0\\)이어서 \\(H\\cap J=\\{0\\}\\)이고 합성체는 \\(L\\)이다.",
    "choices": [
      "\\((1,L)\\)",
      "\\((3,E)\\)",
      "\\((3,L)\\)",
      "\\((9,L)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi03.milne.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "무한 Galois 확대의 군이 \\(G=\\mathbb Z_2\\times\\mathbb Z_3\\)와 위상적으로 동형이다. \\(H=4\\mathbb Z_2\\times9\\mathbb Z_3\\), \\(J=8\\mathbb Z_2\\times3\\mathbb Z_3\\)일 때 두 고정체의 합성체의 기저체 위 차수는? 답은 정수로 입력하라.",
    "why": "합성체에 대응하는 교집합은 \\(8\\mathbb Z_2\\times9\\mathbb Z_3\\)이고 지수는 \\(8\\cdot9=72\\)이다.",
    "written": {
      "type": "integer",
      "expected": "72"
    }
  },
  {
    "id": "fi03.milne.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "무한 Galois 확대 \\(L/K\\)의 Krull 군을 \\(S_4\\times\\widehat{\\mathbb Z}\\)와 동일시하자. \\(H=\\langle(12)(34)\\rangle\\times3\\widehat{\\mathbb Z}\\)라 할 때, 고정체 \\(L^H\\)의 \\(K\\)-자동사상은 몇 개 존재하는가?",
    "why": "위수 2인 부분군의 정규화군은 생성원의 중심화군이며, 두 쌍을 바꾸거나 각 쌍 안에서 교환할 수 있어 그 위수는 \\(2^2\\cdot2=8\\)이다. 고정체의 자동사상군은 \\(N_G(H)/H\\)이므로 위수는 \\((8/2)\\cdot3=12\\)이다.",
    "choices": [
      "\\(6\\)",
      "\\(12\\)",
      "\\(24\\)",
      "\\(36\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("milne-ft",7,["fi03.milne.ch07"]);
MA.challenge.registerTopic("fi03.milne.ch08",[
  {
    "id": "fi03.milne.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Q\\) 위 유한 에탈 대수인 것은?",
    "why": "유한 분리 체 확대들의 곱은 에탈이다. 다른 보기에는 영이 아닌 멱영원이 있다.",
    "choices": [
      "\\(\\mathbb Q\\times\\mathbb Q(\\sqrt2)\\)",
      "\\(\\mathbb Q[x]/(x^2)\\)",
      "\\(\\mathbb Q[x]/((x-1)^3)\\)",
      "\\(\\mathbb Q[x,y]/(x^2,y^2)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fi03.milne.ch08.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=\\mathbb F_5\\times\\mathbb F_{25}\\times\\mathbb F_{125}\\)의 \\(\\mathbb F_5\\)-벡터공간 차원은? 답은 정수로 입력하라.",
    "why": "각 인자의 차원을 더하면 \\(1+2+3=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "fi03.milne.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 에탈 \\(K\\)-대수 \\(A\\)에 대응하는 유한 Galois 집합 \\(X=\\operatorname{Hom}_K(A,K_s)\\)이 공집합이 아니고 추이적이다. A의 구조는?",
    "why": "궤도 하나마다 분리 체 인자 하나가 대응한다.",
    "choices": [
      "\\(K\\times K\\)",
      "A finite separable field extension of K",
      "\\(K[x]/(x^2)\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi03.milne.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 에탈 \\(K\\)-대수의 곱은 대응하는 Galois 집합의 서로소 합집합에 대응한다.",
    "why": "체로 가는 단위원 보존 준동형은 정확히 한 곱 인자를 선택한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fi03.milne.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_7\\) 위 에탈 대수에 대응하는 집합에서 Frobenius의 순환 길이가 2와 4이다. 대수는?",
    "why": "길이 d의 궤도는 차수 d의 유한체에 대응한다.",
    "choices": [
      "\\(\\mathbb F_{7^6}\\)",
      "\\(\\mathbb F_{7^3}\\times\\mathbb F_{7^3}\\)",
      "\\(\\mathbb F_7\\times\\mathbb F_{7^5}\\)",
      "\\(\\mathbb F_{7^2}\\times\\mathbb F_{7^4}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fi03.milne.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb F_{2^6}\\otimes_{\\mathbb F_2}\\mathbb F_{2^9}\\)의 체 인자 개수를 구하라. 답은 정수로 입력하라.",
    "why": "대각 Frobenius 작용의 궤도 길이는 \\(\\operatorname{lcm}(6,9)=18\\)이다. 따라서 궤도는 \\(54/18=3\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "fi03.milne.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(L/K\\)가 군 \\(S_3\\)인 유한 Galois 확대이고 \\(E=L^{\\langle(12)\\rangle}\\)이다. \\(E\\otimes_K E\\)의 K-대수 구조는?",
    "why": "세 점의 순서쌍에 대한 대각 작용은 같은 점의 쌍과 서로 다른 점의 쌍으로 나뉜다. 안정자는 각각 위수 2와 1이므로 E와 L이 대응한다.",
    "choices": [
      "\\(E^3\\)",
      "\\(L\\)",
      "\\(E\\times L\\)",
      "\\(K^9\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi03.milne.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\mathbb F_{11^2}\\times\\mathbb F_{11^2}\\times\\mathbb F_{11^3}\\)의 \\(\\mathbb F_{11}\\)-대수 자동사상 개수를 구하라. 답은 정수로 입력하라.",
    "why": "두 이차 인자를 교환할 수 있고 각 인자에서 독립적으로 Frobenius 거듭제곱을 선택한다. 따라서 \\(2!\\cdot2^2\\cdot3=24\\)이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "fi03.milne.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=\\mathbb F_3(t)\\), \\(A=K[x]/((x^3-t)(x^2+1))\\)라 하자. \\(K\\)-대수의 곱 분해에서 \\(A\\)의 최대 유한 에탈 직접 인자는 어느 것인가?",
    "why": "\\(x^3-t\\)는 순수 비분리 기약인자이고 \\(x^2+1\\)은 분리 기약인자이다. 중국인의 나머지 정리로 두 체의 곱으로 분해되며, 그중 두 번째 체만 에탈이다.",
    "choices": [
      "\\(A\\)",
      "\\(K[x]/(x^2+1)\\)",
      "\\(K[x]/(x^3-t)\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("milne-ft",8,["fi03.milne.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fi03.milne.ch07.q01",
  "fi03.milne.ch07.q02",
  "fi03.milne.ch07.q03",
  "fi03.milne.ch07.q04",
  "fi03.milne.ch07.q05",
  "fi03.milne.ch07.q06",
  "fi03.milne.ch07.q07",
  "fi03.milne.ch07.q08",
  "fi03.milne.ch07.q09",
  "fi03.milne.ch08.q01",
  "fi03.milne.ch08.q02",
  "fi03.milne.ch08.q03",
  "fi03.milne.ch08.q04",
  "fi03.milne.ch08.q05",
  "fi03.milne.ch08.q06",
  "fi03.milne.ch08.q07",
  "fi03.milne.ch08.q08",
  "fi03.milne.ch08.q09"
] });
