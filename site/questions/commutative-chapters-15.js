// Original bilingual chapter battles for eisenbud.
'use strict';
MA.challenge.registerTopic("ca15.eisenbud.ch11",[
  {
    "id": "ca15.eisenbud.ch11.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\) 위의 \\(R=k[x,y,z]\\)에서 \\((xy)\\) 위의 극소 소 아이디얼은?",
    "why": "소 아이디얼이 \\(xy\\)를 포함하면 \\(x\\) 또는 \\(y\\)를 포함한다. 두 주 아이디얼은 소이며 서로 포함하지 않는다.",
    "choices": [
      "\\((x,y)\\)만",
      "\\((x),(y)\\)",
      "\\((xy)\\)만",
      "\\((x,z),(y,z)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca15.eisenbud.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\)에 대해 \\(k[a,b,c,d]\\)의 소 아이디얼 \\((a,b)\\)의 높이를 구하라. 답은 정수로 입력하라.",
    "why": "\\((0)\\)에서 \\((a)\\)를 거치는 길이 2의 사슬이 있고, 높이 정리에 의해 높이는 2 이하이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca15.eisenbud.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Noether 환 \\(R\\)에서 \\(f\\)가 단원이 아니라고 하자. 주 아이디얼 정리가 직접 보장하는 것은?",
    "why": "\\((f)\\) 위의 극소 소 아이디얼의 높이는 \\(1\\) 이하이다. \\((f)\\)를 포함하는 모든 소 아이디얼에 대한 명제는 아니다.",
    "choices": [
      "\\((f)\\)를 포함하는 모든 소 아이디얼의 높이는 \\(1\\)이다.",
      "\\((f)\\)는 소 아이디얼이다.",
      "\\((f)\\) 위의 극소 소 아이디얼의 높이는 \\(1\\) 이하이다.",
      "\\(R/(f)\\)는 정역이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "ca15.eisenbud.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Noether 환에서 모든 비단위원이 생성하는 주 아이디얼 위의 극소 소 아이디얼은 높이가 정확히 1이다.",
    "why": "\\(k[t]/(t^2)\\)에서 \\((t)\\)는 유일한 소 아이디얼이므로 높이 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca15.eisenbud.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\) 위에서 \\(R=k[x,y]/(x(x-1))\\)라 하자. \\(x\\)를 가역으로 만들었을 때 남는 \\(R\\)의 극소 소 아이디얼은?",
    "why": "\\(x\\)가 가역이면 관계식에서 \\(x-1=0\\)이다. 따라서 \\((x)\\)에 해당하는 성분은 사라지고 \\((x-1)\\)만 남는다.",
    "choices": [
      "\\((x-1)\\)만",
      "\\((x)\\)만",
      "둘 다",
      "둘 다 아니다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca15.eisenbud.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위의 \\(R=k[x,y,z]\\)에서 \\(I=(xy,xz)\\) 위의 극소 소 아이디얼들의 높이 집합은?",
    "why": "\\(I\\)를 포함하는 소 아이디얼은 \\(x\\)를 포함하거나 \\(y,z\\)를 모두 포함한다. 따라서 극소 소 아이디얼은 \\((x)\\)와 \\((y,z)\\)이고 높이는 각각 \\(1,2\\)이다.",
    "choices": [
      "\\(\\{0\\}\\)",
      "\\(\\{1\\}\\)",
      "\\(\\{2\\}\\)",
      "\\(\\{1,2\\}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca15.eisenbud.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Noether 국소 정역 \\((R,\\mathfrak m)\\)에서 \\(\\operatorname{ht}\\mathfrak m=3\\)이다. \\(\\sqrt I=\\mathfrak m\\)인 아이디얼 \\(I\\)의 생성원 수의 가능한 최솟값은? 답은 정수로 입력하라.",
    "why": "높이 정리에 의해 최소 3개가 필요하다. 차원 3의 Noether 국소환에는 길이 3의 매개변수계가 존재하며 그 생성 아이디얼의 근기는 극대 아이디얼이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ca15.eisenbud.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위에서 \\(R=k[x,y,z]/(xz-y^2)\\)와 소 아이디얼 \\(P=(x,y)\\)를 생각하자. \\(P\\)에 관한 설명 중 옳은 것은?",
    "why": "\\(R/(x)=k[y,z]/(y^2)\\)의 유일한 극소 소 아이디얼은 \\((y)\\)이므로 \\(P\\)는 \\((x)\\) 위에서 극소이다. 그러나 \\(\\mathfrak m=(x,y,z)\\)에 대해 \\(\\mathfrak m P\\subseteq\\mathfrak m^2\\)이고 \\(x,y\\)의 상은 \\(\\mathfrak m/\\mathfrak m^2\\)에서 선형독립이다. 따라서 \\(P/\\mathfrak mP\\)는 적어도 두 생성원을 필요로 하고 \\(P\\)는 주 아이디얼이 아니다.",
    "choices": [
      "\\(P\\)는 \\((x)\\) 위에서 극소이며 주 아이디얼이다.",
      "\\(P\\)는 \\((x)\\) 위에서 극소이지만 주 아이디얼이 아니다.",
      "\\(P\\)는 \\((x)\\) 위에서 극소가 아니지만 주 아이디얼이다.",
      "\\(P\\)는 \\((x)\\) 위에서 극소가 아니며 주 아이디얼도 아니다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ca15.eisenbud.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위의 \\(R=k[a,b,c,d]/(ab,ac,ad)\\)에서 \\(P=(a,b,c,d)\\)라 하자. \\(Q\\)에서 \\(P\\)까지의 최대 소 아이디얼 사슬 길이가 정확히 1인 극소 소 아이디얼 \\(Q\\)의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "극소 소 아이디얼은 \\((a)\\)와 \\((b,c,d)\\)이다. 몫은 각각 \\(k[b,c,d]\\)와 \\(k[a]\\)이므로 사슬의 최대 길이는 3과 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("eisenbud",11,["ca15.eisenbud.ch11"]);
MA.challenge.registerTopic("ca15.eisenbud.ch13",[
  {
    "id": "ca15.eisenbud.ch13.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\) 위의 아핀 정역 \\(k[t^2,t^3]\\)의 차원은?",
    "why": "분수체는 \\(k(t)\\)이다. 아핀 정역의 차원은 분수체의 초월차수와 같다.",
    "choices": [
      "0",
      "2",
      "1",
      "3"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca15.eisenbud.ch13.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\) 위에서 \\(k[u,v,w]/(w-uv)\\)의 Krull 차원을 구하라. 답은 정수로 입력하라.",
    "why": "\\(w\\)를 제거하면 두 변수 다항식환과 동형이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca15.eisenbud.ch13.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\) 위의 사상 \\(\\operatorname{Spec}k[x,y]\\to\\operatorname{Spec}k[t]\\)가 \\(t\\mapsto xy\\)로 주어진다. \\(t=0\\) 위의 섬유는?",
    "why": "섬유환은 \\(k[x,y]/(xy)\\)이므로 두 좌표축의 합집합이다.",
    "choices": [
      "두 좌표축의 합집합",
      "한 점",
      "아핀 평면",
      "빈 스킴"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca15.eisenbud.ch13.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 위의 유한 생성 정역에서 모든 극대 아이디얼의 높이는 환의 Krull 차원과 같다.",
    "why": "아핀 정역의 차원 공식과 Zariski 보조정리에 의해 극대 아이디얼의 잉여체는 기저체 위 대수적이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca15.eisenbud.ch13.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\) 위에서 \\(A=k[s]\\)와 \\(B=k[s,s^{-1},u]\\)를 생각하자. \\(A\\hookrightarrow B\\)에 대응하는 사상의 \\(s=0\\) 위 섬유는?",
    "why": "\\(s\\)가 \\(B\\)에서 가역이므로 \\(B/sB\\)는 영환이다.",
    "choices": [
      "아핀 직선",
      "한 점",
      "아핀 평면",
      "빈 스킴"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca15.eisenbud.ch13.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위에서 \\(k[a,b]\\to k[x,y]\\)가 \\(a\\mapsto x,b\\mapsto xy\\)로 주어진다. 일반점 위 섬유의 차원과 원점 위 섬유의 차원은 순서대로?",
    "why": "일반점에서는 \\(x=a\\)가 가역이어서 \\(y=b/a\\)로 결정된다. 원점에서는 \\(x=0\\)만 남아 섬유환이 \\(k[y]\\)이다.",
    "choices": [
      "\\((1,1)\\)",
      "\\((0,1)\\)",
      "\\((0,0)\\)",
      "\\((1,2)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca15.eisenbud.ch13.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위의 아핀 정역 \\(B=k[a,b,c,d,e]/(ac-b^2)\\)에서 소 아이디얼 \\(P=(a,b,c,de-1)\\)의 높이를 구하라. 답은 정수로 입력하라.",
    "why": "\\(a\\)를 가역으로 만들면 \\(c=b^2/a\\)이므로 \\(B\\)의 분수체는 \\(k(a,b,d,e)\\)이다. \\(B/P\\cong k[d,d^{-1}]\\)이므로 몫의 분수체 초월차수는 \\(1\\)이다. 아핀 정역의 차원 공식으로 높이는 \\(4-1=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ca15.eisenbud.ch13.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위에서 \\(A=k[x,y]/(xy)\\)와 \\(B=k[u,v]\\)의 곱환 \\(C=A\\times B\\)를 생각하자. \\(C\\)의 모든 극대 아이디얼 높이에 대한 올바른 설명은?",
    "why": "곱환의 소 아이디얼 사슬은 한 인자에 속한다. 첫 인자의 극대 아이디얼 높이는 1이고 둘째는 2이다.",
    "choices": [
      "모두 2",
      "모두 1",
      "높이 1과 2가 모두 나타난다",
      "모두 3"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca15.eisenbud.ch13.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위의 표준 사상 \\(A=k[a,b]\\to B=A[u,v,w]/(au+bv-1,uw-v)\\)를 생각하자. \\(\\operatorname{Spec}B\\to\\operatorname{Spec}A\\)의 점 \\((a)\\) 위 섬유의 Krull 차원을 구하라. 답은 정수로 입력하라.",
    "why": "점 \\((a)\\)의 잉여체는 \\(k(b)\\)이다. 섬유에서 \\(a=0\\)이므로 \\(v=b^{-1}\\)이고 \\(uw=b^{-1}\\)이다. 따라서 \\(u\\)가 가역이고 \\(w=b^{-1}u^{-1}\\)이므로 섬유환은 차원 \\(1\\)인 \\(k(b)[u,u^{-1}]\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("eisenbud",13,["ca15.eisenbud.ch13"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca15.eisenbud.ch11.q01",
  "ca15.eisenbud.ch11.q02",
  "ca15.eisenbud.ch11.q03",
  "ca15.eisenbud.ch11.q04",
  "ca15.eisenbud.ch11.q05",
  "ca15.eisenbud.ch11.q06",
  "ca15.eisenbud.ch11.q07",
  "ca15.eisenbud.ch11.q08",
  "ca15.eisenbud.ch11.q09",
  "ca15.eisenbud.ch13.q01",
  "ca15.eisenbud.ch13.q02",
  "ca15.eisenbud.ch13.q03",
  "ca15.eisenbud.ch13.q04",
  "ca15.eisenbud.ch13.q05",
  "ca15.eisenbud.ch13.q06",
  "ca15.eisenbud.ch13.q07",
  "ca15.eisenbud.ch13.q08",
  "ca15.eisenbud.ch13.q09"
] });
