// Original bilingual chapter battles for simon-bca.
'use strict';
MA.challenge.registerTopic("cx41.simon.ch01",[
  {
    "id": "cx41.simon.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(a,b\\)를 영이 아닌 복소수라 하자. \\(|a+b|=|a|+|b|\\)가 성립할 필요충분조건은?",
    "why": "양변을 제곱하면 \\(\\operatorname{Re}(a\\bar b)=|a||b|\\)와 동치이며, 이는 \\(a\\bar b\\)가 양의 실수일 때에만 성립한다.",
    "choices": [
      "\\(a/b\\)가 음의 실수일 때",
      "\\(a/b\\)가 양의 실수일 때",
      "\\(|a|=|b|\\)일 때",
      "\\(a\\bar b\\)가 순허수일 때"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx41.simon.ch01.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "사상 \\(S(z)=\\bar z+2i\\)의 고정점 집합은?",
    "why": "\\(z=x+iy\\)를 대입하면 상은 \\(x+i(2-y)\\)이다. 이것이 \\(z\\)와 같을 필요충분조건은 \\(y=1\\)이다.",
    "choices": [
      "직선 \\(\\operatorname{Re}z=1\\)",
      "실수축",
      "직선 \\(\\operatorname{Im}z=1\\)",
      "직선 \\(\\operatorname{Im}z=2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx41.simon.ch01.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\operatorname{Im}((2+3i)^2)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "교차항은 \\(12i\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "cx41.simon.ch01.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(z^7=1\\)의 모든 근의 제곱의 합의 실수부를 구하라. 답은 정수로 입력하라.",
    "why": "제곱은 일곱 근을 순열시키므로 합은 0이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "cx41.simon.ch01.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소수열 \\((z_n)\\)에서 \\(|z_n|\\to 1\\)이면 반드시 \\((z_n)\\)은 수렴한다.",
    "why": "\\(z_n=(-1)^n\\)은 반례이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx41.simon.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=|z|^2\\)의 복소미분 가능점 집합은?",
    "why": "차분몫은 \\(\\bar z+z\\bar h/h+\\bar h\\)이다. 실수 및 허수 방향의 극한이 같으려면 \\(z=0\\)이어야 하며 그 점에서는 극한이 존재한다.",
    "choices": [
      "전체 평면",
      "실수축",
      "원점을 제외한 평면",
      "원점만"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx41.simon.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\operatorname{Re}z>0\\)에서 \\(w=(z-1)/(z+1)\\)의 정확한 상은?",
    "why": "\\(|z+1|^2-|z-1|^2\\)는 \\(4\\operatorname{Re}z\\)이다. 역함수 \\(z=(1+w)/(1-w)\\)의 실수부는 \\((1-|w|^2)/|1-w|^2\\)이므로 전사이다.",
    "choices": [
      "\\(|w|<1\\)",
      "\\(|w|\\le1\\)",
      "\\(\\operatorname{Re}w>0\\)",
      "\\(0<|w|<1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx41.simon.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(u(x,y)=x^3-3xy^2+2y\\)가 실수부이고 \\(f(0)=0\\)인 전해석함수는?",
    "why": "\\(\\operatorname{Re}(-2iz)=2y\\)이다. 같은 실수부를 갖는 두 정칙함수의 차는 순허수 상수이며 정규화로 사라진다.",
    "choices": [
      "\\(z^3+2iz\\)",
      "\\(z^3+2z\\)",
      "\\(z^3-2iz\\)",
      "\\(z^3-2iz+i\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx41.simon.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(|z|=2\\)이고 \\(\\operatorname{Re}(z^2)=-2\\)인 모든 서로 다른 \\(z\\)에 대해 \\(z^4\\)의 합의 실수부를 구하라. 답은 정수로 입력하라.",
    "why": "\\(z^2=-2\\pm 2\\sqrt3 i\\)이며 각각 두 제곱근을 갖는다. 각 \\(z^4\\)의 실수부는 \\(4-12=-8\\)이므로 합은 -32이다.",
    "written": {
      "type": "integer",
      "expected": "-32"
    }
  }
]);
MA.challenge.assignTopics("simon-bca",1,["cx41.simon.ch01"]);
MA.challenge.registerTopic("cx41.simon.ch05",[
  {
    "id": "cx41.simon.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "양의 방향 원 \\(|z|=2\\)에서 \\(\\int z^3/(z-1)\\,dz\\)의 값은?",
    "why": "코시 적분 공식에서 분자의 \\(z=1\\) 값은 1이다.",
    "choices": [
      "\\(2\\pi i\\)",
      "\\(0\\)",
      "\\(4\\pi i\\)",
      "\\(-2\\pi i\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx41.simon.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "전해석함수 \\(f\\)가 모든 \\(z\\)에서 \\(|f(z)|\\le 7+|z|^2\\)를 만족한다. 반드시 성립하는 것은?",
    "why": "코시 추정으로 3차 이상 테일러 계수는 반지름을 무한대로 보내면 모두 0이다.",
    "choices": [
      "상수이다",
      "차수가 2 이하인 다항식이다 (영다항식 포함)",
      "차수가 정확히 2이다",
      "영점이 없다"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx41.simon.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양의 방향 \\(|z|=3\\)에서 \\((2\\pi i)^{-1}\\int (z^4-5z^2)/(z^3)\\,dz\\)를 구하라. 답은 정수로 입력하라.",
    "why": "피적분함수는 \\(z-5/z\\)이므로 값은 -5이다.",
    "written": {
      "type": "integer",
      "expected": "-5"
    }
  },
  {
    "id": "cx41.simon.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=(z-2)^3(z+1)^4\\)에 대해 \\(z=-1\\)에서의 영점 차수를 구하라. 답은 정수로 입력하라.",
    "why": "다른 인자는 그 점에서 0이 아니므로 차수는 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx41.simon.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 열린집합에서 정칙인 두 함수가 그 집합 내부에 집적점을 갖는 점집합에서 일치하면 두 함수는 동일하다.",
    "why": "차함수에 항등정리를 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx41.simon.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C\\setminus\\{-1,1\\}\\)에서 \\(f(z)=a/(z-1)+b/(z+1)\\)라 하자. 양의 방향 원 \\(|z|=2\\)를 따른 적분은 \\(0\\), 양의 방향 원 \\(|z-1|=1/2\\)를 따른 적분은 \\(2\\pi i\\)이다. 양의 방향 원 \\(|z+1|=1/2\\)를 따른 적분값은?",
    "why": "큰 원에서 \\(2\\pi i(a+b)=0\\)이다. \\(1\\)을 중심으로 하는 작은 원에서 \\(2\\pi ia=2\\pi i\\)이므로 \\(a=1\\), \\(b=-1\\)이다. 따라서 \\(-1\\)을 중심으로 하는 작은 원에서 적분값은 \\(-2\\pi i\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(2\\pi i\\)",
      "\\(-2\\pi i\\)",
      "\\(-4\\pi i\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx41.simon.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 단위원판의 근방에서 정칙인 \\(f\\)가 경계에서 \\(|f|\\le1\\)이고 \\(f(1/2)=0\\)이라 하자. \\(|f(0)|\\)의 가능한 최댓값은?",
    "why": "\\(B(z)=(z-1/2)/(1-z/2)\\)라 두면 \\(1/2\\)에서 단순 영점을 가지며 경계에서 \\(|B|=1\\)이다. 따라서 \\(f/B\\)는 정칙으로 연장되며 최대절댓값 원리에 의해 절댓값이 \\(1\\) 이하이다. 그러므로 \\(|f(0)|\\le|B(0)|=1/2\\)이고 \\(f=B\\)에서 등호가 성립한다.",
    "choices": [
      "\\(0\\)",
      "\\(1/4\\)",
      "\\(1\\)",
      "\\(1/2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx41.simon.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "양의 정수 \\(n\\)에 대해 \\(z_n=1-e^{-n\\pi}\\)라 하자. 단위원판에서 항등적으로 영이 아닌 유계 정칙함수가 모든 \\(z_n\\)에서 영이 될 수 있는가?",
    "why": "가능하다. 주로그를 택해 \\(f(z)=\\sin(\\operatorname{Log}(1-z))\\)로 둔다. 원판에서 \\(\\operatorname{Re}(1-z)>0\\)이므로 \\(|\\operatorname{Im}\\operatorname{Log}(1-z)|<\\pi/2\\)이다. 사인 함수의 지수 표현으로 \\(|f(z)|\\le\\cosh(\\pi/2)\\)를 얻는다. 각 \\(z_n\\)에서 영이지만 \\(f^\\prime(0)=-1\\)이다. \\(z\\)로 나눈 뒤 \\(0\\)에서의 값을 채우면 \\(0\\)에서 값이 \\(-1\\)인 또 다른 유계 예를 얻는다. 이 몫은 \\(0\\) 근처에서 연속성으로, 그 밖에서는 \\(|f(z)|/|z|\\)의 상계로 유계이다.",
    "choices": [
      "불가능하다. 점들이 직선 위에 있기 때문이다.",
      "가능하다. 항등적으로 영이 아닌 유계 예가 존재한다.",
      "불가능하다. 유계이면 \\(1\\)에서 항등정리를 적용할 수 있기 때문이다.",
      "가능하다. 단, 함수가 \\(0\\)에서도 영이 되어야 한다."
    ],
    "answerIndex": 1
  },
  {
    "id": "cx41.simon.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(p(z)=z^6+3z^2+1\\)의 단위원 내부 영점 수를 중복도를 포함하여 구한 뒤, 단위원 외부 영점 수도 중복도를 포함하여 세어 그 수를 빼라. 답은 정수로 입력하라.",
    "why": "경계에서 \\(|z^6+1|\\le2<3=|3z^2|\\)이다. 루셰 정리로 내부에 2개, 경계에 0개, 외부에 4개이므로 -2이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  }
]);
MA.challenge.assignTopics("simon-bca",5,["cx41.simon.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx41.simon.ch01.q01",
  "cx41.simon.ch01.q02",
  "cx41.simon.ch01.q03",
  "cx41.simon.ch01.q04",
  "cx41.simon.ch01.q05",
  "cx41.simon.ch01.q06",
  "cx41.simon.ch01.q07",
  "cx41.simon.ch01.q08",
  "cx41.simon.ch01.q09",
  "cx41.simon.ch05.q01",
  "cx41.simon.ch05.q02",
  "cx41.simon.ch05.q03",
  "cx41.simon.ch05.q04",
  "cx41.simon.ch05.q05",
  "cx41.simon.ch05.q06",
  "cx41.simon.ch05.q07",
  "cx41.simon.ch05.q08",
  "cx41.simon.ch05.q09"
] });
