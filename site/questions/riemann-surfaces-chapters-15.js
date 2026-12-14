// Original bilingual chapter battles for forster.
'use strict';
MA.challenge.registerTopic("rs15.forster.ch24",[
  {
    "id": "rs15.forster.ch24.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "영역에서 분포 의미로 \\(\\bar\\partial u=0\\)인 국소 적분 가능 함수는 거의 어디서나 어떤 함수와 일치하는가?",
    "why": "Weyl 보조정리의 정칙 함수 버전이다.",
    "choices": [
      "상수 함수만",
      "정칙 함수",
      "임의의 연속 함수",
      "반정칙 함수만"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs15.forster.ch24.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수값 국소 적분 가능 함수 \\(u\\)가 분포 의미로 \\(\\Delta u=0\\)을 만족한다. 어떤 결론이 성립하는가?",
    "why": "조화 함수 버전의 Weyl 보조정리에 의해 매끄러운 조화 대표가 존재한다.",
    "choices": [
      "반드시 유계이다",
      "반드시 상수이다",
      "조화 대표가 존재한다",
      "반드시 양수이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs15.forster.ch24.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(u\\)가 약한 의미로 정칙일 때 내부에서 평활화한 \\(u*\\rho_\\varepsilon\\)의 성질은?",
    "why": "분포 미분은 평활화와 교환하므로 반정칙 미분이 0이다.",
    "choices": [
      "정칙이다",
      "항상 상수이다",
      "항상 실수값이다",
      "항상 0이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs15.forster.ch24.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\bar\\partial=(\\partial_x+i\\partial_y)/2\\)일 때 \\(\\bar\\partial(6\\bar z-2z)\\)의 값을 구하라. 답은 정수로 입력하라.",
    "why": "\\(\\bar\\partial\\bar z=1\\), \\(\\bar\\partial z=0\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "rs15.forster.ch24.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "국소 적분 가능 함수가 한 점에서만 값을 바꾸면 그 분포 미분은 변하지 않는다.",
    "why": "적분에서 영측도 집합은 무시된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs15.forster.ch24.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판에서 \\(u(z)=1/z\\) (원점의 값은 0)이다. Weyl 보조정리를 적용하여 원점까지 정칙 대표를 얻을 수 없는 이유는?",
    "why": "국소 적분은 가능하지만 \\(\\bar\\partial u=\\pi\\delta_0\\)이다.",
    "choices": [
      "국소 적분 불가능하다",
      "원점 밖에서도 정칙이 아니다",
      "원판이 연결되지 않았다",
      "분포 반정칙 미분이 0이 아니다"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs15.forster.ch24.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 영역에서 실수값 \\(u\\in L^1_{loc}\\)가 \\(\\bar\\partial u=0\\)을 분포 의미로 만족한다. 가장 강한 결론은?",
    "why": "정칙 대표의 허수부는 연속이며 거의 어디서나 0이므로 항상 0이다. 열린 사상 정리에 의해 상수이다.",
    "choices": [
      "모든 점에서 반드시 0",
      "거의 어디서나 실수 상수",
      "임의의 비상수 조화 함수 가능",
      "정칙 대표가 없다"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs15.forster.ch24.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판에서 \\(\\bar\\partial u=4z+6\\bar z\\)가 분포 의미로 성립한다. \\(v=u-4z\\bar z-3\\bar z^2\\)의 정칙 대표가 존재한다. \\(\\Delta u\\)의 상수값을 구하라. 답은 정수로 입력하라.",
    "why": "\\(\\Delta=4\\partial\\bar\\partial\\)이므로 \\(4\\cdot4=16\\)이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "rs15.forster.ch24.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판에서 \\(u\\in L^1_{loc}\\), \\(\\bar\\partial u=0\\)이고 \\(\\int_{|z|<1/2}u\\,dA=-3\\pi/4\\)이다. 정칙 대표의 원점 값을 구하라. 답은 정수로 입력하라.",
    "why": "Weyl 보조정리와 면적 평균값 성질로 적분을 \\(\\pi/4\\)로 나누면 된다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  }
]);
MA.challenge.assignTopics("forster",24,["rs15.forster.ch24"]);
MA.challenge.registerTopic("rs15.forster.ch28",[
  {
    "id": "rs15.forster.ch28.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z+\\lambda)-f(z)=c(\\lambda)\\)가 모든 격자 원소에 대해 성립하고 우변이 상수이다. \\(c\\)의 성질은?",
    "why": "두 평행이동을 합성하면 증분이 더해진다.",
    "choices": [
      "가법적이다",
      "곱셈적이다",
      "항상 양수이다",
      "항상 단사이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs15.forster.ch28.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "격자 \\(\\Lambda\\)에 대한 상수 가법적 automorphy를 갖는 정칙 함수 \\(f\\)의 도함수는?",
    "why": "증분 관계를 미분하면 주기성이 얻어진다.",
    "choices": [
      "항상 영함수",
      "항상 단사",
      "격자 주기적",
      "반정칙"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs15.forster.ch28.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "같은 가법적 증분을 갖는 두 함수의 차는 어떤 성질을 갖는가?",
    "why": "증분을 빼면 0이 된다.",
    "choices": [
      "항상 0",
      "항상 선형",
      "항상 극점을 갖는다",
      "불변 함수이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs15.forster.ch28.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z+1)-f(z)=-4\\)이다. \\(f(z-3)-f(z)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "역방향 증분은 4이며 세 번 더한다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "rs15.forster.ch28.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb C\\) 위의 유리형 함수 \\(f\\)가 격자 평행이동에 대해 상수 가법 증가량을 가진다. 극점의 여공간에서 \\(\\exp(f)\\)가 격자 주기적일 필요충분조건은 모든 증가량이 \\(2\\pi i\\mathbb Z\\)에 속하는 것이다.",
    "why": "평행이동하면 지수함수에 증가량의 지수값이 곱해진다. 극점 밖에서 지수함수는 영이 아니므로 주기성은 이 인자가 \\(1\\)인 것과 동치이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs15.forster.ch28.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "전해석 함수 \\(f\\)가 \\(f(z+1)-f(z)=2\\), \\(f(z+i)-f(z)=b\\)를 만족한다. 가능한 \\(b\\)는?",
    "why": "도함수는 이중 주기적 전해석 함수이므로 유계이고 상수이다. 첫 증분으로 기울기가 2이므로 둘째는 \\(2i\\)이다.",
    "choices": [
      "\\(2\\)",
      "\\(2i\\)",
      "\\(-2i\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs15.forster.ch28.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정칙 함수 \\(f\\)가 \\(f(z+1)-f(z)=z\\), \\(f(z+i)-f(z)=0\\)을 복소평면 전체에서 만족할 수 있는가?",
    "why": "두 이동 순서를 비교하면 혼합 증분이 각각 \\(i\\)와 0이 되어 모순이다.",
    "choices": [
      "가능하며 상수 함수이다",
      "가능하며 이차 함수이다",
      "불가능하며 이동의 호환 조건이 실패한다",
      "불가능하며 첫 증분이 비상수라는 이유만으로 충분하다"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs15.forster.ch28.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리형 함수 \\(f\\)가 \\(f(z+1)-f(z)=0\\), \\(f(z+i)-f(z)=6\\pi i\\)를 만족한다. 경계에 극점이 없는 양의 방향 기본 정사각형 내부에서 모든 잔여의 합을 구하라. 답은 정수로 입력하라.",
    "why": "수직 변 적분은 상쇄되고 수평 변 적분의 합은 \\(-6\\pi i\\)이다. 잔여 정리로 \\(-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "rs15.forster.ch28.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "전해석 함수 \\(f\\)가 \\(f(z+1)-f(z)=2z+1\\), \\(f(z+i)-f(z)=2iz-1\\)을 만족하고 \\(f(0)=7\\)이다. \\(f(3+i)\\)의 실수부를 구하라. 답은 정수로 입력하라.",
    "why": "\\(f(z)-z^2\\)는 이중 주기적 전해석 함수이므로 상수 7이다. \\((3+i)^2+7=15+6i\\)이다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  }
]);
MA.challenge.assignTopics("forster",28,["rs15.forster.ch28"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rs15.forster.ch24.q01",
  "rs15.forster.ch24.q02",
  "rs15.forster.ch24.q03",
  "rs15.forster.ch24.q04",
  "rs15.forster.ch24.q05",
  "rs15.forster.ch24.q06",
  "rs15.forster.ch24.q07",
  "rs15.forster.ch24.q08",
  "rs15.forster.ch24.q09",
  "rs15.forster.ch28.q01",
  "rs15.forster.ch28.q02",
  "rs15.forster.ch28.q03",
  "rs15.forster.ch28.q04",
  "rs15.forster.ch28.q05",
  "rs15.forster.ch28.q06",
  "rs15.forster.ch28.q07",
  "rs15.forster.ch28.q08",
  "rs15.forster.ch28.q09"
] });
