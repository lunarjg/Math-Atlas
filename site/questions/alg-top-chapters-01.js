// Original bilingual Rotman chapter battles: simplicial and CW complexes.
'use strict';
MA.challenge.registerTopic("alg-top-rotman-01.ch07",[
  {
    "id": "alg-top-rotman-01.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "꼭짓점 집합이 \\(\\{a,b,c,d\\}\\)이고 극대 단체가 \\(\\{a,b,c\\}\\), \\(\\{b,c,d\\}\\)인 추상 단체 복합체를 생각하자. 다음 중 이 복합체에 속하지 않는 단체는?",
    "why": "추상 단체 복합체는 단체의 모든 부분집합을 포함해야 한다. 따라서 두 극대 단체의 모든 면이 포함되지만, \\(\\{a,d\\}\\)는 어느 극대 단체에도 포함되지 않는다.",
    "choices": [
      "\\(\\{a,c\\}\\)",
      "\\(\\{b,d\\}\\)",
      "\\(\\{a,d\\}\\)",
      "\\(\\{b,c\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "alg-top-rotman-01.ch07.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "4차원 단체의 경계 복합체에는 정확히 몇 개의 2차원 단체가 존재하는가?",
    "why": "4차원 단체에는 5개의 꼭짓점이 있다. 2차원 단체는 3개의 꼭짓점으로 결정되며 모두 경계에 속한다. 따라서 개수는 \\(\\binom{5}{3}=10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "alg-top-rotman-01.ch07.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단체 사상 \\(f:K\\to L\\)이 2차원 단체 \\([a,b,c]\\)의 꼭짓점을 각각 \\(u,u,v\\)로 보낸다. 여기서 \\(u\\ne v\\)이다. 기하학적 실현에서 이 단체의 상은 무엇인가?",
    "why": "단체 사상의 기하학적 실현은 각 단체 위에서 아핀 사상이다. 따라서 상은 서로 다른 상 꼭짓점들의 볼록껍질인 변 \\([u,v]\\)이다. 단체 사상은 단체의 차원을 감소시킬 수 있다.",
    "choices": [
      "2차원 단체",
      "변 \\([u,v]\\)",
      "꼭짓점 \\(u\\)",
      "공집합"
    ],
    "answerIndex": 1
  },
  {
    "id": "alg-top-rotman-01.ch07.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 유한 단체 복합체의 기하학적 실현이 위상동형이면 두 복합체의 꼭짓점 개수도 반드시 같다.",
    "why": "반례로 하나의 변으로 이루어진 복합체와 그 변을 중점에서 두 변으로 세분한 복합체를 생각하자. 두 기하학적 실현은 모두 닫힌 구간과 위상동형이지만 꼭짓점 개수는 각각 2개와 3개이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "alg-top-rotman-01.ch07.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단체 사슬 복합체에서 방향이 주어진 2차원 단체 \\([a,b,c]\\)의 경계는 무엇인가?",
    "why": "단체 경계 연산자는 각 꼭짓점을 순서대로 제거하고 교대 부호를 부여한다. 따라서 \\(\\partial[a,b,c]=[b,c]-[a,c]+[a,b]\\)이다.",
    "choices": [
      "\\([b,c]+[a,c]+[a,b]\\)",
      "\\([b,c]-[a,c]+[a,b]\\)",
      "\\([a,b]-[b,c]+[a,c]\\)",
      "\\([a]+[b]+[c]\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "alg-top-rotman-01.ch07.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "어떤 유한 연결 2차원 단체 복합체 \\(K\\)에는 꼭짓점 8개, 변 21개, 2차원 단체 12개가 있다. 또한 \\(H_2(K;\\mathbb Z)\\cong\\mathbb Z^2\\)이다. \\(H_1(K;\\mathbb Z)\\)의 자유 부분의 랭크는 얼마인가?",
    "why": "단체 개수로 계산한 오일러 특성은 \\(\\chi(K)=8-21+12=-1\\)이다. 연결성이 있으므로 \\(\\beta_0=1\\)이고, 가정에 의해 \\(\\beta_2=2\\)이다. 오일러-푸앵카레 공식 \\(-1=1-\\beta_1+2\\)에서 \\(\\beta_1=4\\)를 얻는다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "alg-top-rotman-01.ch07.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 개의 3차원 단체의 경계 복합체를 각각 \\(K_1,K_2\\)라 하자. 두 복합체를 하나의 공통 변과 그 두 꼭짓점을 따라 붙여 \\(K\\)를 만든다. 그 외에는 단체를 공유하지 않는다. \\((H_1(K;\\mathbb Z),H_2(K;\\mathbb Z))\\)는 무엇인가?",
    "why": "각 경계 복합체의 실현은 2차원 구면이다. 교집합은 하나의 닫힌 변이므로 축약 가능하다. 축소 호몰로지의 Mayer–Vietoris 완전열에 의해 양의 차수에서 합집합의 호몰로지는 두 구면의 호몰로지의 직합이다. 따라서 \\(H_1(K)=0\\), \\(H_2(K)=\\mathbb Z^2\\)이다.",
    "choices": [
      "\\((\\mathbb Z,\\mathbb Z)\\)",
      "\\((0,\\mathbb Z)\\)",
      "\\((0,\\mathbb Z^2)\\)",
      "\\((\\mathbb Z^2,0)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "alg-top-rotman-01.ch07.q08",
    "language": "ko",
    "difficulty": 2,
    "prompt": "하나의 닫힌 2차원 단체와 그 모든 면으로 이루어진 복합체를 무게중심 세분한다. 세분된 복합체의 변은 정확히 몇 개인가?",
    "why": "무게중심 세분의 변은 원래 복합체의 공집합이 아닌 두 면 사이의 엄격한 포함관계에 대응한다. 꼭짓점과 변 사이에 6개, 꼭짓점과 2차원 단체 사이에 3개, 변과 2차원 단체 사이에 3개의 포함관계가 있다. 따라서 총 \\(6+3+3=12\\)개의 변이 생긴다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "alg-top-rotman-01.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 단체 복합체 \\(K\\)의 기하학적 실현이 연결 닫힌 가향 2차원 다양체이다. \\(K\\)에는 꼭짓점 12개와 변 42개가 있다. 다음 중 이 다양체의 위상형으로 반드시 옳은 것은?",
    "why": "닫힌 삼각분할 곡면에서 각 변은 정확히 두 삼각형에 속하므로 \\(3f_2=2f_1=84\\)이다. 따라서 \\(f_2=28\\)이고 \\(\\chi=12-42+28=-2\\)이다. 연결 닫힌 가향 곡면의 분류 정리에 의해 \\(\\chi=2-2g\\)이므로 \\(g=2\\)이다.",
    "choices": [
      "2차원 구면",
      "토러스",
      "종수 2인 가향 닫힌 곡면",
      "클라인 병"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("rotman",7,["alg-top-rotman-01.ch07"]);
MA.challenge.registerTopic("alg-top-rotman-01.ch08",[
  {
    "id": "alg-top-rotman-01.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "하나의 0차원 셀과 하나의 1차원 셀로 이루어진 CW 복합체에서 1차원 셀의 양 끝점을 모두 유일한 0차원 셀에 붙인다. 얻어지는 공간은 무엇인가?",
    "why": "이 구성은 닫힌 구간의 양 끝점을 서로 동일시하는 몫공간이다. 따라서 \\([0,1]/(0\\sim1)\\cong S^1\\)이다.",
    "choices": [
      "닫힌 구간",
      "원",
      "2차원 구면",
      "두 점으로 이루어진 이산 공간"
    ],
    "answerIndex": 1
  },
  {
    "id": "alg-top-rotman-01.ch08.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 CW 복합체 \\(X\\)에는 0차원 셀 3개, 1차원 셀 5개, 2차원 셀 4개, 3차원 셀 1개가 있고 그 이상의 셀은 없다. \\(\\chi(X)\\)를 구하여라.",
    "why": "유한 CW 복합체의 오일러 특성은 차원별 셀 개수의 교대합이다. 따라서 \\(\\chi(X)=3-5+4-1=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "alg-top-rotman-01.ch08.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "CW 복합체 \\(X\\)의 몫공간 \\(X^2/X^1\\)의 위상형을 결정하기에 충분한 정보는? \\(X^2\\)에는 유한 개의 셀이 있고 2차원 셀이 적어도 하나 있다.",
    "why": "1차원 골격 전체를 한 점으로 축약하면 각 2차원 셀의 경계가 한 점으로 보내진다. 따라서 각 셀은 \\(D^2/S^1\\cong S^2\\)를 만들고, 몫공간은 이 구면들의 쐐기합이다. 필요한 정보는 2차원 셀의 개수뿐이다.",
    "choices": [
      "0차원 셀의 개수",
      "1차원 셀의 붙임사상",
      "2차원 셀의 개수",
      "모든 2차원 셀의 붙임사상이 영호모토픽인지 여부"
    ],
    "answerIndex": 2
  },
  {
    "id": "alg-top-rotman-01.ch08.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 CW 복합체에 1차원 셀이 하나도 없으면 그 공간은 단일 연결이다.",
    "why": "셀룰러 근사 정리에 의해 0차원 셀을 기점으로 하여 그 점을 고정하면 모든 루프는 1차원 골격 안의 루프와 호모토픽이다. 1차원 셀이 없으면 이 골격은 이산적인 0차원 골격이므로 그 루프는 상수이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "alg-top-rotman-01.ch08.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "CW 복합체 \\(X\\)가 하나의 0차원 셀과 세 개의 2차원 셀로만 이루어져 있다. \\(H_2(X;\\mathbb Z)\\)는 무엇인가?",
    "why": "모든 2차원 셀의 경계는 유일한 0차원 셀에 붙는다. 셀룰러 사슬군은 \\(C_2=\\mathbb Z^3\\), \\(C_1=C_3=0\\)이다. 따라서 \\(H_2=\\ker\\partial_2/\\operatorname{im}\\partial_3=\\mathbb Z^3\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z^3\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "alg-top-rotman-01.ch08.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원 \\(S^1\\)에 차수가 각각 18과 30인 두 붙임사상을 사용하여 두 개의 2차원 셀을 붙인 CW 복합체 \\(X\\)를 생각하자. \\(H_1(X;\\mathbb Z)\\)의 원소 개수를 구하여라.",
    "why": "셀룰러 경계사상은 \\(\\partial_2:\\mathbb Z^2\\to\\mathbb Z\\), \\((a,b)\\mapsto18a+30b\\)이다. 그 상은 \\(\\gcd(18,30)\\mathbb Z=6\\mathbb Z\\)이다. 또한 \\(\\partial_1=0\\)이므로 \\(H_1(X)\\cong\\mathbb Z/6\\mathbb Z\\)이고 원소 개수는 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "alg-top-rotman-01.ch08.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "하나의 0차원 셀과 두 개의 1차원 셀 \\(a,b\\)를 갖는 CW 복합체에 하나의 2차원 셀을 붙인다. 다음 중 결과 공간의 기본군이 \\(\\mathbb Z^2\\)가 되는 붙임 단어는?",
    "why": "van Kampen 정리에 의해 기본군은 \\(\\langle a,b\\mid w\\rangle\\)이다. 교환자 \\(aba^{-1}b^{-1}\\)를 관계로 부과하면 두 생성원이 가환하므로 기본군은 \\(\\mathbb Z^2\\)가 된다. 다른 보기의 관계는 각각 아벨화에서 비자명한 관계를 부과하여 아벨화의 자유 계수를 1로 감소시킨다.",
    "choices": [
      "\\(a^2b^2\\)",
      "\\(aba^{-1}b^{-1}\\)",
      "\\(ab\\)",
      "\\(aba^{-1}b\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "alg-top-rotman-01.ch08.q08",
    "language": "ko",
    "difficulty": 2,
    "prompt": "하나의 1차원 셀을 가진 원 \\(X^1=S^1\\)에 차수가 각각 2와 3인 사상으로 두 2차원 셀을 붙인다. 이어서 3차원 셀 하나를 붙였을 때, 그 셀룰러 경계의 두 2차원 셀에 대한 계수가 같은 방향 선택에 대해 각각 \\(6\\)과 \\(k\\)이다. \\(k\\)를 구하여라.",
    "why": "셀룰러 경계에서 \\(\\partial_2\\partial_3=0\\)이다. \\(\\partial_2(a,b)=2a+3b\\), \\(\\partial_3(1)=(6,k)\\)이므로 \\(12+3k=0\\)이고 \\(k=-4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-4"
    }
  },
  {
    "id": "alg-top-rotman-01.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결된 2차원 CW 복합체 \\(X\\)가 하나의 0차원 셀, 하나의 1차원 셀, 두 개의 2차원 셀을 갖는다. \\(X\\)가 단일 연결이라고 가정한다. 다음 중 반드시 성립하는 것은?",
    "why": "두 2차원 셀의 붙임사상 차수를 \\(m,n\\)이라 하면 기본군은 \\(\\mathbb Z/\\gcd(m,n)\\mathbb Z\\)이다. 단일 연결성이 있으므로 \\(\\gcd(m,n)=1\\)이고 셀룰러 경계사상 \\(\\mathbb Z^2\\to\\mathbb Z\\)는 전사이다. 그 핵은 \\(\\mathbb Z\\)와 동형이므로 \\(H_2(X)\\cong\\mathbb Z\\)이다. Hurewicz 정리로 \\(H_2(X)\\)의 생성원을 나타내는 사상 \\(S^2\\to X\\)를 선택할 수 있다. 이 사상은 모든 차수에서 호몰로지 동형을 유도한다. 두 공간이 단일 연결 CW 복합체이므로 호몰로지 Whitehead 정리에 의해 호모토피 동치이다.",
    "choices": [
      "\\(X\\)는 축약 가능하다.",
      "\\(X\\)는 \\(S^2\\)와 호모토피 동치이다.",
      "\\(X\\)는 \\(S^2\\vee S^2\\)와 호모토피 동치이다.",
      "\\(H_2(X;\\mathbb Z)\\cong\\mathbb Z/2\\mathbb Z\\)이다."
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("rotman",8,["alg-top-rotman-01.ch08"]);
