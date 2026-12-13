// Original bilingual chapter battles for royden.
'use strict';
MA.challenge.registerTopic("me22.royden.ch13",[
  {
    "id": "me22.royden.ch13.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 공간 \\(\\ell^1_2\\)에서 \\(T(x,y)=(2x-y,3x+4y)\\)의 공역도 \\(\\ell^1_2\\)일 때 연산자 노름은?",
    "why": "최대 절대 열합은 \\(\\max(2+3,1+4)=5\\)이며 표준기저에서 달성된다.",
    "choices": [
      "\\(4\\)",
      "\\(5\\)",
      "\\(6\\)",
      "\\(7\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "me22.royden.ch13.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(C[0,1]\\)에 상한 노름을 주고 \\(Tf(t)=\\int_0^t 6s f(s)\\,ds\\)라 하자. \\(\\|T\\|\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(|Tf(t)|\\le 3t^2\\|f\\|_\\infty\\)이고 \\(f=1\\)에서 등호가 성립한다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "me22.royden.ch13.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\ell^2\\)에서 \\(T(x_1,x_2,\\ldots)=(0,x_1,x_2,\\ldots)\\)의 치역은?",
    "why": "첫 좌표가 0인 모든 수열은 왼쪽으로 한 칸 이동하면 원상을 얻는다. 이 부분공간은 닫혀 있다.",
    "choices": [
      "전체 공간",
      "첫 좌표가 0인 닫힌 부분공간",
      "유한 지지 수열의 공간",
      "조밀하지만 닫히지 않은 부분공간"
    ],
    "answerIndex": 1
  },
  {
    "id": "me22.royden.ch13.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^3\\)의 유클리드 노름에 대해 \\(T(x,y,z)=(3x,4x,2z)\\)라 하자. \\(\\|T\\|\\)은? 답은 정수로 입력하라.",
    "why": "\\(\\|Tv\\|^2=25x^2+4z^2\\le25\\|v\\|^2\\)이고 \\((1,0,0)\\)에서 달성된다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "me22.royden.ch13.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(T:\\ell^2\\to\\ell^2\\), \\((Tx)_n=x_n/n\\)이다. 치역의 성질은?",
    "why": "유한 지지 수열을 모두 포함하므로 조밀하다. 그러나 \\((1/n)_n\\)의 원상은 상수 수열이어야 하므로 치역에 속하지 않는다.",
    "choices": [
      "닫혀 있고 조밀하지 않다",
      "전체 공간이다",
      "조밀하지만 닫혀 있지 않다",
      "유한 차원이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "me22.royden.ch13.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=(C[0,1],\\|\\cdot\\|_\\infty)\\)에서 \\(Y=(C[0,1],\\|\\cdot\\|_1)\\)로 가는 항등사상에 열린 사상 정리를 적용할 수 없는 이유는?",
    "why": "연속 전단사이지만 \\(Y\\)는 완비가 아니다. 계단함수를 연속함수로 \\(L^1\\) 근사하면 연속 대표가 없는 극한을 얻는다.",
    "choices": [
      "선형이 아니다",
      "전사가 아니다",
      "정의역이 완비가 아니다",
      "공역이 완비가 아니다"
    ],
    "answerIndex": 3
  },
  {
    "id": "me22.royden.ch13.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S\\)를 \\(\\ell^2\\)의 오른쪽 이동이라 하자. \\(T=3I-S\\)일 때 \\(6\\|T^{-1}\\|\\)을 구하라. 답은 정수로 입력하라.",
    "why": "Neumann 급수로 역이 존재하고 노름은 \\(1/2\\) 이하이다. 처음 \\(N\\)개 좌표가 \\(1/\\sqrt N\\)인 단위벡터 \\(u_N\\)에 대해 \\(\\|Su_N-u_N\\|=\\sqrt{2/N}\\)이므로 \\(\\|Tu_N\\|\\to2\\). 따라서 역노름은 정확히 \\(1/2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "me22.royden.ch13.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Banach 공간 사이의 유계 선형사상 \\(T:X\\to Y\\)에 대해 \\(\\operatorname{ran}T\\)가 닫혀 있다는 조건과 동치인 것은?",
    "why": "유도 사상 \\(X/\\ker T\\to\\operatorname{ran}T\\)는 유계 전단사이다. 공역이 닫혀 있으면 유계 역 정리로 몫 노름에 대한 하한을 얻는다. 역으로 이 하한에 의해 치역에서 수렴하는 수열의 몫 원상들은 Cauchy 수열이 된다. 몫공간의 완비성과 사상의 연속성으로 극한도 치역에 속한다.",
    "choices": [
      "\\(T\\)는 단사이다",
      "\\(\\ker T\\)는 유한 차원이다",
      "어떤 \\(c>0\\)에 대해 모든 \\(x\\in X\\)에서 \\(\\|Tx\\|\\ge c\\operatorname{dist}(x,\\ker T)\\)이다",
      "\\(T\\)는 콤팩트하다"
    ],
    "answerIndex": 2
  },
  {
    "id": "me22.royden.ch13.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(c_{00}\\)에 상한 노름을 주고 \\(F_n(x)=nx_n\\)이라 하자. 각 \\(x\\)에 대해 \\(\\sup_n|F_n(x)|<\\infty\\)이므로 \\(\\sup_n\\|F_n\\|<\\infty\\)이다.",
    "why": "각 수열은 유한 지지이지만 \\(\\|F_n\\|=n\\)이다. 정의역이 완비가 아니므로 균등 유계성 정리를 적용할 수 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("royden",13,["me22.royden.ch13"]);
MA.challenge.registerTopic("me22.royden.ch14",[
  {
    "id": "me22.royden.ch14.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 \\(\\ell^\\infty_3\\)에서 \\(f(x)=2x_1-3x_2+x_3\\)의 노름은?",
    "why": "절댓값 계수의 합은 6이고 \\((1,-1,1)\\)에서 달성된다.",
    "choices": [
      "\\(3\\)",
      "\\(4\\)",
      "\\(5\\)",
      "\\(6\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "me22.royden.ch14.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(C[-1,1]\\)의 상한 노름에 대해 \\(f(g)=2g(-1)-5g(1)\\)이라 하자. \\(\\|f\\|\\)은? 답은 정수로 입력하라.",
    "why": "삼각부등식으로 7 이하이며 \\(g(t)=-t\\)에서 7을 얻는다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "me22.royden.ch14.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(M=\\{(x,y,z):x+y=0\\}\\)의 실수 3차원 공간에서의 소멸자를 표준 쌍대 좌표로 나타내면?",
    "why": "\\((1,-1,0)\\)과 \\((0,0,1)\\)에서 소멸하려면 계수가 \\(a=b\\), \\(c=0\\)이어야 한다.",
    "choices": [
      "\\(\\operatorname{span}(1,1,0)\\)",
      "\\(\\operatorname{span}(1,-1,0)\\)",
      "\\(\\operatorname{span}(0,0,1)\\)",
      "\\(\\mathbb R^3\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "me22.royden.ch14.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(T:\\mathbb R^2\\to\\mathbb R^3\\), \\(T(x,y)=(x+y,2x,y)\\)이다. 쌍대사상 \\(T^*\\)에 좌표 \\((1,3,-2)\\)인 범함수를 넣었을 때 첫 좌표는? 답은 정수로 입력하라.",
    "why": "합성하면 \\((x+y)+6x-2y=7x-y\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "me22.royden.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "상한 노름을 준 \\(c_0\\) 위 범함수 \\(f(x)=\\sum_{n=1}^\\infty 2^{-n}x_n\\)에 대해 옳은 것은?",
    "why": "노름은 계수의 합 1이다. 처음 유한 개 좌표가 1인 수열로 근사할 수 있지만 등호에는 모든 좌표의 절댓값이 1이어야 하므로 달성되지 않는다.",
    "choices": [
      "노름은 1이고 달성된다",
      "노름은 1이고 달성되지 않는다",
      "노름은 2이다",
      "연속이 아니다"
    ],
    "answerIndex": 1
  },
  {
    "id": "me22.royden.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(J:c_0\\hookrightarrow\\ell^\\infty\\)가 포함사상이다. \\(J^*:(\\ell^\\infty)^*\\to(c_0)^*\\)의 성질은?",
    "why": "Hahn–Banach 정리로 모든 범함수를 연장할 수 있어 전사이다. 상수 수열 1의 몫류가 \\(\\ell^\\infty/c_0\\)에서 0이 아니므로 이를 분리하는 범함수를 당기면 영이 아닌 핵 원소를 얻는다.",
    "choices": [
      "단사이고 전사이다",
      "단사이나 전사가 아니다",
      "전사이나 단사가 아니다",
      "영사상이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "me22.royden.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(\\ell^1_3\\)에서 \\(M=\\operatorname{span}(1,1,1)\\)이고 \\(u=(4,-2,1)\\)이다. \\(\\sup\\{|f(u)|: f\\in M^\\perp,\\ \\|f\\|\\le1\\}\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(u-(1,1,1)=(3,-3,0)\\)이므로 상한은 6이다. 계수 \\((1,-1,0)\\)인 범함수는 \\(M\\)을 소멸시키고 노름 1로 6을 달성한다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "me22.royden.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T:\\ell^1\\to c_0\\)를 포함사상으로 두자. 표준 쌍대 동일시 아래 \\(\\ell^\\infty=(\\ell^1)^*\\)에서 \\(\\operatorname{ran}T^*\\)의 노름 폐포와 약별 폐포는 각각 무엇인가?",
    "why": "쌍대 쌍짓기를 계산하면 \\(T^*\\)는 \\(\\ell^1\\)의 자연 포함이다. 유한 절단으로 노름 폐포는 \\(c_0\\)이다. 임의의 유계 수열의 유한 절단은 약별 위상에서 그 수열로 수렴한다. 실제로 \\(\\ell^1\\)에 속하는 모든 시험 수열의 꼬리는 절대 가합이다.",
    "choices": [
      "\\((\\ell^1,c_0)\\)",
      "\\((c_0,\\ell^\\infty)\\)",
      "\\((\\ell^\\infty,\\ell^\\infty)\\)",
      "\\((c_0,c_0)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "me22.royden.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)가 Banach 공간이고 \\(M\\subset X^*\\)가 노름 닫힌 선형 부분공간이면 항상 \\(M=(M_\\perp)^\\perp\\)이다. 여기서 \\(M_\\perp\\subset X\\)는 전소멸자이다.",
    "why": "\\(X=\\ell^1\\), \\(M=c_0\\subset\\ell^\\infty\\)를 택한다. 모든 좌표 범함수가 \\(M\\)에 있으므로 전소멸자는 0이지만 그 소멸자는 전체 쌍대이다. 필요한 조건은 약별 닫힘이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("royden",14,["me22.royden.ch14"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "me22.royden.ch13.q01",
  "me22.royden.ch13.q02",
  "me22.royden.ch13.q03",
  "me22.royden.ch13.q04",
  "me22.royden.ch13.q05",
  "me22.royden.ch13.q06",
  "me22.royden.ch13.q07",
  "me22.royden.ch13.q08",
  "me22.royden.ch13.q09",
  "me22.royden.ch14.q01",
  "me22.royden.ch14.q02",
  "me22.royden.ch14.q03",
  "me22.royden.ch14.q04",
  "me22.royden.ch14.q05",
  "me22.royden.ch14.q06",
  "me22.royden.ch14.q07",
  "me22.royden.ch14.q08",
  "me22.royden.ch14.q09"
] });
