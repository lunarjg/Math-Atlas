// Original bilingual chapter battles for roman-ft.
'use strict';
MA.challenge.registerTopic("fi01.roman.ch02",[
  {
    "id": "fi01.roman.ch02.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q(\\sqrt{7})\\)의 유리수체 위 기저는?",
    "why": "\\(X^2-7\\)은 유리수 근이 없는 이차식이다.",
    "choices": [
      "\\(\\{1\\}\\)",
      "\\(\\{1,\\sqrt7\\}\\)",
      "\\(\\{1,7\\}\\)",
      "\\(\\{1,\\sqrt7,7\\}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi01.roman.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q(\\sqrt{11})\\)에서 \\((\\sqrt{11}+1)^{-1}\\)은?",
    "why": "켤레를 이용하면 분모가 \\(11-1=10\\)이다.",
    "choices": [
      "\\((\\sqrt{11}+1)/10\\)",
      "\\((\\sqrt{11}-1)/12\\)",
      "\\((\\sqrt{11}-1)/10\\)",
      "\\((1-\\sqrt{11})/10\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi01.roman.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([\\mathbb Q(\\sqrt[5]{3}):\\mathbb Q]\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(X^5-3\\)은 소수 3에 대한 Eisenstein 판정법으로 기약이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "fi01.roman.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "초월원 \\(t\\)에 대해 \\(\\mathbb Q(t)\\)에서 유리수체 위 대수적인 원소는?",
    "why": "비상수 유리함수 \\(r(t)\\)에 대해 \\(t\\)는 \\(\\mathbb Q(r(t))\\) 위 대수적이다. 따라서 \\(r(t)\\)가 대수적이면 모순이다.",
    "choices": [
      "\\(t^2\\)",
      "\\(1/t\\)",
      "\\(t/(t+1)\\)",
      "\\(3/7\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fi01.roman.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q(\\sqrt{2},\\sqrt{8})\\)는 유리수체 위 차수 4이다.",
    "why": "\\(\\sqrt8=2\\sqrt2\\)이므로 차수는 2이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi01.roman.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(\\alpha=\\sqrt[3]{2}\\)에 대해 \\(\\beta=(1+\\alpha)/(1-\\alpha)\\)라 하자. \\(\\beta\\)의 \\(\\mathbb Q\\) 위 최소다항식은?",
    "why": "\\(\\alpha=(\\beta-1)/(\\beta+1)\\)이므로 \\(\\mathbb Q(\\beta)=\\mathbb Q(\\alpha)\\)이고 차수는 \\(3\\)이다. \\((\\beta-1)^3=2(\\beta+1)^3\\)을 정리한 일계수 삼차식은 최소다항식이다.",
    "choices": [
      "\\(X^3+9X^2+3X+3\\)",
      "\\(X^3-9X^2+3X-3\\)",
      "\\(X^3+3X^2+9X+3\\)",
      "\\(X^3-2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fi01.roman.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=\\mathbb Q(\\sqrt2+\\sqrt3)\\)의 유리수체 위 차수를 구하라. 답은 정수로 입력하라.",
    "why": "생성원의 역수는 \\(\\sqrt3-\\sqrt2\\)이므로 두 제곱근이 모두 속한다. \\(\\sqrt3\\notin\\mathbb Q(\\sqrt2)\\)는 \\((a+b\\sqrt2)^2=3\\)에서 \\(ab=0\\)으로 확인된다. 탑 법칙으로 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "fi01.roman.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 확대 \\(E/F\\)의 차수가 15이고 \\(a,b\\in E\\)의 최소다항식 차수가 각각 3, 5이다. 반드시 성립하는 것은?",
    "why": "\\([F(a,b):F]\\)는 3과 5의 공배수이며 15의 약수이다.",
    "choices": [
      "\\(F(a)=F(b)\\)",
      "\\(F(a,b)=E\\)",
      "\\(b\\in F(a)\\)",
      "\\(a\\in F(b)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi01.roman.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "초월원 \\(t\\)에 대해 \\([\\mathbb Q(t):\\mathbb Q(t^6+t^2)]\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(Y\\)가 독립 변수이면 \\(X^6+X^2-Y\\)는 \\(\\mathbb Q[X,Y]\\)에서 기약이다. \\(Y\\)에 관한 일차식이고 최고차 계수가 단위이기 때문이다. Gauss 보조정리로 \\(\\mathbb Q(Y)[X]\\)에서도 기약이며 \\(Y=t^6+t^2\\)로 치환한다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("roman-ft",2,["fi01.roman.ch02"]);
MA.challenge.registerTopic("fi01.roman.ch03",[
  {
    "id": "fi01.roman.ch03.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q(\\sqrt{-7})\\)에서 \\(\\mathbb C\\)로 가는 유리수체 매장의 생성원 상으로 가능한 것은?",
    "why": "상은 \\(X^2+7\\)의 근이어야 한다.",
    "choices": [
      "\\(7\\)",
      "\\(\\sqrt7\\)",
      "\\(-i\\sqrt7\\)",
      "\\(0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi01.roman.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F=\\mathbb F_3(t)\\)에서 \\(t\\)는 초월원이다. 다음 중 비분리 기약다항식은?",
    "why": "\\(X^3-t\\)는 \\(t\\)에 대한 Eisenstein 판정법으로 기약이고 도함수가 0이다. 나머지는 도함수와 공통근이 없다.",
    "choices": [
      "\\(X^3-t\\)",
      "\\(X^2-t\\)",
      "\\(X^3-X-t\\)",
      "\\(X-t\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fi01.roman.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_{2^7}\\)에서 그 대수적 폐포로 가는 \\(\\mathbb F_2\\)-매장의 수는? 답은 정수로 입력하라.",
    "why": "유한체 확대는 분리적이며 차수는 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "fi01.roman.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표수 5인 체 위 기약다항식 \\(f\\)가 비분리적일 필요충분조건은?",
    "why": "기약성이 있으므로 중근 조건 \\(\\gcd(f,f^{\\prime})\\ne1\\)은 \\(f^{\\prime}=0\\)과 동치이다.",
    "choices": [
      "\\(f(0)=0\\)",
      "\\(f^{\\prime}=0\\)",
      "\\(\\deg f=2\\)",
      "\\(f^{\\prime}=1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi01.roman.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표수 0인 체의 모든 유한 확대는 분리적이다.",
    "why": "비상수 기약다항식의 도함수는 0이 아니고 차수가 더 낮으므로 서로소이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fi01.roman.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 \\(3\\)인 체의 유한 확대 \\(K\\subset M\\subset L\\)에서 \\([L:K]=54\\), \\([M:K]=6\\)이다. \\(K\\)의 대수적 폐포로의 \\(K\\)-매장은 \\(L\\)에서 \\(6\\)개, \\(M\\)에서 \\(2\\)개이다. \\(( [L:M]_{\\mathrm{sep}},[L:M]_{\\mathrm{insep}} )\\)는?",
    "why": "분리 차수는 탑에서 곱해지므로 \\([L:M]_{\\mathrm{sep}}=6/2=3\\)이다. 전체 차수는 \\(54/6=9\\)이고, 이를 분리 차수로 나누면 비분리 차수는 \\(3\\)이다.",
    "choices": [
      "\\((1,9)\\)",
      "\\((3,1)\\)",
      "\\((9,1)\\)",
      "\\((3,3)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fi01.roman.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=\\mathbb F_5(t)\\), \\(L=K(t^{1/5},\\sqrt2)\\)라 하자. \\(t\\)는 초월원이고 근들은 대수적 폐포에서 택한다. \\(L/K\\)의 매장 수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(t^{1/5}\\)는 유일한 상을 갖는다. \\(K(t^{1/5})\\)는 유리함수체이고 상수체는 \\(\\mathbb F_5\\)이다. 2는 그 상수체에서 제곱이 아니므로 이차 분리 확대가 남아 두 매장이 존재한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "fi01.roman.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 2인 유한 확대 \\(L/K\\)의 차수가 12이고 매장 수가 3이다. 반드시 성립하는 것은?",
    "why": "최대 분리 부분확대 \\(S/K\\)의 차수는 3이고 \\(L/S\\)는 순수 비분리 차수 4이다.",
    "choices": [
      "전체 확대는 분리적이다.",
      "전체 확대는 순수 비분리적이다.",
      "차수 3인 분리 중간체가 존재한다.",
      "차수 12인 분리 중간체가 존재한다."
    ],
    "answerIndex": 2
  },
  {
    "id": "fi01.roman.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=\\mathbb F_2(s,t)\\)에서 \\(s,t\\)는 대수적으로 독립이다. \\(L=K(\\sqrt{s},\\sqrt{t})\\)의 비분리 차수를 구하라. 답은 정수로 입력하라.",
    "why": "먼저 \\(X^2-s\\)는 \\(s\\)에 대해 Eisenstein이다. 다음 체는 \\(\\mathbb F_2(\\sqrt{s},t)\\)이고 \\(X^2-t\\)는 \\(t\\)에 대해 Eisenstein이다. 두 확대 모두 순수 비분리이므로 차수의 곱 4가 답이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("roman-ft",3,["fi01.roman.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fi01.roman.ch02.q01",
  "fi01.roman.ch02.q02",
  "fi01.roman.ch02.q03",
  "fi01.roman.ch02.q04",
  "fi01.roman.ch02.q05",
  "fi01.roman.ch02.q06",
  "fi01.roman.ch02.q07",
  "fi01.roman.ch02.q08",
  "fi01.roman.ch02.q09",
  "fi01.roman.ch03.q01",
  "fi01.roman.ch03.q02",
  "fi01.roman.ch03.q03",
  "fi01.roman.ch03.q04",
  "fi01.roman.ch03.q05",
  "fi01.roman.ch03.q06",
  "fi01.roman.ch03.q07",
  "fi01.roman.ch03.q08",
  "fi01.roman.ch03.q09"
] });
