// Original bilingual chapter battles for lax-fa.
'use strict';
MA.challenge.registerTopic("fa03.lax.ch04",[
  {
    "id": "fa03.lax.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 유클리드 공간 \\(\\mathbb R^2\\)에서 \\(f(t,0)=3t\\)인 연속 선형 범함수의 노름 보존 연장의 노름은?",
    "why": "부분공간에서 노름은 \\(3\\)이며 Hahn–Banach 연장은 이를 보존한다.",
    "choices": [
      "\\(1\\)",
      "\\(3\\)",
      "\\(4\\)",
      "\\(9\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa03.lax.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 노름공간 \\(X\\)의 닫힌 진부분공간 \\(M\\)과 \\(x\\notin M\\)에 대해 항상 가능한 것은?",
    "why": "몫공간에서 \\(x+M\\)을 분리하는 연속 선형 범함수를 Hahn–Banach로 얻는다.",
    "choices": [
      "모든 연속 선형 범함수가 \\(x\\)에서 소멸",
      "\\(M\\)이 조밀함",
      "\\(M\\)에서 소멸하고 \\(x\\)에서 1인 연속 선형 범함수 존재",
      "\\(X\\)가 유한차원임"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa03.lax.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 노름공간에서 연속 실수 선형 범함수 \\(u\\)를 실수부로 갖는 복소 선형 범함수를 주는 공식은?",
    "why": "복소 선형성은 허수부가 \\(-u(ix)\\)임을 강제한다.",
    "choices": [
      "\\(u(x)-iu(ix)\\)",
      "\\(u(x)+iu(ix)\\)",
      "\\(iu(x)\\)",
      "\\(u(ix)-iu(x)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa03.lax.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 \\(\\ell^1_2\\)에서 \\(M=\\{(t,t):t\\in\\mathbb R\\}\\)까지 점 \\((7,1)\\)의 거리를 구하라. 답은 정수로 입력하라.",
    "why": "삼각부등식으로 \\(|7-t|+|1-t|\\ge6\\)이고 \\(t=1\\)에서 등호이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "fa03.lax.ch04.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 노름공간의 조밀한 선형 부분공간에서 소멸하는 연속 선형 범함수는 영 범함수이다.",
    "why": "연속성으로 폐포 전체에서 소멸한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa03.lax.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(\\ell^\\infty_3\\)의 부분공간 \\(M=\\{(s,t,s+t):s,t\\in\\mathbb R\\}\\)에서 \\(f(s,t,s+t)=3s+t\\)라 하자. \\(f\\)의 모든 노름 보존 연장 \\(F(x)=ax_1+bx_2+cx_3\\)의 계수 \\((a,b,c)\\)는?",
    "why": "연장 조건은 \\((a,b,c)=(3-c,1-c,c)\\)이다. 쌍대 노름은 \\(|3-c|+|1-c|+|c|\\)이며, \\(|3-c|+|c|\\ge3\\)이므로 \\(c=1\\)에서만 최솟값 3을 달성한다. Hahn–Banach 정리에 의해 이 최솟값이 제한 범함수의 노름이다.",
    "choices": [
      "\\((3,1,0)\\)만",
      "\\(0\\le c\\le3\\)인 모든 \\((3-c,1-c,c)\\)",
      "\\((0,-2,3)\\)만",
      "\\((2,0,1)\\)만"
    ],
    "answerIndex": 3
  },
  {
    "id": "fa03.lax.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 유클리드 평면의 서로소 닫힌 볼록집합 \\(A=\\{(x,y):y\\ge e^x\\}\\), \\(B=\\{(x,0):x\\in\\mathbb R\\}\\)에 대한 옳은 설명은?",
    "why": "\\(y>0\\)은 \\(A\\)에서, \\(y=0\\)은 \\(B\\)에서 성립한다. 두 집합의 거리가 0이므로 양의 균일 간격은 불가능하다.",
    "choices": [
      "선형 분리가 불가능하다",
      "한쪽에서 엄격한 선형 분리는 가능하지만 양의 균일 간격은 불가능하다",
      "두 집합의 거리는 1이다",
      "양의 균일 간격으로 분리 가능하다"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa03.lax.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 \\(\\ell^1_3\\)에서 \\(M=\\{(z,w,z+w):z,w\\in\\mathbb C\\}\\)이고 \\(f(z,w,z+w)=4z+(2+4i)w\\)이다. \\(f\\)의 노름을 보존하는 연장 범함수 \\(F\\)에 대해 \\(2\\|F\\|\\)를 구하라. 답은 정수로 입력하라.",
    "why": "연장 계수는 \\((4-c,2+4i-c,c)\\)이고 쌍대 노름은 \\(c\\)에서 세 점 \\(0,4,2+4i\\)까지 거리의 최댓값이다. 세 점의 외심 \\(c_0=2+3i/2\\)에서 그 거리는 모두 \\(5/2\\)이다. \\(c_0\\)는 각각 가중치 \\(5/16,5/16,3/8\\)인 세 점의 볼록결합이므로, 임의의 \\(c\\)에서 거리 제곱들의 같은 가중평균은 \\(25/4+|c-c_0|^2\\)이다. 따라서 최댓값은 \\(5/2\\)보다 작을 수 없고 \\(c=c_0\\)에서 달성된다. Hahn–Banach 정리로 최소 연장 노름은 제한 범함수의 노름과 같다. 답은 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "fa03.lax.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(\\ell^1_4\\)에서 \\(M=\\operatorname{span}\\{(1,1,0,0),(0,0,1,-1)\\}\\)라 하자. \\(F\\)는 \\(M\\)에서 소멸하고 \\(F(1,0,1,0)=6,\\ F(1,0,0,1)=6,\\ F(1,0,-1,0)=2\\)를 만족한다. 연속 선형 범함수 \\(F\\)의 노름을 구하라. 답은 정수로 입력하라.",
    "why": "\\(M\\) 위에서의 소멸 조건으로 계수는 \\((a,-a,b,b)\\)이다. 첫 두 값은 같은 제약 \\(a+b=6\\)을 주고 세 번째 값은 \\(a-b=2\\)를 준다. \\((a,b)=(4,2)\\)이고 쌍대 노름은 계수 절댓값의 최댓값 \\(4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("lax-fa",4,["fa03.lax.ch04"]);
MA.challenge.registerTopic("fa03.lax.ch09",[
  {
    "id": "fa03.lax.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 \\(\\ell^1_4\\)의 연속 쌍대에서 계수 \\((2,-5,1,3)\\)인 범함수의 노름은?",
    "why": "쌍대 노름은 최대 절댓값이다.",
    "choices": [
      "\\(2\\)",
      "\\(3\\)",
      "\\(5\\)",
      "\\(11\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa03.lax.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 Banach 공간 \\(X\\)에서 정준 사상 \\(J:X\\to X^{**}\\)이 전사라는 조건의 이름은?",
    "why": "정준 사상의 전사성이 반사성의 정의이다.",
    "choices": [
      "반사성",
      "분리 가능성",
      "균등 볼록성",
      "유한차원성"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa03.lax.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 Banach 공간 \\(X\\)의 유계 선형 연산자 \\(T:X\\to X\\)에 대해 연속 쌍대의 전치 \\(T^*f=f\\circ T\\)의 핵은?",
    "why": "\\(f\\circ T=0\\)은 치역 전체에서 \\(f\\)가 소멸한다는 뜻이다.",
    "choices": [
      "\\((\\ker T)^\\perp\\)",
      "\\((\\operatorname{ran}T)^\\perp\\)",
      "\\(X^*\\)",
      "\\(\\operatorname{ran}T^*\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa03.lax.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 \\(\\mathbb R^5\\)에서 \\(M\\)이 독립인 두 벡터로 생성된다. 연속 쌍대에서 소멸자 \\(M^\\perp\\)의 차원은? 답은 정수로 입력하라.",
    "why": "두 독립 선형 조건을 부과하므로 차원은 \\(5-2=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "fa03.lax.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 Banach 공간에서 약수렴하는 모든 수열은 노름 수렴한다.",
    "why": "실수 \\(\\ell^2\\)의 표준 단위벡터는 약하게 0으로 수렴하지만 노름은 항상 1이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa03.lax.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 Banach 공간 사이의 유계 선형 사상 \\(T:X\\to Y\\)에서 연속 쌍대 전치 \\(T^*\\)가 단사이나 \\(T\\)는 전사가 아닌 예는?",
    "why": "\\(\\ell^1\\hookrightarrow\\ell^2\\)의 치역은 유한 지지 수열을 포함하여 조밀하지만 전사가 아니다. 조밀성으로 전치는 단사이다. 예를 들어 \\((1/n)_n\\)은 \\(\\ell^2\\)에 속하지만 \\(\\ell^1\\)에 속하지 않는다.",
    "choices": [
      "\\(0:\\mathbb R\\to\\mathbb R\\)",
      "\\(I:\\ell^2\\to\\ell^2\\)",
      "\\(\\ell^1\\hookrightarrow\\ell^2\\)",
      "\\(t\\mapsto(t,0):\\mathbb R\\to\\mathbb R^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa03.lax.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(\\ell^\\infty=(\\ell^1)^*\\)에서 \\(M=c_{00}\\)를 유한 지지 열의 공간이라 하자. \\(M\\)의 노름 폐포와 약별 \\(\\sigma(\\ell^\\infty,\\ell^1)\\) 폐포는 각각 무엇인가?",
    "why": "유한 절단으로 균등 근사되는 열은 정확히 \\(c_0\\)의 열이다. 한편 \\(x\\in\\ell^\\infty\\)의 절단 \\(x^{(n)}\\)과 \\(a\\in\\ell^1\\)의 쌍대 쌍에 대해 \\(|\\langle x-x^{(n)},a\\rangle|\\le\\|x\\|_\\infty\\sum_{k>n}|a_k|\\to0\\)이다. 따라서 모든 \\(x\\)가 약별 극한으로 나타난다.",
    "choices": [
      "\\(c_0,\\ c_0\\)",
      "\\(\\ell^\\infty,\\ \\ell^\\infty\\)",
      "\\(c_{00},\\ c_0\\)",
      "\\(c_0,\\ \\ell^\\infty\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fa03.lax.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(\\ell^\\infty_4\\)에서 \\(M=\\{x:x_1+x_2+x_3=0,\\ x_1-x_2+x_4=0\\}\\)이다. \\(p=(10,2,0,0)\\)에 대해 몫노름 \\(\\|p+M\\|\\)을 구하라. 답은 정수로 입력하라.",
    "why": "두 제약의 합인 범함수 \\(2x_1+x_3+x_4\\)는 \\(M\\)에서 소멸하고 쌍대 노름이 4이며 \\(p\\)에서 20이다. 따라서 몫노름은 5 이상이다. \\(q=(5,2,5,5)\\)는 두 제약의 값이 각각 \\(12,8\\)로 \\(p\\)와 같고 최대 노름이 5여서 하계를 달성한다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "fa03.lax.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(H=\\ell^2(\\mathbb N)\\)에서 \\(S\\)는 오른쪽 이동이다. \\(T:H\\to H\\oplus\\mathbb R\\)를 \\(Tx=(S^3x,x_1+x_4)\\)로 정의하자. 연속 쌍대를 취한 전치 \\(T^*\\)의 영공간 차원은? 답은 정수로 입력하라.",
    "why": "Riesz 표현으로 쌍대 원소를 \\((y,a)\\)로 나타내면 \\(T^*(y,a)=(S^*)^3y+a(e_1+e_4)\\)이다. 영이 되려면 \\(y_4=y_7=-a\\)이고 그 외 \\(j\\ge4\\)인 \\(y_j\\)는 모두 0이어야 한다. \\(y_1,y_2,y_3,a\\)가 자유로워 차원은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("lax-fa",9,["fa03.lax.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fa03.lax.ch04.q01",
  "fa03.lax.ch04.q02",
  "fa03.lax.ch04.q03",
  "fa03.lax.ch04.q04",
  "fa03.lax.ch04.q05",
  "fa03.lax.ch04.q06",
  "fa03.lax.ch04.q07",
  "fa03.lax.ch04.q08",
  "fa03.lax.ch04.q09",
  "fa03.lax.ch09.q01",
  "fa03.lax.ch09.q02",
  "fa03.lax.ch09.q03",
  "fa03.lax.ch09.q04",
  "fa03.lax.ch09.q05",
  "fa03.lax.ch09.q06",
  "fa03.lax.ch09.q07",
  "fa03.lax.ch09.q08",
  "fa03.lax.ch09.q09"
] });
