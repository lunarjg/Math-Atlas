// Original bilingual chapter battles for axler-ladr.
'use strict';
MA.challenge.registerTopic("la03.axler.ch08",[
  {
    "id": "la03.axler.ch08.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(T\\)의 최소다항식이 \\((z-2)^2(z+1)\\)이다. 어느 다항식이 \\(T\\)를 소멸시키는가?",
    "why": "소멸다항식은 최소다항식의 배수여야 한다.",
    "choices": [
      "\\((z-2)(z+1)\\)",
      "\\((z-2)^3\\)",
      "\\((z-2)^2(z+1)^2\\)",
      "\\((z+1)^3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "la03.axler.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(T\\)가 \\(\\mathbb C^7\\)에서 고윳값 1, 3만 갖고 일반화 고유공간 \\(G_1\\)의 차원이 4이다. \\(G_3\\)의 차원은? 답은 정수로 입력하라.",
    "why": "일반화 고유공간의 직합이 전체 공간이므로 \\(7-4=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "la03.axler.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(T=2I+N\\), \\(N^2=0\\), \\(N\\ne0\\)일 때 \\(T^{-1}\\)은?",
    "why": "곱을 전개하면 \\((2I+N)(I/2-N/4)=I\\)이다.",
    "choices": [
      "\\(I/2+N/4\\)",
      "\\(I/2-N/4\\)",
      "\\(2I-N\\)",
      "\\(I-N/2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "la03.axler.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(10\\)차원 공간의 연산자 \\(N\\)이 \\(N^2=0\\)과 \\(\\operatorname{rank}N=4\\)를 만족한다. \\(\\dim(\\ker N/\\operatorname{im}N)\\)은? 답은 정수로 입력하라.",
    "why": "상이 핵에 포함되고 핵의 차원은 6이므로 답은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "la03.axler.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 유한차원 공간에서 \\(T^3=T\\)이면 \\(T\\)는 대각화 가능하다.",
    "why": "최소다항식은 서로 다른 일차인수의 곱 \\(z(z-1)(z+1)\\)을 나눈다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "la03.axler.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T\\)의 최소다항식이 \\((z-1)^3(z+2)^2\\)이다. \\(P=(T-I)^3\\)의 상은?",
    "why": "\\(G_1\\)에서는 영이고 \\(G_{-2}\\)에서는 \\(T-I\\)가 가역이다.",
    "choices": [
      "\\(G_1\\)",
      "\\(\\ker(T+2I)\\)",
      "\\(V\\)",
      "\\(G_{-2}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "la03.axler.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 유한차원 공간에서 \\(N^4=0\\), \\(\\operatorname{rank}N^2=7\\), \\(\\operatorname{rank}N^3=3\\)이다. \\(W=\\ker N^2\\)라 할 때 대수적 쌍대사상 \\(N^*\\)의 소멸자 \\(W^\\circ\\) 위 제한에 대해 옳은 것은?",
    "why": "\\(W^\\circ=\\operatorname{im}(N^*)^2\\)이고 이 공간은 \\(N^*\\)로 불변이다. 제한의 상은 \\(\\operatorname{im}(N^*)^3\\)이므로 계수는 \\(3\\)이다. 제한을 두 번 적용하면 \\((N^*)^4=0\\)에 의해 영이다.",
    "choices": [
      "계수가 \\(3\\)이고 제곱이 영이다",
      "계수가 \\(4\\)이고 제곱이 영이다",
      "계수가 \\(3\\)이고 제곱이 영이 아니다",
      "계수가 \\(7\\)이고 제곱이 영이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "la03.axler.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T\\)의 최소다항식이 \\((z-2)^4(z+1)^2\\)이다. \\(S=(T-2I)^2(T+I)\\)의 멱영지수(영이 되는 최소 양의 거듭제곱)는? 답은 정수로 입력하라.",
    "why": "\\(S^k=0\\)의 필요충분조건은 \\(2k\\ge4\\), \\(k\\ge2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "la03.axler.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T\\)의 최소다항식이 \\((z-1)^2(z+1)\\)이다. \\(G_1\\) 위에서 항등이고 \\(G_{-1}\\) 위에서 영인 사영은?",
    "why": "\\(p(z)=1-(z-1)^2/4\\)는 \\((z-1)^2\\)를 법으로 1이고 \\(z+1\\)을 법으로 0이다. 다른 보기들은 적어도 한 합동조건을 위반한다.",
    "choices": [
      "\\((T+I)/2\\)",
      "\\((T-I)^2/4\\)",
      "\\((T+I)^2/4\\)",
      "\\(I-(T-I)^2/4\\)"
    ],
    "answerIndex": 3
  }
]);
MA.challenge.assignTopics("axler-ladr",8,["la03.axler.ch08"]);
MA.challenge.registerTopic("la03.axler.ch09",[
  {
    "id": "la03.axler.ch09.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(B((x,y),(u,v))=xu+2yv\\)이다. \\(B\\)는 어떤 형식인가?",
    "why": "각 변수에 선형이고 대칭이며 \\(B((1,0),(1,0))=1\\)이므로 교대형식이 아니다.",
    "choices": [
      "교대 쌍선형형식",
      "대칭 비교대 쌍선형형식",
      "선형이 아닌 형식",
      "영형식"
    ],
    "answerIndex": 1
  },
  {
    "id": "la03.axler.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\dim V=6\\)일 때 \\(\\dim\\bigwedge^3 V\\)는? 답은 정수로 입력하라.",
    "why": "증가하는 세 기저 인덱스의 선택 수는 \\(\\binom63=20\\)이다.",
    "written": {
      "type": "integer",
      "expected": "20"
    }
  },
  {
    "id": "la03.axler.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기저 \\(e_1,e_2,e_3\\)에 대해 \\((e_1+e_2)\\wedge(e_2+e_3)\\)은?",
    "why": "쌍선형성과 \\(e_2\\wedge e_2=0\\)을 적용한다.",
    "choices": [
      "\\(e_1\\wedge e_2+e_1\\wedge e_3+e_2\\wedge e_3\\)",
      "\\(e_1\\wedge e_3\\)",
      "\\(e_1\\wedge e_2-e_2\\wedge e_3\\)",
      "\\(e_1\\wedge e_2+e_2\\wedge e_3\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "la03.axler.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "4차원 공간에서 \\(T\\)의 계수가 3이다. \\(\\bigwedge^2 T\\)의 계수는? 답은 정수로 입력하라.",
    "why": "유도 사상의 상은 \\(\\bigwedge^2(\\operatorname{im}T)\\)이므로 차원은 \\(\\binom32=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "la03.axler.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 4차원 공간에서 모든 \\(\\omega\\in\\bigwedge^2 V\\)는 \\(u\\wedge v\\) 꼴이다.",
    "why": "\\(\\omega=e_1\\wedge e_2+e_3\\wedge e_4\\)이면 \\(\\omega\\wedge\\omega=2e_1\\wedge e_2\\wedge e_3\\wedge e_4\\ne0\\)이지만 분해 가능한 원소의 제곱은 영이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "la03.axler.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T\\)가 3차원 복소 공간에서 가역이고 \\(\\bigwedge^2 T=I\\)이다. 가능한 \\(T\\)는?",
    "why": "최고차 외대수와의 완전 쌍선형 짝짓기으로 \\(\\bigwedge^2 T\\)는 \\(\\det(T)(T^{-1})^*\\)와 대응한다. 따라서 \\(T=\\det(T)I\\)이고 스칼라의 제곱은 1이다.",
    "choices": [
      "\\(I\\)만",
      "\\(\\det T=1\\)인 모든 사상",
      "\\(I,-I\\)",
      "모든 가역 사상"
    ],
    "answerIndex": 2
  },
  {
    "id": "la03.axler.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(5\\)차원 공간 \\(V\\)에서 \\(W\\)는 \\(2\\)차원, \\(L\\)은 \\(1\\)차원이고 \\(W\\cap L=0\\)이다. 몫사상이 유도하는 \\(\\bigwedge^2V\\to\\bigwedge^2(V/W)\\)와 \\(\\bigwedge^2V\\to\\bigwedge^2(V/L)\\)의 두 핵의 교집합은 몇 차원인가? 답은 정수로 입력하라.",
    "why": "\\(W\\)와 \\(L\\)의 기저를 합쳐 \\(V\\)의 기저로 확장한다. 첫 핵은 \\(W\\)의 기저벡터가 포함된 외곱들, 둘째 핵은 \\(L\\)의 기저벡터가 포함된 외곱들로 생성된다. 두 조건을 동시에 만족하는 기저 외곱은 \\(2\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "la03.axler.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T\\)가 복소 4차원 공간의 2차원 부분공간 \\(W\\)를 보존한다. \\(\\det(T|_W)=-2\\), \\(\\det(\\bar T)=3\\)이다. \\(\\det(\\bigwedge^2 T)\\)는?",
    "why": "적응 기저에서 블록 삼각형이므로 \\(\\det T=-6\\)이다. 외제곱의 삼각화 대각성분은 고윳값의 모든 쌍별 곱이므로 각 고윳값은 세 번 등장한다. 답은 \\((-6)^3=-216\\)이다.",
    "choices": [
      "\\(-36\\)",
      "\\(216\\)",
      "\\(-6\\)",
      "\\(-216\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "la03.axler.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(V\\)는 복소 4차원이고 \\(T\\)의 계수는 2이다. \\(\\bigwedge^2 T\\)가 영이 아닌 멱영사상일 필요충분조건은?",
    "why": "외제곱의 상은 1차원인 \\(\\bigwedge^2(\\operatorname{im}T)\\)이다. 그 위의 작용은 \\(\\det(T|_{\\operatorname{im}T})\\)이므로 이 값이 영일 때 정확히 멱영이다.",
    "choices": [
      "\\(\\operatorname{rank}T^2<2\\)이면서 \\(T^2\\ne0\\)이다",
      "\\(\\operatorname{rank}T^2<2\\)",
      "\\(\\operatorname{rank}T^2=2\\)",
      "\\(T\\)가 가역이다"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("axler-ladr",9,["la03.axler.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "la03.axler.ch08.q01",
  "la03.axler.ch08.q02",
  "la03.axler.ch08.q03",
  "la03.axler.ch08.q04",
  "la03.axler.ch08.q05",
  "la03.axler.ch08.q06",
  "la03.axler.ch08.q07",
  "la03.axler.ch08.q08",
  "la03.axler.ch08.q09",
  "la03.axler.ch09.q01",
  "la03.axler.ch09.q02",
  "la03.axler.ch09.q03",
  "la03.axler.ch09.q04",
  "la03.axler.ch09.q05",
  "la03.axler.ch09.q06",
  "la03.axler.ch09.q07",
  "la03.axler.ch09.q08",
  "la03.axler.ch09.q09"
] });
