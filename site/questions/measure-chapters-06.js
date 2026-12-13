// Original bilingual chapter battles for bartle.
'use strict';
MA.challenge.registerTopic("measure-bartle-04.ch12",[
  {
    "id": "measure-bartle-04.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수선에서 유리수 집합의 르베그 외측도는?",
    "why": "유리수를 열거하고 각 점을 길이 \\(\\varepsilon 2^{-n}\\)인 구간으로 덮으면 총 길이는 \\(\\varepsilon\\) 이하이다.",
    "choices": [
      "0",
      "1",
      "무한대",
      "정의되지 않음"
    ],
    "answerIndex": 0
  },
  {
    "id": "measure-bartle-04.ch12.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "외측도 \\(\\mu^*\\)에 대해 \\(A\\subset B\\), \\(\\mu^*(B)=0\\)이다. 반드시 성립하는 것은?",
    "why": "단조성과 비음성에 의해 \\(0\\leq\\mu^*(A)\\leq0\\)이다.",
    "choices": [
      "A는 공집합이다.",
      "A는 유한집합이다.",
      "\\(\\mu^*(A)=0\\)",
      "A=B"
    ],
    "answerIndex": 2
  },
  {
    "id": "measure-bartle-04.ch12.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "르베그 외측도로 \\([0,3]\\cup[2,7]\\)의 외측도를 구하라. 답은 정수로 입력하라.",
    "why": "합집합은 \\([0,7]\\)이고 구간의 외측도는 길이이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "measure-bartle-04.ch12.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "집합 \\(X\\)의 부분집합에 대해 \\(\\nu(A)=0\\) (A가 가산), 그 외에는 1로 정의한다. 옳은 것은?",
    "why": "가산집합의 가산 합집합은 가산이다. 합집합이 비가산이면 적어도 한 항의 값이 1이다. 공집합 조건과 단조성도 성립한다.",
    "choices": [
      "단조성이 실패한다.",
      "외측도이다.",
      "가산 준가법성이 실패한다.",
      "공집합의 값은 1이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "measure-bartle-04.ch12.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 자연수 n에 대해 \\(\\mu^*(A_n)=0\\)이면 \\(\\mu^*(\\bigcup_n A_n)=0\\)이다.",
    "why": "가산 준가법성으로 합집합의 값은 0 이하이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "measure-bartle-04.ch12.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\{a,b,c\\}\\)에서 덮개로 \\(\\{a,b\\},\\{b,c\\},X\\)만 허용하고 비용은 각각 2, 3, 6이다. 덮개 비용 합의 하한으로 만든 외측도에서 \\(\\mu^*(X)\\)와 \\(\\mu^*(\\{b\\})\\)의 순서쌍은?",
    "why": "X는 전체 집합 하나 또는 두 작은 집합 모두로 덮어야 하므로 최소 비용은 5이다. b는 첫 집합으로 비용 2에 덮인다.",
    "choices": [
      "(6,2)",
      "(5,3)",
      "(6,3)",
      "(5,2)"
    ],
    "answerIndex": 3
  },
  {
    "id": "measure-bartle-04.ch12.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\{a,b,c\\}\\) 위의 두 측도 \\(\\mu_1,\\mu_2\\)가 \\(a,b,c\\)에 각각 질량 \\((4,4,0)\\), \\((3,3,7)\\)을 준다. 외측도 \\(\\nu(S)=\\max\\{\\mu_1(S),\\mu_2(S)\\}\\)에 대해 \\(X\\)를 비어 있지 않은 두 집합 \\(E,F\\)로 분할할 때 \\(\\nu(E)+\\nu(F)\\)의 최솟값을 정수로 입력하라.",
    "why": "어느 분할에서나 한 부분은 한원소 집합이다. 그 원소가 \\(a\\)나 \\(b\\)이면 비용 합은 \\(4+10=14\\)이고, \\(c\\)이면 \\(7+8=15\\)이므로 최솟값은 14이다.",
    "written": {
      "type": "integer",
      "expected": "14"
    }
  },
  {
    "id": "measure-bartle-04.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "무한집합 X에서 유한집합의 값은 0, 무한집합의 값은 1인 함수가 있다. X가 가산무한일 때 외측도가 아닌 이유는?",
    "why": "한원소 집합의 가산 합집합 X의 값은 1이지만 각 항의 값의 합은 0이다.",
    "choices": [
      "비음성이 실패한다.",
      "유한 준가법성이 실패한다.",
      "가산 준가법성이 실패한다.",
      "단조성이 실패한다."
    ],
    "answerIndex": 2
  },
  {
    "id": "measure-bartle-04.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "외측도에서 \\(\\mu^*(A)=9\\), \\(\\mu^*(B)=4\\), \\(\\mu^*(A\\cup B)=11\\)이다. \\(\\mu^*(A\\setminus B)\\)의 가능한 최솟값을 모든 외측도와 집합에 걸쳐 구하라. 답은 정수로 입력하라.",
    "why": "합집합을 차집합과 B로 덮으면 하한은 7이다. 세 점에 각각 7,2,2의 질량을 주고 A는 첫 두 점, B는 마지막 두 점으로 택하면 달성된다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  }
]);
MA.challenge.assignTopics("bartle",12,["measure-bartle-04.ch12"]);
MA.challenge.registerTopic("measure-bartle-04.ch16",[
  {
    "id": "measure-bartle-04.ch16.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "외측도 \\(\\mu^*\\)에서 E가 Carathéodory 가측이면 임의의 T에 대해 성립하는 식은?",
    "why": "가측성의 정의는 E와 그 여집합에 의한 모든 T의 분할에서 등식이 성립하는 것이다.",
    "choices": [
      "\\(\\mu^*(T)=\\mu^*(E)\\)",
      "\\(\\mu^*(T)=\\mu^*(T\\cap E)+\\mu^*(T\\setminus E)\\)",
      "\\(\\mu^*(T\\cap E)=0\\)",
      "\\(\\mu^*(T\\setminus E)=0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "measure-bartle-04.ch16.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mu^*(T)=13\\)이고 E는 Carathéodory 가측이며 \\(\\mu^*(T\\cap E)=5\\)이다. \\(\\mu^*(T\\setminus E)\\)는? 답은 정수로 입력하라.",
    "why": "가측 분할의 등식으로 13에서 5를 빼면 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "measure-bartle-04.ch16.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 점 이상인 X에서 공집합의 값은 0, 모든 비공집합의 값은 1인 외측도를 생각하자. 가측집합은?",
    "why": "비자명한 E에 대해 T=X로 두면 분할의 합은 2이지만 전체 값은 1이다. 공집합과 X는 가측이다.",
    "choices": [
      "공집합과 X만",
      "모든 부분집합",
      "모든 한원소 집합",
      "모든 유한집합"
    ],
    "answerIndex": 0
  },
  {
    "id": "measure-bartle-04.ch16.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "외측도에서 \\(\\mu^*(N)=0\\)이다. 임의의 A에 대해 반드시 성립하는 것은?",
    "why": "단조성과 준가법성으로 \\(\\mu^*(A\\setminus N)\\leq\\mu^*(A)\\leq\\mu^*(A\\setminus N)+0\\)이다.",
    "choices": [
      "A는 가측이다.",
      "N은 공집합이다.",
      "\\(\\mu^*(A)=0\\)",
      "\\(\\mu^*(A\\setminus N)=\\mu^*(A)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "measure-bartle-04.ch16.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "서로소인 두 집합 중 하나가 Carathéodory 가측이면 두 집합의 합집합에 대해 외측도의 가법성이 성립한다.",
    "why": "가측인 집합을 E, 합집합을 T로 두고 가측성 등식을 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "measure-bartle-04.ch16.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mu^*(X)=\\infty\\)이고 E와 그 여집합의 외측도도 모두 무한대이다. 이 정보로 E의 가측성을 판단하면?",
    "why": "T=X에서 등식은 성립하지만 모든 T에 대한 검사가 필요하다. 예를 들어 무한 계수측도에서는 모든 집합이 가측이다. 반면 자연수의 무한 쌍 분할에서 만나는 쌍의 개수를 세는 외측도는 각 쌍을 가르는 E를 가측으로 만들지 않는다.",
    "choices": [
      "반드시 가측",
      "반드시 비가측",
      "판단할 수 없다.",
      "E는 영집합이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "measure-bartle-04.ch16.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "X가 서로소인 세 블록으로 분할되고 크기는 각각 2,3,4이다. 외측도는 집합이 만나는 블록의 개수이다. Carathéodory 가측 부분집합은 몇 개인가? 답은 정수로 입력하라.",
    "why": "블록을 가르면 그 블록을 T로 택할 때 1이 2로 분할된다. 블록의 합집합은 모든 T에서 블록 수가 정확히 분할된다. 따라서 가측집합은 블록의 합집합뿐이며 \\(2^3=8\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "measure-bartle-04.ch16.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "외측도 \\(\\mu^*\\)에서 서로소인 가측집합 \\(E_n\\)과 임의의 T에 대해 \\(\\mu^*(T\\cap\\bigcup_n E_n)\\)을 구하는 올바른 방법은?",
    "why": "\\(S=T\\cap\\bigcup_n E_n\\)에 유한 가측 분할을 반복 적용하면 모든 유한 부분합은 \\(\\mu^*(S)\\) 이하이다. 극한을 취한 뒤 가산 준가법성을 적용하면 반대 부등식도 얻는다.",
    "choices": [
      "가산 준가법성만으로 등식을 얻는다.",
      "유한 가측 분할과 가산 준가법성을 함께 사용한다.",
      "T가 가측이라고 가정해야 한다.",
      "전체 외측도가 유한이라고 가정해야 한다."
    ],
    "answerIndex": 1
  },
  {
    "id": "measure-bartle-04.ch16.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "외측도 \\(\\mu^*\\)에서 \\(E_1\\subseteq E_2\\subseteq\\cdots\\)는 Carathéodory 가측이고 \\(T\\)는 임의의 집합이다. \\(\\mu^*(T)=17\\), \\(\\mu^*(T\\cap E_1)=2\\), \\(\\mu^*(T\\cap(E_{n+1}\\setminus E_n))=6\\cdot2^{-n}\\) (\\(n\\ge1\\))이면 \\(\\mu^*(T\\setminus\\bigcup_{n\\ge1}E_n)\\)을 정수로 입력하라.",
    "why": "\\(E_1\\)과 연속한 차집합들은 서로소 가측집합이다. \\(T\\)가 가측일 필요 없이 이 집합들로 분할하면 \\(\\mu^*(T\\cap\\bigcup_n E_n)=2+\\sum_{n\\ge1}6\\cdot2^{-n}=8\\)이다. 가측인 합집합을 이용한 마지막 분할에서 \\(17-8=9\\)를 얻는다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  }
]);
MA.challenge.assignTopics("bartle",16,["measure-bartle-04.ch16"]);
