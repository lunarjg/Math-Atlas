// Original bilingual chapter battles for mccleary.
'use strict';
MA.challenge.registerTopic("at32.mccleary.ch04",[
  {
    "id": "at32.mccleary.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 CW 구조를 갖는 원판 \\(D^2\\)와 경계 \\(S^1\\)의 상대 세포 사슬군 \\(C_2(D^2,S^1;\\mathbb Z)\\)은?",
    "why": "경계 밖의 2차원 세포 하나가 생성한다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z^2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at32.mccleary.ch04.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "한 꼭짓점과 세 개의 고리로 이루어진 그래프의 정수 1차 호몰로지의 계수(rank)는?",
    "why": "모든 1차 경계가 0이고 2차 세포가 없다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "at32.mccleary.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원에 차수 4인 사상으로 2차원 세포를 붙인 공간의 정수 \\(H_1\\)은?",
    "why": "세포 경계는 4배 사상이므로 그 여핵을 취한다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(0\\)",
      "\\(\\mathbb Z/4\\)",
      "\\(\\mathbb Z^4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at32.mccleary.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결된 CW 복합체 \\(X\\)의 서로 다른 두 꼭짓점으로 이루어진 부분복합체 \\(A\\)에 대해 항상 \\(H_1(X,A;\\mathbb Z)=0\\)이다.",
    "why": "쌍의 완전열에서 상대 1차 호몰로지는 \\(\\widetilde H_0(A)\\cong\\mathbb Z\\) 위로 전사한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "at32.mccleary.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 CW 구조의 토러스 \\(T^2\\)에서 1차 골격을 \\(A\\)라 하자. 몫공간 \\(T^2/A\\)는?",
    "why": "유일한 2차원 세포의 경계 전체가 한 점으로 축약된다.",
    "choices": [
      "\\(S^2\\)",
      "\\(S^1\\)",
      "\\(T^2\\)",
      "\\(S^1\\vee S^2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at32.mccleary.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 고리 \\(a,b\\)의 쐐기에 부착어 \\(a^2b\\), \\(ab^4\\)로 두 2차원 세포를 붙인 공간을 \\(X\\)라 하자. \\(A\\)가 고리 \\(b\\)이면 \\(H_1(X,A;\\mathbb Z)\\)의 원소 수에 \\(H_1(X;\\mathbb Z)\\)의 원소 수를 더한 값은? 답은 정수로 입력하라.",
    "why": "상대 경계 행렬은 \\((2,1)\\)이므로 여핵은 자명하다. 절대 경계 행렬의 행렬식은 7이므로 합은 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "at32.mccleary.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "차수 \\(6\\)인 사상 \\(S^1\\to S^1\\)의 사상 원기둥을 \\(X\\), 그 정의역 쪽 원을 \\(A\\)라 하자. 쌍의 완전열에서 연결 사상 \\(H_2(X,A;k)\\to H_1(A;k)\\)의 계수를 \\(k=\\mathbb F_3,\\mathbb F_5\\) 순서로 나열하면?",
    "why": "\\(X\\)를 공역 쪽 원으로 변형수축하면 포함이 유도하는 1차 호몰로지 사상은 \\(6\\)을 곱하는 사상과 일치한다. 연결 사상의 상은 그 핵이므로 표수 \\(3\\)에서는 계수가 \\(1\\), 표수 \\(5\\)에서는 \\(0\\)이다.",
    "choices": [
      "\\((0,0)\\)",
      "\\((0,1)\\)",
      "\\((1,1)\\)",
      "\\((1,0)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at32.mccleary.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\mathbb{RP}^3\\), \\(A=\\mathbb{RP}^1\\)에 표준 CW 구조를 준다. \\(\\mathbb F_2\\) 계수 상대 호몰로지의 모든 차수에서의 차원 합은? 답은 정수로 입력하라.",
    "why": "상대 세포는 2차와 3차에 하나씩 있고 모든 mod 2 세포 경계는 0이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at32.mccleary.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결된 유한 CW 복합체 \\(X\\)에서 1차 골격은 두 고리의 쐐기이고 2차 세포 하나의 부착어는 교환자 \\(aba^{-1}b^{-1}\\)이다. 다른 세포는 없다. 어느 결론이 옳은가? 호몰로지에는 정수 계수를 사용한다.",
    "why": "교환자의 지수합은 모두 0이므로 2차 세포 경계가 0이고 기본군은 교환자 관계를 갖는 자유 아벨군이다.",
    "choices": [
      "\\(H_2=0\\)",
      "\\(\\pi_1\\cong\\mathbb Z^2\\) 및 \\(H_2\\cong\\mathbb Z\\)",
      "\\(\\pi_1\\)은 계수 2인 자유군",
      "\\(H_1=0\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("mccleary",4,["at32.mccleary.ch04"]);
MA.challenge.registerTopic("at32.mccleary.ch13",[
  {
    "id": "at32.mccleary.ch13.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "호몰로지 스펙트럴 열에서 \\(d_3\\)의 출발점이 \\((5,2)\\)이면 도착점은?",
    "why": "호몰로지 미분의 이중차수는 \\((-r,r-1)\\)이다.",
    "choices": [
      "\\((8,0)\\)",
      "\\((2,5)\\)",
      "\\((2,4)\\)",
      "\\((5,1)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at32.mccleary.ch13.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 여과 벡터공간의 연속 몫들의 차원이 2, 0, 3이다. 전체 차원은? 답은 정수로 입력하라.",
    "why": "짧은 완전열에서 차원이 가법적이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "at32.mccleary.ch13.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 위 1사분면 호몰로지 스펙트럴 열의 \\(E^2\\)가 오직 행 \\(q=0\\)에만 지지된다. 이후 페이지에 대해 옳은 것은?",
    "why": "모든 \\(r\\ge2\\) 미분은 행을 바꾸므로 영이다.",
    "choices": [
      "\\(E^2=E^\\infty\\)",
      "\\(E^3=0\\)",
      "반드시 비영인 3차 미분이 있다",
      "모든 항이 차원 1이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "at32.mccleary.ch13.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 가군의 유한 여과에서 모든 연속 몫이 \\(\\mathbb Z/2\\)이면 전체 가군은 반드시 이들의 직합이다.",
    "why": "\\(\\mathbb Z/4\\)의 부분군 \\(2\\mathbb Z/4\\)을 이용한 여과가 반례이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "at32.mccleary.ch13.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "증가 여과 사슬복합체에서 \\(F_0C\\subset F_1C=C\\)이다. 표준 호몰로지 여과 스펙트럴 열의 \\(E^1_{1,q}\\)는?",
    "why": "첫 페이지는 연관 등급 사슬복합체의 호몰로지이다.",
    "choices": [
      "\\(H_q(F_0C)\\)",
      "\\(H_{q+1}(C/F_0C)\\)",
      "\\(H_q(C)\\)",
      "\\(C_{q+1}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at32.mccleary.ch13.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Q\\) 위 사슬복합체에 증가 여과를 준다. 2차 기저는 \\(x,u\\)이고 여과 수준은 각각 \\(3,2\\)이며, 1차 기저는 \\(y,z\\)이고 수준은 각각 \\(2,0\\)이다. 경계는 \\(dx=y\\), \\(du=y+z\\)이다. 연관 등급 복합체의 호몰로지를 취한 다음 처음으로 영이 아닌 미분이 생기는 페이지 번호를 구하라. 답은 정수로 입력하라.",
    "why": "여과 수준을 보존하는 미분이 \\(u\\)와 \\(y\\)를 짝지으므로 첫 페이지에는 \\(x,z\\)의 류만 남는다. \\(x\\)의 대표를 더 낮은 여과 수준의 항으로 보정한 \\(x-u\\)의 경계는 \\(-z\\)이다. 여과 수준이 \\(3\\)에서 \\(0\\)으로 정확히 떨어지므로 처음 영이 아닌 미분은 \\(d_3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "at32.mccleary.ch13.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 여과 정수 사슬복합체의 스펙트럴 열이 \\(H_2\\)로 수렴하며 총차수 2의 비영인 극한 항은 \\(E^\\infty_{0,2}=\\mathbb Z/3\\), \\(E^\\infty_{1,1}=\\mathbb Z/3\\)뿐이다. 가능한 \\(H_2\\)의 목록은?",
    "why": "전체 군의 위수는 9이고 위수 9의 두 아벨군 모두 해당 여과를 갖는다. 각각 2차에 집중된 여과 복합체로 실현된다.",
    "choices": [
      "\\(\\mathbb Z/9\\)만",
      "\\((\\mathbb Z/3)^2\\)만",
      "\\(\\mathbb Z/6\\)만",
      "\\(\\mathbb Z/9\\) 또는 \\((\\mathbb Z/3)^2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at32.mccleary.ch13.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 위 1사분면 호몰로지 스펙트럴 열의 \\(E^2\\)에서 비영 항은 \\((2,0),(0,1),(1,1)\\)에 각각 차원 4, 3, 2로 주어진다. 유한 여과 호몰로지로 수렴하고 \\(H_1=0\\)일 때 \\(\\dim H_2\\)는? 답은 정수로 입력하라.",
    "why": "유일하게 가능한 미분은 \\((2,0)\\)에서 \\((0,1)\\)로 가는 2차 미분이다. 수렴과 \\(H_1=0\\)에 의해 전사이므로 핵 차원은 1이다. \\((1,1)\\)의 차원 2를 더한다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "at32.mccleary.ch13.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위 사슬복합체 \\(C\\)는 0차에만 \\(k\\)를 갖는다. 모든 정수 \\(p\\)에 대해 \\(F_pC=C\\)인 증가 여과를 준다. 연관 등급과 수렴에 대한 옳은 판단은?",
    "why": "모든 연속 몫은 0이지만 여과의 교집합은 전체 복합체이다. 분리되지 않은 여과이므로 영인 극한 페이지로부터 전체 호몰로지가 영이라고 결론 내릴 수 없다.",
    "choices": [
      "여과가 분리되어 있다",
      "\\(H_0(C)=0\\)",
      "연관 등급은 0이지만 전체 호몰로지는 비영이다",
      "연관 등급에 비영 항이 하나 있다"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("mccleary",13,["at32.mccleary.ch13"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at32.mccleary.ch04.q01",
  "at32.mccleary.ch04.q02",
  "at32.mccleary.ch04.q03",
  "at32.mccleary.ch04.q04",
  "at32.mccleary.ch04.q05",
  "at32.mccleary.ch04.q06",
  "at32.mccleary.ch04.q07",
  "at32.mccleary.ch04.q08",
  "at32.mccleary.ch04.q09",
  "at32.mccleary.ch13.q01",
  "at32.mccleary.ch13.q02",
  "at32.mccleary.ch13.q03",
  "at32.mccleary.ch13.q04",
  "at32.mccleary.ch13.q05",
  "at32.mccleary.ch13.q06",
  "at32.mccleary.ch13.q07",
  "at32.mccleary.ch13.q08",
  "at32.mccleary.ch13.q09"
] });
