// Original bilingual chapter battles for cartan-af.
'use strict';
MA.challenge.registerTopic("c11.cartan.ch05",[
  {
    "id": "c11.cartan.ch05.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정칙함수열 \\(f_n\\)이 단위원판에서 \\(|f_n(z)|\\le 3\\)을 만족한다. 모든 \\(f_n\\)에 대해 반드시 성립하는 것은?",
    "why": "반지름 \\(r<1\\)인 원에서 Cauchy 추정으로 \\(|f_n^\\prime(0)|\\le 3/r\\)이다. \\(r\\to1^-\\)로 보내면 된다. \\(f_n(z)=3z\\)인 경우 등호가 성립한다.",
    "choices": [
      "\\(|f_n^\\prime(0)|>3\\)",
      "\\(|f_n^\\prime(0)|\\le 3\\)",
      "\\(|f_n^\\prime(0)|\\le 1\\)",
      "\\(f_n^\\prime(0)=0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "c11.cartan.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소평면에서 \\(f_n(z)=e^{z/n}\\)의 극한은?",
    "why": "콤팩트 집합에서 \\(z/n\\)은 균등하게 0으로 수렴한다.",
    "choices": [
      "\\(0\\)",
      "\\(z\\)",
      "\\(1\\)",
      "\\(e^z\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "c11.cartan.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S_n(z)=\\sum_{k=0}^{n}z^k\\)라 하자. \\(\\lim_{n\\to\\infty}S_n(1/2)\\)의 값을 정수로 입력하라.",
    "why": "\\(S_n(1/2)=2(1-2^{-(n+1)})\\)이므로 극한은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "c11.cartan.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판에서 무한곱 \\(\\prod_{n=1}^\\infty(1+z/2^n)\\)에 대해 옳은 것은?",
    "why": "편차의 절댓값 합이 콤팩트 집합에서 균등수렴하고 모든 인자가 영이 아니므로 극한은 정칙이며 영점이 없다.",
    "choices": [
      "정칙이며 영점이 없는 극한으로 국소 균등수렴한다.",
      "항등적으로 0으로 수렴한다.",
      "원점에서 발산한다.",
      "원판 내부에 극점이 생긴다."
    ],
    "answerIndex": 0
  },
  {
    "id": "c11.cartan.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판에서 \\(f_n(z)=1/n\\)은 모두 영점이 없지만 극한은 항등적으로 0이다. 이는 Hurwitz 정리와 모순되지 않는다.",
    "why": "Hurwitz 정리는 항등적으로 0인 극한을 허용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "c11.cartan.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 열린집합 \\(\\Omega\\) 위에서 정칙함수열 \\(f_n\\)이 정칙함수 \\(f\\)로 국소 균등수렴한다. 각 \\(f_n\\)은 값 \\(1/n\\)을 취하지 않는다. \\(f\\)가 \\(\\Omega\\)의 한 점에서 0이면 무엇을 결론낼 수 있는가?",
    "why": "\\(g_n=f_n-1/n\\)은 영점이 없고 \\(f\\)로 국소 균등수렴한다. Hurwitz 정리에 의해 \\(f\\)가 영점을 가지려면 \\(f\\equiv 0\\)이어야 한다.",
    "choices": [
      "그 영점은 단순해야 한다.",
      "그 영점은 고립된 중복 영점이어야 한다.",
      "\\(f\\)는 반드시 값 1을 취한다.",
      "\\(f\\equiv0\\)이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "c11.cartan.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판에서 \\(P(z)=\\prod_{n=1}^\\infty(1-z^{n}/2^n)^n\\)이라 하자. \\(8P''(0)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "로그 급수는 원점 근방에서 국소 균등수렴한다. 이차항까지는 첫 두 인자만 기여하여 \\((1-z/2)(1-z^2/4)^2=1-z/2-z^2/2+O(z^3)\\)이다. 따라서 값은 -8이다.",
    "written": {
      "type": "integer",
      "expected": "-8"
    }
  },
  {
    "id": "c11.cartan.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원판의 정칙함수족 \\(\\{nz:n\\ge1\\}\\)에 대한 설명으로 옳은 것은? 구면거리에서의 정규성도 고려하라.",
    "why": "수열 \\(nz\\)의 모든 부분수열은 원점에서 0이고 나머지 점에서 무한대로 수렴한다. 이 불연속 극한은 구면거리 국소 균등극한일 수 없다.",
    "choices": [
      "유클리드 거리에서 정규이다.",
      "구면거리에서만 정규이다.",
      "두 거리 모두에서 정규가 아니다.",
      "원점을 포함하는 모든 작은 원판에서 유클리드 정규이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "c11.cartan.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정칙함수열 \\(f_n\\)이 단위원판 전체에서 \\(|f_n|\\le 1\\)을 만족하고 \\(f_n(0)\\to1\\)이다. \\(\\lim_{n\\to\\infty}f_n^{\\prime\\prime}(1/2)\\)를 정수로 입력하라.",
    "why": "임의의 부분수열에서 Montel 정리로 국소 균등수렴하는 부분수열을 뽑을 수 있다. 그 극한 \\(g\\)는 \\(|g|\\le1\\)이고 \\(g(0)=1\\)이므로 최대절댓값 원리에 의해 \\(g\\equiv1\\)이다. 따라서 전체 수열이 1로 국소 균등수렴하고 Cauchy 적분공식으로 이계도함수는 0으로 수렴한다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  }
]);
MA.challenge.assignTopics("cartan-af",5,["c11.cartan.ch05"]);
MA.challenge.registerTopic("c11.cartan.ch06",[
  {
    "id": "c11.cartan.ch06.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F:\\mathbb C^2\\to\\mathbb C^2\\)가 \\(F(z,w)=(z+w,z-w)\\)일 때, \\(F^{-1}(u,v)\\)는 무엇인가?",
    "why": "두 선형 방정식을 더하고 빼면 역함수를 얻는다.",
    "choices": [
      "\\((u+v,u-v)\\)",
      "\\(((u+v)/2,(u-v)/2)\\)",
      "\\(((u-v)/2,(u+v)/2)\\)",
      "\\((u/2,v/2)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "c11.cartan.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 야코비안 행렬식 \\(\\det DF(1,2)\\)를 구하라. 단 \\(F(z,w)=(z^2+w,zw)\\). 답은 정수로 입력하라.",
    "why": "행렬의 두 행은 \\((2z,1)\\)과 \\((w,z)\\)이므로 행렬식은 \\(2z^2-w\\)이며 지정점에서 0이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "c11.cartan.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb C^2\\) 위의 사상 \\(F(z,w)=(e^z,w)\\)에 대한 설명으로 옳은 것은?",
    "why": "야코비안 행렬식은 \\(e^z\\)로 영이 아니지만 첫 좌표는 \\(2\\pi i\\) 주기를 가진다.",
    "choices": [
      "모든 점에서 국소 정칙 역함수가 있지만 전역 단사이지 않다.",
      "어느 점에서도 국소 정칙 역함수가 없다.",
      "전역 단사이며 전사이다.",
      "원점에서만 국소 정칙 역함수가 없다."
    ],
    "answerIndex": 0
  },
  {
    "id": "c11.cartan.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 선형 사상 \\(F(z,w)=(2z,3w)\\)를 실수 4차원 선형 사상으로 볼 때 실수 행렬식을 구하라. 답은 정수로 입력하라.",
    "why": "실수 좌표에서 배율은 2, 2, 3, 3이므로 행렬식은 36이다.",
    "written": {
      "type": "integer",
      "expected": "36"
    }
  },
  {
    "id": "c11.cartan.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정칙 사상 \\(F(z,w)=(z,w^3)\\)은 원점에서 국소 정칙 역함수를 가진다.",
    "why": "원점에서 복소 야코비안 행렬식이 0이므로 연쇄법칙에 의해 정칙 역함수가 존재할 수 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "c11.cartan.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점 근방에서 \\(g(z,w)=z^2+w+zw\\)를 첫 좌표로 하는 정칙 좌표계를 만들려 한다. 두 번째 좌표로 가능한 것은?",
    "why": "원점에서 \\(dg=dw\\)이다. 두 번째 미분이 \\(dz\\)이면 독립이지만 나머지는 0 또는 \\(dw\\)이다. 역함수 정리를 적용한다.",
    "choices": [
      "\\(w\\)",
      "\\(z^2\\)",
      "\\(z+w^2\\)",
      "\\(zw\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "c11.cartan.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "사상 \\(F(z,w)=(z,zw)\\)의 원점 근방에서의 상에 대한 설명으로 옳은 것은?",
    "why": "첫 좌표가 0이면 둘째도 0이다. 따라서 \\((0,v)\\)에서 \\(v\\ne0\\)인 점은 상에 없고 상은 원점의 근방을 포함하지 않는다.",
    "choices": [
      "항상 원점의 근방을 포함한다.",
      "첫 좌표가 0인 모든 점을 포함한다.",
      "\\(F^{-1}(0,0)\\)에서 원점은 고립점이다.",
      "원점의 근방을 포함하지 않는다."
    ],
    "answerIndex": 3
  },
  {
    "id": "c11.cartan.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "사상 \\(F(z,w)=(z+w,zw)\\)의 역상 \\(F^{-1}(3,2)\\)에서 국소 정칙 역함수가 존재하는 서로 다른 점의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "두 좌표는 \\(t^2-3t+2=0\\)의 근이므로 역상은 \\((1,2),(2,1)\\)이다. 행렬식 \\(z-w\\)는 두 점에서 모두 영이 아니다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "c11.cartan.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점에서 \\(F(z,w)=(z+w^2,w)\\)로 좌표를 바꾼다. 곡선 \\(z+w^2=0\\) 위에서 함수 \\(h(z,w)=z^2+w^3\\)의 원점 영점 차수는 새 좌표에서 얼마인가?",
    "why": "새 좌표를 \\((u,v)\\)라 하면 역변환은 \\((u-v^2,v)\\)이다. \\(u=0\\)에서 제한은 \\(v^4+v^3\\)이므로 차수는 3이다.",
    "choices": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("cartan-af",6,["c11.cartan.ch06"]);
