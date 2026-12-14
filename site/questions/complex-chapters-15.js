// Original bilingual chapter battles for remmert.
'use strict';
MA.challenge.registerTopic("cx15.remmert.ch11",[
  {
    "id": "cx15.remmert.ch11.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\sum_{n=1}^\\infty (z-n)^{-2}\\)의 수렴에 관한 옳은 설명은?",
    "why": "\\(|z|\\le R\\)인 콤팩트 집합에서 \\(n>2R\\)이면 항의 절댓값은 \\(4/n^2\\) 이하이다. 각 양의 정수에서는 극점을 갖는 항이 하나뿐이므로 이중극이 남는다.",
    "choices": [
      "복소평면 전체에서 정칙",
      "양의 정수를 제외한 영역에서 국소 균등수렴",
      "모든 비정수에서 발산",
      "각 극점이 제거 가능"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx15.remmert.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "급수 \\(\\sum_{n\\ge1}1/(z+n)\\)가 음의 정수를 제외한 영역에서 국소 균등수렴하도록 각 항에 더할 보정항은?",
    "why": "\\(1/n\\)을 빼면 \\(1/(z+n)-1/n=-z/[n(z+n)]\\)이 되어 콤팩트 집합에서 \\(O(n^{-2})\\)이다. 다른 보정항은 조화급수의 발산을 제거하지 못한다.",
    "choices": [
      "\\(+1/n\\)",
      "\\(-1/n^2\\)",
      "\\(-1/n\\)",
      "\\(+1/n^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx15.remmert.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(z)=\\sum_{n\\ge1}2^{-n}\\bigl((-1)^n z^{-3}+z^{-1}\\bigr)\\)의 원점에서 극점 차수를 정수로 답하라.",
    "why": "최고차 주부분의 계수는 \\(\\sum_{n\\ge1}(-1/2)^n=-1/3\\ne0\\)이므로 \\(3\\)차 극점이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx15.remmert.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G(z)=\\sum_{n\\ge1}2^{-n}/(z-n)\\)과 \\(H(z)=G(z)-1/[2(z-1)]\\)을 생각하자. \\(H\\)는 \\(z=1\\)에서 어떤 특이점을 갖는가?",
    "why": "빼는 항은 \\(n=1\\) 항이다. 다른 항들은 \\(1\\) 근방에서 정칙이고 국소 균등수렴하므로 \\(H\\)를 \\(1\\)에서도 정칙하게 연장할 수 있다.",
    "choices": [
      "단순극",
      "이중극",
      "제거 가능",
      "본질적 특이점"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx15.remmert.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(z)=\\sum_{n\\ge1}z^n/[n(n+1)]\\)을 \\(|z|<1\\)에서 생각하자. \\(F^{(3)}(0)\\)의 역수를 정수로 답하라.",
    "why": "이 멱급수는 \\(|z|<1\\)에서 항별 미분할 수 있다. \\(z^3\\)의 계수는 \\(1/12\\)이므로 \\(F^{(3)}(0)=3!/12=1/2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx15.remmert.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "함수 \\(\\sum_{n\\ge1}(1/(z-n)-1/(z+n)+2/n)\\)의 극점 집합은?",
    "why": "일반항은 \\(2z^2/[n(z^2-n^2)]\\)이므로 콤팩트 집합에서 충분히 큰 \\(n\\)에 대해 \\(O(n^{-3})\\)이다. 원점이 아닌 각 정수에서는 단 하나의 항만 극점을 갖고 그 유수가 \\(0\\)이 아니다.",
    "choices": [
      "양의 정수",
      "원점만",
      "공집합",
      "0이 아닌 모든 정수"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx15.remmert.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수가 아닌 점에서 \\(F(z)=\\sum_{n\\ge1}(1/(z-n)-1/(z-n-1))\\)라 하자. \\(F\\)를 유리형으로 연장했을 때 양의 정수 중 제거가능 특이점이 아닌 점들의 합을 정수로 답하라.",
    "why": "처음 \\(N\\)항은 \\(1/(z-1)-1/(z-N-1)\\)이다. 극한 \\(1/(z-1)\\)은 \\(1\\)에서만 극점을 가지므로 그 합은 \\(1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "cx15.remmert.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "뚫린 단위원판에서 국소 균등수렴하는 다음 급수 중 합이 원점에서 본질적 특이점을 갖는 것은?",
    "why": "\\(e^{1/z}-1\\)의 Laurent 전개에는 무한히 많은 음의 차수 항이 있다. 다른 급수의 주부분은 유한하다.",
    "choices": [
      "\\(\\sum_{n\\ge1}2^{-n}z^{-2}\\)",
      "\\(\\sum_{n\\ge1}z^{-n}/n!\\)",
      "\\(\\sum_{n\\ge1}2^{-n}z^n\\)",
      "\\(\\sum_{n\\ge1}2^{-n}(z^{-1}+1)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx15.remmert.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "뚫린 원판에서 정칙함수 급수가 국소 균등수렴하고 모든 항의 원점 유수가 0이면 합의 원점 유수도 0이다.",
    "why": "원점 중심의 작은 원에서 균등수렴하므로 항별 경로 적분이 가능하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("remmert",11,["cx15.remmert.ch11"]);
MA.challenge.registerTopic("cx15.remmert.ch14",[
  {
    "id": "cx15.remmert.ch14.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\cosh z=(e^z+e^{-z})/2\\)라 하자. \\(1/\\cosh z\\)를 꼭짓점 \\(-R,R,R+i\\pi,-R+i\\pi\\)인 직사각형 경계 위에서 양의 방향으로 적분한다. 위쪽 변의 적분과 아래쪽 변의 적분은 어떤 관계인가?",
    "why": "\\(\\cosh(x+i\\pi)=-\\cosh x\\)이고 위쪽 변의 방향은 아래쪽 변과 반대이다. 이 두 부호 변화가 상쇄되어 두 적분은 같다.",
    "choices": [
      "위쪽 변의 적분은 아래쪽 변의 적분에 음의 부호를 붙인 것이다.",
      "위쪽 변의 적분은 아래쪽 변의 적분의 두 배이다.",
      "두 적분은 같다.",
      "위쪽 변의 적분만 항상 0이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "cx15.remmert.ch14.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 \\(\\frac1\\pi\\int_{-\\infty}^{\\infty}\\frac{6}{x^2+9}\\,dx\\)를 구하라.",
    "why": "\\(z=3i\\)에서 유수는 \\(1/i\\)이고 큰 상반원 적분은 \\(0\\)으로 간다. 실수축 적분은 \\(2\\pi i(1/i)=2\\pi\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx15.remmert.ch14.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양의 방향 단위원 경로로 \\(\\int_0^{2\\pi}(5+4\\cos t)^{-1}dt\\)를 변환할 때 내부 극점은?",
    "why": "\\(z=e^{it}\\)로 바꾸면 적분함수는 \\(1/[i(2z^2+5z+2)]\\)이다. 근 \\(-2,-1/2\\) 중 단위원 안의 점은 \\(-1/2\\)이다.",
    "choices": [
      "\\(-2\\)",
      "\\(-1/2\\)",
      "\\(0\\)",
      "\\(1/2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx15.remmert.ch14.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "적분 \\(\\int_{-\\infty}^{\\infty}x/(1+x^4)\\,dx\\)에 대한 옳은 설명은?",
    "why": "절댓값은 무한대에서 \\(O(|x|^{-3})\\)이고 실수축의 극점은 없다. 홀함수이므로 적분은 \\(0\\)이다.",
    "choices": [
      "절대수렴하고 값은 0",
      "주값만 존재",
      "양의 값으로 수렴",
      "발산"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx15.remmert.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양의 방향 원 \\(|z|=3\\)에 대해 \\(\\frac{1}{2\\pi i}\\oint\\frac{4z^2+7}{z(z-1)(z-2)}\\,dz\\)를 구하라. 정수로 답하라.",
    "why": "모든 유한 극점이 내부에 있고 무한대 Laurent 전개의 \\(1/z\\) 계수는 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx15.remmert.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "주값을 \\(\\lim_{R\\to\\infty}\\lim_{\\epsilon\\downarrow0}(\\int_{-R}^{-\\epsilon}+\\int_{\\epsilon}^{R})\\)로 정의한다. \\(\\operatorname{PV}\\int_{\\mathbb R}e^{ix}/x\\,dx\\)의 값은?",
    "why": "상반평면 큰 원호는 Jordan 보조정리로 사라지고 원점 위의 시계방향 작은 반원은 \\(-i\\pi\\)에 수렴한다. 내부 극점은 없다.",
    "choices": [
      "\\(0\\)",
      "\\(-i\\pi\\)",
      "\\(2i\\pi\\)",
      "\\(i\\pi\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx15.remmert.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유수정리를 사용하여 \\((2/\\pi)\\int_{-\\infty}^\\infty x^2/(x^4+4)\\,dx\\)를 정수로 답하라.",
    "why": "상반평면의 두 단순극은 \\(1+i,-1+i\\)이고 각 극점 \\(z_0\\)에서 유수는 \\(1/(4z_0)\\)이다. 유수 합은 \\(-i/4\\)이고 큰 원호의 기여는 \\(0\\)으로 가므로 실수축 적분은 \\(\\pi/2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "cx15.remmert.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "적분 \\(\\int_0^\\infty x^{-1/2}/(1+x)\\,dx\\)에 양의 실수축을 절단선으로 하는 양의 방향 열쇠구멍 경로를 사용한다. \\(0<\\arg z<2\\pi\\)일 때 두 직선 구간의 합이 원래 적분의 몇 배로 수렴하는가?",
    "why": "아래쪽 경계의 \\(z^{-1/2}\\)는 위쪽 값의 \\(-1\\)배이고 경로 방향도 반대이므로 두 기여가 더해진다. 잘라낸 길이를 \\(0\\)과 무한대로 보내면 직선 부분의 합은 원래 적분의 \\(2\\)배이다.",
    "choices": [
      "0",
      "1",
      "2",
      "-2"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx15.remmert.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수축에 극점이 없는 유리함수 R에서 무한대의 성장 조건 \\(R(z)=O(1/z)\\)만으로 상반평면 큰 반원 적분이 항상 0으로 수렴한다.",
    "why": "반례는 \\(R(z)=1/(z+i)\\)이다. 반지름 \\(r\\)인 위쪽 원호에서 \\(R(z)-1/z=O(r^{-2})\\)이므로 차의 적분은 \\(0\\)으로 가지만 \\(1/z\\)의 적분은 \\(i\\pi\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("remmert",14,["cx15.remmert.ch14"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx15.remmert.ch11.q01",
  "cx15.remmert.ch11.q02",
  "cx15.remmert.ch11.q03",
  "cx15.remmert.ch11.q04",
  "cx15.remmert.ch11.q05",
  "cx15.remmert.ch11.q06",
  "cx15.remmert.ch11.q07",
  "cx15.remmert.ch11.q08",
  "cx15.remmert.ch11.q09",
  "cx15.remmert.ch14.q01",
  "cx15.remmert.ch14.q02",
  "cx15.remmert.ch14.q03",
  "cx15.remmert.ch14.q04",
  "cx15.remmert.ch14.q05",
  "cx15.remmert.ch14.q06",
  "cx15.remmert.ch14.q07",
  "cx15.remmert.ch14.q08",
  "cx15.remmert.ch14.q09"
] });
