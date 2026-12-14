// Original bilingual chapter battles for cohn-measure.
'use strict';
MA.challenge.registerTopic("me19.cohn.ch03",[
  {
    "id": "me19.cohn.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "르베그 측도에서 \\(f_n=n\\mathbf1_{(0,1/n)}\\)의 수렴 성질은?",
    "why": "모든 점에서 0으로 수렴하지만 \\(\\int |f_n|=1\\)이다.",
    "choices": [
      "균등 수렴한다",
      "거의 어디서나 수렴하지만 \\(L^1\\) 수렴하지 않는다",
      "측도 수렴하지 않는다",
      "0으로 \\(L^1\\) 수렴한다"
    ],
    "answerIndex": 1
  },
  {
    "id": "me19.cohn.ch03.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "확률공간에서 \\(\\int |f_n-f|^2\\to0\\)이면 반드시 성립하는 것은?",
    "why": "체비쇼프 부등식으로 측도 수렴을 얻는다. 전체 수열의 점별 수렴이나 균등 수렴은 보장되지 않는다.",
    "choices": [
      "균등 수렴",
      "모든 점에서 수렴",
      "측도 수렴",
      "어느 점에서도 수렴하지 않음"
    ],
    "answerIndex": 2
  },
  {
    "id": "me19.cohn.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([0,1]\\)에서 \\(f_n(x)=3x^n+2\\)이다. \\(\\lim_n\\int_0^1 f_n(x)\\,dx\\)를 구하라. 답은 정수로 입력하라.",
    "why": "적분은 \\(3/(n+1)+2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "me19.cohn.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "르베그 측도 공간 \\(\\mathbb R\\)에서 \\(f_n=\\mathbf1_{[n,n+2]}\\)이다. 옳은 것은?",
    "why": "각 점에서 결국 0이지만 \\(\\mu(|f_n|>1/2)=2\\)이다.",
    "choices": [
      "점별 수렴하지만 0으로 측도 수렴하지 않는다",
      "0으로 균등 수렴한다",
      "0으로 \\(L^1\\) 수렴한다",
      "점별 극한이 없다"
    ],
    "answerIndex": 0
  },
  {
    "id": "me19.cohn.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 측도 공간에서 거의 어디서나 수렴하는 가측 함수열은 측도 수렴한다.",
    "why": "각 양의 \\(\\varepsilon\\)에 대해 오차 사건의 지시함수에 지배수렴정리를 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "me19.cohn.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mu(X)<\\infty\\)이고 \\(f_n\\to f\\)가 측도 수렴하며 \\(|f_n|\\le g\\in L^1\\)이다. 반드시 성립하는 것은?",
    "why": "모든 부분수열에서 거의 어디서나 수렴하는 부분수열을 뽑아 지배수렴을 적용한다. \\(L^1\\) 오차가 0으로 가지 않는 부분수열은 모순이다.",
    "choices": [
      "전체 수열이 모든 점에서 수렴",
      "균등 수렴",
      "반드시 \\(L^2\\) 수렴",
      "\\(L^1\\) 수렴"
    ],
    "answerIndex": 3
  },
  {
    "id": "me19.cohn.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb N=\\{1,2,\\ldots\\}\\)에 계수 측도를 주고 \\(f_n(k)=2\\mathbf1_{k\\le n}/2^k+3\\mathbf1_{k=n}\\)이라 하자. \\(\\lim_n\\int f_n-\\int\\lim_n f_n\\)을 구하라. 답은 정수로 입력하라.",
    "why": "점별 극한은 \\(2/2^k\\)로 적분은 2이다. 각 적분은 \\(2(1-2^{-n})+3\\)이므로 차는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "me19.cohn.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "확률공간에서 \\(\\mu(A_n)=1/n^3\\)이고 \\(f_n=n^2\\mathbf1_{A_n}\\)이다. 사건들의 독립성을 가정하지 않는다. 수렴에 대한 설명으로 옳은 것은?",
    "why": "첫 번째 Borel–Cantelli 보조정리로 거의 모든 점에서 결국 사라진다. 또한 \\(\\int |f_n|^p=n^{2p-3}\\)이므로 양의 \\(p\\)에 대해 이 적분이 0으로 가는 조건은 \\(p<3/2\\)이다.",
    "choices": [
      "거의 어디서나 수렴하지만 \\(L^1\\)에서는 수렴하지 않는다",
      "거의 어디서나 그리고 \\(L^1\\)에서 0으로 수렴하지만 \\(L^{3/2}\\)에서는 수렴하지 않는다",
      "\\(L^{3/2}\\)에서 수렴하지만 \\(L^1\\)에서는 수렴하지 않는다",
      "\\(L^2\\)에서 수렴하지만 거의 어디서나 수렴하지는 않는다"
    ],
    "answerIndex": 1
  },
  {
    "id": "me19.cohn.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\([0,1]\\)에서 \\(A_n=(0,2/n)\\), \\(B_n=(1/n,3/n)\\)라 하고 \\(n\\ge 3\\)으로 둔다. \\(f_n=3n\\mathbf1_{A_n}-2n\\mathbf1_{B_n}\\)일 때 \\(\\lim_n\\int_0^1 |f_n|^2\\,dx/n\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(A_n\\setminus B_n\\), \\(A_n\\cap B_n\\), \\(B_n\\setminus A_n\\)은 각각 측도가 \\(1/n\\)이다. 세 부분에서 \\(f_n/n\\)은 각각 \\(3,1,-2\\)이므로 적분을 \\(n\\)으로 나누면 \\(9+1+4=14\\)이다. 그런데 점별 극한은 0이다.",
    "written": {
      "type": "integer",
      "expected": "14"
    }
  }
]);
MA.challenge.assignTopics("cohn-measure",3,["me19.cohn.ch03"]);
MA.challenge.registerTopic("me19.cohn.ch04",[
  {
    "id": "me19.cohn.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "세 점의 부호 측도 질량이 \\((2,-5,1)\\)이다. 전체 공간의 Hahn 음집합으로 가능한 것은?",
    "why": "음집합의 모든 부분집합은 비양의 측도를 가져야 하고 여집합은 양집합이어야 한다.",
    "choices": [
      "첫째 점",
      "셋째 점",
      "둘째 점",
      "세 점 전체"
    ],
    "answerIndex": 2
  },
  {
    "id": "me19.cohn.ch04.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "네 점의 부호 측도 질량이 \\((4,-2,-7,3)\\)이다. 전체 변동량을 구하라. 답은 정수로 입력하라.",
    "why": "한 점씩 분할하면 절댓값의 합 \\(4+2+7+3=16\\)을 얻으며 삼각부등식으로 최대이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "me19.cohn.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\nu(E)=\\int_E(x-1)\\,dx\\)를 \\([0,3]\\)에서 정의한다. Jordan 양부분의 밀도는?",
    "why": "밀도의 양부분을 취하면 서로소인 양·음부분 분해를 얻는다.",
    "choices": [
      "\\(\\max(x-1,0)\\)",
      "\\(|x-1|\\)",
      "\\(\\max(1-x,0)\\)",
      "\\(x-1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "me19.cohn.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 점의 복소 측도 질량이 \\((3+4i,-5i)\\)이다. 전체 변동량을 구하라. 답은 정수로 입력하라.",
    "why": "복소 절댓값을 합하면 \\(5+5=10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "me19.cohn.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 부호 측도 \\(\\nu\\)가 \\(\\nu(X)=0\\)이면 반드시 영측도이다.",
    "why": "두 점에 질량 1과 -1을 주면 전체 질량은 0이지만 영측도가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "me19.cohn.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "세 점에서 양측도 \\(\\alpha,\\beta\\)의 질량이 각각 \\((3,0,2),(1,4,2)\\)이다. \\(\\alpha-\\beta\\)의 Jordan 분해는?",
    "why": "차의 질량은 \\((2,-4,0)\\)이다. 양·음부분은 서로 특이해야 하므로 공통 질량을 제거한다.",
    "choices": [
      "\\((3,0,2),(1,4,2)\\)",
      "\\((2,0,0),(0,4,0)\\)",
      "\\((0,4,0),(2,0,0)\\)",
      "\\((2,4,0),(0,0,0)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "me19.cohn.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "네 점에서 복소 측도 \\(\\nu\\)의 질량이 \\((2i,-3,1+i,0)\\)이다. \\(|\\nu|(E)=|\\operatorname{Re}\\nu|(E)+|\\operatorname{Im}\\nu|(E)\\)인 집합 \\(E\\)에 대한 옳은 설명은?",
    "why": "각 점의 등호 조건은 실수부와 허수부 중 하나가 0인 것이다. 등호가 실패하는 유일한 점인 셋째 점에서 양변의 차이가 양수이고, 다른 점과 합쳐도 상쇄되지 않는다.",
    "choices": [
      "첫째 점을 포함하는 경우에만 성립한다",
      "네 점 전체에서만 성립한다",
      "공집합에서만 성립한다",
      "셋째 점을 포함하지 않는 경우에만 성립한다"
    ],
    "answerIndex": 3
  },
  {
    "id": "me19.cohn.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "네 점의 부호 측도 \\(\\nu\\)에서 첫 두 점은 음이 아닌 질량을, 나머지 두 점은 양이 아닌 질량을 갖는다. \\(\\nu(X)=2\\), \\(|\\nu|(X)=14\\)이고, 첫째와 셋째 점을 합친 집합에서 \\(\\nu=1\\), \\(|\\nu|=9\\)이다. 넷째 점에서 Jordan 음부분의 질량을 구하라. 답은 정수로 입력하라.",
    "why": "전체 음부분은 \\((14-2)/2=6\\)이다. 첫째와 셋째 점의 집합에서 음부분은 \\((9-1)/2=4\\)이며 셋째 점에만 있다. 따라서 넷째 점의 음부분 질량은 \\(6-4=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "me19.cohn.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 복소 측도 \\(\\nu\\)에 대해 \\(|\\nu(X)|=|\\nu|(X)>0\\)이다. 반드시 옳은 것은?",
    "why": "\\(c=\\nu(X)/|\\nu(X)|\\)로 두면 모든 집합 \\(E\\)에 대해 \\(\\operatorname{Re}(\\bar c\\nu(E))\\le |\\nu|(E)\\)이다. 전체에서 등호이므로 두 양의 차이 측도는 0이다. 또한 \\(|\\nu(E)|\\le|\\nu|(E)\\)이므로 허수부분은 0이다.",
    "choices": [
      "\\(\\nu\\)는 반드시 실수 양측도이다",
      "\\(\\nu\\)는 반드시 순허수 측도이다",
      "어떤 \\(|c|=1\\)에 대해 \\(\\nu=c|\\nu|\\)이다",
      "\\(|\\nu|\\)는 반드시 원자 하나에 집중된다"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("cohn-measure",4,["me19.cohn.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "me19.cohn.ch03.q01",
  "me19.cohn.ch03.q02",
  "me19.cohn.ch03.q03",
  "me19.cohn.ch03.q04",
  "me19.cohn.ch03.q05",
  "me19.cohn.ch03.q06",
  "me19.cohn.ch03.q07",
  "me19.cohn.ch03.q08",
  "me19.cohn.ch03.q09",
  "me19.cohn.ch04.q01",
  "me19.cohn.ch04.q02",
  "me19.cohn.ch04.q03",
  "me19.cohn.ch04.q04",
  "me19.cohn.ch04.q05",
  "me19.cohn.ch04.q06",
  "me19.cohn.ch04.q07",
  "me19.cohn.ch04.q08",
  "me19.cohn.ch04.q09"
] });
