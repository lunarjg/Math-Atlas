// Original bilingual chapter battles for dieck.
'use strict';
MA.challenge.registerTopic("at24.dieck.ch19",[
  {
    "id": "at24.dieck.ch19.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb{RP}^2\\) 위의 표준 실직선다발을 \\(L\\)이라 하자. \\(L\\oplus L\\)의 성질은?",
    "why": "\\(a=w_1(L)\\)이면 \\(w=(1+a)^2=1+a^2\\)이고 \\(a^2\\ne0\\)이다.",
    "choices": [
      "비가향",
      "가향이지만 비자명",
      "자명",
      "두 번째 Stiefel–Whitney 류가 0"
    ],
    "answerIndex": 1
  },
  {
    "id": "at24.dieck.ch19.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb{CP}^2\\) 위에서 \\(c_1(H)=h\\)가 정수 2차 코호몰로지의 생성원일 때, \\(c_2(H\\oplus H^{-2})\\)는?",
    "why": "\\(H^{-2}\\)는 쌍대 직선다발의 두 번째 텐서 거듭제곱이므로 \\(c_1(H^{-2})=-2h\\)이다. Whitney 곱 \\((1+h)(1-2h)\\)의 4차 성분은 \\(-2h^2\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(2h^2\\)",
      "\\(-2h^2\\)",
      "\\(-h^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at24.dieck.ch19.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(S^4\\) 위 복소 랭크 2의 벡터다발 \\(E\\)에서 \\(c_2(E)\\)가 정수 4차 코호몰로지의 생성원이다. 복소 방향을 준 밑의 실벡터다발에 관한 옳은 설명은?",
    "why": "복소 방향의 Euler 류는 최고 Chern 류이므로 0이 아니다.",
    "choices": [
      "Euler 류가 0이 아니다",
      "비가향이다",
      "실계수가 아니면 Euler 류는 정의되지 않는다",
      "실계수 Euler 류가 0이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "at24.dieck.ch19.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb{CP}^3\\)에서 \\(c_1(H)=h\\)이고 \\(\\langle h^3,[\\mathbb{CP}^3]\\rangle=1\\)이다. \\(H\\oplus H^2\\oplus H^{-3}\\)의 최고 Chern 수를 구하라. 답은 정수로 입력하라.",
    "why": "최고류는 \\(h(2h)(-3h)=-6h^3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-6"
    }
  },
  {
    "id": "at24.dieck.ch19.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(S^2\\) 위에서 첫 Chern 수가 7인 복소직선다발의 밑 실다발에 대한 Euler 수는? 복소 방향을 사용한다. 답은 정수로 입력하라.",
    "why": "Euler 류와 첫 Chern 류가 일치한다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "at24.dieck.ch19.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb{RP}^4\\) 위 표준 직선다발 \\(L\\)에 대해 \\(L^{\\oplus r}\\)의 모든 양의 차수 Stiefel–Whitney 류가 사라지는 최소 양의 \\(r\\)은?",
    "why": "\\(r=2^s u\\) (\\(u\\) 홀수)이면 \\((1+a)^r=(1+a^{2^s})^u\\)의 첫 양의 차수는 \\(2^s\\)이다. 따라서 \\(2^s>4\\)가 필요충분하다.",
    "choices": [
      "2",
      "4",
      "6",
      "8"
    ],
    "answerIndex": 3
  },
  {
    "id": "at24.dieck.ch19.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb{CP}^2\\) 위 \\(E=H\\oplus H^{-1}\\)에서 \\(c_1(H)=h\\)는 생성원이다. 밑 실다발의 안정 자명성에 대한 옳은 판정은?",
    "why": "\\(c_1=0,c_2=-h^2\\)이므로 \\(p_1=c_1^2-2c_2=2h^2\\ne0\\). 자명 다발을 더해도 이 류는 유지된다.",
    "choices": [
      "첫 Chern 류가 0이므로 안정 자명",
      "첫 Pontryagin 류가 안정 자명성을 방해한다",
      "비가향이므로 안정 비자명",
      "복소 계수에서만 안정 비자명"
    ],
    "answerIndex": 1
  },
  {
    "id": "at24.dieck.ch19.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=S^2\\times S^2\\)에서 각 인자의 표준 방향에 대해 양인 정수 2차 생성원을 당겨온 것을 \\(a,b\\)라 하자. 곱 방향을 사용한다. \\(c_1(L)=2a+3b\\)인 복소직선다발의 밑 실다발의 첫 Pontryagin 수는? 답은 정수로 입력하라.",
    "why": "\\(p_1=c_1^2\\), \\(a^2=b^2=0\\), \\(\\langle ab,[X]\\rangle=1\\)이므로 12이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "at24.dieck.ch19.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb{RP}^4\\) 위의 표준 실직선다발 \\(L\\)에 대해 \\(L\\oplus V\\)가 안정 자명하도록 하는 랭크 3의 실벡터다발 \\(V\\)가 존재한다.",
    "why": "\\(a=w_1(L)\\)이면 안정 자명성은 \\(w(V)=(1+a)^{-1}=1+a+a^2+a^3+a^4\\)를 요구한다. 그러나 \\(a^4\\ne0\\)인 반면 랭크 3의 다발에는 \\(w_4(V)=0\\)이므로 모순이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("dieck",19,["at24.dieck.ch19"]);
MA.challenge.registerTopic("at24.dieck.ch20",[
  {
    "id": "at24.dieck.ch20.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(X=S^1\\vee S^2\\)에 대해 정수 계수 Hurewicz 사상 \\(\\pi_1(X)\\to H_1(X;\\mathbb Z)\\)은?",
    "why": "기본군은 \\(\\mathbb Z\\)이며 1차 Hurewicz 사상은 아벨화이다.",
    "choices": [
      "영사상",
      "핵이 무한 순환군인 전사",
      "동형",
      "전사가 아닌 단사"
    ],
    "answerIndex": 2
  },
  {
    "id": "at24.dieck.ch20.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(X=S^3\\cup_f e^4\\)에서 부착사상 \\(f:S^3\\to S^3\\)의 차수가 6이다. \\(\\pi_3(X)\\)는?",
    "why": "\\(X\\)는 2-연결이고 셀룰러 경계가 6배이므로 Hurewicz 정리에 의해 \\(\\pi_3\\cong H_3\\cong\\mathbb Z/6\\)이다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/6\\)",
      "\\(0\\)",
      "\\(\\mathbb Z^6\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at24.dieck.ch20.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(S^2\\vee S^2\\)에서 두 포함사상의 Whitehead 곱은 어느 호모토피군에 속하는가?",
    "why": "차수 \\(p,q\\)의 Whitehead 곱은 차수 \\(p+q-1\\)에 속한다.",
    "choices": [
      "\\(\\pi_3\\)",
      "\\(\\pi_2\\)",
      "\\(\\pi_4\\)",
      "\\(\\pi_5\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at24.dieck.ch20.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(X=S^4\\vee S^4\\vee S^6\\)의 \\(\\pi_4(X)\\)의 자유 아벨 계수를 구하라. 답은 정수로 입력하라.",
    "why": "3-연결이므로 \\(\\pi_4\\cong H_4\\cong\\mathbb Z^2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at24.dieck.ch20.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(X=S^2\\times S^3\\)에서 \\(\\pi_2(X)\\otimes\\mathbb Q\\)의 차원은? 답은 정수로 입력하라.",
    "why": "단일연결이고 \\(H_2\\cong\\mathbb Z\\)이므로 Hurewicz 정리를 적용한다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "at24.dieck.ch20.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=S^2\\vee S^2\\)의 기점을 보존하는 자기 사상 \\(f\\)가 두 구면의 표준 기저에 대해 \\(H_2(X;\\mathbb Z)\\)에서 행렬 \\(\\begin{pmatrix}2&3\\\\3&5\\end{pmatrix}\\)를 유도한다. 반드시 성립하는 것은?",
    "why": "행렬식은 \\(10-9=1\\)이므로 \\(H_2\\)에서 동형이다. \\(X\\)가 연결이고 다른 양의 차수 호몰로지는 0이므로 모든 차수에서 동형이며, \\(X\\)가 단일연결 CW 복합체이므로 호몰로지 Whitehead 정리가 적용된다.",
    "choices": [
      "반드시 위상동형이다",
      "호모토피류의 제곱은 항등류이다",
      "호모토피 동치이다",
      "2차 호몰로지의 상은 지수 2인 부분군이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "at24.dieck.ch20.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\mathbb{RP}^2\\)에서 \\(\\pi_2(X)\\to H_2(X;\\mathbb Z)\\)의 핵은?",
    "why": "보편덮개 \\(S^2\\)는 2차 호모토피군의 동형을 유도하지만 정수 \\(H_2(X)=0\\)이다. 따라서 핵은 전체 \\(\\mathbb Z\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z/4\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at24.dieck.ch20.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S^3\\vee S^3\\)에 두 4-셀을 붙인다. 두 부착사상의 Hurewicz 좌표를 열로 갖는 행렬은 \\(\\begin{pmatrix}4&2\\\\2&6\\end{pmatrix}\\)이다. 결과 공간의 \\(\\pi_3\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "2-연결이 유지되므로 \\(\\pi_3\\cong H_3\\)이다. 셀룰러 경계의 여핵의 크기는 행렬식의 절댓값 \\(24-4=20\\)이다.",
    "written": {
      "type": "integer",
      "expected": "20"
    }
  },
  {
    "id": "at24.dieck.ch20.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단일연결 CW 복합체 \\(X\\)에서 \\(H_3(X;\\mathbb Z)=0\\)이면 \\(\\pi_3(X)=0\\)이다.",
    "why": "\\(S^2\\times S^2\\)는 반례다. Künneth 공식으로 \\(H_3=0\\)이지만, 첫 인자에서의 포함과 그 인자로의 사영을 합성하면 항등사상이므로 Hopf 사상이 생성하는 \\(\\pi_3(S^2)\\cong\\mathbb Z\\)가 곱공간의 \\(\\pi_3\\)에 단사된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("dieck",20,["at24.dieck.ch20"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at24.dieck.ch19.q01",
  "at24.dieck.ch19.q02",
  "at24.dieck.ch19.q03",
  "at24.dieck.ch19.q04",
  "at24.dieck.ch19.q05",
  "at24.dieck.ch19.q06",
  "at24.dieck.ch19.q07",
  "at24.dieck.ch19.q08",
  "at24.dieck.ch19.q09",
  "at24.dieck.ch20.q01",
  "at24.dieck.ch20.q02",
  "at24.dieck.ch20.q03",
  "at24.dieck.ch20.q04",
  "at24.dieck.ch20.q05",
  "at24.dieck.ch20.q06",
  "at24.dieck.ch20.q07",
  "at24.dieck.ch20.q08",
  "at24.dieck.ch20.q09"
] });
