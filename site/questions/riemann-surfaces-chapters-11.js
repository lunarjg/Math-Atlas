// Original bilingual chapter battles for forster.
'use strict';
MA.challenge.registerTopic("rs11.forster.ch08",[
  {
    "id": "rs11.forster.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(w^3=z\\)의 정규화에서 원점 위의 분기지수는?",
    "why": "국소좌표 \\(w\\)에서 사영은 세제곱이다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs11.forster.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(w^2=z(z-1)\\)의 두 값을 \\(0\\)과 \\(1\\)을 모두 한 번 감싸는 양의 단순 폐곡선을 따라 해석적 연속하면 어떤 순열을 얻는가?",
    "why": "각 단순 영점에서 부호가 바뀌므로 두 번의 교환은 항등이다.",
    "choices": [
      "\\(\\mathrm{id}\\)",
      "\\((12)\\)",
      "경로에 따라 항등 또는 교환",
      "해석적 연속이 불가능하다"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs11.forster.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(w^2=z^4-1\\)의 매끄러운 콤팩트 정규화에서 무한대 위의 점은 몇 개인가?",
    "why": "\\(t=1/z, v=w/z^2\\)이면 \\(v^2=1-t^4\\)이고 \\(t=0\\)에서 두 단순근을 얻는다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs11.forster.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(w^2=z^5-1\\)의 콤팩트 정규화의 종수를 구하라. 답은 정수로 입력하라.",
    "why": "유한 분기점 5개와 무한대 1개로 Riemann–Hurwitz 공식은 \\(2g-2=-4+6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "rs11.forster.ch08.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정규화의 점 \\(P\\)에서 국소좌표 \\(t\\)와 기저 좌표 \\(z=2+t^4\\)가 주어진다. \\(dz\\)의 \\(P\\)에서의 영점 차수는? 답은 정수로 입력하라.",
    "why": "\\(dz=4t^3\\,dt\\)이고 \\(dt\\)는 국소좌표 미분이므로 영점 차수는 \\(3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "rs11.forster.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(w^6=z^4(z-1)^3\\)의 콤팩트 정규화에서 \\(z=0,1,\\infty\\) 위의 점 개수를 순서대로 고르라.",
    "why": "각 차수는 \\(4,3,-7\\)이며 국소 가지 수는 각각 6과의 최대공약수이다. 전체 피복은 지수들과 6의 최대공약수가 1이므로 연결이다.",
    "choices": [
      "1, 1, 1",
      "2, 3, 6",
      "4, 3, 1",
      "2, 3, 1"
    ],
    "answerIndex": 3
  },
  {
    "id": "rs11.forster.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "첨점 곡선 \\(w^3=z^5\\)의 정규화는 \\(z=t^3,\\ w=t^5\\)로 주어진다. 원점에서 이 곡선으로 가는 정칙 함수 싹 \\(z(s),w(s)\\)가 \\(\\operatorname{ord}_0 z=6\\), \\(\\operatorname{ord}_0 w=10\\)을 만족한다. 정규화로의 올림 \\(t(s)\\)에 대해 옳은 것은?",
    "why": "뚫린 근방에서는 \\(t=z^2/w\\)로 강제된다. 이 몫의 차수는 \\(12-10=2\\)이므로 원점까지 정칙하게 연장된다. 관계식 \\(w^3=z^5\\)으로부터 \\(t^3=z\\), \\(t^5=w\\)이므로 유일한 올림이고 원점에서 차수는 \\(2\\)이다.",
    "choices": [
      "올림은 존재하지 않는다.",
      "유일한 정칙 올림이 있고 차수는 \\(2\\)이다.",
      "서로 다른 두 정칙 올림이 있고 각각 차수는 \\(2\\)이다.",
      "유일한 정칙 올림이 있고 차수는 \\(1\\)이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "rs11.forster.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(w^4=z(z-1)\\)의 콤팩트 정규화에서 무한대 위의 두 점 중 \\(w^2/z\\)가 \\(1\\)로 접근하는 점을 \\(P\\)라 하자. \\(P\\)에서 \\(w^2/z-1\\)의 차수를 구하라. 답은 정수로 입력하라.",
    "why": "무한대 위의 각 점에서 분기지수는 \\(4/\\gcd(4,2)=2\\)이므로 \\(1/z\\)의 차수는 \\(2\\)이다. \\((w^2/z-1)(w^2/z+1)=-1/z\\)이며 \\(P\\)에서 둘째 인자는 영이 아니므로 첫째 인자의 차수는 \\(2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "rs11.forster.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소평면에서 \\(w^2=z^2\\)의 두 성분이 원점에서 만나므로 그 콤팩트 정규화는 연결이다.",
    "why": "두 성분 \\(w=z\\), \\(w=-z\\)은 정규화에서 분리되어 두 리만구면이 된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("forster",8,["rs11.forster.ch08"]);
MA.challenge.registerTopic("rs11.forster.ch14",[
  {
    "id": "rs11.forster.ch14.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결 콤팩트 리만곡면 위 정칙함수 공간의 복소 차원은?",
    "why": "최대절댓값 원리에 의해 상수만 존재한다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 1
  },
  {
    "id": "rs11.forster.ch14.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "리만구면에서 무한대에만 극을 허용하고 그 차수가 3 이하인 유리형 함수 공간의 기저는?",
    "why": "이 함수들은 차수 3 이하의 다항식이다.",
    "choices": [
      "\\(1,z,z^{-1}\\)",
      "\\(z,z^2,z^3\\)",
      "\\(1,z,z^2,z^3\\)",
      "\\(1,z^{-1},z^{-2},z^{-3}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "rs11.forster.ch14.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 콤팩트 리만곡면에서 서로 다른 두 점에 각각 단순극만 허용한다. 함수의 두 주부분 계수를 기록하는 선형사상의 핵은?",
    "why": "두 계수가 모두 0이면 모든 극이 제거되므로 상수이다.",
    "choices": [
      "\\(\\mathbb C\\)",
      "\\(0\\)",
      "\\(\\mathbb C^2\\)",
      "\\(\\mathbb C^3\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs11.forster.ch14.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "리만 구면의 유리형 함수 \\(f\\)는 \\(z=0\\)에서 단순영점, \\(z=1\\)에서 단순극을 갖고 다른 영점이나 극은 없다. \\(f(\\infty)=1\\)일 때 \\(f(2)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(z/(z-1)\\)이 같은 영점과 극을 갖는다. 이 함수로 \\(f\\)를 나눈 몫은 구면에서 어디서나 정칙이고 무한대에서 \\(1\\)이므로 상수 \\(1\\)이다. 따라서 \\(f(2)=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "rs11.forster.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 연결 리만곡면에서 유리형 함수 \\(f\\)가 세 점에서 각각 차수 2, 3, 4의 극을 갖고 다른 극은 없다. 영점 차수의 합은? 답은 정수로 입력하라.",
    "why": "주인자의 차수는 0이므로 영점 차수 합은 극 차수 합 9이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "rs11.forster.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "종수 1인 콤팩트 리만곡면에서 한 점에만 단순극을 갖는 비상수 유리형 함수가 존재하지 않는 이유는?",
    "why": "그 함수는 차수 1의 리만구면으로 가는 사상이 되어 쌍정칙이어야 하므로 종수가 모순된다.",
    "choices": [
      "모든 유리형 함수는 상수이다.",
      "리만구면으로 가는 차수 1의 사상은 쌍정칙이다.",
      "모든 극의 차수는 짝수이다.",
      "곡면에는 국소좌표가 없다."
    ],
    "answerIndex": 1
  },
  {
    "id": "rs11.forster.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트 연결 리만 곡면에서 차수 \\(d>0\\)인 유리형 함수 \\(f\\)를 잡는다. 유리형 함수 \\(f+1/f\\)의 차수는?",
    "why": "\\(f\\)의 극에서 \\(1/f\\)는 영점을 가지므로 원래 극은 그대로 남는다. \\(f\\)의 영점에서는 반대로 \\(1/f\\)가 같은 차수의 극을 만든다. 영점과 극의 차수 합은 각각 \\(d\\)이므로 총 극 차수는 \\(2d\\)이다.",
    "choices": [
      "\\(2d\\)",
      "\\(d\\)",
      "\\(0\\)",
      "\\(3d\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "rs11.forster.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "리만구면에서 \\(D=5[\\infty]-2[0]-[1]\\)이다. \\(L(D)\\)의 함수에 \\(f(2)=f(3)\\)을 추가로 요구할 때 복소 차원을 구하라. 답은 정수로 입력하라.",
    "why": "\\(f=z^2(z-1)q(z)\\), \\(\\deg q\\le2\\)이므로 처음 차원은 3이다. \\(q=1\\)에서 두 값이 4와 18로 달라 추가 선형 조건의 랭크는 1이다. 따라서 차원은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "rs11.forster.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "콤팩트성 대신 연결성과 유한 위상형만 가정해도 정칙함수 공간은 항상 유한차원이다.",
    "why": "복소평면은 연결이고 유한 위상형이지만 \\(1,z,z^2,\\ldots\\)가 선형독립이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("forster",14,["rs11.forster.ch14"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "rs11.forster.ch08.q01",
  "rs11.forster.ch08.q02",
  "rs11.forster.ch08.q03",
  "rs11.forster.ch08.q04",
  "rs11.forster.ch08.q05",
  "rs11.forster.ch08.q06",
  "rs11.forster.ch08.q07",
  "rs11.forster.ch08.q08",
  "rs11.forster.ch08.q09",
  "rs11.forster.ch14.q01",
  "rs11.forster.ch14.q02",
  "rs11.forster.ch14.q03",
  "rs11.forster.ch14.q04",
  "rs11.forster.ch14.q05",
  "rs11.forster.ch14.q06",
  "rs11.forster.ch14.q07",
  "rs11.forster.ch14.q08",
  "rs11.forster.ch14.q09"
] });
