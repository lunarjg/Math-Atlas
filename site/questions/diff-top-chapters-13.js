// Original bilingual chapter battles for ms.
'use strict';
MA.challenge.registerTopic("dt13.stasheff.ch05",[
  {
    "id": "dt13.stasheff.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 Grassmann 다양체 \\(G_3(\\mathbb R^8)\\)의 접공간 차원은?",
    "why": "접공간은 \\(\\operatorname{Hom}(V,V^\\perp)\\)이므로 차원은 \\(3(8-3)=15\\)이다.",
    "choices": [
      "\\(8\\)",
      "\\(12\\)",
      "\\(15\\)",
      "\\(24\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt13.stasheff.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G_2(\\mathbb R^5)\\) 위의 표준 다발 \\(\\gamma\\)와 직교여다발 \\(\\eta\\)에 대해 항상 성립하는 것은?",
    "why": "각 섬유에서 직교직합이 전체 공간이다.",
    "choices": [
      "\\(\\gamma\\cong\\eta\\)",
      "\\(\\gamma\\oplus\\eta\\cong\\varepsilon^5\\)",
      "\\(\\gamma\\cong\\varepsilon^2\\)",
      "\\(\\eta\\cong\\varepsilon^3\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt13.stasheff.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연속인 단사 선형사상 \\(A_x:\\mathbb R^2\\to\\mathbb R^6\\)의 족이 정의하는 사상 \\(f(x)=\\operatorname{im}A_x\\)에 대해 \\(f^*\\gamma_2\\)는?",
    "why": "두 열벡터가 전역 틀을 이룬다.",
    "choices": [
      "\\(\\varepsilon^2\\)",
      "\\(\\varepsilon^4\\)",
      "\\(\\varepsilon^6\\)",
      "\\(\\varepsilon^1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt13.stasheff.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(G_4(\\mathbb R^9)\\)의 표준 다발의 직교여다발 계수를 구하라. 답은 정수로 입력하라.",
    "why": "\\(9-4=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "dt13.stasheff.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(V\\mapsto V^\\perp\\)는 \\(G_2(\\mathbb R^7)\\)에서 \\(G_5(\\mathbb R^7)\\)로의 미분동형이다.",
    "why": "직교사영 행렬에서 \\(P\\mapsto I-P\\)는 매끄럽고 역도 같은 공식이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt13.stasheff.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\mathbb RP^2\\)에서 \\(f(\\ell)=\\ell\\oplus\\mathbb Re_4\\) 및 \\(g(\\ell)=\\operatorname{span}(e_3,e_4)\\)를 \\(G_2(\\mathbb R^4)\\)로 정의한다. \\(\\ell\\subset\\mathbb R^3\\)이다. 두 당김 다발의 행렬식 선다발은 각각 무엇인가?",
    "why": "\\(f^*\\gamma=\\lambda\\oplus\\varepsilon^1\\)이고 \\(g^*\\gamma=\\varepsilon^2\\)이다. \\(\\lambda\\)는 비자명 표준 선다발이다.",
    "choices": [
      "\\((\\varepsilon^1,\\varepsilon^1)\\)",
      "\\((\\lambda,\\lambda)\\)",
      "\\((\\varepsilon^1,\\lambda)\\)",
      "\\((\\lambda,\\varepsilon^1)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt13.stasheff.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(L\\)을 \\(\\mathbb RP^2\\) 위의 표준 선다발이라 하고, \\(\\mathbb RP^1\\subset\\mathbb RP^2\\)는 표준 포함으로 잡는다. \\(L\\oplus L\\)은 어디에서 자명한가?",
    "why": "\\(H^*(\\mathbb RP^2;\\mathbb F_2)\\)의 표준 생성원을 \\(a\\)라 하면 \\(w(L\\oplus L)=(1+a)^2=1+a^2\\)이고 \\(a^2\\ne0\\)이다. 그러나 \\(\\mathbb RP^1\\) 위에서는 붙임 행렬 \\(-I_2\\)가 회전을 통해 항등행렬과 연결되므로 제한 다발은 자명하다.",
    "choices": [
      "두 공간 모두에서 자명하다.",
      "\\(\\mathbb RP^1\\) 위에서만 자명하다.",
      "\\(\\mathbb RP^2\\) 위에서만 자명하다.",
      "두 공간 모두에서 비자명하다."
    ],
    "answerIndex": 1
  },
  {
    "id": "dt13.stasheff.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^7=A\\oplus B\\)가 직교분해이고 \\(\\dim A=3\\)이다. \\(G_3(\\mathbb R^7)\\)에서 \\(V=U\\oplus W\\), \\(U\\subset A\\), \\(W\\subset B\\), \\(\\dim U=1\\), \\(\\dim W=2\\)인 부분다양체의 여차원을 구하라. 답은 정수로 입력하라.",
    "why": "부분다양체는 \\(G_1(A)\\times G_2(B)\\)이고 차원은 \\(2+4=6\\)이다. 전체 차원은 \\(12\\)이므로 여차원은 \\(6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dt13.stasheff.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb RP^3\\) 위에서 \\(E=L^{\\oplus 5}\\oplus\\varepsilon^2\\)라 하자. 여기서 \\(L\\)은 표준 선다발이고 \\(\\varepsilon^2\\)는 자명 선다발 두 개의 직합으로 본다. \\(\\bigwedge^2 E\\)를 서로 다른 두 직합 성분의 텐서곱으로 분해한다. 이 분해에서 \\(L\\) 인자가 정확히 하나 들어 있는 직합 성분의 수에서 \\(L\\) 인자가 하나도 없는 직합 성분의 수를 빼라. 답은 정수로 입력하라.",
    "why": "\\(L\\) 인자가 정확히 하나인 쌍은 \\(5\\cdot2=10\\)개이고, \\(L\\)이 없는 쌍은 두 자명 선다발을 고르는 한 가지뿐이다. 따라서 차이는 \\(10-1=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  }
]);
MA.challenge.assignTopics("ms",5,["dt13.stasheff.ch05"]);
MA.challenge.registerTopic("dt13.stasheff.ch06",[
  {
    "id": "dt13.stasheff.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "증가하는 피벗 지표 \\( (2,4,7) \\)를 갖는 Schubert 셀의 차원은? 마지막 비영 좌표를 피벗으로 하는 관례를 사용한다.",
    "why": "차원은 \\(\\sum_i(a_i-i)=1+2+4=7\\)이다.",
    "choices": [
      "\\(5\\)",
      "\\(6\\)",
      "\\(7\\)",
      "\\(9\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt13.stasheff.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G_2(\\mathbb R^5)\\)의 표준 Schubert 셀 중 열린 최대차원 셀의 피벗 지표는? 마지막 비영 좌표 관례를 사용한다.",
    "why": "각 지표를 가능한 최댓값으로 잡으면 \\((4,5)\\)이다.",
    "choices": [
      "\\((1,2)\\)",
      "\\((2,5)\\)",
      "\\((3,5)\\)",
      "\\((4,5)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt13.stasheff.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "마지막 비영 좌표 관례에서 피벗 \\((2,5)\\)인 셀의 폐포에 포함되지 않는 셀은?",
    "why": "폐포의 지표는 성분별로 원래 지표 이하이어야 한다. \\((3,4)\\)는 첫 조건을 위반한다.",
    "choices": [
      "\\((1,5)\\)",
      "\\((3,4)\\)",
      "\\((2,3)\\)",
      "\\((1,2)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt13.stasheff.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(G_3(\\mathbb R^6)\\)의 표준 Schubert 셀 총 개수를 구하라. 답은 정수로 입력하라.",
    "why": "피벗 세 개를 선택하므로 \\(\\binom63=20\\)이다.",
    "written": {
      "type": "integer",
      "expected": "20"
    }
  },
  {
    "id": "dt13.stasheff.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G_2(\\mathbb R^4)\\)의 서로 다른 Schubert 셀은 항상 서로 다른 차원을 갖는다.",
    "why": "마지막 비영 좌표 관례에서 \\((1,4)\\)와 \\((2,3)\\)은 모두 차원 2이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt13.stasheff.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 깃발 \\(F_j=\\mathbb R^j\\)에 대해 \\(G_2(\\mathbb R^6)\\)에서 \\(\\dim(V\\cap F_3)\\ge1\\)인 부분공간들의 집합을 생각하자. 그 집합의 최대차원 Schubert 셀 지표는? 마지막 비영 좌표 관례를 사용한다.",
    "why": "조건은 \\(a_1\\le3\\)과 동치이다. \\(a_2\\le6\\)이므로 최대 지표는 \\((3,6)\\)이고 차원은 6이다.",
    "choices": [
      "\\((3,6)\\)",
      "\\((4,5)\\)",
      "\\((2,6)\\)",
      "\\((3,5)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt13.stasheff.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^4=F_2\\oplus F_2^\\perp\\)에서 \\(F_2\\)는 표준 좌표 \\(2\\)-평면이다. \\(G_2(\\mathbb R^4)\\)의 Schubert 부분집합 \\(X=\\{V:\\dim(V\\cap F_2)\\ge1\\}\\)을 생각하자. \\(F_2\\) 근방에서 \\(V\\)를 \\(A:F_2\\to F_2^\\perp\\)의 그래프로 나타낼 때 옳은 것은?",
    "why": "그래프가 \\(F_2\\)와 만나는 차원은 \\(\\dim\\ker A\\)이므로 조건은 \\(\\det A=0\\)이다. 영행렬을 지나는 모든 랭크 \\(1\\) 직선은 이 집합에 있고, 그 접벡터는 전체 \\(2\\times2\\) 행렬 공간을 생성한다. 하지만 가역 행렬이 영행렬에 임의로 가까이 있어 집합은 영행렬 근방에서 열려 있지 않다. 따라서 영행렬에서 매끄러운 부분다양체가 아니다.",
    "choices": [
      "\\(\\operatorname{tr}A=0\\)이며 영행렬에서 매끄럽다.",
      "\\(\\det A=0\\)이며 영행렬에서 매끄럽다.",
      "\\(\\det A=0\\)이며 영행렬에서 매끄러운 부분다양체가 아니다.",
      "국소 조건은 \\(A=0\\)뿐이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "dt13.stasheff.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G_3(\\mathbb R^7)\\)에서 마지막 비영 좌표 피벗 지표가 \\((2,4,7)\\) 이하인 Schubert 셀들의 합집합의 Euler 표수를 구하라. 지표 비교는 성분별이다. 답은 정수로 입력하라.",
    "why": "차원은 \\(a+b+c-6\\)이다. \\(a=1\\)일 때 \\(b=2,3,4\\)의 교대합은 각각 1,0,1이고, \\(a=2\\)일 때 \\(b=3,4\\)의 교대합은 각각 0,-1이다. 합은 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "dt13.stasheff.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G_3(\\mathbb R^8)\\)의 Schubert 셀 중 여차원 4인 셀의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "여차원은 \\(3\\times5\\) 직사각형 안의 분할 크기이다. 4의 분할 중 길이 3 이하인 것은 \\((4),(3,1),(2,2),(2,1,1)\\) 네 개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("ms",6,["dt13.stasheff.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "dt13.stasheff.ch05.q01",
  "dt13.stasheff.ch05.q02",
  "dt13.stasheff.ch05.q03",
  "dt13.stasheff.ch05.q04",
  "dt13.stasheff.ch05.q05",
  "dt13.stasheff.ch05.q06",
  "dt13.stasheff.ch05.q07",
  "dt13.stasheff.ch05.q08",
  "dt13.stasheff.ch05.q09",
  "dt13.stasheff.ch06.q01",
  "dt13.stasheff.ch06.q02",
  "dt13.stasheff.ch06.q03",
  "dt13.stasheff.ch06.q04",
  "dt13.stasheff.ch06.q05",
  "dt13.stasheff.ch06.q06",
  "dt13.stasheff.ch06.q07",
  "dt13.stasheff.ch06.q08",
  "dt13.stasheff.ch06.q09"
] });
