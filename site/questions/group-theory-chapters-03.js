// Original bilingual chapter battles for loh.
'use strict';
MA.challenge.registerTopic("gp03.loh.ch05",[
  {
    "id": "gp03.loh.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 거리의 \\(\\mathbb Z\\)에서 \\(f(n)=3n\\)의 상에 대한 최소 조밀성 반경은?",
    "why": "모든 정수는 3의 배수에서 거리 1 이내이고 1은 상에 없다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 1
  },
  {
    "id": "gp03.loh.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "거리공간 \\(X\\)에서 \\(d(x,f(x))\\le 4\\)인 자기 사상에 항상 성립하는 것은?",
    "why": "삼각부등식과 역삼각부등식으로 거리 차이는 최대 8이다.",
    "choices": [
      "\\(f\\)는 단사",
      "\\(f\\)는 전사",
      "\\(|d(f(x),f(y))-d(x,y)|\\le8\\)",
      "\\(f\\)는 등거리"
    ],
    "answerIndex": 2
  },
  {
    "id": "gp03.loh.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 생성군의 유한 지표 부분군에 대한 옳은 명제는?",
    "why": "Schreier 생성원과 유한 잉여류 대표를 사용하면 포함 사상은 단어 거리에서 준등거리이다.",
    "choices": [
      "포함 사상은 준등거리이다.",
      "부분군은 반드시 정규이다.",
      "부분군은 반드시 유한이다.",
      "포함 사상은 항상 등거리이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "gp03.loh.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z\\)의 생성집합 \\(\\{\\pm1,\\pm4\\}\\)에 대한 \\(-19\\)의 단어 길이는? 답은 정수로 입력하라.",
    "why": "\\(-19=-4-4-4-4-4+1\\). 네 항 이하는 절댓값 최대 16이고, 다섯 항은 모두 크기 4이면 4의 배수, 아니면 절댓값 최대 17이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "gp03.loh.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 유한 거리공간 중 공집합이 아닌 두 공간은 서로 준등거리이다.",
    "why": "상수 사상을 택하고 두 공간의 지름 이상인 가법 상수를 사용하면 된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gp03.loh.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H=\\langle a\\rangle\\)를 \\(G=\\langle a,t\\mid tat^{-1}=a^2\\rangle\\)의 부분군으로 보자. 포함 사상에 대한 판정은?",
    "why": "실수 아핀 변환 \\(a(x)=x+1,t(x)=2x\\)으로 a의 무한 차수를 확인한다. \\(a^{2^n}=t^nat^{-n}\\)이므로 내부 길이는 지수적으로 증가하지만 외부 길이는 최대 \\(2n+1\\)이다.",
    "choices": [
      "등거리",
      "준등거리",
      "준등거리 매장이지만 상이 조밀하지 않음",
      "준등거리 매장이 아님"
    ],
    "answerIndex": 3
  },
  {
    "id": "gp03.loh.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f:X\\to Y\\)가 \\((2,3)\\) 준등거리 매장이고 상이 5-조밀하다. 각 \\(y\\)에 대해 \\(d(y,f(g(y)))\\le5\\)인 g를 택한다. 항상 보장되는 상계는?",
    "why": "하한 부등식을 역으로 풀면 \\(d_X\\le2(d_Y(fg(y),fg(z))+3)\\le2d_Y(y,z)+26\\)이다.",
    "choices": [
      "\\(d_X(g(y),g(z))\\le d_Y(y,z)/2+3\\)",
      "\\(d_X(g(y),g(z))\\le2d_Y(y,z)+26\\)",
      "\\(d_X(g(y),g(z))\\le2d_Y(y,z)\\)",
      "\\(d_X(g(y),g(z))\\le13\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "gp03.loh.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 단어 거리의 \\(\\mathbb Z^2\\)에서 \\(H=\\langle(3,1),(1,3)\\rangle\\)이다. H의 지표를 구하라. 답은 정수로 입력하라.",
    "why": "두 생성원을 열로 하는 정수 행렬의 행렬식 절댓값은 \\(|9-1|=8\\)이다. 따라서 몫의 원소 수는 8이고 포함은 준등거리이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "gp03.loh.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\mathbb Z\\times\\{0,1,2\\}\\)에 l1 곱거리를 주고 \\(f(n,i)=2n+i\\)로 둔다. 모든 쌍에 대해 \\(d_X/2-C\\le d_Y\\le2d_X+C\\)를 만족하는 최소 정수 C는?",
    "why": "\\(p=|n-m|,q=|i-j|\\le2\\)라 하면 상계는 \\(2p+q\\le2d_X\\). 하계는 \\(|2p-q|\\) 이상이다. \\(p=0\\)이면 손실은 0 이하, \\(p=1\\)이면 최대 \\(3/2\\), \\(p\\ge2\\)이면 손실 \\((p+q)/2-(2p-q)\\le0\\). 충돌 쌍 (0,2),(1,0)이 최소 정수 2를 강제한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("loh",5,["gp03.loh.ch05"]);
MA.challenge.registerTopic("gp03.loh.ch06",[
  {
    "id": "gp03.loh.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 생성집합의 \\(\\mathbb Z^2\\)에서 성장 함수의 차수는?",
    "why": "반경 n의 공은 격자 마름모이며 크기는 \\(1+2n(n+1)\\)이다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 2
  },
  {
    "id": "gp03.loh.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 생성집합을 다른 유한 생성집합으로 바꿀 때 반드시 보존되는 것은?",
    "why": "각 생성원의 새 단어 길이는 유한하고 최대값으로 반경을 선형 비교할 수 있다.",
    "choices": [
      "성장의 다항식 차수(다항 성장인 경우)",
      "모든 반경에서 공의 크기",
      "반경 1의 공의 크기",
      "모든 원소의 단어 길이"
    ],
    "answerIndex": 0
  },
  {
    "id": "gp03.loh.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자유군 \\(F_3\\)의 표준 대칭 생성집합에서 길이 n인 축약 단어 수의 식은? (\\(n\\ge1\\))",
    "why": "첫 글자는 6가지이고 이후에는 직전 글자의 역원만 제외한다.",
    "choices": [
      "\\(3^n\\)",
      "\\(6^n\\)",
      "\\(5^n\\)",
      "\\(6\\cdot5^{n-1}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gp03.loh.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z\\times C_5\\)에서 각 인자의 표준 생성원과 역원을 사용한다. 반경 3의 공의 크기는? 답은 정수로 입력하라.",
    "why": "순환 인자의 거리 0,1,2에 해당하는 원소 수는 각각 1,2,2이다. 따라서 \\(7+2\\cdot5+2\\cdot3=23\\)이다.",
    "written": {
      "type": "integer",
      "expected": "23"
    }
  },
  {
    "id": "gp03.loh.ch06.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 무한 유한 생성군은 적어도 선형 성장한다.",
    "why": "임의로 먼 원소로 가는 최단 경로의 초기 구간은 반경 n의 공에 서로 다른 n+1개 원소를 제공한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gp03.loh.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 유한 생성군 G,H에 대해 \\(G\\times H\\)에 인자별 생성집합의 합집합을 사용한다. G의 성장이 차수 4의 다항 성장이고 H가 지수 성장이라면?",
    "why": "H의 공이 곱의 공에 포함되어 지수 하한을 준다. 유한 생성집합은 지수 상한을 주므로 곱도 지수 성장한다.",
    "choices": [
      "차수 4의 다항 성장",
      "지수 성장",
      "중간 성장",
      "유한 성장"
    ],
    "answerIndex": 1
  },
  {
    "id": "gp03.loh.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F_2\\)의 표준 대칭 생성계 \\(S\\)에서 길이 \\(1\\) 또는 \\(2\\)인 모든 원소를 새 생성계 \\(S'\\)로 삼는다. 반지름 \\(n\\)인 닫힌 단어 거리 공의 크기를 \\(b_{S'}(n)\\)이라 할 때 \\(\\lim_{n\\to\\infty}b_{S'}(n)^{1/n}\\)의 값은?",
    "why": "새 생성원마다 원래 길이는 최대 \\(2\\)이고, 반대로 길이 \\(2n\\) 이하인 축약 단어를 길이 \\(2\\) 이하의 연속 블록 최대 \\(n\\)개로 나눌 수 있다. 따라서 새 공은 원래 반지름 \\(2n\\)인 공이고, 원래 공의 크기는 \\(2\\cdot3^{2n}-1\\)이므로 극한은 \\(9\\)이다.",
    "choices": [
      "\\(3\\)",
      "\\(6\\)",
      "\\(9\\)",
      "\\(12\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gp03.loh.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 Heisenberg 군 \\(H=\\langle x,y,z\\mid [x,y]=z,[x,z]=[y,z]=1\\rangle\\)에서 생성집합은 \\(x^{\\pm1},y^{\\pm1}\\)이다. 반경 n 공의 다항 성장 차수를 구하라.",
    "why": "정규형 \\(x^ay^bz^c\\)에서 a,b는 \\(O(n)\\), c는 \\(O(n^2)\\)이므로 상한은 \\(O(n^4)\\). \\(|c|\\le m^2\\)이면 c를 \\(qm+r\\)로 나누어 두 교환자 \\([x^q,y^m][x^r,y]\\)로 길이 \\(O(m)\\)에 표현한다. \\(|a|,|b|\\le m\\)도 허용하면 반경 \\(O(m)\\)에 \\(\\Omega(m^4)\\)개의 서로 다른 정규형이 있다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "gp03.loh.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_2*C_3\\)에서 생성집합 \\(\\{a,b,b^{-1}\\}\\)을 사용한다. 반경 4의 공의 크기를 구하라. 답은 정수로 입력하라.",
    "why": "자유곱 정규형은 두 인자의 비항등 원소가 교대로 나타난다. 길이 0,1,2,3,4의 개수는 각각 1,3,4,6,8이다. 합은 22이다.",
    "written": {
      "type": "integer",
      "expected": "22"
    }
  }
]);
MA.challenge.assignTopics("loh",6,["gp03.loh.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gp03.loh.ch05.q01",
  "gp03.loh.ch05.q02",
  "gp03.loh.ch05.q03",
  "gp03.loh.ch05.q04",
  "gp03.loh.ch05.q05",
  "gp03.loh.ch05.q06",
  "gp03.loh.ch05.q07",
  "gp03.loh.ch05.q08",
  "gp03.loh.ch05.q09",
  "gp03.loh.ch06.q01",
  "gp03.loh.ch06.q02",
  "gp03.loh.ch06.q03",
  "gp03.loh.ch06.q04",
  "gp03.loh.ch06.q05",
  "gp03.loh.ch06.q06",
  "gp03.loh.ch06.q07",
  "gp03.loh.ch06.q08",
  "gp03.loh.ch06.q09"
] });
