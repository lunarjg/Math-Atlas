// Original bilingual chapter battles for narasimhan.
'use strict';
MA.challenge.registerTopic("cx14.narasimhan.ch02",[
  {
    "id": "cx14.narasimhan.ch02.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 정칙함수 \\(f,g\\)가 원점 근방에서 정의되어 있다. 두 함수가 원점에서 같은 정칙 함수요소를 나타낸다고 결론 내리기에 충분한 조건은?",
    "why": "서로 다른 점 \\(1/n\\)들이 공통 정의역 내부의 원점으로 모이므로 \\(f-g\\)에 항등정리를 적용한다. 원점에서의 값이나 유한 개의 도함수만 같다고 해서 같은 함수요소인 것은 아니다.",
    "choices": [
      "\\(f(0)=g(0)\\)",
      "\\(f^\\prime(0)=g^\\prime(0)\\)",
      "충분히 큰 모든 \\(n\\)에 대해 \\(f(1/n)=g(1/n)\\)",
      "충분히 작은 모든 실수 \\(x\\)에 대해 \\(|f(x)|=|g(x)|\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx14.narasimhan.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "덮개 \\(p(w)=w^5\\) (정의역과 공역은 \\(\\mathbb C^*\\))에서 양의 방향으로 원점을 두 번 도는 \\(z=1\\)을 기점으로 한 루프를 \\(w=1\\)에서 올리면 끝점은?",
    "why": "편각의 변화량을 5로 나누면 \\(4\\pi/5\\)이다.",
    "choices": [
      "\\(1\\)",
      "\\(e^{4\\pi i/5}\\)",
      "\\(e^{2\\pi i/5}\\)",
      "\\(-1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx14.narasimhan.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(p(w)=e^w\\)의 섬유 \\(p^{-1}(1)\\) 중 \\(|\\operatorname{Im}w|<7\\pi\\)인 점은 몇 개인가? 정수로 입력하라.",
    "why": "\\(w=2\\pi ik\\)이고 \\(k=-3,\\ldots,3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "cx14.narasimhan.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판에서 \\(1/(z-2)\\)의 원시함수의 함수요소을 모든 경로를 따라 해석적 연속한다. 어떤 결론이 성립하는가?",
    "why": "원판은 단일연결이고 피적분함수는 정칙이므로 전역 원시함수가 존재한다.",
    "choices": [
      "전역 단일값 원시함수가 된다.",
      "원점에서 반드시 분기한다.",
      "모든 루프에서 값이 변한다.",
      "원판의 경계에서만 해석적 연속이 가능하다."
    ],
    "answerIndex": 0
  },
  {
    "id": "cx14.narasimhan.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원점 근방의 정칙 함수요소 \\(f(z)=1/(z^2+4)\\)를 \\(-3+2i\\)까지 극점을 피하여 해석적 연속한다. 새 중심 \\(-3+2i\\)에서 Taylor 급수의 수렴반경을 정수로 입력하라.",
    "why": "유리함수이므로 연속 후에도 식은 같다. 새 중심에서 극점 \\(2i,-2i\\)까지의 거리는 각각 3과 5이고, 더 가까운 극점에서 정칙 연장은 불가능하므로 반경은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx14.narasimhan.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(z=2\\) 근방에서 선택한 로그 가지들로 \\(h(z)=z\\log z-2\\log(z-1)\\)의 정칙 함수요소를 정한다. \\(0,1\\)을 각각 양의 방향으로 한 번 감는 루프를 따라 연속한 뒤, \\(z=2\\)에서의 값과 함수요소는 어떻게 되는가?",
    "why": "두 로그는 각각 \\(2\\pi i\\)만큼 증가하므로 새 함수요소에서 원래 함수요소를 빼면 \\(2\\pi i(z-2)\\)이다. 이 차는 \\(z=2\\)에서 0이지만 그 근방에서 항등적으로 0은 아니다.",
    "choices": [
      "값과 함수요소가 모두 그대로다.",
      "값은 변하지만 함수요소는 그대로다.",
      "값과 함수요소가 모두 변한다.",
      "값은 그대로지만 함수요소는 변한다."
    ],
    "answerIndex": 3
  },
  {
    "id": "cx14.narasimhan.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(D=\\mathbb C\\setminus\\{0,1\\}\\)에서 \\(H(z)=z^2(z-1)^2e^z\\)라 하자. \\(D\\) 전체에 존재하는 정칙근에 관한 설명 중 옳은 것은?",
    "why": "\\(z(z-1)e^{z/2}\\)는 정칙 제곱근이다. \\(0\\)만 한 번 감는 작은 원에서 \\(H\\)의 감김수는 2인데, 정칙 네제곱근이 있다면 이 감김수가 4의 배수여야 한다. 따라서 정칙 네제곱근은 없다.",
    "choices": [
      "정칙 제곱근과 정칙 네제곱근이 모두 존재한다.",
      "정칙 제곱근은 존재하지만 정칙 네제곱근은 존재하지 않는다.",
      "정칙 네제곱근은 존재하지만 정칙 제곱근은 존재하지 않는다.",
      "정칙 제곱근과 정칙 네제곱근이 모두 존재하지 않는다."
    ],
    "answerIndex": 1
  },
  {
    "id": "cx14.narasimhan.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "해석적 곡선 \\(X=\\{(z,w)\\in(\\mathbb C^*)^2:w^6=z^4\\}\\)에서 사영 \\((z,w)\\mapsto z\\)는 6겹 덮개이다. \\(X\\)의 연결 성분 개수를 정수로 입력하라.",
    "why": "원점을 한 번 감는 루프는 한 섬유의 지표 \\(k\\)를 \\(k+4\\pmod6\\)으로 보낸다. 이 순열의 궤도는 \\(\\{0,2,4\\}\\), \\(\\{1,3,5\\}\\)이며, 경로 올림에 의해 덮개의 연결 성분과 섬유 위 모노드로미 궤도가 일대일 대응하므로 답은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "cx14.narasimhan.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 영역에서 한 정칙 함수요소이 모든 경로를 따라 연속 가능하고 모든 기점을 기준으로 한 루프에서 원래 싹으로 돌아온다면, 영역이 단일연결이 아니어도 전역 단일값 정칙함수를 정의한다.",
    "why": "두 경로를 하나와 다른 하나의 역경로로 이어 만든 루프의 작용이 자명하므로 끝점의 싹이 일치한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("narasimhan",2,["cx14.narasimhan.ch02"]);
MA.challenge.registerTopic("cx14.narasimhan.ch04",[
  {
    "id": "cx14.narasimhan.ch04.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=e^{1/z}\\)의 원점 특이점 종류와 \\(\\mathbb C^*\\)에서 생략하는 유한 값은?",
    "why": "Laurent 전개에 음의 차수 항이 무한히 많고 지수함수는 0이 되지 않는다. 각 비영 값의 비영 로그값을 \\(1/z\\)로 택하면 그 값을 얻는다.",
    "choices": [
      "제거가능, 0",
      "극점, 1",
      "본질적, 0",
      "본질적, 1"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx14.narasimhan.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "비상수 전해석함수 \\(f\\)가 \\(2\\)와 \\(3\\)을 모두 생략한다고 가정한다. 어떤 결론이 옳은가?",
    "why": "소 Picard 정리에 의해 비상수 전해석함수는 유한 복소값을 최대 하나만 생략한다.",
    "choices": [
      "그런 함수는 없다.",
      "반드시 다항식이다.",
      "반드시 주기함수이다.",
      "그런 함수는 유계일 때만 존재한다."
    ],
    "answerIndex": 0
  },
  {
    "id": "cx14.narasimhan.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=1/(z^3(1-z))\\)의 원점 극점 차수는? 정수로 입력하라.",
    "why": "\\(z^3f(z)\\)는 원점에서 정칙이고 값이 1이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "cx14.narasimhan.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=\\cot(1/z)\\)를 \\(z\\ne0\\)에서 그 극점을 제외하고 정의한다. 원점은 어떤 종류의 특이점인가?",
    "why": "\\(z=1/(k\\pi)\\), \\(k\\in\\mathbb Z\\setminus\\{0\\}\\)에서 극점이 생기며 이 점들은 0으로 모인다. 따라서 원점에서 \\(f\\)가 뚫린 근방 전체에 걸쳐 정칙하지 않아 고립 특이점이 아니다.",
    "choices": [
      "단순극점",
      "제거가능 특이점",
      "고립 본질적 특이점",
      "고립되지 않은 특이점"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx14.narasimhan.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(z\\ne0\\)에서 \\(f(z)=(e^{3z}-1-3z)/z^2\\)라 하자. 제거가능 특이점을 메워 정칙으로 연장한 뒤 \\(2f(0)\\)의 값을 정수로 입력하라.",
    "why": "\\(e^{3z}=1+3z+(9/2)z^2+O(z^3)\\)이므로 \\(f(0)=9/2\\)이다. 따라서 \\(2f(0)=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "cx14.narasimhan.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "뚫린 원판에서 정칙인 \\(f\\)가 0과 1을 모두 생략하고 원점 근방에서 유계가 아니다. 원점은 어떤 특이점인가?",
    "why": "대 Picard 정리가 본질적 특이점을 배제하고, 비유계성이 제거가능 특이점을 배제한다.",
    "choices": [
      "제거가능",
      "본질적",
      "고립되지 않음",
      "극점"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx14.narasimhan.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=1/(e^{1/z}-1)\\)를 \\(z\\ne0\\)에서 유리형 함수로 보고, 극점에서의 값은 \\(\\infty\\)로 센다. 각 뚫린 원판 \\(0<|z|<r\\)에서 \\(f\\)가 취하지 않는 리만 구면의 값은 정확히 어느 것인가?",
    "why": "모든 비영 복소값 \\(a=e^L\\)은 \\(z=1/(L+2\\pi i k)\\)에서 \\(e^{1/z}\\)의 값이 되며, 이 원상들은 0으로 모인다. 따라서 \\(e^{1/z}\\)가 취하는 값의 집합은 \\(\\mathbb C^*\\)이다. 구면의 Möbius 사상 \\(w\\mapsto 1/(w-1)\\)은 빠진 두 값 \\(0,\\infty\\)를 각각 \\(-1,0\\)으로 보낸다.",
    "choices": [
      "\\(0\\)만",
      "\\(-1,\\infty\\)",
      "\\(-1,0\\)",
      "\\(0,\\infty\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx14.narasimhan.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=\\exp(1/z)\\)에 대해 \\(g(z)=f(z)^2-3f(z)+2\\)라 하자. 임의의 충분히 작은 뚫린 원판에서 \\(g\\)가 생략하는 유한 복소값은 몇 개인가? 정수로 입력하라.",
    "why": "모든 \\(a\\)에 대해 \\(w^2-3w+2-a=0\\)의 두 근의 합은 3이므로 적어도 하나는 비영이다. 그 근은 임의의 작은 뚫린 원판에서 \\(f\\)가 취한다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "cx14.narasimhan.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f\\)가 원점에서 본질적 특이점을 갖는 뚫린 원판의 정칙함수라 하자. 충분히 작은 뚫린 원판에서 \\(|f(z)|\\)가 양의 상수 이상으로 유지될 수 있다.",
    "why": "그렇다면 \\(1/f\\)는 작은 뚫린 원판에서 유계 정칙함수이므로 원점까지 정칙으로 연장된다. 원점에서 연장값이 영이 아니면 \\(f\\)도 정칙으로 연장되고, 영이면 \\(f\\)는 극점을 갖는다. 둘 다 가정에 모순된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("narasimhan",4,["cx14.narasimhan.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx14.narasimhan.ch02.q01",
  "cx14.narasimhan.ch02.q02",
  "cx14.narasimhan.ch02.q03",
  "cx14.narasimhan.ch02.q04",
  "cx14.narasimhan.ch02.q05",
  "cx14.narasimhan.ch02.q06",
  "cx14.narasimhan.ch02.q07",
  "cx14.narasimhan.ch02.q08",
  "cx14.narasimhan.ch02.q09",
  "cx14.narasimhan.ch04.q01",
  "cx14.narasimhan.ch04.q02",
  "cx14.narasimhan.ch04.q03",
  "cx14.narasimhan.ch04.q04",
  "cx14.narasimhan.ch04.q05",
  "cx14.narasimhan.ch04.q06",
  "cx14.narasimhan.ch04.q07",
  "cx14.narasimhan.ch04.q08",
  "cx14.narasimhan.ch04.q09"
] });
