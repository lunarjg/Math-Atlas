// Original bilingual chapter battles for srinivas.
'use strict';
MA.challenge.registerTopic("kt05.srinivas.ch02",[
  {
    "id": "kt05.srinivas.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 CW 복합체 X의 완전 정규부분군 P에 대한 plus construction의 기본군은?",
    "why": "기본군에서 P를 죽인다. 따라서 \\(\\pi_1(X^+)=\\pi_1(X)/P\\).",
    "choices": [
      "P",
      "\\(\\pi_1(X)/P\\)",
      "\\(\\pi_1(X)\\)",
      "항상 자명군"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt05.srinivas.ch02.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 CW 복합체 \\(X\\)에 하나 이상의 2차원 셀만 붙여 \\(Y\\)를 얻었다. 포함 \\(X\\to Y\\)가 plus 구성이 될 수 없는 이유는?",
    "why": "상대 사슬 복합체에는 2차에만 비영 자유 아벨군이 있으므로 \\(H_2(Y,X;\\mathbb Z)\\ne0\\)이다. 반면 plus 구성은 정수 호몰로지 동형을 유도하므로 상대 호몰로지가 소멸해야 한다.",
    "choices": [
      "2차원 셀은 기본군을 바꿀 수 없다.",
      "연결성은 셀을 붙이면 보존되지 않는다.",
      "\\(H_2(Y,X;\\mathbb Z)\\)가 0이 아니다.",
      "부분복합체 포함은 연속 사상이 아니다."
    ],
    "answerIndex": 2
  },
  {
    "id": "kt05.srinivas.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "완전군 P의 아벨화는?",
    "why": "정의상 \\(P=[P,P]\\)이다.",
    "choices": [
      "자명군",
      "P 자체 (항상)",
      "무한 순환군",
      "위수 2인 군"
    ],
    "answerIndex": 0
  },
  {
    "id": "kt05.srinivas.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H_2(X;\\mathbb Z)\\cong\\mathbb Z^4\\oplus\\mathbb Z/3\\)이다. plus construction 이후 제2 Betti 수는? 답은 정수로 입력하라.",
    "why": "호몰로지가 보존되고 자유부분의 계수는 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "kt05.srinivas.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\pi_1(X)=A_5\\times C_7\\)이고 P는 첫 번째 인자이다. plus construction 이후 기본군의 위수는? 답은 정수로 입력하라.",
    "why": "완전군 \\(A_5\\)를 죽이면 \\(C_7\\)이 남는다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "kt05.srinivas.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 CW 복합체 X의 기본군 G가 완전군이고 \\(H_2(X;\\mathbb Z)\\cong\\mathbb Z/5\\)이다. G 전체에 대한 plus construction의 제2 호모토피군은?",
    "why": "결과 공간은 단일연결이고 호몰로지가 보존된다. Hurewicz 정리를 적용한다.",
    "choices": [
      "0",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/25\\)",
      "\\(\\mathbb Z/5\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "kt05.srinivas.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 CW 복합체 X에서 정규부분군 N을 죽이는 사상이 정수 호몰로지 동형을 유도한다고 하자. 반드시 성립하는 조건은?",
    "why": "제1 호몰로지는 기본군의 아벨화이다. 몫 사상의 아벨화가 단사이므로 \\(N\\subseteq[G,G]\\)이다. 여기서 \\(G=\\pi_1(X)\\)이다.",
    "choices": [
      "N은 자명하다",
      "\\(N\\subseteq[G,G]\\)",
      "G는 아벨군이다",
      "N은 유한하다"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt05.srinivas.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 연결 CW 복합체 X에 2-셀 8개와 3-셀 m개만 붙여 plus construction Y를 얻었다. \\(m-10\\)을 구하여라. 답은 정수로 입력하라.",
    "why": "호몰로지 보존으로 Euler 특성이 같다. 따라서 \\(8-m=0\\)이고 답은 -2이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "kt05.srinivas.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 비수축 가능 CW 복합체가 완전 기본군을 가지며 양의 차수 정수 축소 호몰로지가 모두 0이면, 기본군 전체에 대한 plus construction은 수축 가능하다.",
    "why": "결과는 단일연결 비순환 CW 복합체이다. Hurewicz 정리와 Whitehead 정리에 의해 수축 가능하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("srinivas",2,["kt05.srinivas.ch02"]);
MA.challenge.registerTopic("kt05.srinivas.ch03",[
  {
    "id": "kt05.srinivas.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "작은 범주 C의 nerve에서 2-단체는 무엇인가?",
    "why": "nerve의 n-단체는 합성 가능한 n개의 사상으로 이루어진다.",
    "choices": [
      "객체 두 개",
      "임의의 사상 두 개",
      "합성 가능한 사상 두 개",
      "항상 동형사상 두 개"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt05.srinivas.ch03.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "종말 객체가 있는 작은 범주의 분류공간은 어떤 호모토피 유형인가?",
    "why": "항등 함자에서 종말 객체로의 상수 함자로 자연변환이 존재한다.",
    "choices": [
      "점",
      "원",
      "2차원 구면",
      "두 점"
    ],
    "answerIndex": 0
  },
  {
    "id": "kt05.srinivas.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "군 G를 하나의 객체를 가진 범주로 보았을 때 BG의 기본군은?",
    "why": "nerve의 2-단체가 군의 곱 관계를 부과하므로 기본군은 G이다.",
    "choices": [
      "자명군",
      "G",
      "G의 중심",
      "G의 아벨화"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt05.srinivas.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "4원소 전순서집합을 범주로 본다. nerve의 비퇴화 2-단체 개수는? 답은 정수로 입력하라.",
    "why": "엄격히 증가하는 세 원소의 사슬이므로 4개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "kt05.srinivas.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "객체 a,b만 있고 비항등 사상은 a에서 b로 가는 서로 다른 사상 3개뿐인 범주의 분류공간의 Euler 특성은? 답은 정수로 입력하라.",
    "why": "비퇴화 셀은 꼭짓점 2개와 변 3개뿐이므로 -1이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "kt05.srinivas.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "작은 범주 C의 항등 함자와 어떤 상수 함자 사이에 자연변환의 유한 지그재그가 존재한다. BC에 대한 결론은?",
    "why": "각 자연변환은 실현에서 호모토피를 준다. 방향과 무관하게 이어 붙이면 항등 사상이 상수 사상과 호모토픽이다.",
    "choices": [
      "반드시 종말 객체가 있다",
      "반드시 유한 공간이다",
      "수축 가능하다",
      "기본군이 무한 순환군이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt05.srinivas.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "P를 \\(\\{1,2,3\\}\\)의 공집합이 아닌 진부분집합들의 포함 순서 범주라 하자. BP의 호모토피 유형은?",
    "why": "객체는 6개이고 엄격한 포함 관계는 6개이다. 더 긴 엄격 사슬은 없으며 그래프는 육각형이다.",
    "choices": [
      "점",
      "두 점",
      "2차원 구면",
      "원"
    ],
    "answerIndex": 3
  },
  {
    "id": "kt05.srinivas.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "범주 \\(C\\)에는 두 대상 \\(a,b\\)가 있고 항등이 아닌 사상은 \\(a\\to b\\)인 세 사상뿐이다. 곱범주 \\(C\\times C\\)의 신경에는 비퇴화 2-단체가 몇 개인가? 답은 정수로 입력하라.",
    "why": "각 좌표에는 비항등 사상이 최대 한 번 나타난다. 두 단계가 모두 곱범주에서 비항등이려면 두 좌표에서 비항등 사상이 한 번씩, 서로 다른 단계에 나타나야 한다. 단계 배치가 두 가지이고 각 좌표에서 사상을 고르는 방법은 세 가지이므로 \\(2\\cdot3^2=18\\)이다.",
    "written": {
      "type": "integer",
      "expected": "18"
    }
  },
  {
    "id": "kt05.srinivas.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "작은 범주 사이의 함자가 분류공간의 호모토피 동치를 유도하면 반드시 범주의 동치이다.",
    "why": "두 원소 전순서 범주에서 한 객체 항등사상만 있는 범주로의 함자는 반례이다. 두 분류공간은 수축 가능하지만 원래 범주의 두 객체는 동형이 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("srinivas",3,["kt05.srinivas.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "kt05.srinivas.ch02.q01",
  "kt05.srinivas.ch02.q02",
  "kt05.srinivas.ch02.q03",
  "kt05.srinivas.ch02.q04",
  "kt05.srinivas.ch02.q05",
  "kt05.srinivas.ch02.q06",
  "kt05.srinivas.ch02.q07",
  "kt05.srinivas.ch02.q08",
  "kt05.srinivas.ch02.q09",
  "kt05.srinivas.ch03.q01",
  "kt05.srinivas.ch03.q02",
  "kt05.srinivas.ch03.q03",
  "kt05.srinivas.ch03.q04",
  "kt05.srinivas.ch03.q05",
  "kt05.srinivas.ch03.q06",
  "kt05.srinivas.ch03.q07",
  "kt05.srinivas.ch03.q08",
  "kt05.srinivas.ch03.q09"
] });
