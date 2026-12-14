// Original bilingual chapter battles for cannas-lsg.
'use strict';
MA.challenge.registerTopic("sy07.cannas.ch14",[
  {
    "id": "sy07.cannas.ch14.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\bar\\partial\\)는 (2,1)-형식을 어느 유형으로 보내는가?",
    "why": "반정칙 차수만 1 증가한다.",
    "choices": [
      "(3,1)",
      "(1,2)",
      "(2,2)",
      "(3,2)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sy07.cannas.ch14.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소평면에서 \\(\\bar\\partial(z\\bar z^2)\\)는?",
    "why": "\\(z\\)를 고정하고 \\(\\bar z\\)로 미분한다.",
    "choices": [
      "\\(\\bar z^2 dz\\)",
      "\\(2z\\bar z d\\bar z\\)",
      "\\(2z\\bar z dz\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy07.cannas.ch14.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\alpha=\\bar\\partial\\beta\\)인 형식에 대해 반드시 성립하는 것은?",
    "why": "\\(\\bar\\partial^2=0\\)이다.",
    "choices": [
      "\\(\\partial\\alpha=0\\)",
      "\\(d\\alpha=0\\)",
      "\\(\\alpha=0\\)",
      "\\(\\bar\\partial\\alpha=0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "sy07.cannas.ch14.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 4차원 공간에서 (0,2)-공변형식 공간의 복소 차원은? 답은 정수로 입력하라.",
    "why": "반정칙 공변벡터 4개 중 2개를 고른다: \\(\\binom42=6\\).",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "sy07.cannas.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 복소 다양체의 매끄러운 함수 \\(f\\)가 \\(\\bar\\partial f=0\\)을 만족하면 정칙이다.",
    "why": "각 정칙 차트에서 코시–리만 방정식이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy07.cannas.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C^2\\)에서 \\(\\alpha=\\bar z_2 d\\bar z_1+\\bar z_1 d\\bar z_2\\)의 Dolbeault 원시함수는?",
    "why": "두 계수를 각각 반정칙 변수로 미분하여 비교하면 곱 \\(\\bar z_1\\bar z_2\\)만 맞는다.",
    "choices": [
      "\\(\\bar z_1\\bar z_2\\)",
      "\\(z_1\\bar z_2\\)",
      "\\(\\bar z_1^2+\\bar z_2^2\\)",
      "\\(z_1z_2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy07.cannas.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "타원곡선 \\(E=\\mathbb C/(\\mathbb Z+i\\mathbb Z)\\)에서 \\(d\\bar z\\)가 전역적으로 \\(\\bar\\partial\\)-완전하지 않음을 보이는 논증은?",
    "why": "완전하다면 \\(dz\\wedge d\\bar z\\)도 외미분에 관해 완전하여 Stokes 정리로 적분이 0이어야 하나 실제로는 \\(-2i\\)이다.",
    "choices": [
      "국소 원시함수가 없다",
      "형식이 닫혀 있지 않다",
      "정칙 1-형식과 쐐기곱한 적분이 0이 아니다",
      "곡선의 복소 차원이 2이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "sy07.cannas.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C^2\\)에서 \\(\\alpha=3\\bar z_2 d\\bar z_1-4\\bar z_1 d\\bar z_2\\)라 하자. \\(\\bar\\partial\\alpha=c\\,d\\bar z_1\\wedge d\\bar z_2\\)의 정수 \\(c\\)는?",
    "why": "첫 항은 쐐기곱 순서를 바꾸면 -3, 둘째 항은 -4이므로 합은 -7이다.",
    "written": {
      "type": "integer",
      "expected": "-7"
    }
  },
  {
    "id": "sy07.cannas.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C^3\\) 위에서 \\(f=z_1\\bar z_2+2z_2\\bar z_1\\), \\(\\Omega=d\\bar z_3\\wedge dz_2\\)라 하자. \\(\\partial\\bar\\partial(f\\Omega)\\)에서 \\(dz_1\\wedge dz_2\\wedge d\\bar z_2\\wedge d\\bar z_3\\)의 계수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(\\Omega\\)의 계수는 상수이므로 \\(\\partial\\bar\\partial(f\\Omega)=(dz_1\\wedge d\\bar z_2+2dz_2\\wedge d\\bar z_1)\\wedge d\\bar z_3\\wedge dz_2\\)이다. 둘째 항은 \\(dz_2\\)가 반복되어 사라지고, 첫째 항에서 마지막 \\(dz_2\\)를 두 자리 옮기므로 부호가 양수이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("cannas-lsg",14,["sy07.cannas.ch14"]);
MA.challenge.registerTopic("sy07.cannas.ch15",[
  {
    "id": "sy07.cannas.ch15.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 3차원 다양체의 실차원은?",
    "why": "각 복소 좌표는 두 실좌표를 준다.",
    "choices": [
      "3",
      "6",
      "9",
      "12"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy07.cannas.ch15.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb C\\)에서 어느 사상이 정칙 좌표 전이로 사용될 수 있는가? 정의역과 공역은 모두 \\(\\mathbb C\\)이다.",
    "why": "\\(2z+i\\)는 정칙 역함수를 갖는다. 나머지는 비정칙이거나 전단사가 아니다.",
    "choices": [
      "\\(\\bar z\\)",
      "\\(z^2\\)",
      "\\(\\operatorname{Re}z\\)",
      "\\(2z+i\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "sy07.cannas.ch15.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 좌표 \\(z=x+iy\\)에서 표준 복소구조 \\(J\\)가 \\(\\partial_x\\)에 작용한 결과는?",
    "why": "허수 단위의 곱셈에 해당하므로 \\(\\partial_y\\)이다.",
    "choices": [
      "\\(\\partial_y\\)",
      "\\(-\\partial_y\\)",
      "\\(\\partial_x\\)",
      "\\(-\\partial_x\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy07.cannas.ch15.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 사영직선에서 정칙 자기동형 \\([z:w]\\mapsto[w:z]\\)의 고정점은 몇 개인가? 답은 정수로 입력하라.",
    "why": "이 사상은 두 좌표축의 점을 서로 바꾼다. 나머지 점은 \\([u:1]\\)로 쓰며, 고정 조건은 \\(u=u^{-1}\\)이다. 따라서 \\(u=1,-1\\)인 두 점이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "sy07.cannas.ch15.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정칙 사상의 미분은 각 점에서 복소선형이다.",
    "why": "정칙 좌표에서 코시–리만 방정식이 미분과 복소구조의 교환성을 보장한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "sy07.cannas.ch15.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C^2\\)에서 \\(F(z,w)=(z,w+\\bar z)\\)는 실 매끄러운 전단사이다. 표준 복소구조에 대한 판정은?",
    "why": "역함수는 \\((u,v)\\mapsto(u,v-\\bar u)\\)로 매끄럽지만 두 사상 모두 반정칙 변수에 의존한다.",
    "choices": [
      "쌍정칙이다",
      "실 미분동형이지만 정칙이 아니다",
      "정칙이나 역함수가 비정칙이다",
      "실 미분동형이 아니다"
    ],
    "answerIndex": 1
  },
  {
    "id": "sy07.cannas.ch15.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C^2\\)에서 \\(\\omega=dz_1\\wedge d\\bar z_2\\)이고 \\(F(z_1,z_2)=(z_2,z_1+z_2)\\)이다. \\(F^*\\omega\\)는?",
    "why": "각 인자를 당기면 \\(dz_2\\)와 \\(d\\bar z_1+d\\bar z_2\\)가 된다. 유형은 보존된다.",
    "choices": [
      "\\(dz_1\\wedge dz_2\\)",
      "\\(dz_2\\wedge d\\bar z_1\\)",
      "\\(dz_2\\wedge(d\\bar z_1+d\\bar z_2)\\)",
      "\\(d\\bar z_2\\wedge(dz_1+dz_2)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sy07.cannas.ch15.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 사영직선의 두 차트에서 \\(w=1/z\\)이다. 겹침에서 \\(z^3dz=-w^k dw\\)일 때 정수 \\(k\\)는?",
    "why": "\\(z^3=w^{-3}\\), \\(dz=-w^{-2}dw\\)이므로 \\(k=-5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-5"
    }
  },
  {
    "id": "sy07.cannas.ch15.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F:\\mathbb C^2\\to\\mathbb C^2\\)가 \\(F(z,w)=(z+w,iz-w)\\)일 때 실 야코비 행렬의 행렬식은? 답은 정수로 입력하라.",
    "why": "복소 행렬식은 \\(-1-i\\)이고 실 행렬식은 그 절댓값의 제곱이므로 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("cannas-lsg",15,["sy07.cannas.ch15"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "sy07.cannas.ch14.q01",
  "sy07.cannas.ch14.q02",
  "sy07.cannas.ch14.q03",
  "sy07.cannas.ch14.q04",
  "sy07.cannas.ch14.q05",
  "sy07.cannas.ch14.q06",
  "sy07.cannas.ch14.q07",
  "sy07.cannas.ch14.q08",
  "sy07.cannas.ch14.q09",
  "sy07.cannas.ch15.q01",
  "sy07.cannas.ch15.q02",
  "sy07.cannas.ch15.q03",
  "sy07.cannas.ch15.q04",
  "sy07.cannas.ch15.q05",
  "sy07.cannas.ch15.q06",
  "sy07.cannas.ch15.q07",
  "sy07.cannas.ch15.q08",
  "sy07.cannas.ch15.q09"
] });
