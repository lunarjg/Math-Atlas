// Original bilingual chapter battles for royden.
'use strict';
MA.challenge.registerTopic("me12.royden.ch20",[
  {
    "id": "me12.royden.ch20.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\([0,1]\\)에서 \\(F(x)=x^3\\)인 분포함수로 정한 측도에서 \\(\\mu((1/2,1])\\)는?",
    "why": "분포함수의 차는 \\(1-1/8=7/8\\)이다.",
    "choices": [
      "\\(1/8\\)",
      "\\(3/4\\)",
      "\\(7/8\\)",
      "\\(1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "me12.royden.ch20.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 이진 좌표의 결합분포가 \\(00,01,10,11\\)에 순서대로 질량 \\((1,2,3,4)/10\\)을 부여한다. 첫 번째 좌표가 \\(1\\)일 주변확률은?",
    "why": "두 번째 좌표에 대해 합하면 \\((3+4)/10=7/10\\)이다.",
    "choices": [
      "\\(3/10\\)",
      "\\(7/10\\)",
      "\\(6/10\\)",
      "\\(4/10\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "me12.royden.ch20.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R\\) 위 측도 \\(\\mu=2\\delta_0+5\\delta_2+3\\delta_4\\)에 대해 \\(\\mu([0,4))\\)를 구하라. 답은 정수로 입력하라.",
    "why": "0과 2만 포함하므로 \\(2+5=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "me12.royden.ch20.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "밀도 \\(c x\\)를 \\([0,2]\\)에서 갖고 밖에서는 0인 측도의 총질량이 12이다. \\(c\\)를 구하라. 답은 정수로 입력하라.",
    "why": "총질량은 \\(c\\int_0^2 x\\,dx=2c\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "me12.royden.ch20.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 측도 \\(\\mu\\)와 가측 집합 \\(A\\)에 대해 원래 시그마 대수 위의 함수 \\(\\nu(E)=\\mu(E\\cap A)\\)는 측도이다.",
    "why": "서로소 합집합과 \\(A\\)의 교집합은 서로소 합집합으로 분배되므로 가산가법성이 성립한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "me12.royden.ch20.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb N\\)에서 유한 집합과 여유한 집합으로 이루어진 집합 대수를 생각하자. 유한 집합에 \\(0\\), 여유한 집합에 \\(1\\)을 부여하는 함수에 대한 옳은 판정은?",
    "why": "유한가법이지만 한원소 집합들의 가산합집합이 전체 공간이므로 전측도가 아니며 측도로 확장되지 않는다.",
    "choices": [
      "유한가법이 아니다",
      "전측도이며 유일하게 확장된다",
      "유한가법이지만 측도로 확장되지 않는다",
      "두 개 이상의 확장이 존재한다"
    ],
    "answerIndex": 2
  },
  {
    "id": "me12.royden.ch20.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R\\) 위의 두 보렐 측도가 모든 유계 구간 \\((a,b]\\)에서 같은 유한 값을 갖는다. 반드시 성립하는 것은?",
    "why": "구간 \\((a,b]\\)들과 공집합은 유한 교집합에 닫힌 보렐 시그마 대수의 생성족이며, 그중 가산 개의 유한 측도 구간으로 \\(\\mathbb R\\)을 덮을 수 있다. 따라서 측도의 유일성 정리가 적용된다.",
    "choices": [
      "모든 보렐 집합에서 일치한다",
      "유계 보렐 집합에서만 일치할 수 있다",
      "총질량이 유한해야 한다",
      "두 측도 모두 르베그 측도이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "me12.royden.ch20.q08",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\{0,1\\}^{\\mathbb N}\\)에서 각 길이 \\(n\\)의 모든 단어에 질량 \\(3^{-n}\\)을 주는 원통집합 처방을 생각하자. 어떤 판정이 옳은가?",
    "why": "각 원통은 두 자식 원통의 서로소 합인데 자식 질량의 합은 부모 질량의 \\(2/3\\)이므로 일관성이 실패한다.",
    "choices": [
      "확률측도로 유일하게 확장된다",
      "총질량이 무한인 측도로 확장된다",
      "가산가법성만 추가하면 된다",
      "유한가법성부터 실패한다"
    ],
    "answerIndex": 3
  },
  {
    "id": "me12.royden.ch20.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R\\)에서 우연속 비감소 함수 \\(F(x)=0\\) (\\(x<0\\)), \\(F(x)=2+3x\\) (\\(0\\le x<2\\)), \\(F(x)=11\\) (\\(x\\ge2\\))가 정하는 Lebesgue–Stieltjes 측도에서 \\(\\mu([0,2]\\setminus\\{1\\})\\)를 구하라. 답은 정수로 입력하라.",
    "why": "0과 2의 점질량은 각각 2와 3이고 열린 구간의 질량은 6이다. 1에서는 연속이므로 제거되는 질량은 0이다.",
    "written": {
      "type": "integer",
      "expected": "11"
    }
  }
]);
MA.challenge.assignTopics("royden",20,["me12.royden.ch20"]);
MA.challenge.registerTopic("me12.royden.ch22",[
  {
    "id": "me12.royden.ch22.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "균등확률을 갖는 \\(\\{0,1,2,3\\}\\)에서 \\(T(x)=x+1\\pmod{4}\\)이다. \\(T^{-1}(\\{0\\})\\)의 측도와 원소가 \\(2\\)개인 불변 부분집합의 수를 순서대로 나열한 쌍은?",
    "why": "\\(\\{0\\}\\)의 역상은 한원소 집합 \\(\\{3\\}\\)이고 측도는 \\(1/4\\)이다. 순열이 하나의 순환이므로 공집합도 전체도 아닌 부분집합은 불변일 수 없다.",
    "choices": [
      "\\((1/4,0)\\)",
      "\\((1/4,2)\\)",
      "\\((1/2,0)\\)",
      "\\((1/2,2)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "me12.royden.ch22.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\([0,1]\\)의 르베그 확률측도에서 \\(T(x)=1-x\\)에 대한 비자명한 불변 집합은?",
    "why": "중앙 구간은 반사에 의해 자기 자신으로 옮겨지고 측도가 1/2이다.",
    "choices": [
      "\\([0,1/4]\\)",
      "\\([1/4,3/4]\\)",
      "\\([0,1/2)\\)",
      "\\((3/4,1]\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "me12.royden.ch22.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\{0,1,2,3,4,5\\}\\)의 균등확률측도를 \\(\\mu\\)라 하고 \\(T(x)=\\lfloor x/2\\rfloor\\)라 하자. 밀어낸 측도 \\(T_*\\mu\\)에서 양의 측도를 갖는 한원소 집합은 몇 개인가? 답은 정수로 입력하라.",
    "why": "원래 공간의 각 점은 양의 질량을 가지므로, 한원소 집합의 역상이 비어 있지 않을 때에만 그 집합의 밀어낸 질량이 양수이다. \\(T\\)의 상은 \\(\\{0,1,2\\}\\)이므로 그런 점은 \\(3\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "me12.royden.ch22.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "원 \\(\\mathbb R/\\mathbb Z\\)에서 \\(T(x)=x+2/7\\pmod1\\)이다. 모든 점을 원위치로 보내는 최소 양의 반복 횟수는? 답은 정수로 입력하라.",
    "why": "\\(2n/7\\)이 정수여야 하며 2와 7은 서로소이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "me12.royden.ch22.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "항등변환은 모든 확률측도를 보존한다.",
    "why": "모든 가측 집합의 역상이 그 집합 자체이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "me12.royden.ch22.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([0,1]\\)의 보렐 확률측도 \\(\\mu\\)가 \\(T(x)=x/2\\)에 불변이다. 가능한 \\(\\mu\\)는?",
    "why": "불변성으로 \\(\\int x\\,d\\mu=\\frac12\\int x\\,d\\mu\\)이므로 적분은 0이다. 비음수 함수의 적분이 0이므로 질량은 0에 집중된다.",
    "choices": [
      "\\(\\delta_1\\)",
      "\\((\\delta_0+\\delta_1)/2\\)",
      "\\(\\delta_0\\)",
      "르베그 측도"
    ],
    "answerIndex": 2
  },
  {
    "id": "me12.royden.ch22.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원 \\(\\mathbb R/\\mathbb Z\\)의 르베그 확률측도에서 \\(T(x)=x+\\alpha\\pmod1\\), \\(\\alpha\\notin\\mathbb Q\\)이다. 불변인 \\(L^2\\) 함수에 대해 옳은 것은?",
    "why": "푸리에 계수는 \\((e^{2\\pi i n\\alpha}-1)\\widehat f(n)=0\\)을 만족한다. 무리수 조건과 푸리에 완비성으로 거의 어디서나 상수이다.",
    "choices": [
      "모든 연속함수가 불변이다",
      "거의 어디서나 상수이다",
      "평균이 반드시 0이다",
      "비상수 불변 삼각다항식이 존재한다"
    ],
    "answerIndex": 1
  },
  {
    "id": "me12.royden.ch22.q08",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([0,1)\\)에서 \\(T(x)=2x\\pmod1\\)이다. 밀도 \\(h(x)=1+a\\cos(2\\pi x)\\), \\(|a|\\le1\\)인 확률측도가 불변일 필요충분조건은?",
    "why": "변수변환을 하면 밀어낸 측도의 밀도는 \\((h(y/2)+h((y+1)/2))/2=1\\)이다. 이 밀도가 원래 밀도와 거의 어디서나 일치할 필요충분조건은 \\(a=0\\)이다.",
    "choices": [
      "\\(a=1\\)",
      "\\(a=-1\\)",
      "\\(|a|=1\\)",
      "\\(a=0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "me12.royden.ch22.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X=\\{0,1,2,3,4\\}\\)에서 \\(T=(0\\ 1)(2\\ 3\\ 4)\\)라 하고, 확률측도 \\(\\mu\\)가 \\(0,1\\)에 각각 질량 \\(1/4\\), \\(2,3,4\\)에 각각 질량 \\(1/6\\)을 준다고 하자. 점의 번호에 대한 시간평균을 \\(g(x)=\\lim_{N\\to\\infty}N^{-1}\\sum_{j=0}^{N-1}T^j(x)\\)라 할 때 \\(8\\int_X g^2\\,d\\mu\\)를 구하라. 답은 정수로 입력하라.",
    "why": "시간평균은 첫 순환에서 \\(1/2\\), 두 번째 순환에서 \\(3\\)이고, 각 순환의 질량은 \\(1/2\\)이다. 따라서 \\(8\\int_X g^2\\,d\\mu=8((1/2)(1/2)^2+(1/2)3^2)=37\\)이다.",
    "written": {
      "type": "integer",
      "expected": "37"
    }
  }
]);
MA.challenge.assignTopics("royden",22,["me12.royden.ch22"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "me12.royden.ch20.q01",
  "me12.royden.ch20.q02",
  "me12.royden.ch20.q03",
  "me12.royden.ch20.q04",
  "me12.royden.ch20.q05",
  "me12.royden.ch20.q06",
  "me12.royden.ch20.q07",
  "me12.royden.ch20.q08",
  "me12.royden.ch20.q09",
  "me12.royden.ch22.q01",
  "me12.royden.ch22.q02",
  "me12.royden.ch22.q03",
  "me12.royden.ch22.q04",
  "me12.royden.ch22.q05",
  "me12.royden.ch22.q06",
  "me12.royden.ch22.q07",
  "me12.royden.ch22.q08",
  "me12.royden.ch22.q09"
] });
