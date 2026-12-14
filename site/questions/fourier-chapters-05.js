// Original bilingual chapter battles for katz.
'use strict';
MA.challenge.registerTopic("fo05.katznelson.ch03",[
  {
    "id": "fo05.katznelson.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "원 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 \\(\\widehat{Hf}(n)=-i\\operatorname{sgn}(n)\\widehat f(n)\\), \\(\\operatorname{sgn}(0)=0\\)으로 둔다. \\(H\\cos(3x)\\)는?",
    "why": "양·음 주파수에 각각 \\(-i,i\\)를 곱하면 사인이다.",
    "choices": [
      "\\(-\\sin(3x)\\)",
      "\\(\\sin(3x)\\)",
      "\\(\\cos(3x)\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fo05.katznelson.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 \\(\\widehat{Hf}(n)=-i\\operatorname{sgn}(n)\\widehat f(n)\\), \\(\\operatorname{sgn}(0)=0\\)으로 둔다. \\(Hf=0\\)인 \\(L^2\\) 함수는?",
    "why": "모든 비영 주파수의 계수가 사라지므로 거의 어디서나 상수이다.",
    "choices": [
      "모든 짝함수",
      "모든 홀함수",
      "거의 어디서나 상수인 함수",
      "평균이 0인 모든 함수"
    ],
    "answerIndex": 2
  },
  {
    "id": "fo05.katznelson.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 \\(\\widehat{Hf}(n)=-i\\operatorname{sgn}(n)\\widehat f(n)\\), \\(\\operatorname{sgn}(0)=0\\)으로 둔다. 실수 삼각다항식 \\(f\\)에 대해 \\(f+iHf\\)의 음의 주파수 계수는?",
    "why": "음의 주파수에서 \\(1+i(i)=0\\)이다.",
    "choices": [
      "모두 0",
      "원래 계수의 두 배",
      "원래 계수와 동일",
      "원래 계수의 음수"
    ],
    "answerIndex": 0
  },
  {
    "id": "fo05.katznelson.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "원 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 \\(\\widehat{Hf}(n)=-i\\operatorname{sgn}(n)\\widehat f(n)\\), \\(\\operatorname{sgn}(0)=0\\)으로 둔다. \\(f(x)=4\\sin x-3\\cos(2x)\\)일 때 \\(Hf(0)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(Hf=-4\\cos x-3\\sin(2x)\\)이므로 값은 -4이다.",
    "written": {
      "type": "integer",
      "expected": "-4"
    }
  },
  {
    "id": "fo05.katznelson.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 \\(\\widehat{Hf}(n)=-i\\operatorname{sgn}(n)\\widehat f(n)\\), \\(\\operatorname{sgn}(0)=0\\)으로 둔다. 정규화 측도 \\(dx/(2\\pi)\\)에서 \\(f=7+2\\cos x+4\\sin(2x)\\)의 \\(\\|Hf\\|_2^2\\)을 구하라. 답은 정수로 입력하라.",
    "why": "상수항은 제거되고 직교성으로 \\((4+16)/2=10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "fo05.katznelson.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 \\(\\widehat{Hf}(n)=-i\\operatorname{sgn}(n)\\widehat f(n)\\), \\(\\operatorname{sgn}(0)=0\\)으로 둔다. 실수 \\(f,g\\in L^2\\)가 \\(Hf=g\\), \\(Hg=-f+2\\)를 만족한다. 반드시 성립하는 것은?",
    "why": "\\(H^2f=-f+\\widehat f(0)\\)이며 H의 평균은 0이다. 따라서 평균은 각각 2, 0이다.",
    "choices": [
      "두 평균 모두 0",
      "두 평균 모두 2",
      "f의 평균 0, g의 평균 2",
      "f의 평균 2, g의 평균 0"
    ],
    "answerIndex": 3
  },
  {
    "id": "fo05.katznelson.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 \\(\\widehat{Hf}(n)=-i\\operatorname{sgn}(n)\\widehat f(n)\\), \\(\\operatorname{sgn}(0)=0\\)으로 둔다. 실수 삼각다항식 \\(f\\)에 대해 \\(H(f^2)=2fHf\\)가 실패하는 반례는?",
    "why": "\\(f=\\cos x\\)이면 좌변은 \\(\\sin(2x)/2\\), 우변은 \\(\\sin(2x)\\)이다. 상수 함수에서는 양변이 0이다.",
    "choices": [
      "\\(f=0\\)",
      "\\(f=\\cos x\\)",
      "\\(f=1\\)",
      "\\(f=-2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fo05.katznelson.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 \\(\\widehat{Hf}(n)=-i\\operatorname{sgn}(n)\\widehat f(n)\\), \\(\\operatorname{sgn}(0)=0\\)으로 둔다. \\(f=3+2\\cos x-2\\sin x\\)이고 \\(u=f+iHf\\)이다. \\(u^3\\)의 주파수 1 계수의 실수부를 구하라. 답은 정수로 입력하라.",
    "why": "\\(u=3+(2+2i)e^{ix}\\)이므로 해당 계수는 \\(3\\cdot9(2+2i)\\)이다.",
    "written": {
      "type": "integer",
      "expected": "54"
    }
  },
  {
    "id": "fo05.katznelson.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원 \\(\\mathbb T=\\mathbb R/2\\pi\\mathbb Z\\)에서 \\(\\widehat{Hf}(n)=-i\\operatorname{sgn}(n)\\widehat f(n)\\), \\(\\operatorname{sgn}(0)=0\\)으로 둔다. 모든 실수 연속 함수 \\(f\\)에 대해 \\(Hf\\)는 연속 대표원을 갖는다.",
    "why": "거짓. \\(f=\\sum_{n\\ge2}\\sin(nx)/(n\\log n)\\)은 단조 계수와 \\(na_n\\to0\\)에 의해 균등수렴한다. Hf의 0에서의 Abel 평균은 \\(-\\sum r^n/(n\\log n)\\to-\\infty\\)이므로 연속 대표원이 없다. 연속 대표가 존재한다면 원점에서의 Poisson 평균은 그 유한한 함수값으로 수렴해야 한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("katz",3,["fo05.katznelson.ch03"]);
MA.challenge.registerTopic("fo05.katznelson.ch05",[
  {
    "id": "fo05.katznelson.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "어느 양의 정수열이 Hadamard 간극 조건 \\(n_{k+1}/n_k\\ge q>1\\)을 만족하는가?",
    "why": "\\(3^k\\)의 비는 3이고 나머지 비는 1로 수렴한다.",
    "choices": [
      "\\(k\\)",
      "\\(k^2\\)",
      "\\(3^k\\)",
      "\\(k^3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fo05.katznelson.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(z)=\\sum_{k\\ge1}2^{-k}z^{2^k}\\)의 수렴반경은?",
    "why": "Cauchy–Hadamard 공식에서 \\((2^{-k})^{1/2^k}\\to1\\)이다.",
    "choices": [
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(\\infty\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fo05.katznelson.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 열린 구간에서 준해석 함수류의 정의적 유일성 성질은?",
    "why": "한 점에서 모든 차수의 도함수(0차 포함)가 0이면 함수 전체가 0이다.",
    "choices": [
      "한 점에서 모든 도함수가 0이면 항등적으로 0",
      "한 점에서 함수값이 0이면 항등적으로 0",
      "모든 함수가 다항식",
      "모든 함수가 유계"
    ],
    "answerIndex": 0
  },
  {
    "id": "fo05.katznelson.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(k\\ge1\\)에 대해 \\(n_k=2^{k+1}\\)이라 하자. \\(n_1,\\ldots,n_5\\)에서 남은 연속 두 주파수의 비가 모두 \\(4\\) 이상이 되도록 삭제해야 할 주파수의 최소 개수는? 답은 정수로 입력하라.",
    "why": "원래 지표가 서로 이웃하는 두 항을 모두 남길 수 없으므로 최대 세 항만 남길 수 있다. 지표 \\(1,3,5\\)를 남기면 되므로 삭제는 최소 두 번이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "fo05.katznelson.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정규화 원주 측도에서 \\(P(x)=3e^{ix}+4e^{4ix}+2e^{16ix}\\)의 \\(\\|P\\|_2^2\\)을 구하라. 답은 정수로 입력하라.",
    "why": "Parseval 등식으로 \\(9+16+4=29\\)이다.",
    "written": {
      "type": "integer",
      "expected": "29"
    }
  },
  {
    "id": "fo05.katznelson.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(|z|<1\\)에서 \\(F(z)=\\sum_{k\\ge1}(z^{2^k}-z^{2^{k+1}})\\)라 하자. \\(F\\)에 대한 옳은 결론은?",
    "why": "부분합은 망원합으로 \\(z^2-z^{2^{N+1}}\\)이므로 원판에서 \\(F=z^2\\)이고 다항식으로 연장된다. 결과 Taylor 급수의 영이 아닌 계수들의 지지는 원래의 두 무한 간극열의 지지와 다르다.",
    "choices": [
      "단위원은 자연 경계이다.",
      "이차 다항식으로 전해석적으로 연장된다.",
      "점 1을 지나 연장되지 않는다.",
      "Taylor 급수의 수렴반지름은 정확히 1이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "fo05.katznelson.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "로그볼록 가중치 \\(M_j=(j!)^s\\), \\(s\\ge1\\)에 대해 국소적으로 \\(|f^{(j)}|\\le CA^jM_j\\)인 Roumieu 함수류를 고려한다. 준해석인 경우는?",
    "why": "Denjoy–Carleman 판정에서 \\(\\sum M_{j-1}/M_j=\\sum j^{-s}\\)가 발산해야 하므로 정확히 s=1이다.",
    "choices": [
      "모든 s",
      "어떤 s도 아님",
      "\\(s=1\\)",
      "\\(s>1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fo05.katznelson.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P(x)=e^{ix}+e^{3ix}+e^{9ix}\\)이다. 정규화 원주 측도에서 \\(\\int |P|^4\\)를 구하라. 답은 정수로 입력하라.",
    "why": "두 주파수의 합은 순서 무시 시 2,4,10,6,12,18로 서로 다르다. 대각합 3개는 계수 1, 나머지 3개는 계수 2이므로 Parseval로 \\(3+3\\cdot4=15\\)이다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  },
  {
    "id": "fo05.katznelson.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C^\\infty\\) 함수가 한 점에서 모든 도함수(0차 포함)가 0이면, 연결 구간에서 반드시 항등적으로 0이다.",
    "why": "거짓. \\(x>0\\)에서 \\(e^{-1/x^2}\\), \\(x\\le0\\)에서 0인 함수는 매끄럽고 0에서 평탄하지만 양의 반직선에서 양수이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("katz",5,["fo05.katznelson.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fo05.katznelson.ch03.q01",
  "fo05.katznelson.ch03.q02",
  "fo05.katznelson.ch03.q03",
  "fo05.katznelson.ch03.q04",
  "fo05.katznelson.ch03.q05",
  "fo05.katznelson.ch03.q06",
  "fo05.katznelson.ch03.q07",
  "fo05.katznelson.ch03.q08",
  "fo05.katznelson.ch03.q09",
  "fo05.katznelson.ch05.q01",
  "fo05.katznelson.ch05.q02",
  "fo05.katznelson.ch05.q03",
  "fo05.katznelson.ch05.q04",
  "fo05.katznelson.ch05.q05",
  "fo05.katznelson.ch05.q06",
  "fo05.katznelson.ch05.q07",
  "fo05.katznelson.ch05.q08",
  "fo05.katznelson.ch05.q09"
] });
