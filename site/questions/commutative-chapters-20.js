// Original bilingual chapter battles for sharp.
'use strict';
MA.challenge.registerTopic("ca20.sharp.ch14",[
  {
    "id": "ca20.sharp.ch14.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\)에 대해 \\(A=k[t^3,t^5]\\)의 분수체는?",
    "why": "\\(t=(t^3)^2/t^5\\)이므로 분수체는 \\(k(t)\\)이다.",
    "choices": [
      "\\(k(t^3)\\)",
      "\\(k(t)\\)",
      "\\(k[t]\\)",
      "\\(k(t^5)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca20.sharp.ch14.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k[x,y,z]/(z-x^2-y^3)\\)의 Krull 차원을 구하라. 답은 정수로 입력하라.",
    "why": "\\(z\\)를 제거하면 두 변수 다항식환이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca20.sharp.ch14.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k[x,y]/(y^2-x^3)\\)에서 \\(k[x]\\) 위의 자유 가군 기저는?",
    "why": "Monic 다항식 \\(y^2-x^3\\)으로 나누면 유일한 일차 이하 나머지를 얻는다.",
    "choices": [
      "\\(1,x\\)",
      "\\(x,y\\)",
      "\\(1,y\\)",
      "\\(1,y,y^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca20.sharp.ch14.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)가 체일 때 \\(k[x,x^{-1}]\\)은 유한 생성 \\(k\\)-대수이다.",
    "why": "\\(x,x^{-1}\\) 두 원소가 대수로 생성한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca20.sharp.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)가 대수적으로 닫힌 체일 때 \\(k[x]/(x^4(x-1)^2)\\)의 극대 아이디얼 개수는? 답은 정수로 입력하라.",
    "why": "서로 다른 근은 \\(0,1\\)뿐이며 중복도는 극대 아이디얼 개수에 영향을 주지 않는다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca20.sharp.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[t^4,t^6,t^9]\\)의 정규화는 \\(k[t]\\)이다. \\(k[t]\\)에서 도체 아이디얼 \\(\\{b\\in k[t]:b\\,k[t]\\subseteq A\\}\\)은?",
    "why": "지수 반군에는 \\(12,13,14,15\\)가 들어가고 \\(4\\)를 계속 더할 수 있으므로 모든 \\(n\\ge12\\)가 들어간다. \\(11\\)은 들어가지 않는다. 지수 \\(j\\le11\\)의 비영 계수를 가진 다항식에 \\(t^{11-j}\\)를 곱하면 허용되지 않는 \\(11\\)차 항이 생긴다. 따라서 도체는 \\((t^{12})\\)이다.",
    "choices": [
      "\\((t^9)\\)",
      "\\((t^{10})\\)",
      "\\((t^{11})\\)",
      "\\((t^{12})\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca20.sharp.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[x,y]/(xy)\\)에 대해 다음 중 Noether 정규화를 주는 부분대수는?",
    "why": "\\(s=x+y\\)는 초월적이며 \\(x^2-sx=0\\), \\(y=s-x\\)이다. 따라서 \\(A\\)는 \\(k[s]\\) 위 유한이다. \\(k[x]\\)나 \\(k[y]\\) 위에서는 다른 축으로 몫을 취하면 유한성이 실패한다.",
    "choices": [
      "\\(k[x]\\)",
      "\\(k[x+y]\\)",
      "\\(k[y]\\)",
      "\\(k\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca20.sharp.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[u,v,w]/(uv,uw)\\)의 Krull 차원은? 답은 정수로 입력하라.",
    "why": "최소 소 아이디얼은 \\((u)\\)와 \\((v,w)\\)의 상이다. 성분 차원은 각각 2와 1이므로 최대값은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca20.sharp.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)가 임의의 체이고 \\(A=k[x,y]/(y^3-x)\\)일 때 옳은 것은?",
    "why": "\\(A\\)는 \\(k[y]\\)와 동형이므로 정규이다. 또한 \\(k[x]\\) 위 기저는 \\(1,y,y^2\\)이고 분수체 확장 차수는 3이다. 이는 표수와 무관하다.",
    "choices": [
      "\\(A\\)는 정규이고 분수체 확장 차수는 3이다.",
      "\\(A\\)는 정규가 아니다.",
      "\\(A\\)는 \\(k[x]\\) 위 유한이 아니다.",
      "분수체 확장 차수는 1이다."
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("sharp",14,["ca20.sharp.ch14"]);
MA.challenge.registerTopic("ca20.sharp.ch17",[
  {
    "id": "ca20.sharp.ch17.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x,y]_{(x,y)}/(x^2)\\)의 깊이는? 답은 정수로 입력하라.",
    "why": "\\(y\\)는 비영인자이고 차원은 1이므로 깊이는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ca20.sharp.ch17.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x,y]_{(x,y)}\\)에서 다음 중 매개변수계는?",
    "why": "\\((x^2,y^3)\\)의 근기는 극대 아이디얼이다. 다른 쌍은 모두 높이 1인 소 아이디얼에 포함된다.",
    "choices": [
      "\\((x,xy)\\)",
      "\\((y,xy)\\)",
      "\\((x^2,y^3)\\)",
      "\\((x^2,x^3)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca20.sharp.ch17.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x,y]_{(x,y)}/(xy)\\)에서 비영인자는?",
    "why": "연관 소 아이디얼은 \\((x),(y)\\)의 상뿐이다. \\(x+y\\)는 어느 쪽에도 속하지 않는다.",
    "choices": [
      "\\(x\\)",
      "\\(x+y\\)",
      "\\(y\\)",
      "\\(xy\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca20.sharp.ch17.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k[x,y]_{(x,y)}/(x^2,y^3)\\)의 길이를 구하라. 답은 정수로 입력하라.",
    "why": "\\(x^iy^j\\)에서 \\(0\\le i<2\\), \\(0\\le j<3\\)인 단항식들이 기저이며 잉여체는 \\(k\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ca20.sharp.ch17.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k[x]_{(x)}/(x^4)\\)는 Cohen–Macaulay 환이다.",
    "why": "영차원 비영 Noether 국소환은 깊이와 차원이 모두 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca20.sharp.ch17.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S=k[x,y,z,w]_{(x,y,z,w)}\\), \\(I=(x,y)\\), \\(J=(z,w)\\), \\(A=S/(I\\cap J)\\)라 하자. \\(A\\)의 차원과 깊이는?",
    "why": "두 성분의 차원은 모두 \\(2\\)이다. 짧은 완전열 \\(0\\to A\\to S/I\\oplus S/J\\to S/(I+J)\\to0\\)에서 가운데 항의 깊이는 \\(2\\), 오른쪽 항은 잉여체로서 깊이 \\(0\\)이다. 깊이 보조정리로 \\(\\operatorname{depth}A=1\\)이다.",
    "choices": [
      "차원 \\(2\\), 깊이 \\(0\\)",
      "차원 \\(2\\), 깊이 \\(1\\)",
      "차원 \\(2\\), 깊이 \\(2\\)",
      "차원 \\(4\\), 깊이 \\(1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca20.sharp.ch17.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[a,b,c,d]_{(a,b,c,d)}/(ab,c^2)\\)의 깊이를 구하라. 답은 정수로 입력하라.",
    "why": "정칙 국소환에서 \\(ab,c^2\\)는 정칙열이다. 첫 몫에서 \\(c\\)는 독립 다항식 변수이므로 \\(c^2\\)는 비영인자이다. 깊이는 \\(4-2=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca20.sharp.ch17.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y,z]_{(x,y,z)}/(xy,xz)\\)에서 매개변수계 \\((x+y,z)\\)에 관한 옳은 설명은?",
    "why": "차원은 2이고 두 원소로 몫을 취하면 \\(k[x]_{(x)}/(x^2)\\)이다. \\(x+y\\)는 두 최소 소 아이디얼 \\((x),(y,z)\\)를 피하며 원래 아이디얼은 이들의 교집합이다. 첫 몫에서는 비영 원소 \\(x\\)가 \\(z\\)에 의해 소멸되므로 정칙열이 아니다.",
    "choices": [
      "첫 원소부터 영인자이다.",
      "첫 원소는 비영인자이나 두 번째에서 정칙성이 실패한다.",
      "두 원소는 정칙열이다.",
      "두 원소로 생성한 아이디얼은 극대 아이디얼을 근기로 갖지 않는다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ca20.sharp.ch17.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S=k[x,y,z]_{(x,y,z)}\\), \\(R=S/(x^2,xy,y^2)\\)에 대해 옳은 것은?",
    "why": "\\(z\\)는 비영인자이고 차원은 1이다. 따라서 Cohen–Macaulay이지만 \\(x\\)의 상은 비영 멱영원이다.",
    "choices": [
      "Cohen–Macaulay이지만 축소환은 아니다.",
      "축소환이지만 Cohen–Macaulay이 아니다.",
      "깊이가 0이다.",
      "차원이 2이다."
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("sharp",17,["ca20.sharp.ch17"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca20.sharp.ch14.q01",
  "ca20.sharp.ch14.q02",
  "ca20.sharp.ch14.q03",
  "ca20.sharp.ch14.q04",
  "ca20.sharp.ch14.q05",
  "ca20.sharp.ch14.q06",
  "ca20.sharp.ch14.q07",
  "ca20.sharp.ch14.q08",
  "ca20.sharp.ch14.q09",
  "ca20.sharp.ch17.q01",
  "ca20.sharp.ch17.q02",
  "ca20.sharp.ch17.q03",
  "ca20.sharp.ch17.q04",
  "ca20.sharp.ch17.q05",
  "ca20.sharp.ch17.q06",
  "ca20.sharp.ch17.q07",
  "ca20.sharp.ch17.q08",
  "ca20.sharp.ch17.q09"
] });
