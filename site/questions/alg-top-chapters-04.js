// Original bilingual Lee chapter battles: Van Kampen and covering maps.
'use strict';
MA.challenge.registerTopic("alg-top-lee-02.ch10",[
  {
    "id": "alg-top-lee-02.ch10.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "경로연결 열린집합 U,V가 X를 덮고 교집합이 비어 있지 않은 축약가능 공간이다. 두 집합의 기본군이 각각 정수군이면 X의 기본군은?",
    "why": "교집합의 기본군이 자명하므로 자유곱이다.",
    "choices": [
      "\\(\\mathbb Z^2\\)",
      "\\(F_2\\)",
      "\\(\\mathbb Z\\)",
      "자명군"
    ],
    "answerIndex": 1
  },
  {
    "id": "alg-top-lee-02.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원 \\(S^1\\)에 차수 5인 사상으로 원판을 붙인다. 기본군은?",
    "why": "붙임 관계는 \\(a^5=1\\)이다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(F_5\\)",
      "\\(\\mathbb Z/5\\mathbb Z\\)",
      "자명군"
    ],
    "answerIndex": 2
  },
  {
    "id": "alg-top-lee-02.ch10.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "경로 연결인 교집합을 갖는 두 열린집합에 Van Kampen 정리를 적용했더니 \\(\\pi_1(X)=\\langle a,b\\mid a=b^2\\rangle\\)를 얻었다. 이 군을 \\(b\\)가 생성하는 무한 순환군으로 보고, \\(a\\)가 생성하는 부분군의 지수를 정수로 입력하라.",
    "why": "관계 \\(a=b^2\\)로 \\(a\\)를 제거하면 \\(b\\)에는 아무 관계도 남지 않는다. 따라서 \\(a\\)가 생성하는 부분군은 \\(2\\mathbb Z\\subset\\mathbb Z\\)에 대응하며 지수는 2다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "alg-top-lee-02.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "서로 다른 두 점 \\(p,q\\in S^1\\)에 대해 \\(U=S^1\\setminus\\{p\\}\\), \\(V=S^1\\setminus\\{q\\}\\)라 하자. 교집합의 경로 연결성을 가정하는 표준 Van Kampen 정리를 이 덮개에 바로 적용할 수 없는 이유는 무엇인가?",
    "why": "두 점을 모두 제거한 교집합은 두 호로 나뉜다.",
    "choices": [
      "교집합이 경로연결이 아니다.",
      "U가 열린집합이 아니다.",
      "V가 경로연결이 아니다.",
      "합집합이 원이 아니다."
    ],
    "answerIndex": 0
  },
  {
    "id": "alg-top-lee-02.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "공간 \\(X\\)가 경로 연결인 두 열린집합 \\(U,V\\)로 덮이고 \\(U\\cap V\\)는 비어 있지 않으며 경로 연결이다. \\(V\\)가 단일 연결이면, 공통 기점에서 포함사상이 유도하는 \\(\\pi_1(U)\\to\\pi_1(X)\\)는 전사다.",
    "why": "Van Kampen 정리에 의해 \\(\\pi_1(X)\\)는 \\(\\pi_1(U)\\)와 \\(\\pi_1(V)\\)의 상으로 생성된다. \\(\\pi_1(V)\\)가 자명하므로 \\(\\pi_1(U)\\)의 상만으로 전체 군이 생성된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "alg-top-lee-02.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 원의 쐐기합에 붙임 단어 \\(aba^{-1}b^{-2}\\)와 \\(a\\)를 갖는 두 원판을 붙인다. 기본군은?",
    "why": "두 번째 관계로 a=1이고 첫 관계는 b=b²가 되어 b=1이다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(F_2\\)",
      "자명군"
    ],
    "answerIndex": 3
  },
  {
    "id": "alg-top-lee-02.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "경로연결 열린 덮개 U,V의 기본군은 각각 차수 6, 10인 순환군이다. 교집합은 경로연결이며 기본군은 정수군이고, 공통 기점에서 두 포함사상은 그 생성자를 양쪽 순환군의 생성자로 보낸다. 합집합 기본군의 원소 수는? 답은 정수로 입력하라.",
    "why": "두 생성자가 동일시되므로 그 차수는 최대공약수 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "alg-top-lee-02.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 원의 쐐기합에 단어 \\(a^2,b^3,aba^{-1}b^{-1}\\)를 따라 각각 원판을 붙인다. 기본군은?",
    "why": "교환 관계로 두 순환군의 직접곱이 되고, 차수가 서로소이므로 차수 6인 순환군이다.",
    "choices": [
      "\\(S_3\\)",
      "\\(\\mathbb Z/6\\mathbb Z\\)",
      "\\(\\mathbb Z/3\\mathbb Z\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "alg-top-lee-02.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 원의 쐐기합에 단어 \\(a^2,b^2,(ab)^2\\)를 따라 원판을 붙인다. 기본군의 원소 수는? 답은 정수로 입력하라.",
    "why": "두 생성자는 자기 역원이고 (ab)²=1에서 ab=ba이다. 따라서 원소는 최대 4개이며 두 독립적인 차수 2 생성자를 갖는 직접곱으로 전사하므로 정확히 4개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("lee-top",10,["alg-top-lee-02.ch10"]);
MA.challenge.registerTopic("alg-top-lee-02.ch11",[
  {
    "id": "alg-top-lee-02.ch11.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "덮개사상 \\(p(z)=z^4\\) (단위원 위)에서 1에서 시작하는 올림을 생각한다. 밑공간 경로가 \\(e^{2\\pi it}\\), \\(0\\le t\\le1\\)이면 올림의 끝점은?",
    "why": "올림은 \\(e^{\\pi it/2}\\)이다.",
    "choices": [
      "\\(1\\)",
      "\\(-1\\)",
      "\\(i\\)",
      "\\(-i\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "alg-top-lee-02.ch11.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 덮개에서 밑공간의 한 점 위에 원소가 7개 있다. 밑공간은 경로연결이다. 다른 점 위의 원소 수는?",
    "why": "경로 올림과 역경로 올림이 두 올 사이의 전단사를 준다.",
    "choices": [
      "7",
      "1",
      "0",
      "점에 따라 다름"
    ],
    "answerIndex": 0
  },
  {
    "id": "alg-top-lee-02.ch11.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "6개의 점을 갖는 올 위에서 한 루프의 모노드로미가 순환 (1 2 3)(4 5)(6)이다. 모든 시작점에서 닫힌 올림을 얻기 위한 최소 양의 반복 횟수는? 답은 정수로 입력하라.",
    "why": "순열의 차수는 순환 길이 3,2,1의 최소공배수 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "alg-top-lee-02.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수직선에서 원으로 가는 덮개 \\(p(t)=e^{2\\pi it}\\)의 덱 변환은 어느 것인가?",
    "why": "정수 평행이동은 p를 보존하는 자기위상동형이다. 나머지는 p를 보존하지 않는다.",
    "choices": [
      "\\(t\\mapsto -t\\)",
      "\\(t\\mapsto t+2\\)",
      "\\(t\\mapsto 2t\\)",
      "\\(t\\mapsto t+1/2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "alg-top-lee-02.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "경로연결 덮개공간의 덱 변환이 한 점을 고정하면 항등사상이다.",
    "why": "고정점에서 시작하는 임의의 경로와 그 덱 변환상은 같은 경로의 올림이므로 올림의 유일성에 의해 일치한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "alg-top-lee-02.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 원의 쐐기합의 3겹 덮개를 생성자 a,b의 올 위 순열로 지정한다. 어느 쌍이 연결이지만 정칙이 아닌 덮개를 주는가?",
    "why": "앞 두 작용은 추이적이지 않다. 세 번째는 순환군의 정칙 작용이다. 마지막은 \\(S_3\\)의 추이적 작용이며 점 안정자가 정규부분군이 아니다.",
    "choices": [
      "\\(((1\\,2),\\mathrm{id})\\)",
      "\\((\\mathrm{id},\\mathrm{id})\\)",
      "\\(((1\\,2\\,3),\\mathrm{id})\\)",
      "\\(((1\\,2\\,3),(1\\,2))\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "alg-top-lee-02.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 원의 쐐기합의 연결 4겹 덮개가 있다. 덮개 그래프의 기본군의 자유 생성자 수는? 답은 정수로 입력하라.",
    "why": "꼭짓점 4개, 변 8개이므로 생성나무를 축약하면 8−4+1=5개의 원이 남는다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "alg-top-lee-02.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원에서 원으로 가는 차수 6 덮개 p와 차수 4 사상 f가 모두 1을 1로 보낸다. f의 올림 가능성과 그 이유로 옳은 것은?",
    "why": "올림 판정 정리는 유도 기본군의 상이 덮개 부분군에 포함될 것을 요구한다. 여기서는 4가 6의 배수가 아니다.",
    "choices": [
      "가능: 두 차수가 짝수이다.",
      "가능: 4가 6보다 작다.",
      "불가능: 4Z가 6Z에 포함되지 않는다.",
      "불가능: f가 전사이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "alg-top-lee-02.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 원의 쐐기합의 연결 6겹 덮개가 정칙이고 덱 변환군이 \\(S_3\\)와 동형이다. 이 덮개와 밑공간 사이에 있는 연결 3겹 중간 덮개의 수는? 밑공간 위의 동형이 아니라 고정된 덮개의 부분군 대응으로 구별한다. 답은 정수로 입력하라.",
    "why": "중간 덮개는 \\(S_3\\)의 지수 3 부분군, 즉 차수 2 부분군에 대응한다. 세 전치가 각각 하나를 생성한다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("lee-top",11,["alg-top-lee-02.ch11"]);
