// Original bilingual chapter battles for rotman.
'use strict';
MA.challenge.registerTopic("alg-top-rotman-02.ch02",[
  {
    "id": "alg-top-rotman-02.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "점 \\( (0,0),(2,0),(1,1) \\)이 생성하는 단체의 차원은?",
    "why": "차이 벡터 \\( (2,0),(1,1) \\)은 선형 독립이다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 2
  },
  {
    "id": "alg-top-rotman-02.ch02.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "순서 있는 꼭짓점이 \\( (0,0),(4,0),(0,2) \\)인 삼각형에서 \\( (1,1) \\)의 무게중심좌표는?",
    "why": "두 번째와 세 번째 좌표는 각각 \\(1/4,1/2\\)이고 합이 1이어야 한다.",
    "choices": [
      "\\((1/4,1/4,1/2)\\)",
      "\\((1/2,1/4,1/4)\\)",
      "\\((0,1/2,1/2)\\)",
      "\\((1/3,1/3,1/3)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "alg-top-rotman-02.ch02.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "4차원 단체의 2차원 면은 몇 개인가? 답은 정수로 입력하라.",
    "why": "5개 꼭짓점 중 3개를 선택하므로 \\(\\binom53=10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "alg-top-rotman-02.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단체의 상대적 내부에 있는 점은 모든 무게중심좌표가 양수이다.",
    "why": "좌표가 0이면 진부분 면에 속하며, 모두 양수이면 상대적 내부에 속한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "alg-top-rotman-02.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "같은 단체의 두 면이 각각 꼭짓점 집합 \\(\\{a,b,c\\},\\{b,c,d\\}\\)로 생성된다. 교집합은?",
    "why": "무게중심좌표의 유일성 때문에 공통 꼭짓점에서만 양의 좌표를 가질 수 있다.",
    "choices": [
      "공집합",
      "선분 \\([b,c]\\)",
      "삼각형",
      "한 점"
    ],
    "answerIndex": 1
  },
  {
    "id": "alg-top-rotman-02.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "점 \\((0,0),(1,0),(0,1),(t,t)\\) 중 네 번째 점이 처음 세 점의 삼각형의 상대적 내부에 있을 필요충분조건은?",
    "why": "좌표는 \\((1-2t,t,t)\\)이므로 모두 양수일 조건은 \\(0<t<1/2\\)이다.",
    "choices": [
      "\\(t>0\\)",
      "\\(0\\le t\\le 1/2\\)",
      "\\(t<1/2\\)",
      "\\(0<t<1/2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "alg-top-rotman-02.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "평면의 두 선분 \\([(-1,0),(1,0)]\\), \\([(0,-1),(0,1)]\\)에 관한 옳은 설명은?",
    "why": "교집합은 원점이지만 원점은 어느 선분의 꼭짓점도 아니다. 따라서 공통 면이 아니다.",
    "choices": [
      "교집합이 없다.",
      "교집합은 공통 꼭짓점이다.",
      "교집합은 단체이지만 공통 면은 아니다.",
      "두 선분은 같은 아핀 직선에 있다."
    ],
    "answerIndex": 2
  },
  {
    "id": "alg-top-rotman-02.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단체 \\(\\Delta=\\operatorname{conv}\\{(0,0),(2,0),(0,2)\\}\\)와 그 원점 대칭상 \\(-\\Delta\\)를 생각하자. \\(\\Delta\\cup(-\\Delta)\\)의 볼록 포락을 이루는 다각형의 꼭짓점 개수에서 \\(\\Delta\\cap(-\\Delta)\\)의 꼭짓점 개수를 뺀 값을 정수로 입력하라.",
    "why": "두 단체는 각각 제1사분면과 제3사분면의 폐포에 있으므로 원점 한 점에서만 만난다. 볼록 포락은 \\((\\pm2,0)\\)과 \\((0,\\pm2)\\)를 꼭짓점으로 갖는 사각형이고 원점은 내부에 있으므로 차는 \\(4-1=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "alg-top-rotman-02.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "6차원 단체의 두 면이 각각 4차원과 3차원이고 그 합집합의 아핀 포락이 전체 단체의 아핀 포락과 같다. 교집합의 차원은? 답은 정수로 입력하라.",
    "why": "꼭짓점 집합의 크기는 5와 4이고 합집합의 크기는 7이다. 공통 꼭짓점은 2개이므로 교집합 차원은 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("rotman",2,["alg-top-rotman-02.ch02"]);
MA.challenge.registerTopic("alg-top-rotman-02.ch09",[
  {
    "id": "alg-top-rotman-02.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "자유군 \\(F(a,b)\\)의 아벨화 사상 \\(q:F(a,b)\\to\\mathbb Z^2\\)에서 \\(a,b\\)를 각각 표준기저로 보낸다. 준동형 \\(h:F(a,b)\\to F(a,b)\\)가 \\(h(a)=ab^{-2}\\), \\(h(b)=ba\\)이면, 자연성으로부터 \\(q(h(a^2b))\\)는 얼마인가?",
    "why": "아벨화에 유도되는 선형사상의 열은 \\((1,-2)\\), \\((1,1)\\)이다. 자연성으로 이 사상을 \\(q(a^2b)=(2,1)\\)에 적용해 \\(2(1,-2)+(1,1)=(3,-3)\\)을 얻는다.",
    "choices": [
      "\\((3,-3)\\)",
      "\\((3,5)\\)",
      "\\((2,1)\\)",
      "\\((1,-3)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "alg-top-rotman-02.ch09.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "집합의 멱집합을 역상 사상으로 보내는 함자에서 \\(f:X\\to Y\\)에 대응하는 사상의 방향은?",
    "why": "역상은 Y의 부분집합을 X의 부분집합으로 보내므로 반변이다.",
    "choices": [
      "\\(\\mathcal P(X)\\to\\mathcal P(Y)\\)",
      "\\(\\mathcal P(Y)\\to\\mathcal P(X)\\)",
      "\\(X\\to\\mathcal P(Y)\\)",
      "\\(Y\\to\\mathcal P(X)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "alg-top-rotman-02.ch09.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한차원 \\(\\mathbb F_3\\)-벡터공간과 선형사상의 범주에서 영사상을 성분으로 가질 수 있는 경우까지 포함하여, 항등 함자의 자연 자기변환은 몇 개인가? 정수로 입력하라.",
    "why": "\\(\\mathbb F_3\\) 위 성분은 어떤 스칼라 \\(\\lambda\\)를 곱하는 사상이다. \\(1\\)을 임의의 \\(v\\)로 보내는 선형사상에 자연성을 적용하면 모든 공간의 성분도 같은 \\(\\lambda\\)를 곱해야 하고, 세 스칼라 모두 가능하다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "alg-top-rotman-02.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자연변환의 모든 성분이 동형이면 성분별 역함수도 자연변환을 이룬다.",
    "why": "자연성 식 \\(G(f)\\eta_X=\\eta_Y F(f)\\)의 양쪽에 역성분을 합성하면 역변환의 자연성 식을 얻는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "alg-top-rotman-02.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한차원 실벡터공간에서 이중쌍대 사상 \\(v\\mapsto(\\phi\\mapsto\\phi(v))\\)에 대한 설명으로 옳은 것은?",
    "why": "평가 사상은 기저 선택 없이 정의되고 모든 선형사상과 자연스럽게 교환하며 유한차원에서 동형이다.",
    "choices": [
      "반변 함자 사이의 사상이다.",
      "기저를 선택해야 정의된다.",
      "양의 차원에서 단사가 아니다.",
      "항등 함자와 이중쌍대 함자 사이의 자연동형이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "alg-top-rotman-02.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한집합 범주에서 상수 함자 \\(C\\)는 모든 집합을 두 원소 집합으로, 모든 사상을 그 항등사상으로 보낸다. 항등 함자에서 C로 가는 자연변환의 성분은 어떤 형태인가?",
    "why": "한 원소 집합에서 각 원소로 가는 사상에 자연성을 적용하면 모든 비어 있지 않은 집합의 모든 원소가 동일한 고정값으로 간다. 공집합 성분은 유일하다.",
    "choices": [
      "각 집합마다 임의의 함수",
      "각 집합마다 독립적으로 선택한 상수 함수",
      "모든 비어 있지 않은 집합에서 동일한 값을 갖는 상수 함수",
      "모든 집합에서 전단사"
    ],
    "answerIndex": 2
  },
  {
    "id": "alg-top-rotman-02.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한집합 범주에서 \\(F(X)=X^2\\)이고 \\(F(f)=f\\times f\\)이다. 다음 중 자연동형 \\(F\\to F\\)인 것은?",
    "why": "좌표 교환은 자연적이며 자기 자신이 역이다. 첫째와 셋째는 두 원소 집합에서 단사가 아니고 넷째는 세 원소 집합에서 단사가 아니다.",
    "choices": [
      "\\((x,y)\\mapsto(x,x)\\)",
      "\\((x,y)\\mapsto(y,x)\\)",
      "\\((x,y)\\mapsto(y,y)\\)",
      "\\((x,y)\\mapsto(x,y)\\) (집합의 크기가 2일 때), 그 외 \\((x,x)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "alg-top-rotman-02.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한집합 범주에서 \\(F(X)=X^3\\), \\(G(X)=X^2\\)이고 사상에는 성분별로 적용한다. 자연변환 \\(F\\to G\\)은 몇 개인가? 답은 정수로 입력하라.",
    "why": "세 원소 집합의 순서 있는 서로 다른 세 원소에 대한 출력이 모든 성분을 결정한다. 임의의 삼중항은 이 삼중항의 함수에 의한 상이다. 출력의 각 좌표는 세 입력 중 하나를 선택하며 모든 선택이 자연적이므로 \\(3^2=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "alg-top-rotman-02.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한집합 범주에서 멱집합 함자 \\(P\\)를 역상으로 정의한다. 자연변환 \\(P\\to P\\) 중 모든 성분이 전단사인 것은 몇 개인가? 답은 정수로 입력하라.",
    "why": "한 원소 집합의 멱집합에는 두 원소가 있으므로 전단사는 항등과 교환뿐이다. 각 원소의 포함 사상에 대한 자연성은 임의의 부분집합에서 각 원소의 소속 여부를 이 두 규칙 중 하나로 결정한다. 따라서 항등과 여집합만 가능하고 둘 다 자연적이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("rotman",9,["alg-top-rotman-02.ch09"]);
