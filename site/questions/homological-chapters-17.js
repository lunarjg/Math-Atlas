// Original bilingual chapter battles for brown-coh.
'use strict';
MA.challenge.registerTopic("ha17.brown.ch08",[
  {
    "id": "ha17.brown.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 계수에서 군이 \\(FP_1\\)일 필요충분조건은?",
    "why": "증대 아이디얼의 유한 생성은 군의 유한 생성과 동치이다.",
    "choices": [
      "유한군",
      "유한 생성",
      "유한 표시",
      "비틀림 없음"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha17.brown.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 2차원 \\(K(G,1)\\)이 존재하면 반드시 성립하는 것은?",
    "why": "보편피복의 세포 사슬이 길이 2 이하의 유한 자유 분해를 준다.",
    "choices": [
      "G는 유한군이다",
      "G는 자유군이다",
      "G는 \\(FP_\\infty\\)이고 \\(\\operatorname{cd}_{\\mathbb Z}(G)\\le 2\\)이다",
      "\\(\\operatorname{cd}_{\\mathbb Z}(G)=2\\)이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha17.brown.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 계수에서 \\(FP_2\\)를 보장하는 조건은?",
    "why": "유한 표시의 표시 복합체에서 2차까지 유한 자유 분해를 얻는다.",
    "choices": [
      "유한 표시",
      "가산성",
      "비틀림 없음",
      "유한 아벨화"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha17.brown.ch08.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "자유군 \\(F_7\\)의 정수 코호몰로지 차원을 구하라.",
    "why": "나무 위의 자유 작용으로 상계 1을 얻고 \\(H^1(F_7;\\mathbb{Z})\\ne 0\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ha17.brown.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 유한군은 정수 계수에서 \\(FP\\infty\\)이다.",
    "why": "표준 bar 분해는 각 차수에서 유한 랭크 자유 가군이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha17.brown.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=C_2\\times \\mathbb{Z}\\)에 대한 정수 계수 유한성 조건과 코호몰로지 차원의 조합은?",
    "why": "두 인자의 유한형 자유 분해를 텐서곱하면 \\(FP\\infty\\)이다. \\(C_2\\) 부분군 때문에 정수 코호몰로지 차원은 무한하다.",
    "choices": [
      "\\(FP_1\\) 아님, 차원 1",
      "\\(FP\\infty\\), 차원 1",
      "\\(FP_2\\)이지만 \\(FP\\infty\\) 아님, 차원 2",
      "\\(FP\\infty\\), 차원 무한"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha17.brown.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "G가 \\(FP_2\\)이고 H가 G의 지수 3 부분군이다. 반드시 참인 것은?",
    "why": "분해를 제한하면 유한 생성 사영 \\(\\mathbb{Z}G\\)-가군은 유한 생성 사영 \\(\\mathbb{Z}H\\)-가군으로 남는다. 유한 표시나 유한 차원은 따르지 않는다.",
    "choices": [
      "H는 자유군",
      "H는 \\(FP_2\\)",
      "H는 유한 표시",
      "H의 정수 코호몰로지 차원은 유한"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha17.brown.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=F_2\\times F_3\\times \\mathbb{Z}\\)의 정수 코호몰로지 차원을 구하라.",
    "why": "세 그래프의 곱은 3차원 \\(K(G,1)\\)이다. Künneth 정리에 의해 \\(H^3(G;\\mathbb{Z})\\)의 랭크는 \\(2\\cdot 3\\cdot 1=6\\)이므로 차원은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ha17.brown.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 표시 \\(\\langle a,b,c | a^2,b^3,[a,c]\\rangle \\)로 정의된 군 G에 대해 \\(H_1(G;\\mathbb{Q})\\)의 차원을 구하라. 답은 정수로 입력하라.",
    "why": "아벨화 후 유리수 관계 벡터는 \\((2,0,0),(0,3,0),(0,0,0)\\)이다. 랭크 2를 생성자 수 3에서 빼면 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("brown-coh",8,["ha17.brown.ch08"]);
MA.challenge.registerTopic("ha17.brown.ch09",[
  {
    "id": "ha17.brown.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 \\(K(G,1)\\)의 세포 수가 차수 0,1,2에서 각각 1,6,2이고 그 이상은 없다. 오일러 특성은?",
    "why": "교대합은 \\(1-6+2=-3\\)이다.",
    "choices": [
      "\\(-3\\)",
      "\\(-5\\)",
      "3",
      "9"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha17.brown.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 \\(K(G,1)\\)을 가진 군 G의 지수 d 부분군 H에 대해 성립하는 식은?",
    "why": "d겹 피복에서 각 세포가 d개로 올라간다.",
    "choices": [
      "\\(\\chi(H)=\\chi(G)/d\\)",
      "\\(\\chi(H)=\\chi(G)+d\\)",
      "\\(\\chi(H)=d\\chi(G)\\)",
      "\\(\\chi(H)=\\chi(G)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha17.brown.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 \\(K(G,1)\\)과 \\(K(H,1)\\)이 있을 때 \\(\\chi(G\\times H)\\)는?",
    "why": "곱 CW 복합체의 세포 교대합은 두 교대합의 곱이다.",
    "choices": [
      "\\(\\chi(G)\\)+\\(\\chi(H)\\)",
      "\\(\\chi(G)\\)\\(\\chi(H)\\)",
      "\\(\\chi(G)\\)−\\(\\chi(H)\\)",
      "0"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha17.brown.ch09.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "종수 4인 닫힌 가향 곡면의 기본군의 오일러 특성을 구하라. 답은 정수로 입력하라.",
    "why": "곡면은 비구면적이며 \\(\\chi=2-2\\cdot 4=-6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-6"
    }
  },
  {
    "id": "ha17.brown.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 \\(K(G,1)\\)이 존재하고 \\(\\chi(G)\\ne 0\\)이면 G는 자기 자신과 동형인 진부분군을 유한 지수로 가질 수 없다.",
    "why": "동형 불변성과 지수 곱셈 공식으로 \\(d\\chi(G)\\)=\\(\\chi(G)\\)이므로 d=1이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha17.brown.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=C_6\\ast C_3\\)의 가상 오일러 특성은?",
    "why": "유한군의 가상 오일러 특성은 역수이고 자유곱에서는 1을 뺀다. \\(1/6+1/3-1=-1/2\\)이다.",
    "choices": [
      "\\(1/2\\)",
      "\\(-1/3\\)",
      "\\(-5/6\\)",
      "\\(-1/2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha17.brown.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=F_3\\times F_2\\)이고 H는 지수 5 부분군이다. H의 유리수 Betti 수에 반드시 성립하는 관계는?",
    "why": "곱 그래프의 5겹 피복은 2차원 \\(K(H,1)\\)이다. \\(\\chi(H)=5\\)(\\(-2\\))(\\(-1\\))=10이고 \\(b_0=1\\)이므로 \\(b_2-b_1=9\\)이다.",
    "choices": [
      "\\(b_2-b_1=9\\)",
      "\\(b_2-b_1=10\\)",
      "\\(b_1-b_2=9\\)",
      "\\(b_2=10\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha17.brown.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "G=\\(C_2\\ast C_5\\)에서 자연스러운 전사 G→\\(C_2\\times C_5\\)의 핵 K는 자유군이다. K의 랭크를 구하라. 답은 정수로 입력하라.",
    "why": "Bass–Serre 나무의 몫에서 꼭짓점은 \\(5+2=7\\)개, 변은 10개이다. 연결 그래프의 랭크는 \\(10-7+1=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ha17.brown.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 2인 닫힌 가향 곡면군과 \\(F_4\\)의 자유곱 G에서 지수 3 부분군 H의 오일러 특성을 구하라. 답은 정수로 입력하라.",
    "why": "두 분류공간의 쐐기합은 \\(K(G,1)\\)이며 \\(\\chi(G)=-2\\)\\(-3\\)\\(-1\\)=\\(-6\\)이다. 지수 공식으로 \\(\\chi(H)=-18\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-18"
    }
  }
]);
MA.challenge.assignTopics("brown-coh",9,["ha17.brown.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ha17.brown.ch08.q01",
  "ha17.brown.ch08.q02",
  "ha17.brown.ch08.q03",
  "ha17.brown.ch08.q04",
  "ha17.brown.ch08.q05",
  "ha17.brown.ch08.q06",
  "ha17.brown.ch08.q07",
  "ha17.brown.ch08.q08",
  "ha17.brown.ch08.q09",
  "ha17.brown.ch09.q01",
  "ha17.brown.ch09.q02",
  "ha17.brown.ch09.q03",
  "ha17.brown.ch09.q04",
  "ha17.brown.ch09.q05",
  "ha17.brown.ch09.q06",
  "ha17.brown.ch09.q07",
  "ha17.brown.ch09.q08",
  "ha17.brown.ch09.q09"
] });
