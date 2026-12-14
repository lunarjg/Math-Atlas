// Original bilingual chapter battles for lee-smooth.
'use strict';
MA.challenge.registerTopic("dt14.lee.ch01",[
  {
    "id": "dt14.lee.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^2\\setminus\\{0\\}\\)의 표준 매끄러운 구조에서 공간 전체를 정의역으로 하는 차트로 쓸 수 있는 것은?",
    "why": "항등사상은 열린 부분집합 위의 차트이다. 나머지는 단사성이 없다.",
    "choices": [
      "\\((x,y)\\mapsto x\\)",
      "\\((x,y)\\mapsto(x,y)\\)",
      "\\((x,y)\\mapsto(x^2,y^2)\\)",
      "\\((x,y)\\mapsto(x^2+y^2,0)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt14.lee.ch01.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "비가산 개의 실직선의 위상적 서로소 합이 다양체가 아닌 이유는?",
    "why": "각 성분은 서로소인 비어 있지 않은 열린집합이다. 가산 기저가 존재하면 각 성분에 서로 다른 기저 원소가 필요하다.",
    "choices": [
      "하우스도르프가 아니다",
      "국소 유클리드 공간이 아니다",
      "제2가산이 아니다",
      "연결이 아니다"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt14.lee.ch01.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 실직선의 차트 \\(x\\)와 양립하는 전역 차트는?",
    "why": "세제곱과 세제곱근은 한 방향의 전이가 원점에서 매끄럽지 않다. 절댓값은 단사가 아니다. 쌍곡사인은 매끄러운 역함수를 갖는다.",
    "choices": [
      "\\(x^3\\)",
      "\\(\\sqrt[3]{x}\\)",
      "\\(|x|\\)",
      "\\(\\sinh x\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt14.lee.ch01.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(S^3\\times\\mathbb R^4\\)의 다양체 차원을 구하라. 답은 정수로 입력하라.",
    "why": "곱 차트의 차원은 \\(3+4=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "dt14.lee.ch01.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(N,S\\)를 표준 \\(S^1\\) 위의 서로 마주 보는 두 점이라 하자. 곱다양체 \\(S^1\\times S^1\\)에서 두 곱차트의 정의역을 각각 \\((S^1\\setminus\\{N\\})^2\\)와 \\((S^1\\setminus\\{S\\})^2\\)로 잡는다. 두 정의역의 교집합은 연결 성분이 몇 개인가? 답은 정수로 입력하라.",
    "why": "교집합은 \\((S^1\\setminus\\{N,S\\})^2\\)이다. 각 원에서 두 점을 빼면 두 열린 호가 남고, 호 두 개의 곱은 연결이다. 따라서 연결 성분은 \\(2\\cdot2=4\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "dt14.lee.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 원점을 가진 직선은 두 실직선을 원점 이외에서 항등사상으로 붙여 얻는다. 어떤 판정이 옳은가?",
    "why": "두 복사본은 열린 차트이고 가산 기저를 합칠 수 있다. 그러나 두 원점의 임의의 근방은 원점 아닌 점을 공유한다.",
    "choices": [
      "전이는 매끄럽지만 하우스도르프 조건이 실패한다",
      "전이가 불연속이다",
      "제2가산 조건만 실패한다",
      "표준 실직선과 위상동형이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt14.lee.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "직사각형 \\([0,1]\\times[-1,1]\\)의 두 세로 변을 \\((0,t)\\sim(1,-t)\\)로 붙인다. 붙이는 곳에는 직사각형 양 끝의 작은 띠를 맞붙인 좌표를 사용한다. 몫에 대한 옳은 설명은?",
    "why": "붙이는 곳에서는 한쪽의 가로좌표를 평행이동하고 세로좌표의 부호를 바꾸면 두 반쪽이 하나의 좌표 근방이 된다. 모서리에서도 두 사분면이 한 반평면 근방으로 붙으므로 경계가 있는 매끄러운 곡면이다. 위쪽과 아래쪽 가로 변의 끝점이 서로 교차해 이어지므로 경계는 원 하나이다.",
    "choices": [
      "경계가 없다.",
      "경계가 원 두 개의 서로소 합이다.",
      "경계가 원 하나인 매끄러운 곡면이다.",
      "붙이는 곳의 이미지에서 하우스도르프 성질이 실패한다."
    ],
    "answerIndex": 2
  },
  {
    "id": "dt14.lee.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb{RP}^3\\)에서 \\(x_0\\ne0\\) 차트의 좌표를 \\((a,b,c)=(x_1/x_0,x_2/x_0,x_3/x_0)\\)로, \\(x_1\\ne0\\) 차트의 좌표를 \\((x_0/x_1,x_2/x_1,x_3/x_1)\\)로 둔다. \\((a,b,c)=(-1,2,3)\\)에서 전이 야코비 행렬식의 3배는? 답은 정수로 입력하라.",
    "why": "전이는 \\((1/a,b/a,c/a)\\)이다. 삼각 행렬의 대각 성분 곱은 \\(-1/a^4=-1\\)이므로 답은 \\(-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "dt14.lee.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "경계를 가진 다양체의 내부점은 경계 차트의 좌표 선택에 따라 반공간의 경계 초평면 위에 놓일 수 있다.",
    "why": "국소 호몰로지 또는 경계 불변성 정리에 의해 내부점과 경계점은 위상적으로 구별된다. 따라서 차트 선택으로 바뀌지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("lee-smooth",1,["dt14.lee.ch01"]);
MA.challenge.registerTopic("dt14.lee.ch02",[
  {
    "id": "dt14.lee.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 구조에서 \\(F:S^1\\to\\mathbb R\\)가 \\(F(x,y)=x^2-y\\)로 주어질 때 옳은 것은?",
    "why": "주변 유클리드 공간의 다항식 제한이므로 매끄럽다.",
    "choices": [
      "매끄럽다",
      "원점에서만 매끄럽지 않다",
      "전역 차트가 없으므로 매끄럽지 않다",
      "불연속이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt14.lee.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F:\\mathbb R\\to\\mathbb R^2\\)가 매끄러울 필요충분조건은?",
    "why": "곱 공간으로의 사상은 모든 성분이 매끄러울 때 그리고 그때에만 매끄럽다.",
    "choices": [
      "연속이다",
      "두 성분이 모두 매끄럽다",
      "한 성분만 매끄럽다",
      "상은 열린집합이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt14.lee.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 구조에서 \\(F(x)=x+x^3\\)에 대한 옳은 설명은?",
    "why": "도함수는 항상 양수이고 양 끝에서 무한대로 발산하므로 전단사이다. 역함수 정리로 역함수도 매끄럽다.",
    "choices": [
      "단사가 아니다",
      "전사가 아니다",
      "역함수가 원점에서 매끄럽지 않다",
      "미분동형사상이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt14.lee.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(t)=(t^2,t^3)\\), \\(G(u,v)=u-2v\\)일 때 \\((G\\circ F)\\prime(2)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "합성은 \\(t^2-2t^3\\)이고 도함수는 \\(2t-6t^2\\)이므로 \\(-20\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-20"
    }
  },
  {
    "id": "dt14.lee.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F:S^1\\to S^1\\), \\(F(z)=z^4\\)에서 \\(F^{-1}(i)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "각도 방정식 \\(4\\theta=\\pi/2\\pmod{2\\pi}\\)은 서로 다른 네 해를 준다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "dt14.lee.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F:[0,\\infty)\\to[0,\\infty)\\), \\(F(t)=(t-1)^2\\)에 대한 옳은 설명은?",
    "why": "다항식 확장이 있으므로 매끄럽다. 경계점 0은 내부점 1로, 내부점 1은 경계점 0으로 간다.",
    "choices": [
      "매끄럽지 않다",
      "경계점은 반드시 경계점으로 간다",
      "매끄럽고 경계와 내부 사이의 두 방향 이동이 모두 발생한다",
      "미분동형사상이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt14.lee.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F:\\mathbb R^2\\to\\mathbb R\\)를 원점에서 0, 그 밖에서 \\(F(x,y)=x^3y/(x^6+y^2)\\)로 정의한다. 옳은 것은?",
    "why": "원점을 지나는 직선에서 제한은 매끄럽다. 기울기 매개화 \\((at,bt)\\)에서 b가 0이 아니면 분모의 t 제곱을 약분할 수 있다. 그러나 곡선 \\(y=x^3\\)에서는 원점 밖에서 값이 일정하게 1/2이므로 불연속이다.",
    "choices": [
      "모든 원점 통과 직선에서 제한은 매끄럽지만 전체 사상은 불연속이다",
      "전체 사상은 연속이나 매끄럽지 않다",
      "전체 사상은 매끄럽다",
      "x축 제한이 불연속이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt14.lee.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb{RP}^1\\) 위의 사상 \\(F([x:y])=[x^2-y^2:2xy]\\)를 생각하라. 정의 가능성과 매끄러움을 확인한 뒤, \\(F^{-1}([1:0])\\)의 각 점에서 좌표 \\(y/x\\) (x가 0이 아닐 때) 또는 \\(x/y\\) (그 밖의 경우)와 목표 좌표 \\(v/u\\)를 사용한 도함수들의 제곱합을 구하라. 답은 정수로 입력하라.",
    "why": "두 동차 다항식은 공통 비자명 영점이 없고 같은 차수이므로 사상은 잘 정의되며 차트에서 분모가 0이 아닌 유리식이다. 역상은 두 좌표축이다. 각 좌표에서 식은 \\(2t/(1-t^2)\\), \\(2t/(t^2-1)\\)이므로 원점 도함수는 2와 -2, 제곱합은 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "dt14.lee.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "함수 \\(f_-:(-\\infty,0]\\to\\mathbb R\\)와 \\(f_+:[0,\\infty)\\to\\mathbb R\\)가 둘 다 경계까지 매끄럽고, \\(0\\)에서 함수값과 \\(1\\)차 및 \\(2\\)차 도함수가 일치한다고 하자. 그러면 두 함수를 붙여 얻는 함수는 \\(\\mathbb R\\) 위에서 매끄럽다.",
    "why": "왼쪽에서 \\(f_-(x)=-x^3\\), 오른쪽에서 \\(f_+(x)=x^3\\)를 택하면 \\(0\\)까지 \\(2\\)차 도함수가 모두 일치한다. 하지만 \\(3\\)차 도함수의 한쪽 값은 각각 \\(-6\\)과 \\(6\\)이므로 붙인 함수는 매끄럽지 않다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("lee-smooth",2,["dt14.lee.ch02"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "dt14.lee.ch01.q01",
  "dt14.lee.ch01.q02",
  "dt14.lee.ch01.q03",
  "dt14.lee.ch01.q04",
  "dt14.lee.ch01.q05",
  "dt14.lee.ch01.q06",
  "dt14.lee.ch01.q07",
  "dt14.lee.ch01.q08",
  "dt14.lee.ch01.q09",
  "dt14.lee.ch02.q01",
  "dt14.lee.ch02.q02",
  "dt14.lee.ch02.q03",
  "dt14.lee.ch02.q04",
  "dt14.lee.ch02.q05",
  "dt14.lee.ch02.q06",
  "dt14.lee.ch02.q07",
  "dt14.lee.ch02.q08",
  "dt14.lee.ch02.q09"
] });
