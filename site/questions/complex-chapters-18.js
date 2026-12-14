// Original bilingual chapter battles for simon-bca.
'use strict';
MA.challenge.registerTopic("cx18.simon.ch04",[
  {
    "id": "cx18.simon.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "양의 방향 원 \\(|z|=3\\)을 두 번, 음의 방향 원 \\(|z|=1\\)을 한 번 도는 사슬의 \\(0\\)에서의 감김수는?",
    "why": "감김수의 가법성으로 \\(2-1=1\\)이다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx18.simon.ch04.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "양의 방향 원 \\(|z-2|=1\\)을 세 번 도는 사슬을 \\(\\gamma\\)라 하자. \\(\\frac1{2\\pi i}\\int_\\gamma \\frac{z}{z-2}\\,dz\\)를 구하라. 답은 정수로 입력하라.",
    "why": "적분함수는 \\(1+2/(z-2)\\)이므로 정규화 적분은 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "cx18.simon.ch04.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\Omega=\\mathbb C\\setminus\\{0,4\\}\\)에서 닫힌 사슬이 영호몰로지일 필요충분조건은?",
    "why": "평면 영역에서 닫힌 사슬이 영호몰로지일 필요충분조건은 영역 밖의 모든 점에서 감김수가 \\(0\\)인 것이다. 이 경우 영역 밖의 점은 \\(0\\)과 \\(4\\)뿐이다.",
    "choices": [
      "0에서만 감김수 0",
      "두 감김수의 합이 0",
      "두 점에서 각각 감김수 0",
      "사슬의 길이가 0"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx18.simon.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb C\\setminus\\{0\\}\\)에서 양의 방향 단위원과 양의 방향 중심 0, 반지름 2인 원의 차는 영호몰로지이다.",
    "why": "유일한 빠진 점에서 두 감김수가 같아 차가 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx18.simon.ch04.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "경로 \\(\\alpha:0\\to1\\), \\(\\beta:1\\to i\\), \\(\\eta:0\\to i\\)가 선분일 때 닫힌 사슬은?",
    "why": "\\(\\partial(\\alpha+\\beta-\\eta)=0\\)이며 나머지 경계는 0이 아니다.",
    "choices": [
      "\\(\\alpha+\\beta-\\eta\\)",
      "\\(\\alpha+\\beta+\\eta\\)",
      "\\(\\alpha-\\beta-\\eta\\)",
      "\\(\\alpha-\\beta+\\eta\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx18.simon.ch04.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 사슬 \\(\\gamma\\)가 두 선분 \\([-1,1]\\)과 \\([3,5]\\)을 피한다. \\(4\\)에서의 감김수가 \\(-1\\)이고 \\(\\frac{1}{2\\pi i}\\int_\\gamma \\bigl(2/z-1/(z-3)\\bigr)\\,dz=5\\)일 때, \\(1\\)에서의 감김수는?",
    "why": "감김수는 각 선분에서 일정하므로 \\(3\\)과 \\(4\\)에서 모두 \\(-1\\)이고, \\(0\\)과 \\(1\\)에서는 같은 값 \\(u\\)이다. 적분을 감김수로 나타내면 \\(2u+1=5\\)이므로 \\(u=2\\)이다.",
    "choices": [
      "−2",
      "0",
      "1",
      "2"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx18.simon.ch04.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 사슬 \\(\\gamma\\)는 1과 −2를 피한다. \\(I(f)=\\frac1{2\\pi i}\\int_\\gamma f(z)\\,dz\\)라 할 때 \\(I(1/(z-1)+1/(z+2))=5\\), \\(I(z/(z-1)+z/(z+2))=-1\\)이다. 1에서의 감김수를 구하라. 답은 정수로 입력하라.",
    "why": "두 감김수를 \\(u,v\\)라 하면 부분분수로 \\(u+v=5,\\ u-2v=-1\\)이다. 따라서 \\(u=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx18.simon.ch04.q08",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\Omega=\\mathbb C\\setminus\\{0\\}\\)에서 닫힌 사슬 \\(\\gamma\\)의 0에서의 감김수가 0이고 2에서의 감김수가 1이다. \\(f\\in H(\\Omega)\\)에 대해 반드시 성립하는 것은?",
    "why": "사슬은 영역에서 영호몰로지이므로 일반 코시 정리와 적분공식이 적용된다. 특히 \\(\\int_\\gamma f(z)/(z-2)\\,dz=2\\pi i f(2)\\)이다.",
    "choices": [
      "\\(\\int_\\gamma f(z)\\,dz=2\\pi i f(2)\\)",
      "\\(\\int_\\gamma \\frac{f(z)}{z-2}\\,dz=2\\pi i f(2)\\)",
      "\\(\\int_\\gamma \\frac{f(z)}{z-2}\\,dz=0\\)",
      "\\(f(2)=0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx18.simon.ch04.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\gamma\\)는 0과 1을 피하는 닫힌 사슬이고 각각의 감김수는 −2와 3이다. \\(\\frac1{2\\pi i}\\int_\\gamma \\frac{1}{z^2(z-1)^2}\\,dz\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(0\\)과 \\(1\\)에서의 유수는 각각 \\(2\\)와 \\(-2\\)이다. 감김수로 가중한 합은 \\((-2)\\cdot2+3\\cdot(-2)=-10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-10"
    }
  }
]);
MA.challenge.assignTopics("simon-bca",4,["cx18.simon.ch04"]);
MA.challenge.registerTopic("cx18.simon.ch06",[
  {
    "id": "cx18.simon.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "열린 단위원판에서 \\(f_n(z)=z^n\\)의 국소균등극한은?",
    "why": "모든 \\(r<1\\)인 닫힌 원판에서 상한은 \\(r^n\\to0\\)이다.",
    "choices": [
      "0",
      "1",
      "\\(z\\)",
      "존재하지 않음"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx18.simon.ch06.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(H(\\mathbb C)\\)에서 반노름 \\(p(f)=\\max_{|z|\\le2}|f(z)|\\)를 정의한다. \\(p(3z^2)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "최댓값은 \\(|z|=2\\)에서 얻어지며 \\(3\\cdot 2^2=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "cx18.simon.ch06.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(H(\\mathbb D)\\)의 국소균등수렴 위상에서 연속인 선형 범함수는?",
    "why": "코시 추정으로 \\(|f'(0)|\\le2\\max_{|z|\\le1/2}|f(z)|\\)이다. 나머지는 모든 해석함수에서 정의되지 않는다.",
    "choices": [
      "\\(f(1)\\)",
      "\\(f(2)\\)",
      "\\(f'(0)\\)",
      "\\(\\lim_{r\\uparrow1}f(r)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx18.simon.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(H(\\mathbb D)\\)에서 \\(p(f)=|f(0)|\\)는 노름이다.",
    "why": "영함수가 아닌 \\(f(z)=z\\)에도 반노름 값이 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx18.simon.ch06.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(H(\\mathbb C)\\)에서 \\(p_m(f)=\\max_{|z|\\le m}|f(z)|\\), \\(m\\ge1\\)이라 하자. \\(f_n\\)이 \\(f\\)로 국소균등수렴하기 위한 필요충분조건은?",
    "why": "모든 콤팩트 집합은 충분히 큰 닫힌 원판에 포함되며 각 닫힌 원판 자체도 콤팩트이다.",
    "choices": [
      "\\(p_1(f_n-f)\\to0\\)",
      "\\(f_n(0)\\to f(0)\\)",
      "\\(p_m(f_n-f)\\le1\\) 모든 \\(m,n\\)",
      "\\(p_m(f_n-f)\\to0\\) 모든 \\(m\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx18.simon.ch06.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H(\\mathbb C)\\)에서 \\(U=\\{f:\\max_{|z|\\le2}|f(z)|<1\\}\\)라 하자. 모든 항이 \\(U\\)에 속하고, 원판 \\(|z|\\le3\\)에서 절댓값의 상한이 무한대로 가는 수열은?",
    "why": "\\((z/2)^n/2\\)의 두 원판에서의 상한은 각각 \\(1/2\\)와 \\((3/2)^n/2\\)이다. 다른 선택지는 첫 조건 또는 발산 조건을 만족하지 않는다.",
    "choices": [
      "\\((z/3)^n/2\\)",
      "\\((z/2)^n/2\\)",
      "\\(z^n\\)",
      "\\(1/(n+1)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx18.simon.ch06.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(V\\subset H(\\mathbb D)\\)를 \\(f'(0)=f(0)\\), \\(f''(0)=0\\), \\(f(1/2)=0\\)을 만족하는 함수의 닫힌 선형 부분공간이라 하자. 복소 여차원을 구하라. 답은 정수로 입력하라.",
    "why": "세 연속 선형 조건은 \\(z,z^2,z^3\\)에 적용하면 가역인 삼각 행렬을 이루므로 독립이다. 따라서 여차원은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx18.simon.ch06.q08",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H(\\mathbb C)\\)의 국소균등 위상에서 \\(T(f)(z)=f(z+1)\\)이다. 옳은 설명은?",
    "why": "\\(p_m(f)=\\max_{|z|\\le m}|f(z)|\\)라 하면 \\(p_m(Tf)\\le p_{m+1}(f)\\)이다. 역함수 \\(T^{-1}(f)(z)=f(z-1)\\)도 같은 추정을 만족하여 \\(T\\)는 선형 위상동형이지만, \\(f(z)=z\\)에 대해서는 \\(p_1(Tf)=2\\ne1=p_1(f)\\)이다.",
    "choices": [
      "연속이 아니다",
      "연속이지만 전사가 아니다",
      "연속 선형 위상동형이다",
      "모든 중심 0의 원판 반노름을 보존한다"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx18.simon.ch06.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H(\\mathbb D)\\)에서 \\(W=\\{f:f(0)=f'(0)=0\\}\\)이다. \\(z^2(1-z)^3p(z)\\) 꼴의 모든 다항식의 국소균등 폐포를 \\(L\\)이라 할 때 \\(H(\\mathbb D)/L\\)의 복소 차원을 구하라. 답은 정수로 입력하라.",
    "why": "점값과 도함수 평가의 연속성으로 \\(L\\subset W\\)이다. 임의의 \\(f\\in W\\)에 대해 \\(f/[z^2(1-z)^3]\\)는 원판에서 해석적이므로 그 테일러 다항식으로 근사하면 \\(L=W\\)이다. 두 독립 평가 조건 때문에 차원은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("simon-bca",6,["cx18.simon.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx18.simon.ch04.q01",
  "cx18.simon.ch04.q02",
  "cx18.simon.ch04.q03",
  "cx18.simon.ch04.q04",
  "cx18.simon.ch04.q05",
  "cx18.simon.ch04.q06",
  "cx18.simon.ch04.q07",
  "cx18.simon.ch04.q08",
  "cx18.simon.ch04.q09",
  "cx18.simon.ch06.q01",
  "cx18.simon.ch06.q02",
  "cx18.simon.ch06.q03",
  "cx18.simon.ch06.q04",
  "cx18.simon.ch06.q05",
  "cx18.simon.ch06.q06",
  "cx18.simon.ch06.q07",
  "cx18.simon.ch06.q08",
  "cx18.simon.ch06.q09"
] });
