// Original bilingual chapter battles for bogachev.
'use strict';
MA.challenge.registerTopic("me11.bogachev.ch08",[
  {
    "id": "me11.bogachev.ch08.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수선에서 \\(\\mu_n=\\frac12\\delta_{-1/n}+\\frac12\\delta_{2+1/n}\\)의 약극한은?",
    "why": "유계 연속함수의 두 평가값은 각각 0과 2에서의 평가값으로 수렴한다.",
    "choices": [
      "\\(\\delta_1\\)",
      "\\(\\delta_0\\)",
      "\\((\\delta_0+\\delta_2)/2\\)",
      "\\(\\delta_2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "me11.bogachev.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수선 위 확률측도열 중 균등 tight하지 않은 것은?",
    "why": "\\(\\delta_n\\)은 모든 고정된 콤팩트 집합에서 결국 질량 0을 갖는다. 나머지는 공통 유계 닫힌 구간에 지지되거나 고정 측도이다.",
    "choices": [
      "\\(\\delta_{1/n}\\)",
      "\\(\\delta_n\\)",
      "\\(\\frac12(\\delta_{-1}+\\delta_1)\\)",
      "\\(\\mathrm{Unif}[0,1/n]\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "me11.bogachev.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 이산 공간 \\(S=\\{a,b,c\\}\\)에서 확률측도열이 \\(\\mu_n\\Rightarrow\\mu\\)이고 \\(\\mu_n(\\{a\\})\\to 1/6\\), \\(\\mu_n(\\{b\\})\\to 1/3\\)이다. \\(12\\mu(\\{c\\})\\)를 구하라. 정수를 입력하라.",
    "why": "확률측도에서 전체 질량은 \\(1\\)이고 이산 공간에서는 각 한원소 집합의 지시함수가 유계 연속이다. 따라서 \\(\\mu(\\{c\\})=1-1/6-1/3=1/2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "me11.bogachev.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mu_n\\Rightarrow\\mathrm{Unif}[0,10]\\)인 실수선 위 확률측도열에 대해 \\(20\\lim_n\\mu_n((2,5])\\)를 구하라. 정수를 입력하라.",
    "why": "경계의 두 점은 극한측도에서 영측도이다. 따라서 구간 질량은 3/10으로 수렴한다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "me11.bogachev.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\delta_{1/n}\\Rightarrow\\delta_0\\)이지만 \\(\\delta_{1/n}(\\{0\\})\\)은 \\(\\delta_0(\\{0\\})\\)으로 수렴하지 않는다.",
    "why": "각 항의 질량은 0이고 극한측도의 질량은 1이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "me11.bogachev.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\ell^2\\)에서 표준 단위벡터 \\(e_n\\)에 대한 \\(\\delta_{e_n}\\)을 노름 위상으로 고려한다. 옳은 것은?",
    "why": "벡터 사이 거리는 \\(\\sqrt2\\)이므로 콤팩트 집합은 유한 개만 포함한다. 어떤 부분열도 tight하지 않으며 Prokhorov 정리에 의해 약수렴 부분열이 없다.",
    "choices": [
      "원점의 Dirac 측도로 약수렴한다.",
      "노름 유계이므로 균등 tight하다.",
      "약수렴 부분열이 존재한다.",
      "약수렴 부분열이 없다."
    ],
    "answerIndex": 3
  },
  {
    "id": "me11.bogachev.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mu_n=(1-n^{-2})\\delta_0+n^{-2}\\delta_n\\)에 대해 옳은 것은?",
    "why": "유계 연속함수에 대한 오차는 \\(2\\|f\\|_\\infty/n^2\\) 이하이다. 이차 모멘트는 항상 1이므로 극한의 이차 모멘트 0과 다르다.",
    "choices": [
      "약수렴하지만 이차 모멘트는 극한측도의 이차 모멘트로 수렴하지 않는다.",
      "tight하지 않다.",
      "약극한은 존재하지 않는다.",
      "이차 모멘트는 0으로 수렴한다."
    ],
    "answerIndex": 0
  },
  {
    "id": "me11.bogachev.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수선에서 균등 tight한 확률측도열의 모든 약수렴 부분열의 극한이 동일한 \\(\\nu\\)이다. 무엇이 반드시 성립하는가?",
    "why": "Prokhorov 정리로 모든 부분열에서 약수렴하는 추가 부분열을 얻는다. 전체 수렴이 실패하면 극한의 어떤 근방 밖에 있는 부분열을 택할 수 있어 모순이다.",
    "choices": [
      "전변동 수렴",
      "전체 열의 약수렴",
      "모든 밀도의 점별 수렴",
      "모든 일차 모멘트의 수렴"
    ],
    "answerIndex": 1
  },
  {
    "id": "me11.bogachev.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mu_n\\Rightarrow\\mu=(2\\delta_{-1}+3\\delta_0+5\\delta_1)/10\\)이다. 가능한 모든 이러한 열에 대해 \\(10\\limsup_n\\mu_n([0,1))\\)의 최댓값은? 정수를 입력하라.",
    "why": "닫힌 포락집합 \\([0,1]\\)에 Portmanteau 정리를 적용하면 상한은 8이다. 질량 5/10을 \\(1-1/(n+1)\\)에 두고 나머지를 고정하면 달성한다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.assignTopics("bogachev",8,["me11.bogachev.ch08"]);
MA.challenge.registerTopic("me11.bogachev.ch09",[
  {
    "id": "me11.bogachev.ch09.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X\\)가 \\([-1,1]\\)에서 균등분포일 때 \\(Y=X^2\\)의 분포함수는 \\(0\\le t\\le1\\)에서 무엇인가?",
    "why": "원상은 \\([-\\sqrt t,\\sqrt t]\\)이고 길이를 2로 나누면 된다.",
    "choices": [
      "\\(t\\)",
      "\\(t^2\\)",
      "\\(\\sqrt t\\)",
      "\\(t/2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "me11.bogachev.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([0,1]\\)의 Lebesgue 확률측도를 보존하는 자기 사상은?",
    "why": "반사 \\(1-x\\)는 구간 길이를 보존한다. 다른 사상은 균등분포를 바꾼다.",
    "choices": [
      "\\(1-x\\)",
      "\\(x/2\\)",
      "\\(x^3\\)",
      "\\(1/2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "me11.bogachev.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mu=2\\delta_{-2}+3\\delta_1+4\\delta_2\\), \\(T(x)=|x|\\)일 때 \\((T_*\\mu)(\\{2\\})\\)는? 정수를 입력하라.",
    "why": "원상은 -2와 2이므로 질량의 합은 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "me11.bogachev.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(T\\)가 확률공간 \\((S,\\mu)\\)의 측도를 보존하는 자기 사상이라 하자. \\(\\int_S f\\,d\\mu=3\\)인 적분가능 함수 \\(f\\)에 대해 \\(\\int_S (2 f\\circ T-1)\\,d\\mu\\)를 구하라. 정수를 입력하라.",
    "why": "\\(T_*\\mu=\\mu\\)이므로 \\(\\int_S f\\circ T\\,d\\mu=\\int_S f\\,d\\mu\\)이다. 상수항의 적분은 \\(1\\)이므로 값은 \\(2\\cdot3-1=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "me11.bogachev.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 Borel 공간 사이의 Borel 가측 전단사는 Borel 가측 역함수를 갖는다.",
    "why": "Lusin–Souslin 정리에 의해 Borel 단사의 Borel 집합 상은 Borel이다. 이를 역함수의 가측성에 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "me11.bogachev.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mu_n\\Rightarrow\\mu\\)인 실수선 위 확률측도와 Borel 사상 \\(T:\\mathbb R\\to\\mathbb R\\)에 대해 \\(T_*\\mu_n\\Rightarrow T_*\\mu\\)를 보장하는 추가 조건은?",
    "why": "연속사상 정리의 거의 모든 점 연속 조건은 극한측도에 관한 것이다. 다른 조건들은 \\(\\mu_n=\\delta_{1/n},\\mu=\\delta_0,T=1_{(0,\\infty)}\\)에서 모두 성립하지만 결론은 실패한다.",
    "choices": [
      "T가 유계이다.",
      "T가 각 \\(\\mu_n\\)에 대해 거의 모든 점에서 연속이다.",
      "T의 불연속점이 유한 개이다.",
      "T의 불연속집합이 \\(\\mu\\)-영집합이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "me11.bogachev.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S=\\{0,1\\}^{\\mathbb N}\\)에 독립 공정 동전의 곱확률측도를 주고 첫 좌표를 버리는 사상 \\(T\\)를 생각하자. 옳은 것은?",
    "why": "모든 유한 좌표 원통집합의 확률이 보존되므로 \\(T\\)는 곱측도를 보존한다. 확률 \\(1\\)인 가측집합은 첫 좌표 \\(0,1\\) 각각의 단면에서 모두 확률 \\(1\\)인 꼬리 집합을 가지므로, 같은 꼬리를 갖는 서로 다른 열을 반드시 함께 포함한다.",
    "choices": [
      "측도를 보존하지 않는다.",
      "측도를 보존하지만 확률이 1인 어떤 가측집합에서도 단사가 아니다.",
      "측도를 보존하며 확률이 1인 가측집합에 제한하면 단사가 될 수 있다.",
      "단사이지만 전사가 아니다."
    ],
    "answerIndex": 1
  },
  {
    "id": "me11.bogachev.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "확률공간 A는 질량 \\(1/2,1/3,1/6\\)의 세 점, B는 질량 \\(1/2,1/2\\)의 두 점으로 이루어진다. 영집합을 제외한 측도공간 동형과 측도 보존 사상에 관해 옳은 것은?",
    "why": "A의 작은 두 원자를 합치면 B로 가는 측도 보존 사상이 된다. 역방향은 1/3 질량의 원상을 만들 수 없다. 모든 점이 양의 질량이므로 동형도 없다.",
    "choices": [
      "두 공간은 동형이다.",
      "B에서 A로만 측도 보존 사상이 존재한다.",
      "A에서 B로만 측도 보존 사상이 존재한다.",
      "어느 방향으로도 측도 보존 사상이 없다."
    ],
    "answerIndex": 2
  },
  {
    "id": "me11.bogachev.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\([0,1]^2\\)의 균등확률측도에서 \\(T(x,y)=(x,x+y)\\)로 밀어낸 측도를 \\(\\nu\\)라 하자. \\(24\\nu(\\{(u,v):v<1,\\ u>1/2\\})\\)를 구하라. 정수를 입력하라.",
    "why": "원상은 \\(1/2<x<1,0\\le y<1-x\\)인 삼각형이다. 넓이는 \\(1/8\\)이므로 답은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("bogachev",9,["me11.bogachev.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "me11.bogachev.ch08.q01",
  "me11.bogachev.ch08.q02",
  "me11.bogachev.ch08.q03",
  "me11.bogachev.ch08.q04",
  "me11.bogachev.ch08.q05",
  "me11.bogachev.ch08.q06",
  "me11.bogachev.ch08.q07",
  "me11.bogachev.ch08.q08",
  "me11.bogachev.ch08.q09",
  "me11.bogachev.ch09.q01",
  "me11.bogachev.ch09.q02",
  "me11.bogachev.ch09.q03",
  "me11.bogachev.ch09.q04",
  "me11.bogachev.ch09.q05",
  "me11.bogachev.ch09.q06",
  "me11.bogachev.ch09.q07",
  "me11.bogachev.ch09.q08",
  "me11.bogachev.ch09.q09"
] });
