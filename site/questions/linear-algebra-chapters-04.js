// Original bilingual chapter battles for horn-johnson.
'use strict';
MA.challenge.registerTopic("la04.horn.ch05",[
  {
    "id": "la04.horn.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=\\begin{pmatrix}2&-3\\\\1&4\\end{pmatrix}\\)의 유도 1-노름은?",
    "why": "절댓값 열합은 3, 7이므로 최댓값은 7이다.",
    "choices": [
      "3",
      "5",
      "7",
      "10"
    ],
    "answerIndex": 2
  },
  {
    "id": "la04.horn.ch05.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=\\begin{pmatrix}1&-2&3\\\\0&4&-1\\end{pmatrix}\\)의 유도 무한대 노름을 구하라. 답은 정수로 입력하라.",
    "why": "절댓값 행합은 6, 5이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "la04.horn.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\begin{pmatrix}0&3\\\\-2&0\\end{pmatrix}\\)의 스펙트럴 노름은?",
    "why": "\\(A^*A=\\operatorname{diag}(4,9)\\)이므로 최대 특잇값은 3이다.",
    "choices": [
      "2",
      "3",
      "5",
      "9"
    ],
    "answerIndex": 1
  },
  {
    "id": "la04.horn.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(u=(3,4)^T,\\ v=(0,2)^T\\)일 때 \\(uv^T\\)의 스펙트럴 노름을 구하라. 답은 정수로 입력하라.",
    "why": "계수 1 행렬의 유일한 양의 특잇값은 \\(\\|u\\|_2\\|v\\|_2=5\\cdot2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "la04.horn.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\operatorname{diag}(2,-5)\\)에 대해 \\(\\|Ax\\|_2=\\|A\\|_2\\|x\\|_2\\)를 만족하는 벡터는?",
    "why": "최대 특잇값 5에 대응하는 오른쪽 특이벡터는 두 번째 좌표축에 있다.",
    "choices": [
      "\\((1,0)^T\\)",
      "\\((1,1)^T\\)",
      "\\((2,-1)^T\\)",
      "\\((0,3)^T\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "la04.horn.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\begin{pmatrix}1&4\\\\0&1\\end{pmatrix}\\), \\(D=\\operatorname{diag}(t,1)\\), \\(t>0\\)이다. \\(\\|D^{-1}AD\\|_\\infty\\le2\\)의 필요충분조건은?",
    "why": "변환 후 비대각 성분은 \\(4/t\\)이고 최대 행합은 \\(1+4/t\\)이다.",
    "choices": [
      "\\(t\\ge4\\)",
      "\\(t\\le4\\)",
      "\\(t\\ge2\\)",
      "\\(t=1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "la04.horn.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A\\)는 실수 3차 정사각행렬이고 \\(\\|A\\|_2\\le4\\), \\(|\\det A|=64\\)이다. \\(\\|A\\|_F^2\\)를 구하라. 답은 정수로 입력하라.",
    "why": "세 특잇값은 각각 4 이하이고 곱은 64이므로 모두 4이다. 제곱합은 \\(3\\cdot16=48\\)이다.",
    "written": {
      "type": "integer",
      "expected": "48"
    }
  },
  {
    "id": "la04.horn.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A\\in\\mathbb C^{3\\times3}\\)가 영행렬이 아닐 때 \\(\\|AB\\|_F=\\|A\\|_F\\|B\\|_F\\)를 만족하는 영이 아닌 \\(B\\in\\mathbb C^{3\\times3}\\)가 존재할 필요충분조건은?",
    "why": "\\(B\\)의 각 열에 부등식을 적용하여 합하면 \\(\\|AB\\|_F\\le\\|A\\|_2\\|B\\|_F\\)이다. 따라서 등호를 얻으려면 \\(\\|A\\|_2=\\|A\\|_F\\)여야 하고, 이는 영이 아닌 특잇값이 정확히 하나라는 뜻이다. 역으로 그 특잇값의 단위 오른쪽 특이벡터를 \\(B\\)의 유일한 비영 열로 잡으면 된다.",
    "choices": [
      "\\(A\\)가 정규행렬이다",
      "\\(A\\)의 계수가 \\(1\\)이다",
      "\\(A\\)가 가역이다",
      "모든 영이 아닌 \\(A\\)에 대해 성립한다"
    ],
    "answerIndex": 1
  },
  {
    "id": "la04.horn.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 복소 정사각행렬 \\(A\\)에 대해 \\(\\|A^2\\|_2=\\|A\\|_2^2\\)이면 \\(A\\)는 정규행렬이다.",
    "why": "반례는 \\(A=\\operatorname{diag}(3,B)\\), \\(B=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\)이다. 두 노름은 각각 3과 9이지만 B가 비정규이므로 A도 비정규이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("horn-johnson",5,["la04.horn.ch05"]);
MA.challenge.registerTopic("la04.horn.ch06",[
  {
    "id": "la04.horn.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=\\begin{pmatrix}2&1\\\\-2&8\\end{pmatrix}\\)의 행 Gershgorin 원판의 합집합은?",
    "why": "중심은 대각 성분이고 반지름은 비대각 성분의 절댓값 합이다.",
    "choices": [
      "\\(|z-2|\\le1\\) 또는 \\(|z-8|\\le2\\)",
      "\\(|z-2|\\le2\\) 또는 \\(|z-8|\\le1\\)",
      "\\(|z-2|\\le3\\) 또는 \\(|z-8|\\le3\\)",
      "\\(|z|\\le8\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "la04.horn.ch06.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "행렬 \\(A=\\begin{pmatrix}0&1&0\\\\1&1&1\\\\0&1&10\\end{pmatrix}\\)의 고윳값 중 \\(|z-10|\\le1\\)에 속하는 개수를 대수적 중복도를 포함하여 구하라. 답은 정수로 입력하라.",
    "why": "마지막 원판은 나머지 두 원판과 분리되어 있으므로 정확히 하나의 고윳값을 포함한다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "la04.horn.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\operatorname{diag}(1,7)\\)이고 \\(\\|E\\|_2\\le1\\)이다. \\(A+E\\)의 고윳값으로 불가능한 것은?",
    "why": "정규행렬 섭동 정리에 의해 원래 스펙트럼까지 거리는 1 이하이다. 4만 이 조건을 위반한다. 나머지는 대각 섭동으로 실현된다.",
    "choices": [
      "0",
      "2",
      "4",
      "8"
    ],
    "answerIndex": 2
  },
  {
    "id": "la04.horn.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\begin{pmatrix}0&9\\\\0&0\\end{pmatrix}\\), \\(E=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}\\)이다. \\(A+E\\)의 양의 고윳값을 구하라. 답은 정수로 입력하라.",
    "why": "특성다항식은 \\(z^2-9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "la04.horn.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H=H^*\\)의 최대 고윳값이 5이고 \\(F=F^*\\), \\(\\|F\\|_2\\le2\\)이다. \\(H+F\\)의 최대 고윳값에 대한 가장 좁은 보편적 구간은?",
    "why": "Weyl 부등식으로 변화량은 절댓값 2 이하이며 \\(F=\\pm2I\\)에서 양 끝점이 실현된다.",
    "choices": [
      "\\([0,7]\\)",
      "\\([5,7]\\)",
      "\\([3,5]\\)",
      "\\([3,7]\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "la04.horn.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\begin{pmatrix}2&8\\\\1&6\\end{pmatrix}\\)이다. 양의 대각행렬 \\(D=\\operatorname{diag}(t,1)\\)로 변환한 \\(D^{-1}AD\\)의 두 행 Gershgorin 반지름의 합에 대한 옳은 설명은?",
    "why": "합은 \\(8/t+t\\ge2\\sqrt8>4\\)이다. 중심 간 거리가 4이므로 어떤 양의 t에서도 분리되지 않는다.",
    "choices": [
      "합을 4 미만으로 만들 수 있다.",
      "두 원판은 항상 겹친다.",
      "합의 최솟값은 4이다.",
      "합은 t와 무관하다."
    ],
    "answerIndex": 1
  },
  {
    "id": "la04.horn.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\operatorname{diag}(-8,-2,5,12)\\), \\(\\|E\\|_2\\le2\\)이다. \\(A+E\\)의 고윳값 중 실수부가 엄밀히 양수인 개수를 대수적 중복도를 포함하여 구하라. 답은 정수로 입력하라.",
    "why": "경로 \\(A+sE\\), \\(0\\le s\\le1\\)의 스펙트럼은 원래 고윳값 중심의 반지름 2 원판 안에 있다. 네 원판은 서로 분리되어 연속성에 의해 각각 하나를 포함한다. 양의 중심 두 원판만 열린 오른쪽 반평면에 있다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "la04.horn.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=V\\operatorname{diag}(0,10)V^{-1}\\), \\(\\|V\\|_2\\|V^{-1}\\|_2=3\\)이다. \\(\\|E\\|_2<2\\)일 때 반드시 성립하는 것은?",
    "why": "Bauer–Fike 정리에 의해 각 섭동 고윳값은 0 또는 10까지 거리가 6 미만이다. 반지름 6 원판은 겹치므로 이 경계만으로 개별 개수를 주장할 수 없다. 실제로 A의 비정규성 때문에 반지름 2 경계도 일반적으로 성립하지 않는다. 실제 중근의 예로 \\(V=\\begin{pmatrix}1&4/5\\\\0&3/5\\end{pmatrix}\\)를 잡으면 Gram 행렬의 고윳값은 \\(9/5,1/5\\)이다. 이때 \\(A\\)의 우상단 성분은 \\(40/3\\)이고 좌하단에 \\(-15/8\\)만 더하면 특성다항식이 \\((z-5)^2\\)가 된다.",
    "choices": [
      "모든 고윳값은 실수이다.",
      "두 고윳값은 반드시 서로 다르다.",
      "모든 고윳값은 \\(|z|<6\\) 또는 \\(|z-10|<6\\)을 만족한다.",
      "고윳값의 합은 항상 10이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "la04.horn.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "임의의 복소 정규행렬 \\(A\\)와 복소수 \\(z\\notin\\sigma(A)\\)에 대해 \\(\\|(zI-A)^{-1}\\|_2=1/\\min_{\\lambda\\in\\sigma(A)}|z-\\lambda|\\)이다.",
    "why": "유니터리 대각화 후 역행렬의 스펙트럴 노름은 대각 성분 절댓값의 최댓값이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("horn-johnson",6,["la04.horn.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "la04.horn.ch05.q01",
  "la04.horn.ch05.q02",
  "la04.horn.ch05.q03",
  "la04.horn.ch05.q04",
  "la04.horn.ch05.q05",
  "la04.horn.ch05.q06",
  "la04.horn.ch05.q07",
  "la04.horn.ch05.q08",
  "la04.horn.ch05.q09",
  "la04.horn.ch06.q01",
  "la04.horn.ch06.q02",
  "la04.horn.ch06.q03",
  "la04.horn.ch06.q04",
  "la04.horn.ch06.q05",
  "la04.horn.ch06.q06",
  "la04.horn.ch06.q07",
  "la04.horn.ch06.q08",
  "la04.horn.ch06.q09"
] });
