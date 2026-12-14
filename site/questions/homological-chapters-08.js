// Original bilingual chapter battles for hs.
'use strict';
MA.challenge.registerTopic("ha08.hilton.ch05",[
  {
    "id": "ha08.hilton.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z/12\\otimes_{\\mathbb Z}\\mathbb Z/18\\)의 동형 유형은?",
    "why": "텐서곱은 \\(\\mathbb Z/\\gcd(12,18)=\\mathbb Z/6\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z/6\\)",
      "\\(\\mathbb Z/36\\)",
      "\\(\\mathbb Z/216\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha08.hilton.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 위 자유 사슬복합체의 호몰로지 Künneth 공식에서 \\(H_7(C\\otimes D)\\)의 Tor 항에 나타나는 차수 쌍은?",
    "why": "Tor 항은 \\(i+j=7-1=6\\)을 만족한다.",
    "choices": [
      "\\((3,4)\\)",
      "\\((4,4)\\)",
      "\\((2,4)\\)",
      "\\((1,4)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha08.hilton.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 위 복합체 \\(C,D\\)의 유일한 비영 호몰로지가 각각 차수 2에서 차원 3, 차수 4에서 차원 5이다. 텐서 복합체의 6차 호몰로지 차원은? 답은 정수로 입력하라.",
    "why": "체 위 Tor는 사라지고 차원은 \\(3\\cdot5=15\\)이다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  },
  {
    "id": "ha08.hilton.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 위 자유 사슬복합체 \\(C,D\\)에서 모든 \\(H_i(C)\\)가 자유 아벨군이다. Künneth 사상에 대해 항상 옳은 것은?",
    "why": "Tor 항이 모두 사라지므로 표준 텐서항에서 호몰로지로 가는 사상이 자연 동형이다.",
    "choices": [
      "자연 동형이다.",
      "항상 영사상이다.",
      "항상 비자명한 여핵을 갖는다.",
      "D의 호몰로지도 자유일 때만 동형이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "ha08.hilton.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\mathbb Z/8\\oplus\\mathbb Z/9\\)이다. \\(\\operatorname{Tor}_1^{\\mathbb Z}(A,\\mathbb Z/12)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "Tor의 가법성과 최대공약수 공식으로 \\(4\\cdot3=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "ha08.hilton.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 위 자유 복합체 C의 호몰로지는 차수 1에서만 \\(\\mathbb Z/4\\), D의 호몰로지는 차수 2에서만 \\(\\mathbb Z/6\\)이다. 텐서 복합체의 비영 호몰로지는?",
    "why": "텐서항은 차수 3, Tor 항은 차수 4에 나타나며 각각 \\(\\mathbb Z/2\\)이다.",
    "choices": [
      "차수 3만",
      "차수 4만",
      "차수 2와 3",
      "차수 3과 4"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha08.hilton.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자유 정수 복합체 \\(C=(\\mathbb Z\\xrightarrow{4}\\mathbb Z)\\)의 차수는 1,0이다. 사슬사상 \\(f:C\\to C\\)는 차수 0에서 0, 차수 1에서도 0이다. 사슬사상 \\(g\\)는 두 차수에서 모두 4배이다. 두 사상이 임의의 자유 복합체 D와 텐서한 뒤 유도하는 호몰로지 사상은?",
    "why": "차수 0에서 차수 1로 가는 항등사상을 호모토피로 두면 \\(g-f=dh+hd\\)이다. 텐서 후에도 사슬 호모토피가 유지되어 두 사상은 같다.",
    "choices": [
      "항상 다르다.",
      "항상 같고 둘 다 영이다.",
      "Tor 항에서만 다르다.",
      "D가 비틀림 호몰로지를 가지면 반드시 다르다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ha08.hilton.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자유 정수 사슬 복합체 \\(C\\)의 호몰로지가 0차에서 \\(\\mathbb Z/6\\), 1차에서 \\(\\mathbb Z^2\\)이고 나머지는 0이다. 자유 정수 사슬 복합체 \\(D\\)의 호몰로지는 0차의 \\(\\mathbb Z/15\\)뿐이다. \\(H_1(C\\otimes D)\\)에서 덧셈 위수가 정확히 15인 원소는 몇 개인가?",
    "why": "Künneth 짧은 정확열은 비자연적으로 분할되므로 군은 \\((\\mathbb Z/15)^2\\oplus\\mathbb Z/3\\)이다. 위수가 15인 원소는 3-성분과 5-성분이 둘 다 비영인 것들이므로 \\((27-1)(25-1)=624\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "624"
    }
  },
  {
    "id": "ha08.hilton.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자유성 가정을 제거해도 정수 위 임의의 복합체에 대해 표준 호몰로지 Künneth 짧은 정확열이 성립한다.",
    "why": "반례로 두 복합체를 차수 0에 집중된 \\(\\mathbb Z/2\\)로 두면 텐서 복합체의 1차 호몰로지는 0이지만 예상 Tor 항은 \\(\\mathbb Z/2\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("hs",5,["ha08.hilton.ch05"]);
MA.challenge.registerTopic("ha08.hilton.ch06",[
  {
    "id": "ha08.hilton.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "군 G가 가군 M에 작용할 때 \\(H^0(G,M)\\)은?",
    "why": "0차 코호몰로지는 불변원 함자 자체이다.",
    "choices": [
      "\\(M/G\\)",
      "\\(0\\)",
      "\\(M^G\\)",
      "\\(\\operatorname{Hom}(G,M)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha08.hilton.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "순환군 \\(C_5\\)가 \\(\\mathbb Z/10\\)에 자명하게 작용한다. \\(H^1(C_5,\\mathbb Z/10)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "자명 작용에서는 1차 코호몰로지가 준동형군이다. 생성원의 상은 5배가 0인 원소로 정확히 5개이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ha08.hilton.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_2\\)가 \\(\\mathbb Z\\)에 부호 작용을 한다. \\(H^2(C_2,\\mathbb Z)\\)은?",
    "why": "짝수 양의 차수에서는 불변원군을 노름의 상으로 나눈다. 부호 작용의 불변원은 0이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/4\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha08.hilton.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "군 준동형 \\(f:H\\to G\\)와 G-가군 M에 대해 제한 사상의 방향은?",
    "why": "코사슬에 f를 각 변수에 합성하므로 군 변수에 대해 반변적이다. 계수는 f를 통해 제한한다.",
    "choices": [
      "\\(H^n(H,M)\\to H^n(G,M)\\)",
      "\\(H^n(G,M)\\to H^n(H,f^*M)\\)",
      "\\(H^n(G,M)\\to H^{n+1}(H,M)\\)",
      "\\(H^n(H,M)\\to H^{n-1}(G,M)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha08.hilton.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한군 G의 위수가 21이고 G가 유리수 벡터공간 V에 선형 작용한다. \\(\\dim_{\\mathbb Q}H^3(G,V)\\)는? 답은 정수로 입력하라.",
    "why": "21로 나눈 평균 연산으로 불변원 함자가 정확하므로 양의 차수 코호몰로지는 0이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "ha08.hilton.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_2\\)가 \\(M=\\mathbb Z^2\\)의 두 좌표를 교환한다. \\(H^1(C_2,M)\\)과 \\(H^2(C_2,M)\\)은 각각 무엇인가?",
    "why": "노름의 핵은 반대각선이고 이는 \\(g-1\\)의 상이다. 불변원인 대각선 전체는 노름의 상이다. 따라서 둘 다 0이다.",
    "choices": [
      "\\((\\mathbb Z/2,0)\\)",
      "\\((0,\\mathbb Z/2)\\)",
      "\\((\\mathbb Z/2,\\mathbb Z/2)\\)",
      "\\((0,0)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha08.hilton.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자명한 정수 계수에서 포함 \\(C_3\\hookrightarrow C_9\\)이 유도하는 2차 코호몰로지 제한 사상은? 생성원은 표준 생성원을 각각 1/3, 1/9로 보내는 \\(\\mathbb Q/\\mathbb Z\\) 값 지표의 연결 준동형 상으로 정한다.",
    "why": "유리수 계수의 양의 차수 소멸로 연결 사상은 지표군에서 2차 정수 코호몰로지로 가는 자연 동형이다. 포함은 생성원을 세제곱으로 보내므로 1/9 지표는 1/3으로 제한된다.",
    "choices": [
      "\\([1]_9\\mapsto[1]_3\\)",
      "\\([1]_9\\mapsto[0]_3\\)",
      "\\([1]_9\\mapsto[2]_3\\)",
      "\\([1]_3\\mapsto[3]_9\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha08.hilton.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_4=\\langle g\\rangle\\)가 \\(M=\\mathbb Z/16\\)에 \\(g\\cdot x=5x\\)로 작용한다. \\(|H^1(C_4,M)|-|H^0(C_4,M)|\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(5^4=1\\) modulo 16이다. 노름은 \\(1+5+9+13=28\\equiv12\\)배이고 핵의 크기는 4이다. \\(g-1\\)은 4배로 상의 크기도 4이므로 1차 군은 자명하다. 불변원은 4배의 핵으로 4개이다. 따라서 \\(1-4=-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "ha08.hilton.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군 G와 임의의 G-가군 M에 대해 \\(H^n(G,M)\\)은 양의 차수에서 G의 위수로 소멸하므로 반드시 영군이다.",
    "why": "소멸 명제 자체는 맞지만 결론은 틀리다. 자명 작용에서 \\(H^2(C_7,\\mathbb Z)=\\mathbb Z/7\\)이며 7배가 0이어도 군은 비자명하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("hs",6,["ha08.hilton.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ha08.hilton.ch05.q01",
  "ha08.hilton.ch05.q02",
  "ha08.hilton.ch05.q03",
  "ha08.hilton.ch05.q04",
  "ha08.hilton.ch05.q05",
  "ha08.hilton.ch05.q06",
  "ha08.hilton.ch05.q07",
  "ha08.hilton.ch05.q08",
  "ha08.hilton.ch05.q09",
  "ha08.hilton.ch06.q01",
  "ha08.hilton.ch06.q02",
  "ha08.hilton.ch06.q03",
  "ha08.hilton.ch06.q04",
  "ha08.hilton.ch06.q05",
  "ha08.hilton.ch06.q06",
  "ha08.hilton.ch06.q07",
  "ha08.hilton.ch06.q08",
  "ha08.hilton.ch06.q09"
] });
