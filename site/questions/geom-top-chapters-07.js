// Original bilingual chapter battles for rourke-sanderson.
'use strict';
MA.challenge.registerTopic("gt07.rourke.ch03",[
  {
    "id": "gt07.rourke.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "차원 \\(n\\ge2\\)인 PL 다양체 내부의 한 점의 정칙 근방은 무엇인가?",
    "why": "점을 꼭짓점으로 하는 적절한 삼각분할에서 링크는 PL \\((n-1)\\)-구면이다. 닫힌 별은 그 링크의 원뿔이므로 닫힌 PL 공이다.",
    "choices": [
      "구면",
      "닫힌 PL 공",
      "열린 공",
      "원환면"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt07.rourke.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 단체복합체의 기본 붕괴(elementary collapse)에서 반드시 보존되는 것은?",
    "why": "자유 면과 그 유일한 상위 단체를 제거하면 강한 변형 수축을 얻는다.",
    "choices": [
      "단체 수",
      "경계 성분 수",
      "호모토피 유형",
      "최대 단체 차원"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt07.rourke.ch03.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정점 8개와 변 11개인 연결 그래프의 정칙 근방의 오일러 지표를 구하라. 답은 정수로 입력하라.",
    "why": "근방은 그래프로 collapse하므로 \\(8-11=-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "gt07.rourke.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 방향가능 PL 3차원 다양체 내부에 매장된 원의 정칙 근방 경계의 첫째 베티 수를 구하라. 답은 정수로 입력하라.",
    "why": "근방은 방향가능 원판 다발인 솔리드 토러스이고 경계는 토러스이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "gt07.rourke.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "PL 3차원 다양체 내부에 매장된 유한 나무의 정칙 근방은?",
    "why": "나무는 점으로 collapse하고 정칙 근방의 collapse 불변성에 의해 3차원 공을 얻는다.",
    "choices": [
      "3차원 공",
      "솔리드 토러스",
      "두 공의 분리합",
      "구면과 구간의 곱"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt07.rourke.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "방향가능 PL 3차원 다양체 내부의 연결 그래프의 정칙 근방 경계가 종수 4인 닫힌 곡면이다. 그래프의 정점이 7개이면 변은 몇 개인가?",
    "why": "최대 나무의 근방은 공이고 남은 각 변은 1-핸들을 하나 추가한다. 따라서 \\(E-7+1=4\\)이다.",
    "choices": [
      "7",
      "9",
      "11",
      "10"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt07.rourke.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "비가향 PL \\(3\\)차원 다양체 내부의 PL 매장 원 \\(K\\)를 한 바퀴 돌면 주변 다양체의 국소 방향이 뒤집힌다. \\(K\\)의 정칙 근방 경계는 어떤 곡면인가?",
    "why": "원 \\(K\\)의 접방향은 가향이므로 주변 방향의 반전은 법 원판 다발의 방향 반전을 뜻한다. 경계는 원의 방향 반전 사상의 매핑 토러스이며, 이는 Klein 병이다.",
    "choices": [
      "토러스",
      "Klein 병",
      "구면",
      "실사영평면"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt07.rourke.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "방향가능 PL 3차원 다양체 내부에 서로소인 두 연결 그래프가 있다. 첫 그래프의 순환 랭크는 2, 둘째는 3이다. 두 그래프를 잇는 변을 각 변의 내부가 기존 그래프 및 다른 새 변의 내부와 만나지 않게 3개 추가한다. 새 그래프의 정칙 근방 경계의 오일러 지표를 구하라. 답은 정수로 입력하라.",
    "why": "첫 연결 변은 성분만 합치고 나머지 두 변은 순환을 추가한다. 종수는 \\(2+3+2=7\\)이고 경계 지표는 \\(2-14=-12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-12"
    }
  },
  {
    "id": "gt07.rourke.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 PL 복합체가 수축가능하면 그 주어진 삼각분할은 반드시 기본 collapse만으로 한 정점에 도달한다.",
    "why": "거짓이다. 자유 변이 없는 표준 dunce hat의 삼각분할은 수축가능하지만 첫 기본 collapse조차 불가능하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("rourke-sanderson",3,["gt07.rourke.ch03"]);
MA.challenge.registerTopic("gt07.rourke.ch04",[
  {
    "id": "gt07.rourke.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "쌍 \\((X,A)\\)에서 \\((Y,B)\\)로 가는 PL 동형의 조건은?",
    "why": "전체 공간의 PL 동형이 지정된 부분공간을 정확히 대응시켜야 한다.",
    "choices": [
      "\\(f(A)=B\\)",
      "\\(f(A)\\)가 \\(B\\)와 서로소",
      "\\(f(X)=B\\)",
      "부분공간의 차원만 동일"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt07.rourke.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "주변 아이소토피로 대응되는 두 부분다면체에 대해 반드시 성립하는 것은?",
    "why": "끝 시각의 주변 동형을 여공간에 제한하면 동형을 얻는다.",
    "choices": [
      "점별로 같다",
      "삼각분할이 같다",
      "여공간이 동형이다",
      "모든 점이 고정된다"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt07.rourke.ch04.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "원 네 개의 쐐기합 \\(X\\)에서 쐐기점 \\(v\\)가 아닌 서로 다른 두 점 \\(p,q\\)를 같은 원에서 고른다. \\(X\\setminus\\{v,p,q\\}\\)의 연결성분은 몇 개인가? 답은 정수로 입력하라.",
    "why": "\\(v\\)를 제거하면 열린 구간 네 개가 생긴다. 그중 하나에서 서로 다른 두 점을 제거하면 해당 구간이 세 구간으로 나뉘므로 전체 성분 수는 \\(3+3=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "gt07.rourke.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "구면에 서로소인 PL 단순 닫힌 곡선 4개가 있다. 그 합집합의 여공간 성분 수를 구하라. 답은 정수로 입력하라.",
    "why": "곡선을 하나씩 따라 자른다. 각 곡선은 자신이 놓인 종수 0 영역을 두 부분으로 가르므로 성분이 하나씩 늘어나 모두 다섯 개이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "gt07.rourke.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 구간의 양 끝점을 고정하는 주변 아이소토피가 보존하는 것은?",
    "why": "끝점을 고정하는 구간 동형은 증가함수이므로 순서를 보존한다.",
    "choices": [
      "점 사이 거리",
      "중점의 위치",
      "모든 내부 점의 위치",
      "내부 점들의 순서"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt07.rourke.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "2차원 구면 위에 서로소인 세 PL 원이 있다. 배치 A의 여공간 성분 인접 그래프는 길이 3의 경로이고 배치 B의 것은 세 잎을 가진 별이다. 각 그래프의 변은 원 하나에 대응한다. 옳은 것은?",
    "why": "추상 합집합은 둘 다 세 원이지만 쌍의 동형은 인접 그래프 동형을 유도한다. 두 그래프의 최대 차수가 다르다.",
    "choices": [
      "주변 아이소토피가 존재한다",
      "추상 동형이지만 쌍의 동형은 없다",
      "추상 동형도 없다",
      "여공간 성분 수가 다르다"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt07.rourke.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 PL 2차원 원판의 경계 위 네 점을 순환 순서대로 \\(a,b,c,d\\)라 하자. 원판 내부에서 서로소인 두 호가 각각 \\(a,b\\)와 \\(c,d\\)를 잇는다. 경계를 점별 고정하는 주변 아이소토피의 끝에서 두 호가 각각 \\(a,d\\)와 \\(b,c\\)를 잇는 배치가 될 수 있는가?",
    "why": "두 배치 모두 실현 가능하지만 끝점을 고정하면 각 연결 성분의 끝점 쌍도 보존된다.",
    "choices": [
      "가능하다. 두 합집합은 추상 동형이다.",
      "가능하다. 두 배치 모두 여공간 성분이 세 개이다.",
      "불가능하다. 끝점의 짝짓기가 보존된다.",
      "불가능하다. 두 번째 배치는 실현 불가능하다."
    ],
    "answerIndex": 2
  },
  {
    "id": "gt07.rourke.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 방향가능 종수 3 곡면에서 서로소인 두 비분리 PL 단순 닫힌 곡선을 따라 자른 결과가 연결되어 있다. 절단 곡면의 첫째 정수 호몰로지의 랭크를 구하라.",
    "why": "절단은 오일러 지표 \\(-4\\)를 보존하고 경계 성분 4개를 만든다. 연결 경계 곡면은 둘째 호몰로지가 0이므로 \\(b_1=1-(-4)=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "gt07.rourke.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "같은 방향가능 PL 3차원 구면에 매장된 두 PL 원의 정칙 근방이 추상적으로 PL 동형이면 두 원은 반드시 주변 아이소토픽이다.",
    "why": "거짓이다. 자명한 매듭과 세잎매듭의 근방은 모두 솔리드 토러스이지만 여공간 기본군은 각각 가환군과 비가환군이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("rourke-sanderson",4,["gt07.rourke.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt07.rourke.ch03.q01",
  "gt07.rourke.ch03.q02",
  "gt07.rourke.ch03.q03",
  "gt07.rourke.ch03.q04",
  "gt07.rourke.ch03.q05",
  "gt07.rourke.ch03.q06",
  "gt07.rourke.ch03.q07",
  "gt07.rourke.ch03.q08",
  "gt07.rourke.ch03.q09",
  "gt07.rourke.ch04.q01",
  "gt07.rourke.ch04.q02",
  "gt07.rourke.ch04.q03",
  "gt07.rourke.ch04.q04",
  "gt07.rourke.ch04.q05",
  "gt07.rourke.ch04.q06",
  "gt07.rourke.ch04.q07",
  "gt07.rourke.ch04.q08",
  "gt07.rourke.ch04.q09"
] });
