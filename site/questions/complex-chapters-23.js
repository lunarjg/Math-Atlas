// Original bilingual chapter battles for needham.
'use strict';
MA.challenge.registerTopic("cx23.needham.ch05",[
  {
    "id": "cx23.needham.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z)=z^2\\)의 \\(z=1+i\\)에서 미소 변위가 반시계방향으로 회전하는 각을 \\([0,2\\pi)\\)에서 고르면?",
    "why": "\\(f^{\\prime}(1+i)=2+2i\\)의 편각은 \\(\\pi/4\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\pi/4\\)",
      "\\(\\pi/2\\)",
      "\\(\\pi\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx23.needham.ch05.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "해석함수의 한 점에서 미분이 \\(-3i\\)이다. 그 점에서 양의 실수 방향의 접벡터는 어느 방향으로 이동하는가?",
    "why": "미분에 의한 곱셈은 아래쪽으로 90도 회전시킨다.",
    "choices": [
      "오른쪽",
      "위쪽",
      "아래쪽",
      "왼쪽"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx23.needham.ch05.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(z)=z^3\\)의 \\(z=2\\)에서 국소 면적 팽창률(야코비 행렬식)은? 정수로 입력하라.",
    "why": "미분은 12이고 면적 팽창률은 \\(|12|^2=144\\)이다.",
    "written": {
      "type": "integer",
      "expected": "144"
    }
  },
  {
    "id": "cx23.needham.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=1/z\\)의 \\(z=i\\)에서 미소 변위 \\(h\\)에 작용하는 미분은?",
    "why": "\\(f^{\\prime}(i)=-1/i^2=1\\)이므로 미분은 변위 \\(h\\)를 \\(h\\)로 보낸다.",
    "choices": [
      "\\(h\\)",
      "\\(-h\\)",
      "\\(ih\\)",
      "\\(\\bar h\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx23.needham.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=\\bar z\\)는 모든 점에서 길이를 보존하지만 방향을 보존하는 등각사상은 아니다.",
    "why": "복소켤레는 반사이며 야코비 행렬식은 -1이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx23.needham.ch05.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=z^4-2z^2\\)에서 서로 다른 임계점 두 곳의 공통 함수값은 무엇이며, 그 두 점에서의 국소 차수는 각각 얼마인가?",
    "why": "\\(f^{\\prime}(z)=4z(z^2-1)\\)이므로 임계점은 \\(0,\\pm1\\)이고 그 값은 각각 \\(0,-1,-1\\)이다. \\(f(z)+1=(z^2-1)^2\\)는 \\(\\pm1\\)에서 각각 정확히 2차로 영이 되므로 국소 차수는 둘 다 2이다.",
    "choices": [
      "임계값 \\(0\\), 각각 차수 2",
      "임계값 \\(-1\\), 각각 차수 1",
      "임계값 \\(-1\\), 각각 차수 4",
      "임계값 \\(-1\\), 각각 차수 2"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx23.needham.ch05.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=(z-1)^4(z+2)\\)에서 1을 출발하는 두 반직선의 각도 차가 15도이다. 영상의 극한 접선 방향 사이의 작은 각도는 몇 도인가? 정수로 입력하라.",
    "why": "첫 비영 항은 \\(3(z-1)^4\\)이므로 방향 차는 네 배인 60도이다.",
    "written": {
      "type": "integer",
      "expected": "60"
    }
  },
  {
    "id": "cx23.needham.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 열린집합에서 해석함수 \\(f\\)가 모든 점에서 국소 길이 팽창률 2를 갖는다. 반드시 성립하는 것은?",
    "why": "\\(|f'|=2\\)이므로 열린사상정리에 의해 미분은 상수이다. 따라서 \\(f(z)=az+b\\), \\(|a|=2\\)이다.",
    "choices": [
      "모든 점이 고정점이다",
      "\\(f(z)=az+b,\\ |a|=2\\)",
      "\\(f(z)=2z\\)만 가능하다",
      "미분의 편각은 반드시 위치에 따라 변한다"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx23.needham.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=z^5-5z\\)의 임계값들의 절댓값 제곱의 합은? 정수로 입력하라.",
    "why": "임계점은 \\(z^4=1\\)의 네 근이고 각각의 영상은 \\(-4z\\)이다. 서로 다르므로 합은 \\(4\\cdot16=64\\)이다.",
    "written": {
      "type": "integer",
      "expected": "64"
    }
  }
]);
MA.challenge.assignTopics("needham",5,["cx23.needham.ch05"]);
MA.challenge.registerTopic("cx23.needham.ch06",[
  {
    "id": "cx23.needham.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원판 푸앵카레 모형에서 다음 중 완전한 측지선은?",
    "why": "원점을 지나는 지름은 경계 원과 직교한다.",
    "choices": [
      "중심이 원점인 반지름 1/2의 원",
      "실수부가 1/2인 수직 현",
      "허수축과 원판의 교집합",
      "경계 원 자체"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx23.needham.ch06.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "상반평면에서 계량이 \\(ds=|dz|/\\operatorname{Im}z\\)일 때 다음 중 등거리 변환은?",
    "why": "양의 실수 배율은 분자와 분모를 같은 비율로 바꾼다.",
    "choices": [
      "\\(z\\mapsto 3z\\)",
      "\\(z\\mapsto z+i\\)",
      "\\(z\\mapsto z^2\\)",
      "\\(z\\mapsto \\bar z\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx23.needham.ch06.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "상반평면에서 경계 끝점이 -2와 8인 측지선 반원의 최고점의 허수부는? 정수로 입력하라.",
    "why": "경계에 직교하는 반원의 반지름은 \\((8-(-2))/2=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "cx23.needham.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판에서 \\(T(z)=(z-1/2)/(1-z/2)\\)가 원점으로 보내는 점은?",
    "why": "분자가 0인 점은 \\(1/2\\)이고 분모는 그곳에서 0이 아니다.",
    "choices": [
      "\\(0\\)",
      "\\(-1/2\\)",
      "\\(i/2\\)",
      "\\(1/2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "cx23.needham.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "상반평면의 푸앵카레 계량에서 두 수직 측지선은 서로 만나지 않더라도 공통 경계 끝점 \\(\\infty\\)를 가질 수 있다.",
    "why": "서로 다른 실수부를 갖는 수직선은 내부에서 만나지 않지만 무한대에서 같은 이상 끝점을 갖는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "cx23.needham.ch06.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원판에서 중심이 실수축 위의 \\(c>1\\)이고 반지름이 \\(r\\)인 원의 내부 호가 측지선이 되기 위한 조건은?",
    "why": "교점에서 두 반지름이 직교하므로 피타고라스 정리에 의해 \\(c^2=1+r^2\\)이다.",
    "choices": [
      "\\(c=r+1\\)",
      "\\(c^2+r^2=1\\)",
      "\\(c^2-r^2=1\\)",
      "\\(r=c\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "cx23.needham.ch06.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "상반평면의 점 \\(1+2i\\)와 \\(5+4i\\)를 지나는 측지선의 유클리드 원 중심의 실수부에 2를 곱한 정수는? 정수로 입력하라.",
    "why": "중심 \\(c\\)는 실수이고 \\((1-c)^2+4=(5-c)^2+16\\)이다. 따라서 \\(8c=36\\), 즉 \\(2c=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "cx23.needham.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반평면에서 이상 끝점이 \\(0,2\\)인 측지선에 \\(T(z)=-1/z\\)를 적용한다. 영상 측지선과 \\(|z|=1\\)인 상반원의 교점은?",
    "why": "\\(T\\)는 상반평면 등거리 변환이며 끝점을 \\(\\infty,-1/2\\)로 보낸다. 따라서 영상 측지선은 \\(\\operatorname{Re}z=-1/2\\)이고, \\(|z|=1\\)에서 양의 허수부는 \\(\\sqrt{1-1/4}=\\sqrt3/2\\)이다.",
    "choices": [
      "\\(\\frac12+\\frac{\\sqrt3}{2}i\\)",
      "\\(-\\frac12+\\frac{\\sqrt3}{2}i\\)",
      "\\(-\\frac{\\sqrt3}{2}+\\frac12i\\)",
      "\\(-\\frac12+\\frac12i\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "cx23.needham.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "상반평면 계량 \\(ds=|dz|/\\operatorname{Im}z\\)에서 \\(i\\)와 \\(3+2i\\) 사이 거리 \\(d\\)에 대해 \\(2\\cosh d\\)를 구하라. 정수로 입력하라.",
    "why": "거리 공식 \\(\\cosh d=1+|z-w|^2/(2\\operatorname{Im}z\\operatorname{Im}w)\\)에 의해 \\(2\\cosh d=2+10/2=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  }
]);
MA.challenge.assignTopics("needham",6,["cx23.needham.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "cx23.needham.ch05.q01",
  "cx23.needham.ch05.q02",
  "cx23.needham.ch05.q03",
  "cx23.needham.ch05.q04",
  "cx23.needham.ch05.q05",
  "cx23.needham.ch05.q06",
  "cx23.needham.ch05.q07",
  "cx23.needham.ch05.q08",
  "cx23.needham.ch05.q09",
  "cx23.needham.ch06.q01",
  "cx23.needham.ch06.q02",
  "cx23.needham.ch06.q03",
  "cx23.needham.ch06.q04",
  "cx23.needham.ch06.q05",
  "cx23.needham.ch06.q06",
  "cx23.needham.ch06.q07",
  "cx23.needham.ch06.q08",
  "cx23.needham.ch06.q09"
] });
