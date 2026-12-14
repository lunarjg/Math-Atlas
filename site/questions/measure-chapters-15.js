// Original bilingual chapter battles for tao-mt.
'use strict';
MA.challenge.registerTopic("me15.tao.ch07",[
  {
    "id": "me15.tao.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "집합 \\(X=\\{a,b,c\\}\\)에서 비어 있지 않은 모든 집합의 외측측도가 1이다. Carathéodory 가측 집합은?",
    "why": "진부분 비공집합으로 X를 분할하면 양쪽 외측측도의 합이 2이므로 가측이 아니다.",
    "choices": [
      "모든 부분집합",
      "공집합과 X만",
      "한원소 집합만",
      "두 원소 집합만"
    ],
    "answerIndex": 1
  },
  {
    "id": "me15.tao.ch07.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "반열린 구간으로 생성되는 집합 대수 위의 길이 전측도를 생각하자. 측도 확장 정리에서 생성된 \\(\\sigma\\)-대수 위 확장의 유일성을 보장하는 데 사용하는 전측도의 성질은?",
    "why": "유한 길이 구간의 가산 합집합으로 실수 전체를 덮으므로 전측도는 시그마 유한하다.",
    "choices": [
      "평행이동 불변성만",
      "모든 구간이 열린 집합임",
      "전측도의 시그마 유한성",
      "전체 공간의 전측도가 무한함"
    ],
    "answerIndex": 2
  },
  {
    "id": "me15.tao.ch07.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수에서 르베그 외측측도로 \\([0,4]\\cup[3,9]\\cup\\mathbb Q\\)의 외측측도를 구하라. 정수로 답하라.",
    "why": "두 구간의 합집합은 길이 9이고 가산 집합은 영측도이므로 단조성과 준가법성으로 9이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "me15.tao.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 유한 측도 공간에서 \\(A\\)와 \\(B\\)의 측도가 각각 2와 3이다. 곱측도에서 직사각형 \\(A\\times B\\)의 측도는?",
    "why": "직사각형 전측도는 두 측도의 곱으로 정의된다.",
    "choices": [
      "1",
      "5",
      "9",
      "6"
    ],
    "answerIndex": 3
  },
  {
    "id": "me15.tao.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "외측측도가 0인 집합의 모든 부분집합은 Carathéodory 가측이다.",
    "why": "부분집합 N도 외측측도 0이다. 임의의 E에 대해 준가법성과 단조성을 적용하면 분할 등식이 성립한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "me15.tao.ch07.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자연수의 유한·여유한 집합 대수에서 유한 집합에 0, 여유한 집합에 1을 부여한다. 이 함수에 대한 올바른 판정은?",
    "why": "이 값들은 유한 가법적이다. 한원소 집합들의 분할에서는 각 집합의 값의 합이 \\(0\\)이지만 전체 값은 \\(1\\)이므로, 전측도의 가산 가법성과 외측측도의 가산 준가법성에 모두 어긋난다. 따라서 이에 일치하는 측도 확장이나 외측측도 확장은 없다.",
    "choices": [
      "유한 가법적이지만 전측도가 아니다",
      "전측도이지만 유한 가법적이지 않다",
      "가산 가법적 확장이 존재한다",
      "자연수 집합 위 외측측도의 제한이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "me15.tao.ch07.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "첫 공간은 원자 질량이 각각 2와 5인 두 점 \\(a,b\\)이고, 둘째 공간 \\(Y=[0,6]\\)에는 르베그 측도를 둔다. \\(E=\\{a,b\\}\\times[0,4]\\), \\(F=(\\{a\\}\\times[2,5])\\cup(\\{b\\}\\times[3,6])\\)라 할 때, 대칭차 \\(E\\mathbin{\\triangle}F\\)의 곱측도를 구하라. 정수로 답하라.",
    "why": "\\(a\\)에서의 단면은 \\([0,2)\\cup(4,5]\\)로 길이가 3이고, \\(b\\)에서의 단면은 \\([0,3)\\cup(4,6]\\)로 길이가 5이다. 원자가 다른 부분은 서로소이므로 곱측도는 \\(2\\cdot3+5\\cdot5=31\\)이다.",
    "written": {
      "type": "integer",
      "expected": "31"
    }
  },
  {
    "id": "me15.tao.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "첫 공간 \\([0,1]\\)에는 르베그 측도, 둘째 공간 \\([0,1]\\)에는 모든 부분집합에 정의된 계수 측도를 둔다. 대각선의 두 반복적분에 관한 올바른 설명은?",
    "why": "계수 측도를 먼저 적분하면 각 단면 값이 1이므로 결과는 1이다. 르베그 측도를 먼저 적분하면 각 단면이 영측도이므로 0이다. 대각선은 보렐 집합이며 계수 측도는 시그마 유한하지 않다.",
    "choices": [
      "둘 다 0",
      "둘 다 1",
      "계수 측도를 먼저 적분하면 1, 반대 순서는 0",
      "계수 측도를 먼저 적분하면 0, 반대 순서는 1"
    ],
    "answerIndex": 2
  },
  {
    "id": "me15.tao.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 집합 \\(X=\\{a,b,c\\}\\)에서 덮개에 사용할 집합은 \\(\\{a,b\\},\\{b,c\\},\\{a\\},\\{c\\}\\)이고 비용은 순서대로 4, 5, 3, 7이다. 덮개 비용 합의 하한으로 정의한 외측측도에서 X의 값은? 정수로 답하라.",
    "why": "c를 덮으려면 비용 5 또는 7이 필요하다. 전자는 a를 비용 3으로 추가하면 8이고, 후자는 b를 덮는 데 최소 4가 더 필요하다. 따라서 최소는 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.assignTopics("tao-mt",7,["me15.tao.ch07"]);
MA.challenge.registerTopic("me15.tao.ch09",[
  {
    "id": "me15.tao.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 노름에 대해 \\(f(x,y)=3x-4y\\)의 최소 Lipschitz 상수는?",
    "why": "Cauchy–Schwarz로 상수 5가 가능하며 방향 \\((3,-4)\\)에서 등호가 성립한다.",
    "choices": [
      "3",
      "5",
      "7",
      "4"
    ],
    "answerIndex": 1
  },
  {
    "id": "me15.tao.ch09.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "함수 \\(f(x,y)=|x|+y^2\\)가 Fréchet 미분 불가능한 점들의 집합은?",
    "why": "x가 0이 아니면 매끄럽고, x가 0이면 x 방향의 양쪽 미분계수가 다르다.",
    "choices": [
      "\\(x=0\\)",
      "\\(y=0\\)",
      "원점만",
      "평면 전체"
    ],
    "answerIndex": 0
  },
  {
    "id": "me15.tao.ch09.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "함수 \\(f(t)=|t-1|+|t-3|+|t-8|\\)에서 미분 가능한 점의 도함수가 취하는 서로 다른 값의 개수는? 정수로 답하라.",
    "why": "네 구간에서 기울기는 각각 -3, -1, 1, 3이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "me15.tao.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "다음 중 주어진 전체 정의역에서 전역 Lipschitz여서 정의역을 줄이지 않고 Rademacher 정리의 전역 Lipschitz 가정을 만족하는 함수는?",
    "why": "거리 함수는 역삼각부등식에 의해 1-Lipschitz이다. 나머지는 주어진 전체 정의역에서 Lipschitz가 아니다.",
    "choices": [
      "\\(\\mathbb R\\) 위의 \\(t^2\\)",
      "\\((0,1)\\) 위의 \\(\\sqrt t\\)",
      "\\(\\mathbb R^2\\) 위의 \\(\\|(x,y)\\|_2\\)",
      "\\((0,1)\\) 위의 \\(1/t\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "me15.tao.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Lipschitz 함수의 미분 불능 집합은 조밀할 수 없다.",
    "why": "유리수를 \\(q_n\\)으로 열거하고 \\(f(x)=\\sum_{n\\ge1}2^{-n}(|x-q_n|-|q_n|)\\)로 둔다. 각 항의 절댓값은 \\(2^{-n}|x|\\) 이하이고 Lipschitz 상수의 합은 1이므로 이 급수는 1-Lipschitz 함수를 준다. \\(q_n\\)에서 해당 항의 기울기 점프는 양수이고, 나머지 항의 합은 볼록하므로 이를 상쇄할 수 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "me15.tao.ch09.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원점에서 0이고 그 밖에서 \\(f(x,y)=x^3/(x^2+y^2)\\)인 함수에 대해 옳은 것은?",
    "why": "원점 밖의 편미분은 유계이므로 선분을 따라 적분하면 전역 Lipschitz이다(원점을 지나는 선분은 분할). 원점의 방향미분은 \\(u^3/(u^2+v^2)\\)로 방향에 선형이 아니므로 Fréchet 미분은 없다.",
    "choices": [
      "원점에서 불연속이다",
      "원점에서 모든 방향미분이 0이다",
      "원점에서 Fréchet 미분 가능하다",
      "전역 Lipschitz이고 원점에서 모든 방향미분이 존재하지만 Fréchet 미분 불가능하다"
    ],
    "answerIndex": 3
  },
  {
    "id": "me15.tao.ch09.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "전역 Lipschitz 함수 \\(f:\\mathbb R\\to\\mathbb R\\)가 \\(f(0)=-2\\)이고, \\(t<2\\)에서 거의 모든 \\(t\\)에 대해 \\(f^{\\prime}(t)=3\\), \\(t>2\\)에서 거의 모든 \\(t\\)에 대해 \\(f^{\\prime}(t)=-2\\)를 만족한다. \\(3\\int_0^6\\max(f(t),0)\\,dt\\)를 구하라. 정수로 답하라.",
    "why": "유계 구간에서 절대연속이므로 도함수를 적분해 \\(2\\) 전후의 식 \\(3t-2,\\ 8-2t\\)를 얻는다. 양의 부분의 그래프는 밑변이 \\([2/3,4]\\)이고 높이가 \\(4\\)인 삼각형을 이루므로 답은 \\(3\\cdot(4-2/3)\\cdot4/2=20\\)이다.",
    "written": {
      "type": "integer",
      "expected": "20"
    }
  },
  {
    "id": "me15.tao.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Lipschitz 함수 \\(f:\\mathbb R^2\\to\\mathbb R\\)가 평면의 거의 모든 점에서 미분 가능하다는 사실만으로 보장되는 것은?",
    "why": "Fubini 정리에 의해 거의 모든 수평선에서 평면 미분 불능 집합의 단면은 길이 0이다. 특정 수평선 전체가 미분 불능 집합에 포함될 수 있다.",
    "choices": [
      "모든 수평선의 모든 점에서 평면 미분 가능",
      "거의 모든 수평선에서 거의 모든 점이 평면 미분 가능",
      "모든 수평선에서 거의 모든 점이 평면 미분 가능",
      "미분 불능 집합은 유한하다"
    ],
    "answerIndex": 1
  },
  {
    "id": "me15.tao.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유클리드 평면에서 \\(f(x,y)=\\max(2x+y,-x+3y,0)\\)이다. 미분 가능한 점에서 나타나는 서로 다른 그래디언트의 제곱 노름을 모두 더하라. 정수로 답하라.",
    "why": "세 선형식은 각각 어떤 열린 영역에서 유일한 최대이다(예: \\((1,0),(0,1),(-1,-1)\\)). 서로 다른 기울기의 동률 최대점에서는 미분 불가능하다. 따라서 합은 \\(5+10+0=15\\)이다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  }
]);
MA.challenge.assignTopics("tao-mt",9,["me15.tao.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "me15.tao.ch07.q01",
  "me15.tao.ch07.q02",
  "me15.tao.ch07.q03",
  "me15.tao.ch07.q04",
  "me15.tao.ch07.q05",
  "me15.tao.ch07.q06",
  "me15.tao.ch07.q07",
  "me15.tao.ch07.q08",
  "me15.tao.ch07.q09",
  "me15.tao.ch09.q01",
  "me15.tao.ch09.q02",
  "me15.tao.ch09.q03",
  "me15.tao.ch09.q04",
  "me15.tao.ch09.q05",
  "me15.tao.ch09.q06",
  "me15.tao.ch09.q07",
  "me15.tao.ch09.q08",
  "me15.tao.ch09.q09"
] });
