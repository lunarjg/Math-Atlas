// Original bilingual chapter battles for duo.
'use strict';
MA.challenge.registerTopic("fo07.duo.ch08",[
  {
    "id": "fo07.duo.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(P_j\\)의 승수 지지가 \\(2^{j-1}\\le |\\xi|\\le 2^{j+1}\\)일 때 \\(P_j\\)가 반드시 제거하는 주파수는?",
    "why": "지지 밖에서는 승수가 0이다.",
    "choices": [
      "\\(0\\)",
      "\\(2^j\\)",
      "\\(3\\cdot2^{j-1}\\)",
      "\\(2^j+2^{j-2}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fo07.duo.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "서로소 주파수 띠의 직교 사영 \\(P_j\\)의 합이 항등이다. 제곱함수 \\(S(f)=(\\sum_j|P_j f|^2)^{1/2}\\)의 \\(L^2\\) 노름은? 단, \\(\\|f\\|_2=3\\)이다.",
    "why": "Plancherel 정리로 \\(\\sum_j\\|P_j f\\|_2^2=\\|f\\|_2^2\\)이다.",
    "choices": [
      "\\(2\\|f\\|_2\\)",
      "\\(\\|f\\|_2\\)",
      "\\(\\|f\\|_2^2\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fo07.duo.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수선에서 \\(m(\\xi)=\\operatorname{sgn}(\\xi)\\)인 Fourier 승수의 \\(L^2\\) 연산자 노름은?",
    "why": "승수의 본질적 상한 절댓값은 1이다.",
    "choices": [
      "0",
      "2",
      "1",
      "4"
    ],
    "answerIndex": 2
  },
  {
    "id": "fo07.duo.ch08.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Schwartz 함수 \\(f\\ne0\\)의 Fourier 지지가 \\([1,2]\\)에 있다. \\(g(x)=e^{-3ix}f(x)\\)의 Fourier 지지의 상한에서 원래 지지의 상한을 빼라. 변환 규약은 \\(e^{-ix\\xi}\\)이다. 답은 정수로 입력하라.",
    "why": "\\(\\widehat g(\\xi)=\\widehat f(\\xi+3)\\)이므로 지지가 왼쪽으로 3만큼 이동한다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "fo07.duo.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유계 연산자 두 개가 각각 실수선의 \\(L^2\\) Fourier 승수라면 두 연산자는 가환한다.",
    "why": "Fourier 변환 쪽에서 두 연산자는 함수의 점별 곱을 적용하므로 적용 순서가 무관하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fo07.duo.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수선에서 매끄러운 동차 dyadic 분할 \\(\\phi_j\\)가 원점 밖에서 합이 1이고 각 점에서 최대 네 항이 0이 아니다. \\(P_j\\)의 승수가 \\(\\phi_j\\)일 때, Cauchy–Schwarz와 Plancherel로 모든 \\(f\\in L^2\\)에 대해 이 논증에서 얻는 제곱함수 노름의 하한 중 가장 좋은 것은?",
    "why": "\\(1\\le4\\sum_j|\\phi_j|^2\\)이므로 Plancherel로 제곱함수 노름의 제곱은 \\(\\|f\\|_2^2/4\\) 이상이다.",
    "choices": [
      "\\(2\\|f\\|_2\\)",
      "\\(\\|f\\|_2\\)",
      "\\(\\|f\\|_2/\\sqrt2\\)",
      "\\(\\|f\\|_2/2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fo07.duo.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(m(\\xi)=e^{i\\xi}\\)에 대한 설명으로 옳은 것은? Fourier 변환은 \\(e^{-ix\\xi}\\) 규약이다.",
    "why": "평행이동 \\(f(x+1)\\)이므로 모든 \\(L^p\\)에서 등거리이지만 \\(|\\xi m\\prime(\\xi)|=|\\xi|\\)는 유계가 아니다.",
    "choices": [
      "Mikhlin 미분 조건은 필요조건이 아니다.",
      "\\(L^2\\)에서 유계가 아니다.",
      "\\(L^1\\)에서 유계가 아니다.",
      "Mikhlin 미분 조건을 만족한다."
    ],
    "answerIndex": 0
  },
  {
    "id": "fo07.duo.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "서로소 dyadic 띠에 지지된 직교 성분 \\(f_0,f_1,f_2\\)의 노름 제곱이 각각 2,3,5이다. 승수가 각 띠에서 각각 1,-2,3이고 \\(f=f_0+f_1+f_2\\)일 때 \\(\\|T_m f\\|_2^2-\\|f\\|_2^2\\)를 구하라. 답은 정수로 입력하라.",
    "why": "직교성으로 \\(2+12+45-10=49\\)이다.",
    "written": {
      "type": "integer",
      "expected": "49"
    }
  },
  {
    "id": "fo07.duo.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(m(\\xi)=\\xi^2/(1+\\xi^2)\\)라 하자. \\(g\\)의 Fourier 변환이 \\((1+\\xi^2)\\widehat f(\\xi)\\)이고 \\(f\\)는 Schwartz 함수이다. \\(\\|f\\prime\\prime\\|_2^2=7\\)일 때 \\(\\|T_m g\\|_2^2\\)는? 변환 규약은 \\(e^{-ix\\xi}\\)이다. 답은 정수로 입력하라.",
    "why": "승수를 합성하면 \\(\\xi^2\\widehat f\\)이므로 \\(T_m g=-f\\prime\\prime\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  }
]);
MA.challenge.assignTopics("duo",8,["fo07.duo.ch08"]);
MA.challenge.registerTopic("fo07.duo.ch09",[
  {
    "id": "fo07.duo.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "고전적 \\(T1\\) 정리에서 상수 함수에 대한 두 BMO 검사는?",
    "why": "연산자와 수반 모두 검사한다.",
    "choices": [
      "\\(T1,T2\\)",
      "\\(T1,T^*1\\)",
      "\\(T^21,T^31\\)",
      "\\(T0,T^*0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fo07.duo.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수선의 표준 Calderón–Zygmund 핵의 크기 조건은?",
    "why": "차원 1에서 대각선 밖의 크기 상한은 \\(C/|x-y|\\)이다.",
    "choices": [
      "\\(|K(x,y)|\\le C|x-y|\\)",
      "\\(|K(x,y)|\\le C|x-y|^2\\)",
      "\\(|K(x,y)|\\le C/|x-y|\\)",
      "\\(|K(x,y)|\\ge C/|x-y|\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fo07.duo.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결된 정의역 \\(\\mathbb R\\)에서 BMO 반노름이 0인 국소 적분 가능 함수는 거의 모든 곳에서 어떤 함수와 일치하는가?",
    "why": "모든 구간에서 평균 진동이 0이므로 상수이다.",
    "choices": [
      "상수 함수",
      "임의의 유계 함수",
      "모든 선형 함수",
      "모든 주기 함수"
    ],
    "answerIndex": 0
  },
  {
    "id": "fo07.duo.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(I=(0,4)\\)에서 \\(b=6\\) on \\((0,1)\\), 나머지에서 \\(b=-2\\)이다. \\(b_I\\)에 대한 평균 절대 진동을 구하라. 답은 정수로 입력하라.",
    "why": "평균은 0이고 \\((6+3\\cdot2)/4=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "fo07.duo.ch09.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수선에서 유계 함수는 항상 BMO에 속하지만, BMO 함수가 항상 본질적으로 유계인 것은 아니다.",
    "why": "유계 함수의 평균 진동은 \\(2\\|b\\|_\\infty\\) 이하이다. 반대로 조건을 만족하지 않는 예로 \\(b(x)=\\log|x|\\)는 BMO에 속하지만 본질적으로 유계가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fo07.duo.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T\\)가 실수값 함수에 대해 실수인 연산자이고 \\(T^*=-T\\)이다. 표준 핵 조건과 약유계성이 주어졌을 때 어떤 추가 조건이면 T1 정리로 유계성을 얻는가?",
    "why": "\\(T^*1=-T1\\)이므로 한 BMO 검사로 둘을 충족한다.",
    "choices": [
      "\\(T0=0\\)",
      "\\(T1\\in\\mathrm{BMO}\\)",
      "\\(T1\\in L^1_{\\mathrm{loc}}\\)",
      "\\(T1\\)이 분포이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "fo07.duo.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(Tf(x)=xf(x)\\)를 실수선의 시험함수에서 정의한다. 대각선 밖 핵은 0이다. 어떤 설명이 옳은가?",
    "why": "멀리 평행이동한 시험함수로 약유계성이 실패하며 \\(T1=x\\)도 BMO가 아니다.",
    "choices": [
      "핵이 0이므로 연산자도 0이다.",
      "\\(L^2\\) 유계이다.",
      "두 BMO 검사를 만족한다.",
      "표준 핵 조건만으로는 \\(L^2\\) 유계성이 따르지 않는다."
    ],
    "answerIndex": 3
  },
  {
    "id": "fo07.duo.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 Schwartz 함수 \\(a,b\\)에 대해 \\(Tf=a\\int bf\\)이다. \\(\\int a=2,\\ \\int b=-3,\\ \\int ab=4\\)일 때 \\(\\int (T1)(T^*1)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(T1=-3a\\), \\(T^*1=2b\\)이므로 \\(-6\\cdot4=-24\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-24"
    }
  },
  {
    "id": "fo07.duo.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(I=[0,1)\\), \\(J=[0,1/2)\\)로 두고, 각 구간 \\(K\\)에 대해 \\(h_K=|K|^{-1/2}(\\mathbf1_{K_L}-\\mathbf1_{K_R})\\)를 정의한다. \\(K_L,K_R\\)는 각각 왼쪽과 오른쪽 절반이다. \\(P f=2f_I h_I+3f_J h_J\\)이며 \\(f_K\\)는 \\(K\\)에서의 평균이다. \\(\\|P^2\\mathbf1_I\\|_2^2\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(P\\mathbf1_I=2h_I+3h_J\\)이다. 이 함수의 \\(I\\) 평균은 0, \\(J\\) 평균은 2이므로 \\(P^2\\mathbf1_I=6h_J\\)이고 \\(\\|h_J\\|_2=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "36"
    }
  }
]);
MA.challenge.assignTopics("duo",9,["fo07.duo.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fo07.duo.ch08.q01",
  "fo07.duo.ch08.q02",
  "fo07.duo.ch08.q03",
  "fo07.duo.ch08.q04",
  "fo07.duo.ch08.q05",
  "fo07.duo.ch08.q06",
  "fo07.duo.ch08.q07",
  "fo07.duo.ch08.q08",
  "fo07.duo.ch08.q09",
  "fo07.duo.ch09.q01",
  "fo07.duo.ch09.q02",
  "fo07.duo.ch09.q03",
  "fo07.duo.ch09.q04",
  "fo07.duo.ch09.q05",
  "fo07.duo.ch09.q06",
  "fo07.duo.ch09.q07",
  "fo07.duo.ch09.q08",
  "fo07.duo.ch09.q09"
] });
