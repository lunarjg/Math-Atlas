// Original bilingual chapter battles for dieck.
'use strict';
MA.challenge.registerTopic("at08.dieck.ch05",[
  {
    "id": "at08.dieck.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "포함 \\(A\\hookrightarrow X\\)가 cofibration이다. HEP가 직접 보장하는 것은?",
    "why": "초기 사상과 일치하는 부분공간의 호모토피를 전체 공간으로 확장할 수 있다.",
    "choices": [
      "모든 경로의 유일한 올림",
      "초기 사상과 양립하는 호모토피의 확장",
      "모든 사상의 역함수 존재",
      "모든 올림의 유일성"
    ],
    "answerIndex": 1
  },
  {
    "id": "at08.dieck.ch05.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "사상 \\(f:X\\to Y\\)의 사상기둥 \\(M_f\\)에 대한 올바른 설명은?",
    "why": "원기둥 좌표를 붙임 끝으로 이동시키면 \\(Y\\) 위의 강한 변형수축을 얻는다.",
    "choices": [
      "항상 \\(X\\)로 변형수축한다",
      "항상 \\(X\\sqcup Y\\)와 위상동형이다",
      "\\(Y\\)로 강하게 변형수축한다",
      "항상 수축 가능하다"
    ],
    "answerIndex": 2
  },
  {
    "id": "at08.dieck.ch05.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "경로공간 \\(PX=C([0,1],X)\\)에 compact-open 위상을 준다. 끝점 평가 \\(e_1:PX\\to X\\)에서 \\(x\\) 위의 섬유는?",
    "why": "끝점 평가의 역상은 끝점이 \\(x\\)인 모든 경로이다. 시작점은 제한되지 않는다.",
    "choices": [
      "\\(x\\)에서 끝나는 모든 경로",
      "\\(x\\)에서 시작하는 모든 경로",
      "\\(x\\)에서의 루프만",
      "상수 경로만"
    ],
    "answerIndex": 0
  },
  {
    "id": "at08.dieck.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f:S^1\\sqcup S^1\\to S^1\\)의 두 제한이 각각 차수 2와 차수 3을 갖는다. 사상기둥 \\(M_f\\)에서, 아래쪽 두 원의 양의 생성원의 상들이 생성하는 \\(\\pi_1(M_f)\\)의 부분군의 지수를 정수로 입력하라. 기점은 사상기둥 경로를 따라 목표 원으로 옮긴 뒤 목표 원 안에서 하나로 맞춘다.",
    "why": "사상기둥을 목표 원으로 변형수축하면 두 상은 \\(\\mathbb Z\\)의 원소 2와 3이다. \\(3-2=1\\)이므로 전체 군을 생성하여 지수는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "at08.dieck.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "피복사상 \\(p:S^1\\to S^1\\), \\(p(z)=z^6\\)에서 \\(1\\)에서 시작하는 경로 \\(t\\mapsto e^{2\\pi it}\\)를 올린다. 이 경로를 몇 번 양의 방향으로 반복해야 올림이 처음으로 닫히는가? 정수로 입력하시오.",
    "why": "한 번 올릴 때 끝점은 6차 단위근만큼 회전한다. 처음 닫히는 양의 반복 횟수는 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "at08.dieck.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\{0\\}\\cup\\{1/n:n\\ge1\\}\\subset[0,1]\\)이다. 포함 \\(A\\hookrightarrow[0,1]\\)에 대한 판정은?",
    "why": "닫힌 cofibration이면 NDR pair이므로 \\(A\\)는 어떤 근방의 retract이다. 0의 근방에는 0과 양의 \\(1/n\\)을 잇는 구간이 있다. 그 구간의 연속상은 연결이어야 하지만 \\(A\\)의 연결 부분집합은 한 점뿐이므로 모순이다.",
    "choices": [
      "닫힌 포함이므로 cofibration이다",
      "콤팩트 부분공간이므로 cofibration이다",
      "피복사상이므로 fibration이다",
      "닫힌 포함이지만 cofibration이 아니다"
    ],
    "answerIndex": 3
  },
  {
    "id": "at08.dieck.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f:X\\to Y\\)에 대해 \\(E_f=\\{(x,\\gamma):\\gamma(0)=f(x)\\}\\), \\(p(x,\\gamma)=\\gamma(1)\\)로 둔다. 올바른 분해는?",
    "why": "상수 경로 삽입은 경로를 시작점으로 축소하는 호모토피에 의해 호모토피 동치이다. 끝점 사상은 주어진 기저 호모토피를 경로 뒤에 이어 붙여 올릴 수 있으므로 fibration이다.",
    "choices": [
      "첫 사상은 항상 위상동형이고 둘째는 cofibration이다",
      "상수 경로 삽입은 호모토피 동치이고 끝점 사상은 fibration이다",
      "두 사상 모두 항상 피복사상이다",
      "끝점 사상은 항상 호모토피 동치이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "at08.dieck.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f:S^1\\to S^1\\)의 차수가 12이다. 사상기둥에서 아래쪽 원을 한 점으로 축약한 공간의 기본군의 위수를 구하시오. 정수로 입력하시오.",
    "why": "아래쪽 포함은 cofibration이다. 몫은 차수 12의 붙임 사상으로 원에 2-cell을 붙인 mapping cone이다. van Kampen 정리에 의해 기본군은 \\(\\langle a\\mid a^{12}=1\\rangle\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "at08.dieck.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\{0\\}\\hookrightarrow[0,1]\\)는 cofibration이면서 Hurewicz fibration이다.",
    "why": "CW 부분복합체의 포함이므로 cofibration이다. 그러나 0에서 1로 가는 경로는 한 점 공간으로 올릴 수 없으므로 HLP가 실패한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("dieck",5,["at08.dieck.ch05"]);
MA.challenge.registerTopic("at08.dieck.ch06",[
  {
    "id": "at08.dieck.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "기점이 고정된 \\(\\pi_2(X)\\)의 군 연산이 항상 가환인 이유는?",
    "why": "정사각형의 두 좌표 방향 이어 붙이기는 같은 항등원을 가지며 interchange law를 만족한다. Eckmann–Hilton 논증이 적용된다.",
    "choices": [
      "모든 공간이 단순연결이므로",
      "모든 구면 사상이 상수이므로",
      "두 방향의 이어 붙이기에 Eckmann–Hilton 논증을 적용할 수 있으므로",
      "기본군이 항상 가환이므로"
    ],
    "answerIndex": 2
  },
  {
    "id": "at08.dieck.ch06.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "상대 호모토피 원소 \\(\\pi_3(X,A,a)\\)를 \\(f:(D^3,S^2,*)\\to(X,A,a)\\)로 나타낼 때 연결 사상은?",
    "why": "쌍의 호모토피 완전열에서 연결 사상은 경계 구면으로의 제한으로 정의된다.",
    "choices": [
      "\\([f|_{S^2}]\\in\\pi_2(A,a)\\)",
      "\\([f]\\in\\pi_3(A,a)\\)",
      "\\([f|_{S^2}]\\in\\pi_2(X,a)\\)",
      "항상 영원소"
    ],
    "answerIndex": 0
  },
  {
    "id": "at08.dieck.ch06.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "경로 연결 공간에서 두 기점 사이의 경로가 유도하는 기본군 동형에 관한 옳은 설명은?",
    "why": "두 경로를 비교하면 한 기점에서의 루프를 얻는다. 이에 따른 두 동형의 차이는 내부 자기동형이다.",
    "choices": [
      "항상 경로와 무관하다",
      "항상 자명 사상이다",
      "기본군이 유한일 때만 존재한다",
      "경로 선택에 따라 내부 자기동형만큼 달라질 수 있다"
    ],
    "answerIndex": 3
  },
  {
    "id": "at08.dieck.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\pi_2(S^2\\times S^2\\times S^1)\\)의 자유 아벨 군으로서의 랭크를 구하시오. 정수로 입력하시오.",
    "why": "곱의 호모토피 군은 각 인자의 호모토피 군의 곱이다. 두 구면은 각각 정수군을 주고 원은 0을 준다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at08.dieck.ch06.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "차수 4인 사상으로 \\(S^2\\)에 3-셀을 붙여 \\(X=S^2\\cup_{4}e^3\\)를 만든다. 쌍 \\((X,S^2)\\)의 호모토피 긴 완전열에서 연결 사상 \\(\\partial:\\pi_3(X,S^2)\\to\\pi_2(S^2)\\)의 상의 지수를 정수로 입력하라.",
    "why": "\\(X\\)와 \\(S^2\\)는 단순연결이므로 Hurewicz 정리로 \\(\\pi_2\\)의 유도 사상은 \\(H_2\\)의 유도 사상과 일치한다. 셀룰러 경계가 4이므로 이는 \\(\\mathbb Z\\to\\mathbb Z/4\\mathbb Z\\)이고, 완전성에 의해 \\(\\operatorname{im}\\partial=4\\mathbb Z\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "at08.dieck.ch06.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기점이 주어진 fibration \\(F\\to E\\to B\\)에서 \\(\\pi_3(E)=0\\), \\(\\pi_2(E)=0\\)이다. 반드시 성립하는 것은?",
    "why": "완전열의 \\(0\\to\\pi_3(B)\\to\\pi_2(F)\\to0\\) 구간에서 연결 사상은 단사이면서 전사이다.",
    "choices": [
      "\\(\\pi_3(B)=0\\)",
      "\\(\\partial:\\pi_3(B)\\to\\pi_2(F)\\)는 동형이다",
      "\\(\\pi_2(F)=0\\)",
      "\\(F\\)는 수축 가능하다"
    ],
    "answerIndex": 1
  },
  {
    "id": "at08.dieck.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=S^1\\vee S^2\\)에서 원의 생성원에 의한 \\(\\pi_1(X)\\)의 \\(\\pi_2(X)\\) 위 작용은 어떠한가?",
    "why": "보편피복은 정수 위치마다 2-구면이 붙은 직선이다. Hurewicz 정리로 \\(\\pi_2\\)는 각 구면의 생성원을 갖는 직합이고 덱 변환은 인덱스를 한 칸 이동시킨다(작용 관례에 따라 방향은 반대일 수 있다).",
    "choices": [
      "항상 항등이다",
      "모든 생성원을 0으로 보낸다",
      "정수로 색인된 구면 생성원들을 한 칸 이동시킨다",
      "모든 생성원의 부호만 바꾼다"
    ],
    "answerIndex": 2
  },
  {
    "id": "at08.dieck.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "기점이 주어진 fibration \\(F\\to E\\to B\\)에서 \\(\\pi_2(E)=\\mathbb Z\\), \\(\\pi_2(B)=\\mathbb Z\\), \\(\\pi_1(E)=0\\)이고 유도 사상 \\(\\pi_2(E)\\to\\pi_2(B)\\)는 7배이다. \\(\\pi_1(F)\\)의 위수를 구하시오. 정수로 입력하시오.",
    "why": "완전성에 의해 연결 사상은 전사이고 핵은 \\(7\\mathbb Z\\)이다. 따라서 \\(\\pi_1(F)\\cong\\mathbb Z/7\\mathbb Z\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "at08.dieck.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "경로 연결 CW 쌍 \\(A\\subset X\\)에서 \\(\\pi_2(X,A)=0\\)이면 포함이 유도하는 \\(\\pi_1(A)\\to\\pi_1(X)\\)는 반드시 동형이다.",
    "why": "완전열은 단사만 보장한다. 반례로 \\(A=\\{*\\}\\subset S^1=X\\)를 택하면 상대 2차 호모토피 군은 0이지만 기본군 사상은 자명군에서 정수군으로 가므로 전사가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("dieck",6,["at08.dieck.ch06"]);
