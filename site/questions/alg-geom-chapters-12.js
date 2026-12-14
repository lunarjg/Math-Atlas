// Original bilingual chapter battles for mumford-red.
'use strict';
MA.challenge.registerTopic("ag12.mumford.ch02",[
  {
    "id": "ag12.mumford.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb C\\) 위에서 \\(V((y-x)(xy-1))\\subset\\mathbb A^2\\)의 기약성분은?",
    "why": "영점집합은 대각선과 쌍곡선의 합집합이다. 각 좌표환 \\(\\mathbb C[x]\\), \\(\\mathbb C[x,x^{-1}]\\)는 정역이며 어느 곡선도 다른 곡선을 포함하지 않는다.",
    "choices": [
      "두 좌표축",
      "직선 \\(y=x\\)와 쌍곡선 \\(xy=1\\)",
      "두 점 \\((1,1)\\), \\((-1,-1)\\)만",
      "쌍곡선 \\(xy=1\\)만"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag12.mumford.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(V(y^2-4)\\subset\\mathbb A^2_{\\mathbb C}\\)의 모든 점에서 영이 되는 다항식은?",
    "why": "이 집합은 \\(y=2\\)와 \\(y=-2\\)의 합집합이다. \\(x(y^2-4)\\)는 두 직선에서 모두 영이지만 다른 선택지는 적어도 한 직선에서 항등적으로 영이 아니다.",
    "choices": [
      "\\((y-2)^2\\)",
      "\\(y^2+4\\)",
      "\\(x(y^2-4)\\)",
      "\\(x(y+2)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag12.mumford.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "기약 공간에서 공집합이 아닌 두 열린집합의 교집합은?",
    "why": "교집합이 비면 두 진닫힌집합의 합집합이 전체가 된다.",
    "choices": [
      "공집합이 아니다",
      "항상 한 점이다",
      "항상 닫혀 있다",
      "항상 전체이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag12.mumford.ch02.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(V(x(x-1)(x+2))\\subset\\mathbb A^1_{\\mathbb C}\\)의 기약 성분 수는? 답은 정수로 입력하라.",
    "why": "서로 다른 세 근이 각각 한 성분이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ag12.mumford.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 아핀 직선의 모든 무한 부분집합은 Zariski 조밀하다.",
    "why": "영이 아닌 일변수 다항식은 유한 개의 근만 가진다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag12.mumford.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(I=((x-1)^2(x+1),\\,(x-1)(x+1)^2)\\subset\\mathbb C[x,y]\\)에 관한 옳은 설명은?",
    "why": "공통인수 \\(x^2-1\\)을 빼면 남는 생성원 \\(x-1,x+1\\)이 단위 아이디얼을 생성한다. 따라서 \\(I=(x^2-1)=(x-1)\\cap(x+1)\\)은 소아이디얼은 아니지만 근기 아이디얼이며, 영점집합은 서로 평행한 두 직선 \\(x=\\pm1\\)이다.",
    "choices": [
      "소아이디얼이다.",
      "영점집합은 직선 \\(x=1\\) 하나이다.",
      "몫환에는 영이 아닌 멱영원이 있다.",
      "근기 아이디얼이며 영점집합의 기약성분은 두 개이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "ag12.mumford.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=V(y^2-x^3)\\)와 \\(Y=V(y)\\)를 복소 평면에서 생각하자. 옳은 것은?",
    "why": "\\((t^2,t^3)\\)의 상은 X 전체이므로 기약이다. 교집합은 원점이고 두 정의 아이디얼의 합으로 나눈 몫환은 \\(\\mathbb C[x]/(x^3)\\)이다.",
    "choices": [
      "X는 가약이다",
      "교집합은 한 점이고 아이디얼 합은 근기 아이디얼이 아니다",
      "교집합은 세 점이다",
      "아이디얼 합은 소아이디얼이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag12.mumford.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb A^3_{\\mathbb C}\\)에서 모든 정수 \\(n\\)에 대해 직선 \\(\\{(t,nt,0):t\\in\\mathbb C\\}\\)을 합하고 점 \\((0,0,1)\\)을 추가한다. 이 집합의 자리스키 폐포의 기약성분 차원들을 모두 더하라.",
    "why": "이 직선들은 평면 \\(z=0\\)에서 조밀하다. 동차부분 분해 \\(P(x,y,0)=\\sum_d P_d(x,y)\\)가 모든 직선에서 영이면 각 \\(P_d(1,n)\\)이 모든 정수 \\(n\\)에서 영이므로 \\(P_d=0\\)이다. 폐포는 평면과 그 밖의 고립점의 합집합이므로 기약성분 차원의 합은 \\(2+0=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ag12.mumford.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "좌표환 \\(\\mathbb C[x,y]/(y(y-1)(y-2))\\)의 멱등원은 \\(0\\)과 \\(1\\)을 포함하여 몇 개인가? 답은 정수로 입력하라.",
    "why": "세 인수가 생성하는 아이디얼은 쌍마다 서로소이다. 중국인의 나머지 정리에 따라 좌표환은 \\(\\mathbb C[x]^3\\)와 동형이다. 각 인자는 정역이므로 멱등원은 \\(0,1\\)뿐이고, 전체에서는 \\(2^3=8\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.assignTopics("mumford-red",2,["ag12.mumford.ch02"]);
MA.challenge.registerTopic("ag12.mumford.ch03",[
  {
    "id": "ag12.mumford.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f:\\mathbb A^1\\to\\mathbb A^2, t\\mapsto(t,t^2)\\)의 좌표환 당김에서 \\(y-x\\)의 상은?",
    "why": "좌표를 대입한다.",
    "choices": [
      "\\(t-t^2\\)",
      "\\(0\\)",
      "\\(t^2-t\\)",
      "\\(t^3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag12.mumford.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X=V(xy-2)\\subset\\mathbb A^2_{\\mathbb C}\\)에서 정칙함수 \\(x/y\\)와 같은 다항함수는?",
    "why": "\\(X\\) 위에서는 \\(1/y=x/2\\)이므로 \\(x/y=x^2/2\\)이다.",
    "choices": [
      "\\(x^2/2\\)",
      "\\(x^2\\)",
      "\\(y^2/2\\)",
      "\\(xy/2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag12.mumford.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f:\\mathbb A^1_{\\mathbb C}\\to\\mathbb A^1_{\\mathbb C}, t\\mapsto t^2\\)의 당김에 대해 옳은 것은?",
    "why": "다항식 대입은 단사이나 홀수 차수 단항식은 상에 없다.",
    "choices": [
      "전사이나 단사가 아니다",
      "단사이나 전사가 아니다",
      "동형이다",
      "영사상이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag12.mumford.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(X=V(x^2-x,y^2-y)\\subset\\mathbb A^2_{\\mathbb C}\\)에서 \\(f(x,y)=x+2y\\)라 하자. \\(f\\)가 \\(X\\) 위에서 갖는 서로 다른 값의 개수는? 답은 정수로 입력하라.",
    "why": "각 좌표는 \\(0\\) 또는 \\(1\\)이다. 네 가지 조합에서 서로 다른 값 \\(0,1,2,3\\)이 나온다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ag12.mumford.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 아핀 대수집합 사이의 모든 정칙사상은 Zariski 연속이다.",
    "why": "다항식 방정식의 역상은 당김으로 얻는 다항식 방정식의 영점집합이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag12.mumford.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=V(xy-1)\\subset\\mathbb A^2_{\\mathbb C}\\)에서 \\(f(x,y)=(x,x+y)\\)로 주어진 사상 \\(f:X\\to\\mathbb A^2_{\\mathbb C}\\)의 상을 대상 좌표 \\((u,v)\\)로 나타내면?",
    "why": "\\(u=x\\), \\(v-u=y\\)이므로 상은 \\(u(v-u)=1\\)을 만족한다. 역으로 이 식을 만족하는 \\((u,v)\\)에 대해 \\((x,y)=(u,v-u)\\)는 \\(X\\)에 속하고 \\((u,v)\\)로 간다.",
    "choices": [
      "\\(D(u)\\)",
      "\\(V(uv-1)\\)",
      "\\(V(u(v-u)-1)\\)",
      "\\(V(v-u)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag12.mumford.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb A^1_{\\mathbb C}\\)의 다항함수 세 개 \\((f_1,f_2,f_3)\\)가 좌표 \\((u,v,w)\\)의 \\(V(uv-1)\\subset\\mathbb A^3_{\\mathbb C}\\)로 가는 정칙사상을 정의할 필요충분조건은?",
    "why": "\\(f_1f_2=1\\)이어야 하고, \\(\\mathbb C[t]\\)의 가역원은 영이 아닌 상수뿐이므로 \\(f_1,f_2\\)는 서로 역수인 상수이다. 셋째 좌표는 식에 나타나지 않으므로 임의의 다항식이다.",
    "choices": [
      "\\(f_1(0)f_2(0)=1\\)인 모든 순서삼중쌍",
      "세 다항식이 모두 상수일 때에만",
      "\\(f_1+f_2=1\\)인 모든 순서삼중쌍",
      "\\(c\\ne0\\)이 상수이고 \\(h\\in\\mathbb C[t]\\)인 \\((c,c^{-1},h)\\) 꼴일 때에만"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag12.mumford.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f:\\mathbb A^2_{\\mathbb C}\\to\\mathbb A^2_{\\mathbb C},(x,y)\\mapsto(x+y,xy)\\)에서 \\((4,4)\\)와 \\((4,3)\\) 위의 서로 다른 점의 수를 각각 구하고 후자에서 전자를 빼라. 답은 정수로 입력하라.",
    "why": "첫 섬유는 중근 2로 한 점, 둘째는 근 1,3의 두 순서쌍이다. 따라서 2-1=1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ag12.mumford.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F:\\mathbb A^2_{\\mathbb C}\\to\\mathbb A^2_{\\mathbb C}\\), \\(F(x,y)=(x^2,y+x)\\)라 하자. \\(\\mathbb C[x,y]\\)를 당김의 상인 \\(\\mathbb C[x^2,y+x]\\) 위의 자유 가군으로 볼 때 그 랭크는? 답은 정수로 입력하라.",
    "why": "\\(v=y+x\\)로 두면 \\(\\mathbb C[x,y]=\\mathbb C[x,v]\\)이다. \\(x\\)의 짝수 지수와 홀수 지수를 분리하면 \\(A(x^2,v)+xB(x^2,v)\\)로 유일하게 쓸 수 있다. 따라서 가군의 기저는 \\(1,x\\)이고 랭크는 \\(2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("mumford-red",3,["ag12.mumford.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ag12.mumford.ch02.q01",
  "ag12.mumford.ch02.q02",
  "ag12.mumford.ch02.q03",
  "ag12.mumford.ch02.q04",
  "ag12.mumford.ch02.q05",
  "ag12.mumford.ch02.q06",
  "ag12.mumford.ch02.q07",
  "ag12.mumford.ch02.q08",
  "ag12.mumford.ch02.q09",
  "ag12.mumford.ch03.q01",
  "ag12.mumford.ch03.q02",
  "ag12.mumford.ch03.q03",
  "ag12.mumford.ch03.q04",
  "ag12.mumford.ch03.q05",
  "ag12.mumford.ch03.q06",
  "ag12.mumford.ch03.q07",
  "ag12.mumford.ch03.q08",
  "ag12.mumford.ch03.q09"
] });
