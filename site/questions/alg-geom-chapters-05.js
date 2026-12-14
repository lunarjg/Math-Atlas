// Original bilingual chapter battles for liu.
'use strict';
MA.challenge.registerTopic("ag05.liu.ch05",[
  {
    "id": "ag05.liu.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위의 \\(X=\\operatorname{Spec}k[t]\\)에서 연접층 \\(\\mathcal F\\)의 \\(H^1(X,\\mathcal F)\\)는?",
    "why": "아핀 스킴에서 준연접층의 양의 차수 코호몰로지는 소멸한다.",
    "choices": [
      "\\(k\\)",
      "\\(0\\)",
      "\\(k[t]\\)",
      "층에 따라 항상 달라진다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ag05.liu.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\)에 대해 \\(A=k[x,y]\\), \\(M=A/(xy)\\)라 하자. \\(M_x\\)는 어느 \\(A_x\\)-가군과 자연스럽게 동형인가?",
    "why": "\\(x\\)가 가역이므로 \\(M_x=A_x/(y)\\)이다. 따라서 \\(y\\)가 0으로 작용하는 \\(k[x,x^{-1}]\\)을 얻는다.",
    "choices": [
      "\\(0\\)",
      "\\(k[y]\\)",
      "\\(k[x,x^{-1}]\\)",
      "\\(A_x\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag05.liu.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "아벨군 값을 갖는 층의 짧은 완전열에 전역 단면 함자를 적용할 때 항상 성립하는 것은?",
    "why": "전역 단면은 핵을 보존하지만 전사성을 보존할 필요는 없다.",
    "choices": [
      "왼쪽 정확성",
      "오른쪽 정확성",
      "모든 전사 보존",
      "모든 고차 코호몰로지 소멸"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag05.liu.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위에서 \\(\\dim_k H^0(\\mathbb P^1_k,\\mathcal O(6))\\)을 구하라. 답은 정수로 입력하라.",
    "why": "6차 이변수 동차 단항식은 7개이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "ag05.liu.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "분리된 스킴의 유한 아핀 열린 덮개에서 준연접층의 Čech 코호몰로지는 층 코호몰로지와 일치한다.",
    "why": "유한 교집합이 아핀이고 준연접층에 대해 비순환이므로 Leray 덮개 정리를 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag05.liu.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\mathbb A^2_k\\setminus\\{0\\}\\)를 \\(D(x),D(y)\\)로 덮는다. \\(H^1(X,\\mathcal O_X)\\)에서 영이 아닌 류를 나타내는 것은?",
    "why": "Čech 몫은 \\(k[x^{\\pm1},y^{\\pm1}]/(k[x^{\\pm1},y]+k[x,y^{\\pm1}])\\)이다. 두 지수가 모두 음수인 단항식만 살아남는다.",
    "choices": [
      "\\(x/y\\)",
      "\\(1/x^2\\)",
      "\\(y^2/x\\)",
      "\\(1/(xy)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag05.liu.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\mathbb P^1_k\\)에서 Euler 정확열 \\(0\\to\\mathcal O(-2)\\to\\mathcal O(-1)^2\\to\\mathcal O\\to0\\)의 연결 사상 \\(H^0(\\mathcal O)\\to H^1(\\mathcal O(-2))\\)은?",
    "why": "\\(\\mathcal O(-1)\\)의 0차와 1차 코호몰로지가 모두 소멸하므로 긴 정확열에서 연결 사상은 동형이다.",
    "choices": [
      "영사상",
      "단사이나 전사가 아니다.",
      "동형",
      "전사이나 단사가 아니다."
    ],
    "answerIndex": 2
  },
  {
    "id": "ag05.liu.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\mathbb P^1_k\\)에서 \\(\\mathcal F=\\mathcal O(-5)\\oplus\\mathcal O(3)\\oplus\\mathcal O(-2)\\)이다. \\(\\dim_k H^1(X,\\mathcal F)-\\dim_k H^0(X,\\mathcal F)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(h^1=4+0+1=5\\)이고 \\(h^0=0+4+0=4\\)이므로 차는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ag05.liu.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위의 \\(X=\\mathbb P^1_k\\)에서 \\(D\\)가 차수 8의 유효 Cartier 약수라고 하자. 제한 사상 \\(H^0(X,\\mathcal O(2))\\to H^0(D,\\mathcal O(2)|_D)\\)의 여핵의 \\(k\\)-차원을 구하라. 답은 정수로 입력하라.",
    "why": "핵은 \\(H^0(\\mathcal O(-6))=0\\)이다. 긴 정확열과 \\(H^1(\\mathcal O(2))=0\\)에 의해 여핵은 \\(H^1(\\mathcal O(-6))\\)이며 차원은 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("liu",5,["ag05.liu.ch05"]);
MA.challenge.registerTopic("ag05.liu.ch06",[
  {
    "id": "ag05.liu.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\)에 대해 \\(\\Omega^1_{k[u,v]/k}\\)의 \\(k[u,v]\\)-가군 기저는?",
    "why": "다항식환의 보편 미분은 변수의 미분을 자유 기저로 갖는다.",
    "choices": [
      "\\(u,v\\)",
      "\\(du,dv\\)",
      "\\(d(uv)\\)",
      "\\(1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag05.liu.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표수 0인 체 \\(k\\) 위의 Laurent 다항식환 \\(k[t,t^{-1}]\\)에서 \\(k\\)에 대한 Kähler 미분 \\(d(t^{-3})\\)은?",
    "why": "곱 규칙을 역원에 적용하면 \\(d(t^{-3})=-3t^{-4}dt\\)이다.",
    "choices": [
      "\\(3t^{-4}dt\\)",
      "\\(-3t^{-2}dt\\)",
      "\\(0\\)",
      "\\(-3t^{-4}dt\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag05.liu.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "환 사상 \\(A\\to B\\)와 \\(B\\)의 곱셈적 부분집합 \\(S\\)에 대해 \\(\\Omega^1_{S^{-1}B/A}\\)는?",
    "why": "미분 가군은 대상 환의 국소화와 교환한다.",
    "choices": [
      "\\(S^{-1}\\Omega^1_{B/A}\\)",
      "\\(0\\)",
      "\\(\\bigl(S^{-1}\\Omega^1_{B/A}\\bigr)\\oplus S^{-1}B\\)",
      "\\(S^{-1}B\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag05.liu.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표수 0인 체 \\(k\\) 위에서 \\(B=k[t]/(t^4)\\)이다. \\(\\dim_k\\Omega^1_{B/k}\\)를 구하라. 답은 정수로 입력하라.",
    "why": "관계 \\(4t^3dt=0\\) 때문에 \\(dt,tdt,t^2dt\\)가 기저이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ag05.liu.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 분리 체 확대 \\(L/k\\)에 대해 \\(\\Omega^1_{L/k}=0\\)이다.",
    "why": "분리 대수적 원소의 최소다항식을 미분하면 도함수 값이 가역이므로 그 원소의 미분은 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag05.liu.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 2인 체 \\(k\\)에서 \\(B=k[x,y]/(y^2-x^3)\\)이다. 원점의 미분층 섬유 차원과 곡선의 차원을 비교한 올바른 진술은?",
    "why": "미분 관계는 \\(x^2dx=0\\)이다. 원점에서는 관계가 사라져 섬유 차원이 2이고 곡선 차원은 1이므로 원점은 매끄럽지 않다.",
    "choices": [
      "둘 다 1이다.",
      "섬유 차원은 0이다.",
      "섬유 차원 2, 곡선 차원 1이다.",
      "둘 다 2이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "ag05.liu.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "소수 \\(p\\)와 부정원 \\(s\\)에 대해 \\(k=\\mathbb F_p(s)\\)이고, \\(a^p=s\\)인 원소 \\(a\\)를 대수적 폐포에서 택하자. \\(L=k(a)\\)일 때 \\(\\operatorname{Spec}L\\to\\operatorname{Spec}k\\)에 대한 올바른 진술은?",
    "why": "\\(s\\)는 \\(k\\)에서 \\(p\\)제곱이 아니므로 \\(L\\)은 체이다. 그러나 \\(d(a^p-s)=0\\)이라 \\(\\Omega^1_{L/k}=L da\\)이고 상대 차원 0인 이 사상은 매끄럽지 않다.",
    "choices": [
      "정칙인 정의역이므로 매끄럽다.",
      "정의역은 정칙이지만 사상은 매끄럽지 않다.",
      "분리 확대이므로 미분 가군이 0이다.",
      "정의역은 비축소이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ag05.liu.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 0인 체 \\(k\\) 위에서 \\(B=k[x,y]/(x^2,y^3)\\)이다. \\(\\dim_k\\Omega^1_{B/k}\\)를 구하라. 답은 정수로 입력하라.",
    "why": "관계는 \\(x dx=0\\), \\(y^2dy=0\\)이다. 따라서 미분 가군은 \\(B/(x)dx\\oplus B/(y^2)dy\\)이며 차원은 \\(3+4=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "ag05.liu.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 0인 체 \\(k\\) 위에서 \\(A=k[t]\\), \\(B=A/(t^5)\\), \\(I=(t^5)\\)이다. 여법선 사상 \\(I/I^2\\to\\Omega^1_{A/k}\\otimes_A B\\)의 핵의 \\(k\\)-차원을 구하라. 답은 정수로 입력하라.",
    "why": "\\(I/I^2\\)는 랭크 1인 자유 \\(B\\)-가군이고 사상은 생성원을 \\(5t^4dt\\)로 보낸다. 핵은 \\((t)\\subset B\\)에 대응하며 차원은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("liu",6,["ag05.liu.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ag05.liu.ch05.q01",
  "ag05.liu.ch05.q02",
  "ag05.liu.ch05.q03",
  "ag05.liu.ch05.q04",
  "ag05.liu.ch05.q05",
  "ag05.liu.ch05.q06",
  "ag05.liu.ch05.q07",
  "ag05.liu.ch05.q08",
  "ag05.liu.ch05.q09",
  "ag05.liu.ch06.q01",
  "ag05.liu.ch06.q02",
  "ag05.liu.ch06.q03",
  "ag05.liu.ch06.q04",
  "ag05.liu.ch06.q05",
  "ag05.liu.ch06.q06",
  "ag05.liu.ch06.q07",
  "ag05.liu.ch06.q08",
  "ag05.liu.ch06.q09"
] });
