// Original bilingual chapter battles for fulton-curves.
'use strict';
MA.challenge.registerTopic("ag02.fulton.ch06",[
  {
    "id": "ag02.fulton.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "대수적으로 닫힌 표수 0인 체 \\(k\\) 위에서 \\(\\mathbb A^1_k\\to\\mathbb P^1_k\\), \\(x\\mapsto[1:x]\\)의 상은?",
    "why": "첫 번째 동차좌표가 0이 아닌 점을 정확히 얻는다.",
    "choices": [
      "전체 사영직선",
      "\\(\\mathbb P^1_k\\setminus\\{[0:1]\\}\\)",
      "\\(\\{[0:1]\\}\\)",
      "공집합"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag02.fulton.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "대수적으로 닫힌 표수 0인 체 \\(k\\) 위에서 \\(\\mathbb A^1_k\\dashrightarrow\\mathbb A^1_k\\), \\(t\\mapsto 1/(t-2)\\)의 최대 정의역은?",
    "why": "2에서 극점을 가지므로 그 점에서 아핀값 정칙 연장은 불가능하다.",
    "choices": [
      "전체 직선",
      "\\(\\mathbb A^1_k\\setminus\\{0\\}\\)",
      "\\(\\mathbb A^1_k\\setminus\\{2\\}\\)",
      "공집합"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag02.fulton.ch06.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소수 위 사상 \\(t\\mapsto t^5\\)의 1 위의 서로 다른 점은 몇 개인가? 답은 정수로 입력하라.",
    "why": "5차 단위근은 모두 서로 다르다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ag02.fulton.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 아핀직선에서 \\(t\\mapsto(t^2,t^3)\\)의 상의 방정식은?",
    "why": "\\(y^2=x^3\\)이고 원점 밖에서는 \\(t=y/x\\)로 역추적할 수 있다.",
    "choices": [
      "\\(y^2=x^3\\)",
      "\\(y^3=x^2\\)",
      "\\(y=x^3\\)",
      "\\(xy=1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag02.fulton.ch06.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 사영직선에서 복소 아핀직선으로 가는 모든 사상은 상수이다.",
    "why": "사영직선의 전역 정칙함수는 상수뿐이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag02.fulton.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 아핀평면에서 유리사상 \\((x,y)\\mapsto[x:y]\\)를 원점까지 연장할 수 있는가?",
    "why": "두 좌표축에서 원점 밖의 상이 서로 다른 상수이므로 분리성에 의해 연장값이 충돌한다.",
    "choices": [
      "가능하며 값은 \\([1:0]\\)",
      "가능하며 값은 \\([0:1]\\)",
      "가능하며 값은 \\([1:1]\\)",
      "불가능"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag02.fulton.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 사영직선의 유리함수 \\((t^5-1)/(t^3-1)\\)가 유도하는 사영직선 사이 사상의 차수는? 답은 정수로 입력하라.",
    "why": "분자와 분모의 공통근은 단순근 1뿐이다. 남은 분모는 단순극 두 개를 주고, 차수 차이로 무한대의 극 위수는 2이다. 사상의 차수는 극 위수 합인 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ag02.fulton.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 표수 3인 체 \\(k\\) 위의 사상 \\(t\\mapsto t^3\\)에 대한 옳은 설명은?",
    "why": "닫힌 점에서는 전단사이나 함수체 확장 \\(k(t)/k(t^3)\\)은 순수 비분리 3차이므로 쌍유리 사상이 아니다.",
    "choices": [
      "동형이다",
      "닫힌 점에서 전단사이나 쌍유리가 아니다",
      "분리 3차 사상이다",
      "닫힌 점에서 전사하지 않는다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag02.fulton.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 사영직선의 사상 \\([s:t]\\mapsto[s^6:s^2t^4:t^6]\\)이 상 위에 유도하는 함수체 확장의 차수는? 답은 정수로 입력하라.",
    "why": "\\(u=t/s\\)라 하면 상의 함수체는 \\(\\mathbb C(u^4,u^6)=\\mathbb C(u^2)\\)이다. 따라서 차수는 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("fulton-curves",6,["ag02.fulton.ch06"]);
MA.challenge.registerTopic("ag02.fulton.ch07",[
  {
    "id": "ag02.fulton.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 아핀평면 원점의 blow-up에서 좌표 \\(y=xv\\)인 차트의 예외인자 방정식은?",
    "why": "원점의 역상은 이 차트에서 \\(x=0\\)이다.",
    "choices": [
      "\\(x=0\\)",
      "\\(v=0\\)",
      "\\(xv=1\\)",
      "\\(x=v\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag02.fulton.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 평면곡선 \\(y^2=x^5\\)를 원점에서 blow-up한다. \\(y=xv\\) 차트의 엄격변환은?",
    "why": "대입 후 예외인자 인수 \\(x^2\\)를 제거한다.",
    "choices": [
      "\\(x^2v^2=x^5\\)",
      "\\(v^2=x^5\\)",
      "\\(v^2=x^3\\)",
      "\\(v=x^3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ag02.fulton.ch07.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 평면곡선 \\(x^4+y^6+x^2y^3=0\\)의 원점에서의 중복도는? 답은 정수로 입력하라.",
    "why": "최저차 비영 동차항의 차수는 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ag02.fulton.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 평면곡선 \\(y^2-x^2-x^3=0\\)의 원점에서 접선뿔은?",
    "why": "최저차항은 \\((y-x)(y+x)\\)이다.",
    "choices": [
      "중복직선 \\(y=0\\)",
      "서로 다른 두 직선 \\(y=x\\), \\(y=-x\\)",
      "직선 \\(x=0\\)",
      "기약 이차곡선"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag02.fulton.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 평면곡선의 엄격변환이 매끄러우면 예외인자와 반드시 횡단적으로 만난다.",
    "why": "반례로 \\(y^2=x^3\\)의 엄격변환은 \\(x=v^2\\)이며 \\(x=0\\)에 접한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ag02.fulton.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 평면곡선 \\(y(y^2-x^5)=0\\)을 원점에서 blow-up하고 \\(y=xv\\) 차트를 쓴다. 엄격변환의 직선 성분과 나머지 성분이 다시 만난다. 두 성분의 국소 교차중복도는?",
    "why": "\\(x^3\\)을 소거하면 \\(v(v^2-x^3)=0\\)이 남는다. \\(\\mathbb C[[x,v]]\\)를 \\((v,v^2-x^3)\\)로 나눈 몫은 \\(\\mathbb C[[x]]/(x^3)\\)이므로 교차중복도는 3이다.",
    "choices": [
      "1",
      "2",
      "4",
      "3"
    ],
    "answerIndex": 3
  },
  {
    "id": "ag02.fulton.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 평면곡선 \\(y^2=x^9\\)에서 매 단계 엄격변환의 특이점만 blow-up한다. 엄격변환이 매끄러워질 때까지 필요한 횟수는? 답은 정수로 입력하라.",
    "why": "각 단계에서 \\(y=xv\\) 형태의 차트를 사용하면 지수가 9, 7, 5, 3, 1로 감소한다. 횡단성은 요구하지 않는다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ag02.fulton.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 평면곡선 \\(y^2=x^4\\)의 원점을 blow-up한 뒤 \\(y=xv\\) 차트에서 엄격변환의 원점은 어떤 특이점인가?",
    "why": "엄격변환은 \\(v^2=x^2\\)이며 두 매끄러운 가지가 서로 다른 접선을 가진다.",
    "choices": [
      "보통 이중점",
      "매끄러운 점",
      "첨점",
      "보통 삼중점"
    ],
    "answerIndex": 0
  },
  {
    "id": "ag02.fulton.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 평면곡선 \\(y^3-x^3+x^4=0\\)을 원점에서 blow-up한다. 엄격변환이 예외인자와 만나는 서로 다른 점의 개수는? 답은 정수로 입력하라.",
    "why": "\\(y=xv\\)에서 엄격변환은 \\(v^3-1+x=0\\)이다. \\(x=0\\)에서 서로 다른 세 근을 얻으며 수직 접선 방향은 없다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("fulton-curves",7,["ag02.fulton.ch07"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ag02.fulton.ch06.q01",
  "ag02.fulton.ch06.q02",
  "ag02.fulton.ch06.q03",
  "ag02.fulton.ch06.q04",
  "ag02.fulton.ch06.q05",
  "ag02.fulton.ch06.q06",
  "ag02.fulton.ch06.q07",
  "ag02.fulton.ch06.q08",
  "ag02.fulton.ch06.q09",
  "ag02.fulton.ch07.q01",
  "ag02.fulton.ch07.q02",
  "ag02.fulton.ch07.q03",
  "ag02.fulton.ch07.q04",
  "ag02.fulton.ch07.q05",
  "ag02.fulton.ch07.q06",
  "ag02.fulton.ch07.q07",
  "ag02.fulton.ch07.q08",
  "ag02.fulton.ch07.q09"
] });
