// Original bilingual chapter battles for coddington-levinson.
'use strict';
MA.challenge.registerTopic("od03.coddington.ch04",[
  {
    "id": "od03.coddington.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(Y'=A(z)Y\\)에서 \\(A(z)\\)가 원점에 제거 불가능한 고립 특이점을 갖는다. 원점이 제1종 특이점일 조건은?",
    "why": "계수의 극 차수가 정확히 1이어야 한다.",
    "choices": [
      "제거 가능",
      "단순극",
      "이중극",
      "본질적 특이점"
    ],
    "answerIndex": 1
  },
  {
    "id": "od03.coddington.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(zY'=RY\\), \\(R=\\operatorname{diag}(2,-1)\\)의 기본행렬은?",
    "why": "각 성분은 \\(z^r\\)이고 두 열은 독립이다.",
    "choices": [
      "\\(\\operatorname{diag}(e^{2z},e^{-z})\\)",
      "\\(\\operatorname{diag}(z^{-2},z)\\)",
      "\\(\\operatorname{diag}(z^2,z^{-1})\\)",
      "\\(I\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "od03.coddington.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(zY'=RY\\), \\(R=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\)의 양의 방향 모노드로미는? 기본행렬 \\(I+R\\log z\\)를 사용한다.",
    "why": "\\(R^2=0\\)이므로 \\(e^{2\\pi iR}=I+2\\pi iR\\)이다.",
    "choices": [
      "\\(I+2\\pi iR\\)",
      "\\(I\\)",
      "\\(R\\)",
      "\\(I-2\\pi iR\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "od03.coddington.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(zy'= -3y\\)의 영이 아닌 해의 Laurent 최저 지수를 구하라. 답은 정수로 입력하라.",
    "why": "해는 \\(Cz^{-3}\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "od03.coddington.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(zY'=\\operatorname{diag}(1,2,-2)Y\\)의 원점에서 정칙인 해 공간의 복소 차원은? 답은 정수로 입력하라.",
    "why": "양의 지수 두 개만 정칙 해를 준다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "od03.coddington.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(zu'=u+zv,\\ zv'=0\\)의 모든 해에 대한 설명 중 옳은 것은? 정칙성은 원점에서 판단한다.",
    "why": "\\(v=C\\), \\((u/z)'=C/z\\)이므로 \\(u=z(D+C\\log z)\\)이다.",
    "choices": [
      "모든 해가 정칙이다",
      "정칙 해 공간은 1차원이다",
      "영이 아닌 정칙 해는 없다",
      "모든 해에 로그가 필요하다"
    ],
    "answerIndex": 1
  },
  {
    "id": "od03.coddington.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(zY'=(R+zB)Y\\), \\(R=\\operatorname{diag}(0,1)\\)이다. \\(Y=\\sum_{n\\ge0}v_nz^n\\), \\(v_0=e_1\\)인 정칙 해가 존재할 필요충분조건은? 여기서 B는 상수행렬이다.",
    "why": "\\((I-R)v_1=Be_1\\)의 가해 조건은 \\(B_{21}=0\\)이다. 이후 \\(nI-R\\)은 가역이고 역행렬이 \\(O(1/n)\\)이므로 급수가 수렴한다.",
    "choices": [
      "\\(B_{11}=0\\)",
      "\\(B_{12}=0\\)",
      "\\(B_{22}=0\\)",
      "\\(B_{21}=0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "od03.coddington.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(zY'=RY\\), \\(R=\\begin{pmatrix}2&1&0\\\\0&2&0\\\\0&0&-1\\end{pmatrix}\\)의 원점에서 유리형인 해 공간의 복소 차원을 구하라. 답은 정수로 입력하라.",
    "why": "크기 2 Jordan 블록에서 로그 없는 해는 하나이고, \\(z^{-1}\\) 해도 허용된다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "od03.coddington.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "제1종 특이점 근방에서 잔차행렬의 대각합이 정수이면, 원점 주위 모노드로미의 행렬식은 1이다.",
    "why": "Liouville 공식에 의해 모노드로미 행렬식은 \\(\\exp(2\\pi i\\operatorname{tr} R)\\)이고, \\(\\operatorname{tr} R\\)가 정수이면 1이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("coddington-levinson",4,["od03.coddington.ch04"]);
MA.challenge.registerTopic("od03.coddington.ch05",[
  {
    "id": "od03.coddington.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(Y'=z^{-3}BY\\), \\(B\\ne0\\) 상수행렬의 계수 극 차수에서 1을 뺀 Poincaré 계수는?",
    "why": "극 차수는 3이다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 2
  },
  {
    "id": "od03.coddington.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(y'=2z^{-3}y\\)의 영이 아닌 해는?",
    "why": "\\(2z^{-3}\\)의 원시함수는 \\(-z^{-2}\\)이다.",
    "choices": [
      "\\(e^{-1/z^2}\\)",
      "\\(e^{1/z^2}\\)",
      "\\(z^2\\)",
      "\\(e^{2/z}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "od03.coddington.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(y=e^{1/z}\\)가 \\(z=re^{i\\theta}\\), \\(r\\to0^+\\)에서 0으로 수렴하는 방향은?",
    "why": "절댓값은 \\(e^{\\cos\\theta/r}\\)이다.",
    "choices": [
      "\\(\\theta=0\\)",
      "\\(\\theta=\\pi/3\\)",
      "\\(\\theta=\\pi/2\\)",
      "\\(\\theta=\\pi\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "od03.coddington.ch05.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(y'=(4z^{-2}-2z^{-1})y\\)의 해를 \\(Cz^me^{a/z}\\)로 쓸 때 정수 \\(a\\)는?",
    "why": "로그미분에서 \\(-a=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-4"
    }
  },
  {
    "id": "od03.coddington.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(Y'=z^{-2}\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}Y\\)에서 원점까지 정칙 연장되는 해 공간의 복소 차원은? 답은 정수로 입력하라.",
    "why": "\\(v=C, u=D-C/z\\)이므로 \\(C=0\\)이어야 한다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "od03.coddington.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(u'=z^{-2}v,\\ v'=0\\)에 \\(Y=\\operatorname{diag}(z^{-1},1)X\\)를 적용하면?",
    "why": "\\(u=x_1/z\\)를 미분하면 \\(zx_1'=x_1+x_2\\), \\(zx_2'=0\\)이다.",
    "choices": [
      "\\(zX'=0\\)",
      "\\(zX'=\\begin{pmatrix}-1&1\\\\0&0\\end{pmatrix}X\\)",
      "\\(zX'=\\begin{pmatrix}1&1\\\\0&0\\end{pmatrix}X\\)",
      "\\(zX'=\\begin{pmatrix}1&0\\\\1&0\\end{pmatrix}X\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "od03.coddington.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(z^2y'=y-z\\)의 형식적 멱급수 해에 대한 설명은?",
    "why": "\\(a_0=0,a_1=1,a_n=(n-1)a_{n-1}\\)이므로 \\(a_n=(n-1)!\\)이고 수렴반경은 0이다.",
    "choices": [
      "형식해가 없다",
      "유일한 형식해는 발산한다",
      "유일한 형식해는 다항식이다",
      "서로 다른 두 수렴 형식해가 있다"
    ],
    "answerIndex": 1
  },
  {
    "id": "od03.coddington.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(y(z)=e^{1/z^2+1/z}\\)라 하자. \\(k=0,1,\\ldots,7\\) 중 \\(z=re^{ik\\pi/4}\\), \\(r\\to0^+\\)에서 \\(y(z)\\)가 0으로 수렴하게 하는 \\(k\\)는 몇 개인가? 답은 정수로 입력하라.",
    "why": "\\(\\log|y|=r^{-2}\\cos(k\\pi/2)+r^{-1}\\cos(k\\pi/4)\\)이다. 주항이 음인 \\(k=2,6\\)과 주항이 0이지만 다음 항이 음인 \\(k=3,5\\)에서만 감쇠한다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "od03.coddington.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "계수행렬 \\(A(z)\\)의 대각합이 원점에서 이중극을 가지면, 원점에서 가역 유리형인 게이지로 \\(Y'=A(z)Y\\)를 극이 최대 단순극인 계로 바꿀 수 있다.",
    "why": "\\(Y=G X\\)이면 새 계수의 대각합은 \\(\\operatorname{tr} A-(\\det G)'/(\\det G)\\)이다. 영이 아닌 유리형 함수의 로그 미분은 최대 단순극이므로 이중극은 사라지지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("coddington-levinson",5,["od03.coddington.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "od03.coddington.ch04.q01",
  "od03.coddington.ch04.q02",
  "od03.coddington.ch04.q03",
  "od03.coddington.ch04.q04",
  "od03.coddington.ch04.q05",
  "od03.coddington.ch04.q06",
  "od03.coddington.ch04.q07",
  "od03.coddington.ch04.q08",
  "od03.coddington.ch04.q09",
  "od03.coddington.ch05.q01",
  "od03.coddington.ch05.q02",
  "od03.coddington.ch05.q03",
  "od03.coddington.ch05.q04",
  "od03.coddington.ch05.q05",
  "od03.coddington.ch05.q06",
  "od03.coddington.ch05.q07",
  "od03.coddington.ch05.q08",
  "od03.coddington.ch05.q09"
] });
