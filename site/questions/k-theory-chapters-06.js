// Original bilingual chapter battles for rosenberg.
'use strict';
MA.challenge.registerTopic("kt06.rosenberg.ch03",[
  {
    "id": "kt06.rosenberg.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 F 위의 유한차원 벡터공간의 정확 범주의 K_0는?",
    "why": "차원이 정확열에 대해 가법적이고 모든 공간은 일차원 공간의 직합이다.",
    "choices": [
      "0",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(F^\\times\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt06.rosenberg.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가환 국소환 R의 \\(K_1\\)(R)를 주는 표준 동형은?",
    "why": "국소환에서는 가역행렬을 기본행렬과 단위 대각행렬로 분해할 수 있어 행렬식이 동형을 준다.",
    "choices": [
      "대각합",
      "계수",
      "행렬식",
      "환의 표수"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt06.rosenberg.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정칙 뇌터환 R에 대해 Bass 음의 K 군은 어떻게 되는가?",
    "why": "정칙 뇌터환의 음의 K 군 소멸 정리를 적용한다.",
    "choices": [
      "모두 0",
      "모두 무한 순환군",
      "모두 K_0와 동형",
      "항상 2차 순환군"
    ],
    "answerIndex": 0
  },
  {
    "id": "kt06.rosenberg.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 F에 대해 \\(K_0(F\\times F\\times F)\\)의 자유 아벨군 계수를 구하라. 답은 정수로 입력하라.",
    "why": "세 성분의 차원이 독립적인 생성원을 준다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "kt06.rosenberg.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 F 위에서 \\(0\\to F^4\\to F^9\\to V\\to0\\)가 정확하다. K_0에서 \\( [V]-2[F^3]\\)의 차원을 구하라. 답은 정수로 입력하라.",
    "why": "정확성으로 차원은 9-4=5이고 가상 차원은 5-6=-1이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "kt06.rosenberg.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한생성 사영 R-가군 P,Q에 대해 \\(K_0\\)(R)에서 \\([P]=[Q]\\)이다. 항상 성립하는 결론은?",
    "why": "군 완성의 정의로 공통 사영가군 S를 더하면 동형이다. S의 사영 여가군을 더하면 공통 유한 자유가군으로도 안정화할 수 있다.",
    "choices": [
      "P와 Q는 동형이다",
      "P와 Q는 자유가군이다",
      "P와 Q는 영가군이다",
      "어떤 n에 대해 \\(P\\oplus R^n\\cong Q\\oplus R^n\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "kt06.rosenberg.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Bass 정의에서 \\(K_{-1}(R)\\)를 계산하려 한다. 두 다항식환의 K_0가 각각 정수군이고 Laurent 다항식환의 K_0가 \\(\\mathbb Z^2\\)이며 두 포함의 상이 각각 \\((1,0)\\)으로 생성된다면 결과는?",
    "why": "Bass 여핵 공식에서 두 상의 합은 첫째 좌표축이므로 몫은 정수군이다. 주어진 군 자료에 대한 조건부 계산이다.",
    "choices": [
      "0",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt06.rosenberg.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb F_5\\times\\mathbb F_7\\)라 하자. \\(K_1\\)(R)에서 제곱이 항등원인 원소의 수를 구하라. 답은 정수로 입력하라.",
    "why": "K_1은 두 체의 단위군의 곱이다. 각 홀수 표수 체에서 제곱이 1인 원소는 1과 -1뿐이므로 2 곱하기 2이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "kt06.rosenberg.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 유한생성 가군의 정확 범주에서 계산한 Grothendieck 군은 항상 사영가군의 K_0와 동형이다.",
    "why": "반례는 \\(R=k[x,y]/(xy)\\)이다. 원점에서 접합된 두 아핀 직선에 대한 Milnor 패칭으로 \\(K_0(R)=\\mathbb Z\\)이다. G_0에서는 두 성분 가군이 각 성분의 일반점 계수를 독립적으로 실현하므로 \\(\\mathbb Z^2\\)로 전사한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("rosenberg",3,["kt06.rosenberg.ch03"]);
MA.challenge.registerTopic("kt06.rosenberg.ch05",[
  {
    "id": "kt06.rosenberg.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(BS_5\\)에 정규 완전 부분군 \\(A_5\\)에 대한 plus 구성을 적용하자. 홀순열을 나타내는 루프의 상은 기본군에서 어떤 위수를 갖는가?",
    "why": "plus 구성은 \\(A_5\\)를 죽이므로 결과의 기본군은 \\(S_5/A_5\\cong C_2\\)이다. 홀순열은 비항등 잉여류이다.",
    "choices": [
      "1",
      "2",
      "5",
      "120"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt06.rosenberg.ch05.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원을 가진 환 R에 대해 양의 차수 Quillen K 군의 plus 구성 정의는?",
    "why": "안정 일반선형군의 분류공간에 기본행렬군을 죽이는 plus 구성을 적용한다.",
    "choices": [
      "\\(H_n(R;\\mathbb Z)\\)",
      "\\(\\pi_n(BGL_1(R))\\)",
      "\\(\\pi_n(BGL(R)^+)\\)",
      "\\(GL_n(R)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "kt06.rosenberg.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 CW 복합체 \\(X\\)에 완전 정규 부분군 \\(P\\)에 대한 plus 구성을 적용해 \\(X^+\\)를 얻는다. \\(P\\)에 해당하는 연결 덮개를 \\(X_P\\), \\(X^+\\)의 보편 덮개를 \\(\\widetilde X^+\\)라 할 때 유도된 덮개 사이의 사상에 대해 옳은 것은?",
    "why": "plus 구성은 몫 기본군에서 오는 국소계수를 보존한다. 몫 기본군의 정칙 군환 계수를 쓰면 이 호몰로지 동형은 두 덮개의 정수 호몰로지 동형과 같다.",
    "choices": [
      "정수 호몰로지 동형을 유도한다.",
      "항상 호모토피 동치이다.",
      "항상 기본군 동형을 유도한다.",
      "두 덮개의 0차 호몰로지가 서로 다르다."
    ],
    "answerIndex": 0
  },
  {
    "id": "kt06.rosenberg.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\pi_1(BGL(\\mathbb F_7)^+)\\)에서 대각행렬 \\(\\operatorname{diag}(-1,-1,2)\\)의 상의 위수는? 답은 정수로 입력하라.",
    "why": "행렬식은 이 기본군을 \\(\\mathbb F_7^\\times\\)와 동일시한다. 행렬식은 2이고 7을 법으로 한 위수는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "kt06.rosenberg.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "완전군 \\(G\\)에 대해 \\(H_2(BG;\\mathbb Z)=0\\), \\(H_3(BG;\\mathbb Z)\\cong\\mathbb Z/8\\)이라 하자. 전체 기본군에 대한 plus 구성 후 \\(\\pi_3(BG^+)\\)의 위수는? 답은 정수로 입력하라.",
    "why": "plus 공간은 단일연결이고 \\(H_2=0\\)이다. 첫 Hurewicz 동형으로 \\(\\pi_2=0\\)이고, 다시 Hurewicz 정리를 쓰면 \\(\\pi_3\\cong H_3\\cong\\mathbb Z/8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "kt06.rosenberg.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=BA_5\\)에 대해 \\(A_5\\) 전체를 죽이는 plus 구성을 취한다. \\(H_2(A_5;\\mathbb Z)\\cong\\mathbb Z/2\\)라고 주어질 때 옳은 결론은?",
    "why": "A_5는 완전군이다. plus 공간은 단순연결이고 H_2가 보존되므로 Hurewicz 정리에 의해 둘째 호모토피 군은 2차 순환군이다.",
    "choices": [
      "plus 공간은 축약 가능하다",
      "기본군은 A_5이다",
      "둘째 호모토피 군은 0이다",
      "\\(\\pi_2(X^+)\\cong\\mathbb Z/2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "kt06.rosenberg.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Quillen 국소화 정확열을 적용한다. 정칙 뇌터환 R과 닫힌 부분의 K 군이 국소화 정리 및 dévissage의 가정을 만족한다고 하자. \\(K_2(U)\\to K_1(Z)\\to K_1(R)\\)에서 첫 사상이 전사라면 두 번째 사상은?",
    "why": "정확성으로 두 번째 사상의 핵은 첫 사상의 상 전체와 같다. 따라서 영사상이다.",
    "choices": [
      "항상 단사",
      "영사상",
      "항상 동형",
      "항상 전사"
    ],
    "answerIndex": 1
  },
  {
    "id": "kt06.rosenberg.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한체의 Quillen 공식 \\(K_{2i-1}(\\mathbb F_q)\\cong\\mathbb Z/(q^i-1)\\) 및 \\(K_{2i}(\\mathbb F_q)=0\\) (i 양의 정수)를 사용하라. \\(K_3(\\mathbb F_3)\\oplus K_5(\\mathbb F_3)\\)에서 위수가 2의 거듭제곱인 원소(항등원 포함)의 수는?",
    "why": "두 순환군의 위수는 8과 26이다. 2-일차 성분의 위수는 각각 8과 2이므로 곱은 16이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "kt06.rosenberg.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 CW 복합체의 plus 구성 사상이 정수 호몰로지 동형이면 반드시 호모토피 동치이다.",
    "why": "비자명 완전군 A_5의 분류공간에서 군 전체를 죽이면 호몰로지는 보존되지만 기본군이 A_5에서 자명군으로 바뀐다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("rosenberg",5,["kt06.rosenberg.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "kt06.rosenberg.ch03.q01",
  "kt06.rosenberg.ch03.q02",
  "kt06.rosenberg.ch03.q03",
  "kt06.rosenberg.ch03.q04",
  "kt06.rosenberg.ch03.q05",
  "kt06.rosenberg.ch03.q06",
  "kt06.rosenberg.ch03.q07",
  "kt06.rosenberg.ch03.q08",
  "kt06.rosenberg.ch03.q09",
  "kt06.rosenberg.ch05.q01",
  "kt06.rosenberg.ch05.q02",
  "kt06.rosenberg.ch05.q03",
  "kt06.rosenberg.ch05.q04",
  "kt06.rosenberg.ch05.q05",
  "kt06.rosenberg.ch05.q06",
  "kt06.rosenberg.ch05.q07",
  "kt06.rosenberg.ch05.q08",
  "kt06.rosenberg.ch05.q09"
] });
