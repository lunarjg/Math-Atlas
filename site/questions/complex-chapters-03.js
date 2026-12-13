// Original bilingual Ahlfors chapter battles: analytic mappings and elliptic functions.
'use strict';
MA.challenge.registerTopic("complex-ahlfors-01.ch03",[
  {
    "id": "complex-ahlfors-01.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "사상 \\(w=(z-1)/(z+1)\\)에 의한 오른쪽 반평면 \\(\\operatorname{Re}z>0\\)의 상은 무엇인가?",
    "why": "\\(|z+1|^2-|z-1|^2=4\\operatorname{Re}z>0\\)이므로 \\(|w|<1\\)이다. 역함수 \\(z=(1+w)/(1-w)\\)는 단위원판 전체를 오른쪽 반평면으로 보내므로 상은 단위원판 전체이다.",
    "choices": [
      "\\(|w|<1\\)",
      "\\(|w|>1\\)",
      "\\(\\operatorname{Im}w>0\\)",
      "\\(\\operatorname{Re}w>0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "complex-ahlfors-01.ch03.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "열린 부채꼴 \\(0<\\arg z<\\pi/6\\)을 상반평면 위로 일대일 등각사상하는 거듭제곱 함수 \\(f(z)=z^n\\)에서 양의 정수 \\(n\\)을 구하여라.",
    "why": "거듭제곱 사상은 편각을 \\(n\\)배 한다. 상반평면의 편각 범위는 \\((0,\\pi)\\)이므로 \\(n\\pi/6=\\pi\\)여야 한다. 따라서 \\(n=6\\)이며, 이 경우 편각 범위의 길이가 정확히 \\(\\pi\\)이므로 일대일이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "complex-ahlfors-01.ch03.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "역수 사상 \\(w=1/z\\)에 의한 원 \\(|z-2|=2\\)에서 원점만 제외한 집합의 상은 무엇인가?",
    "why": "원래 방정식은 \\(|z|^2=4\\operatorname{Re}z\\)이다. \\(z=1/w\\)를 대입하고 \\(|w|^2\\)를 곱하면 \\(1=4\\operatorname{Re}w\\)를 얻는다. 역변환도 가능하므로 상은 해당 직선 전체이다.",
    "choices": [
      "\\(\\operatorname{Re}w=1/2\\)",
      "\\(\\operatorname{Re}w=1/4\\)",
      "\\(\\operatorname{Im}w=1/4\\)",
      "\\(|w-1/4|=1/4\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "complex-ahlfors-01.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정칙함수 \\(f\\)가 영역 \\(D\\)의 모든 점에서 \\(f'(z)\\ne0\\)을 만족하면 \\(f\\)는 반드시 \\(D\\) 전체에서 일대일이다.",
    "why": "반례로 \\(D=\\mathbb C\\), \\(f(z)=e^z\\)를 취한다. 도함수는 어디서도 영이 아니지만 \\(f(z+2\\pi i)=f(z)\\)이다. 도함수가 영이 아니라는 조건은 국소적 일대일성을 보장할 뿐 전역적 일대일성을 보장하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "complex-ahlfors-01.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "띠 영역 \\(S=\\{z:0<\\operatorname{Im}z<\\pi\\}\\)에서 정의된 함수 중 \\(S\\)를 상반평면 위로 일대일 등각사상하는 것은 무엇인가?",
    "why": "\\(z=x+iy\\)이면 \\(e^z=e^xe^{iy}\\)이다. 절댓값은 모든 양의 실숫값을 취하고 편각은 \\((0,\\pi)\\) 전체를 정확히 한 번 돈다. \\(e^{2z}\\)는 상반평면 밖의 값도 취하며, 나머지 두 함수도 요구된 상을 갖지 않는다.",
    "choices": [
      "\\(e^{2z}\\)",
      "\\(iz\\)",
      "\\(e^z\\)",
      "\\(z^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "complex-ahlfors-01.ch03.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판의 정칙 자기동형사상 \\(f\\)가 \\(f(1/2)=0\\), \\(f(0)>0\\)을 만족한다. \\(f\\)의 식은 무엇인가? 여기서 두 번째 부등식은 \\(f(0)\\)이 양의 실수라는 뜻이다.",
    "why": "단위원판 자기동형사상의 표준형에 의해 \\(f(z)=\\lambda(z-1/2)/(1-z/2)\\), \\(|\\lambda|=1\\)이다. \\(f(0)=-\\lambda/2\\)가 양의 실수이려면 \\(\\lambda=-1\\)이어야 한다. 따라서 \\(f(z)=(1-2z)/(2-z)\\)이다.",
    "choices": [
      "\\((2z-1)/(2-z)\\)",
      "\\((1-2z)/(2+z)\\)",
      "\\((1-2z)/(2-z)\\)",
      "\\((2-z)/(1-2z)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "complex-ahlfors-01.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "확장복소평면의 뫼비우스 변환 중 집합 \\(\\{0,1,2,\\infty\\}\\)을 자기 자신으로 보내는 서로 다른 변환의 개수를 구하여라.",
    "why": "교차비 \\([0,1;2,\\infty]=2\\)이다. 네 점의 순열에 의해 얻을 수 있는 교차비는 일반적으로 여섯 값이지만, 이 경우 서로 다른 값은 \\(2,1/2,-1\\)의 세 개뿐이다. 따라서 24개 순열 중 원래 교차비를 보존하는 순열은 \\(24/3=8\\)개이다. 뫼비우스 변환은 서로 다른 세 점의 상으로 유일하게 결정되고 교차비를 보존하므로 각 순열은 정확히 하나의 변환에 대응한다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "complex-ahlfors-01.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "영역 \\(D=\\mathbb C\\setminus(( -\\infty,-1]\\cup[1,\\infty))\\)에서 \\(g(z)=(1+z)/(1-z)\\)라 하자. 양의 실수축에서 양의 값을 취하는 주가지 제곱근을 사용할 때, \\(D\\)를 단위원판 위로 일대일 등각사상하는 함수는 무엇인가?",
    "why": "뫼비우스 변환 \\(g\\)는 제거된 두 반직선을 음의 실수축과 원점 및 무한원점으로 보내므로 \\(D\\)를 \\(\\mathbb C\\setminus(-\\infty,0]\\) 위로 일대일 사상한다. 주가지 제곱근은 이 절단평면을 오른쪽 반평면 위로 일대일 사상한다. 마지막으로 \\(u\\mapsto(u-1)/(u+1)\\)을 적용하면 단위원판을 얻는다. 다른 보기들은 상반평면 또는 단위원판 밖의 영역으로 보내거나 정의역에서 극을 갖는다.",
    "choices": [
      "\\((\\sqrt{g(z)}-1)/(\\sqrt{g(z)}+1)\\)",
      "\\((\\sqrt{g(z)}+1)/(\\sqrt{g(z)}-1)\\)",
      "\\(i\\sqrt{g(z)}\\)",
      "\\((g(z)-1)/(g(z)+1)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "complex-ahlfors-01.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리함수 \\(f(z)=z^2+1/z\\)를 확장복소평면 사이의 정칙사상으로 생각하자. \\(f\\)가 국소적으로 일대일이 아닌 서로 다른 점의 개수를 구하여라. 극과 무한원점도 고려하여라.",
    "why": "유한한 영이 아닌 점에서는 \\(f'(z)=2z-1/z^2\\)이므로 임계점은 \\(2z^3=1\\)의 서로 다른 세 근이다. 원점은 단순극이므로 국소적으로 일대일이다. 무한원점에서는 국소좌표 \\(t=1/z\\)를 사용하면 \\(1/f(1/t)=t^2/(1+t^3)\\)이므로 국소차수가 2이다. 따라서 무한원점도 임계점이며 총 4개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("ahlfors",3,["complex-ahlfors-01.ch03"]);
MA.challenge.registerTopic("complex-ahlfors-01.ch07",[
  {
    "id": "complex-ahlfors-01.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "격자 \\(\\Lambda=2\\mathbb Z+3i\\mathbb Z\\)에 대하여 타원곡선 \\(\\mathbb C/\\Lambda\\) 위에서 \\(2z\\equiv0\\pmod{\\Lambda}\\)을 만족하는 서로 다른 점의 개수를 구하여라.",
    "why": "조건은 \\(2z\\in\\Lambda\\)와 동치이다. 따라서 \\(z=m+3ni/2\\)로 쓸 수 있다. 격자에 대한 동치류는 \\(m,n\\) 각각의 홀짝으로 결정되므로 서로 다른 점은 \\(2^2=4\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "complex-ahlfors-01.ch07.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "격자 \\(\\Lambda\\)에 대한 비상수 타원함수 \\(f\\)가 한 기본영역에서 서로 다른 두 극을 가지며 각각의 차수가 2와 3이다. 이 기본영역에서 영점의 중복도를 모두 더한 값은 무엇인가? 경계에는 영점과 극이 없다고 가정한다.",
    "why": "기본평행사변형의 경계를 따라 \\(f'/f\\)를 적분하면 주기성 때문에 마주 보는 변의 적분이 상쇄된다. 편각 원리에 의해 영점의 총중복도와 극의 총차수가 같으므로 답은 \\(2+3=5\\)이다.",
    "choices": [
      "2",
      "3",
      "5",
      "6"
    ],
    "answerIndex": 2
  },
  {
    "id": "complex-ahlfors-01.ch07.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "서로 실수배 관계가 아닌 두 주기를 갖는 전해석함수는 반드시 상수함수이다.",
    "why": "두 주기로 생성되는 닫힌 기본평행사변형은 콤팩트하므로 전해석함수는 그 위에서 유계이다. 주기성에 의해 같은 상계가 복소평면 전체에서 성립한다. 리우빌 정리에 의해 함수는 상수이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "complex-ahlfors-01.ch07.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "바이어슈트라스 함수 \\(\\wp\\)의 격자에 대한 타원함수 \\(f(z)=\\wp'(z)+2\\wp(z)\\)를 생각하자. 격자점에서 \\(f\\)의 극의 차수는 얼마인가?",
    "why": "격자점 0 근방에서 \\(\\wp(z)=z^{-2}+O(z^2)\\), \\(\\wp'(z)=-2z^{-3}+O(z)\\)이다. 따라서 \\(f(z)=-2z^{-3}+2z^{-2}+O(z)\\)이다. 가장 높은 음의 차수 항은 상쇄되지 않으므로 극의 차수는 3이다.",
    "choices": [
      "1",
      "2",
      "3",
      "5"
    ],
    "answerIndex": 2
  },
  {
    "id": "complex-ahlfors-01.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "격자 \\(\\Lambda\\)에 대한 타원함수 \\(f\\)가 기본영역에서 정확히 두 개의 단순극을 갖는다. 한 극에서의 유수가 \\(2+i\\)라면 다른 극에서의 유수는 무엇인가?",
    "why": "기본평행사변형 경계에서 \\(f\\)의 적분은 주기성에 의해 0이다. 유수 정리에 의해 기본영역 내 모든 유수의 합은 0이어야 한다. 따라서 두 번째 유수는 \\(-2-i\\)이다.",
    "choices": [
      "\\(2-i\\)",
      "\\(-2+i\\)",
      "\\(-2-i\\)",
      "\\(0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "complex-ahlfors-01.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "격자 \\(\\Lambda\\)에 대해, 복소 토러스 \\(\\mathbb C/\\Lambda\\) 위에서 원점 밖에는 정칙이고 원점에서는 극의 차수가 최대 3인 유리형 함수들이 이루는 복소 벡터공간의 차원은?",
    "why": "기본 평행사변형의 마주 보는 변을 따라 적분하면 상쇄되므로 유일하게 가능한 극의 유수는 0이다. 따라서 주부분에는 \\(z^{-3},z^{-2}\\) 항만 남는다. 이 항들을 \\(\\wp^\\prime,\\wp\\)의 선형결합으로 제거하면 상수만 남으므로 \\(1,\\wp,\\wp^\\prime\\)이 기저가 된다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "complex-ahlfors-01.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 토러스 \\(E=\\mathbb C/\\Lambda\\)에서 서로 다른 세 점 \\(0,a,b\\)를 생각하자. 영점이 정확히 \\(a,b\\)에서 각각 단순영점이고 극이 정확히 0에서 이중극인 타원함수가 존재할 필요충분조건은 무엇인가?",
    "why": "타원함수의 영점과 극의 위치에 관한 합동식에 의해 필요조건은 \\(a+b\\equiv0\\pmod{\\Lambda}\\)이다. 역으로 이 조건이 성립하면 \\(b=-a\\)이다. 함수 \\(f(z)=\\wp(z)-\\wp(a)\\)는 0에서 이중극을 갖고 짝함수이므로 \\(a,-a\\)에서 영점을 갖는다. 두 점이 서로 다르고 영점의 총중복도가 2이므로 각각 단순영점이다. 따라서 조건은 충분하기도 하다.",
    "choices": [
      "\\(a+b\\equiv0\\pmod{\\Lambda}\\)",
      "\\(2a\\equiv2b\\pmod{\\Lambda}\\)",
      "\\(a-b\\equiv0\\pmod{\\Lambda}\\)",
      "추가 조건 없이 항상 존재한다."
    ],
    "answerIndex": 0
  },
  {
    "id": "complex-ahlfors-01.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "격자 \\(\\Lambda\\)에 대한 바이어슈트라스 함수의 원점 전개가 \\(\\wp(z)=z^{-2}+\\alpha z^2+\\beta z^4+O(z^6)\\)이고 \\(\\alpha\\ne0\\)이라고 하자. \\(F(z)=(\\wp^\\prime(z))^2-4\\wp(z)^3+c\\wp(z)\\)가 모든 격자점에서 정칙하게 연장되려면 \\(c\\)는 무엇이어야 하는가?",
    "why": "\\((\\wp^\\prime)^2=4z^{-6}-8\\alpha z^{-2}-16\\beta+O(z^2)\\), \\(4\\wp^3=4z^{-6}+12\\alpha z^{-2}+12\\beta+O(z^2)\\)이다. \\(F\\)의 유일하게 남을 수 있는 음의 차수 항은 \\((c-20\\alpha)z^{-2}\\)이다. 따라서 \\(c=20\\alpha\\)일 때 그리고 그때에만 모든 격자점에서 특이점이 제거된다.",
    "choices": [
      "\\(0\\)",
      "\\(10\\alpha\\)",
      "\\(20\\alpha\\)",
      "\\(40\\alpha\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "complex-ahlfors-01.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "격자 \\(\\Lambda\\)에 대한 바이어슈트라스 함수 \\(\\wp\\)의 서로 다른 세 유한 분기값을 \\(e_1,e_2,e_3\\)라 하자. \\(e_1,e_2,e_3\\)와 다른 복소수 \\(c\\)에 대하여 타원함수 \\(F(z)=\\wp'(z)/(\\wp(z)-c)^2\\)가 복소 토러스 \\(\\mathbb C/\\Lambda\\)에서 갖는 서로 다른 영점의 개수를 구하여라. 제거 가능한 특이점은 연장한 뒤 계산한다.",
    "why": "\\(\\wp(z)=c\\)의 해는 분기점이 아닌 서로 다른 두 점이다. 그곳에서 \\(\\wp'\\ne0\\)이므로 각각 이중극을 얻는다. 세 영이 아닌 반주기점에서는 \\(\\wp'\\)가 단순영점을 가지며 분모는 영이 아니다. 또한 0 근방에서 \\(\\wp'\\sim-2z^{-3}\\), \\((\\wp-c)^2\\sim z^{-4}\\)이므로 \\(F(z)\\sim-2z\\)이다. 따라서 0도 연장 후 단순영점이다. 총 극 차수는 4이고 이미 서로 다른 단순영점 네 개를 찾았으므로 다른 영점은 없다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("ahlfors",7,["complex-ahlfors-01.ch07"]);
