// Original bilingual chapter battles for yosida.
'use strict';
MA.challenge.registerTopic("fa09.yosida.ch02",[
  {
    "id": "fa09.yosida.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "완비 거리공간에서 가산 개의 열린 조밀집합의 교집합은?",
    "why": "Baire 정리에 의해 조밀하다.",
    "choices": [
      "항상 열린집합",
      "조밀집합",
      "항상 공집합",
      "항상 유한집합"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa09.yosida.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Banach 공간 \\(X\\)에서 연속 선형 범함수 \\(f_n\\)이 각 점에서 유계이다. 반드시 성립하는 것은?",
    "why": "균등유계 원리에 의해 연산자 노름이 균등유계이다.",
    "choices": [
      "\\(f_n\\to0\\)",
      "\\(f_n\\)은 모두 같다",
      "\\(\\sup_n\\|f_n\\|<\\infty\\)",
      "\\(X\\)는 유한차원이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa09.yosida.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Banach 공간 사이의 유계 선형 전단사 \\(T\\)에 대해 반드시 성립하는 것은?",
    "why": "열린 사상 정리에 의해 역함수가 유계이다.",
    "choices": [
      "역함수가 유계이다",
      "등거리사상이다",
      "노름이 1이다",
      "유한계수이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa09.yosida.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X=\\mathbb R^2\\)에 최대 노름을 주고 \\(f_n(x,y)=(-1)^n(2x-3y)\\)라 하자. \\(\\sup_n\\|f_n\\|\\)을 구하라. 답은 정수로 입력하라.",
    "why": "삼각부등식으로 5 이하이고 \\((1,-1)\\)에서 절댓값 5를 얻는다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "fa09.yosida.ch02.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 비어 있지 않은 완비 거리공간은 자기 자신 안에서 제1범주가 아니다.",
    "why": "Baire 정리의 직접적인 귀결이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa09.yosida.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "바나흐 공간 사이의 유계 선형 사상 \\(T:X\\to Y\\)에 대해 대수적 몫공간 \\(Y/T(X)\\)의 차원이 \\(2\\)이다. 반드시 참인 것은?",
    "why": "대수적 보공간 \\(F\\subset Y\\)를 잡으면 \\(Y=T(X)\\oplus F\\)이고 \\(F\\)는 유한차원이다. 유계 선형 전단사 \\(S:(X/\\ker T)\\oplus F\\to Y\\), \\(S([x],f)=Tx+f\\)의 역은 유계 역정리에 의해 연속이다. 따라서 \\(T(X)=S((X/\\ker T)\\oplus\\{0\\})\\)는 닫혀 있다.",
    "choices": [
      "\\(T(X)\\)는 조밀하지만 닫혀 있지 않다.",
      "\\(\\ker T\\)의 차원은 \\(2\\)이다.",
      "\\(X\\)는 유한차원이다.",
      "\\(T(X)\\)는 \\(Y\\)에서 닫혀 있다."
    ],
    "answerIndex": 3
  },
  {
    "id": "fa09.yosida.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Banach 공간 \\(X,Y\\)와 모든 곳에서 정의된 선형사상 \\(T:X\\to Y\\)가 있다. 모든 \\(g\\in Y^*\\)에 대해 \\(gT\\)가 연속이다. 반드시 성립하는 것은?",
    "why": "\\(x_n\\to x,Tx_n\\to y\\)이면 모든 \\(g\\)에 대해 \\(g(y-Tx)=0\\)이다. Hahn–Banach로 \\(y=Tx\\), 닫힌 그래프 정리로 유계이다.",
    "choices": [
      "단사이다",
      "유계이다",
      "전사이다",
      "콤팩트이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa09.yosida.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Banach 공간에서 선형 범함수족 \\(f_n\\)에 대해 \\(|f_n(x)|\\le 12\\)가 모든 \\(\\|x-a\\|<3\\)에서 성립한다. 이 정보만으로 보장되는 최적의 공통 노름 상계는? 답은 정수로 입력하라.",
    "why": "\\(a\\pm h\\)에서 빼면 \\(|f_n(h)|\\le12\\)이다. 반지름 3에 접근하면 노름은 4 이하이다. \\(a=0,f(x)=4x\\)로 최적이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "fa09.yosida.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실 Banach 공간 \\(X\\)의 유계 선형 연산자 \\(T:X\\to X\\)에 대해, 각 벡터를 소멸시키는 \\(T\\)의 양의 거듭제곱이 존재한다. \\(\\dim\\ker T^2=\\dim\\ker T^3=5\\)라면 \\(\\dim X\\)를 구하라. 답은 정수로 입력하라.",
    "why": "유한 차원이 같으므로 \\(\\ker T^2=\\ker T^3\\)이다. \\(T\\) 아래에서 역상을 취하면 이후 핵들도 모두 같다. 모든 벡터가 핵들의 합집합에 속하므로 \\(X=\\ker T^2\\)이고 차원은 \\(5\\)이다. Baire 정리로도 닫힌 핵 중 하나가 \\(X\\) 전체라는 점을 확인할 수 있다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("yosida",2,["fa09.yosida.ch02"]);
MA.challenge.registerTopic("fa09.yosida.ch06",[
  {
    "id": "fa09.yosida.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\widehat f(\\xi)=\\int e^{-ix\\xi}f(x)\\,dx\\)로 정의한다. Schwartz 함수의 \\(f\\prime\\)의 변환은?",
    "why": "부분적분으로 경계항이 사라진다.",
    "choices": [
      "\\(-i\\xi\\widehat f\\)",
      "\\(i\\xi\\widehat f\\)",
      "\\(\\xi^2\\widehat f\\)",
      "\\(\\widehat f\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa09.yosida.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "열방정식 \\(u_t=3u_{xx}\\)의 공간 Fourier 변환에서 초기값에 곱해지는 인자는?",
    "why": "변환된 방정식은 \\(\\partial_t\\widehat u=-3\\xi^2\\widehat u\\)이다.",
    "choices": [
      "\\(e^{3t\\xi^2}\\)",
      "\\(e^{-3t\\xi}\\)",
      "\\(e^{-3t\\xi^2}\\)",
      "\\(e^{-t}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa09.yosida.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f,g\\)가 Schwartz 함수일 때 위와 같은 비정규화 Fourier 변환에서 \\(\\widehat{f*g}\\)는?",
    "why": "Fubini 정리와 변수 치환으로 곱이 된다.",
    "choices": [
      "\\(\\widehat f\\widehat g\\)",
      "\\(\\widehat f+\\widehat g\\)",
      "\\(\\widehat f*\\widehat g\\)",
      "\\(0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa09.yosida.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f\\)가 Schwartz 함수이고 \\(\\int f(x)dx=-3\\)이다. \\(\\widehat{2f}(0)\\)을 구하라. 변환은 \\(\\widehat h(\\xi)=\\int e^{-ix\\xi}h(x)dx\\)이다. 답은 정수로 입력하라.",
    "why": "영 주파수에서는 적분의 두 배이다.",
    "written": {
      "type": "integer",
      "expected": "-6"
    }
  },
  {
    "id": "fa09.yosida.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R\\) 위의 실숫값 짝수 Schwartz 함수는 적분 핵 \\(e^{-ix\\xi}\\)를 쓰는 푸리에 변환에서도 실숫값을 갖는다.",
    "why": "허수부는 홀수이고 적분 가능한 함수 \\(-f(x)\\sin(x\\xi)\\)의 적분이므로 \\(0\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa09.yosida.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Schwartz 함수 \\(g\\)에 대해 \\(u\\prime=g\\)인 Schwartz 함수 \\(u\\)가 존재할 필요충분조건은?",
    "why": "필요성은 적분으로 얻는다. 적분이 0이면 \\(u(x)=\\int_{-\\infty}^x g(s)ds\\)는 양쪽 꼬리에서 급감소하며 모든 도함수도 급감소한다.",
    "choices": [
      "\\(g(0)=0\\)",
      "\\(g\\)가 짝함수",
      "\\(\\int xg(x)dx=0\\)",
      "\\(\\int g(x)dx=0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fa09.yosida.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(L^2(\\mathbb R)\\)에서 분포 의미로 \\(u\\prime\\prime+u=0\\)을 만족하는 해는?",
    "why": "\\((1-\\xi^2)\\widehat u=0\\)이므로 변환은 두 점 밖에서 0이다. Plancherel 정리와 두 점의 측도 0으로 \\(u=0\\)이다.",
    "choices": [
      "모든 사인함수",
      "\\(0\\)만",
      "모든 코사인함수",
      "모든 상수함수"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa09.yosida.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(g\\)가 Schwartz 함수이고 \\(\\int g=0,\\ \\int xg(x)dx=0,\\ \\int x^2g(x)dx=12\\)이다. Schwartz 해 \\(u\\prime\\prime=g\\)의 \\(\\int u\\)를 구하라. 답은 정수로 입력하라.",
    "why": "두 모멘트 소멸로 두 번 원시함수를 취해 Schwartz 해를 얻는다. 두 번 부분적분하면 \\(12=2\\int u\\)이다. 동차해인 일차함수 중 Schwartz 함수는 0뿐이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "fa09.yosida.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(u_t=u_{xx}\\), \\(u(0,x)=f(x)\\)이고 \\(f\\)는 Schwartz 함수이다. \\(\\int f=-2,\\ \\int x^2f=5\\)일 때 열핵으로 얻은 해의 \\(t=3\\)에서의 이차 모멘트는? 답은 정수로 입력하라.",
    "why": "질량은 보존된다. 두 번 부분적분하면 이차 모멘트의 시간 미분은 \\(2\\int u=-4\\)이다. 따라서 \\(5-12=-7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-7"
    }
  }
]);
MA.challenge.assignTopics("yosida",6,["fa09.yosida.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fa09.yosida.ch02.q01",
  "fa09.yosida.ch02.q02",
  "fa09.yosida.ch02.q03",
  "fa09.yosida.ch02.q04",
  "fa09.yosida.ch02.q05",
  "fa09.yosida.ch02.q06",
  "fa09.yosida.ch02.q07",
  "fa09.yosida.ch02.q08",
  "fa09.yosida.ch02.q09",
  "fa09.yosida.ch06.q01",
  "fa09.yosida.ch06.q02",
  "fa09.yosida.ch06.q03",
  "fa09.yosida.ch06.q04",
  "fa09.yosida.ch06.q05",
  "fa09.yosida.ch06.q06",
  "fa09.yosida.ch06.q07",
  "fa09.yosida.ch06.q08",
  "fa09.yosida.ch06.q09"
] });
