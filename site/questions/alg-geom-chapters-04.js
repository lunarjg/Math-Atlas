// Original bilingual chapter battles for gortz-wedhorn.
'use strict';
MA.challenge.registerTopic("ag04.gortz.ch07",[
  {
    "id": "ag04.gortz.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환환 \\(A\\), \\(A\\)-가군 \\(M\\), 원소 \\(f\\in A\\)에 대해 \\(X=\\operatorname{Spec}A\\)라 하자. \\(\\widetilde M(D(f))\\)는 어떤 가군으로 자연스럽게 주어지는가?",
    "why": "준연접 가군의 기본 열린집합 위 단면은 국소화이다.",
    "choices": [
      "\\(M/fM\\)",
      "\\(M_f\\)",
      "\\(fM\\)",
      "\\(M_{f^2}/fM_{f^2}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag04.gortz.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\) 위에서 \\(A=k[x]\\), \\(M=A/(x^2)\\)라 하자. \\(\\widetilde M\\)을 \\(D(x)\\)에 제한하면 어떤 층이 되는가?",
    "why": "국소화에서 \\(x\\)가 가역이고 \\(x^2\\)이 가군을 소멸시키므로 제한은 영층이다.",
    "choices": [
      "구조층",
      "랭크 2 자유층",
      "영 층",
      "원래 가군층과 같은 비영 층"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag04.gortz.ch07.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\)에 대해 \\(A=k[t]\\), \\(M=A/(t^5)\\)이다. \\(\\Gamma(\\operatorname{Spec}A,\\widetilde M)\\)의 \\(k\\)-차원은? 답은 정수로 입력하라.",
    "why": "전역 단면은 \\(M\\)이며 \\(1,t,t^2,t^3,t^4\\)의 잉여류가 기저이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ag04.gortz.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "아핀 스킴 위 준연접 가군의 짧은 완전열에 전역 단면 함자를 적용하면?",
    "why": "아핀 스킴에서 준연접 가군과 가군의 동치에 의해 완전성이 유지된다.",
    "choices": [
      "짧은 완전열을 얻는다.",
      "항상 전사성이 깨진다.",
      "항상 단사성이 깨진다.",
      "모든 열이 분할된다."
    ],
    "answerIndex": 0
  },
  {
    "id": "ag04.gortz.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k[x,y]\\), \\(M=A/(x,y)^3\\)이다. 원점에서의 줄기 \\(M_{(x,y)}\\)의 \\(k\\)-차원은? 답은 정수로 입력하라.",
    "why": "상수항이 0이 아닌 원소는 이미 몫에서 가역이다. 총차수 3 미만 단항식은 6개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ag04.gortz.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(A=k[x,y]\\), \\(U=D(x)\\cup D(y)\\)이다. \\(U\\)의 구조층 전역 단면 환은?",
    "why": "접합 조건에 의해 \\(A_x\\cap A_y\\)를 분수체 안에서 취한다. 서로소인 \\(x,y\\) 때문에 교집합은 \\(A\\)이다.",
    "choices": [
      "\\(A_{xy}\\)",
      "\\(A/(x,y)\\)",
      "\\(A_x\\times A_y\\)",
      "\\(A\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag04.gortz.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(A=k[t]\\)라 하자. \\(t\\)를 곱하는 단사 사상 \\(A\\to A\\)에 대응하는 층 사상을 닫힌점 \\(t=0\\)으로 당기면 어떤 사상이 되는가?",
    "why": "당김은 \\(k=A/(t)\\)와의 텐서곱이다. 곱셈이 영 사상 \\(k\\to k\\)가 되어 단사성이 사라진다.",
    "choices": [
      "항등 사상",
      "영 사상",
      "단사이지만 전사가 아닌 사상",
      "정의되지 않는다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ag04.gortz.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[t]\\), \\(M=A/(t^4)\\oplus A/((t-1)^3)\\oplus A\\)이다. \\(M\\otimes_A A/(t^2)\\)의 \\(k\\)-차원은? 답은 정수로 입력하라.",
    "why": "첫 성분과 자유 성분은 각각 \\(A/(t^2)\\)가 되고, 가운데 성분은 서로소성으로 사라진다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ag04.gortz.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 준연접 가군은 모든 스킴에서 전역 단면으로 생성된다.",
    "why": "\\(\\mathbb P^1_k\\) 위 \\(\\mathcal O(-1)\\)은 비영 가역층이지만 비영 전역 단면이 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("gortz-wedhorn",7,["ag04.gortz.ch07"]);
MA.challenge.registerTopic("ag04.gortz.ch11",[
  {
    "id": "ag04.gortz.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "랭크 3 벡터다발의 쌍대 다발의 랭크는?",
    "why": "국소 자유 기저의 쌍대 기저도 원소 3개를 갖는다.",
    "choices": [
      "1",
      "2",
      "3",
      "9"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag04.gortz.ch11.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "랭크 6 벡터다발 \\(E\\)의 \\(\\bigwedge^2 E\\)의 랭크는? 답은 정수로 입력하라.",
    "why": "서로 다른 두 기저 원소를 고르는 방법은 \\(\\binom62=15\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  },
  {
    "id": "ag04.gortz.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 스킴 위 유한 랭크 국소 자유층의 랭크 함수는?",
    "why": "랭크는 국소 상수이고 연결 공간에서는 상수이다.",
    "choices": [
      "상수이다.",
      "항상 1이다.",
      "항상 증가한다.",
      "닫힌점에서만 정의된다."
    ],
    "answerIndex": 0
  },
  {
    "id": "ag04.gortz.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "임의의 스킴 사상 \\(f:Y\\to X\\)와 \\(X\\) 위 랭크 4 벡터다발 \\(E\\)에 대해 \\(f^*E\\)는?",
    "why": "국소 자명화를 당기면 랭크 4 자유층을 얻는다. 평탄성은 필요 없다.",
    "choices": [
      "\\(f\\)가 평탄할 때만 벡터다발이다.",
      "항상 영 층",
      "랭크 16 벡터다발",
      "랭크 4 벡터다발"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag04.gortz.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(E=\\mathcal O(2)\\oplus\\mathcal O(-5)\\oplus\\mathcal O(1)\\)이 \\(\\mathbb P^1_k\\) 위에 있다. \\(\\det E\\)의 차수는? 답은 정수로 입력하라.",
    "why": "행렬식은 세 가역층의 텐서곱이므로 차수는 \\(2-5+1=-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "ag04.gortz.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[\\epsilon]/(\\epsilon^2)\\)에서 \\(M=A/(\\epsilon)\\)이다. 모든 점에서 섬유 차원이 1인 \\(\\widetilde M\\)은 어떤 층인가?",
    "why": "유일한 점에서 줄기는 \\(M\\)이다. 비영 원소 \\(\\epsilon\\)이 이를 소멸시키므로 랭크 1 자유 가군일 수 없다.",
    "choices": [
      "랭크 1 벡터다발",
      "준연접이지만 국소 자유가 아닌 층",
      "랭크 2 벡터다발",
      "준연접이 아닌 층"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag04.gortz.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb P^1_k\\) 위 완전열 \\(0\\to\\mathcal O(-1)\\to\\mathcal O^2\\to\\mathcal O(1)\\to0\\)의 분할 여부는?",
    "why": "몫 \\(\\mathcal O(1)\\)이 국소 자유이므로 국소적으로 분할된다. 전역 분할이라면 \\(\\mathcal O(1)\\to\\mathcal O^2\\)인 우역이 있어야 하지만, \\(\\operatorname{Hom}(\\mathcal O(1),\\mathcal O^2)=H^0(\\mathcal O(-1))^2=0\\)이다.",
    "choices": [
      "전역 분할된다.",
      "국소에서도 분할되지 않는다.",
      "국소 분할되지만 전역 분할되지 않는다.",
      "체의 표수가 2일 때만 분할된다."
    ],
    "answerIndex": 2
  },
  {
    "id": "ag04.gortz.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb P^1_k\\) 위 \\(E=\\mathcal O(3)\\oplus\\mathcal O(-2)\\)이다. \\(H^0(\\mathbb P^1_k,\\operatorname{End}E)\\)의 \\(k\\)-차원은? 답은 정수로 입력하라.",
    "why": "자기준동형층은 \\(\\mathcal O^{\\oplus2}\\oplus\\mathcal O(5)\\oplus\\mathcal O(-5)\\)이다. 단면 차원은 \\(2+6+0=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "ag04.gortz.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "아핀 스킴 위 벡터다발의 짧은 완전열은 임의의 기저변환 후에도 분할 완전열이다.",
    "why": "몫에 대응하는 유한 생성 사영 가군 때문에 원래 열이 분할된다. 당김은 직합과 분할 사상을 보존한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("gortz-wedhorn",11,["ag04.gortz.ch11"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ag04.gortz.ch07.q01",
  "ag04.gortz.ch07.q02",
  "ag04.gortz.ch07.q03",
  "ag04.gortz.ch07.q04",
  "ag04.gortz.ch07.q05",
  "ag04.gortz.ch07.q06",
  "ag04.gortz.ch07.q07",
  "ag04.gortz.ch07.q08",
  "ag04.gortz.ch07.q09",
  "ag04.gortz.ch11.q01",
  "ag04.gortz.ch11.q02",
  "ag04.gortz.ch11.q03",
  "ag04.gortz.ch11.q04",
  "ag04.gortz.ch11.q05",
  "ag04.gortz.ch11.q06",
  "ag04.gortz.ch11.q07",
  "ag04.gortz.ch11.q08",
  "ag04.gortz.ch11.q09"
] });
