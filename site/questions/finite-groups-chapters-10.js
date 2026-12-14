// Original bilingual chapter battles for dixon-mortimer.
'use strict';
MA.challenge.registerTopic("fg10.dixon.ch04",[
  {
    "id": "fg10.dixon.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "충실한 원시 순열군의 비자명 정규부분군은 어떤 작용을 하는가?",
    "why": "정규부분군의 궤도는 블록계를 이루며 충실성 때문에 모두 한 점일 수 없다.",
    "choices": [
      "추이적",
      "항상 정칙",
      "항상 자유",
      "항상 2-추이적"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg10.dixon.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 원시 순열군의 비자명 아벨 정규부분군은 어떤 작용을 하는가?",
    "why": "추이적 아벨군의 점 안정자는 모든 점을 고정하므로 자명하다.",
    "choices": [
      "비추이적",
      "정칙",
      "항상 2-추이적",
      "자명"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg10.dixon.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(V=\\mathbb F_3^2\\), \\(H\\le GL(V)\\)일 때 아핀군 \\(V\\rtimes H\\)가 원시일 필요충분조건은?",
    "why": "여기서 H는 선형부분군이다. 원점을 포함하는 블록은 H-불변 부분공간과 대응한다.",
    "choices": [
      "H가 가환",
      "H가 순환",
      "H가 기약",
      "H가 자명"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg10.dixon.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정칙 기본 아벨 정규부분군의 차수가 \\(2^5\\)인 원시군의 순열 차수는? 답은 정수로 입력하라.",
    "why": "정칙 작용에서 점의 수는 군의 차수와 같다.",
    "written": {
      "type": "integer",
      "expected": "32"
    }
  },
  {
    "id": "fg10.dixon.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 원시군의 서로 다른 두 최소 정규부분군은 서로의 모든 원소와 가환한다.",
    "why": "교환자 부분군은 두 정규부분군의 교집합에 포함되며 최소성으로 교집합은 자명하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg10.dixon.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "비가환 유한 단순군 \\(T\\)에 대해 \\(T\\times T\\)가 \\(T\\) 위에서 \\((a,b):x\\mapsto axb^{-1}\\)로 작용한다. 옳은 것은?",
    "why": "점 안정자는 대각부분군이다. 이를 진정하게 포함하는 부분군은 비자명한 첫째 인자 원소를 포함하고, 단순성과 대각 켤레작용으로 첫째 인자 전체를 포함한다. 따라서 대각부분군은 극대이다. 작용의 핵은 중심의 대각 매장인데 \\(T\\)의 중심은 자명하다. 두 인자는 각각 왼쪽 또는 오른쪽 평행이동으로 정칙하게 작용한다.",
    "choices": [
      "비충실",
      "원시이며 두 인자가 정칙",
      "정칙 전체 작용",
      "비원시"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg10.dixon.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(V=\\mathbb F_5^2\\)에서 \\(H\\)가 행렬 \\(\\begin{pmatrix}0&2\\\\1&0\\end{pmatrix}\\)로 생성된다. 아핀군에 대한 결론은?",
    "why": "특성다항식은 \\(x^2-2\\)이며 2는 제곱잉여가 아니다. 따라서 기약이고 원시이다. 생성자의 제곱은 \\(2I\\)이므로 차수는 8이며 24개의 비영벡터에 추이적일 수 없다.",
    "choices": [
      "비원시",
      "2-추이적",
      "원시이나 2-추이적이지 않음",
      "정칙"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg10.dixon.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A_5\\times A_5\\)의 대각 작용 \\((a,b):x\\mapsto axb^{-1}\\)에서 서로 다른 두 점의 순서쌍 \\((1,(123))\\)의 안정자 차수는? 답은 정수로 입력하라.",
    "why": "첫 점을 고정하면 a=b이고 둘째 점을 고정하면 a가 3-순환과 가환한다. S5에서 중심화군 차수는 6이며 홀수 원소인 (45)를 포함하므로 A5에서는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "fg10.dixon.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(V=\\mathbb F_3^2\\)에서 \\(H\\)는 좌표 교환으로 생성된다. 아핀군 \\(V\\rtimes H\\)의 자명하지 않은 블록계(한 점씩 또는 전체를 한 블록으로 하는 분할은 제외)의 수는? 답은 정수로 입력하라.",
    "why": "원점을 포함하는 비자명 진블록은 \\(H\\)-불변 직선이다. 좌표 교환의 서로 다른 두 고유값 \\(1,-1\\)이 각각 고유직선 하나를 주며, 각 직선의 잉여류가 블록계를 이룬다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("dixon-mortimer",4,["fg10.dixon.ch04"]);
MA.challenge.registerTopic("fg10.dixon.ch05",[
  {
    "id": "fg10.dixon.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "차수 n의 순열군 G에 크기 b인 기저가 있다. 군의 위수에 대해 항상 성립하는 상계는?",
    "why": "기저의 순서 있는 상에 의해 군 원소가 유일하게 결정된다.",
    "choices": [
      "\\(n!/(n-b)!\\)",
      "\\(b!\\)",
      "\\(n-b\\)",
      "\\(2^b\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg10.dixon.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "차수 12의 추이군이 크기 3인 블록 4개를 보존한다. 다음 중 일반적인 최선의 상계는?",
    "why": "블록 작용의 핵은 S3의 네 직적에 포함되고 상은 S4에 포함된다. 전체 wreath product가 등호를 달성한다.",
    "choices": [
      "144",
      "1296",
      "31104",
      "479001600"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg10.dixon.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G\\le S_{10}\\)의 모든 궤도 크기가 4, 6 두 개라면 가능한 최대 차수는?",
    "why": "각 궤도에 대한 제한으로 직적에 매장되며 전체 직적이 등호를 달성한다.",
    "choices": [
      "2880",
      "17280",
      "8640",
      "3628800"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg10.dixon.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "순열군 \\(G\\)의 기저가 \\((a,b)\\)이고, \\(a\\)의 궤도 크기는 \\(9\\), \\(G_a\\) 아래에서 \\(b\\)의 궤도 크기는 \\(4\\)이다. \\(G\\)의 위수는? 답은 정수로 입력하라.",
    "why": "두 점의 공통 안정자는 기저 조건으로 자명하다. 두 번 궤도–안정자 정리를 적용하면 \\(9\\cdot4=36\\)이다.",
    "written": {
      "type": "integer",
      "expected": "36"
    }
  },
  {
    "id": "fg10.dixon.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "차수 n의 모든 추이 순열군의 차수는 n의 배수이다.",
    "why": "궤도-안정자 정리에 의해 차수는 n과 점 안정자 차수의 곱이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg10.dixon.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "추이 순열군 \\(G\\)가 열 점에 작용하며 한 점의 안정자가 정확히 두 점을 고정한다. 다음 중 반드시 성립하는 가장 강한 결론은?",
    "why": "모든 점 안정자가 정확히 두 점을 고정한다. \\(G_a\\)가 \\(b\\)를 고정하면 \\(G_a\\le G_b\\)이고 두 안정자 위수가 같아 서로 같다. 따라서 안정자의 동일성으로 다섯 쌍의 블록이 생긴다. 블록 순열의 핵은 \\((C_2)^5\\)에, 상은 \\(S_5\\)에 매장되므로 위수는 \\(2^5\\cdot5!=3840\\)의 약수이다. 다섯 쌍 위의 전체 화환곱은 가정을 만족하며 이 위수를 달성한다.",
    "choices": [
      "\\(|G|\\mid120\\)",
      "\\(|G|\\mid3840\\)",
      "\\(|G|\\mid7680\\)",
      "\\(|G|\\mid15360\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg10.dixon.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G\\le A_{15}\\)가 크기 5인 블록 3개를 보존한다. 가능한 최대 차수는?",
    "why": "전체 블록 보존군의 차수는 (5!)³·3!이다. 블록 내부 전치가 홀수이므로 부호 준동형의 핵은 지수 2이며 그 핵이 최대를 달성한다.",
    "choices": [
      "10368000",
      "864000",
      "5184000",
      "2592000"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg10.dixon.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G\\le S_8\\)가 추이적이고 점 안정자가 크기 1, 3, 4인 궤도를 가지며 모든 원소가 짝순열이다. 궤도 제한과 부호 조건으로 얻는 차수 상계는? 답은 정수로 입력하라.",
    "why": "점 안정자는 S3×S4의 부호 곱이 +1인 핵에 포함된다. 핵의 차수는 6·24/2=72이고 궤도-안정자로 8·72=576이다.",
    "written": {
      "type": "integer",
      "expected": "576"
    }
  },
  {
    "id": "fg10.dixon.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "차수 7의 원시 가해 순열군의 가능한 최대 차수에서 차수 7의 정칙 순환군의 차수를 빼면? 답은 정수로 입력하라.",
    "why": "가해 원시군의 최소 정규부분군은 기본 아벨 정칙군이다. 차수 7이므로 C7이며 점 안정자는 Aut(C7)에 매장되어 차수가 최대 6이다. 전체 아핀군이 42를 달성하므로 차이는 35이다.",
    "written": {
      "type": "integer",
      "expected": "35"
    }
  }
]);
MA.challenge.assignTopics("dixon-mortimer",5,["fg10.dixon.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fg10.dixon.ch04.q01",
  "fg10.dixon.ch04.q02",
  "fg10.dixon.ch04.q03",
  "fg10.dixon.ch04.q04",
  "fg10.dixon.ch04.q05",
  "fg10.dixon.ch04.q06",
  "fg10.dixon.ch04.q07",
  "fg10.dixon.ch04.q08",
  "fg10.dixon.ch04.q09",
  "fg10.dixon.ch05.q01",
  "fg10.dixon.ch05.q02",
  "fg10.dixon.ch05.q03",
  "fg10.dixon.ch05.q04",
  "fg10.dixon.ch05.q05",
  "fg10.dixon.ch05.q06",
  "fg10.dixon.ch05.q07",
  "fg10.dixon.ch05.q08",
  "fg10.dixon.ch05.q09"
] });
