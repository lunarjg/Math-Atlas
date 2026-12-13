// Original bilingual chapter battles for ahlfors.
'use strict';
MA.challenge.registerTopic("complex-ahlfors-02.ch01",[
  {
    "id": "complex-ahlfors-02.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(|z-1|=|z+3|\\)인 점들의 자취는?",
    "why": "두 실수점의 수직이등분선이므로 \\(\\operatorname{Re}  z=-1\\)이다.",
    "choices": [
      "\\(\\operatorname{Re}  z=1\\)",
      "\\(\\operatorname{Re}  z=-1\\)",
      "\\(\\operatorname{Im}  z=-1\\)",
      "\\(|z|=2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "complex-ahlfors-02.ch01.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(z=1+i\\)일 때 z를 원점 중심으로 반시계 방향 90도 회전한 결과는?",
    "why": "i를 곱하면 \\(-1+i\\)이다.",
    "choices": [
      "\\(1-i\\)",
      "\\(-1-i\\)",
      "\\(-1+i\\)",
      "\\(1+i\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "complex-ahlfors-02.ch01.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(z^6=1\\)의 근 중 실수부가 양수인 근의 개수는? 답은 정수로 입력하라.",
    "why": "편각이 0, \\(\\pi /3\\), \\(5\\pi /3\\)인 세 근이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "complex-ahlfors-02.ch01.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(|z|=2\\)이고 \\(z+\\bar z=2\\)일 때 \\(|\\operatorname{Im}z|\\)는?",
    "why": "실수부는 1이고 허수부의 제곱은 \\(4-1=3\\)이다.",
    "choices": [
      "\\(\\sqrt{3}\\)",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 0
  },
  {
    "id": "complex-ahlfors-02.ch01.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 복소수 \\(z\\)에 대해 \\(z\\bar z=|z|^2\\)이다.",
    "why": "\\(z=x+iy\\)로 쓰면 \\(z\\bar z=(x+iy)(x-iy)=x^2+y^2=|z|^2\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "complex-ahlfors-02.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(|z-1|=2|z+1|\\)인 자취의 중심과 반지름은?",
    "why": "\\(z=x+iy\\)로 놓고 제곱하면 \\(3x^2+10x+3y^2+3=0\\)이다. 완전제곱으로 중심 \\(-5/3\\), 반지름 \\(4/3\\)을 얻는다.",
    "choices": [
      "\\(5/3\\), \\(4/3\\)",
      "\\(-5/3\\), \\(2/3\\)",
      "-1, 2",
      "\\(-5/3\\), \\(4/3\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "complex-ahlfors-02.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "서로 다른 세 단위원 위의 점 a,b,c가 \\(a+b+c=0\\)을 만족한다. 반드시 성립하는 것은?",
    "why": "\\(|a+b|^2=1\\)이므로 \\(\\operatorname{Re} (a\\bar b)=-1/2\\)이다. 다른 쌍에도 같으므로 세 점은 정삼각형을 이룬다.",
    "choices": [
      "세 점 중 하나는 1이다.",
      "세 점은 정삼각형을 이룬다.",
      "두 점은 서로 대척점이다.",
      "\\(abc=1\\)이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "complex-ahlfors-02.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소수 \\(z\\)가 \\(1/z=\\bar z\\)와 \\(z+2\\bar z=1+2i\\)를 동시에 만족하는 경우의 수를 정수로 입력하라.",
    "why": "두 번째 식의 실수부와 허수부를 비교하면 \\(z=1/3-2i\\)만 가능하다. 그러나 첫 번째 식은 \\(|z|=1\\)과 동치이고, 이 후보의 절댓값은 2보다 크므로 해가 없다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "complex-ahlfors-02.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(|a|=|b|=1\\)이고 \\(a+b=1\\)일 때 \\(|a-b|^2\\)의 값을 정수로 입력하라.",
    "why": "평행사변형 법칙에 의해 \\(|a-b|^2=2|a|^2+2|b|^2-|a+b|^2=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("ahlfors",1,["complex-ahlfors-02.ch01"]);
MA.challenge.registerTopic("complex-ahlfors-02.ch08",[
  {
    "id": "complex-ahlfors-02.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "원점 근방의 함수요소 \\(f(z)=1/(1-z)\\)를 양의 실축을 따라 \\(z=1/2\\)까지 연속했을 때 값은?",
    "why": "유리함수 자체가 경로 근방에서 정칙이므로 값은 2이다.",
    "choices": [
      "0",
      "1",
      "2",
      "-2"
    ],
    "answerIndex": 2
  },
  {
    "id": "complex-ahlfors-02.ch08.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(z=1\\)에서 값이 0인 로그 함수요소를 단위원을 따라 반시계 방향으로 두 바퀴 연속하면 값은?",
    "why": "도함수 \\(1/z\\)의 경로적분은 \\(4\\pi i\\)이다.",
    "choices": [
      "\\(4\\pi i\\)",
      "\\(2\\pi i\\)",
      "0",
      "\\(-4\\pi i\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "complex-ahlfors-02.ch08.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "원점에서 \\(\\sin z/z\\)의 제거가능 특이점을 메워 얻은 함수요소를 양의 실축을 따라 \\(z=\\pi\\)로 해석적 연속한다. 도착점에서의 함수값을 정수로 입력하라.",
    "why": "원점에서 값 1로 메우면 전해석함수가 된다. 따라서 도착점에서는 같은 식을 써서 \\(\\sin\\pi/\\pi=0\\)이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "complex-ahlfors-02.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 열린집합 D에서 두 정칙함수가 D의 한 점 근방에서 일치한다. 반드시 성립하는 것은?",
    "why": "항등정리에 의해 D 전체에서 일치한다.",
    "choices": [
      "D가 단일연결일 때만 일치한다.",
      "D 전체에서 일치한다.",
      "도함수만 일치한다.",
      "D가 유계일 때만 일치한다."
    ],
    "answerIndex": 1
  },
  {
    "id": "complex-ahlfors-02.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "함수요소 \\(1/z\\)는 복소평면에서 원점을 피하는 모든 경로를 따라 해석적으로 연속할 수 있다.",
    "why": "원점을 제외한 평면 전체에서 단일값 정칙함수이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "complex-ahlfors-02.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "D가 단일연결 영역이고 한 정칙 함수요소가 D 안의 기점에서 출발하는 모든 경로를 따라 해석적으로 연속 가능하다. 어떤 결론이 보장되는가?",
    "why": "모노드로미 정리에 의해 경로에 무관한 단일값 정칙함수가 D에 존재한다.",
    "choices": [
      "연속 결과는 반드시 상수이다.",
      "연속 결과는 반드시 전해석함수이다.",
      "D 위의 단일값 정칙함수로 확장된다.",
      "모든 경계점에서도 정칙이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "complex-ahlfors-02.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(z=1\\)에서 \\(f(1)=1\\)인 제곱근 함수요소 \\(f^2=z\\)를 양의 실축의 선분을 따라 \\(z=0\\)까지 해석적 연속하려 한다. 다음 중 옳은 것은?",
    "why": "끝점에서 정칙 함수요소가 존재한다면 항등정리로 그 제곱이 그곳에서 \\(z\\)와 일치한다. 정칙함수의 제곱은 짝수 차수의 영점만 가지므로 원점의 단순영점과 모순된다.",
    "choices": [
      "끝점에서 값 1인 정칙 함수요소를 얻는다.",
      "끝점에서 값 0인 정칙 함수요소를 얻는다.",
      "끝점까지는 정칙 함수요소로 연속할 수 없다.",
      "끝점에서 단순극이 생긴다."
    ],
    "answerIndex": 2
  },
  {
    "id": "complex-ahlfors-02.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "국소 로그 함수요소 \\(f=\\log((z-1)^3/(z+1)^2)\\)를 1 주위 감김수 2, -1 주위 감김수 -1인 폐곡선을 따라 연속한다. 변화량을 \\(2\\pi i\\)로 나눈 값은? 답은 정수로 입력하라.",
    "why": "로그 미분은 \\(3/(z-1)-2/(z+1)\\)이므로 정규화된 적분은 \\(3\\cdot 2-2\\cdot (-1)=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "complex-ahlfors-02.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f^{12}=(z-1)^4(z+1)^6\\)을 만족하는 국소 정칙 함수요소를 두 제외점 1,-1을 피하는 모든 폐곡선을 따라 연속한다. 한 기점에서 얻을 수 있는 서로 다른 함수요소의 개수는? 답은 정수로 입력하라.",
    "why": "두 점 주위의 연속은 12차 단위근의 지수에 각각 4와 6을 더한다. 생성 부분군은 2의 배수로 이루어져 크기가 \\(12/\\gcd(12,4,6)=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("ahlfors",8,["complex-ahlfors-02.ch08"]);
