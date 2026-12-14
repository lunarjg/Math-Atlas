// Original bilingual chapter battles for gamelin.
'use strict';
MA.challenge.registerTopic("cx30.gamelin.ch03",[
  {
    "id": "cx30.gamelin.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(u=x^2-y^2\\)의 조화켤레 중 원점에서 0인 것은?",
    "why": "Cauchy–Riemann 방정식에서 \\(v_x=2y, v_y=2x\\)이므로 \\(v=2xy\\)이다.",
    "choices": [
      "\\(-2xy\\)",
      "\\(2xy\\)",
      "\\(x^2+y^2\\)",
      "\\(xy\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx30.gamelin.ch03.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\gamma(t)=t+it^2\\), \\(0\\le t\\le1\\)일 때 \\(\\operatorname{Re}\\int_\\gamma 6z\\,dz\\)를 구하라. 답은 정수로 입력하라.",
    "why": "원시함수는 \\(3z^2\\)이고 끝점에서의 차는 \\(6i\\)이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "cx30.gamelin.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(u=x^2+ay^2+3x\\)가 조화함수일 조건은?",
    "why": "라플라시안은 \\(2+2a\\)이다.",
    "choices": [
      "0",
      "1",
      "-1",
      "-2"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx30.gamelin.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(u=\\operatorname{Re}(z^3)\\)의 단위원 위 최댓값과 최솟값의 차를 구하라. 답은 정수로 입력하라.",
    "why": "경계값은 \\(\\cos(3t)\\)이므로 양 극값은 1과 -1이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx30.gamelin.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판에서 조화함수 \\(u\\)가 연속적으로 경계까지 연장되고 경계값이 \\(4+2\\cos t\\)이다. \\(u(0)\\)은?",
    "why": "평균값 성질과 코사인의 평균 0을 적용한다.",
    "choices": [
      "0",
      "2",
      "6",
      "4"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx30.gamelin.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(1<|z|<3\\)에서 \\(u=\\log|z|\\)의 전역 조화켤레가 존재하지 않는 이유는?",
    "why": "켤레의 미분형식 \\(-u_y dx+u_x dy\\)는 반지름 2인 양의 방향 원에서 적분값 \\(2\\pi\\)를 갖는다.",
    "choices": [
      "조화함수가 아니므로",
      "닫힌 곡선에서 켤레 미분형식의 적분이 0이 아니므로",
      "국소 켤레도 없으므로",
      "경계에서 발산하므로"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx30.gamelin.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(D=\\mathbb C\\setminus\\{0,1\\}\\)에서 \\(u=a\\log|z|+3\\log|z-1|\\)이다. 두 점을 모두 한 번씩 양의 방향으로 감는 곡선에서 켤레 미분형식의 적분이 0일 때 정수 \\(a\\)를 구하라.",
    "why": "각 로그 항의 주기는 감김수에 \\(2\\pi\\)를 곱한 값이다. 따라서 \\(2\\pi(a+3)=0\\)이다. 개별 구멍의 주기는 여전히 0이 아니다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "cx30.gamelin.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(D=\\{z:|z-1/2|>1\\}\\)에서 \\(u=\\operatorname{Re}(1/z)+2\\log|z|+b\\log|z-1|\\), \\(b\\in\\mathbb R\\)이다. 전역 조화켤레의 존재 조건은?",
    "why": "첫 항의 켤레 미분은 완전미분이다. 제외된 원판 안의 두 점에 대한 모든 닫힌 곡선의 감김수는 서로 같으므로, 켤레 미분의 주기는 \\(2\\pi(2+b)\\)에 공통 감김수를 곱한 값이다. 원판을 한 번 감는 곡선도 존재하므로 모든 주기는 정확히 \\(b=-2\\)일 때 사라진다.",
    "choices": [
      "\\(b=-2\\)",
      "\\(b=0\\)",
      "\\(b=2\\)",
      "그런 실수는 없다"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx30.gamelin.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 열린집합에서 조화함수 \\(u\\)가 내부 최댓값을 가지면, 전역 조화켤레의 존재를 가정하지 않아도 \\(u\\)는 상수이다.",
    "why": "조화함수의 강한 최대 원리는 평균값 성질에서 따르며 전역 켤레를 요구하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("gamelin",3,["cx30.gamelin.ch03"]);
MA.challenge.registerTopic("cx30.gamelin.ch05",[
  {
    "id": "cx30.gamelin.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "급수 \\(\\sum_{n=1}^\\infty n^2(z-1)^n/3^n\\)의 수렴반경은?",
    "why": "계수의 n제곱근 극한은 \\(1/3\\)이다.",
    "choices": [
      "1",
      "2",
      "3",
      "9"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx30.gamelin.ch05.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z)=1/(1-2z)\\)의 원점 Taylor 급수에서 \\(z^5\\)의 계수를 구하라. 답은 정수로 입력하라.",
    "why": "기하급수의 계수는 \\(2^n\\)이다.",
    "written": {
      "type": "integer",
      "expected": "32"
    }
  },
  {
    "id": "cx30.gamelin.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\sum_{n=1}^\\infty z^n/n\\)은 \\(z=-1\\)에서 어떻게 수렴하는가?",
    "why": "교대급수 판정으로 수렴하지만 절댓값 급수는 조화급수이다.",
    "choices": [
      "절대수렴",
      "조건수렴",
      "발산",
      "유한합"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx30.gamelin.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=\\sum_{n=0}^\\infty (n+1)z^n\\)일 때 \\(f^{(3)}(0)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "3차 계수 4에 \\(3!\\)을 곱한다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "cx30.gamelin.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\sum_{n=0}^\\infty z^{2n}\\)의 합이 정칙인 최대 원점 중심 열린 원판은?",
    "why": "합은 \\(1/(1-z^2)\\)이고 가장 가까운 극점은 \\(\\pm1\\)이다.",
    "choices": [
      "\\(|z|<1\\)",
      "\\(|z|<2\\)",
      "\\(|z|<1/2\\)",
      "\\(\\mathbb C\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx30.gamelin.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=\\sum_{n=1}^\\infty z^n/n^2\\)에 관한 옳은 설명은?",
    "why": "닫힌 단위원판에서 Weierstrass M 판정으로 균등수렴한다. 그러나 \\(f\\)가 1 근방에서 정칙 연장된다면 도함수가 유계여야 하는데 \\(f'(r)=\\sum r^{n-1}/n\\)은 \\(r\\uparrow1\\)에서 발산한다.",
    "choices": [
      "닫힌 원판에서 균등수렴하지 않는다",
      "1에서 급수가 발산한다",
      "닫힌 원판에서 연속이지만 1 근방으로 정칙 연장할 수 없다",
      "수렴반경이 1보다 크다"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx30.gamelin.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=z^2/(1-z^2)^2+z^3/(1-z^3)^2-1/(1-z^6)^2\\)의 원점 Taylor 급수에서 처음 12개 계수(\\(z^0\\)부터 \\(z^{11}\\)까지) 중 0이 아닌 것은 몇 개인가? 답은 정수로 입력하라.",
    "why": "첫 두 항의 지수는 각각 양의 짝수와 양의 3의 배수이며 계수는 해당 배수의 몫이다. 마지막 항은 상수항 \\(-1\\)과 6차 항 \\(-2\\)에만 기여한다. 6차 항의 합은 \\(3+2-2=3\\)이고 0이 아닌 차수는 \\(0,2,3,4,6,8,9,10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "cx30.gamelin.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=(z^2+az+b)/((z^2-2z+2)(z-3))\\), \\(a,b\\in\\mathbb R\\)이다. 원점 Taylor 급수의 수렴반경이 \\(3\\)인 쌍 \\((a,b)\\)는?",
    "why": "거리 \\(\\sqrt2\\)인 두 극점 \\(1\\pm i\\)를 모두 제거해야 한다. 최고차항 계수가 1인 분자는 따라서 \\(z^2-2z+2\\)이다. 이 경우 \\(3\\)의 극점은 남는다.",
    "choices": [
      "\\((2,2)\\)",
      "\\((-2,1)\\)",
      "\\((-4,3)\\)",
      "\\((-2,2)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx30.gamelin.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점 Taylor 급수의 수렴반경이 1이면 그 합은 단위원의 모든 점에서 정칙 연장이 불가능하다.",
    "why": "반례는 \\(\\sum_{n=0}^\\infty z^n=1/(1-z)\\)이다. 1 이외의 모든 경계점 근방에서 정칙 연장된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("gamelin",5,["cx30.gamelin.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx30.gamelin.ch03.q01",
  "cx30.gamelin.ch03.q02",
  "cx30.gamelin.ch03.q03",
  "cx30.gamelin.ch03.q04",
  "cx30.gamelin.ch03.q05",
  "cx30.gamelin.ch03.q06",
  "cx30.gamelin.ch03.q07",
  "cx30.gamelin.ch03.q08",
  "cx30.gamelin.ch03.q09",
  "cx30.gamelin.ch05.q01",
  "cx30.gamelin.ch05.q02",
  "cx30.gamelin.ch05.q03",
  "cx30.gamelin.ch05.q04",
  "cx30.gamelin.ch05.q05",
  "cx30.gamelin.ch05.q06",
  "cx30.gamelin.ch05.q07",
  "cx30.gamelin.ch05.q08",
  "cx30.gamelin.ch05.q09"
] });
