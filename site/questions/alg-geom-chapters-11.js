// Original bilingual chapter battles for griffiths-harris.
'use strict';
MA.challenge.registerTopic("ag11.griffiths.ch01",[
  {
    "id": "ag11.griffiths.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb P^3\\)의 매끄러운 초곡면의 복소 차원은?",
    "why": "초곡면의 여차원은 1이다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag11.griffiths.ch01.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "아핀 좌표가 \\(z\\)인 \\(\\mathbb P^1\\) 위 유리형 미분형식 \\(dz\\)에 대한 설명 중 옳은 것은?",
    "why": "무한대 근방에서 \\(w=1/z\\)로 놓으면 \\(dz=-w^{-2}dw\\)이므로 극의 차수는 \\(2\\)이다. 아핀 좌표 영역에서는 \\(dz\\)가 정칙이고 어느 점에서도 소멸하지 않는다.",
    "choices": [
      "무한대에서 영점을 갖는다.",
      "무한대에서 단순극을 갖는다.",
      "무한대에서 이중극을 가지며 다른 극은 없다.",
      "모든 점에서 정칙이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "ag11.griffiths.ch01.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "평면 곡선 \\(y^2=x^3\\)의 원점에서 자리스키 접공간의 차원은?",
    "why": "정의식의 일차항이 없으므로 접공간은 전체 아핀 평면이다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag11.griffiths.ch01.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb P^2\\)에서 직선 다발 \\(\\mathcal O(2)\\)의 전역 단면 공간 차원은? 답은 정수로 입력하라.",
    "why": "세 변수의 이차 동차 단항식은 \\(\\binom42=6\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ag11.griffiths.ch01.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매끄러운 복소 사영 다양체는 켈러 다양체이다.",
    "why": "푸비니–슈투디 형식을 제한하면 켈러 형식을 얻는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag11.griffiths.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb P^2\\)의 유리사상 \\([x:y:z]\\mapsto[x:y]\\)에 대해 옳은 것은?",
    "why": "중심점으로 접근하는 직선의 방향에 따라 극한이 다르다. 중심점을 블로업하면 방향이 예외곡선에 기록되어 사상이 연장된다.",
    "choices": [
      "이미 전역 사상이다",
      "중심점에서 연속 연장이 유일하게 존재한다",
      "중심점 이외의 모든 점에서 정의되지 않는다",
      "중심점의 블로업에서 사상으로 연장된다"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag11.griffiths.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매끄러운 평면 사차곡선 \\(C\\)의 표준다발에 대해 옳은 것은?",
    "why": "수반 공식으로 \\(K_C=\\mathcal O_C(1)\\)이고 종수는 3이다. 세 독립적인 직선 단면이 표준사상을 주므로 원래 매장이 표준매장이다.",
    "choices": [
      "표준다발은 자명하다",
      "표준사상은 원래 평면 매장이다",
      "표준사상은 상수이다",
      "표준다발의 차수는 2이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag11.griffiths.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb P^3\\)에서 매끄러운 2차 및 3차 초곡면의 매끄러운 완전교차 곡선의 오일러 표수는? 답은 정수로 입력하라.",
    "why": "수반 공식으로 \\(K_C=\\mathcal O_C(1)\\), 베주 정리로 차수는 6이다. 따라서 \\(\\chi(C)=-\\deg K_C=-6\\).",
    "written": {
      "type": "integer",
      "expected": "-6"
    }
  },
  {
    "id": "ag11.griffiths.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb P^2\\)를 서로 다른 두 점에서 블로업한 곡면에서 두 점을 지나는 직선의 엄밀변환의 자기교차수는? 답은 정수로 입력하라.",
    "why": "엄밀변환의 류는 \\(H-E_1-E_2\\)이다. \\(H^2=1\\), \\(E_i^2=-1\\), 혼합 교차수는 0이므로 결과는 -1이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  }
]);
MA.challenge.assignTopics("griffiths-harris",1,["ag11.griffiths.ch01"]);
MA.challenge.registerTopic("ag11.griffiths.ch03",[
  {
    "id": "ag11.griffiths.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 연결 가향 실수 4차원 다양체에서 \\(H^1(X;\\mathbb Q)\\)와 푸앵카레 쌍대성으로 짝을 이루는 코호몰로지 군은?",
    "why": "차수의 합이 실수 차원 4가 되어야 한다.",
    "choices": [
      "\\(H^1\\)",
      "\\(H^2\\)",
      "\\(H^3\\)",
      "\\(H^4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag11.griffiths.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매끄러운 사영 곡면의 매끄러운 인자 \\(D\\)의 자기교차수와 같은 것은?",
    "why": "정규다발은 \\(\\mathcal O_X(D)|_D\\)이므로 그 차수가 자기교차수이다.",
    "choices": [
      "정규다발의 차수",
      "접다발의 계수",
      "곡면의 종수",
      "인자의 연결성분 수"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag11.griffiths.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb P^1\\times\\mathbb P^1\\)에서 첫 번째 사영의 서로 다른 두 올의 교차수는?",
    "why": "두 올은 서로 만나지 않는다.",
    "choices": [
      "0",
      "1",
      "2",
      "-1"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag11.griffiths.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb P^3\\)의 초평면류를 \\(H\\)라 할 때 \\(\\int_{\\mathbb P^3}(2H)^3\\)은? 답은 정수로 입력하라.",
    "why": "\\(\\int H^3=1\\)이므로 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "ag11.griffiths.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매끄러운 사영 곡면에서 선형 동치인 두 인자는 모든 곡선과 같은 교차수를 갖는다.",
    "why": "교차수는 인자의 선형 동치류에만 의존한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag11.griffiths.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)가 매끄러운 복소 사영 곡면이고 \\(H\\)가 풍부한 인자이다. 수치적으로 자명하지 않은 실수 인자류 \\(D\\)가 \\(D\\cdot H=0\\)을 만족하면?",
    "why": "호지 지표 정리에 의해 풍부한 류의 직교여공간에서 교차형식은 음의 정부호이다.",
    "choices": [
      "\\(D^2>0\\)",
      "\\(D^2=0\\)",
      "\\(D^2<0\\)",
      "부호를 결정할 수 없다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag11.griffiths.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매끄러운 연결 사영 곡면 \\(X\\)에서 \\(H^2(X;\\mathbb C)\\)의 컵곱 쌍대성에 대한 설명 중 옳은 것은? 단, \\(h^{2,0}>0\\)이다.",
    "why": "호지 유형의 합이 \\((2,2)\\)이어야 적분이 가능하다. 푸앵카레 쌍대성과 호지 분해에 의해 \\(H^{2,0}\\)과 \\(H^{0,2}\\)의 짝짓기는 비퇴화이다.",
    "choices": [
      "\\(H^{2,0}\\)은 자기 자신과 비퇴화 짝짓기를 이룬다",
      "\\(H^{2,0}\\)과 \\(H^{0,2}\\)의 짝짓기는 비퇴화이다",
      "\\(H^{1,1}\\)과 \\(H^{2,0}\\)의 짝짓기는 항상 비퇴화이다",
      "전체 교차형식은 항상 양의 정부호이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag11.griffiths.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\mathbb P^1\\times\\mathbb P^1\\)에서 매끄러운 이중차수 \\((3,4)\\) 곡선 \\(D\\)에 대해 \\(K_X\\cdot D+D^2\\)를 구하라. 답은 정수로 입력하라.",
    "why": "두 올류의 제곱은 0, 상호 교차수는 1이다. 따라서 \\(D^2=24\\), \\(K_X\\cdot D=-14\\), 합은 10이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "ag11.griffiths.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 아핀 평면의 곡선 \\(y^2=x^3\\)과 \\(y=x^2\\)가 원점에서 갖는 국소 교차 중복도를 구하라. 답은 정수로 입력하라.",
    "why": "완비 국소 교차환에서 둘째 방정식으로 \\(y\\)를 소거하면 \\(\\mathbb C[[x]]/(x^4-x^3)\\)을 얻는다. \\(x-1\\)은 원점에서 단원이므로 이 몫의 기저는 \\(1,x,x^2\\)이며 길이는 \\(3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("griffiths-harris",3,["ag11.griffiths.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ag11.griffiths.ch01.q01",
  "ag11.griffiths.ch01.q02",
  "ag11.griffiths.ch01.q03",
  "ag11.griffiths.ch01.q04",
  "ag11.griffiths.ch01.q05",
  "ag11.griffiths.ch01.q06",
  "ag11.griffiths.ch01.q07",
  "ag11.griffiths.ch01.q08",
  "ag11.griffiths.ch01.q09",
  "ag11.griffiths.ch03.q01",
  "ag11.griffiths.ch03.q02",
  "ag11.griffiths.ch03.q03",
  "ag11.griffiths.ch03.q04",
  "ag11.griffiths.ch03.q05",
  "ag11.griffiths.ch03.q06",
  "ag11.griffiths.ch03.q07",
  "ag11.griffiths.ch03.q08",
  "ag11.griffiths.ch03.q09"
] });
