// Original bilingual chapter battles for rca.
'use strict';
MA.challenge.registerTopic("mt33.rudin.ch18",[
  {
    "id": "mt33.rudin.ch18.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원을 가진 복소 Banach 대수에서 \\(\\|a\\|<1\\)이면 어느 원소가 반드시 가역인가?",
    "why": "Neumann 급수 \\(\\sum_{n=0}^\\infty a^n\\)가 \\(1-a\\)의 역원이다.",
    "choices": [
      "\\(a\\)",
      "\\(1-a\\)",
      "\\(a^2\\)",
      "\\(a-a\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt33.rudin.ch18.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "점별 곱을 갖는 \\(C([0,1])\\)에서 \\(f(t)=t^2-2t\\)의 스펙트럼은?",
    "why": "가역성은 영점이 없는 것과 동치이므로 스펙트럼은 치역 \\([-1,0]\\)이다.",
    "choices": [
      "\\([0,1]\\)",
      "\\(\\{-1,0\\}\\)",
      "\\([-1,0]\\)",
      "\\(\\mathbb C\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt33.rudin.ch18.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 단위원 Banach 대수에서 \\(a^3=0\\)일 때 \\(\\sigma(a)\\)는?",
    "why": "스펙트럼 사상 정리에 의해 모든 스펙트럼 값의 세제곱은 0이고 스펙트럼은 공집합이 아니다.",
    "choices": [
      "\\(\\{0\\}\\)",
      "\\(\\{1\\}\\)",
      "\\(\\{0,1\\}\\)",
      "\\(\\varnothing\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt33.rudin.ch18.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\|1\\|=1\\)인 복소 단위원 Banach 대수의 원소 \\(a\\)가 모든 \\(n\\ge1\\)에서 \\(\\|a^n\\|=5^{n+1}\\)을 만족한다. \\(r(a)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "스펙트럼 반지름 공식에 의해 \\(r(a)=\\lim_{n\\to\\infty}5^{1+1/n}=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "mt33.rudin.ch18.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원이 0이 아닌 복소 단위원 Banach 대수의 모든 원소는 공집합이 아닌 콤팩트 스펙트럼을 갖는다.",
    "why": "분해집합의 개방성과 Neumann 급수로 콤팩트성을, Liouville 정리로 비공집합성을 얻는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt33.rudin.ch18.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=C([0,1])\\), \\(I=\\{f:f(0)=f(1)=0\\}\\)이다. \\(f(t)=4t(1-t)\\)에 대해 \\(\\sigma_A(f)\\)와 \\(\\sigma_{A/I}(f+I)\\)는?",
    "why": "원래 치역은 \\([0,1]\\)이고 양 끝점 평가로 몫은 \\(\\mathbb C^2\\)와 동형이며 몫에서 원소는 0이다.",
    "choices": [
      "\\(\\{0\\},[0,1]\\)",
      "\\([0,1],[0,1]\\)",
      "\\(\\{1\\},\\{0\\}\\)",
      "\\([0,1],\\{0\\}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "mt33.rudin.ch18.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A\\)가 가환 복소 단위원 Banach 대수이고 모든 문자 \\(\\phi\\)에 대해 \\(\\phi(a)=0\\)이다. 반드시 성립하는 것은?",
    "why": "문자 값들이 스펙트럼 전체를 이루므로 반지름은 0이다. \\(\\mathbb C[x]/(x^3)\\)의 \\(x\\)는 제곱이 0이 아닌 멱영원으로, 첫 두 선택지의 반례이다. 스펙트럼에 0이 있으므로 가역도 아니다.",
    "choices": [
      "\\(a=0\\)",
      "\\(a^2=0\\)",
      "\\(r(a)=0\\)",
      "\\(a\\)는 가역이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt33.rudin.ch18.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\mathbb C[x]/(x^4)\\)에 임의의 Banach 대수 노름을 주고 \\(u=1+x+x^2\\)라 하자. \\(u^{-2}\\)의 표준 대표 다항식에서 \\(x^3\\)의 계수는? 답은 정수로 입력하라.",
    "why": "\\(u^{-1}=1-x+x^3\\)이므로 제곱하면 \\(1-2x+x^2+2x^3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "mt33.rudin.ch18.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=M_2(\\mathbb C)\\), \\(a=\\begin{pmatrix}2&1\\\\0&-1\\end{pmatrix}\\)이다. \\(b=(a-I)^{-1}\\)의 스펙트럼 값 각각을 두 배 한 뒤 합한 값은? 답은 정수로 입력하라.",
    "why": "\\(a-I\\)의 고윳값은 1과 -2이므로 역원의 고윳값은 1과 -1/2이다. 두 배의 합은 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("rca",18,["mt33.rudin.ch18"]);
MA.challenge.registerTopic("mt33.rudin.ch19",[
  {
    "id": "mt33.rudin.ch19.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(F(z)=\\int_0^1 e^{izt}\\,dt\\)의 정칙 영역은?",
    "why": "유계 지지집합 때문에 모든 콤팩트 집합에서 적분 안의 지수 급수를 균등 적분할 수 있다.",
    "choices": [
      "\\(\\mathbb C\\)",
      "\\(\\{\\operatorname{Im}z>0\\}\\)",
      "\\(\\{\\operatorname{Im}z<0\\}\\)",
      "\\(\\mathbb C\\setminus\\{0\\}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt33.rudin.ch19.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(z)=\\int_0^\\infty e^{-3t}e^{izt}\\,dt\\)가 절대수렴하는 영역은?",
    "why": "적분함수의 절댓값은 \\(e^{-(3+\\operatorname{Im}z)t}\\)이다.",
    "choices": [
      "\\(\\operatorname{Im}z<3\\)",
      "\\(\\operatorname{Im}z>-3\\)",
      "\\(\\operatorname{Re}z>-3\\)",
      "\\(\\operatorname{Im}z>3\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt33.rudin.ch19.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f\\in L^1(\\mathbb R)\\)가 \\([0,2]\\)에 지지되고 \\(F(z)=\\int f(t)e^{izt}\\,dt\\)이다. \\(F\\prime(0)\\)은?",
    "why": "유계 지지집합을 이용하여 적분 아래 미분하면 인자 \\(it\\)가 생긴다.",
    "choices": [
      "\\(\\int f(t)\\,dt\\)",
      "\\(-i\\int tf(t)\\,dt\\)",
      "\\(\\int t^2f(t)\\,dt\\)",
      "\\(i\\int tf(t)\\,dt\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "mt33.rudin.ch19.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(z)=\\int_{-2}^{2}(1+t)e^{izt}\\,dt\\)라 하자. \\(F(2\\pi)+F(-2\\pi)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "합은 \\(2\\int_{-2}^2(1+t)\\cos(2\\pi t)\\,dt\\)이다. 홀수 항의 적분은 영이며, 코사인 항도 네 주기에 걸친 적분이므로 영이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "mt33.rudin.ch19.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f\\in L^1(\\mathbb R)\\)가 콤팩트 지지집합을 갖고 그 푸리에 변환이 실수 열린 구간에서 0이면 \\(f=0\\) a.e.이다.",
    "why": "변환은 전해석 함수이므로 항등 정리에 의해 전체에서 0이고 푸리에 변환의 유일성을 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt33.rudin.ch19.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f\\in L^1(\\mathbb R)\\)이고 \\(\\int |f(t)|e^{2|t|}\\,dt<\\infty\\)이다. \\(F(z)=\\int f(t)e^{izt}\\,dt\\)에 대해 반드시 성립하는 것은?",
    "why": "닫힌 띠에서는 지배수렴으로 연속이고 내부의 작은 콤팩트 집합에서는 지수 여유로 미분 가능하다. \\(f(t)=e^{-3|t|}\\)는 변환에 극점을 가지므로 전해석성은 보장되지 않는다. 모든 경계점에서 연장된다는 보기도 반례가 있다. \\(f(t)=\\mathbf1_{[0,\\infty)}(t)e^{-2t}/(1+t)^2\\)이면 \\(z=iy\\)에서 \\(y\\downarrow-2\\)일 때 \\(y\\)에 대한 도함수는 단조수렴정리에 의해 \\(-\\infty\\)로 간다. 이는 \\(\\int_0^\\infty t/(1+t)^2\\,dt=\\infty\\)이기 때문이다.",
    "choices": [
      "전해석 함수이다",
      "닫힌 띠의 모든 경계점에서 정칙 연장이 가능하다",
      "\\(|\\operatorname{Im}z|<2\\)에서 정칙이고 닫힌 띠에서 연속이다",
      "실수축에서 항등적으로 0이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt33.rudin.ch19.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f\\in L^1(\\mathbb R)\\)가 \\([0,1]\\)에 지지되고 \\(F(z)=\\int f(t)e^{izt}\\,dt\\)이다. \\(G(z)=e^{-2iz}F(z)^2\\)의 실수축 제한은 모든 이러한 \\(f\\)에 대해 어느 함수의 푸리에 변환인가? 같은 부호 규약을 사용한다.",
    "why": "곱은 합성곱에 대응하고 음의 지수 인자는 왼쪽으로 2만큼 평행이동시킨다.",
    "choices": [
      "\\((f*f)(t-2)\\)",
      "\\((f*f)(t+2)\\)",
      "\\(f(t+2)^2\\)",
      "\\((f*f)(-t-2)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt33.rudin.ch19.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F(z)=\\int_0^\\infty (t-1)e^{-2t}e^{izt}\\,dt\\)이다. 유리함수로 해석적 연속한 \\(F\\)의 유일한 영점의 허수부는? 답은 정수로 입력하라.",
    "why": "\\(s=2-iz\\)로 놓으면 \\(F=1/s^2-1/s=(1-s)/s^2\\)이다. 영점은 \\(s=1\\), 즉 \\(z=-i\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "mt33.rudin.ch19.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f=\\mathbf1_{[0,1]}\\), \\(g=f*f*f\\)이고 \\(G(z)=\\int g(t)e^{izt}\\,dt\\)이다. \\(z=2\\pi\\)에서 \\(G\\)의 영점 차수는? 답은 정수로 입력하라.",
    "why": "합성곱 정리에 의해 \\(G(z)=((e^{iz}-1)/(iz))^3\\)이다. 해당 점에서 분자는 단순 영점이고 분모는 0이 아니므로 차수는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("rca",19,["mt33.rudin.ch19"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "mt33.rudin.ch18.q01",
  "mt33.rudin.ch18.q02",
  "mt33.rudin.ch18.q03",
  "mt33.rudin.ch18.q04",
  "mt33.rudin.ch18.q05",
  "mt33.rudin.ch18.q06",
  "mt33.rudin.ch18.q07",
  "mt33.rudin.ch18.q08",
  "mt33.rudin.ch18.q09",
  "mt33.rudin.ch19.q01",
  "mt33.rudin.ch19.q02",
  "mt33.rudin.ch19.q03",
  "mt33.rudin.ch19.q04",
  "mt33.rudin.ch19.q05",
  "mt33.rudin.ch19.q06",
  "mt33.rudin.ch19.q07",
  "mt33.rudin.ch19.q08",
  "mt33.rudin.ch19.q09"
] });
