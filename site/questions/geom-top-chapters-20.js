// Original bilingual chapter battles for lickorish-kt.
'use strict';
MA.challenge.registerTopic("gt20.lickorish.ch15",[
  {
    "id": "gt20.lickorish.ch15.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "HOMFLY 다항식에서 \\(aP_+-a^{-1}P_-=zP_0\\)의 \\(P_0\\)는 무엇인가?",
    "why": "방향을 보존하는 평활화이다.",
    "choices": [
      "교차 변경",
      "방향 보존 평활화",
      "거울상",
      "연결합"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt20.lickorish.ch15.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정규화 \\(P_U=1\\)과 \\(aP_+-a^{-1}P_-=zP_0\\)에서 두 성분 자명 링크의 값은?",
    "why": "꼬임의 양쪽은 모두 자명 매듭이고 평활화는 두 성분 자명 링크이다.",
    "choices": [
      "\\(z\\)",
      "\\(a+a^{-1}\\)",
      "\\((a-a^{-1})/z\\)",
      "\\(1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt20.lickorish.ch15.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정규화된 HOMFLY 다항식에서 거울상에 대응하는 변수 치환은? 관계식은 \\(aP_+-a^{-1}P_-=zP_0\\)이다.",
    "why": "교차의 부호를 교환하면 \\(a\\mapsto a^{-1},z\\mapsto -z\\)로 관계가 보존된다.",
    "choices": [
      "\\((a^{-1},-z)\\)",
      "\\((a,-z)\\)",
      "\\((a^{-1},z)\\)",
      "\\((-a,z)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt20.lickorish.ch15.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "어떤 매듭이 거울상과 동위라고 가정하자. \\(P_{\\mathrm{mirror}}(a,z)=P(a^{-1},-z)\\)인 관례에서 \\(a^3z^2\\)의 계수가 \\(2\\)라면 \\(a^{-3}z^2\\)의 계수는 얼마여야 하는가? 답은 정수로 입력하라.",
    "why": "치환은 \\(a\\)의 지수 부호를 뒤집고 \\(z\\)의 지수가 짝수이면 항의 부호를 유지한다. 따라서 계수는 \\(2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "gt20.lickorish.ch15.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정규화된 HOMFLY 다항식은 링크의 모든 성분 방향을 동시에 뒤집어도 변하지 않는다.",
    "why": "모든 교차 부호와 방향 보존 평활화가 유지되므로 스케인 유일성을 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt20.lickorish.ch15.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Jones 관계가 \\(t^{-1}V_+-tV_-=(t^{1/2}-t^{-1/2})V_0\\)일 때, \\(aP_+-a^{-1}P_-=zP_0\\)에서 Jones 특수화를 얻는 치환은?",
    "why": "두 교차 계수와 평활화 계수를 모두 비교하고 자명 매듭 정규화를 유지한다.",
    "choices": [
      "\\((t,t^{1/2}-t^{-1/2})\\)",
      "\\((t^{-1},t-t^{-1})\\)",
      "\\((t^{-1/2},t^{1/2}-t^{-1/2})\\)",
      "\\((t^{-1},t^{1/2}-t^{-1/2})\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt20.lickorish.ch15.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P_U=1\\)과 \\(aP_+-a^{-1}P_-=zP_0\\)를 사용한다. 어떤 매듭의 다항식이 \\(P(a,z)=a^2z^2+2a^2-a^4\\)이다. Conway 특수화 \\(a=1\\)와 거울상 특수화를 비교하면?",
    "why": "거울상은 \\(a^{-2}z^2+2a^{-2}-a^{-4}\\)이고 둘 다 \\(1+z^2\\)가 된다.",
    "choices": [
      "서로 부호가 반대",
      "둘 다 \\(1+z^2\\)",
      "둘 다 1",
      "서로 다른 차수"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt20.lickorish.ch15.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "양의 두 가닥 브레이드 \\(\\sigma_1^n\\)의 폐포 다항식을 \\(P_n\\)이라 하자. \\(aP_+-a^{-1}P_-=zP_0\\), \\(P_0=(a-a^{-1})/z\\), \\(P_1=1\\)이다. \\(P_3\\)에서 \\(a^{-2}z^2\\)의 계수는? 답은 정수로 입력하라.",
    "why": "\\(P_n=a^{-2}P_{n-2}+a^{-1}zP_{n-1}\\)이므로 \\(P_2=a^{-1}z+(a^{-1}-a^{-3})/z\\), \\(P_3=2a^{-2}-a^{-4}+a^{-2}z^2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "gt20.lickorish.ch15.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P_U=1\\)과 \\(aP_+-a^{-1}P_-=zP_0\\)를 사용한다. \\(P_J=2a^{-2}-a^{-4}+a^{-2}z^2\\)인 매듭과 그 거울상의 연결합을 자명 매듭 하나와 분리 합한다. 결과의 \\(a^1z^3\\) 계수는? 답은 정수로 입력하라.",
    "why": "연결합은 곱이고 최고 \\(z\\) 항은 \\(z^4\\)이다. 분리 합 인자 \\((a-a^{-1})/z\\)를 곱하면 해당 계수는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("lickorish-kt",15,["gt20.lickorish.ch15"]);
MA.challenge.registerTopic("gt20.lickorish.ch16",[
  {
    "id": "gt20.lickorish.ch16.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Kauffman 정규 동위 불변량 \\(\\Lambda\\)에서 양의 꼬임이 \\(a\\)를 곱할 때 주변 동위 불변량을 얻는 보정은?",
    "why": "양의 꼬임에서 writhe가 1 증가하므로 \\(a^{-w}\\)가 이를 상쇄한다.",
    "choices": [
      "\\(a^w\\Lambda\\)",
      "\\(z^{-w}\\Lambda\\)",
      "\\(a^{-w}\\Lambda\\)",
      "\\(\\Lambda+w\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt20.lickorish.ch16.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원래 Kauffman 스케인 관계 \\(\\Lambda_++\\Lambda_-=z(\\Lambda_0+\\Lambda_\\infty)\\)에서 우변에 등장하는 것은?",
    "why": "두 가지 비방향 평활화의 합이다.",
    "choices": [
      "두 비방향 평활화",
      "방향 보존 평활화 하나",
      "두 거울상",
      "두 연결합"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt20.lickorish.ch16.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정규화 \\(\\Lambda_U=1\\), 꼬임 인자 \\(a^{\\pm1}\\), \\(\\Lambda_++\\Lambda_-=z(\\Lambda_0+\\Lambda_\\infty)\\)에서 두 성분 자명 링크의 값은?",
    "why": "꼬임에 관계를 적용하면 \\(a+a^{-1}=z(1+\\Lambda_{U_2})\\)이다.",
    "choices": [
      "\\((a-a^{-1})/z\\)",
      "\\(a+a^{-1}\\)",
      "\\((a+a^{-1})/z+1\\)",
      "\\((a+a^{-1})/z-1\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt20.lickorish.ch16.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "그림의 정규 동위 Kauffman 값에서 \\(a\\)의 최소 지수는 \\(-4\\), 최대 지수는 \\(5\\)이다. 꼬임수로 정규화한 뒤 최대 지수와 최소 지수의 차는? 답은 정수로 입력하라.",
    "why": "\\(a^{-w}\\)를 곱하면 모든 지수가 같은 만큼 이동하므로 지수의 폭은 \\(5-(-4)=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "gt20.lickorish.ch16.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원래 Kauffman 정규 동위 불변량 \\(\\Lambda\\)는 일반적으로 Reidemeister I 이동에도 불변이다.",
    "why": "자명 매듭에 양의 꼬임을 추가하면 1이 \\(a\\)로 변한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt20.lickorish.ch16.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "방향 링크의 두 성분 사이 연결수가 3이다. 한 성분의 방향만 뒤집는다. 비방향 \\(\\Lambda\\)와 \\(F=a^{-w}\\Lambda\\)를 사용하면 새 \\(F\\)는 기존 값의 몇 배인가?",
    "why": "혼합 교차 부호 합은 6에서 -6으로 바뀌어 writhe가 12 감소한다. \\(\\Lambda\\)는 그대로이다.",
    "choices": [
      "\\(a^{-12}\\)",
      "\\(a^{12}\\)",
      "\\(a^6\\)",
      "\\(1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt20.lickorish.ch16.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정규화된 원래 Kauffman 다항식 \\(F\\)에서 매듭 \\(J\\)의 \\(a\\) 지수 범위가 -3부터 5까지이다(양 끝 계수는 0이 아님). 거울상과 연결합한 매듭의 \\(a\\) 지수 범위는?",
    "why": "거울상은 \\(a\\)를 역수로 바꾸므로 범위는 -5부터 3이다. 연결합은 곱이고 계수환은 정역이므로 양 끝은 소거되지 않는다.",
    "choices": [
      "\\([-6,10]\\)",
      "\\([-5,5]\\)",
      "\\([-8,8]\\)",
      "\\([0,0]\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt20.lickorish.ch16.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원래 Kauffman 다항식에서 \\(F_U=1\\), 분리 합 인자 \\(\\delta=(a+a^{-1})/z-1\\)이다. 네 성분 자명 링크의 \\(a^0z^{-2}\\) 계수는? 답은 정수로 입력하라.",
    "why": "\\(\\delta^3\\)의 \\(z^{-2}\\) 항은 \\(-3(a+a^{-1})^2z^{-2}\\)이므로 계수는 -6이다.",
    "written": {
      "type": "integer",
      "expected": "-6"
    }
  },
  {
    "id": "gt20.lickorish.ch16.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Kauffman 관계 \\(\\Lambda_++\\Lambda_-=z(\\Lambda_0+\\Lambda_\\infty)\\)를 사용한다. 양의 두 가닥 브레이드 폐포 그림의 정규 동위 값을 \\(L_n\\)이라 하자. \\(L_0=(a+a^{-1})/z-1\\), \\(L_1=a\\)이며 가로 평활화는 \\(a^{-(n-1)}\\)인 꼬임 그림을 준다. 따라서 \\(L_n+L_{n-2}=z(L_{n-1}+a^{-(n-1)})\\)이다. \\(F_3=a^{-3}L_3\\)에서 \\(a^{-2}z^0\\) 계수는? 답은 정수로 입력하라.",
    "why": "\\(L_2=z(a+a^{-1})-(a+a^{-1})/z+1\\)이다. 따라서 \\(L_3=z^2(a+a^{-1})-2a-a^{-1}+z+za^{-2}\\)이고 보정 후 해당 계수는 -2이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  }
]);
MA.challenge.assignTopics("lickorish-kt",16,["gt20.lickorish.ch16"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt20.lickorish.ch15.q01",
  "gt20.lickorish.ch15.q02",
  "gt20.lickorish.ch15.q03",
  "gt20.lickorish.ch15.q04",
  "gt20.lickorish.ch15.q05",
  "gt20.lickorish.ch15.q06",
  "gt20.lickorish.ch15.q07",
  "gt20.lickorish.ch15.q08",
  "gt20.lickorish.ch15.q09",
  "gt20.lickorish.ch16.q01",
  "gt20.lickorish.ch16.q02",
  "gt20.lickorish.ch16.q03",
  "gt20.lickorish.ch16.q04",
  "gt20.lickorish.ch16.q05",
  "gt20.lickorish.ch16.q06",
  "gt20.lickorish.ch16.q07",
  "gt20.lickorish.ch16.q08",
  "gt20.lickorish.ch16.q09"
] });
