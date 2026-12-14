// Original bilingual chapter battles for tao-mt.
'use strict';
MA.challenge.registerTopic("mt26.tao.ch06",[
  {
    "id": "mt26.tao.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "국소 적분가능 함수의 르베그 점에서 대칭 평균의 극한은?",
    "why": "절대 편차 평균이 0으로 수렴한다.",
    "choices": [
      "항상 0",
      "그 점의 함수값",
      "전역 적분",
      "항상 무한대"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt26.tao.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "집합 \\(E=(0,2)\\)의 0에서의 대칭 밀도는?",
    "why": "작은 대칭 구간의 오른쪽 절반만 포함된다.",
    "choices": [
      "0",
      "1",
      "\\(1/2\\)",
      "극한 없음"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt26.tao.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f=1\\) 거의 모든 곳에서 성립하고 \\(f(0)=7\\)이다. 0에서 대칭 평균의 극한은?",
    "why": "한 점의 변경은 적분에 영향을 주지 않는다.",
    "choices": [
      "1",
      "7",
      "4",
      "극한 없음"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt26.tao.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(x)=3x+2\\)의 2에서 대칭 평균의 극한을 구하라. 답은 정수로 입력하라.",
    "why": "연속성이 있으므로 \\(f(2)=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "mt26.tao.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 르베그 가측 집합의 거의 모든 점은 그 집합의 밀도점이다 (집합 내부의 점에 한함).",
    "why": "지시함수에 국소 르베그 미분 정리를 적용한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt26.tao.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(x)=\\operatorname{sgn}(x)\\), \\(f(0)=0\\)이다. 0에서 대칭 평균과 절대 편차 평균의 극한 쌍은?",
    "why": "홀함수 적분은 0이고 절댓값은 거의 어디서나 1이다. 따라서 평균 수렴만으로 르베그 점이 되지 않는다.",
    "choices": [
      "\\((1,0)\\)",
      "\\((0,0)\\)",
      "\\((1,1)\\)",
      "\\((0,1)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "mt26.tao.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f\\in L^1_{loc}(\\mathbb R)\\)이고 모든 유계 구간에서 적분이 0이다. 반드시 성립하는 것은?",
    "why": "미분 정리로 거의 모든 점에서 함수값이 0이다. 영집합에서의 값은 결정되지 않는다.",
    "choices": [
      "모든 점에서 0",
      "거의 모든 점에서 0",
      "연속이다",
      "모든 점이 르베그 점이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "mt26.tao.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(E=\\bigcup_{k\\ge0}(2^{-2k-1},2^{-2k})\\)이다. \\(r_n=4^{-n}\\)일 때 \\(6\\) 곱하기 \\(m(E\\cap(-r_n,r_n))/(2r_n)\\)의 극한을 구하라. 답은 정수로 입력하라.",
    "why": "포함된 구간 길이 합은 \\((r_n/2)/(1-1/4)=2r_n/3\\)이다. 밀도 비는 \\(1/3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "mt26.tao.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(x\\)가 \\(f\\in L^1_{\\mathrm{loc}}(\\mathbb R)\\)의 Lebesgue 점이다. 모든 이러한 \\(f,x\\)와 \\(r>0\\)에 대해, \\((x+r,x+2r)\\)에서의 \\(|f-f(x)|\\) 평균이 \\((x-2r,x+2r)\\)에서의 평균의 \\(C\\)배 이하가 되는 최소 정수 \\(C\\)를 구하여라.",
    "why": "작은 구간이 큰 구간에 포함되고 길이가 각각 \\(r,4r\\)이므로 \\(C=4\\)이면 성립한다. \\(x=0,r=1\\), \\(f=\\mathbf1_{(1,2)}\\)를 택하면 \\(x\\)는 Lebesgue 점이고 평균의 비는 정확히 \\(4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("tao-mt",6,["mt26.tao.ch06"]);
MA.challenge.registerTopic("mt26.tao.ch08",[
  {
    "id": "mt26.tao.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가측 함수 \\(f\\)에 대해 반드시 가측인 집합은?",
    "why": "열린 집합의 역상은 가측이다.",
    "choices": [
      "임의의 부분집합",
      "임의의 상집합",
      "\\(\\{x:f(x)>3\\}\\)",
      "모든 비가측 집합"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt26.tao.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가측 함수의 절단 꼬리에서 다음을 가정하자. \\(f\\in L^1\\)일 때 \\(f\\mathbf1_{\\{\\lvert f\\rvert>N\\}}\\)의 적분 노름은 어떻게 되는가?",
    "why": "절댓값이 \\(\\lvert f\\rvert\\)에 지배되고 거의 모든 점에서 0에 수렴하므로 지배수렴을 적용한다.",
    "choices": [
      "0으로 수렴",
      "항상 원래 노름과 같다",
      "무한대로 발산",
      "반드시 증가"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt26.tao.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f\\ge0\\)이고 \\(\\int f=12\\)이다. \\(m\\{f>3\\}\\)의 보장되는 상계는?",
    "why": "Markov 부등식으로 \\(12/3=4\\)이다.",
    "choices": [
      "0",
      "1",
      "3",
      "4"
    ],
    "answerIndex": 3
  },
  {
    "id": "mt26.tao.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f=7\\mathbf1_{(0,3)}-2\\mathbf1_{(3,5)}\\)이다. \\(f\\)를 값의 범위 \\([-3,3]\\)으로 절단한 함수를 \\(g\\)라 할 때 \\(\\int(f-g)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "첫 구간에서 차이가 4이고 나머지는 0이므로 \\(4\\cdot3=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "mt26.tao.ch08.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 측도 공간에서 가측 함수열의 점별 극한이 유한하면 그 극한은 가측이다.",
    "why": "가측 함수의 점별 극한은 가측이며 유한 측도 가정도 필요 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "mt26.tao.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R\\)에서 \\(f_n=-\\mathbf1_{(n,n+1)}\\)라 하자. 이 함수열은 적분 가능한 공통 상계를 갖는다. 옳은 진술은?",
    "why": "공통 상계는 영함수이다. 점별 극한은 영이지만 각 적분은 \\(-1\\)이므로 상계만으로는 지배수렴을 적용할 수 없다. 역 Fatou 부등식은 이 예에서 엄격하다.",
    "choices": [
      "적분값은 극한 함수의 적분값에 수렴한다.",
      "적분값의 극한은 극한 함수의 적분값보다 작다.",
      "점별 극한이 존재하지 않는다.",
      "적분 가능한 공통 하계가 존재한다."
    ],
    "answerIndex": 1
  },
  {
    "id": "mt26.tao.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\lVert f-g\\rVert_1\\le 2\\)이고 \\(g\\)는 \\([-1,1]\\)에 속하는 값을 갖는다. \\(m\\{f>5\\}\\)에 대한 보장 상계는?",
    "why": "해당 집합에서 \\(f-g>4\\)이므로 Markov 부등식으로 \\(2/4\\)이다.",
    "choices": [
      "0",
      "\\(1/4\\)",
      "\\(1/2\\)",
      "상계 없음"
    ],
    "answerIndex": 2
  },
  {
    "id": "mt26.tao.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(m\\{h>t\\} = 8\\) (\\(0<t<1\\)), \\(2\\) (\\(1\\le t<4\\)), \\(0\\) (\\(t\\ge4\\))인 비음수 가측 함수 \\(h\\)가 있다. \\(\\int(h-1)_+\\)를 구하라. 답은 정수로 입력하라.",
    "why": "층별 적분 공식으로 \\(\\int_1^4 2\\,dt=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "mt26.tao.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f=\\sum_{j=1}^4 j\\mathbf1_{(j,j+1)}\\)이다. 정수 \\(a\\) 중 \\(\\int\\lvert f-a\\mathbf1_{(1,5)}\\rvert\\)를 최소화하는 것의 개수를 구하라.",
    "why": "목적함수는 \\(\\sum_{j=1}^4\\lvert j-a\\rvert\\)이다. 중앙값 구간 \\([2,3]\\)에서만 최소이므로 정수는 두 개다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("tao-mt",8,["mt26.tao.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "mt26.tao.ch06.q01",
  "mt26.tao.ch06.q02",
  "mt26.tao.ch06.q03",
  "mt26.tao.ch06.q04",
  "mt26.tao.ch06.q05",
  "mt26.tao.ch06.q06",
  "mt26.tao.ch06.q07",
  "mt26.tao.ch06.q08",
  "mt26.tao.ch06.q09",
  "mt26.tao.ch08.q01",
  "mt26.tao.ch08.q02",
  "mt26.tao.ch08.q03",
  "mt26.tao.ch08.q04",
  "mt26.tao.ch08.q05",
  "mt26.tao.ch08.q06",
  "mt26.tao.ch08.q07",
  "mt26.tao.ch08.q08",
  "mt26.tao.ch08.q09"
] });
