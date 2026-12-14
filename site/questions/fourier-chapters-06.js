// Original bilingual chapter battles for stein-h.
'use strict';
MA.challenge.registerTopic("fo06.stein.ch06",[
  {
    "id": "fo06.stein.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(L^2(\\mathbb R)\\) Fourier 승수의 기호가 \\(m(\\xi)=3e^{-\\xi^2}\\)일 때 연산자 노름은?",
    "why": "Plancherel 정리에 의해 기호의 본질적 상한인 3이다.",
    "choices": [
      "1",
      "3",
      "6",
      "9"
    ],
    "answerIndex": 1
  },
  {
    "id": "fo06.stein.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(L^2(\\mathbb R)\\)의 Hilbert 변환 \\(H\\)의 기호가 \\(-i\\operatorname{sgn}\\xi\\)일 때 \\(H^2\\)는?",
    "why": "기호를 제곱하면 거의 모든 곳에서 \\(-1\\)이다.",
    "choices": [
      "\\(H\\)",
      "\\(I\\)",
      "\\(-I\\)",
      "\\(0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fo06.stein.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(K(x)=1/x\\)에 대해 대칭 절단 적분 \\(\\int_{\\varepsilon<|x|<R}K(x)\\,dx\\)의 값은?",
    "why": "홀함수의 대칭 영역 적분은 0이다.",
    "choices": [
      "0",
      "1",
      "\\(\\log(R/\\varepsilon)\\)",
      "\\(2\\log(R/\\varepsilon)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fo06.stein.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(L^2(\\mathbb R)\\) 위 Fourier 승수 \\(T\\)의 기호가 \\(1_{(0,1)}-1_{(1,2)}\\)일 때, \\(T^2\\)의 기호는 양의 측도를 갖는 집합에서 취하는 서로 다른 값이 몇 개인가? 답은 정수로 입력하라.",
    "why": "기호를 곱하면 거의 모든 점에서 \\(1_{(0,2)}\\)이다. 두 값 \\(0\\)과 \\(1\\)은 각각 양의 측도를 갖는 집합에서 나타난다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "fo06.stein.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\widehat f(\\xi)=\\int e^{-ix\\xi}f(x)\\,dx\\)로 정한다. \\(D=-i\\partial_x\\)의 기호를 \\(\\xi=-3\\)에서 평가하라. 답은 정수로 입력하라.",
    "why": "부분적분으로 \\(D\\)의 기호는 \\(\\xi\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "fo06.stein.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P\\)는 양의 주파수에 대한 직교사영이고 \\(M f(x)=e^{ix}f(x)\\)이다. \\(M^{-1}PM-P\\)의 기호는?",
    "why": "변조는 주파수를 1만큼 이동시키므로 차는 \\(1_{\\xi>-1}-1_{\\xi>0}\\)이다. 끝점은 무시한다.",
    "choices": [
      "\\(1_{(0,1)}\\)",
      "\\(-1_{(-1,0)}\\)",
      "\\(1_{(1,\\infty)}\\)",
      "\\(1_{(-1,0)}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fo06.stein.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T\\)의 기호는 \\(m(\\xi)=(1+i\\xi)/(1-i\\xi)\\)이다. 어느 명제가 참인가?",
    "why": "기호의 절댓값은 1이고 켤레가 역수이다. 따라서 유니터리이나 기호가 실수가 아니므로 자기수반은 아니다.",
    "choices": [
      "자기수반이다",
      "유니터리이다",
      "영연산자이다",
      "직교사영이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "fo06.stein.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H\\)의 기호가 \\(-i\\operatorname{sgn}\\xi\\)일 때 \\(T=(2I+H)^*(2I+H)+3H^2\\)의 \\(L^2\\) 연산자 노름을 구하라. 답은 정수로 입력하라.",
    "why": "\\(H^*=-H\\), \\(H^2=-I\\)이므로 첫 항은 \\(5I\\), 전체는 \\(2I\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "fo06.stein.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 유계 가측 Fourier 승수 기호는 원점 밖에서 연속인 대표를 가지는가?",
    "why": "아니다. \\(1_{(1,2)}\\)는 Plancherel에 의해 유계 \\(L^2\\) 승수이지만 1에서 양쪽의 본질적 극한이 다르다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("stein-h",6,["fo06.stein.ch06"]);
MA.challenge.registerTopic("fo06.stein.ch07",[
  {
    "id": "fo06.stein.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "서로 직교하는 두 비영 직교사영 \\(P,Q\\)에 대해 \\(\\|P+Q\\|\\)는?",
    "why": "합 역시 비영 직교사영이다.",
    "choices": [
      "1",
      "2",
      "0",
      "4"
    ],
    "answerIndex": 0
  },
  {
    "id": "fo06.stein.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(T_j^*T_k=0\\) (\\(j\\ne k\\))인 유한 연산자족에 대해 항상 성립하는 식은?",
    "why": "합의 제곱 노름을 내적으로 전개하면 교차항이 사라진다.",
    "choices": [
      "\\(\\|\\sum T_jf\\|=\\sum\\|T_jf\\|\\)",
      "\\(\\sum T_j=0\\)",
      "\\(\\|\\sum T_jf\\|^2=\\sum\\|T_jf\\|^2\\)",
      "\\(\\|\\sum T_j\\|=0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fo06.stein.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Cotlar–Stein 보조정리의 표준 충분조건에 등장하는 교차항의 노름은?",
    "why": "두 종류의 곱 모두에 대한 제곱근 노름의 합을 제어한다.",
    "choices": [
      "\\(\\|T_j+T_k\\|\\)",
      "\\(\\|T_j-T_k\\|\\)",
      "Only \\(\\|T_jT_k\\|\\)",
      "\\(\\|T_j^*T_k\\|,\\ \\|T_jT_k^*\\|\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fo06.stein.ch07.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "서로 직교하는 단위벡터 \\(u,v\\)에 대해 \\(\\|3u+4v\\|^2\\)를 구하라. 답은 정수로 입력하라.",
    "why": "피타고라스 정리로 9+16=25이다.",
    "written": {
      "type": "integer",
      "expected": "25"
    }
  },
  {
    "id": "fo06.stein.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(P_1,P_2,P_3\\)가 서로 직교하는 비영 직교사영일 때 \\(\\|2P_1-5P_2+3P_3\\|\\)를 구하라. 답은 정수로 입력하라.",
    "why": "직교 분해에서 노름은 계수 절댓값의 최댓값이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "fo06.stein.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T_jf=\\langle f,e_j\\rangle e_1\\)이고 \\(e_1,\\ldots,e_N\\)은 정규직교족이다(내적은 첫 변수에 선형). \\(N>1\\)일 때 합의 노름은?",
    "why": "합은 계수들의 합을 \\(e_1\\) 방향으로 보낸다. Cauchy–Schwarz 상한은 모든 계수가 같은 단위벡터에서 달성된다.",
    "choices": [
      "\\(1\\)",
      "\\(\\sqrt N\\)",
      "\\(N\\)",
      "\\(N^2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fo06.stein.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 연산자족에 대해 두 교차곱의 노름이 모두 \\(4^{-|j-k|}\\) 이하이다. Cotlar–Stein 보조정리로 얻는 지표 개수와 무관한 상한은?",
    "why": "제곱근을 합하면 \\(1+2\\sum_{r=1}^\\infty 2^{-r}=3\\)이다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 2
  },
  {
    "id": "fo06.stein.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P_j\\)는 \\(L^2(\\mathbb R)\\)에서 주파수 구간 \\((j,j+2)\\)의 사영이다. \\(T=P_0+2P_1-P_2+3P_3\\)의 노름을 구하라. 답은 정수로 입력하라.",
    "why": "연속 단위 구간에서 합의 기호는 차례로 1,3,1,2,3이고 나머지는 0이다. 본질적 상한은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "fo06.stein.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계 연산자열 \\((T_j)_{j\\ge1}\\)의 모든 유한 부분합의 노름이 균등 유계이면 \\(\\sum_{k\\ge1}\\|T_1^*T_k\\|^{1/2}<\\infty\\)이다.",
    "why": "영이 아닌 힐베르트 공간에서 \\(T_j=j^{-2}I\\)로 놓으면 연산자 노름은 합이 유한하지만 \\(\\|T_1^*T_k\\|^{1/2}=1/k\\)이다. 일반적인 Cotlar–Stein 가합 조건은 충분조건이지 필요조건이 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("stein-h",7,["fo06.stein.ch07"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fo06.stein.ch06.q01",
  "fo06.stein.ch06.q02",
  "fo06.stein.ch06.q03",
  "fo06.stein.ch06.q04",
  "fo06.stein.ch06.q05",
  "fo06.stein.ch06.q06",
  "fo06.stein.ch06.q07",
  "fo06.stein.ch06.q08",
  "fo06.stein.ch06.q09",
  "fo06.stein.ch07.q01",
  "fo06.stein.ch07.q02",
  "fo06.stein.ch07.q03",
  "fo06.stein.ch07.q04",
  "fo06.stein.ch07.q05",
  "fo06.stein.ch07.q06",
  "fo06.stein.ch07.q07",
  "fo06.stein.ch07.q08",
  "fo06.stein.ch07.q09"
] });
