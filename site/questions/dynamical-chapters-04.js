// Original bilingual chapter battles for brin-stuck.
'use strict';
MA.challenge.registerTopic("dy04.brin.ch01",[
  {
    "id": "dy04.brin.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(T(x)=2x\\pmod 1\\)에서 \\(x=1/7\\)의 최소 주기는?",
    "why": "궤도는 \\(1/7,2/7,4/7,1/7\\)이다.",
    "choices": [
      "1",
      "2",
      "3",
      "6"
    ],
    "answerIndex": 2
  },
  {
    "id": "dy04.brin.ch01.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(T(x)=x/2+1\\)의 실수 위 모든 전방 궤도의 극한은?",
    "why": "\\(T^n(x)=2+2^{-n}(x-2)\\)이다.",
    "choices": [
      "0",
      "1",
      "2",
      "4"
    ],
    "answerIndex": 2
  },
  {
    "id": "dy04.brin.ch01.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양방향 이진 이동 \\(\\sigma(x)_j=x_{j+1}\\)에서 어느 점이 고정점인가?",
    "why": "모든 인접 좌표가 같아야 하므로 상수열만 고정된다.",
    "choices": [
      "교대열 0101…",
      "모든 좌표가 1인 열",
      "원점에서만 1인 열",
      "001의 반복열"
    ],
    "answerIndex": 1
  },
  {
    "id": "dy04.brin.ch01.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "음이 아닌 정수 위에서 \\(T(n)=\\lfloor n/2\\rfloor\\)라 하자. 최초로 \\(0\\)에 도달하는 시각이 정확히 \\(4\\)인 시작점은 몇 개인가?",
    "why": "\\(T^j(n)=\\lfloor n/2^j\\rfloor\\)이다. \\(T^3(n)>0\\)이고 \\(T^4(n)=0\\)인 조건은 \\(8\\le n<16\\)이므로 \\(8\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "dy04.brin.ch01.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(T(n)=n-3\\)이 정수 위에 정의된다. \\(T^4(5)\\)를 구하라.",
    "why": "\\(5-12=-7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-7"
    }
  },
  {
    "id": "dy04.brin.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "구간 \\([0,1]\\) 위의 사상 \\(T(x)=x^2\\)에 대해, \\(1/2\\)를 포함하고 \\(T(A)=A\\)를 만족하는 가장 작은 닫힌 집합 \\(A\\)는?",
    "why": "전방 및 유일한 역방향 반복을 모두 포함해야 하며 양끝 극한은 0과 1이다. 그 합집합은 닫혀 있고 불변이다.",
    "choices": [
      "\\([0,1]\\)",
      "\\(\\{0,1/2,1\\}\\)",
      "\\(\\{0,1\\}\\cup\\{2^{-2^n}:n\\in\\mathbb Z\\}\\)",
      "\\(\\{0\\}\\cup\\{2^{-2^n}:n\\ge0\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dy04.brin.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "토러스 \\((\\mathbb R/\\mathbb Z)^2\\) 위의 사상 \\(T(x,y)=(x+y,y)\\)를 생각하자. \\(y\\)의 대표원이 무리수일 때 \\((x,y)\\)의 전방 궤도 폐포는?",
    "why": "\\(T^n(x,y)=(x+ny,y)\\)이고 무리수 회전의 전방 궤도는 원에서 조밀하다.",
    "choices": [
      "전체 토러스",
      "수직 원",
      "수평 원",
      "유한 집합"
    ],
    "answerIndex": 2
  },
  {
    "id": "dy04.brin.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T(x)=2x\\pmod 1\\)의 원 위 최소 주기 6인 서로 다른 궤도 개수를 구하라. 답은 정수로 입력하라.",
    "why": "고정점 수는 \\(F_n=2^n-1\\)이다. 포함배제로 최소 주기 6인 점은 \\(63-7-3+1=54\\)개이고 궤도마다 6점이므로 9개이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "dy04.brin.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 거리공간의 연속 전사 \\(T\\)에서 모든 점의 전방 궤도가 유한하면 \\(T\\)는 단사이다.",
    "why": "반례: \\(X=\\{0\\}\\cup\\{1/n:n\\ge1\\}\\), \\(T(0)=T(1)=0\\), \\(T(1/n)=1/(n-1)\\) \\((n\\ge2)\\). 연속 전사이고 모든 궤도가 결국 0에 도달하지만 단사가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("brin-stuck",1,["dy04.brin.ch01"]);
MA.challenge.registerTopic("dy04.brin.ch02",[
  {
    "id": "dy04.brin.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "위상적 혼합의 정의에서 비어 있지 않은 열린 집합 U,V에 요구되는 조건은?",
    "why": "충분히 큰 모든 \\(n\\)에 대해 교차해야 한다.",
    "choices": [
      "\\(U\\cap V\\ne\\varnothing\\)",
      "어떤 \\(n\\ge0\\)에서 \\(T^nU\\cap V\\ne\\varnothing\\)",
      "충분히 큰 모든 \\(n\\)에서 \\(T^nU\\cap V\\ne\\varnothing\\)",
      "모든 \\(n\\ge0\\)에서 \\(T^nU=V\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dy04.brin.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원 위 무리수 회전은 어떤 성질을 갖는가?",
    "why": "모든 궤도가 조밀하지만 작은 호의 회전상이 다른 작은 호를 무한히 자주 피하므로 혼합은 아니다.",
    "choices": [
      "혼합이지만 추이적이지 않다",
      "추이적이지만 혼합이 아니다",
      "모든 점이 주기점이다",
      "조밀한 전방 궤도가 없다"
    ],
    "answerIndex": 1
  },
  {
    "id": "dy04.brin.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 이산공간에서 순열이 위상적으로 추이적일 필요충분조건은?",
    "why": "한 점 집합들을 열린 집합으로 택하면 모든 점이 같은 순환에 있어야 한다.",
    "choices": [
      "항등이다",
      "고정점이 있다",
      "모든 순환의 길이가 2이다",
      "하나의 순환으로 이루어진다"
    ],
    "answerIndex": 3
  },
  {
    "id": "dy04.brin.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "길이 12인 단일 순환 순열 \\(T\\)에서 \\(T^8\\)의 최소 비어 있지 않은 불변집합 개수를 구하라. 답은 정수로 입력하라.",
    "why": "순환 분해의 성분 수는 \\(\\gcd(12,8)=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "dy04.brin.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단방향 완전 이진 이동에서 \\(U=[101]\\), \\(V=[00]\\)이다. \\(\\sigma^n(U)\\cap V\\ne\\varnothing\\)인 최소 비음수 정수 \\(n\\)은?",
    "why": "\\(n=0,1,2\\)에서는 겹치는 좌표에 충돌이 있다. \\(n=3\\)에서는 10100으로 가능하다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dy04.brin.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "혼합인 연속 사상 \\(T:X\\to X\\)와 연속 전사 \\(\\pi:X\\to Y\\)가 \\(\\pi T=S\\pi\\)를 만족한다. 반드시 참인 것은?",
    "why": "Y의 비어 있지 않은 열린 집합의 역상은 비어 있지 않고 열려 있다. 혼합을 역상에 적용한 뒤 사영하면 된다.",
    "choices": [
      "S는 혼합이다",
      "S는 단사이다",
      "S는 모든 점이 주기점이다",
      "π는 단사이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "dy04.brin.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=\\{0,1\\}^{\\mathbb Z}\\times\\{0,1\\}\\), \\(T(x,i)=(\\sigma x,1-i)\\)에서 참인 것은?",
    "why": "완전 이동의 혼합으로 충분히 큰 원하는 홀짝 시간에 열린 집합을 연결할 수 있다. 그러나 두 번째 좌표의 홀짝 제약으로 혼합은 아니며 제곱은 각 층을 보존한다.",
    "choices": [
      "T는 혼합이다",
      "T는 추이적이고 제곱은 추이적이지 않다",
      "T는 추이적이지 않다",
      "제곱은 혼합이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "dy04.brin.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "인접행렬 \\(A=\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}\\)인 이진 양방향 꼭짓점 이동을 생각하자. 최소 주기가 \\(6\\)이고 좌표 \\(0,1,\\ldots,5\\) 중 정확히 두 좌표가 \\(1\\)인 점은 몇 개인가? 답은 정수로 입력하라.",
    "why": "인접한 두 \\(1\\)은 주기 블록의 양끝을 포함해 금지된다. 가능한 위치의 쌍은 \\(\\binom62-6=9\\)개이다. 최소 주기가 더 작으면 반복 횟수가 \\(2\\)를 나누어야 하므로 최소 주기는 \\(3\\)이다. 서로 마주 보는 세 쌍이 정확히 그 경우이므로 \\(9-3=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "dy04.brin.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "무한 콤팩트 거리공간에서 연속 사상 \\(T\\)가 위상적으로 추이적이고 주기점이 조밀하면 주기점의 최소 주기는 유계일 수 없다.",
    "why": "상계 M이 있다면 \\(T^{M!}=\\mathrm{id}\\)가 조밀한 주기점 집합에서 성립하고 연속성으로 전체에서 성립한다. 한 점의 유한 궤도 밖의 점을 택하고 연속성으로 그 점의 근방 V와 처음 점의 근방 U를 잡아 모든 \\(0\\le j<M!\\)에 대해 \\(T^j(U)\\cap V=\\varnothing\\)이 되게 할 수 있다. 이는 추이성에 모순이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("brin-stuck",2,["dy04.brin.ch02"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "dy04.brin.ch01.q01",
  "dy04.brin.ch01.q02",
  "dy04.brin.ch01.q03",
  "dy04.brin.ch01.q04",
  "dy04.brin.ch01.q05",
  "dy04.brin.ch01.q06",
  "dy04.brin.ch01.q07",
  "dy04.brin.ch01.q08",
  "dy04.brin.ch01.q09",
  "dy04.brin.ch02.q01",
  "dy04.brin.ch02.q02",
  "dy04.brin.ch02.q03",
  "dy04.brin.ch02.q04",
  "dy04.brin.ch02.q05",
  "dy04.brin.ch02.q06",
  "dy04.brin.ch02.q07",
  "dy04.brin.ch02.q08",
  "dy04.brin.ch02.q09"
] });
