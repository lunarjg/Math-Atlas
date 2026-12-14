// Original bilingual chapter battles for gamelin.
'use strict';
MA.challenge.registerTopic("cx42.gamelin.ch01",[
  {
    "id": "cx42.gamelin.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소평면의 사상 \\(z\\mapsto(-1+i)z\\)는 어떤 변환인가?",
    "why": "\\(-1+i=\\sqrt2\\,e^{3\\pi i/4}\\)이므로 원점으로부터의 거리를 \\(\\sqrt2\\)배 하고 \\(3\\pi/4\\)만큼 반시계 방향으로 회전한다.",
    "choices": [
      "\\(\\sqrt2\\)배 확대하고 \\(\\pi/4\\)만큼 반시계 방향으로 회전",
      "\\(\\sqrt2\\)배 확대하고 \\(3\\pi/4\\)만큼 반시계 방향으로 회전",
      "\\(2\\)배 확대하고 \\(3\\pi/4\\)만큼 반시계 방향으로 회전",
      "직선 \\(y=x\\)에 대한 반사"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx42.gamelin.ch01.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(e^z=-2\\)의 모든 해는? \\(k\\in\\mathbb Z\\).",
    "why": "절댓값은 \\(e^{\\operatorname{Re}z}=2\\), 편각은 홀수배의 \\(\\pi\\)이다.",
    "choices": [
      "\\(\\ln 2+2k\\pi i\\)",
      "\\(-\\ln 2+(2k+1)\\pi i\\)",
      "\\(\\ln 2+(2k+1)\\pi i\\)",
      "\\(2+(2k+1)\\pi i\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx42.gamelin.ch01.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "세 꼭짓점 \\(1+i,\\ 3+2i,\\ 2+4i\\)를 이 순서로 지날 때 삼각형의 부호 있는 넓이는? 반시계 방향을 양으로 센다.",
    "why": "첫 꼭짓점에서 나가는 두 변의 벡터는 \\(u=2+i\\), \\(v=1+3i\\)이다. \\(\\bar uv=5+5i\\)이므로 부호 있는 넓이는 \\(\\tfrac12\\operatorname{Im}(\\bar uv)=5/2\\)이다.",
    "choices": [
      "\\(5/2\\)",
      "\\(-5/2\\)",
      "\\(5\\)",
      "\\(7/2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx42.gamelin.ch01.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\operatorname{Im}(2-i)^3\\)을 구하라. 답은 정수로 입력하라.",
    "why": "전개하면 \\((2-i)^3=2-11i\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-11"
    }
  },
  {
    "id": "cx42.gamelin.ch01.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 복소수 \\(z\\)에 대해 \\(|\\cos z|\\le1\\)이다.",
    "why": "\\(z=i\\)이면 \\(\\cos i=\\cosh 1>1\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx42.gamelin.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(0<\\operatorname{Im}z<\\pi\\)에서 \\(w=e^z+e^{-z}\\)의 상은?",
    "why": "\\(u=e^z\\)는 상반평면을 훑는다. \\(u^2-wu+1=0\\)의 두 근은 역수 관계이다. 비실수 근이면 하나는 상반평면에 있다. 두 근이 실수인 경우는 정확히 실수 \\(|w|\\ge2\\)이다.",
    "choices": [
      "\\(\\mathbb C\\setminus[-2,2]\\)",
      "\\(\\mathbb C\\setminus\\mathbb R\\)",
      "\\(\\mathbb C\\)",
      "\\(\\mathbb C\\setminus(( -\\infty,-2]\\cup[2,\\infty))\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx42.gamelin.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(a>0\\)이고 \\(S_a=\\{z:0<\\operatorname{Re}z<1,\\ |\\operatorname{Im}z|<a\\}\\)라 하자. \\(z\\mapsto e^{z^2}\\)가 \\(S_a\\)에서 단사일 필요충분조건은?",
    "why": "두 점의 상이 같으면 두 제곱의 차는 \\(2\\pi i k\\)이다. \\(|\\operatorname{Im}(z^2)|<2a\\)이므로 \\(a\\le\\pi/2\\)일 때 두 허수부의 차의 절댓값은 \\(2\\pi\\)보다 작아 \\(k=0\\)이다. 우반평면에서 제곱은 단사이다. \\(a>\\pi/2\\)라면 \\(\\pi/(2a)<x<1\\)을 택하고 \\(y=\\pi/(2x)\\)로 둔다. 두 점 \\(x\\pm iy\\)가 \\(S_a\\)에 속하며 그 제곱의 차는 \\(4ixy=2\\pi i\\)이다.",
    "choices": [
      "\\(a<\\pi/2\\)일 때에만",
      "\\(a\\le\\pi/2\\)일 때에만",
      "\\(a\\le\\pi\\)일 때에만",
      "모든 \\(a>0\\)에서"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx42.gamelin.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(z+w=2i\\)이고 \\(|z|=|w|=\\sqrt5\\)이다. \\(\\operatorname{Re}((z\\bar w)^2)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(|z+w|^2\\)를 전개하면 \\(4=5+5+2\\operatorname{Re}(z\\bar w)\\)이므로 \\(\\operatorname{Re}(z\\bar w)=-3\\)이다. 또한 \\(|z\\bar w|=5\\)이다. \\(\\operatorname{Re}(v^2)=2(\\operatorname{Re}v)^2-|v|^2\\)이므로 답은 \\(18-25=-7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-7"
    }
  },
  {
    "id": "cx42.gamelin.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(z^8=256\\)의 근 중 열린 원판 \\(|z-2|<2\\)에 속하는 근의 개수는? 답은 정수로 입력하라.",
    "why": "각 근의 절댓값은 \\(2\\)이고 편각은 \\(\\pi/4\\)의 정수배이다. \\(z=2e^{i\\theta}\\)를 대입하면 원판 조건은 \\(8-8\\cos\\theta<4\\), 즉 \\(\\cos\\theta>1/2\\)이다. \\(2\\pi\\)를 법으로 하면 \\(0,\\ \\pi/4,\\ -\\pi/4\\)만 해당하므로 근은 \\(3\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("gamelin",1,["cx42.gamelin.ch01"]);
MA.challenge.registerTopic("cx42.gamelin.ch08",[
  {
    "id": "cx42.gamelin.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "양의 방향 단위원 \\(\\gamma\\)에 대해 \\(\\int_\\gamma dz/z\\)는?",
    "why": "\\(z=e^{it}\\)로 매개화하면 적분은 \\(2\\pi i\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(2\\pi\\)",
      "\\(2\\pi i\\)",
      "\\(-2\\pi i\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx42.gamelin.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(0\\)에서 \\(1+i\\)로 가는 임의의 조각별 매끄러운 경로를 따라 \\((2z+1)\\,dz\\)를 적분한 값은?",
    "why": "전역 원시함수는 \\(z^2+z\\)이므로 적분값은 끝점에서의 차 \\(1+3i\\)이다.",
    "choices": [
      "\\(2+2i\\)",
      "\\(1+3i\\)",
      "\\(1+i\\)",
      "경로에 따라 다르다."
    ],
    "answerIndex": 1
  },
  {
    "id": "cx42.gamelin.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(1\\)에서 \\(-1\\)로 가는 하반평면 단위원 반원을 따라 \\(\\int dz/z\\)의 값은?",
    "why": "편각이 0에서 \\(-\\pi\\)로 감소하므로 적분은 \\(-\\pi i\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\pi i\\)",
      "\\(2\\pi i\\)",
      "\\(-\\pi i\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx42.gamelin.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(z=1\\)에서 출발하여 중심 \\(1+i\\), 반지름 \\(1\\)인 원을 반시계 방향으로 한 바퀴 돈 뒤, 원점 중심의 반지름 \\(1\\)인 원을 시계 방향으로 한 바퀴 돈다. 이 합성 경로 \\(\\gamma\\)에 대해 \\((2\\pi i)^{-1}\\int_\\gamma dz/z\\)를 구하라. 답은 정수로 입력하라.",
    "why": "첫 원의 중심에서 원점까지의 거리가 \\(\\sqrt2\\)이므로 첫 원은 원점을 둘러싸지 않고 감김수는 \\(0\\)이다. 두 번째 원은 \\(-1\\)을 기여하므로 합은 \\(-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "cx42.gamelin.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원점을 피하는 영역에서 두 정칙 로그 가지의 차는 영역이 연결되어 있다면 상수이다.",
    "why": "차의 지수는 1이므로 차는 이산집합 \\(2\\pi i\\mathbb Z\\)에 속하며 연결성에 의해 상수이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx42.gamelin.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "환영역 \\(1<|z|<2\\)에서 다음 중 정칙 로그를 갖는 함수는?",
    "why": "\\(z^2/(z-1/2)^2=(1-1/(2z))^{-2}\\)이고 괄호 안은 우반평면에 있다. 나머지 함수는 중심 원을 따라 감김수가 각각 1, -1, 2이므로 로그가 없다.",
    "choices": [
      "\\(z\\)",
      "\\(z^2/(z-1/2)^2\\)",
      "\\(1/z\\)",
      "\\(z^2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx42.gamelin.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점을 피하는 연결 열린집합 \\(D\\)에서 모든 조각별 매끄러운 폐곡선 \\(\\gamma\\)에 대해 \\(\\int_\\gamma dz/z=0\\)이다. 반드시 성립하는 것은?",
    "why": "기준점에서의 경로 적분으로 원시함수 \\(F\\)를 만들면 \\(ze^{-F(z)}\\)는 영이 아닌 상수이다. 상수의 로그를 더하면 로그 가지를 얻는다. 원점과 무관한 구멍은 허용된다.",
    "choices": [
      "단순연결이다.",
      "볼록이다.",
      "정칙 로그 가지가 존재한다.",
      "음의 실축과 만나지 않는다."
    ],
    "answerIndex": 2
  },
  {
    "id": "cx42.gamelin.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(a,b\\in\\{0,1,2,3\\}\\)에 대해 환영역 \\(1<|z|<2\\)에서 \\(f_{a,b}(z)=z^a(z-3)^b\\)라 하자. 정칙 제곱근은 있지만 정칙 로그는 없는 함수에 해당하는 순서쌍 \\((a,b)\\)는 몇 개인가? 답은 정수로 입력하라.",
    "why": "\\(z-3\\)은 좌반평면에 속하므로 정칙 로그를 가지며, 그 거듭제곱에는 정칙 제곱근이 있다. 원점 중심인 원을 한 바퀴 돌 때 \\(f_{a,b}\\)의 감김수는 \\(a\\)이다. 정칙 로그에는 감김수 \\(0\\), 정칙 제곱근에는 짝수 감김수가 필요하다. 이 함수족에서는 위의 분해와 짝수 \\(a\\)에 대한 \\(z^{a/2}\\)로 충분성도 성립한다. 따라서 \\(a=2\\)이고 \\(b\\)는 독립적으로 네 가지를 택할 수 있다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx42.gamelin.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(z=1\\)에서 값 0인 로그를 \\(\\gamma(t)=e^{it}\\), \\(0\\le t\\le3\\pi\\)를 따라 해석적 연속한다. 끝점에서 얻은 로그값을 \\(L\\)이라 할 때 \\(\\operatorname{Im}(L^3)/\\pi^3\\)을 구하라. 답은 정수로 입력하라.",
    "why": "연속 편각은 \\(t\\)이므로 \\(L=3\\pi i\\)이다. 세제곱하면 \\(-27\\pi^3 i\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-27"
    }
  }
]);
MA.challenge.assignTopics("gamelin",8,["cx42.gamelin.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx42.gamelin.ch01.q01",
  "cx42.gamelin.ch01.q02",
  "cx42.gamelin.ch01.q03",
  "cx42.gamelin.ch01.q04",
  "cx42.gamelin.ch01.q05",
  "cx42.gamelin.ch01.q06",
  "cx42.gamelin.ch01.q07",
  "cx42.gamelin.ch01.q08",
  "cx42.gamelin.ch01.q09",
  "cx42.gamelin.ch08.q01",
  "cx42.gamelin.ch08.q02",
  "cx42.gamelin.ch08.q03",
  "cx42.gamelin.ch08.q04",
  "cx42.gamelin.ch08.q05",
  "cx42.gamelin.ch08.q06",
  "cx42.gamelin.ch08.q07",
  "cx42.gamelin.ch08.q08",
  "cx42.gamelin.ch08.q09"
] });
