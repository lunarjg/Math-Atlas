// Original bilingual chapter battles for fk.
'use strict';
MA.challenge.registerTopic("rs08.farkas.ch05",[
  {
    "id": "rs08.farkas.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "리만 구면에서 무한대를 고정하는 정칙 자기동형 전체를 나타내는 것은?",
    "why": "뫼비우스 변환에서 분모의 일차항이 없어야 한다.",
    "choices": [
      "\\(z\\mapsto z^2\\)",
      "\\(z\\mapsto az+b,\\ a\\ne0\\)",
      "\\(z\\mapsto \\bar z\\)",
      "\\(z\\mapsto 1/z\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs08.farkas.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 토러스 \\(\\mathbb C/(\\mathbb Z+i\\mathbb Z)\\)에서 원점을 고정하는 자기동형군의 위수는?",
    "why": "격자를 보존하는 복소 스칼라는 \\(1,-1,i,-i\\)이다.",
    "choices": [
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)",
      "\\(6\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs08.farkas.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 리만 곡면의 유한 위수 비항등 정칙 자기동형이 고정점에서 가질 수 없는 미분값은?",
    "why": "유한 순환 작용은 고정점 근방에서 선형화된다. 미분값이 1이면 국소적으로 항등이고 연결성에 의해 전역적으로 항등이다.",
    "choices": [
      "\\(1\\)",
      "\\(-1\\)",
      "\\(i\\)",
      "\\(e^{2\\pi i/3}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs08.farkas.ch05.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(z\\mapsto -z\\)와 \\(z\\mapsto 1/z\\)가 생성하는 군이 리만 구면에 작용한다. 안정자가 자명하지 않은 서로 다른 궤도는 몇 개인가?",
    "why": "세 비항등원 \\(-z,1/z,-1/z\\)의 고정점 집합은 각각 \\(\\{0,\\infty\\}\\), \\(\\{1,-1\\}\\), \\(\\{i,-i\\}\\)이고 서로 겹치지 않는다. 각 쌍이 하나의 궤도이며, 자명하지 않은 안정자를 갖는 점은 이 쌍들 중 하나에 속한다.",
    "choices": [
      "\\(0\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs08.farkas.ch05.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "리만 구면에서 \\(p(z)=z^3\\)라 하자. \\(p\\circ m=\\widetilde m\\circ p\\)인 뫼비우스 변환 \\(\\widetilde m\\)가 존재하면 뫼비우스 변환 \\(m\\)이 \\(p\\)를 통해 몫으로 내려간다고 한다. 그 필요충분조건은?",
    "why": "\\(p\\)의 분기점은 \\(0,\\infty\\)뿐이므로 합성 등식이 성립하려면 \\(m\\)이 이 두 점의 집합을 보존해야 한다. 역으로 그러한 \\(m\\)은 \\(a\\ne0\\)에 대해 \\(az\\) 또는 \\(a/z\\) 꼴이고, 몫에서 각각 \\(a^3w\\) 또는 \\(a^3/w\\)를 유도한다.",
    "choices": [
      "\\(m\\)은 \\(0\\)을 고정해야 한다.",
      "\\(m\\)은 \\(\\infty\\)를 고정해야 한다.",
      "\\(m\\)은 \\(0\\)과 \\(\\infty\\)를 서로 바꿔야 한다.",
      "\\(m\\)은 순서 없는 쌍 \\(\\{0,\\infty\\}\\)를 보존해야 한다."
    ],
    "answerIndex": 3
  },
  {
    "id": "rs08.farkas.ch05.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "종수 5인 콤팩트 리만 곡면의 정칙 자기동형군 위수에 대한 Hurwitz 상한을 구하라. 답은 정수로 입력하라.",
    "why": "상한은 \\(84(g-1)=336\\)이다.",
    "written": {
      "type": "integer",
      "expected": "336"
    }
  },
  {
    "id": "rs08.farkas.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(E=\\mathbb C/(\\mathbb Z+i\\mathbb Z)\\)이고 \\(b\\in E\\)라 하자. \\(E\\)의 자기동형 \\(z\\mapsto iz+b\\)의 고정점 수를 구하라. 답은 정수로 입력하라.",
    "why": "고정점은 \\(E\\)에서 \\((1-i)z=b\\)의 해이다. \\(1-i\\)를 곱하는 사상은 전사이며, 실수 행렬식이 \\(|1-i|^2=2\\)이므로 핵의 크기는 \\([\\mathbb Z[i]:(1-i)\\mathbb Z[i]]=2\\)이다. 각 섬유는 이 핵의 평행이동이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "rs08.farkas.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 7인 콤팩트 리만 곡면에 위수 4인 순환군이 충실하게 정칙적으로 작용한다. 몫의 종수는 1이고 분기값 중 정확히 두 개의 원상점은 안정자 위수 4를 갖는다. 원상점의 안정자 위수가 2인 분기값의 수를 구하라. 답은 정수로 입력하라.",
    "why": "안정자 위수가 \\(4\\)인 경우 원상점 하나가 \\(3\\)을 기여한다. 위수가 \\(2\\)인 경우 원상점 두 개가 각각 \\(1\\)을 기여한다. 따라서 \\(12=6+2r\\)이고 \\(r=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "rs08.farkas.ch05.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 토러스에서 영이 아닌 점에 의한 평행이동은 고정점을 갖지 않는다.",
    "why": "\\(x+a=x\\)이면 군의 소거법칙으로 \\(a=0\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("fk",5,["rs08.farkas.ch05"]);
MA.challenge.registerTopic("rs08.farkas.ch06",[
  {
    "id": "rs08.farkas.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\operatorname{Im}\\tau>0\\)이고 \\(\\theta(z)=\\sum_{n\\in\\mathbb Z}e^{\\pi i n^2\\tau+2\\pi inz}\\)이다. \\(\\theta(z+1)\\)은?",
    "why": "각 항에 곱해지는 \\(e^{2\\pi in}\\)은 1이다.",
    "choices": [
      "\\(\\theta(z)\\)",
      "\\(-\\theta(z)\\)",
      "\\(e^{2\\pi iz}\\theta(z)\\)",
      "\\(0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs08.farkas.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 Riemann theta 함수 \\(\\theta(z\\mid\\Omega)\\)의 정의에서 주기행렬 \\(\\Omega\\)에 요구되는 조건은?",
    "why": "대칭성과 허수부의 양의 정부호성이 Siegel 상반공간의 조건이며 급수의 정상수렴을 보장한다.",
    "choices": [
      "실수 대칭",
      "복소 대칭이며 허수부 양의 정부호",
      "복소 반대칭",
      "허수부 음의 정부호"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs08.farkas.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "반정수 특성 \\(a,b\\in\\{0,1/2\\}^2\\)에서 \\(a=(1/2,0), b=(1/2,1/2)\\)인 theta 함수의 짝홀성은?",
    "why": "짝홀 부호는 \\((-1)^{4a^Tb}=-1\\)이다.",
    "choices": [
      "짝함수이며 홀함수 아님",
      "주기행렬에 따라 달라짐",
      "홀함수",
      "정의되지 않음"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs08.farkas.ch06.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\theta(z\\mid\\tau)\\)를 표준 종수 1 theta 함수라 하자. \\(F(z)=\\theta(z+u)/\\theta(z+v)\\)가 격자 \\(\\mathbb Z+\\tau\\mathbb Z\\)의 모든 평행이동에 대해 불변일 필요충분조건은?",
    "why": "1 이동은 자동이고 \\(\\tau\\) 이동의 승수는 \\(e^{-2\\pi i(u-v)}\\)이다. 비영 유리형 함수이므로 승수가 1이어야 한다.",
    "choices": [
      "\\(u-v\\in\\tau\\mathbb Z\\)",
      "\\(u-v\\in\\mathbb Z\\)",
      "\\(u-v\\in\\mathbb Z+\\tau\\mathbb Z\\)",
      "\\(u+v=0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs08.farkas.ch06.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 종수 1 theta 함수에 대해 \\(L=\\theta^\\prime/\\theta\\)라 하자. 다음 중 격자 위 유리형 함수로 내려가는 것은?",
    "why": "변환법칙에서 \\(L(z+1)=L(z)\\), \\(L(z+\\tau)=L(z)-2\\pi i\\)이다. 미분하면 상수항이 사라진다.",
    "choices": [
      "\\(L(z)\\)",
      "\\(L(z)^2\\)",
      "\\(L(z)+2\\pi i\\)",
      "\\(L^\\prime(z)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs08.farkas.ch06.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "종수 3에서 반정수 특성의 전체 개수를 구하라.",
    "why": "각 특성은 6개의 독립적인 이진 좌표로 정해져 \\(2^6=64\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "64"
    }
  },
  {
    "id": "rs08.farkas.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 \\(2\\)의 Siegel 상반공간에서 \\(\\Omega=\\begin{pmatrix}\\tau_1&s\\\\s&\\tau_2\\end{pmatrix}\\)라 하고 \\(\\Theta(z\\mid\\Omega)=\\sum_{n\\in\\mathbb Z^2}e^{\\pi i n^T\\Omega n+2\\pi i n^Tz}\\)라 하자. 항등식 \\(\\partial_{z_1}\\partial_{z_2}\\Theta=c\\pi i\\,\\partial_s\\Theta\\)를 만족하는 정수 \\(c\\)를 구하라.",
    "why": "급수가 국소 정상수렴하므로 항별 미분할 수 있다. \\(z_1,z_2\\) 혼합미분은 각 항에 \\((2\\pi i)^2n_1n_2\\)를 곱한다. 이차형식에 \\(s\\)가 두 번 나타나므로 \\(s\\) 미분은 \\(2\\pi i n_1n_2\\)를 곱한다. 두 배수의 비는 \\(2\\pi i\\)이며, \\(n=(1,1)\\)의 푸리에 계수로부터 미분 급수가 항등적으로 영이 아님을 알 수 있다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "rs08.farkas.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\operatorname{Im}\\tau>0\\)이고 영이 아닌 전체함수 \\(f\\)가 \\(f(z+1)=f(z)\\), \\(f(z+\\tau)=e^{-3\\pi i\\tau-6\\pi iz}f(z)\\)를 만족한다. 경계에 영점이 없는 기본 평행사변형 내부의 영점 수를 중복도 포함하여 구하라. 답은 정수로 입력하라.",
    "why": "로그미분은 1 이동에 불변이고 \\(\\tau\\) 이동에서 \\(-6\\pi i\\)만큼 변한다. 양의 방향 경계 적분은 \\(6\\pi i\\)이고 편각원리로 영점은 3개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "rs08.farkas.ch06.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 종수 \\(1\\) 세타 함수가 \\(z_0\\)에서 영이 되면, 모든 \\(m,n\\in\\mathbb Z\\)에 대해 \\(z_0+m+n\\tau\\)에서도 같은 차수의 영점을 갖는다.",
    "why": "각 격자 이동은 함수에 영점 없는 정칙인 인자를 곱하므로 영점의 차수를 보존한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("fk",6,["rs08.farkas.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rs08.farkas.ch05.q01",
  "rs08.farkas.ch05.q02",
  "rs08.farkas.ch05.q03",
  "rs08.farkas.ch05.q04",
  "rs08.farkas.ch05.q05",
  "rs08.farkas.ch05.q06",
  "rs08.farkas.ch05.q07",
  "rs08.farkas.ch05.q08",
  "rs08.farkas.ch05.q09",
  "rs08.farkas.ch06.q01",
  "rs08.farkas.ch06.q02",
  "rs08.farkas.ch06.q03",
  "rs08.farkas.ch06.q04",
  "rs08.farkas.ch06.q05",
  "rs08.farkas.ch06.q06",
  "rs08.farkas.ch06.q07",
  "rs08.farkas.ch06.q08",
  "rs08.farkas.ch06.q09"
] });
