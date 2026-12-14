// Original bilingual chapter battles for axler-mira.
'use strict';
MA.challenge.registerTopic("me18.axler.ch10",[
  {
    "id": "me18.axler.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 내적을 갖는 \\(\\mathbb R^2\\)에서 직선 \\(y=x\\) 위로 \\((4,2)\\)를 직교사영한 결과는?",
    "why": "두 좌표의 평균은 3이다.",
    "choices": [
      "\\((4,4)\\)",
      "\\((3,3)\\)",
      "\\((2,2)\\)",
      "\\((1,-1)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "me18.axler.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\ell^2(\\mathbb N)\\)에서 \\(n\\ge1\\)인 표준기저에 대해 \\(Te_n=(-1)^ne_n/n\\)이다. 옳은 것은?",
    "why": "대각 성분이 실수이고 0으로 수렴하므로 자기수반이며 유한 랭크 절단의 연산자 노름 극한이다.",
    "choices": [
      "양의 연산자이다.",
      "등거리사상이다.",
      "콤팩트 자기수반 연산자이다.",
      "유한 랭크이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "me18.axler.ch10.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 유클리드 노름에서 \\(T(x,y)=(3y,0)\\)의 연산자 노름은? 답은 정수로 입력하라.",
    "why": "상계 3은 단위벡터 \\((0,1)\\)에서 달성된다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "me18.axler.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\ell^2(\\mathbb N)\\)의 오른쪽 이동 \\(S(x_1,x_2,\\ldots)=(0,x_1,x_2,\\ldots)\\)의 수반은?",
    "why": "내적의 합에서 지표를 한 칸 옮기면 왼쪽 이동을 얻는다.",
    "choices": [
      "\\((x_2,x_3,\\ldots)\\)",
      "\\((0,x_1,x_2,\\ldots)\\)",
      "\\((x_1,0,0,\\ldots)\\)",
      "\\((-x_1,-x_2,\\ldots)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "me18.axler.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "힐베르트 공간의 모든 유계 멱등 연산자 \\(P^2=P\\)는 직교사영이다.",
    "why": "반례는 \\(P(x,y)=(x+y,0)\\)이다. 멱등이지만 핵과 상이 직교하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "me18.axler.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\ell^2(\\mathbb N)\\)에서 \\(De_n=e_n/n\\)이다. 상에 대한 옳은 설명은?",
    "why": "모든 유한 지지 수열이 상에 속하지만 \\((1/n)_{n\\ge1}\\)의 원상은 제곱합 가능하지 않다. 따라서 조밀한 진부분공간이다.",
    "choices": [
      "닫힌 진부분공간",
      "전체 공간",
      "조밀하지 않은 비닫힌 부분공간",
      "조밀하지만 닫히지 않은 부분공간"
    ],
    "answerIndex": 3
  },
  {
    "id": "me18.axler.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준기저가 \\((e_n)_{n\\ge1}\\)인 \\(\\ell^2\\)에서 \\(Te_n=12e_n/n\\)이다. \\(\\|T-R\\|<2\\)를 만족하는 유한 랭크 유계 연산자 \\(R\\)의 가능한 최소 랭크는? 답은 정수로 입력하라.",
    "why": "처음 여섯 좌표에 대한 대각 절단은 랭크가 \\(6\\)이고 오차가 \\(12/7<2\\)이다. 랭크가 더 작으면 처음 여섯 좌표가 생성하는 공간에서 \\(R\\)의 핵에 속하는 단위벡터가 있고 그 벡터에서 \\(T\\)의 노름은 적어도 \\(2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "me18.axler.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "힐베르트 공간에서 그 자신으로 가는 유계 연산자 \\(T\\)가 \\(T^*T=I\\)를 만족한다. 반드시 성립하는 것은?",
    "why": "\\(TT^*\\)는 자기수반 멱등이며 그 상은 \\(T\\)의 상이다. 전사성은 필요하지 않다.",
    "choices": [
      "\\(T\\)는 전사이다.",
      "\\(TT^*\\)는 \\(T\\)의 상 위 직교사영이다.",
      "\\(T\\)는 자기수반이다.",
      "\\(T\\)는 콤팩트이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "me18.axler.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^5\\)에서 랭크 3인 직교사영 \\(P\\)와 \\(A=2P-I\\)를 생각하자. \\(\\operatorname{tr}(A^3)\\)은? 답은 정수로 입력하라.",
    "why": "상에서 고윳값 1이 세 개, 핵에서 -1이 두 개이다. 세제곱 후에도 같으므로 자취는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("axler-mira",10,["me18.axler.ch10"]);
MA.challenge.registerTopic("me18.axler.ch11",[
  {
    "id": "me18.axler.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "원 \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\)에서 \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\)로 정규화한다. \\(f(t)=2\\cos(3t)\\)의 \\(\\widehat f(-3)\\)은?",
    "why": "오일러 공식으로 두 지수함수의 계수가 각각 1이다.",
    "choices": [
      "0",
      "2",
      "1",
      "-1"
    ],
    "answerIndex": 2
  },
  {
    "id": "me18.axler.ch11.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "원 \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\)에서 \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\)로 정규화한다. \\(f(t)=1+2e^{it}+3e^{-2it}\\)의 정규화된 \\(L^2\\) 노름의 제곱은? 답은 정수로 입력하라.",
    "why": "직교성으로 \\(1+4+9=14\\)이다.",
    "written": {
      "type": "integer",
      "expected": "14"
    }
  },
  {
    "id": "me18.axler.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원 \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\)에서 \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\)로 정규화한다. \\(g(t)=f(t-\\pi)\\)일 때 \\(\\widehat g(n)\\)은?",
    "why": "주기성을 이용해 적분 변수를 이동하면 \\(e^{-in\\pi}=(-1)^n\\)이 곱해진다.",
    "choices": [
      "\\((-1)^n\\widehat f(n)\\)",
      "\\(\\widehat f(n-1)\\)",
      "\\(-\\widehat f(n)\\)",
      "\\(\\widehat f(-n)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "me18.axler.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원 \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\)에서 \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\)로 정규화한다. 실숫값 짝함수 \\(f\\in L^2\\)의 푸리에 계수는 어떤 성질을 갖는가?",
    "why": "실숫값 조건은 켤레 대칭을, 짝함수 조건은 지표 반전에 대한 대칭을 준다.",
    "choices": [
      "모두 양수",
      "홀수 지표에서 모두 0",
      "모두 순허수",
      "모두 실수이며 지표 반전에 대칭"
    ],
    "answerIndex": 3
  },
  {
    "id": "me18.axler.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원 \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\)에서 \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\)로 정규화한다. 두 \\(L^2\\) 함수의 모든 푸리에 계수가 같으면 모든 점에서 함수값이 같다.",
    "why": "완비성은 거의 모든 점에서의 일치만 보장한다. 한 점의 값을 바꾸어도 계수는 변하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "me18.axler.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원 \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\)에서 \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\)로 정규화한다. \\(f(t)=4\\cos t+6\\sin(2t)+2\\cos(4t)\\)를 \\(\\operatorname{span}\\{1,\\cos t,\\sin t\\}\\)의 원소로 최적 근사할 때 정규화된 \\(L^2\\) 오차의 제곱은? 답은 정수로 입력하라.",
    "why": "직교사영은 첫 항만 남긴다. 나머지 두 항의 제곱 노름 합은 \\((36+4)/2=20\\)이다.",
    "written": {
      "type": "integer",
      "expected": "20"
    }
  },
  {
    "id": "me18.axler.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원에서 푸리에 계수를 \\(\\widehat h(n)=\\int_0^{2\\pi}h(t)e^{-int}\\,dt/(2\\pi)\\)로 정의한다. \\(f(t)=t\\)를 \\(0<t<2\\pi\\)에서 정의해 주기적으로 연장하고 \\(g(t)=e^{it}f(t)\\)로 둔다. \\(S_2g(0)=\\sum_{n=-2}^{2}\\widehat g(n)\\)의 값은?",
    "why": "부분적분으로 \\(\\widehat f(0)=\\pi\\), \\(n\\ne0\\)일 때 \\(\\widehat f(n)=i/n\\)이다. 변조로 \\(\\widehat g(n)=\\widehat f(n-1)\\)이므로 지표 \\(-3,-2,-1,0,1\\)의 합을 취한다. \\(-1,1\\)의 항은 상쇄되어 \\(\\pi-5i/6\\)이다.",
    "choices": [
      "\\(\\pi\\)",
      "\\(\\pi-5i/6\\)",
      "\\(\\pi+5i/6\\)",
      "\\(\\pi-i/3\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "me18.axler.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원에서 푸리에 계수를 \\(\\widehat h(n)=\\int_0^{2\\pi}h(t)e^{-int}\\,dt/(2\\pi)\\)로 정의한다. 다음 중 실숫값인 \\(L^2\\) 함수의 푸리에 계수열이 될 수 있는 것은? 지표 \\(n\\)은 모든 정수를 돈다.",
    "why": "Riesz–Fischer 정리로 제곱합 가능성이 필요충분하고, 푸리에 전개의 유일성으로 실숫값 조건은 \\(a_{-n}=\\overline{a_n}\\)과 동치이다. 첫째 수열만 두 조건을 모두 만족한다.",
    "choices": [
      "\\(a_n=(1+in)^{-1}\\)",
      "\\(a_n=(1+|n|)^{-1/2}\\)",
      "\\(a_n=i(1+|n|)^{-1}\\)",
      "\\(n\\ge0\\)에서는 \\(a_n=(1+|n|)^{-1}\\), \\(n<0\\)에서는 \\(a_n=0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "me18.axler.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원 \\(\\mathbb T=\\mathbb R/(2\\pi\\mathbb Z)\\)에서 \\(\\widehat f(n)=\\int_0^{2\\pi}f(t)e^{-int}\\,dt/(2\\pi)\\)로 정규화한다. \\(f\\)는 절대연속인 주기 함수이고 \\(f'\\in L^2\\)이다. \\(\\widehat f(2)=3\\), \\(\\widehat f(-1)=4\\)이며 \\(n\\notin\\{-1,0,2\\}\\)이면 \\(\\widehat f(n)=0\\)이다. \\(f'\\)의 정규화된 제곱 노름은? 답은 정수로 입력하라.",
    "why": "주기 경계항이 소거되어 미분의 계수는 \\(in\\widehat f(n)\\)이다. Parseval로 \\(36+16=52\\)이다.",
    "written": {
      "type": "integer",
      "expected": "52"
    }
  }
]);
MA.challenge.assignTopics("axler-mira",11,["me18.axler.ch11"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "me18.axler.ch10.q01",
  "me18.axler.ch10.q02",
  "me18.axler.ch10.q03",
  "me18.axler.ch10.q04",
  "me18.axler.ch10.q05",
  "me18.axler.ch10.q06",
  "me18.axler.ch10.q07",
  "me18.axler.ch10.q08",
  "me18.axler.ch10.q09",
  "me18.axler.ch11.q01",
  "me18.axler.ch11.q02",
  "me18.axler.ch11.q03",
  "me18.axler.ch11.q04",
  "me18.axler.ch11.q05",
  "me18.axler.ch11.q06",
  "me18.axler.ch11.q07",
  "me18.axler.ch11.q08",
  "me18.axler.ch11.q09"
] });
