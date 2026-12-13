// Original bilingual chapter battles for eisenbud.
'use strict';
MA.challenge.registerTopic("ca07.eisenbud.ch14",[
  {
    "id": "ca07.eisenbud.ch14.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "사상 \\(\\mathbb A^2\\to\\mathbb A^1\\), \\((x,y)\\mapsto xy\\)의 0 위 섬유는?",
    "why": "방정식 \\(xy=0\\)은 두 좌표축의 합집합을 정의한다.",
    "choices": [
      "한 점",
      "두 좌표축의 합집합",
      "아핀 평면",
      "공집합"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca07.eisenbud.ch14.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "대수적으로 닫힌 체 \\(k\\) 위에서 \\(V(x-y^2,y^2-z)\\subset\\mathbb A^3_k\\)를 \\((x,z)\\)-평면에 사영한다. 그 상은?",
    "why": "모든 상의 점은 \\(x=z\\)를 만족한다. 반대로 \\(x=z\\)이면 \\(x\\)의 제곱근을 \\(y\\)로 택하여 원상을 얻는다.",
    "choices": [
      "\\(x\\)축",
      "평면 전체",
      "대각선 \\(x=z\\)",
      "원점만"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca07.eisenbud.ch14.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k[t]\\), \\(M=A/(t)\\)이다. 다음 중 제한된 가군이 자유인 열린집합은?",
    "why": "\\(D(t)\\)에서는 \\(t\\)가 가역이어서 가군이 0, 즉 계수 0인 자유 가군이다. 나머지 열린집합은 모두 \\((t)\\)를 포함하고 그 점의 국소화에서는 0이 아닌 가군이 \\(t\\)에 의해 소멸한다.",
    "choices": [
      "\\(D(t)\\)",
      "\\(D(t-1)\\)",
      "\\(\\operatorname{Spec}A\\)",
      "\\(D(t^2-t+1)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca07.eisenbud.ch14.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k[t,x,y,z]/(tx,ty)\\)의 \\(k[t]\\) 위 일반점 섬유의 차원은? 답은 정수로 입력하라.",
    "why": "\\(k(t)\\) 위에서 \\(x=y=0\\)이므로 다항식 변수는 z 하나이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ca07.eisenbud.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\)의 표수는 0이다. \\(\\operatorname{Spec}k[x,y]/(y^2-x)\\to\\mathbb A^1_k\\)가 \\(x\\)에 의한 사영일 때, \\(x=0\\) 위 섬유환의 \\(k\\)-벡터공간 차원을 구하라. 답은 정수로 입력하라.",
    "why": "\\(x=0\\)을 대입한 섬유환은 \\(k[y]/(y^2)\\)이며 \\(1,y\\)가 기저다. 따라서 차원은 2다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca07.eisenbud.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 체 위에서 \\(I=(x-y^2,yz-1)\\subset k[x,y,z]\\)이다. x축으로의 사영의 Zariski 폐포와 소거 아이디얼은?",
    "why": "y는 임의의 0 아닌 값이고 모든 0 아닌 x는 제곱근을 갖는다. 따라서 상은 조밀하고 \\(I\\cap k[x]=0\\)이다.",
    "choices": [
      "원점, \\((x)\\)",
      "원점을 뺀 직선, \\((0)\\)",
      "전체 직선, \\((x)\\)",
      "전체 직선, \\((0)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca07.eisenbud.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[t]\\)이고 \\(M=(A e_1\\oplus A e_2)/\\langle te_1+(t-1)e_2,\\ t(t-1)e_2\\rangle\\)이다. 기하적 섬유의 벡터공간 차원이 일반 섬유보다 큰 닫힌점은?",
    "why": "관계행렬의 행렬식은 \\(t^2(t-1)\\)이므로 일반점과 그 영점 밖에서 섬유는 0이다. \\(t=0,1\\)에서 행렬의 계수는 각각 1이므로 두 점 모두 섬유 차원이 1이다.",
    "choices": [
      "\\(t=0\\)만",
      "\\(t=0\\)과 \\(t=1\\)",
      "\\(t=1\\)만",
      "그런 점은 없다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca07.eisenbud.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "좌표 t,s,x,y,z,w인 \\(\\mathbb A^6\\)에서 \\(X\\)를 \\(tx+sy=0,\\ tz+sw=0\\)으로 정의한다. 사영 \\(X\\to\\mathbb A^2_{t,s}\\)의 원점 섬유 차원에서 일반 섬유 차원을 뺀 값은? 답은 정수로 입력하라.",
    "why": "일반점에서는 독립인 두 선형식이 네 변수를 제한하여 차원 2이다. 원점에서는 두 식이 사라져 차원 4이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca07.eisenbud.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k[t]\\to k[t,x]/(tx-1)\\)은 단사이고 평탄하므로 모든 닫힌점 위 섬유가 비어 있지 않다.",
    "why": "이 대수는 \\(k[t,t^{-1}]\\)이다. 국소화는 평탄하고 단사이지만 t=0 위 섬유는 영환의 스펙트럼이다. 충실 평탄성이 빠졌다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("eisenbud",14,["ca07.eisenbud.ch14"]);
MA.challenge.registerTopic("ca07.eisenbud.ch16",[
  {
    "id": "ca07.eisenbud.ch16.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표수 0인 체 k 위 \\(B=k[x]/(x^3)\\)의 Kähler 미분 가군은?",
    "why": "관계식의 미분은 \\(3x^2dx=0\\)이므로 \\(x^2dx=0\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(Bdx\\)",
      "\\((B/(x^2))dx\\)",
      "\\((B/(x))dx\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca07.eisenbud.ch16.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k[t]\\), \\(B=A[x]\\)에서 \\(\\Omega_{B/A}\\)의 자유 기저는?",
    "why": "A-미분은 t를 죽이고 x의 미분은 자유 생성원이다.",
    "choices": [
      "\\(dx\\)",
      "\\(dt\\)",
      "\\(dt,dx\\) (둘 다 자유)",
      "공집합 (영가군)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca07.eisenbud.ch16.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표수 0인 체 k 위 \\(S=k[x,x^{-1}]\\)에서 \\(d(x^{-1})\\)은?",
    "why": "\\(d(xx^{-1})=0\\)을 Leibniz 법칙으로 전개한다.",
    "choices": [
      "\\(0\\)",
      "\\(x^{-1}dx\\)",
      "\\(x^{-2}dx\\)",
      "\\(-x^{-2}dx\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca07.eisenbud.ch16.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(B=k[x,y,z]/(x+y+z)\\)에서 \\(\\Omega_{B/k}\\)의 자유 계수는? 답은 정수로 입력하라.",
    "why": "z를 제거하면 B는 두 변수 다항식환이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca07.eisenbud.ch16.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\)에 대해 \\(B=k[x,y]\\)이다. \\(k\\)-미분 \\(D:B\\to k\\)에서 \\(k\\)의 \\(B\\)-가군 구조를 점 \\((3,0)\\)에서의 값으로 주고 \\(D(x)=2\\), \\(D(y)=1\\)이라 하자. 특성이 0일 때 \\(D(xy+x^2)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "Leibniz 법칙에서 다항식의 계수는 점에서 평가한다. 따라서 \\(D(xy+x^2)=3\\cdot1+0\\cdot2+2\\cdot3\\cdot2=15\\)다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  },
  {
    "id": "ca07.eisenbud.ch16.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[x]\\), \\(B=A/(x^2)\\), \\(I=(x^2)\\)이고 k의 표수는 0이다. 여접 정확열의 사상 \\(I/I^2\\to B\\otimes_A\\Omega_{A/k}\\)의 핵은?",
    "why": "\\(I/I^2\\cong B\\)에서 생성원은 \\([x^2]\\)이고 사상은 \\(2x\\)를 곱하는 것과 같다. 핵은 \\(k\\cdot[x^3]\\)이다.",
    "choices": [
      "영가군",
      "\\(k\\cdot[x^3]\\)",
      "전체 \\(I/I^2\\)",
      "\\(k\\cdot[x^2]\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca07.eisenbud.ch16.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)의 표수가 소수 \\(p\\)이고 \\(A=k[t]\\to B=k[u]\\)가 \\(t\\mapsto u^p\\)로 주어진다. 미분의 추이 정확열에서 \\(B\\otimes_A\\Omega_{A/k}\\to\\Omega_{B/k}\\)와 \\(\\Omega_{B/k}\\to\\Omega_{B/A}\\)는 각각 어떤 사상인가?",
    "why": "\\(dt\\mapsto pu^{p-1}du=0\\)이다. 정확성에 의해 두 번째 사상은 동형이다.",
    "choices": [
      "동형, 영사상",
      "둘 다 영사상",
      "영사상, 동형",
      "둘 다 동형"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca07.eisenbud.ch16.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(B=\\mathbb Z[x,y]/(x^2+y^2-1)\\)이다. \\(\\Omega_{B/\\mathbb Z}\\)를 표수 2의 점 \\((1,0)\\)에서 잉여체로 텐서한 차원에서 표수 3의 같은 좌표 점에서의 차원을 빼면? 답은 정수로 입력하라.",
    "why": "관계식은 \\(2x dx+2y dy=0\\)이다. 표수 2에서는 영관계라 차원 2, 표수 3에서는 dx가 사라져 차원 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ca07.eisenbud.ch16.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 k 위 유한 생성 대수 B에서 \\(\\Omega_{B/k}=0\\)이면 B는 반드시 k 위 매끄럽다.",
    "why": "유한 생성 대수는 체 위 유한 표시이고 평탄하다. 미분 가군의 소멸은 비분기성을 주므로 B는 에탈이며 따라서 매끄럽다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("eisenbud",16,["ca07.eisenbud.ch16"]);
