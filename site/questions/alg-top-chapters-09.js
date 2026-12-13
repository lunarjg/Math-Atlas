// Original bilingual chapter battles for massey.
'use strict';
MA.challenge.registerTopic("at09.massey.ch03",[
  {
    "id": "at09.massey.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(C_3*C_2=\\langle a,b\\mid a^3=b^2=1\\rangle\\)에서 \\(aba^2ab\\)의 축약형은?",
    "why": "\\(a^2a=1\\)을 먼저 적용하면 \\(abb=a\\)이다.",
    "choices": [
      "\\(ab\\)",
      "\\(a\\)",
      "\\(b\\)",
      "\\(1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at09.massey.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_4*\\mathbb Z\\)의 아벨화는?",
    "why": "아벨화는 자유곱을 아벨군의 직합으로 보낸다.",
    "choices": [
      "\\(C_4\\)",
      "\\(\\mathbb Z\\)",
      "\\(C_4\\oplus\\mathbb Z\\)",
      "\\(C_8\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at09.massey.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_2* C_3\\)에서 \\(S_3\\)로 가는 준동형을 정의하려 한다. 각 인자의 표준 생성원의 상로 가능한 쌍은?",
    "why": "이미지는 각각 제곱과 세제곱이 항등원이어야 한다. 자유곱의 보편성으로 충분하다.",
    "choices": [
      "\\(((12),(123))\\)",
      "\\(((123),(12))\\)",
      "\\(((12),(23))\\)",
      "\\(((123),1)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at09.massey.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자유군 \\(F(a,b)\\)에서 \\(u=ab^2a^{-1}\\)라 하자. 자유롭게 약분한 \\(u^4\\)의 글자 길이를 정수로 입력하라. \\(b^k\\)는 \\(k>0\\)일 때 \\(b\\)가 \\(k\\)번 반복된 것으로 센다.",
    "why": "곱 내부의 \\(a^{-1}a\\) 세 쌍을 지우면 \\(u^4=ab^8a^{-1}\\)이고 더 이상 약분되지 않는다. 길이는 \\(1+8+1=10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "at09.massey.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자유곱 \\(G*H\\)에서 두 표준 인자의 교집합은 항상 자명하다.",
    "why": "정규형 정리에 의해 서로 다른 인자의 비항등원은 서로 다른 한 음절 단어이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at09.massey.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_2*C_3=\\langle a,b\\mid a^2=b^3=1\\rangle\\)에서 유한 위수를 갖는 원소는?",
    "why": "\\(aba\\)는 \\(b\\)의 켤레이므로 위수 3이다. 나머지는 길이 2 또는 4인 순환 축약 단어로, 거듭제곱의 길이가 증가한다.",
    "choices": [
      "\\(ab\\)",
      "\\(ab^2\\)",
      "\\(abab^2\\)",
      "\\(aba\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at09.massey.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F(a,b)\\)에서 \\(a^2,b\\)가 생성하는 부분군 \\(H\\)에 대한 옳은 설명은?",
    "why": "두 생성자의 비자명한 축약 교대 단어는 원래 자유군에서도 비자명하다. 또한 \\(a\\)의 지수합은 항상 짝수이므로 \\(a\\notin H\\)이다.",
    "choices": [
      "전체 군이다.",
      "랭크 2인 자유군이며 진부분군이다.",
      "순환군이다.",
      "유한군이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "at09.massey.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자유곱 \\(C_2*C_4\\)에서 \\(C_2\\oplus C_4\\)로 가는 전사 준동형의 개수를 정수로 입력하라. 두 순환인자의 표준 생성원의 상이 다르면 서로 다른 준동형이다.",
    "why": "위수 4인 둘째 생성원의 상은 둘째 좌표가 홀수여야 하므로 4가지이다. 그 원소가 생성하는 부분군은 2-비틀림 원소 \\(0,(0,2)\\)만 포함한다. 따라서 첫 생성원은 나머지 두 2-비틀림 원소 \\((1,0),(1,2)\\) 중 하나여야 하므로 \\(4\\cdot2=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "at09.massey.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_2*C_3\\)의 축약 음절 길이가 정확히 5이고 첫 음절과 마지막 음절이 모두 \\(C_3\\)에 속하는 원소는 몇 개인가? 정수로 입력하시오.",
    "why": "인자는 교대로 나타나므로 \\(C_3\\) 음절 세 개와 \\(C_2\\) 음절 두 개가 있다. 정규형의 유일성에 의해 \\(2^3\\cdot1^2=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.assignTopics("massey",3,["at09.massey.ch03"]);
MA.challenge.registerTopic("at09.massey.ch10",[
  {
    "id": "at09.massey.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 계수 사슬복합체의 유일한 비영 경계가 \\(d_2:\\mathbb Z\\to\\mathbb Z\\), \\(d_2(x)=6x\\)이다. 차수 1, 2 이외의 사슬군은 0이다. 유리수 계수의 \\(H_1\\)은?",
    "why": "유리수 위에서 6배 사상은 전사이므로 여핵은 0이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Q\\)",
      "\\(C_6\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at09.massey.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자유 정수 사슬복합체에서 \\(H_2(\\mathbb Z)=0\\), \\(H_1(\\mathbb Z)=\\mathbb Z/8\\)이다. \\(H_2(\\mathbb Z/2)\\)는?",
    "why": "보편계수 정리의 텐서 항은 0이고 Tor 항은 \\(\\mathbb Z/2\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z/8\\)",
      "\\(\\mathbb Z/2\\)",
      "\\((\\mathbb Z/2)^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at09.massey.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "경로 연결 공간 \\(X\\)에서 계수 사상 \\(\\mathbb Z\\to\\mathbb Z/5\\) (표준 환원)이 유도하는 \\(H_0\\) 사상은?",
    "why": "연결 성분 하나에 대한 0차 호몰로지는 계수군 자체이며 이 식별은 자연적이다.",
    "choices": [
      "영사상",
      "표준 환원",
      "단사이지만 전사가 아닌 사상",
      "정의되지 않는다."
    ],
    "answerIndex": 1
  },
  {
    "id": "at09.massey.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(d_2:\\mathbb Z^2\\to\\mathbb Z^2\\)의 행렬이 \\(\\begin{pmatrix}2&1\\\\0&3\\end{pmatrix}\\)이고 다른 사슬군은 0이다(차수 1, 2 제외). \\(\\mathbb F_3\\) 계수의 \\(H_2\\) 차원은? 정수로 입력하시오.",
    "why": "환원된 행렬의 계수는 1이고 정의역 차원은 2이므로 핵 차원은 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "at09.massey.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "임의의 자유 정수 사슬복합체에서 정수 계수 \\(H_n\\)과 \\(H_{n-1}\\)이 모두 0이면, 임의의 아벨 군 \\(A\\)에 대해 \\(H_n(A)=0\\)이다.",
    "why": "보편계수정리의 텐서항 \\(H_n(\\mathbb Z)\\otimes A\\)와 \\(\\operatorname{Tor}(H_{n-1}(\\mathbb Z),A)\\)가 모두 0이다. 완전성에서 결론이 따른다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at09.massey.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "차수 2와 1에만 \\(\\mathbb Z\\)가 있고 경계가 2배인 복합체에서 계수 포함 \\(i:C_2\\to C_4\\), \\(i(1)=2\\)가 유도하는 사상 중 옳은 것은?",
    "why": "2차 호몰로지는 2배 사상의 핵이므로 포함은 동형이다. 1차는 여핵이며 2는 \\(2C_4\\)에 속하므로 유도 사상은 0이다.",
    "choices": [
      "두 차수 모두 동형",
      "두 차수 모두 영사상",
      "2차는 동형, 1차는 영사상",
      "1차는 동형, 2차는 영사상"
    ],
    "answerIndex": 2
  },
  {
    "id": "at09.massey.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 생성 자유 정수 사슬복합체에서 \\(H_n(\\mathbb Q)=0\\), \\(H_n(\\mathbb F_5)\\ne0\\)이다. 반드시 성립하는 것은?",
    "why": "유리수 조건으로 \\(H_n(\\mathbb Z)\\)의 자유 계수는 0이다. 보편계수 정리에서 비영인 텐서 항 또는 Tor 항은 각각 \\(H_n\\) 또는 \\(H_{n-1}\\)의 5-일차 토션을 요구한다.",
    "choices": [
      "정수 계수 n차 호몰로지의 자유 계수가 양수이다.",
      "정수 계수 n차 호몰로지가 반드시 0이다.",
      "정수 계수 n차 호몰로지에 반드시 위수 5인 원소가 있다.",
      "정수 계수 n차 또는 (n−1)차 호몰로지에 위수 5인 원소가 있다."
    ],
    "answerIndex": 3
  },
  {
    "id": "at09.massey.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "차수 2에서 1로의 경계가 \\(\\operatorname{diag}(4,6,9)\\)인 자유 정수 사슬복합체에서 다른 차수는 0이다. 계수의 표준 몫사상 \\(\\mathbb Z/12\\to\\mathbb Z/3\\)이 유도하는 2차 호몰로지 사상의 상의 원소 수는? 정수로 입력하시오.",
    "why": "원래 핵의 좌표는 각각 3, 2, 4의 배수이다. 3으로 환원하면 첫 좌표는 0이고 나머지 두 좌표는 독립적으로 모든 값을 취한다. 따라서 상의 크기는 \\(3^2=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "at09.massey.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "차수 2와 1에만 \\(\\mathbb Z^2\\)가 있고 경계가 \\(\\operatorname{diag}(2,4)\\)이다. 계수 완전열 \\(0\\to C_2\\xrightarrow{i} C_4\\to C_2\\to0\\), \\(i(1)=2\\)의 연결 준동형 \\(H_2(C_2)\\to H_1(C_2)\\)의 상의 원소 수는? 정수로 입력하시오.",
    "why": "사이클 \\((x,y)\\)를 4로 올리면 경계는 \\((2x,4y)=(2x,0)\\)이다. 포함의 역으로 \\((x,0)\\)을 얻는다. 2 계수의 경계는 0이므로 상은 1차원이고 크기는 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("massey",10,["at09.massey.ch10"]);
