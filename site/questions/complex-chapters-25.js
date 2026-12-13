// Original bilingual chapter battles for simon-bca.
'use strict';
MA.challenge.registerTopic("cx25.simon.ch08",[
  {
    "id": "cx25.simon.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원판에서 \\(f(z)=(z-a)/(1-az)\\), \\(a\\in(-1,1)\\)이다. \\(f(1/2)=0\\)이면 \\(f(0)\\)은?",
    "why": "분자가 영이므로 \\(a=1/2\\)이고 \\(f(0)=-1/2\\)이다.",
    "choices": [
      "\\(1/2\\)",
      "\\(-1/2\\)",
      "\\(0\\)",
      "\\(2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx25.simon.ch08.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "상반평면을 단위원판으로 보내고 \\(i\\)를 0으로 보내는 등각 전단사 중 \\(f(2i)>0\\)인 것은?",
    "why": "\\((z-i)/(z+i)\\)는 요구된 전단사이고 \\(2i\\)에서 값이 \\(1/3\\)이다. 다른 회전은 양의 실수 조건을 만족하지 않는다.",
    "choices": [
      "\\((i-z)/(z+i)\\)",
      "\\(i(z-i)/(z+i)\\)",
      "\\((z-i)/(z+i)\\)",
      "\\((z+i)/(z-i)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx25.simon.ch08.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "띠 영역 \\(0<\\operatorname{Im}z<\\pi\\)에서 \\(e^z\\)의 상은?",
    "why": "절댓값은 모든 양수이고 편각은 \\((0,\\pi)\\)를 정확히 한 번 돈다.",
    "choices": [
      "상반평면",
      "우반평면",
      "뚫린 평면",
      "단위원판"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx25.simon.ch08.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(|z|<4\\)에서 단위원판으로 가는 등각 전단사 \\(f\\)가 \\(f(0)=0, f'(0)>0\\)을 만족한다. \\(1/f'(0)\\)은? 답은 정수로 입력하라.",
    "why": "Schwarz 보조정리를 정방향과 역방향에 적용하면 \\(f(z)=z/4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "cx25.simon.ch08.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z)=z^2\\)는 \\(1<|z|<2\\)의 모든 점에서 도함수가 영이 아니므로 이 영역에서 단사이다.",
    "why": "\\(z\\)와 \\(-z\\)는 서로 다르지만 상이 같다. 국소 단사성과 전역 단사성은 다르다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx25.simon.ch08.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판의 자기동형 \\(f\\)가 \\(f(1/3)=0\\), \\(f(0)=i/3\\)을 만족한다. \\(f(1/2)\\)는?",
    "why": "표준 자기동형에 회전을 곱하면 \\(f(z)=-i(z-1/3)/(1-z/3)\\)이다. 대입하면 \\(-i/5\\)이다.",
    "choices": [
      "\\(i/5\\)",
      "\\(-i/6\\)",
      "\\(1/5\\)",
      "\\(-i/5\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx25.simon.ch08.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판의 정칙 자기 사상 \\(g\\)가 \\(g(0)=0, g(1/2)=1/4\\)를 만족한다. 가능한 것은?",
    "why": "\\(g(z)=z^2\\)는 조건을 만족하고 원점에서 임계점을 갖는다. 자기동형이면 회전이어야 하고, 상수 및 도함수 절댓값 1인 경우도 불가능하다.",
    "choices": [
      "자기동형이다",
      "원점에서 임계점을 갖는다",
      "상수이다",
      "\\(|g'(0)|=1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx25.simon.ch08.q08",
    "language": "ko",
    "difficulty": 2,
    "prompt": "우반평면을 단위원판으로 보내는 등각 전단사 \\(f\\)가 \\(f(3+2i)=0\\)이고 \\(f(1+2i)\\)가 음의 실수임을 만족한다. \\(f(z)=1/2\\)를 만족하는 유일한 점 \\(z\\)의 실수부를 정수로 구하라.",
    "why": "\\(z\\mapsto z-2i\\)로 먼저 평행이동하면 영점이 3인 표준 사상과 회전으로 \\(f(z)=e^{i\\theta}(z-2i-3)/(z-2i+3)\\)를 얻는다. \\(1+2i\\)에서 분수의 값은 \\(-1/2\\)이므로 회전 인자는 1이고, \\(f(z)=1/2\\)를 풀면 \\(z=9+2i\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "cx25.simon.ch08.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "영역 \\(0<\\operatorname{Im}z<\\pi/2\\)에서 단위원판으로 가는 등각 전단사 \\(f\\)가 \\(f(i\\pi/4)=0\\)을 만족한다. \\(|f'(i\\pi/4)|\\)는? 답은 정수로 입력하라.",
    "why": "\\(e^{2z}\\)는 상반평면으로 보내고 지정점을 \\(i\\)로 보낸다. Cayley 사상의 그 점에서 도함수 절댓값은 \\(1/2\\), 지수 사상의 것은 2이다. 회전은 절댓값을 바꾸지 않는다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("simon-bca",8,["cx25.simon.ch08"]);
MA.challenge.registerTopic("cx25.simon.ch09",[
  {
    "id": "cx25.simon.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z)=\\sin z-z\\)의 원점 영점 차수는?",
    "why": "Taylor 전개의 첫 비영항은 \\(-z^3/6\\)이다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx25.simon.ch09.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\prod_{n=1}^{\\infty}(1-z/n^2)\\)에 대한 옳은 설명은?",
    "why": "모든 콤팩트에서 \\(\\sum |z|/n^2\\)가 균등수렴한다. 인수의 영점 이외에서는 곱이 영이 아니고 각 영점은 단순하다.",
    "choices": [
      "전해석함수이며 양의 제곱수에서 단순 영점을 갖는다",
      "모든 점에서 영이다",
      "원점에서 극을 갖는다",
      "모든 양의 정수에서 영이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx25.simon.ch09.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "전해석함수 \\(f\\)의 영점에 \\(1/n\\)이 모두 포함된다. 반드시 성립하는 것은?",
    "why": "영점이 정의역 내부의 원점에 집적하므로 항등정리에 의해 항등적으로 영이다.",
    "choices": [
      "\\(f'(0)\\ne0\\)",
      "원점은 단순 영점이다",
      "원점은 극이다",
      "\\(f\\equiv0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx25.simon.ch09.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z)=(e^z-1)^2(z-2)^4\\)의 \\(|z|<3\\) 안의 영점 수를 중복도와 함께 구하라. 답은 정수로 입력하라.",
    "why": "지수 인수의 영점은 \\(2\\pi i k\\)이고 원점만 포함된다. 원점 차수 2와 2에서의 차수 4를 합한다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "cx25.simon.ch09.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 전해석함수가 같은 영점을 같은 중복도로 가지면 반드시 상수배 관계이다.",
    "why": "\\(z\\)와 \\(ze^z\\)는 같은 단순 영점을 갖지만 비가 상수가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx25.simon.ch09.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(E_p(w)=(1-w)\\exp(\\sum_{j=1}^p w^j/j)\\)라 하자. \\(\\prod_{n\\ge1}E_p(z/\\sqrt n)\\)가 콤팩트에서 균등수렴하여 원점에서 1인 전해석함수를 만드는 최소 비음 정수 \\(p\\)는?",
    "why": "로그의 첫 항은 \\(-w^{p+1}/(p+1)\\)이다. \\(p=2\\)이면 \\(\\sum n^{-3/2}\\)로 수렴한다. \\(p=0,1\\)은 고정된 작은 양의 실수에서 로그 합이 음의 무한대로 발산하여 곱이 영이 된다. 원점 근방 연속성과 모순이다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx25.simon.ch09.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(P(z)=\\prod_{n\\ge1}(1-z^2/n^2)\\)라 하자. \\(P(z+1)/P(z)\\)의 제거가능 특이점을 채웠을 때, 평면에서 영점과 극은 각각 어디에 있는가?",
    "why": "곱은 국소균등수렴하고 \\(\\mathbb Z\\setminus\\{0\\}\\)에서만 단순 영점을 갖는다. 분자의 단순 영점 집합은 \\(\\mathbb Z\\setminus\\{-1\\}\\)이므로 공통 영점은 모두 상쇄된다. 따라서 \\(0\\)에는 단순 영점, \\(-1\\)에는 단순 극만 남는다.",
    "choices": [
      "\\(-1\\)에서만 단순 영점, \\(0\\)에서만 단순 극",
      "\\(0\\)에서만 단순 영점, \\(-1\\)에서만 단순 극",
      "\\(-1\\)과 \\(0\\)에서 단순 영점, 극 없음",
      "영점 없음, \\(-1\\)과 \\(0\\)에서 단순 극"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx25.simon.ch09.q08",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(P(z)=\\prod_{n\\ge1}(1-z/2^n)\\)라 하자. \\(P(2z)/P(z)\\)를 제거가능 특이점에서 연장한 함수의 \\(z=-7\\)에서의 값은? 답은 정수로 입력하라.",
    "why": "기하급수에 의해 국소균등수렴한다. 인덱스를 옮기면 \\(P(2z)=(1-z)P(z)\\)이므로 연장된 비는 \\(1-z\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "cx25.simon.ch09.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(z)=z^2\\prod_{n\\ge1}(1-z^2/n^4)^n\\)의 \\(|z|<10\\) 안의 영점 수를 중복도와 함께 구하라. 답은 정수로 입력하라.",
    "why": "콤팩트에서 로그 꼬리는 \\(O(n^{-3})\\)이므로 수렴하며 추가 영점은 없다. 원점 차수 2와 \\(\\pm1,\\pm4,\\pm9\\)의 각각 차수 1,2,3을 합하면 14이다.",
    "written": {
      "type": "integer",
      "expected": "14"
    }
  }
]);
MA.challenge.assignTopics("simon-bca",9,["cx25.simon.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx25.simon.ch08.q01",
  "cx25.simon.ch08.q02",
  "cx25.simon.ch08.q03",
  "cx25.simon.ch08.q04",
  "cx25.simon.ch08.q05",
  "cx25.simon.ch08.q06",
  "cx25.simon.ch08.q07",
  "cx25.simon.ch08.q08",
  "cx25.simon.ch08.q09",
  "cx25.simon.ch09.q01",
  "cx25.simon.ch09.q02",
  "cx25.simon.ch09.q03",
  "cx25.simon.ch09.q04",
  "cx25.simon.ch09.q05",
  "cx25.simon.ch09.q06",
  "cx25.simon.ch09.q07",
  "cx25.simon.ch09.q08",
  "cx25.simon.ch09.q09"
] });
