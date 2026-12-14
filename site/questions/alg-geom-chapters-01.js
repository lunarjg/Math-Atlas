// Original bilingual chapter battles for hartshorne.
'use strict';
MA.challenge.registerTopic("ag01.hartshorne.ch03",[
  {
    "id": "ag01.hartshorne.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위의 아핀 스킴 \\(X=\\operatorname{Spec}k[x]\\)에서 준연접층 \\(\\mathcal F\\)에 대해 항상 성립하는 것은?",
    "why": "\\(X\\)가 아핀이므로 양의 차수 코호몰로지는 소멸한다.",
    "choices": [
      "\\(H^0(X,\\mathcal F)=0\\)",
      "\\(H^1(X,\\mathcal F)=0\\)",
      "\\(\\mathcal F\\)는 가역층이다.",
      "\\(\\mathcal F\\)는 상수층이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ag01.hartshorne.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "임의의 체 \\(k\\) 위에서 \\(h^0(\\mathbb P^2_k,\\mathcal O(3))\\)을 구하라. 여기서 \\(h^i=\\dim_k H^i\\)이다. 답은 정수로 입력하라.",
    "why": "세 변수의 3차 단항식 수는 \\(\\binom{5}{2}=10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "ag01.hartshorne.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "임의의 체 \\(k\\) 위의 \\(\\mathbb P^1_k\\)에서 \\(H^1(\\mathcal O(-4))\\)의 쌍대 공간은 Serre 쌍대성에 의해 무엇과 동형인가?",
    "why": "표준층은 \\(\\mathcal O(-2)\\)이므로 쌍대 공간은 \\(H^0(\\mathcal O(2))\\)이다.",
    "choices": [
      "\\(H^0(\\mathcal O(-6))\\)",
      "\\(H^0(\\mathcal O(4))\\)",
      "\\(H^0(\\mathcal O(2))\\)",
      "\\(H^0(\\mathcal O(-2))\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag01.hartshorne.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "임의의 체 위의 사영직선에서 모든 준연접층의 2차 코호몰로지는 소멸한다.",
    "why": "두 표준 아핀 열린집합과 그 아핀 교집합으로 이루어진 덮개의 Čech 복합체는 1차까지만 존재한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag01.hartshorne.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "임의의 체 위의 사영평면에서 \\(\\mathcal O(-2)\\)의 코호몰로지에 대한 올바른 설명은?",
    "why": "음의 차수라 전역 단면이 없고 중간 코호몰로지는 소멸한다. Serre 쌍대성으로 2차도 \\(H^0(\\mathcal O(-1))^*=0\\)이다.",
    "choices": [
      "0차만 비영이다.",
      "1차만 비영이다.",
      "2차만 비영이다.",
      "모든 차수에서 소멸한다."
    ],
    "answerIndex": 3
  },
  {
    "id": "ag01.hartshorne.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 체 \\(k\\) 위의 사영평면에서 서로 다른 두 직선의 합집합 \\(D\\)를 축약 부분스킴으로 둔다. \\(\\dim_k H^1(D,\\mathcal O_D(-3))\\)을 구하라. 답은 정수로 입력하라.",
    "why": "정규화 완전열에서 두 직선의 \\(H^0(\\mathcal O(-3))\\)은 0이고 교점의 섬유는 1차원이다. 각 직선의 \\(h^1\\)은 2이므로 전체는 \\(1+2+2=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ag01.hartshorne.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위의 \\(\\mathbb P^1_k\\)에서 \\(0\\to\\mathcal O(-2)\\to E\\to\\mathcal O\\to0\\)이 비분할 완전열이다. \\(E\\)는 무엇과 동형인가?",
    "why": "연결 사상은 비영 확장류이므로 \\(H^0(E)=0\\)이다. 분해 정리와 총차수 -2에 의해 두 직선다발의 차수는 모두 -1이다.",
    "choices": [
      "\\(\\mathcal O(-1)\\oplus\\mathcal O(-1)\\)",
      "\\(\\mathcal O\\oplus\\mathcal O(-2)\\)",
      "\\(\\mathcal O(1)\\oplus\\mathcal O(-3)\\)",
      "\\(\\mathcal O(-2)\\oplus\\mathcal O(-2)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag01.hartshorne.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "임의의 체 \\(k\\) 위의 사영평면에서 뒤틀린 상대 미분형식 층 \\(\\Omega^1_{\\mathbb P^2_k/k}(-2)\\)의 2차 코호몰로지 차원을 구하라. 답은 정수로 입력하라.",
    "why": "Euler 완전열을 뒤틀면 \\(0\\to\\Omega^1(-2)\\to\\mathcal O(-3)^{\\oplus 3}\\to\\mathcal O(-2)\\to0\\)이다. \\(\\mathcal O(-2)\\)의 코호몰로지가 전부 소멸하므로, 2차 코호몰로지는 \\(H^2(\\mathcal O(-3))^{\\oplus 3}\\)과 동형이고 Serre 쌍대성으로 차원은 \\(3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ag01.hartshorne.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위의 사영직선에서 \\(F=\\mathcal O(-3)\\oplus\\mathcal O(1)\\)이다. \\(H^1(F(n))=0\\)이고 \\(F(n)\\)이 전역 생성되는 최소 정수 \\(n\\)은?",
    "why": "1차 소멸은 \\(n\\ge2\\)이면 성립하지만 전역 생성은 두 차수가 비음수여야 하므로 \\(n\\ge3\\)이다.",
    "choices": [
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("hartshorne",3,["ag01.hartshorne.ch03"]);
MA.challenge.registerTopic("ag01.hartshorne.ch04",[
  {
    "id": "ag01.hartshorne.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "대수적으로 닫힌 체 위의 매끄러운 연결 사영곡선에서 주인자 \\(\\operatorname{div}(f)\\)의 차수는? 여기서 \\(f\\)는 비영 유리함수이다.",
    "why": "영점과 극점의 중복도를 포함한 총차수가 같다.",
    "choices": [
      "\\(-1\\)",
      "\\(0\\)",
      "\\(1\\)",
      "함수에 따라 달라진다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ag01.hartshorne.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "대수적으로 닫힌 체 위의 매끄러운 평면 5차 곡선의 종수를 구하라. 답은 정수로 입력하라.",
    "why": "평면곡선 종수 공식은 \\((5-1)(5-2)/2=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ag01.hartshorne.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "대수적으로 닫힌 체 위의 종수 3인 매끄러운 연결 사영곡선에서 차수 9인 직선다발 \\(L\\)의 \\(h^0(L)\\)은?",
    "why": "차수 9는 표준인자의 차수 4보다 크므로 \\(h^1(L)=0\\)이고 Riemann–Roch로 \\(9+1-3=7\\)이다.",
    "choices": [
      "\\(4\\)",
      "\\(5\\)",
      "\\(6\\)",
      "\\(7\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag01.hartshorne.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "대수적으로 닫힌 체 위의 매끄러운 연결 사영곡선에서 차수 0인 모든 직선다발은 자명하다.",
    "why": "타원곡선에서 서로 다른 점 \\(P,Q\\)에 대한 \\(\\mathcal O(P-Q)\\)는 비자명하다. 자명하다면 차수 1인 사영직선으로의 사상이 존재하여 종수가 0이어야 한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag01.hartshorne.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표수 0인 대수적으로 닫힌 체 위의 정수 사영 평면 3차 곡선이 보통 이중점 하나만 특이점으로 갖는다. 산술종수와 정규화의 기하종수의 순서쌍은?",
    "why": "평면 3차의 산술종수는 1이고 보통 이중점의 델타 불변량은 1이므로 기하종수는 0이다.",
    "choices": [
      "\\((1,0)\\)",
      "\\((0,1)\\)",
      "\\((1,1)\\)",
      "\\((0,0)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag01.hartshorne.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 0인 대수적으로 닫힌 체 위의 종수 8인 매끄러운 연결 사영곡선에서 종수 2인 매끄러운 연결 사영곡선으로 가는 차수 3의 유한 사상이 있다. 분기 지수 3인 점이 정확히 하나 있다. 분기점이 아닌 대상 곡선의 점을 \\(Q\\)라 하자. 정의역에서 분기 지수 2인 점들과 \\(Q\\) 위의 점들을 합쳐 몇 개인가? 답은 정수로 입력하라.",
    "why": "Riemann–Hurwitz에서 전체 분기 기여는 \\(2\\cdot8-2-3(2\\cdot2-2)=8\\)이다. 지수 3인 점은 \\(2\\)를 기여하고 나머지 분기점의 지수는 \\(2\\)뿐이므로 그런 점이 \\(6\\)개이다. 비분기 섬유에는 \\(3\\)점이 있어 합은 \\(9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "ag01.hartshorne.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 체 위의 종수 4인 매끄러운 연결 사영곡선 \\(C\\)에서 유효인자 \\(D\\)의 차수가 6이고 \\(h^0(\\mathcal O(D))=4\\)이다. 반드시 성립하는 것은?",
    "why": "Riemann–Roch로 \\(h^0(K-D)=1\\)이다. 차수 0인 직선다발에 비영 단면이 있으면 자명하므로 \\(D\\sim K\\)이다.",
    "choices": [
      "\\(D\\)는 주인자이다.",
      "\\(D\\)는 비특수 인자이다.",
      "\\(D\\sim K\\)이다.",
      "\\(C\\)는 반드시 초타원곡선이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "ag01.hartshorne.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 0인 대수적으로 닫힌 체 위의 정수 사영 평면 6차 곡선이 보통 결절점 2개, 보통 첨점 1개, 그리고 매끄러운 두 가지가 교차중복도 \\(2\\)로 만나는 특이점 1개를 갖는다. 다른 특이점은 없을 때 정규화의 종수를 구하라.",
    "why": "산술종수는 \\((6-1)(6-2)/2=10\\)이다. 두 결절점과 첨점의 델타 불변량은 각각 \\(1\\)이고, 마지막 특이점은 가지가 각각 매끄러우므로 델타 불변량이 교차중복도 \\(2\\)와 같다. 정규화의 종수는 \\(10-(1+1+1+2)=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ag01.hartshorne.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 \\(p>0\\)인 대수적으로 닫힌 체 \\(k\\) 위의 매끄러운 연결 사영곡선 \\(C\\)의 상대 Frobenius \\(C\\to C^{(p)}\\)에 대한 설명으로 옳은 것은?",
    "why": "상대 Frobenius는 차수 \\(p\\)의 순수 비분리 사상이다. 분리 사상을 가정하는 통상적인 Riemann–Hurwitz 공식을 그대로 적용할 수 없다.",
    "choices": [
      "차수 1인 분리 사상이다.",
      "차수 \\(p\\)인 순수 비분리 사상이다.",
      "항상 에탈 사상이다.",
      "종수를 \\(p\\)배로 증가시킨다."
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("hartshorne",4,["ag01.hartshorne.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ag01.hartshorne.ch03.q01",
  "ag01.hartshorne.ch03.q02",
  "ag01.hartshorne.ch03.q03",
  "ag01.hartshorne.ch03.q04",
  "ag01.hartshorne.ch03.q05",
  "ag01.hartshorne.ch03.q06",
  "ag01.hartshorne.ch03.q07",
  "ag01.hartshorne.ch03.q08",
  "ag01.hartshorne.ch03.q09",
  "ag01.hartshorne.ch04.q01",
  "ag01.hartshorne.ch04.q02",
  "ag01.hartshorne.ch04.q03",
  "ag01.hartshorne.ch04.q04",
  "ag01.hartshorne.ch04.q05",
  "ag01.hartshorne.ch04.q06",
  "ag01.hartshorne.ch04.q07",
  "ag01.hartshorne.ch04.q08",
  "ag01.hartshorne.ch04.q09"
] });
