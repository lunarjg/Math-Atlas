// Original bilingual chapter battles for spanier.
'use strict';
MA.challenge.registerTopic("at15.spanier.ch05",[
  {
    "id": "at15.spanier.ch05.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 계수에서 \\(H_2(S^1\\times S^2)\\)는?",
    "why": "두 인자의 정수 호몰로지는 자유 아벨군이어서 Tor 항이 0이다. 총차수 2인 비영 텐서 항은 \\(H_0(S^1)\\otimes H_2(S^2)\\cong\\mathbb Z\\)뿐이다.",
    "choices": [
      "0",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at15.spanier.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 호몰로지의 외적에서, 두 인자를 교환할 때 붙는 부호가 \\(-1\\)인 차수 쌍 \\((p,q)\\)는?",
    "why": "교환 부호는 \\((-1)^{pq}\\)이다. \\(pq\\)가 홀수이려면 두 차수가 모두 홀수여야 한다.",
    "choices": [
      "\\((2,4)\\)",
      "\\((2,3)\\)",
      "\\((3,4)\\)",
      "\\((3,5)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at15.spanier.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_2\\) 계수에서 \\(H_2(\\mathbb{RP}^2\\times\\mathbb{RP}^2)\\)의 차원은? 정수로 입력하시오.",
    "why": "각 인자의 0, 1, 2차 차원이 1이므로 세 텐서 항이 있다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "at15.spanier.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 계수에서 \\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/6,\\mathbb Z/15)\\)는?",
    "why": "\\(\\mathbb Z/15\\)에서 6을 곱하는 준동형의 핵은 위수 3의 순환군이다.",
    "choices": [
      "0",
      "\\(\\mathbb Z/5\\)",
      "\\(\\mathbb Z/3\\)",
      "\\(\\mathbb Z/15\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at15.spanier.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f,g:S^2\\to S^2\\)의 차수가 각각 \\(-2\\), \\(3\\)이다. 표준 곱 방향에 대해 \\(f\\times g:S^2\\times S^2\\to S^2\\times S^2\\)의 차수를 정수로 입력하시오.",
    "why": "곱 공간의 기본류는 두 구면 기본류의 외적이다. 외적의 자연성으로 \\(f\\times g\\)는 이 기본류에 \\((-2)\\cdot3=-6\\)을 곱한다.",
    "written": {
      "type": "integer",
      "expected": "-6"
    }
  },
  {
    "id": "at15.spanier.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M\\)은 \\(\\widetilde H_2(M;\\mathbb Z)=\\mathbb Z/4\\)만 비영인 연결 Moore 공간이다. \\(H_5(M\\times M;\\mathbb Z)\\)는?",
    "why": "5차에 기여하는 텐서 항은 없다. 오직 차수가 \\(2+2=4\\)인 항에서 \\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/4,\\mathbb Z/4)\\cong\\mathbb Z/4\\)가 기여한다.",
    "choices": [
      "0",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z/4\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at15.spanier.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X,Y\\)는 연결 CW 복합체이며 \\(H_1(X)=\\mathbb Z/2, H_1(Y)=\\mathbb Z/3\\)이고 모든 고차 정수 호몰로지가 0이다. 곱의 양의 차수 정수 호몰로지는?",
    "why": "\\(2\\)와 \\(3\\)이 서로소여서 혼합 텐서와 Tor가 모두 0이다. 따라서 1차에만 \\(\\mathbb Z/2\\oplus\\mathbb Z/3\\cong\\mathbb Z/6\\)이 남는다.",
    "choices": [
      "모두 0",
      "1차에만 \\(\\mathbb Z/6\\)",
      "2차에만 \\(\\mathbb Z/6\\)",
      "1차와 3차에 각각 \\(\\mathbb Z/6\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at15.spanier.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)는 연결 CW 복합체로 유일한 비영 축소 정수 호몰로지가 \\(H_1(X)=\\mathbb Z/8\\)이다. \\(H_3(X\\times X;\\mathbb F_2)\\)의 차원은? 정수로 입력하시오.",
    "why": "보편계수정리에 의해 각 인자에서 1차 텐서 항과 2차 Tor 항이 각각 1차원이고 그보다 높은 차수는 0이다. 체 위의 Künneth 공식에서 차수 쌍 \\((1,2)\\)와 \\((2,1)\\)이 기여한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at15.spanier.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 호몰로지 Künneth 짧은 완전열은 CW 복합체에 대해 분할되므로 그 분할을 모든 연속 사상에 자연스럽게 선택할 수 있다.",
    "why": "분할의 존재는 자연적 분할의 존재를 뜻하지 않는다. 일반적으로 Künneth 분할은 자연적이지 않다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("spanier",5,["at15.spanier.ch05"]);
MA.challenge.registerTopic("at15.spanier.ch08",[
  {
    "id": "at15.spanier.ch08.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "경계 사상 \\(S^1\\to S^1\\)의 차수가 3이다. 이를 \\(D^2\\to S^1\\)로 확장할 수 있는가?",
    "why": "확장은 경계 사상의 영호모토피와 동치이며 차수 3은 0이 아니다.",
    "choices": [
      "가능",
      "불가능",
      "차수만으로 판정 불가",
      "두 가지 확장만 가능"
    ],
    "answerIndex": 1
  },
  {
    "id": "at15.spanier.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S^2\\)를 표적으로 하는 3-셀 확장의 장애 원소가 속하는 군은?",
    "why": "붙임 구면은 \\(S^2\\)이므로 \\(\\pi_2(S^2)\\)이다.",
    "choices": [
      "\\(\\pi_1(S^2)\\)",
      "\\(\\pi_3(S^2)\\)",
      "\\(\\pi_2(S^2)\\)",
      "\\(H_3(S^2)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at15.spanier.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 CW 구조를 갖는 실사영평면 \\(\\mathbb{RP}^2\\)와 표준 원 \\(S^1\\)의 곱 CW 구조를 사용한다. 상수 계수 \\(\\mathbb Z\\)로 2차 셀룰러 코사슬군의 랭크를 정수로 입력하시오.",
    "why": "2-셀은 차수 \\((2,0)\\)과 \\((1,1)\\)의 곱 셀이 각각 하나씩이다. 상수 정수 계수에서 각 셀이 하나의 생성원을 주므로 랭크는 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at15.spanier.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb{RP}^2\\)의 기본군 생성원이 \\(\\pi_2(\\mathbb{RP}^2)\\cong\\mathbb Z\\)에 어떻게 작용하는가?",
    "why": "보편덮개 \\(S^2\\)에서 기본군 생성원의 덮개변환은 대척점 사상이며, 그 차수는 \\(-1\\)이다.",
    "choices": [
      "\\(n\\mapsto -n\\)",
      "\\(n\\mapsto n\\)",
      "\\(n\\mapsto 0\\)",
      "\\(n\\mapsto 2n\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at15.spanier.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "한 점에 연결된 세 원 \\(a,b,c\\)에서 \\(S^1\\)로 가는 기점 보존 사상의 루프 차수가 각각 \\(2,-1,4\\)이다. 경계의 양의 방향을 따라 단어 \\(a^2bc^{-1}\\)로 붙이는 2-셀에 대한 확장 장애를 \\(\\pi_1(S^1)\\cong\\mathbb Z\\)의 원소로 구하시오. 정수로 입력하시오.",
    "why": "장애는 붙임 사상을 표적 사상과 합성해 얻는 루프의 차수이다. 기본군 준동형을 적용하면 \\(2\\cdot2+(-1)-4=-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "at15.spanier.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\((X,A)\\)는 상대 차원 4 이하의 CW 쌍이다. \\(Y\\)가 3-연결이면 임의의 사상 \\(A\\to Y\\)에 대해 무엇이 보장되는가?",
    "why": "4-셀까지 필요한 모든 붙임 구면의 호모토피군이 사라진다. 유일성은 보장되지 않는다. 예를 들어 \\(X=Y=S^4\\), \\(A=\\{*\\}\\)이면 서로 다른 차수의 확장이 가능하다.",
    "choices": [
      "확장 불가능",
      "유일한 확장",
      "확장이 존재",
      "모든 확장이 \\(A\\)를 고정하는 호모토피로 서로 이어진다"
    ],
    "answerIndex": 2
  },
  {
    "id": "at15.spanier.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)는 4차원 CW 복합체, \\(Y=S^2\\)이다. 2-골격 사상의 3차 장애류가 0일 때 일반적으로 무엇을 결론 내릴 수 있는가?",
    "why": "1-골격을 고정하고 2-셀 사상을 수정하여 3-골격으로 확장할 수 있다. 4차 장애는 별개이다.",
    "choices": [
      "원래 사상이 반드시 전체로 확장된다",
      "1-골격 상대 수정 후 3-골격 확장이 가능하다",
      "4차 장애도 반드시 0이다",
      "표적의 기본군이 비자명하다"
    ],
    "answerIndex": 1
  },
  {
    "id": "at15.spanier.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb{RP}^2\\)에서 기본군 생성원이 -1로 작용하는 국소 계수군 \\(\\mathbb Z_{-}\\)를 사용한다. \\(H^2(\\mathbb{RP}^2;\\mathbb Z_{-})\\)의 자유 아벨군 부분의 랭크는? 정수로 입력하시오.",
    "why": "셀룰러 코경계 \\(\\delta^1\\)은 \\(1+(-1)=0\\)이고 3-셀이 없으므로 2차 코호몰로지는 정수군이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "at15.spanier.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S^2\\)로 가는 사상을 3-골격까지 확장했다면 4-셀의 붙임 구면에 대한 장애는 항상 0이다.",
    "why": "경계 \\(S^3\\)가 3-골격이 되도록 \\(D^4\\)에 CW 구조를 준다. 경계의 Hopf 사상은 \\(\\pi_3(S^2)\\)의 비영 원소여서 4-셀 너머로 확장되지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("spanier",8,["at15.spanier.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at15.spanier.ch05.q01",
  "at15.spanier.ch05.q02",
  "at15.spanier.ch05.q03",
  "at15.spanier.ch05.q04",
  "at15.spanier.ch05.q05",
  "at15.spanier.ch05.q06",
  "at15.spanier.ch05.q07",
  "at15.spanier.ch05.q08",
  "at15.spanier.ch05.q09",
  "at15.spanier.ch08.q01",
  "at15.spanier.ch08.q02",
  "at15.spanier.ch08.q03",
  "at15.spanier.ch08.q04",
  "at15.spanier.ch08.q05",
  "at15.spanier.ch08.q06",
  "at15.spanier.ch08.q07",
  "at15.spanier.ch08.q08",
  "at15.spanier.ch08.q09"
] });
