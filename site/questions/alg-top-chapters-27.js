// Original bilingual chapter battles for dieck.
'use strict';
MA.challenge.registerTopic("at27.dieck.ch07",[
  {
    "id": "at27.dieck.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "안정 범주에서 \\(D X=F(X,S^0)\\)로 정의한다. \\(X=S^4\\)의 쌍대는?",
    "why": "함수 스펙트럼의 현수는 첫 변수에서 부호를 바꾼다. 따라서 \\(DX=S^{-4}\\).",
    "choices": [
      "\\(S^4\\)",
      "\\(S^{-4}\\)",
      "\\(S^0\\)",
      "\\(S^{-3}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at27.dieck.ch07.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 스펙트럼 \\(X=S^2\\vee S^5\\vee S^5\\)에 대해 \\(\\dim_{\\mathbb Q}H_{-5}(DX;\\mathbb Q)\\)를 구하라. 여기서 \\(D=F(-,S^0)\\)이다. 답은 정수로 입력하라.",
    "why": "유한 쐐기합의 쌍대는 음의 차수 구면들의 쐐기합이며 -5차 구면이 두 개이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at27.dieck.ch07.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 스펙트럼 사이의 사상 \\(f:X\\to Y\\)의 안정 쌍대 사상의 방향은?",
    "why": "쌍대는 첫 변수에 대한 반변 함자이다.",
    "choices": [
      "\\(DX\\to DY\\)",
      "\\(X\\to DY\\)",
      "\\(DY\\to DX\\)",
      "\\(DY\\to X\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at27.dieck.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "안정 구면 사상 \\(S^3\\to S^3\\)의 차수가 -7이다. 두 구면을 동시에 두 번 현수한 사상의 차수는? 답은 정수로 입력하라.",
    "why": "축소 호몰로지의 현수 동형은 자연적이므로 차수가 보존된다.",
    "written": {
      "type": "integer",
      "expected": "-7"
    }
  },
  {
    "id": "at27.dieck.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 스펙트럼 \\(X\\)에 대해 표준 이중 쌍대 사상 \\(X\\to DDX\\)는 안정 동치이다.",
    "why": "유한 스펙트럼은 강한 쌍대가능성을 가지므로 이중 쌍대 사상이 동치이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at27.dieck.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M\\)을 차수 3인 사상 \\(S^0\\to S^0\\)의 여섬유라 하자. \\(DM\\)의 안정 동치형은?",
    "why": "쌍대화하면 여섬유열이 섬유열이 된다. 차수 3 사상의 쌍대도 차수 3이고 섬유는 여섬유의 역현수이다.",
    "choices": [
      "\\(M\\)",
      "\\(\\Sigma M\\)",
      "\\(S^{-1}\\)",
      "\\(\\Sigma^{-1}M\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at27.dieck.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 스펙트럼 \\(X,Y\\)에 대해 \\(X\\wedge DY\\)와 자연적으로 동치인 것은?",
    "why": "강한 쌍대가능성에 의해 \\(DY\\wedge X\\simeq F(Y,X)\\)이다.",
    "choices": [
      "\\(F(Y,X)\\)",
      "\\(F(X,Y)\\)",
      "\\(D(X\\wedge Y)\\)",
      "\\(F(DY,X)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at27.dieck.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)는 유한 스펙트럼이고 유리 호몰로지는 1차에 차원 2, 4차에 차원 3이며 나머지는 0이다. \\(H_0(X\\wedge DX;\\mathbb Q)\\)의 차원은? 답은 정수로 입력하라.",
    "why": "쌍대 호몰로지의 차수는 반전된다. 체 위 Künneth 공식에서 합이 0인 차수만 기여하므로 \\(2^2+3^2=13\\)이다.",
    "written": {
      "type": "integer",
      "expected": "13"
    }
  },
  {
    "id": "at27.dieck.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)가 유한 스펙트럼이고 \\(\\Sigma^6 DX\\simeq X\\)이다. 유리 호몰로지의 최저 비영 차수가 2라면 최고 비영 차수는?",
    "why": "차수 집합은 \\(j\\mapsto6-j\\) 아래 불변이다. 최저 차수 2는 최고 차수 4에 대응한다.",
    "choices": [
      "3",
      "4",
      "6",
      "8"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("dieck",7,["at27.dieck.ch07"]);
MA.challenge.registerTopic("at27.dieck.ch13",[
  {
    "id": "at27.dieck.ch13.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(X=\\mathbb R\\), \\(U_1=(-\\infty,2),U_2=(0,\\infty)\\)이다. \\(\\phi_1=1-h,\\phi_2=h\\)에서 \\(h\\)가 0에서 1로 선형 증가하는 구간으로 어느 것을 택하면 지지집합이 각각 해당 열린집합에 포함되는가? 구간 밖에서는 상수로 연장한다.",
    "why": "두 지지집합은 각각 구간의 오른쪽 끝 이하와 왼쪽 끝 이상이다. 따라서 왼쪽 끝은 0보다 크고 오른쪽 끝은 2보다 작아야 한다.",
    "choices": [
      "\\([0,1]\\)",
      "\\([1,2]\\)",
      "\\([1/2,3/2]\\)",
      "\\([-1,3]\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at27.dieck.ch13.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 단위분할의 정규화 전 가중치가 한 점에서 2, 3, 5이다. 정규화된 두 번째 가중치에 100을 곱한 값을 구하라. 답은 정수로 입력하라.",
    "why": "총합 10으로 나누므로 \\(100\\cdot3/10=30\\)이다.",
    "written": {
      "type": "integer",
      "expected": "30"
    }
  },
  {
    "id": "at27.dieck.ch13.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "열린 덮개에 종속된 국소 유한 단위분할 \\((\\phi_i)\\)가 있다. 각 점에 대해, 그 근방 중 하나를 적절히 택하면 그 근방 안 어디에서든 0이 아닌 값을 취할 수 있는 함수의 수는 어떠한가?",
    "why": "국소 유한성의 정의에 의해 각 점은 유한 개의 지지집합만 만나는 근방을 가진다.",
    "choices": [
      "유한하다",
      "정확히 하나이다",
      "공간 전체에서 동일하다",
      "항상 무한하다"
    ],
    "answerIndex": 0
  },
  {
    "id": "at27.dieck.ch13.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "열린 덮개 \\((U_i)\\)의 너브 꼭짓점으로 지표화된 단위분할 \\((\\phi_i)\\)가 있고 \\(\\operatorname{supp}(\\phi_i)\\subset U_i\\)이다. 한 점에서 정확히 네 가중치가 양수라면 해당 네 지표가 생성하는 단체의 차원은? 답은 정수로 입력하라.",
    "why": "네 열린집합이 그 점을 공유하므로 네 꼭짓점의 단체가 생기며 차원은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "at27.dieck.ch13.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "열린 덮개에 종속된 국소 유한 단위분할이 존재하면 그 덮개는 numerable이다.",
    "why": "이는 numerable 덮개의 충분조건이며 표준 정의를 직접 만족한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at27.dieck.ch13.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 벡터다발의 밑공간을 열린집합 \\((U_i)\\)로 덮고 각 \\(U_i\\) 위에 단면 \\(s_i\\)가 주어졌다. 국소 유한 단위분할 \\((\\phi_i)\\)가 \\(\\operatorname{supp}(\\phi_i)\\subset U_i\\)를 만족할 때 전역 단면을 보장하는 방법은?",
    "why": "각 곱을 0으로 연장하면 지지 조건으로 연속이고 국소 유한 합은 연속이다. 같은 섬유에서 벡터 덧셈을 한다.",
    "choices": [
      "국소 단면을 임의로 선택한다",
      "\\(\\sum_i\\phi_i s_i\\) (0으로 연장)",
      "\\(\\sum_i s_i\\)",
      "국소 단면의 최댓값"
    ],
    "answerIndex": 1
  },
  {
    "id": "at27.dieck.ch13.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "같은 열린 덮개에 종속된 두 국소 유한 단위분할이 nerve의 기하적 실현으로 가는 두 사상을 정의한다. 두 사상이 호모토픽임을 보이는 방법은?",
    "why": "두 분할의 볼록결합은 다시 종속 단위분할이다. 각 점에서 양의 좌표들의 합집합은 공통 교점을 가지며 국소 유한성으로 연속 호모토피를 얻는다.",
    "choices": [
      "nerve가 항상 축약 가능함을 사용",
      "두 사상이 반드시 같음을 사용",
      "좌표를 각각 제곱",
      "두 분할의 선형 보간"
    ],
    "answerIndex": 3
  },
  {
    "id": "at27.dieck.ch13.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=[0,1]\\) 위의 열린집합 \\(U_1=[0,3/4)\\), \\(U_2=(1/4,1]\\)을 사용한다. \\(1/2<b<3/4\\)이고 \\(h\\)는 \\([1/3,b]\\)에서 0에서 1로 선형 증가하며 구간 밖에서는 상수이다. 단위분할 \\((1-h,h)\\)로 각각 \\(U_1,U_2\\)에 정의된 \\(s_1(x)=6x\\), \\(s_2(x)=12x\\)를 붙인다. 붙인 함수가 \\(x=1/2\\)에서 5라면 \\(12b\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(b\\)의 범위에 의해 두 지지집합은 각각 대응하는 열린집합에 포함된다. \\(x=1/2\\)에서 가중합은 \\(3+3h(1/2)\\)이므로 \\(h(1/2)=2/3\\)이다. 선형 증가 구간의 식에서 \\((1/6)/(b-1/3)=2/3\\)이고 따라서 \\(b=7/12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "at27.dieck.ch13.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S^1\\) 위 실수 Möbius 선다발의 자명화 덮개에 종속된 단위분할로 국소 단위 단면을 가중합한다. 반드시 성립하는 것은?",
    "why": "가중합은 연속 전역 단면이지만 어디서나 비영이면 실수 선다발을 자명화한다. Möbius 다발은 비자명하므로 영점이 존재한다.",
    "choices": [
      "항상 단위 단면이다",
      "항상 비영이다",
      "적어도 한 영점이 있다",
      "연속일 수 없다"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("dieck",13,["at27.dieck.ch13"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at27.dieck.ch07.q01",
  "at27.dieck.ch07.q02",
  "at27.dieck.ch07.q03",
  "at27.dieck.ch07.q04",
  "at27.dieck.ch07.q05",
  "at27.dieck.ch07.q06",
  "at27.dieck.ch07.q07",
  "at27.dieck.ch07.q08",
  "at27.dieck.ch07.q09",
  "at27.dieck.ch13.q01",
  "at27.dieck.ch13.q02",
  "at27.dieck.ch13.q03",
  "at27.dieck.ch13.q04",
  "at27.dieck.ch13.q05",
  "at27.dieck.ch13.q06",
  "at27.dieck.ch13.q07",
  "at27.dieck.ch13.q08",
  "at27.dieck.ch13.q09"
] });
