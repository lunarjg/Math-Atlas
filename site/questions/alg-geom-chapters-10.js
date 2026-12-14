// Original bilingual chapter battles for vakil.
'use strict';
MA.challenge.registerTopic("ag10.vakil.ch08",[
  {
    "id": "ag10.vakil.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위의 사상 \\(\\operatorname{Spec}k[t,t^{-1}]\\to\\operatorname{Spec}k[t]\\)의 성질은?",
    "why": "이는 주 열린집합 \\(D(t)\\)의 포함이다.",
    "choices": [
      "닫힌 몰입",
      "열린 몰입",
      "전사",
      "동형"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag10.vakil.ch08.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환 준동형 \\(A\\to A/I\\)가 유도하는 스킴 사상은?",
    "why": "전사 환 준동형은 닫힌 몰입을 유도한다.",
    "choices": [
      "항상 열린 몰입",
      "항상 동형",
      "닫힌 몰입",
      "항상 전사"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag10.vakil.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\) 위의 구조 사상 \\(\\mathbb A^1_k\\to\\operatorname{Spec}k\\)에 대해 옳은 것은?",
    "why": "다항식환은 유한 생성 대수이지만 유한 차원 벡터공간은 아니다.",
    "choices": [
      "유한형이지만 유한하지 않다",
      "유한이다",
      "닫힌 몰입이다",
      "동형이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag10.vakil.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)가 체일 때 \\(k[t]\\to k[x]\\), \\(t\\mapsto x^4+x\\)가 정의하는 유한 사상의 자유 가군 계수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(k[x]\\cong k[t][X]/(X^4+X-t)\\)이고 관계식이 monic이므로 기저는 \\(1,X,X^2,X^3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ag10.vakil.ch08.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 몰입은 임의의 기저변환 아래 닫힌 몰입으로 남는다.",
    "why": "전사 환 준동형을 텐서곱하면 여전히 전사이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag10.vakil.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 체 \\(k\\) 위에서 두 아핀 직선을 원점 밖에서 항등사상으로 붙인 스킴 \\(X\\)에 대해 옳은 것은?",
    "why": "두 아핀 열린집합으로 덮이므로 유한형이다. 서로 다른 원점으로 특수화하는 대각선의 점 때문에 대각선은 닫혀 있지 않다.",
    "choices": [
      "분리이고 유한이다",
      "아핀이다",
      "유한형이 아니다",
      "유한형이지만 분리되지 않는다"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag10.vakil.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)가 체이고 \\(f:\\mathbb A^2_k\\to\\mathbb A^2_k\\)가 \\((x,y)\\mapsto(x,xy)\\)일 때 옳은 것은?",
    "why": "첫 좌표가 가역인 곳에서는 동형이다. 원점의 섬유는 아핀 직선이므로 유한 사상이 아니며, 상은 원점과 첫 좌표가 0이 아닌 열린집합의 합으로 닫혀 있지 않다.",
    "choices": [
      "유한 사상",
      "조밀한 상을 가지지만 닫힌 사상이 아니다",
      "전사",
      "닫힌 몰입"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag10.vakil.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 체 \\(k\\) 위에서 \\(t\\mapsto x^2,\\ u\\mapsto xy,\\ v\\mapsto y^2\\)로 정의된 \\(\\mathbb A^2_k\\to\\mathbb A^3_k\\)의 원점 위 스킴론적 섬유의 길이를 구하라. 답은 정수로 입력하라.",
    "why": "섬유환은 \\(k[x,y]/(x^2,xy,y^2)\\)이며 기저는 \\(1,x,y\\)이다. 유일한 단순 가군은 \\(k\\)이므로 길이는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ag10.vakil.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위에서 \\(A=k[t]\\), \\(B=A[x]/(x^2-t)\\times A/(t)\\)라 하자. 유한 사상 \\(\\operatorname{Spec}B\\to\\operatorname{Spec}A\\)의 원점 섬유의 \\(k\\)-차원에서 일반 섬유의 \\(k(t)\\)-차원을 빼라. 답은 정수로 입력하라.",
    "why": "원점 섬유환은 \\(k[x]/(x^2)\\times k\\)로 차원 3이다. 일반점에서는 \\(t\\)가 가역이므로 두 번째 인자가 사라지고 첫 인자는 차원 2이다. 차는 1이며 이 차원 변화는 평탄하지 않음을 보여 준다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("vakil",8,["ag10.vakil.ch08"]);
MA.challenge.registerTopic("ag10.vakil.ch16",[
  {
    "id": "ag10.vakil.ch16.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위의 \\(\\mathbb P^1_k\\)에서 \\(\\mathcal O(4)\\)의 전역 단면 중 \\([1:0]\\)에서 소멸하는 것들의 공간은 몇 차원인가?",
    "why": "4차 이항 단항식은 다섯 개이며, \\([1:0]\\)에서 소멸할 조건은 \\(s^4\\)의 계수가 0인 것이다.",
    "choices": [
      "4",
      "0",
      "3",
      "5"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag10.vakil.ch16.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb P^1_k\\)에서 \\(\\mathcal O(2)\\otimes\\mathcal O(-5)\\)와 동형인 선다발은?",
    "why": "텐서곱에서 차수가 더해진다.",
    "choices": [
      "\\(\\mathcal O(7)\\)",
      "\\(\\mathcal O(-10)\\)",
      "\\(\\mathcal O(-3)\\)",
      "\\(\\mathcal O(3)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag10.vakil.ch16.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)-스킴 \\(X\\) 위의 선다발 \\(L\\)의 전역 단면 \\(s_0,\\ldots,s_n\\)이 사상 \\(X\\to\\mathbb P^n_k\\)을 정의할 충분조건은?",
    "why": "각 점에서 적어도 하나가 섬유를 생성해야 한다.",
    "choices": [
      "선형독립이면 충분하다",
      "공통 영점이 없어야 한다",
      "모두 영단면이어야 한다",
      "각 단면이 어디서나 0이 아니어야 한다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag10.vakil.ch16.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb P^2_k\\) 위 \\(\\mathcal O(3)\\)의 전역 단면 공간의 차원을 구하라. 답은 정수로 입력하라.",
    "why": "세 변수의 3차 동차 단항식 수는 \\(\\binom{5}{2}=10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "ag10.vakil.ch16.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathcal O_{\\mathbb P^1_k}(-1)\\)은 전역 단면으로 생성된다.",
    "why": "음의 차수이므로 영단면 외에는 전역 단면이 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag10.vakil.ch16.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위에서 \\(f:\\mathbb P_k^1\\to\\mathbb P_k^2\\)를 \\([s:t]\\mapsto[s^3:s^2t:t^3]\\)로 정의한다. 이 사상에 대해 옳은 것은?",
    "why": "세 단면은 공통 영점을 갖지 않으므로 \\(f^*\\mathcal O(1)\\cong\\mathcal O(3)\\)이다. 점 \\([0:1]\\) 근처에서 \\(a=s/t\\)라 두면 두 타깃 아핀 좌표는 \\(a^3,a^2\\)이다. 두 미분이 모두 0이므로 접공간 사상이 단사가 아니며, 따라서 닫힌 몰입이 아니다.",
    "choices": [
      "닫힌 몰입이다.",
      "\\(f^*\\mathcal O(1)\\cong\\mathcal O(2)\\)이다.",
      "공통 영점이 있어 사상이 정의되지 않는다.",
      "\\(f^*\\mathcal O(1)\\cong\\mathcal O(3)\\)이지만 닫힌 몰입은 아니다."
    ],
    "answerIndex": 3
  },
  {
    "id": "ag10.vakil.ch16.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "특성 0인 대수적으로 닫힌 체 위에서 \\([s:t]\\mapsto[s^2:st:t^2]\\)와 \\([s:t]\\mapsto[s^2:0:t^2]\\)를 비교하라.",
    "why": "두 단면계 모두 공통 영점이 없어서 당김은 \\(\\mathcal O(2)\\)이다. 첫 사상은 Veronese 몰입이고 둘째는 일반적으로 2대1이다.",
    "choices": [
      "당김 선다발은 같지만 첫 사상만 닫힌 몰입이다",
      "둘 다 닫힌 몰입이다",
      "둘째는 사상이 아니다",
      "당김 선다발의 차수가 다르다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag10.vakil.ch16.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb P^1_k\\)에서 유리사상 \\([s:t]\\dashrightarrow[s^4t:s^2t^3]\\)을 공통 인자를 제거하여 사상 \\(f\\)로 연장한다. \\(\\deg f^*\\mathcal O(1)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "공통 인자 \\(s^2t\\)를 제거하면 \\([s^2:t^2]\\)이고 공통 영점이 없다. 따라서 당김은 \\(\\mathcal O(2)\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ag10.vakil.ch16.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\mathbb P^1_k\\times\\mathbb P^1_k\\)에서 \\(L=\\mathcal O(2,3)\\)의 완전 선형계가 정의하는 사영공간의 차원을 구하라. 답은 정수로 입력하라.",
    "why": "이중 동차 단항식 기저의 크기는 \\((2+1)(3+1)=12\\)이다. 선다발은 전역 생성되므로 목표 사영공간은 \\(\\mathbb P^{11}_k\\)이다.",
    "written": {
      "type": "integer",
      "expected": "11"
    }
  }
]);
MA.challenge.assignTopics("vakil",16,["ag10.vakil.ch16"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ag10.vakil.ch08.q01",
  "ag10.vakil.ch08.q02",
  "ag10.vakil.ch08.q03",
  "ag10.vakil.ch08.q04",
  "ag10.vakil.ch08.q05",
  "ag10.vakil.ch08.q06",
  "ag10.vakil.ch08.q07",
  "ag10.vakil.ch08.q08",
  "ag10.vakil.ch08.q09",
  "ag10.vakil.ch16.q01",
  "ag10.vakil.ch16.q02",
  "ag10.vakil.ch16.q03",
  "ag10.vakil.ch16.q04",
  "ag10.vakil.ch16.q05",
  "ag10.vakil.ch16.q06",
  "ag10.vakil.ch16.q07",
  "ag10.vakil.ch16.q08",
  "ag10.vakil.ch16.q09"
] });
