// Original bilingual chapter battles for freitag1.
'use strict';
MA.challenge.registerTopic("cx16.freitag.ch05",[
  {
    "id": "cx16.freitag.ch05.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "격자 \\(\\Lambda=\\mathbb Z+2i\\mathbb Z\\)에서 \\(1/2\\)의 몫군 \\(\\mathbb C/\\Lambda\\) 내 위수는?",
    "why": "\\(1/2\\notin\\Lambda\\)이나 \\(2(1/2)=1\\in\\Lambda\\)이다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx16.freitag.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\wp_\\Lambda\\)가 격자 \\(\\Lambda\\)의 Weierstrass 함수일 때 \\(\\wp_{3\\Lambda}(3z)\\)는?",
    "why": "정의 급수의 각 항은 격자와 변수를 3배 하면 \\(3^{-2}\\)배 된다.",
    "choices": [
      "\\(3\\wp_\\Lambda(z)\\)",
      "\\(9\\wp_\\Lambda(z)\\)",
      "\\(\\wp_\\Lambda(z)/9\\)",
      "\\(\\wp_\\Lambda(z)/3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx16.freitag.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "타원함수의 기본 평행사변형 경계에 극점이 없고, 내부 세 극점의 유수가 각각 \\(4,-1,r\\)이다. 정수 \\(r\\)을 구하라.",
    "why": "주기성 때문에 서로 마주 보는 변의 경계 적분이 상쇄된다. 유수 정리로 \\(4-1+r=0\\)이므로 \\(r=-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "cx16.freitag.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "격자 \\(\\Lambda\\)에 대한 타원함수 \\(f\\)가 극점 없이 전 평면에서 정칙이다. 반드시 성립하는 것은?",
    "why": "기본 평행사변형에서 유계이고 주기성으로 전 평면에서 유계이므로 Liouville 정리를 적용한다.",
    "choices": [
      "상수이다.",
      "일차 다항식이다.",
      "영점이 무한히 많아야 한다.",
      "격자가 직사각형이어야 한다."
    ],
    "answerIndex": 0
  },
  {
    "id": "cx16.freitag.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(1\\)과 \\(\\sqrt2\\)를 모두 주기로 갖는 전해석함수가 비상수일 수 있다.",
    "why": "정수 선형결합이 실수축에서 조밀하므로 연속성에 의해 모든 실수가 주기이다. 따라서 도함수가 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx16.freitag.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(E=\\mathbb C/\\Lambda\\)에서 서로 다른 점 \\(a,b,c,d\\)에 대해 \\(a+b=c+d\\)가 \\(E\\)에서 성립한다. 약수 \\([a]+[b]-[c]-[d]\\)에 대한 옳은 판정은?",
    "why": "타원곡선의 Abel 정리에 의해 차수가 0이고 군법상 합이 0인 약수는 주약수이다. 함수는 비영 상수배까지 유일하다.",
    "choices": [
      "주약수가 아니다.",
      "격자가 정사각형일 때만 주약수이다.",
      "차수가 2이다.",
      "주약수이며 대응 함수는 비영 상수배까지 유일하다."
    ],
    "answerIndex": 3
  },
  {
    "id": "cx16.freitag.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(E=\\mathbb C/\\Lambda\\)에서 \\(\\wp\\)의 세 유한 분기값을 \\(e_1,e_2,e_3\\)라 하자. 함수 \\(\\wp^{\\prime}(z)/(\\wp(z)-e_1)^2\\)의 사상 \\(E\\to\\mathbb P^1\\) 차수는? 정수로 답하라.",
    "why": "\\(e_1\\)에 대응하는 반주기에서 분자는 1차 영점, 분모는 4차 영점이다. 원점에서는 분자 3차 극점, 분모 4차 극점이므로 오히려 영점이다. 유일한 극점의 차수는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx16.freitag.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\Lambda\\subset\\Lambda^{\\prime}\\)가 지수 3의 격자 포함이고 \\(f\\)가 \\(\\Lambda^{\\prime}\\)에 대해 차수 2인 타원함수이다. \\(\\mathbb C/\\Lambda\\)에서의 차수는?",
    "why": "자연 사영은 비분기 3겹 덮개이다. 합성 사상의 차수는 \\(3\\cdot2=6\\)이다.",
    "choices": [
      "2",
      "6",
      "3",
      "9"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx16.freitag.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(E=\\mathbb C/\\Lambda\\)에서 원점에서만 극점을 허용하고 극점 차수가 최대 5인 타원함수들의 복소 벡터공간 차원은? 정수로 답하라.",
    "why": "종수 1의 Riemann–Roch 정리로 \\(\\ell(5[0])=5\\)이다. 실제 기저는 \\(1,\\wp,\\wp^{\\prime},\\wp^2,\\wp\\wp^{\\prime}\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("freitag1",5,["cx16.freitag.ch05"]);
MA.challenge.registerTopic("cx16.freitag.ch06",[
  {
    "id": "cx16.freitag.ch06.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "전 모듈러군의 무게 8 모듈러 형식 \\(f\\)에 대해 \\(f(-1/\\tau)\\)는?",
    "why": "행렬 \\(S\\)의 아래 행은 \\((1,0)\\)이므로 변환 인자는 \\(\\tau^8\\)이다.",
    "choices": [
      "\\(f(\\tau)\\)",
      "\\(\\tau^{-8}f(\\tau)\\)",
      "\\(\\tau^8 f(\\tau)\\)",
      "\\(-f(\\tau)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx16.freitag.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "전 모듈러군에 대해 \\(q=e^{2\\pi i\\tau}\\)에서 모듈러 형식의 전개가 \\(7q^3-2q^4+O(q^5)\\)이다. cusp \\(\\infty\\)에서의 소멸 차수는? 정수로 답하라.",
    "why": "전 모듈러군의 cusp 폭 1인 좌표 \\(q\\)에서 첫 비영 항의 지수는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx16.freitag.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "전 모듈러군에 대해 \\(E_4,E_6\\)를 상수항 1인 Eisenstein 급수라 하자. 다음 중 무게 12의 cusp form은?",
    "why": "\\(E_4^3-E_6^2=1728\\Delta\\)이고 두 항의 무게는 12, 상수항은 서로 상쇄된다.",
    "choices": [
      "\\(E_4^3-E_6^2\\)",
      "\\(E_4E_6\\)",
      "\\(E_4^3+E_6^2\\)",
      "\\(E_6^3\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx16.freitag.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자명한 multiplier를 갖는 전 모듈러군의 홀수 정수 무게 모듈러 형식 중 비영 형식이 존재한다.",
    "why": "\\(-I\\)는 모든 점을 고정하지만 홀수 무게에서 인자가 \\(-1\\)이므로 \\(f=-f\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx16.freitag.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(h\\)가 전 모듈러군에 대한 유리형 모듈러 함수라 하자. 미분 \\(h'(\\tau)\\)은 \\(\\tau\\mapsto-1/\\tau\\) 아래 어떻게 변환되는가?",
    "why": "불변성 \\(h(-1/\\tau)=h(\\tau)\\)을 미분하면 \\(h'(-1/\\tau)/\\tau^2=h'(\\tau)\\)이다.",
    "choices": [
      "\\(h'(-1/\\tau)=-h'(\\tau)\\)",
      "\\(h'(-1/\\tau)=h'(\\tau)\\)",
      "\\(h'(-1/\\tau)=\\tau^{-2}h'(\\tau)\\)",
      "\\(h'(-1/\\tau)=\\tau^2h'(\\tau)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx16.freitag.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "전 모듈러군의 비영 정칙 모듈러 형식 \\(f\\)의 무게가 50이고 cusp 차수가 2, \\(i\\)에서 차수가 1, \\(\\rho=e^{2\\pi i/3}\\)에서 차수가 2라고 하자. 이 세 점 이외의 서로 비동치인 영점들의 차수 합은? 정수로 답하라.",
    "why": "차수 공식에서 cusp는 1, \\(i\\)는 \\(1/2\\), \\(\\rho\\)는 \\(1/3\\)의 가중치를 갖는다. 나머지는 \\(50/12-2-1/2-2/3=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "cx16.freitag.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "전 모듈러군의 무게 2 정칙 모듈러 형식이 비영이라고 가정한다. 어떤 모순이 발생하는가?",
    "why": "\\(S\\) 변환에서 \\(f(i)=i^2 f(i)=-f(i)\\)이므로 \\(i\\)에서 적어도 1차 영점이다. 안정자 가중치 \\(1/2\\)만으로도 차수 공식의 총량 \\(2/12\\)를 초과한다. cusp 가중치는 1이고 모든 항은 비음수이다.",
    "choices": [
      "cusp에서 반드시 극점이 생긴다는 변환식 자체의 모순",
      "\\(i\\)에서 강제된 영점의 가중 차수가 총량을 초과한다.",
      "홀수 무게 조건을 위반한다.",
      "평행이동 불변성이 상수항을 1로 강제한다."
    ],
    "answerIndex": 1
  },
  {
    "id": "cx16.freitag.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "전 모듈러군의 무게 36 cusp form 공간의 복소 차원은? \\(M_* =\\mathbb C[E_4,E_6]\\) 및 \\(\\Delta\\)가 cusp ideal을 생성함을 사용해도 된다. 정수로 답하라.",
    "why": "\\(S_{36}=\\Delta M_{24}\\)이다. \\(4a+6b=24\\)의 비음수 정수해는 \\((6,0),(3,2),(0,4)\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx16.freitag.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "전 모듈러군의 모듈러 함수 \\(h=E_4^3/\\Delta\\)에 대한 옳은 설명은? 여기서 \\(\\rho=e^{2\\pi i/3}\\)이다.",
    "why": "\\(\\Delta\\)는 상반평면에서 비영이고 cusp에서 1차 영점을 갖는다. \\(E_4\\)는 \\(\\rho\\)에서 1차 영점이므로 \\(h\\)의 상반평면 차수는 3, 안정자 위수 3인 몫곡선에서의 차수는 1이다. cusp 폭은 1이다.",
    "choices": [
      "상반평면에서 극점이 있다.",
      "cusp에서 정칙이다.",
      "몫곡선에서 \\(\\rho\\)에 단순 영점, cusp에 단순 극점이 있다.",
      "몫곡선에서 \\(\\rho\\)에 3차 영점이 있다."
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("freitag1",6,["cx16.freitag.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx16.freitag.ch05.q01",
  "cx16.freitag.ch05.q02",
  "cx16.freitag.ch05.q03",
  "cx16.freitag.ch05.q04",
  "cx16.freitag.ch05.q05",
  "cx16.freitag.ch05.q06",
  "cx16.freitag.ch05.q07",
  "cx16.freitag.ch05.q08",
  "cx16.freitag.ch05.q09",
  "cx16.freitag.ch06.q01",
  "cx16.freitag.ch06.q02",
  "cx16.freitag.ch06.q03",
  "cx16.freitag.ch06.q04",
  "cx16.freitag.ch06.q05",
  "cx16.freitag.ch06.q06",
  "cx16.freitag.ch06.q07",
  "cx16.freitag.ch06.q08",
  "cx16.freitag.ch06.q09"
] });
