// Original bilingual chapter battles for ratcliffe-fhm.
'use strict';
MA.challenge.registerTopic("gt08.ratcliffe.ch04",[
  {
    "id": "gt08.ratcliffe.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원 반전에서 \\(3+4i\\)의 상은?",
    "why": "반전 공식 \\(z/|z|^2\\)에서 분모는 25이다.",
    "choices": [
      "\\(3-4i\\)",
      "\\((3+4i)/25\\)",
      "\\((3-4i)/25\\)",
      "\\((3+4i)/5\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt08.ratcliffe.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "확장 복소평면에서 원점을 지나지 않는 직선에 무한원점을 더한 집합을 단위원 반전으로 보낸 상은?",
    "why": "일반화된 원은 일반화된 원으로 옮겨진다. 상에는 무한원점의 상인 원점이 포함되지만, 원래 집합에 원점이 없으므로 상에는 무한원점이 없다. 따라서 원점을 지나는 원이다.",
    "choices": [
      "원점을 지나지 않는 직선",
      "원점을 지나는 직선",
      "원점을 지나는 원",
      "원점을 지나지 않는 원"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt08.ratcliffe.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 Möbius 사상 \\(f(z)=(z-1)/(z+2)\\)에서 무한원점으로 가는 점은?",
    "why": "분모가 0이고 분자는 0이 아닌 점은 -2이다.",
    "choices": [
      "\\(-2\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(-1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt08.ratcliffe.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "교차비를 \\((a,b;c,d)=\\frac{(a-c)(b-d)}{(a-d)(b-c)}\\)로 정의하며 \\(d=\\infty\\)이면 극한으로 해석한다. \\((0,3;2,\\infty)\\)의 값을 구하라. 답은 정수로 입력하라.",
    "why": "\\(d\\to\\infty\\)이면 \\((b-d)/(a-d)\\to1\\)이므로 교차비는 \\((0-2)/(3-2)=-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "gt08.ratcliffe.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원점 중심의 반전이 점 \\((2,1)\\)을 \\((8,4)\\)로 보낸다. 반전 반지름의 제곱을 구하라. 답은 정수로 입력하라.",
    "why": "배율은 4이고 원래 거리의 제곱은 5이므로 \\(r^2=20\\)이다.",
    "written": {
      "type": "integer",
      "expected": "20"
    }
  },
  {
    "id": "gt08.ratcliffe.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원 반전 \\(I\\)와 중심 0, 반지름 2인 원의 반전 \\(J\\)에 대해 \\(J\\circ I\\)의 확장 복소평면에서 고정점은 무엇이며 방향을 보존하는가?",
    "why": "합성은 \\(z\\mapsto4z\\)이다. 확장 복소평면에서 0과 무한원점만 고정하고 두 번의 방향 반전으로 방향을 보존한다.",
    "choices": [
      "모든 점, 보존",
      "0만, 반전",
      "0과 무한원점, 반전",
      "0과 무한원점, 보존"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt08.ratcliffe.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 Möbius 사상이 단위원을 집합으로 보존하면 반드시 원판 내부도 보존한다는 주장에 대한 반례는?",
    "why": "\\(1/z\\)는 단위원을 보존하지만 내부와 외부를 교환한다. 나머지는 회전이다.",
    "choices": [
      "\\(iz\\)",
      "\\(1/z\\)",
      "\\(-z\\)",
      "\\(-iz\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt08.ratcliffe.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원 반전으로 원 \\((x-2)^2+y^2=1\\)을 보낸 뒤 중심의 x좌표를 3배 한 정수를 구하라.",
    "why": "새 좌표를 \\((u,v)\\)라 하면 역반전 대입으로 \\(1-4u+3(u^2+v^2)=0\\)을 얻는다. 중심은 \\((2/3,0)\\)이므로 답은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "gt08.ratcliffe.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "확장 복소평면에서 서로 다른 세 점을 각각 고정하는 방향 반전 반전기하 사상은 존재하지 않는다.",
    "why": "복소켤레는 방향을 반전하지만 실수축과 무한원점을 모두 고정한다. 세 점에 의한 유일성은 복소 Möbius 사상에 적용된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("ratcliffe-fhm",4,["gt08.ratcliffe.ch04"]);
MA.challenge.registerTopic("gt08.ratcliffe.ch05",[
  {
    "id": "gt08.ratcliffe.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "상반평면에서 \\(z\\mapsto z+5\\)의 등거리 유형은?",
    "why": "내부 고정점 없이 경계의 무한원점만 고정하므로 포물형이다.",
    "choices": [
      "타원형",
      "쌍곡형",
      "포물형",
      "반사"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt08.ratcliffe.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "상반평면에서 \\(z\\mapsto-\\bar z\\)의 고정점 집합은?",
    "why": "고정 조건은 실수부가 0이라는 것이다. 양의 허수축은 측지선이다.",
    "choices": [
      "양의 허수축",
      "실수축",
      "공집합",
      "점 \\(i\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt08.ratcliffe.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "곡률 \\(-1\\)인 Poincaré 상반평면에서 \\(i\\)와 \\(7i\\)의 쌍곡거리는?",
    "why": "두 점을 잇는 수직선은 측지선이고 거리 적분은 \\(\\int_1^7 dt/t=\\log 7\\)이다.",
    "choices": [
      "\\(7\\)",
      "\\(0\\)",
      "\\(2\\log 7\\)",
      "\\(\\log 7\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt08.ratcliffe.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "상반평면의 방향 보존 등거리 \\(f(z)=-1/z\\)의 위수, 즉 \\(f^n=\\operatorname{id}\\)인 최소 양의 정수 \\(n\\)을 구하라.",
    "why": "\\(f(f(z))=-1/(-1/z)=z\\)이고 \\(f(2i)=i/2\\ne2i\\)이므로 위수는 \\(2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "gt08.ratcliffe.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "행렬 \\(A=\\left(\\begin{smallmatrix}2&1\\\\1&1\\end{smallmatrix}\\right)\\)이 나타내는 상반평면 등거리의 경계 고정점 두 개의 곱을 구하라. 답은 정수로 입력하라.",
    "why": "행렬식은 1이고 고정점 방정식은 \\(x^2-x-1=0\\)이다. 근의 곱은 -1이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "gt08.ratcliffe.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반평면에서 \\(F(z)=-4\\bar z\\)에 대한 올바른 설명은?",
    "why": "방향을 반전하고 제곱은 \\(16z\\)이다. 제곱에 내부 고정점이 없으므로 F에도 없다. 따라서 활주반사이다.",
    "choices": [
      "측지선 반사",
      "활주반사",
      "포물형 방향 보존 등거리",
      "내부 한 점을 고정하는 회전"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt08.ratcliffe.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반평면에서 수직 측지선 \\(x=a\\)에 대한 반사를 \\(R_a\\)라 하자. \\(R_4\\circ R_1\\), 즉 \\(R_1\\)을 먼저 적용한 합성의 유형은?",
    "why": "각 반사는 \\(z\\mapsto2a-\\bar z\\)이다. 합성은 \\(z\\mapsto z+6\\)으로 포물형이다.",
    "choices": [
      "타원형 회전",
      "쌍곡형 이동",
      "포물형 등거리",
      "항등사상"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt08.ratcliffe.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반평면에서 \\(A(z)=2z\\), \\(B(z)=z+3\\)이다. 교환자 \\(A\\circ B\\circ A^{-1}\\circ B^{-1}\\)를 \\(z\\mapsto z+c\\)로 쓸 때 정수 c를 구하라.",
    "why": "\\(ABA^{-1}(z)=z+6\\)이고 여기에 \\(B^{-1}(z)=z-3\\)을 먼저 적용하면 \\(z+3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "gt08.ratcliffe.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "쌍곡평면의 방향 보존 등거리가 이상경계의 서로 다른 두 점을 각각 고정하면, 반드시 그 두 점을 잇는 측지선의 모든 내부 점도 고정한다.",
    "why": "\\(z\\mapsto 3z\\)는 0과 무한원점을 고정하지만 그 사이의 허수축을 따라 이동하며 내부 점을 고정하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("ratcliffe-fhm",5,["gt08.ratcliffe.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt08.ratcliffe.ch04.q01",
  "gt08.ratcliffe.ch04.q02",
  "gt08.ratcliffe.ch04.q03",
  "gt08.ratcliffe.ch04.q04",
  "gt08.ratcliffe.ch04.q05",
  "gt08.ratcliffe.ch04.q06",
  "gt08.ratcliffe.ch04.q07",
  "gt08.ratcliffe.ch04.q08",
  "gt08.ratcliffe.ch04.q09",
  "gt08.ratcliffe.ch05.q01",
  "gt08.ratcliffe.ch05.q02",
  "gt08.ratcliffe.ch05.q03",
  "gt08.ratcliffe.ch05.q04",
  "gt08.ratcliffe.ch05.q05",
  "gt08.ratcliffe.ch05.q06",
  "gt08.ratcliffe.ch05.q07",
  "gt08.ratcliffe.ch05.q08",
  "gt08.ratcliffe.ch05.q09"
] });
