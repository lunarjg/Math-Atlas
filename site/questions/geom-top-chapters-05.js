// Original bilingual chapter battles for rolfsen-kl.
'use strict';
MA.challenge.registerTopic("gt05.rolfsen.ch06",[
  {
    "id": "gt05.rolfsen.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "매듭 외부공간의 연결된 5중 비분기 순환 덮개를 정의하는 표준 준동형은?",
    "why": "외부공간의 닫힌 곡선과 매듭의 연결수를 \\(\\mathbb Z/5\\)로 줄인다. 양의 자오선은 \\(1\\)로 가므로 전사이다.",
    "choices": [
      "자명 준동형",
      "연결수 mod 5",
      "경도만 1로 보내는 준동형",
      "정수 연결수의 핵 자체"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt05.rolfsen.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매듭 외부공간의 표준 3중 순환 덮개에서 경계 토러스의 원상은?",
    "why": "경계의 자오선이 덮개군 전체를 생성하므로 원상은 연결된 토러스이다.",
    "choices": [
      "구면 3개",
      "토러스 3개",
      "토러스 1개",
      "원 1개"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt05.rolfsen.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매듭의 n중 순환 분기 덮개를 외부공간의 비분기 덮개로부터 얻을 때 채우는 기울기는?",
    "why": "자오선의 n제곱이 닫힌 올림가 되며 채움에서 수축된다.",
    "choices": [
      "자오선 n제곱의 올림",
      "경도의 올림",
      "임의의 원시 기울기",
      "채움이 필요 없다"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt05.rolfsen.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결된 \\(12\\)중 정칙 순환 덮개의 덮개변환군에서 위수 \\(3\\)인 부분군 \\(H\\)를 취한다. \\(H\\)로 몫을 취해 얻는 중간 덮개가 원래 밑공간을 덮는 차수는? 답은 정수로 입력하라.",
    "why": "각 올의 \\(12\\)개 점을 자유로운 \\(H\\)-궤도들로 나누면 궤도마다 \\(3\\)개이므로 \\(12/3=4\\)개의 점이 남는다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "gt05.rolfsen.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "오일러 지표가 -3인 유한 CW 복합체의 4중 비분기 덮개의 오일러 지표는? 답은 정수로 입력하라.",
    "why": "밑공간의 각 세포에 대해 덮개공간에는 세포가 \\(4\\)개씩 있으므로 \\(\\chi=4(-3)=-12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-12"
    }
  },
  {
    "id": "gt05.rolfsen.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매듭의 Alexander 다항식이 \\(t^2-t+1\\)일 때 6중 순환 분기 덮개의 정수 1차 호몰로지에 대한 결론은?",
    "why": "원시 6차 단위근에서 다항식이 사라지므로 유리수 1차 Betti 수가 양수이다.",
    "choices": [
      "자명하다",
      "위수 6이다",
      "유한하고 비자명하다",
      "무한하다"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt05.rolfsen.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원 두 개의 쐐기합 위에서 올을 \\(\\mathbb Z/6\\)으로 두고, 두 생성원의 모노드로미를 각각 \\(2,0\\)만큼 더하는 순열로 정한다. 이 \\(6\\)중 덮개의 연결성분과 각 성분의 덮개 차수는?",
    "why": "상은 위수 3이므로 성분은 2개이며 각각 3중 덮개이다.",
    "choices": [
      "연결된 6중 덮개",
      "3중 덮개 2개",
      "2중 덮개 3개",
      "1중 덮개 6개"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt05.rolfsen.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Alexander 다항식이 \\(\\Delta_K(t)=2t^2-3t+2\\)인 매듭의 \\(2\\)중 순환 분기 덮개를 \\(Y\\)라 하자. 군 준동형 \\(H_1(Y;\\mathbb Z)\\to\\mathbb Z/49\\)는 영 준동형을 포함하여 몇 개인가? 답은 정수로 입력하라.",
    "why": "\\(|\\Delta_K(-1)|=7\\)이므로 \\(H_1(Y;\\mathbb Z)\\)는 위수 \\(7\\)인 순환군이다. 생성원을 \\(\\mathbb Z/49\\)에서 \\(7\\)을 곱하면 \\(0\\)이 되는 원소로 보내야 하고, 그러한 원소는 \\(7\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "gt05.rolfsen.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X_n\\)을 매듭 외부공간의 표준 연결 \\(n\\)중 순환 덮개, \\(\\Sigma_n\\)을 대응하는 분기 덮개라 하자. \\(H_1(\\Sigma_n;\\mathbb Z)=0\\)이면 \\(H_1(X_n;\\mathbb Z)\\cong\\mathbb Z\\)이다.",
    "why": "Dehn 채움의 호몰로지 몫은 자오선 \\(n\\)제곱의 올림 \\(\\widetilde\\mu\\)를 죽인다. 따라서 가정 아래 \\(H_1(X_n;\\mathbb Z)\\)는 \\([\\widetilde\\mu]\\) 하나로 생성된다. 분기 전 덮개의 곡선은 밑에서 연결수가 \\(n\\)의 배수이므로 \\(\\operatorname{lk}/n\\) 준동형이 정의되고, \\([\\widetilde\\mu]\\)를 \\(1\\)로 보내므로 이 생성원의 위수는 무한이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("rolfsen-kl",6,["gt05.rolfsen.ch06"]);
MA.challenge.registerTopic("gt05.rolfsen.ch08",[
  {
    "id": "gt05.rolfsen.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 행렬의 Smith 표준형을 구할 때 허용되는 연산은?",
    "why": "다른 행의 정수배를 더하는 연산은 가역 정수 연산이다.",
    "choices": [
      "행을 2배",
      "행을 3으로 나누기",
      "다른 행의 정수배 더하기",
      "행을 0으로 만들기"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt05.rolfsen.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 제시행렬 \\(\\operatorname{diag}(4,9)\\)의 여핵은?",
    "why": "4와 9가 서로소이므로 중국인의 나머지 정리를 적용한다.",
    "choices": [
      "\\(\\mathbb Z/36\\)",
      "\\(\\mathbb Z/13\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/6\\oplus\\mathbb Z/6\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt05.rolfsen.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 행렬 \\(\\begin{pmatrix}2&4\\\\1&2\\end{pmatrix}\\)의 여핵은?",
    "why": "랭크는 1이고 성분의 최대공약수는 1이므로 Smith 대각은 1,0이다.",
    "choices": [
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(0\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt05.rolfsen.ch08.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 제시행렬 \\(\\begin{pmatrix}3&1\\\\2&5\\end{pmatrix}\\)의 여핵 위수는?",
    "why": "행렬식의 절댓값은 15-2=13이다.",
    "written": {
      "type": "integer",
      "expected": "13"
    }
  },
  {
    "id": "gt05.rolfsen.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "랭크 2인 정수 5행 3열 행렬의 여핵의 자유 랭크는?",
    "why": "공역의 랭크에서 행렬 랭크를 빼면 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "gt05.rolfsen.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 2행 2열 행렬의 행렬식 절댓값이 72이고 모든 성분의 최대공약수가 6이다. Smith 대각은?",
    "why": "첫 불변인자는 성분의 최대공약수인 \\(6\\)이고, 두 불변인자의 곱은 \\(|\\det|=72\\)이므로 둘째는 \\(12\\)이다.",
    "choices": [
      "2,36",
      "6,12",
      "8,9",
      "1,72"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt05.rolfsen.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 행렬 \\(A=\\operatorname{diag}(2,8)\\)와 \\(B=\\operatorname{diag}(4,4)\\)의 여핵을 구별하는 양은?",
    "why": "두 군의 지수는 각각 8과 4이다. 위수, 자유 랭크, mod 2 차원은 같다.",
    "choices": [
      "군의 위수",
      "자유 랭크",
      "군의 지수(모든 원소를 소멸시키는 최소 양의 정수)",
      "mod 2 차원"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt05.rolfsen.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 행렬 \\(\\begin{pmatrix}4&6&2\\\\2&8&4\\end{pmatrix}\\)의 여핵 위수는?",
    "why": "최대 소행렬식은 20,12,8이며 최대공약수는 4이다. 랭크가 2이므로 이것이 여핵 위수이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "gt05.rolfsen.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 \\(m\\times n\\) 행렬 \\(A\\)에서 \\(L=A\\mathbb Z^n\\subseteq\\mathbb Z^m\\)라 하자. \\(\\operatorname{coker}(A)=\\mathbb Z^m/L\\)의 유한 위수 원소 전체는 \\(\\bigl(\\operatorname{span}_{\\mathbb Q}(L)\\cap\\mathbb Z^m\\bigr)/L\\)와 자연스럽게 동형이다.",
    "why": "\\(v+L\\)이 유한 위수라는 것은 어떤 양의 정수 \\(k\\)에 대해 \\(kv\\in L\\)이라는 뜻이다. 이는 분모를 없애는 방법으로 \\(v\\)가 \\(L\\)의 유리수 선형생성공간에 속한다는 것과 동치이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("rolfsen-kl",8,["gt05.rolfsen.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt05.rolfsen.ch06.q01",
  "gt05.rolfsen.ch06.q02",
  "gt05.rolfsen.ch06.q03",
  "gt05.rolfsen.ch06.q04",
  "gt05.rolfsen.ch06.q05",
  "gt05.rolfsen.ch06.q06",
  "gt05.rolfsen.ch06.q07",
  "gt05.rolfsen.ch06.q08",
  "gt05.rolfsen.ch06.q09",
  "gt05.rolfsen.ch08.q01",
  "gt05.rolfsen.ch08.q02",
  "gt05.rolfsen.ch08.q03",
  "gt05.rolfsen.ch08.q04",
  "gt05.rolfsen.ch08.q05",
  "gt05.rolfsen.ch08.q06",
  "gt05.rolfsen.ch08.q07",
  "gt05.rolfsen.ch08.q08",
  "gt05.rolfsen.ch08.q09"
] });
