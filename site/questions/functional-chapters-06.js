// Original bilingual chapter battles for conway-fa.
'use strict';
MA.challenge.registerTopic("fa06.conway.ch10",[
  {
    "id": "fa06.conway.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(H\\oplus H\\)에 힐베르트 직합 노름을 준다. 닫힌 연산자 \\(T:D(T)\\subset H\\to H\\)에 대하여 \\(x\\mapsto(x,Tx)\\)가 정의역에 유도하는 노름은?",
    "why": "그래프를 \\(H\\oplus H\\)의 부분공간으로 보면 그 노름은 \\(\\sqrt{\\|x\\|^2+\\|Tx\\|^2}\\)이다.",
    "choices": [
      "\\(\\|Tx\\|\\)",
      "\\(\\sqrt{\\|x\\|^2+\\|Tx\\|^2}\\)",
      "\\(\\|x\\|\\|Tx\\|\\)",
      "\\(\\|x+Tx\\|\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa06.conway.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H=\\ell^2(\\mathbb N)\\)에서 \\(Te_n=ne_n\\)이고 정의역은 유한 지지 수열이다. 폐포의 정의역은?",
    "why": "좌표별 극한으로 필요조건을 얻고, 절단 수열이 그래프 노름에서 수렴하므로 충분하다.",
    "choices": [
      "\\(H\\)",
      "\\(c_{00}\\)",
      "\\(\\{x\\in H:\\sum n^2|x_n|^2<\\infty\\}\\)",
      "\\(\\{x\\in H:\\sum n^4|x_n|^2<\\infty\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa06.conway.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "조밀하게 정의된 연산자 \\(T\\)가 closable일 필요충분조건은?",
    "why": "그래프의 직교여공간은 수반의 그래프로 표현되며, 그래프 폐포에 수직 방향의 비영 벡터가 없는 조건은 \\(D(T^*)\\)의 조밀성과 동치이다.",
    "choices": [
      "\\(D(T^*)\\)가 조밀하다.",
      "\\(T\\)가 단사이다.",
      "\\(T\\)의 치역이 닫혀 있다.",
      "\\(T^*\\)가 유계이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "fa06.conway.ch10.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "최대 정의역을 가진 대각 연산자 \\(Te_n=(n-4)e_n\\), \\(n\\ge1\\), 에 대해 \\(\\dim\\ker T\\)를 구하라. 답은 정수로 입력하라.",
    "why": "네 번째 좌표만 자유롭다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "fa06.conway.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(L^2(0,1)\\)에서 \\(Tf=f\\prime\\), \\(D(T)=H^1(0,1)\\)이다. \\(\\dim\\ker T^*\\)를 구하라. 답은 정수로 입력하라.",
    "why": "모든 \\(L^2\\) 함수는 \\(H^1\\) 원시함수를 가지므로 치역은 전체 공간이다. 따라서 수반의 핵은 영공간이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "fa06.conway.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(c_{00}\\subset\\ell^2\\)에서 \\(Tx=(\\sum_n x_n)e_1\\)로 정의한다. 옳은 것은?",
    "why": "수반 정의역은 \\(y_1=0\\)인 벡터들이다. 또는 처음 \\(N\\)개 좌표가 \\(1/N\\)인 수열은 0으로 수렴하지만 상은 항상 \\(e_1\\)이다.",
    "choices": [
      "닫혀 있다.",
      "닫혀 있지 않지만 closable이다.",
      "수반 정의역은 전체 공간이다.",
      "closable이 아니다."
    ],
    "answerIndex": 3
  },
  {
    "id": "fa06.conway.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(Tf=-if\\prime\\) on \\(L^2(0,1)\\), \\(D(T)=H^1_0(0,1)\\)이다. 옳은 것은?",
    "why": "부분적분으로 대칭이고 수반은 경계조건 없는 \\(H^1\\) 위의 같은 미분식이다. 정의역이 다르므로 자기수반은 아니다.",
    "choices": [
      "자기수반이다.",
      "닫힌 대칭 연산자이나 자기수반은 아니다.",
      "대칭이 아니다.",
      "수반 정의역은 영공간이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "fa06.conway.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(L^2(0,1)\\)에서 \\(Tf=f\\prime\\prime\\), \\(D(T)=\\{f\\in H^2:f(0)=f\\prime(0)=f(1)=f\\prime(1)=0\\}\\)이다. \\(\\dim\\ker T-\\dim\\ker T^*\\)를 구하라. 답은 정수로 입력하라.",
    "why": "핵은 경계조건을 만족하는 일차함수이므로 0이다. 수반의 핵은 분포적으로 이계미분이 0인 모든 일차함수이며, 부분적분으로 모두 수반 정의역에 속한다. 따라서 \\(0-2=-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "fa06.conway.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 조밀 정의 연산자 \\(T\\)와 유계 전역 정의 연산자 \\(B\\)에 대해 \\(T+B\\)는 같은 정의역에서 닫혀 있고 \\((T+B)^*=T^*+B^*\\)이며 수반 정의역도 같다.",
    "why": "그래프 수렴에서 \\(Bx_n\\to Bx\\)를 빼면 닫힘을 얻는다. 수반 정의역을 결정하는 선형 범함수에서 유계항을 빼도 유계성은 변하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("conway-fa",10,["fa06.conway.ch10"]);
MA.challenge.registerTopic("fa06.conway.ch11",[
  {
    "id": "fa06.conway.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Fredholm 연산자 \\(A\\)의 지표 정의는?",
    "why": "지표는 핵의 차원에서 여핵의 차원을 뺀 값이다.",
    "choices": [
      "\\(\\dim\\ker A+\\dim\\operatorname{coker}A\\)",
      "\\(\\dim\\operatorname{coker}A-\\dim\\ker A\\)",
      "\\(\\dim\\ker A-\\dim\\operatorname{coker}A\\)",
      "\\(\\dim\\ker A\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa06.conway.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "무한차원 힐베르트 공간에서 \\(P\\)가 일차원 부분공간 위의 직교사영일 때 \\(I-P\\)에 대한 옳은 설명은?",
    "why": "핵은 \\(P\\)의 상이고, 상은 그 부분공간의 닫힌 직교여공간이다. 따라서 핵과 여핵 모두 차원 \\(1\\)이다.",
    "choices": [
      "지표가 0인 Fredholm 연산자이지만 가역은 아니다.",
      "지표가 1인 Fredholm 연산자이다.",
      "가역이다.",
      "Fredholm 연산자가 아니다."
    ],
    "answerIndex": 0
  },
  {
    "id": "fa06.conway.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유계 Fredholm 연산자 \\(A:H\\to H\\)가 지표 0이고 단사이다. 무엇이 성립하는가?",
    "why": "여핵 차원도 0이고 치역이 닫혀 있으므로 전사이다. 유계 역정리가 적용된다.",
    "choices": [
      "치역이 조밀하지만 닫혀 있지 않다.",
      "핵이 비자명하다.",
      "역이 존재하지만 비유계이다.",
      "유계 역이 존재한다."
    ],
    "answerIndex": 3
  },
  {
    "id": "fa06.conway.ch11.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\ell^2(\\mathbb N;\\mathbb C)\\) 위의 \\(A(x_1,x_2,x_3,\\dots)=(0,0,x_2,x_3,\\dots)\\)의 Fredholm 지표를 구하여라. 답은 정수로 입력하라.",
    "why": "핵은 첫 좌표 직선이고, 상은 처음 두 좌표가 영인 닫힌 부분공간이다. 따라서 지표는 \\(1-2=-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "fa06.conway.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Fredholm 연산자 \\(A\\)의 지표가 4이고 수반의 핵 차원이 2이다. \\(\\dim\\ker A\\)는? 답은 정수로 입력하라.",
    "why": "닫힌 치역의 여차원은 수반 핵 차원과 같으므로 \\(4+2=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "fa06.conway.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(Ae_n=e_n/n\\) on \\(\\ell^2(\\mathbb N)\\), \\(n\\ge1\\). 옳은 것은?",
    "why": "핵과 수반 핵은 0이지만 치역은 닫혀 있지 않다. 실제로 \\((1/n)_n\\)은 치역의 폐포에 있으나 원상은 제곱합 가능하지 않다.",
    "choices": [
      "Fredholm이고 지표 0이다.",
      "치역이 조밀하지만 닫혀 있지 않아 Fredholm이 아니다.",
      "치역은 닫혀 있고 여차원 1이다.",
      "핵은 무한차원이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "fa06.conway.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S\\)가 \\(\\ell^2\\)의 오른쪽 이동이고 \\(K\\)가 임의의 콤팩트 연산자이다. \\(S^*+K\\)에 대해 반드시 성립하는 것은?",
    "why": "\\(S^*\\)는 전사이고 핵 차원이 1이다. 콤팩트 섭동 후에도 지표 1이므로 핵 차원은 적어도 1이다.",
    "choices": [
      "항상 전사이다.",
      "항상 핵 차원이 정확히 1이다.",
      "단사일 수 없다.",
      "항상 가역이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "fa06.conway.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Fredholm 연산자 \\(A,B\\)가 각각 \\(\\dim\\ker A=2\\), \\(\\dim\\operatorname{coker}A=5\\), \\(\\dim\\ker B=4\\), \\(\\dim\\operatorname{coker}B=1\\)을 만족한다. 콤팩트 \\(K\\)에 대해 \\(\\dim\\ker(AB+K)=7\\)이면 여핵 차원은? 답은 정수로 입력하라.",
    "why": "곱의 지표 가법성과 콤팩트 섭동 불변성으로 지표는 \\((2-5)+(4-1)=0\\)이다. 따라서 여핵 차원은 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "fa06.conway.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "무한차원 힐베르트 공간에서 유계 연산자 \\(A,B\\)의 곱 \\(AB\\)가 Fredholm이면 두 인자도 반드시 Fredholm이다.",
    "why": "\\(\\ell^2\\)에서 \\(Be_n=e_{2n}\\), \\(A=B^*\\)로 두면 \\(AB=I\\)이다. 그러나 \\(B\\)의 여핵과 \\(A\\)의 핵은 홀수 좌표 공간으로 무한차원이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("conway-fa",11,["fa06.conway.ch11"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fa06.conway.ch10.q01",
  "fa06.conway.ch10.q02",
  "fa06.conway.ch10.q03",
  "fa06.conway.ch10.q04",
  "fa06.conway.ch10.q05",
  "fa06.conway.ch10.q06",
  "fa06.conway.ch10.q07",
  "fa06.conway.ch10.q08",
  "fa06.conway.ch10.q09",
  "fa06.conway.ch11.q01",
  "fa06.conway.ch11.q02",
  "fa06.conway.ch11.q03",
  "fa06.conway.ch11.q04",
  "fa06.conway.ch11.q05",
  "fa06.conway.ch11.q06",
  "fa06.conway.ch11.q07",
  "fa06.conway.ch11.q08",
  "fa06.conway.ch11.q09"
] });
