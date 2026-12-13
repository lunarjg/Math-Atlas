// Original bilingual chapter battles for dieck.
'use strict';
MA.challenge.registerTopic("at29.dieck.ch15",[
  {
    "id": "at29.dieck.ch15.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 반평면 \\(H=\\{(x,y):y\\ge0\\}\\)의 다양체 경계는?",
    "why": "반평면 좌표에서 경계는 정확히 \\(y=0\\)이다.",
    "choices": [
      "공집합",
      "\\(x\\)축",
      "\\(y\\)축",
      "반평면 전체"
    ],
    "answerIndex": 1
  },
  {
    "id": "at29.dieck.ch15.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 연결 지향 가능 곡면의 종수가 4일 때 오일러 특성은? 답은 정수로 입력하라.",
    "why": "\\(2-2g=2-8=-6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-6"
    }
  },
  {
    "id": "at29.dieck.ch15.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매끄러운 뫼비우스 띠의 경계와 지향성에 대한 올바른 설명은?",
    "why": "중심선을 따라 횡방향이 뒤집히며 두 가장자리는 하나의 원으로 이어진다.",
    "choices": [
      "지향 가능, 경계 없음",
      "지향 가능, 경계 원 하나",
      "비지향 가능, 경계 원 하나",
      "비지향 가능, 경계 원 둘"
    ],
    "answerIndex": 2
  },
  {
    "id": "at29.dieck.ch15.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매끄러운 사상 \\(F:\\mathbb R^5\\to\\mathbb R^2\\)에서 0이 정칙값이고 역상이 비어 있지 않다. 역상 다양체의 차원은? 답은 정수로 입력하라.",
    "why": "정칙값 정리에 의해 \\(5-2=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "at29.dieck.ch15.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 지향을 가진 원판에서 바깥쪽 법선 우선 관례로 유도한 경계 지향은?",
    "why": "바깥쪽 법선 다음에 반시계 접벡터를 놓으면 양의 기저가 된다.",
    "choices": [
      "반시계 방향",
      "시계 방향",
      "지향 불가능",
      "점마다 임의로 선택"
    ],
    "answerIndex": 0
  },
  {
    "id": "at29.dieck.ch15.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원 두 개의 서로소 합에 대한 원뿔에서 원뿔점을 \\(v\\)라 하자. 이 공간이 경계를 허용해도 위상적 \\(2\\)차원 다양체가 아님을 검출하는 \\(H_2(X,X\\setminus\\{v\\};\\mathbb Q)\\)의 차원은?",
    "why": "원뿔은 축약 가능하고 원뿔점을 뺀 공간은 원 두 개의 서로소 합으로 변형 수축된다. 쌍의 정확열로 상대 호몰로지의 차원은 \\(2\\)이고, 다양체에서는 내부점이 \\(1\\), 경계점이 \\(0\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at29.dieck.ch15.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 2인 닫힌 연결 지향 가능 곡면에서 서로소인 열린 원판 세 개(폐포도 서로소)를 제거한 뒤 경계를 따라 두 배 공간을 만든다. 결과의 종수는? 답은 정수로 입력하라.",
    "why": "남은 곡면의 특성은 \\(2-4-3=-5\\)이다. 경계 원들의 특성이 0이므로 두 배의 특성은 -10이다. 연결 지향 가능 닫힌 곡면이므로 \\(2-2g=-10\\), 즉 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "at29.dieck.ch15.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실사영평면 다섯 개를 연결합하고 폐포가 서로소인 열린 원판 두 개를 제거한다. 결과 곡면의 지향 이중 덮개는 종수가 몇인가?",
    "why": "기저의 오일러 지표는 \\(2-5-2=-5\\)이고 덮개에서는 \\(-10\\)이다. 원판 주변의 경계 원마다 지향 덮개가 자명하므로 연결 지향 덮개에는 경계 원이 네 개이며 \\(2-2g-4=-10\\)에서 \\(g=4\\)를 얻는다.",
    "choices": [
      "\\(3\\)",
      "\\(4\\)",
      "\\(5\\)",
      "\\(6\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at29.dieck.ch15.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 매끄러운 3차원 다양체 \\(M\\)이 비지향 가능하더라도 \\(\\chi(\\partial M)=2\\chi(M)\\)이다.",
    "why": "두 배 공간은 닫힌 3차원 다양체이며 mod 2 푸앵카레 쌍대성으로 특성이 0이다. 붙이기 공식 \\(0=2\\chi(M)-\\chi(\\partial M)\\)을 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("dieck",15,["at29.dieck.ch15"]);
MA.challenge.registerTopic("at29.dieck.ch21",[
  {
    "id": "at29.dieck.ch21.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매끄러운 지향 보디즘에서 표준 지향 구면 \\(S^2\\)의 보디즘류는?",
    "why": "표준 지향 3차원 공의 경계이므로 영류이다.",
    "choices": [
      "영류",
      "무한 위수",
      "위수 2인 비영류",
      "위수 3인 비영류"
    ],
    "answerIndex": 0
  },
  {
    "id": "at29.dieck.ch21.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양의 지향 점 7개와 음의 지향 점 2개의 서로소 합이 나타내는 \\(\\Omega_0^{SO}\\cong\\mathbb Z\\)의 정수는?",
    "why": "지향 점의 부호 있는 개수는 7-2=5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "at29.dieck.ch21.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매끄러운 비지향 보디즘에서 \\(\\mathbb{RP}^2\\)가 경계가 아님을 보이는 특성수는?",
    "why": "생성원 \\(a\\in H^1(\\mathbb{RP}^2;\\mathbb F_2)\\)에 대해 \\(w_1=a\\)이고 \\(\\langle a^2,[\\mathbb{RP}^2]_2\\rangle=1\\)이다.",
    "choices": [
      "부호수 0",
      "첫 Pontryagin 수 0",
      "\\(w_1^2\\)의 평가값 1",
      "오일러 특성의 짝수성"
    ],
    "answerIndex": 2
  },
  {
    "id": "at29.dieck.ch21.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 지향 4차원 다양체의 교차형식이 대각행렬 \\(\\operatorname{diag}(1,1,1,-1)\\)으로 주어질 때 부호수는? 답은 정수로 입력하라.",
    "why": "양의 고윳값 세 개에서 음의 고윳값 한 개를 빼면 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at29.dieck.ch21.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 매끄러운 지향 다양체 \\(N\\)의 지향 보디즘 역원을 나타내는 것은?",
    "why": "곱 보디즘 \\(N\\times[0,1]\\)의 지향 경계는 \\(N\\sqcup(-N)\\)이다.",
    "choices": [
      "항상 공집합",
      "지향을 뒤집은 \\(-N\\)",
      "\\(N\\times S^1\\)",
      "\\(N\\sqcup N\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at29.dieck.ch21.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 지향의 \\(\\mathbb{CP}^2\\) 두 개의 서로소 합은 매끄러운 비지향 보디즘과 지향 보디즘에서 각각 어떤 류인가?",
    "why": "비지향에서는 원기둥이 두 복사본을 경계로 갖는다. 지향에서는 부호수가 2로 비영이므로 경계가 아니다.",
    "choices": [
      "둘 다 영",
      "둘 다 비영",
      "비지향 비영, 지향 영",
      "비지향 영, 지향 비영"
    ],
    "answerIndex": 3
  },
  {
    "id": "at29.dieck.ch21.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 지향을 가진 \\(X=\\mathbb{CP}^2\\times\\mathbb{CP}^2\\)의 Pontryagin 수 \\(\\langle p_1(TX)^2,[X]\\rangle\\)를 구하라. 답은 정수로 입력하라.",
    "why": "각 인자의 초평면류를 \\(a,b\\)라 하면 Euler 완전열에서 \\(p_1=3a^2+3b^2\\)이다. \\(a^3=b^3=0\\)이므로 제곱은 \\(18a^2b^2\\)이며 평가는 18이다.",
    "written": {
      "type": "integer",
      "expected": "18"
    }
  },
  {
    "id": "at29.dieck.ch21.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 매끄러운 비지향 가능 곡면이 비지향 보디즘에서 영류일 필요충분조건은?",
    "why": "2차원 Stiefel–Whitney 수는 \\(w_2,w_1^2\\)의 평가값이며 둘 다 오일러 특성의 mod 2 값과 같다. 특성수 판정 정리를 적용한다.",
    "choices": [
      "오일러 특성이 짝수",
      "오일러 특성이 홀수",
      "기본군이 유한",
      "지향 이중 덮개가 구면"
    ],
    "answerIndex": 0
  },
  {
    "id": "at29.dieck.ch21.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 매끄러운 지향 4차원 다양체의 오일러 특성은 정수값 지향 보디즘 불변량이다.",
    "why": "\\(S^4\\)는 5차원 공의 경계이지만 특성이 2이다. 공집합은 같은 보디즘류이고 특성이 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("dieck",21,["at29.dieck.ch21"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at29.dieck.ch15.q01",
  "at29.dieck.ch15.q02",
  "at29.dieck.ch15.q03",
  "at29.dieck.ch15.q04",
  "at29.dieck.ch15.q05",
  "at29.dieck.ch15.q06",
  "at29.dieck.ch15.q07",
  "at29.dieck.ch15.q08",
  "at29.dieck.ch15.q09",
  "at29.dieck.ch21.q01",
  "at29.dieck.ch21.q02",
  "at29.dieck.ch21.q03",
  "at29.dieck.ch21.q04",
  "at29.dieck.ch21.q05",
  "at29.dieck.ch21.q06",
  "at29.dieck.ch21.q07",
  "at29.dieck.ch21.q08",
  "at29.dieck.ch21.q09"
] });
