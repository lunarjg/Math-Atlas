// Original bilingual chapter battles for gunning.
'use strict';
MA.challenge.registerTopic("sc01.gunning.ch03",[
  {
    "id": "sc01.gunning.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb C^3\\)에서 \\(z_3=z_1z_2\\)로 정의된 해석집합의 복소 차원은?",
    "why": "첫 두 좌표가 전역 좌표이므로 차원은 2이다.",
    "choices": [
      "1",
      "2",
      "3",
      "0"
    ],
    "answerIndex": 1
  },
  {
    "id": "sc01.gunning.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "축소 해석곡선 \\(xy=0\\)의 특이점 집합은?",
    "why": "기울기 \\((y,x)\\)는 원점에서만 사라지고 두 축은 원점에서 교차한다.",
    "choices": [
      "전체 곡선",
      "공집합",
      "원점",
      "한 좌표축"
    ],
    "answerIndex": 2
  },
  {
    "id": "sc01.gunning.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원점에서 \\(y^2=x^3\\)인 축소 곡선 germ의 접공간은?",
    "why": "정의 아이디얼의 생성원에 일차항이 없으므로 해석적 접공간은 전체 평면이다.",
    "choices": [
      "\\(x=0\\)",
      "\\(y=0\\)",
      "영공간",
      "\\(\\mathbb C^2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "sc01.gunning.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb C^5\\)에서 \\(z_1+z_2=z_3=0\\)인 선형 해석집합의 복소 여차원을 구하라. 답은 정수로 입력하라.",
    "why": "독립인 선형 조건이 두 개이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "sc01.gunning.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원점에서 \\(xy(x-y)=0\\)인 축소 곡선 germ의 기약 성분 수를 구하라. 답은 정수로 입력하라.",
    "why": "서로 다른 세 직선 germ이 기약 성분이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "sc01.gunning.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "축소 해석집합 \\(X=\\{xy=xz=0\\}\\subset\\mathbb C^3\\)에 대한 옳은 설명은?",
    "why": "\\(X\\)는 평면 \\(x=0\\)과 직선 \\(y=z=0\\)의 합집합이다. 성분 차원이 다르고 원점에서 접공간 차원은 3이다.",
    "choices": [
      "순수 차원이 아니며 원점은 특이점이다.",
      "순수 2차원이다.",
      "원점에서 매끄럽다.",
      "모든 점이 특이점이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "sc01.gunning.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매끄러운 해석곡선 \\(X=\\{(x,y)\\in\\mathbb C^2:x=y^3-y\\}\\)에서 \\(x\\)축으로의 사영을 생각하자. 임계값과 그 위의 섬유에 대한 옳은 설명은?",
    "why": "좌표 \\(y\\)에서 사영의 도함수 \\(3y^2-1\\)은 두 점에서 0이고, 두 점의 상은 서로 다르다. 이차 도함수 \\(6y\\)는 두 점에서 모두 영이 아니므로 해당 삼차방정식에는 이중근 하나와 단순근 하나가 있다.",
    "choices": [
      "임계값이 없고 모든 섬유는 세 점이다.",
      "임계값 두 개가 있고 각 임계값 위의 섬유는 두 점이다.",
      "두 임계점이 같은 임계값에 놓인다.",
      "각 임계값 위의 섬유는 삼중근 한 점뿐이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "sc01.gunning.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "축소 곡선 \\(y^2=x^5\\)의 원점 국소환을 \\(A\\), 극대 아이디얼을 \\(\\mathfrak m\\)이라 하자. \\(\\dim_{\\mathbb C} A/\\mathfrak m^3\\)을 구하라. 답은 정수로 입력하라.",
    "why": "삼차 이상 항은 사라지고 관계식은 \\(y^2=0\\)이 된다. 기저는 \\(1,x,y,x^2,xy\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "sc01.gunning.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C^2\\)의 닫힌 해석집합을 첫째 좌표로 사영하면 그 영상은 항상 닫힌 해석집합이다.",
    "why": "\\(xy=1\\)인 해석집합은 닫혀 있지만 그 영상은 \\(\\mathbb C\\setminus\\{0\\}\\)이므로 닫혀 있지 않다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("gunning",3,["sc01.gunning.ch03"]);
MA.challenge.registerTopic("sc01.gunning.ch04",[
  {
    "id": "sc01.gunning.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 정칙함수가 한 점에서 같은 germ을 갖는 것과 동치인 조건은?",
    "why": "정의에 따라 그 점의 어떤 공통 근방에서 일치해야 한다.",
    "choices": [
      "그 점의 값만 같다.",
      "절댓값만 같다.",
      "어떤 공통 근방에서 일치한다.",
      "정의역이 같다."
    ],
    "answerIndex": 2
  },
  {
    "id": "sc01.gunning.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 다양체 위에서 유한 랭크 자유 \\(\\mathcal O\\)-가군층에 반드시 성립하는 성질은?",
    "why": "정칙함수층은 Oka 정리에 의해 연접이며 유한 직합도 연접이다.",
    "choices": [
      "연접이다.",
      "모든 stalk이 유한 차원 복소 벡터공간이다.",
      "모든 제한 사상이 전사이다.",
      "모든 전역 단면이 상수이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "sc01.gunning.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb C\\) 위의 층 \\(\\mathcal O/(z-2)\\)의 지지는?",
    "why": "\\(z-2\\)는 2 이외의 점에서 가역 germ이고 2에서만 몫 stalk이 영이 아니다.",
    "choices": [
      "공집합",
      "\\(\\mathbb C\\)",
      "\\(\\{0\\}\\)",
      "\\(\\{2\\}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "sc01.gunning.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathcal O_{\\mathbb C,0}/(z^6)\\)의 복소 벡터공간 차원을 구하라. 답은 정수로 입력하라.",
    "why": "기저는 \\(1,z,\\ldots,z^5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "sc01.gunning.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(U=\\{z\\in\\mathbb C:\\operatorname{Re}(z^2)>0\\}\\)에서 국소상수 복소수값 함수의 층을 \\(\\mathcal F\\)라 하자. 전역 단면 공간 \\(\\mathcal F(U)\\)의 복소 차원을 구하라. 답은 정수로 입력하라.",
    "why": "\\(z=x+iy\\)로 쓰면 조건은 \\(x^2>y^2\\)이다. 열린 연결 성분 두 개마다 하나의 상수를 독립적으로 고를 수 있다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "sc01.gunning.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C^2\\) 위에서 \\(\\mathcal O^2\\to\\mathcal O\\), \\((a,b)\\mapsto xa+yb\\)의 핵과 영상은?",
    "why": "원점에서 \\(x,y\\)는 서로소이므로 관계는 \\((-y,x)\\)로 생성된다. 다른 점에서는 하나가 가역이므로 같은 결론이 성립한다. 영상은 원점의 아이디얼층이다.",
    "choices": [
      "\\(0,\\mathcal O\\)",
      "\\(\\mathcal O(-y,x),(x,y)\\)",
      "\\(\\mathcal O(x,y),\\mathcal O\\)",
      "\\(\\mathcal O^2,0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sc01.gunning.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathcal O_{\\mathbb C^2,0}\\)와 그 극대 아이디얼 \\(M=(x,y)\\)를 생각하자. \\(R\\)-가군 \\(M\\)에 대한 옳은 설명은?",
    "why": "분수체 위 랭크는 1이지만 \\(M/M^2\\)의 차원은 2이다. Nakayama 보조정리에 의해 최소 생성원은 두 개이므로 자유가군이 아니다.",
    "choices": [
      "랭크 2인 자유가군이다.",
      "랭크 1인 자유가군이다.",
      "랭크 1이지만 자유가군이 아니다.",
      "유한 생성이 아니다."
    ],
    "answerIndex": 2
  },
  {
    "id": "sc01.gunning.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb C\\{z\\}\\)에서 행렬 \\(\\begin{pmatrix}z^2&z\\\\0&z^3\\end{pmatrix}\\)이 정의하는 \\(R^2\\to R^2\\)의 여핵의 복소 차원을 구하라. 답은 정수로 입력하라.",
    "why": "DVR 위 Smith 표준형의 첫 불변인자는 \\(z\\), 행렬식은 \\(z^5\\)이므로 둘째는 \\(z^4\\)이다. 몫의 차원 합은 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "sc01.gunning.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결된 복소 다양체에서 연접 \\(\\mathcal O\\)-가군층의 모든 stalk이 영이 아니면 그 층은 국소 자유이다.",
    "why": "\\(\\mathbb C\\) 위의 \\(\\mathcal O\\oplus\\mathcal O/(z)\\)는 연접이고 모든 stalk이 영이 아니지만 원점에서 비영 torsion을 가지므로 자유가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("gunning",4,["sc01.gunning.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "sc01.gunning.ch03.q01",
  "sc01.gunning.ch03.q02",
  "sc01.gunning.ch03.q03",
  "sc01.gunning.ch03.q04",
  "sc01.gunning.ch03.q05",
  "sc01.gunning.ch03.q06",
  "sc01.gunning.ch03.q07",
  "sc01.gunning.ch03.q08",
  "sc01.gunning.ch03.q09",
  "sc01.gunning.ch04.q01",
  "sc01.gunning.ch04.q02",
  "sc01.gunning.ch04.q03",
  "sc01.gunning.ch04.q04",
  "sc01.gunning.ch04.q05",
  "sc01.gunning.ch04.q06",
  "sc01.gunning.ch04.q07",
  "sc01.gunning.ch04.q08",
  "sc01.gunning.ch04.q09"
] });
