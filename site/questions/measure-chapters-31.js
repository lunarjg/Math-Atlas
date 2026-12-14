// Original bilingual chapter battles for royden.
'use strict';
MA.challenge.registerTopic("mt31.royden.ch15",[
  {
    "id": "mt31.royden.ch15.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "노름공간 \\(X\\)의 약위상은 무엇을 연속으로 만드는 가장 약한 위상인가?",
    "why": "정의에 따라 연속 선형 범함수 전체이다.",
    "choices": [
      "모든 노름연속 함수",
      "모든 유계 선형 범함수",
      "모든 대수적 선형 범함수",
      "노름 함수만"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt31.royden.ch15.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\ell^2\\)의 표준 단위벡터열 \\((e_n)\\)에 대해 옳은 것은?",
    "why": "모든 \\(y\\in\\ell^2\\)에 대해 좌표 \\(y_n\\to0\\)이지만 노름은 1이다.",
    "choices": [
      "노름으로 0에 수렴",
      "약수렴하지 않음",
      "약하게 0에 수렴하지만 노름수렴하지 않음",
      "약하게 첫 단위벡터에 수렴"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt31.royden.ch15.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "반사적 바나흐 공간에서 반드시 약콤팩트인 집합은?",
    "why": "반사성과 Banach–Alaoglu 정리에 의해 닫힌 단위공이 약콤팩트이다.",
    "choices": [
      "닫힌 단위공",
      "공간 전체",
      "모든 열린 집합",
      "모든 유계 집합"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt31.royden.ch15.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^3\\)에서 \\(x_n=(2+1/n,-3,4-1/n)\\)의 약극한의 좌표 합은? 답은 정수로 입력하라.",
    "why": "좌표 범함수로 극한은 \\((2,-3,4)\\)이며 합은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "mt31.royden.ch15.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 \\(\\ell^2\\)에서 \\(g=2e_1-e_2+2e_3\\)라 하자. 약위상으로 닫힌 아핀 초평면 \\(\\{x:\\langle x,g\\rangle=6\\}\\) 위에서 \\(\\|x\\|\\)의 최솟값을 구하라. 답은 정수로 입력하라.",
    "why": "Cauchy–Schwarz 부등식과 \\(\\|g\\|=3\\)에서 \\(\\|x\\|\\ge2\\)이다. \\(x=(2/3)g\\)가 하한을 달성한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "mt31.royden.ch15.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "무한차원 힐베르트 공간의 단위구면의 약폐포는?",
    "why": "닫힌 단위공은 약닫혀 있다. 공 안의 점에 유한 개의 검사 벡터 및 그 점과 직교하는 벡터를 더해 노름을 1로 만들면 모든 기본 약근방이 구면과 만난다.",
    "choices": [
      "단위구면",
      "닫힌 단위공",
      "공간 전체",
      "원점만"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt31.royden.ch15.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\ell^1\\)에서 \\(K=\\{0,e_1,e_2,\\ldots\\}\\)에 대해 옳은 것은?",
    "why": "좌표 범함수는 각 \\(e_n\\)을 고립시키고, 모든 좌표가 1인 \\(\\ell^\\infty\\) 범함수는 0을 고립시킨다. 따라서 K는 무한 이산공간으로 약콤팩트가 아니다.",
    "choices": [
      "노름콤팩트",
      "약콤팩트이나 노름콤팩트가 아님",
      "단위벡터열이 약하게 0으로 수렴",
      "유계이지만 약콤팩트가 아님"
    ],
    "answerIndex": 3
  },
  {
    "id": "mt31.royden.ch15.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(\\ell^2\\)에서 \\(x_n=3e_1-2e_2+4e_n\\), \\(n\\ge3\\)이다. 약폐포 \\(K\\) 위에서 \\(F(x)=\\|x\\|^2-8\\langle x,e_1\\rangle\\)의 최솟값은? 여기서 K는 이 수열의 값들의 약폐포이다. 답은 정수로 입력하라.",
    "why": "약극한 \\(x=3e_1-2e_2\\)를 추가한 집합은 수렴열과 극한으로 이루어져 약콤팩트이고 Hausdorff 성질로 약닫혀 있다. 극한에서 13−24=−11, 각 수열 값에서 29−24=5이다.",
    "written": {
      "type": "integer",
      "expected": "-11"
    }
  },
  {
    "id": "mt31.royden.ch15.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "노름공간에서 볼록집합의 약폐포는 노름폐포와 같다.",
    "why": "Hahn–Banach 분리정리로 노름폐포 밖의 각 점을 연속 선형범함수의 실수부로 노름폐포와 분리한다. 이 실수부는 약연속이므로 그 점은 약폐포 밖에 있다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("royden",15,["mt31.royden.ch15"]);
MA.challenge.registerTopic("mt31.royden.ch16",[
  {
    "id": "mt31.royden.ch16.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "힐베르트 공간 사이의 유계 선형 연산자의 수반에 대해 항상 성립하는 것은?",
    "why": "수반의 노름은 원래 연산자의 노름과 같다.",
    "choices": [
      "\\(T^*=T\\)",
      "\\(T^*T=I\\)",
      "\\(\\|T^*\\|=\\|T\\|\\)",
      "\\(TT^*=0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt31.royden.ch16.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "힐베르트 공간 \\(H\\)의 영공간이 아닌 닫힌 진부분공간 \\(M\\) 위로의 직교사영 \\(P\\)의 핵은?",
    "why": "직교분해에서 M 성분이 0인 벡터는 정확히 \\(M^\\perp\\)이다.",
    "choices": [
      "\\(M\\)",
      "\\(M^\\perp\\)",
      "\\(H\\)",
      "\\(\\{0\\}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt31.royden.ch16.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\ell^2\\)에서 오른쪽 이동 \\(Se_n=e_{n+1}\\)의 수반은?",
    "why": "기저 벡터 사이의 내적을 비교하면 왼쪽 이동이다.",
    "choices": [
      "\\(S^*e_1=0,\\ S^*e_{n+1}=e_n\\)",
      "\\(S^*=S\\)",
      "\\(S^*=I\\)",
      "\\(S^*=0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt31.royden.ch16.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 공간 \\(\\mathbb R^2\\)에서 \\(T(x,y)=(-3x,2y)\\)의 연산자 노름은? 답은 정수로 입력하라.",
    "why": "대각 성분 절댓값의 최댓값이며 첫 기저벡터에서 달성된다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "mt31.royden.ch16.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^2\\)에서 \\(T(x,y)=(x-2y,3x)\\)이다. \\(T^*(1,-2)\\)의 첫 좌표는? 답은 정수로 입력하라.",
    "why": "전치행렬을 적용하면 \\((1-6,-2)=(-5,-2)\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-5"
    }
  },
  {
    "id": "mt31.royden.ch16.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\ell^2\\)에서 \\(Te_n=e_n/n\\)에 대해 옳은 것은?",
    "why": "유한계수 절단이 연산자 노름으로 T에 수렴하므로 콤팩트이다. 치역은 유한지지 수열을 포함해 조밀하지만 \\((1/n)_n\\)은 치역에 없다. 따라서 닫혀 있지 않다.",
    "choices": [
      "전사이며 콤팩트",
      "치역이 닫혀 있고 핵이 비자명",
      "콤팩트이고 치역은 조밀하지만 닫혀 있지 않음",
      "유계 역연산자가 존재"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt31.royden.ch16.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계 연산자 \\(T:H\\to H\\)가 \\(T^*T=I\\)를 만족한다. 반드시 성립하는 것은?",
    "why": "T는 등거리이므로 치역은 완비이고 닫혀 있다. 오른쪽 이동은 전사성, 자기수반성, \\(TT^*=I\\)의 반례이다.",
    "choices": [
      "전사이다",
      "자기수반이다",
      "\\(TT^*=I\\)",
      "치역이 닫혀 있다"
    ],
    "answerIndex": 3
  },
  {
    "id": "mt31.royden.ch16.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(\\mathbb R^3\\)에서 \\(u=(1,2,2)\\), \\(v=(2,-1,2)\\), \\(Tx=\\langle x,u\\rangle v\\)이다. \\(T^*T\\)의 유일한 양의 고윳값에서 \\(T\\)의 유일한 0 아닌 고윳값을 뺀 값은? 답은 정수로 입력하라.",
    "why": "\\(T^*Tx=\\|v\\|^2\\langle x,u\\rangle u\\)이므로 양의 고윳값은 9·9=81이다. T의 비영 고윳값은 \\(\\langle v,u\\rangle=4\\)이므로 77이다.",
    "written": {
      "type": "integer",
      "expected": "77"
    }
  },
  {
    "id": "mt31.royden.ch16.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계 자기수반 연산자 \\(T\\)의 치역이 닫혀 있으면, 그 치역으로의 직교사영의 핵은 \\(\\ker T\\)이다.",
    "why": "그 직교사영의 핵은 \\((\\operatorname{ran}T)^\\perp=\\ker T^*\\)이고, 자기수반성으로 \\(\\ker T^*=\\ker T\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("royden",16,["mt31.royden.ch16"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "mt31.royden.ch15.q01",
  "mt31.royden.ch15.q02",
  "mt31.royden.ch15.q03",
  "mt31.royden.ch15.q04",
  "mt31.royden.ch15.q05",
  "mt31.royden.ch15.q06",
  "mt31.royden.ch15.q07",
  "mt31.royden.ch15.q08",
  "mt31.royden.ch15.q09",
  "mt31.royden.ch16.q01",
  "mt31.royden.ch16.q02",
  "mt31.royden.ch16.q03",
  "mt31.royden.ch16.q04",
  "mt31.royden.ch16.q05",
  "mt31.royden.ch16.q06",
  "mt31.royden.ch16.q07",
  "mt31.royden.ch16.q08",
  "mt31.royden.ch16.q09"
] });
