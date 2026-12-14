// Original bilingual chapter battles for weibel.
'use strict';
MA.challenge.registerTopic("ha10.weibel.ch07",[
  {
    "id": "ha10.weibel.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유리수 위 Lie 대수의 기저가 \\(x,y,z\\)이고 유일한 비영 기본 괄호가 \\([x,y]=y\\)이다. 자명 계수 \\(H_1\\)의 차원은?",
    "why": "유도대수는 \\(\\langle y\\rangle\\)이므로 아벨화 차원은 2이다.",
    "choices": [
      "1",
      "2",
      "3",
      "0"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha10.weibel.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가환 Lie 대수 \\(\\mathfrak g=\\mathbb Q^4\\)의 자명 계수 \\(H^2\\) 차원은?",
    "why": "미분이 영이므로 \\(\\binom42=6\\)이다.",
    "choices": [
      "4",
      "8",
      "6",
      "16"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha10.weibel.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "일차원 Lie 대수의 생성원 \\(x\\)가 가군 \\(\\mathbb Q^3\\)에 대각행렬 \\(\\operatorname{diag}(0,2,-1)\\)로 작용한다. \\(H_0\\)의 차원은?",
    "why": "동전변량은 작용의 여핵이며 행렬의 계수는 2이다.",
    "choices": [
      "1",
      "2",
      "3",
      "0"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha10.weibel.ch07.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathfrak g=\\mathfrak{sl}_2(\\mathbb Q)\\)에서 자명 계수 Chevalley–Eilenberg 미분 \\(d_2:\\Lambda^2\\mathfrak g\\to\\mathfrak g\\)의 랭크는? 답은 정수로 입력하라.",
    "why": "표준 기저 \\(e,f,h\\)에 대해 \\([e,f]=h\\), \\([h,e]=2e\\), \\([h,f]=-2f\\)이므로 괄호의 상이 전체 Lie 대수를 생성한다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ha10.weibel.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자명 계수에서 모든 Lie 대수의 1-코사이클은 유도대수에서 영이다.",
    "why": "코미분은 \\(d f(x,y)=-f([x,y])\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha10.weibel.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리수 위 기저 \\(h,u,v\\)에 대해 \\([h,u]=u,[h,v]=-v,[u,v]=0\\)이다. 자명 계수 \\(H_2\\)의 차원은?",
    "why": "2차 미분의 핵은 \\(u\\wedge v\\)가 생성한다. 3차 미분은 두 가중치의 합이 0이어서 영이다.",
    "choices": [
      "0",
      "2",
      "3",
      "1"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha10.weibel.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리수 위 3차원 Heisenberg Lie 대수 \\(\\mathfrak h\\)의 기저는 \\(x,y,z\\), 유일한 비영 기본 괄호는 \\([x,y]=z\\)이다. \\(\\mathfrak g=\\mathfrak h\\oplus\\mathbb Q t\\)의 자명 계수 \\(H_2\\) 차원은?",
    "why": "\\(\\mathfrak h\\)에서 2차 미분의 계수는 1이고 3차 미분은 영이므로 \\(b_2=2\\), 아벨화로 \\(b_1=2\\)이다. 직접합의 사슬복합체는 텐서곱이므로 Künneth 공식으로 \\(2+2=4\\)이다.",
    "choices": [
      "2",
      "4",
      "3",
      "6"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha10.weibel.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리수 위 가환 Lie 대수의 기저 \\(x,y\\)가 \\(M=\\mathbb Q^4\\)에 각각 \\(E_{12},E_{13}\\)으로 작용한다. \\(E_{ij}e_j=e_i\\)인 행렬단위이다. \\(\\dim H_1(\\mathfrak g,M)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "두 행렬의 곱은 모두 영이다. \\(d_1:M^2\\to M\\)의 계수는 1, \\(d_2:m\\mapsto(-ym,xm)\\)의 계수는 2이다. 따라서 \\(8-1-2=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ha10.weibel.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리수 위 Lie 대수 \\(\\mathfrak g=\\mathbb Q h\\ltimes V\\)에서 \\(V\\)는 4차원 가환 대수이고 \\(\\operatorname{ad}(h)|_V\\)의 대각 가중치는 \\(-3,-1,1,2\\)이다. 자명 계수 \\(H_3\\) 차원을 구하라. 답은 정수로 입력하라.",
    "why": "차수 3의 호몰로지는 가중치 합이 0인 3원 부분집합과 2원 부분집합을 센다. 각각 \\(\\{-3,1,2\\}\\), \\(\\{-1,1\\}\\) 하나씩이다. 미분은 \\(h\\wedge\\Lambda^j V\\)에서 \\(\\Lambda^j V\\)로 가중치 합을 곱한다. 따라서 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("weibel",7,["ha10.weibel.ch07"]);
MA.challenge.registerTopic("ha10.weibel.ch09",[
  {
    "id": "ha10.weibel.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=M_3(\\mathbb Q)\\)에서 \\(HH_0(A)\\)의 차원은?",
    "why": "교환자의 선형생성공간은 자취가 0인 행렬 전체이다. 자취가 여공간을 1차원으로 만든다.",
    "choices": [
      "0",
      "3",
      "1",
      "9"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha10.weibel.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\mathbb Q[t]/(t^3)\\)에서 \\(HH_1(A)\\)의 차원은?",
    "why": "가환 대수에서 \\(HH_1=\\Omega^1_{A/\\mathbb Q}\\)이고 관계는 \\(3t^2dt=0\\)이다. 기저는 \\(dt,t\\,dt\\)이다.",
    "choices": [
      "1",
      "2",
      "3",
      "0"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha10.weibel.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정규화 Hochschild 사슬에서 \\(A=\\mathbb Q\\times\\mathbb Q\\times\\mathbb Q\\)일 때 \\(\\dim C_2(A)\\)는?",
    "why": "\\(C_2=A\\otimes(A/\\mathbb Q1)^{\\otimes2}\\)이므로 \\(3\\cdot2^2=12\\)이다.",
    "choices": [
      "27",
      "9",
      "6",
      "12"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha10.weibel.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\mathbb Q[t]/(t^4)\\)의 비정규화 Hochschild 사슬에서 \\(b(1\\otimes t\\otimes t^2)\\)의 \\(1\\otimes t^3\\) 계수를 구하라. 단항식 텐서 기저를 사용한다. 답은 정수로 입력하라.",
    "why": "경계는 \\(t\\otimes t^2-1\\otimes t^3+t^2\\otimes t\\)이므로 -1이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "ha10.weibel.ch09.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 단위원 결합대수에서 \\(HC_0(A)=HH_0(A)\\)이다.",
    "why": "두 이론 모두 0차에서 교환자의 선형생성공간으로 나눈 몫을 준다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha10.weibel.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\mathbb Q[t,t^{-1}]\\)에서 SBI 정확열의 \\(B:HC_0(A)\\to HH_1(A)\\)의 여핵은 어느 공간과 동형인가?",
    "why": "\\(B\\)는 보편미분 \\(d\\)이다. \\(d(t^n)=nt^{n-1}dt\\)이므로 \\(t^{-1}dt\\)만 상에서 빠진다. 여핵은 1차원이다.",
    "choices": [
      "\\(0\\)",
      "\\(A\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Q^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha10.weibel.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\mathbb Q[x,y]/(x,y)^2\\)에서 \\(HC_1(A)\\)의 차원은?",
    "why": "\\(\\Omega^1\\)의 관계는 \\(x\\,dx=y\\,dy=0\\), \\(x\\,dy=-y\\,dx\\)이다. 기저 \\(dx,dy,x\\,dy\\)에서 완전미분 공간은 처음 두 원소가 생성한다. \\(HC_1=\\Omega^1/dA\\)이므로 1이다.",
    "choices": [
      "1",
      "0",
      "2",
      "3"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha10.weibel.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A\\)를 유리수 위 3차원 상삼각 행렬 대수 \\(T_2(\\mathbb Q)\\)와 \\(M_2(\\mathbb Q)\\)의 직접곱으로 둔다. 비정규화 경계 \\(b:C_1(A)\\to C_0(A)\\)의 계수를 구하라. 답은 정수로 입력하라.",
    "why": "상삼각 인자의 교환자 공간은 \\(\\mathbb Q E_{12}\\), 행렬 인자의 교환자 공간은 자취 0인 3차원 공간이다. 직접곱에서 교환자는 성분별로 계산되므로 계수는 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ha10.weibel.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=M_2(\\mathbb Q)\\times\\mathbb Q\\times M_3(\\mathbb Q)\\)에서 \\(\\dim HC_4(A)-\\dim HC_3(A)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "각 인자는 분리대수이므로 양의 차수 Hochschild 호몰로지가 영이다. SBI 정확열에서 차수 2 이상 주기 사상은 동형이고 \\(HC_1=0\\)이다. \\(HC_0\\)는 각 인자에서 1차원씩 얻으므로 차이는 \\(3-0=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("weibel",9,["ha10.weibel.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ha10.weibel.ch07.q01",
  "ha10.weibel.ch07.q02",
  "ha10.weibel.ch07.q03",
  "ha10.weibel.ch07.q04",
  "ha10.weibel.ch07.q05",
  "ha10.weibel.ch07.q06",
  "ha10.weibel.ch07.q07",
  "ha10.weibel.ch07.q08",
  "ha10.weibel.ch07.q09",
  "ha10.weibel.ch09.q01",
  "ha10.weibel.ch09.q02",
  "ha10.weibel.ch09.q03",
  "ha10.weibel.ch09.q04",
  "ha10.weibel.ch09.q05",
  "ha10.weibel.ch09.q06",
  "ha10.weibel.ch09.q07",
  "ha10.weibel.ch09.q08",
  "ha10.weibel.ch09.q09"
] });
