// Original bilingual chapter battles for axler-mira.
'use strict';
MA.challenge.registerTopic("me13.axler.ch04",[
  {
    "id": "me13.axler.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 전체에서 \\(f(x)=|x|\\)의 0에서의 대칭 차분 몫의 극한과 보통 양측 미분계수는?",
    "why": "대칭 몫은 항상 0이지만 좌우 미분계수는 -1과 1이다.",
    "choices": [
      "둘 다 0",
      "0, 미존재",
      "미존재, 0",
      "둘 다 미존재"
    ],
    "answerIndex": 1
  },
  {
    "id": "me13.axler.ch04.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "구간 [0,1]에서 칸토어 함수의 거의 모든 점에서의 보통 미분계수와 절대연속성은?",
    "why": "칸토어 집합 밖에서 국소 상수이고 그 집합은 영측도이다. 절대연속이라면 미분계수의 적분으로 복원되어 상수여야 한다.",
    "choices": [
      "1, 절대연속",
      "0, 절대연속",
      "0, 절대연속 아님",
      "거의 어디서나 미분 불가"
    ],
    "answerIndex": 2
  },
  {
    "id": "me13.axler.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "중심 최대함수를 \\(Mf(x)=\\sup_{r>0}(2r)^{-1}\\int_{x-r}^{x+r}|f(t)|dt\\)로 정의한다. \\(f=\\mathbf1_{[2,4]}\\)일 때 \\(Mf(0)\\)은?",
    "why": "반지름 2까지 0, 2와 4 사이에서는 (r-2)/(2r)로 증가하고 이후 1/r로 감소한다.",
    "choices": [
      "1/2",
      "1/3",
      "1/6",
      "1/4"
    ],
    "answerIndex": 3
  },
  {
    "id": "me13.axler.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "함수 \\(F(x)=\\int_0^x(3t^2+2)dt\\)의 2에서의 보통 미분계수를 구하라. 답은 정수로 입력하라.",
    "why": "연속 피적분함수에 대한 기본정리로 12+2=14이다.",
    "written": {
      "type": "integer",
      "expected": "14"
    }
  },
  {
    "id": "me13.axler.ch04.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "[0,1]에서 \\(f(x)=\\sqrt{x}\\)는 절대연속이다.",
    "why": "적분가능한 함수 \\(1/(2\\sqrt t)\\)의 0부터 x까지의 적분으로 표현된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "me13.axler.ch04.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "[0,1]의 연속함수 F가 거의 모든 점에서 보통 미분 가능하고 \\(F\\prime=2x\\)이다. 반드시 \\(F(x)=F(0)+x^2\\)가 되도록 하는 추가 조건은?",
    "why": "절대연속이면 미분계수의 적분으로 복원된다. 나머지 조건은 x²에 칸토어 함수를 더한 반례가 만족한다.",
    "choices": [
      "절대연속",
      "단조 증가",
      "유계변동",
      "균등연속"
    ],
    "answerIndex": 0
  },
  {
    "id": "me13.axler.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 전체에서 \\(f=\\mathbf1_{(0,1)}\\)이다. \\(r\\downarrow0\\)일 때 중심 평균 \\((2r)^{-1}\\int_{-r}^r f(t)\\,dt\\)의 극한과, \\(0\\)을 르베그 점으로 만드는 \\(f(0)\\)의 값은? 르베그 점에서는 절대차의 중심 평균이 \\(0\\)으로 수렴해야 한다.",
    "why": "\\(0<r<1\\)이면 평균은 \\(1/2\\)이다. \\(f(0)=a\\)로 정할 때 절대차의 평균은 \\((|a|+|1-a|)/2\\ge 1/2\\)이므로 어떤 값도 가능하지 않다.",
    "choices": [
      "0, 0",
      "1/2, 1/2",
      "1/2, 그런 값 없음",
      "1, 1"
    ],
    "answerIndex": 2
  },
  {
    "id": "me13.axler.ch04.q08",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([0,2]\\)에서 \\(F(x)=|x-1|+x^2\\)이다. \\(V\\)를 이 구간에서의 \\(F\\)의 총변동이라 할 때 \\(2(V-|F(2)-F(0)|)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(F\\)는 연속이고 구간별로 매끄러워서 \\(V=\\int_0^2|F\\\\prime(x)|\\,dx\\)이다. 두 구간 \\((0,1),(1,2)\\)의 기여가 각각 \\(1/2,4\\)이므로 \\(V=9/2\\)이고, 양 끝점 사이의 변화량은 \\(4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "me13.axler.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f=\\mathbf1_{[0,2]}\\)라 하자. \\(M_{\\mathrm c}f(x)\\)는 중심이 \\(x\\)인 유계 구간에서, \\(M_{\\mathrm u}f(x)\\)는 \\(x\\)를 포함하는 유계 구간에서 \\(|f|\\)의 평균의 상한이다. \\(\\{M_{\\mathrm u}f>1/4\\}\\)와 \\(\\{M_{\\mathrm c}f>1/4\\}\\)의 르베그 측도의 차를 구하라. 큰 쪽에서 작은 쪽을 빼라. 답은 정수로 입력하라.",
    "why": "\\([0,2]\\) 밖에서 거리 \\(d\\)인 점에서 중심 평균은 반지름 \\(d+2\\)일 때 최대 \\(1/(d+2)\\)이다. 비중심 구간이 지시함수의 지지집합을 길이 \\(s\\)만큼 만나면 길이는 적어도 \\(d+s\\)이고, \\(s/(d+s)\\)는 \\(s=2\\)일 때 최대 \\(2/(d+2)\\)이다. 따라서 허용되는 외부 거리는 각각 \\(d<2,d<6\\)으로 양쪽을 합하면 측도의 차가 \\(8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.assignTopics("axler-mira",4,["me13.axler.ch04"]);
MA.challenge.registerTopic("me13.axler.ch09",[
  {
    "id": "me13.axler.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "[0,1]에서 르베그 측도 λ에 대해 \\(\nu=2\\lambda-3\\delta_{1/2}\\)이다. λ에 대한 절대연속 부분과 특이 부분은?",
    "why": "르베그 부분은 절대연속이고 점질량은 λ 영집합에 집중된다. 분해의 유일성을 적용한다.",
    "choices": [
      "\\((\\nu,0)\\)",
      "\\((2\\lambda,-3\\delta_{1/2})\\)",
      "\\((-3\\delta_{1/2},2\\lambda)\\)",
      "\\((0,\\nu)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "me13.axler.ch09.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\lambda\\)는 주어진 구간의 르베그 측도이다. [0,2]에서 \\(d\nu=(x-1)d\\lambda\\)이다. 한(Hahn) 분해의 양의 집합은?",
    "why": "밀도가 음이 아닌 [1,2]가 양의 집합이고 여집합에서 밀도는 음이다.",
    "choices": [
      "[0,1]",
      "[0,2]",
      "[1,2]",
      "[0,1/2]"
    ],
    "answerIndex": 2
  },
  {
    "id": "me13.axler.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\lambda\\)는 주어진 구간의 르베그 측도이다. 복소 측도 \\(d\nu=i\\,d\\lambda\\)가 [0,1]에 주어졌다. 극분해 \\(d\nu=h\\,d|\nu|\\)에서 h는 거의 어디서나 무엇인가?",
    "why": "밀도의 절댓값이 1이므로 총변동 측도는 λ이고 극분해 밀도는 i이다.",
    "choices": [
      "1",
      "-1",
      "-i",
      "i"
    ],
    "answerIndex": 3
  },
  {
    "id": "me13.axler.ch09.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 점 공간에서 부호 측도 ν의 질량이 -4와 7이다. 조르당 분해의 음의 부분의 전체 질량은? 답은 정수로 입력하라.",
    "why": "음의 부분은 양의 측도로서 첫 점에 4를 부여한다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "me13.axler.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\lambda\\)는 주어진 구간의 르베그 측도이다. [0,1]에서 복소 측도 ν가 λ에 절대연속이면 그 총변동 측도도 λ에 절대연속이다.",
    "why": "λ 영집합의 모든 가측 부분집합에서 ν가 0이므로 분할을 통한 총변동도 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "me13.axler.ch09.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\{a,b,c\\}\\)에서 양의 측도 \\(\\mu\\)의 질량은 \\((1,0,2)\\), 복소 측도 \\(\\nu\\)의 질량은 \\((i,3,-4i)\\)이다. \\(\\nu_{\\mathrm{ac}}\\)가 \\(\\mu\\)에 대한 절대연속 부분일 때 \\(d\\nu_{\\mathrm{ac}}/d\\mu\\)의 \\(c\\)에서의 값과 \\(|\\nu_{\\mathrm{ac}}|(\\{c\\})/|\\nu|(\\{a,b,c\\})\\)를 순서대로 구하라.",
    "why": "\\(b\\)의 질량만 특이 부분이다. \\(c\\)에서 밀도는 \\(-4i/2=-2i\\)이고 총변동 질량은 \\(4\\)이다. 전체 총변동은 각 점의 질량의 절댓값을 합한 \\(1+3+4=8\\)이다.",
    "choices": [
      "\\((-2i,1/2)\\)",
      "\\((-4i,1/2)\\)",
      "\\((-2i,4/5)\\)",
      "\\((-2i,1/4)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "me13.axler.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\lambda\\)는 주어진 구간의 르베그 측도이다. [0,1]에서 유한 부호 측도 ν가 \\(\nu([0,1])=0\\)이고 λ에 특이하다. 반드시 성립하는 것은?",
    "why": "조르당 분해의 두 전체 질량은 같다. 서로 다른 두 점의 델타 차이는 0이 아닌 반례이며 양의 부분도 음의 부분도 절대연속이 아니다.",
    "choices": [
      "ν=0",
      "양과 음의 조르당 부분의 전체 질량이 같다",
      "양의 부분은 λ에 절대연속이다",
      "음의 부분은 0이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "me13.axler.ch09.q08",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\lambda\\)는 주어진 구간의 르베그 측도이다. [0,2]에서 \\(\nu=(2x-2)\\lambda+5\\delta_0-2\\delta_1\\)이다. λ에 대한 특이 부분의 양의 조르당 질량에서 절대연속 부분의 음의 조르당 질량을 빼라. 답은 정수로 입력하라.",
    "why": "특이 양의 질량은 5이고 절대연속 음의 질량은 0부터 1까지 2-2x의 적분인 1이다. 차는 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "me13.axler.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\lambda\\)는 주어진 구간의 르베그 측도이다. [0,1]에서 \\(\\mu=\\lambda+2\\delta_0\\), \\(\nu=(3+4i)\\lambda-6i\\delta_0+8\\delta_1\\)이다. μ에 대한 절대연속 부분의 총변동 질량에서 특이 부분의 총변동 질량을 빼라. 답은 정수로 입력하라.",
    "why": "0의 원자는 μ가 검출하므로 절대연속 부분에 속한다. 그 밀도는 원자에서 -3i, 르베그 부분에서 3+4i이다. 총변동은 6+5=11이고 특이 부분은 1의 원자 8이다. 차는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("axler-mira",9,["me13.axler.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "me13.axler.ch04.q01",
  "me13.axler.ch04.q02",
  "me13.axler.ch04.q03",
  "me13.axler.ch04.q04",
  "me13.axler.ch04.q05",
  "me13.axler.ch04.q06",
  "me13.axler.ch04.q07",
  "me13.axler.ch04.q08",
  "me13.axler.ch04.q09",
  "me13.axler.ch09.q01",
  "me13.axler.ch09.q02",
  "me13.axler.ch09.q03",
  "me13.axler.ch09.q04",
  "me13.axler.ch09.q05",
  "me13.axler.ch09.q06",
  "me13.axler.ch09.q07",
  "me13.axler.ch09.q08",
  "me13.axler.ch09.q09"
] });
