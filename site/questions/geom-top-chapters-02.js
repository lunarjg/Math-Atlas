// Original bilingual chapter battles for lickorish-kt.
'use strict';
MA.challenge.registerTopic("gt02.lickorish.ch07",[
  {
    "id": "gt02.lickorish.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결된 3겹 비분기 덮개에서 기저 공간의 한 점의 원상은 무엇인가?",
    "why": "덮개의 정의에 따라 세 점이다.",
    "choices": [
      "한 점",
      "서로 다른 세 점",
      "원 하나",
      "공집합"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt02.lickorish.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원에서 원으로 가는 비분기 덮개 \\(z\\mapsto z^7\\)의 덱 변환군의 위수를 구하라. 답은 정수로 입력하라.",
    "why": "덱 변환은 7차 단위근을 곱하는 회전들이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "gt02.lickorish.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 원판의 4겹 분기 덮개 \\(z\\mapsto z^4\\)에서 분기값 집합은?",
    "why": "원점에서만 국소 차수가 4이고 나머지 점에서는 1이다.",
    "choices": [
      "\\(\\{|z|=1\\}\\)",
      "\\(\\{1\\}\\)",
      "\\(\\{0\\}\\)",
      "\\(\\varnothing\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt02.lickorish.ch07.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "경로 연결 국소 경로 연결 공간의 연결 비분기 덮개에서 덱 변환이 한 점을 고정하면 항등 사상이다.",
    "why": "고정점에서 출발하는 경로를 들어 올리면 덱 변환 전후의 두 올림은 시작점이 같다. 경로 올림의 유일성으로 두 올림은 같고, 덮개가 경로 연결이므로 모든 점이 고정된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt02.lickorish.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매듭 외부의 기본군에서 연결 2겹 순환 비분기 덮개를 정의하는 준동형은?",
    "why": "연결수의 홀짝을 취하면 자오선이 비자명 원소로 가는 전사가 된다.",
    "choices": [
      "연결수 mod 2",
      "항상 0인 사상",
      "경도만 1로 보내는 사상",
      "항상 1인 사상"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt02.lickorish.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "구면의 연결 2겹 분기 덮개가 서로 다른 8개 점에서 단순 분기한다. 덮개 곡면의 종수는? 답은 정수로 입력하라.",
    "why": "Riemann–Hurwitz 공식으로 \\(2-2g=4-8=-4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "gt02.lickorish.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 원의 쐐기합의 3겹 비분기 덮개의 모노드로미 생성원이 \\((12),(23)\\)이다. 덮개의 성질은?",
    "why": "모노드로미 군은 추이적으로 작용하는 \\(S_3\\)이다. 따라서 연결이지만 한 겹을 고정하는 안정자가 정규가 아니므로 정규 덮개가 아니다.",
    "choices": [
      "비연결",
      "연결이지만 비정규",
      "연결 정규",
      "자명 덮개"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt02.lickorish.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "세 성분 유향 링크 \\(K_1,K_2,K_3\\)의 외부에서 각 자오선을 차례로 \\(5,1,1\\in\\mathbb Z/15\\)로 보내는 전사가 연결 순환 덮개를 정의한다. \\(K_1\\)과 다른 두 성분의 연결수가 각각 4와 6일 때 \\(K_1\\) 쪽 경계 토러스의 원상은 몇 개의 연결 성분을 갖는가? 답은 정수로 입력하라.",
    "why": "\\(K_1\\)의 표준 경도는 외부의 아벨화에서 다른 자오선을 연결수만큼 더한 것이므로 그 상은 \\(4+6=10\\)이다. 경계군의 상은 5와 10이 생성하는 위수 3의 부분군이고, 경계 원상의 성분 수는 그 지수 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "gt02.lickorish.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 연결 지향 곡면 사이의 3겹 분기 덮개에서 기저는 토러스이다. 분기값이 정확히 하나이고 그 위의 국소 차수는 2와 1이라고 주장한다. 무엇이 문제인가?",
    "why": "Riemann–Hurwitz 공식은 덮개 곡면의 Euler 지표를 \\(-1\\)로 강제하지만 닫힌 지향 곡면의 Euler 지표는 짝수이다.",
    "choices": [
      "토러스는 분기 덮개를 허용하지 않는다",
      "차수 3은 항상 불가능하다",
      "국소 차수의 합이 4이다",
      "Euler 지표의 홀짝이 모순이다"
    ],
    "answerIndex": 3
  }
]);
MA.challenge.assignTopics("lickorish-kt",7,["gt02.lickorish.ch07"]);
MA.challenge.registerTopic("gt02.lickorish.ch10",[
  {
    "id": "gt02.lickorish.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb F_2\\) 위의 비퇴화 이차형식의 심플렉틱 기저가 \\(a,b\\)이고 \\(q(a)=q(b)=1\\)이다. Arf 불변량은?",
    "why": "정의에 따라 \\(q(a)q(b)=1\\)이다.",
    "choices": [
      "0",
      "2",
      "1",
      "정의되지 않음"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt02.lickorish.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매듭의 정규화된 Jones 다항식 \\(V(t)\\)에서 \\(V(i)=-1\\)이다. Arf 불변량의 정수 대표 0 또는 1을 구하라. 관례는 \\(V_U=1\\), \\(t=A^{-4}\\)이다.",
    "why": "매듭에 대해 \\(V(i)=(-1)^{\\operatorname{Arf}(K)}\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "gt02.lickorish.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매듭의 Seifert 형식이 정수 행렬 \\(S\\)로 주어질 때 \\(\\mathbb F_2\\) 위의 관련 이차형식은?",
    "why": "자기 연결수의 홀짝은 \\(x^TSx\\)를 2로 줄인 값이다.",
    "choices": [
      "\\(x^TSx\\bmod 2\\)",
      "\\(x^T(S-S^T)x\\bmod 2\\)",
      "\\(\\det S\\bmod 2\\)",
      "\\(\\operatorname{tr}S\\bmod 2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt02.lickorish.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Arf 불변량이 0인 모든 매듭은 자명 매듭이다.",
    "why": "삼엽매듭 두 개의 연결합은 Arf 불변량의 가법성으로 0이지만 행렬식은 9이므로 자명하지 않다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt02.lickorish.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "행렬식이 7인 매듭의 Arf 불변량은?",
    "why": "행렬식이 \\(\\pm1\\pmod8\\)이면 Arf 불변량은 0이다.",
    "choices": [
      "1",
      "0",
      "7",
      "결정 불가"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt02.lickorish.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb F_2\\) 위의 6차원 비퇴화 이차형식의 심플렉틱 기저에서 세 쌍의 q 값이 \\((1,1),(1,0),(0,1)\\)이다. \\(q(x)=0\\)인 벡터 수를 구하라. 답은 정수로 입력하라.",
    "why": "Arf 값은 1이다. 영점 수 공식은 \\(2^{5}-2^{2}=28\\)이다.",
    "written": {
      "type": "integer",
      "expected": "28"
    }
  },
  {
    "id": "gt02.lickorish.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매듭의 Seifert 행렬이 \\(S=\\begin{pmatrix}3&2\\\\1&4\\end{pmatrix}\\)이다. Arf 불변량과 행렬식의 쌍은?",
    "why": "\\(S-S^T\\)가 표준 심플렉틱 행렬이고 대각 성분의 곱은 짝수이다. \\(\\det(S+S^T)=48-9=39\\)이다.",
    "choices": [
      "(1,39)",
      "(0,10)",
      "(0,39)",
      "(1,10)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt02.lickorish.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매듭 \\(K,L\\)의 연결합 \\(J\\)에 대해 Jones 다항식의 값이 \\(V_J(i)=1\\)이다. \\(L\\)과 거울상 \\(\\overline K\\)의 연결합에 또 다른 행렬식 5인 매듭을 연결합한 결과의 Arf 불변량(0 또는 1)은? \\(V_U=1,t=A^{-4}\\)로 정규화한다. 답은 정수로 입력하라.",
    "why": "\\(V_J(i)=1\\)이면 두 Arf 값은 같다. 거울상을 취해도 행렬식과 Arf 값은 보존되므로 \\(L\\)과 \\(\\overline K\\)의 Arf 값은 합하면 0이다. 행렬식 5는 \\(-3\\pmod8\\)이어서 세 번째 매듭의 Arf 값이 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "gt02.lickorish.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "2성분 자명 링크에 매듭 공식 \\(V_L(i)=(-1)^{\\operatorname{Arf}(L)}\\)을 그대로 적용하려 한다. \\(V_U=1,t=A^{-4}\\)이고 분리된 자명 성분 추가 인자는 \\(-t^{1/2}-t^{-1/2}\\)이다. 올바른 판단은?",
    "why": "\\(t^{1/2}=e^{i\\pi/4}\\)를 택하면 값은 \\(-\\sqrt2\\)이다. 매듭 공식은 그대로 적용되지 않는다.",
    "choices": [
      "값은 반드시 1이다",
      "값은 반드시 -1이다",
      "값은 0이다",
      "값의 절댓값은 1이 아니므로 매듭 공식을 그대로 쓸 수 없다"
    ],
    "answerIndex": 3
  }
]);
MA.challenge.assignTopics("lickorish-kt",10,["gt02.lickorish.ch10"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt02.lickorish.ch07.q01",
  "gt02.lickorish.ch07.q02",
  "gt02.lickorish.ch07.q03",
  "gt02.lickorish.ch07.q04",
  "gt02.lickorish.ch07.q05",
  "gt02.lickorish.ch07.q06",
  "gt02.lickorish.ch07.q07",
  "gt02.lickorish.ch07.q08",
  "gt02.lickorish.ch07.q09",
  "gt02.lickorish.ch10.q01",
  "gt02.lickorish.ch10.q02",
  "gt02.lickorish.ch10.q03",
  "gt02.lickorish.ch10.q04",
  "gt02.lickorish.ch10.q05",
  "gt02.lickorish.ch10.q06",
  "gt02.lickorish.ch10.q07",
  "gt02.lickorish.ch10.q08",
  "gt02.lickorish.ch10.q09"
] });
