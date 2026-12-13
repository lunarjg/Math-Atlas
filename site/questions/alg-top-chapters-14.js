// Original bilingual chapter battles for dk.
'use strict';
MA.challenge.registerTopic("at14.dk.ch10",[
  {
    "id": "at14.dk.ch10.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유리수 계수 Serre 호몰로지 스펙트럴 수열에서 밑공간이 \\(S^2\\), 섬유가 \\(S^3\\)이다. 전체공간의 5차 Betti 수는?",
    "why": "\\((2,3)\\) 항은 들어오거나 나가는 가능한 비영 미분이 없어 살아남는다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 1
  },
  {
    "id": "at14.dk.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "아벨군 \\(H\\)의 여과 \\(0\\subset F_0H\\subset H\\)에서 두 연속 몫 \\(F_0H/0\\)과 \\(H/F_0H\\)가 모두 \\(\\mathbb Z/2\\)이다. 가능한 \\(H\\)는?",
    "why": "위수 4인 두 아벨군 모두 이런 여과를 가진다. \\(\\mathbb Z/4\\)에서는 위수 2인 부분군을, \\((\\mathbb Z/2)^2\\)에서는 한 인자를 \\(F_0H\\)로 잡는다.",
    "choices": [
      "\\(\\mathbb Z/4\\)만",
      "\\((\\mathbb Z/2)^2\\)만",
      "둘 다 가능",
      "둘 다 불가능"
    ],
    "answerIndex": 2
  },
  {
    "id": "at14.dk.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유리수 계수의 제1사분면 호몰로지 스펙트럴 수열에서 총차수 2인 \\(E^2\\) 항이 \\(E^2_{0,2}\\cong\\mathbb Q^4\\) 하나뿐이다. \\(d_2:E^2_{2,1}\\to E^2_{0,2}\\)의 랭크가 3이면 \\(\\dim_{\\mathbb Q}E^3_{0,2}\\)는? 정수로 입력하시오.",
    "why": "\\((0,2)\\)에서 나가는 \\(d_2\\)는 공역의 가로 차수가 음수라 0이다. 따라서 \\(E^3_{0,2}\\)는 4차원 공간을 들어오는 미분의 3차원 상으로 나눈 것이므로 차원은 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "at14.dk.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 여과를 가진 사슬복합체 사이의 여과 보존 사상이 \\(E^2\\)에서 동형이다. 무엇이 보장되는가?",
    "why": "후속 페이지에서도 동형이며 유한 여과에 대한 짧은 완전열의 귀납으로 호몰로지 동형을 얻는다.",
    "choices": [
      "호몰로지 동형",
      "사슬군별 동형",
      "여과 단계별 사슬군 동형",
      "사슬 미분이 모두 0"
    ],
    "answerIndex": 0
  },
  {
    "id": "at14.dk.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "제1사분면 호몰로지 스펙트럴 수열에서는 \\(d_3:E^3_{2,1}\\to E^3_{0,3}\\)가 비영일 수 있다.",
    "why": "호몰로지 \\(d_3\\)의 이중차수는 \\((-3,2)\\)이다. \\((2,1)\\)에서 나가는 \\(d_3\\)의 위치는 \\((-1,3)\\)이고 제1사분면 밖이므로 미분은 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "at14.dk.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "섬유화 \\(S^1\\to E\\to S^2\\)의 정수 호몰로지 Serre 수열에서 \\(H_1(E)=\\mathbb Z/5\\)이다. 가능한 transgression \\(d_2:E^2_{2,0}\\to E^2_{0,1}\\)은?",
    "why": "유일한 1차 항의 몫이 5차 순환군이므로 정수 사이의 미분은 절댓값 5인 곱셈이다.",
    "choices": [
      "0",
      "\\(\\pm1\\)",
      "\\(\\pm25\\)",
      "\\(\\pm5\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at14.dk.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "섬유화 \\(T^2\\to E\\to S^2\\)의 유리수 계수 코호몰로지 Serre 스펙트럴 수열에서 \\(d_2:E_2^{0,1}\\to E_2^{2,0}\\)가 전사이다. \\(b_2(E)\\)는? 정수로 입력하시오.",
    "why": "기저를 \\(a,b\\)로 잡아 \\(d_2a=u,d_2b=0\\)으로 두면 \\(d_2(ab)=ub\\ne0\\)이다. 총차수 2의 두 항이 모두 사라진다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "at14.dk.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S^2\\) 위의 두 원다발 사이에 밑공간 항등사상을 덮는 다발 사상이 있고 섬유에서 차수 3이다. 정수 호몰로지 transgression이 정의역 다발에서는 \\(m\\)배, 공역 다발에서는 \\(n\\)배라면 필요한 관계는?",
    "why": "자연성 사각형에서 정의역 밑공간 항은 항등, 공역 섬유 항은 3배이므로 \\(n=3m\\)이다.",
    "choices": [
      "\\(m=3n\\)",
      "\\(n=3m\\)",
      "\\(n=m+3\\)",
      "\\(mn=3\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at14.dk.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S^1\\) 위의 \\(T^2\\) 다발의 모노드로미가 \\(H_1(T^2;\\mathbb Q)\\)에서 \\(\\mathrm{diag}(-1,1)\\)이다. 전체공간의 총 유리수 Betti 수는? 정수로 입력하시오.",
    "why": "섬유의 0,1,2차에서 불변공간 차원은 1,1,0이다. 원 위의 국소계수 호몰로지 0차와 1차는 각각 여핵과 핵이며 차원이 같다. 미분은 없으므로 합은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("dk",10,["at14.dk.ch10"]);
MA.challenge.registerTopic("at14.dk.ch11",[
  {
    "id": "at14.dk.ch11.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 그래프에서 끝점 차수가 1인 간선과 그 끝점을 제거한다. 이 연산은?",
    "why": "끝점은 간선의 자유 면이므로 기본 수축이다.",
    "choices": [
      "기본 수축",
      "기본 팽창",
      "일반적으로 호모토피 유형 변경",
      "항상 연결성 파괴"
    ],
    "answerIndex": 0
  },
  {
    "id": "at14.dk.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정점 8개인 유한 나무를 한 정점으로 기본 수축하는 데 필요한 수축 횟수는? 정수로 입력하시오.",
    "why": "각 수축은 정점 하나와 간선 하나를 제거한다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "at14.dk.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 연결 CW 복합체 사이의 호모토피 동치 \\(f:X\\to Y\\)에서 Whitehead torsion은 어느 군의 원소인가?",
    "why": "공역 기본군의 군환 K1을 자명한 단원들로 나눈 Whitehead 군에 속한다.",
    "choices": [
      "\\(H_1(Y;\\mathbb Z)\\)",
      "\\(\\pi_2(Y)\\)",
      "\\(\\mathrm{Wh}(\\pi_1Y)\\)",
      "\\(H^2(X;\\mathbb Z)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at14.dk.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결일 필요가 없는 유한 CW 복합체에서 기본 수축을 한 번 하면 오일러 특성은 변하지 않는다.",
    "why": "기본 수축은 차원이 하나 차이 나는 셀 두 개를 제거한다. 오일러 특성의 교대합에서 두 기여가 상쇄된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at14.dk.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "수축 가능한 유한 단체 복합체 \\(X\\)가 자유 면을 하나도 갖지 않고 한 점도 아니다. 첫 기본 수축 가능 여부와 점과의 단순 호모토피 동치 여부는?",
    "why": "자유 면이 없어 기본 수축을 시작할 수 없다. 반면 수축 가능하므로 기본군이 자명하고, 자명군의 Whitehead 군이 0이므로 점으로 가는 호모토피 동치는 단순하다. 던스 모자의 삼각분할이 이런 예이다.",
    "choices": [
      "첫 수축 가능, 점과 단순 호모토피 동치",
      "첫 수축 가능, 점과 단순 호모토피 동치 아님",
      "첫 수축 불가능, 점과 단순 호모토피 동치 아님",
      "첫 수축 불가능, 점과 단순 호모토피 동치"
    ],
    "answerIndex": 3
  },
  {
    "id": "at14.dk.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 연결 CW 복합체의 호모토피 동치 \\(f:X\\to Y\\), \\(g:Y\\to Z\\)에 대해 \\(\\tau(f)=a\\), \\(\\tau(g)=-g_*a\\)이다. 무엇이 성립하는가?",
    "why": "합성 공식으로 합성의 torsion은 0이다. 개별 torsion의 소멸은 필요하지 않다.",
    "choices": [
      "두 사상 모두 반드시 단순하다",
      "합성은 단순하다",
      "합성은 호모토피 동치가 아니다",
      "반드시 a=0이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "at14.dk.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 연결 CW 쌍 \\((Y,X)\\)에서 \\(X\\)에 상대 2-셀 3개, 상대 3-셀 3개만 붙였다. 포함이 호모토피 동치이고 상대 보편덮개 경계행렬이 \\(A\\)이다. 증대 사상을 각 성분에 적용하여 얻는 정수 행렬의 행렬식 절댓값은? 정수로 입력하시오.",
    "why": "상대 보편피복 사슬복합체는 비순환이고 2차와 3차에만 사슬군이 있으므로 \\(A\\)는 가역이다. 증대 사상 \\(\\mathbb Z[\\pi_1Y]\\to\\mathbb Z\\)은 환 준동형이므로 정수 행렬의 행렬식은 \\(\\pm1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "at14.dk.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 연결 CW 복합체의 포함 \\(X\\hookrightarrow Y\\)가 기본군 동형과 정수 호몰로지 동형을 유도한다. 호모토피 동치를 보장하기 위해 추가로 충분한 조건은?",
    "why": "보편덮개 사이의 호몰로지 동형은 단일연결 공간에 대한 Whitehead 정리로 호모토피 동치를 주며 원래 사상도 약한 동치가 된다.",
    "choices": [
      "보편덮개에서 호몰로지 동형",
      "Euler 지표 일치",
      "같은 수의 정점",
      "기본군의 아벨화 일치"
    ],
    "answerIndex": 0
  },
  {
    "id": "at14.dk.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 연결 CW 복합체 \\(X\\)의 Whitehead 군이 \\(\\mathbb Z\\)라고 하자. 자기 호모토피 동치 \\(f\\)가 이 군에 -1배로 작용하고 \\(\\tau(f)=7\\)이다. \\(\\tau(f^5)\\)를 정수로 구하라.",
    "why": "합성 공식으로 \\(\\tau(f^5)=\\sum_{j=0}^{4} f_*^j\\tau(f)=7-7+7-7+7=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  }
]);
MA.challenge.assignTopics("dk",11,["at14.dk.ch11"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at14.dk.ch10.q01",
  "at14.dk.ch10.q02",
  "at14.dk.ch10.q03",
  "at14.dk.ch10.q04",
  "at14.dk.ch10.q05",
  "at14.dk.ch10.q06",
  "at14.dk.ch10.q07",
  "at14.dk.ch10.q08",
  "at14.dk.ch10.q09",
  "at14.dk.ch11.q01",
  "at14.dk.ch11.q02",
  "at14.dk.ch11.q03",
  "at14.dk.ch11.q04",
  "at14.dk.ch11.q05",
  "at14.dk.ch11.q06",
  "at14.dk.ch11.q07",
  "at14.dk.ch11.q08",
  "at14.dk.ch11.q09"
] });
