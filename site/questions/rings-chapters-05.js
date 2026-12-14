// Original bilingual chapter battles for lam1.
'use strict';
MA.challenge.registerTopic("rg05.lam.ch05",[
  {
    "id": "rg05.lam.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 사원수환 \\(\\mathbb H\\)의 중심은?",
    "why": "\\(i,j\\) 모두와 가환하는 사원수는 실수뿐이다.",
    "choices": [
      "\\(\\mathbb C\\)",
      "\\(\\mathbb R\\)",
      "\\(\\mathbb H\\)",
      "\\(\\mathbb Q\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "rg05.lam.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "나눗셈환에서 \\(ab=c\\), \\(a\\ne0\\)이면 \\(b\\)는?",
    "why": "왼쪽에서 \\(a^{-1}\\)을 곱한다.",
    "choices": [
      "\\(ca^{-1}\\)",
      "\\(ac\\)",
      "\\(a^{-1}c\\)",
      "\\(c^{-1}a\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "rg05.lam.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb H\\)에서 \\((2+i)(3-i)\\)의 실수부를 구하라. 답은 정수로 입력하라.",
    "why": "전개하면 \\(7+i\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "rg05.lam.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(K=\\mathbb C\\), \\(\\sigma\\)는 복소켤레이고 \\(ta=\\sigma(a)t\\)이다. \\((it)(2it)\\)의 \\(t^2\\) 계수를 구하라. 답은 정수로 입력하라.",
    "why": "계수는 \\(i\\sigma(2i)=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "rg05.lam.ch05.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "나눗셈환의 모든 영이 아닌 원소는 양쪽 역원을 갖는다.",
    "why": "나눗셈환의 정의이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "rg05.lam.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(K\\)의 자기동형 \\(\\sigma\\)의 위수가 정확히 3이다. 스큐 다항식환 \\(K[t;\\sigma]\\)에서 중심에 속하는 다항식은?",
    "why": "\\(t^3\\)은 모든 계수와 가환하며 1은 고정된다. 다른 후보의 차수는 3의 배수가 아니다.",
    "choices": [
      "\\(t\\)",
      "\\(t^2\\)",
      "\\(t^4+1\\)",
      "\\(t^3+1\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "rg05.lam.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "나눗셈환 \\(D\\)의 중심 \\(F\\)에 대해 \\([D:F]=5\\)라고 가정하자. 무엇이 성립하는가?",
    "why": "중심 밖의 \\(a\\)를 택하면 \\(F(a)\\)의 차수는 5를 나누고 1보다 크다. 따라서 \\(D=F(a)\\)가 되어 모순이다.",
    "choices": [
      "그러한 환은 존재하지 않는다.",
      "반드시 유한환이다.",
      "반드시 표수가 5이다.",
      "중심이 대수적으로 닫혀 있다."
    ],
    "answerIndex": 0
  },
  {
    "id": "rg05.lam.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "나눗셈환 \\(D\\)에서 \\(a,b\\ne0\\)이고 \\(ab=-ba\\), 표수는 2가 아니다. 반드시 성립하는 것은?",
    "why": "\\(a^2b=-aba=ba^2\\)이다. 사원수에서 \\(a=i,b=j\\)를 택하면 나머지는 거짓이다.",
    "choices": [
      "\\(a+b=0\\)",
      "\\(a^2b=ba^2\\)",
      "\\(ab=ba\\)",
      "\\(ab\\)는 중심에 속한다."
    ],
    "answerIndex": 1
  },
  {
    "id": "rg05.lam.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb H\\) 위 실수 선형사상 \\(T(q)=iq-qi+jq-qj\\)의 핵의 실수 차원을 구하라. 답은 정수로 입력하라.",
    "why": "\\(q=a+bi+cj+dk\\)를 대입하면 \\(T(q)=2di-2dj+2(c-b)k\\)이다. 따라서 \\(d=0,b=c\\)이고 자유변수는 두 개이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("lam1",5,["rg05.lam.ch05"]);
MA.challenge.registerTopic("rg05.lam.ch06",[
  {
    "id": "rg05.lam.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(1\\ne0\\)인 전순서환의 엄밀한 양의 원뿔 \\(P\\)에 반드시 속하지 않는 원소는?",
    "why": "엄밀한 양수는 0보다 커야 한다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 0
  },
  {
    "id": "rg05.lam.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원을 가진 전순서환에서 \\(a<0,b<0\\)이면?",
    "why": "\\(-a,-b>0\\)이고 그 곱은 \\(ab>0\\)이다.",
    "choices": [
      "\\(ab<0\\)",
      "\\(ab=0\\)",
      "\\(ab>0\\)",
      "\\(a+b>0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "rg05.lam.ch06.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Q((t))\\)의 순서를 0이 아닌 급수의 최저차항 계수 부호로 정한다. \\(n\\in\\{-2,-1,0,1,2\\}\\) 중 \\(t^n-2t>0\\)을 만족하는 것은 몇 개? 답은 정수로 입력하라.",
    "why": "\\(n<1\\)이면 최저차항 \\(t^n\\)의 계수가 양수이다. \\(n=1\\)이면 \\(-t\\), \\(n>1\\)이면 최저차항이 \\(-2t\\)여서 음수이다. 따라서 \\(3\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "rg05.lam.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R[x]\\)를 최고차항 계수의 부호로 순서화한다. \\(f=x^3-4x+2\\), \\(g=2x^3+x\\)일 때 \\(f-g\\)의 최고차항 계수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(f-g=-x^3-5x+2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "rg05.lam.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 전순서 나눗셈환에서 양수의 역원은 양수이다.",
    "why": "역원이 음수라면 양수와의 곱이 음수여서 \\(1>0\\)에 모순이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "rg05.lam.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Z\\times\\mathbb Z\\)에 사전식 순서를 주고 성분별 곱을 사용한다. 엄밀한 양의 원뿔이 곱에 닫혀 있지 않음을 보이는 양수 쌍은?",
    "why": "\\((1,-1)(0,1)=(0,-1)<0\\)이다. 다른 쌍의 곱은 양수이다.",
    "choices": [
      "\\((1,0),(1,1)\\)",
      "\\((0,2),(0,3)\\)",
      "\\((2,-1),(1,-2)\\)",
      "\\((1,-1),(0,1)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "rg05.lam.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(F\\)의 부분집합 \\(P\\)가 덧셈과 곱셈에 닫혀 있고 \\(F=P\\sqcup\\{0\\}\\sqcup(-P)\\)이다. \\(a<b\\iff b-a\\in P\\)로 정의할 때 어떤 결론이 옳은가?",
    "why": "분할은 삼분법, 덧셈 닫힘은 추이성, 곱셈 닫힘은 양수 곱의 양성을 준다. 추가 가정은 필요 없다.",
    "choices": [
      "부분순서만 얻는다.",
      "전순서체를 얻는다.",
      "유한체일 때만 가능하다.",
      "아르키메데스 가정이 추가로 필요하다."
    ],
    "answerIndex": 1
  },
  {
    "id": "rg05.lam.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(a^2=2\\)인 \\(a=\\sqrt2\\)를 포함한 체 \\(\\mathbb Q(a)\\)에 순서를 어떻게 주더라도 반드시 성립하는 것은?",
    "why": "\\(1+a\\)와 \\(1-a\\)의 곱은 \\(-1\\)이므로 두 원소의 부호는 반대이다. 두 실수 매장은 \\(a\\)의 부호를 서로 반대로 정하므로 나머지 선택지는 각각 어느 한 순서에서 실패한다.",
    "choices": [
      "\\(1+a>0\\)",
      "\\(1-a>0\\)",
      "\\(1+a\\)와 \\(1-a\\)의 부호가 반대이다.",
      "\\(1+a<0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "rg05.lam.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Q(\\sqrt2,\\sqrt3)\\)의 전순서체 순서 중 \\(\\sqrt2+\\sqrt3>0\\)이고 \\(\\sqrt2\\sqrt3<0\\)인 서로 다른 순서의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "유한 실대수적 확장의 순서는 실수 매장과 대응한다. 네 부호 조합 중 곱이 음수인 것은 두 개이고 \\(\\sqrt3\\)의 절댓값이 더 크므로 그 부호가 양수인 경우만 합이 양수이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("lam1",6,["rg05.lam.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rg05.lam.ch05.q01",
  "rg05.lam.ch05.q02",
  "rg05.lam.ch05.q03",
  "rg05.lam.ch05.q04",
  "rg05.lam.ch05.q05",
  "rg05.lam.ch05.q06",
  "rg05.lam.ch05.q07",
  "rg05.lam.ch05.q08",
  "rg05.lam.ch05.q09",
  "rg05.lam.ch06.q01",
  "rg05.lam.ch06.q02",
  "rg05.lam.ch06.q03",
  "rg05.lam.ch06.q04",
  "rg05.lam.ch06.q05",
  "rg05.lam.ch06.q06",
  "rg05.lam.ch06.q07",
  "rg05.lam.ch06.q08",
  "rg05.lam.ch06.q09"
] });
