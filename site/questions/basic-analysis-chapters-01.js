// Original basic analysis chapter battles. Existing banks and grading remain unchanged.
'use strict';
(()=>{
MA.challenge.registerTopic("ba01a.abbott-s3-open-closed",[
  {
    "id": "ba01a.abbott-s3-open-closed.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수의 표준위상에서 \\(A=(2,5]\\)의 내부는?",
    "why": "5의 모든 근방은 A 밖의 점을 포함하고 2와 5 사이의 점에는 A 안의 근방이 존재한다.",
    "choices": [
      "\\((2,5]\\)",
      "\\([2,5]\\)",
      "\\(\\varnothing\\)",
      "\\((2,5)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.abbott-s3-open-closed.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수에서 열린집합들의 임의 교집합이 열리지 않을 수 있음을 보이는 예는?",
    "why": "\\((-1/n,1/n)\\)의 교집합은 한 점 집합이며 열리지 않는다.",
    "choices": [
      "\\(\\bigcap_{n\\ge1}(1,4)\\)",
      "\\(\\bigcap_{n\\ge1}(-n,n)\\)",
      "\\(\\bigcap_{n\\ge1}(0,n)\\)",
      "\\(\\bigcap_{n\\ge1}(-1/n,1/n)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.abbott-s3-open-closed.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=(0,2)\\cup\\{5\\}\\)의 실수에서의 경계에 속하는 점의 개수는?",
    "why": "경계는 \\(\\{0,2,5\\}\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.registerTopic("ba01a.abbott-s3-compact",[
  {
    "id": "ba01a.abbott-s3-compact.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수의 표준위상에서 다음 중 옹골집합은?",
    "why": "하이네–보렐 정리에 의해 닫히고 유계인 집합이다.",
    "choices": [
      "\\(\\{0\\}\\cup\\{2^{-n}:n\\ge1\\}\\)",
      "\\(\\mathbb Z\\)",
      "\\((0,1]\\)",
      "\\(\\{2^{-n}:n\\ge1\\}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01a.abbott-s3-compact.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "비어 있지 않은 옹골집합 \\(K\\subset\\mathbb R\\)에 대해 반드시 성립하는 것은?",
    "why": "유계이므로 상한이 존재하고 닫혀 있으므로 상한이 K에 속한다.",
    "choices": [
      "K는 연결이다",
      "\\(\\operatorname{int}K\\ne\\varnothing\\)",
      "\\(\\sup K\\in K\\)",
      "K는 유한하다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.abbott-s3-compact.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(K=\\{1,4,7\\}\\)의 열린 덮개 \\(\\{(0,5),(3,8),(6,9)\\}\\)에서 K를 덮는 데 필요한 최소 집합 수는?",
    "why": "첫째 구간이 1을 덮어야 하며 둘째 구간을 추가하면 모두 덮인다. 하나로는 불가능하다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.registerTopic("ba01a.abbott-s3-connected-perfect",[
  {
    "id": "ba01a.abbott-s3-connected-perfect.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수의 부분집합 중 완전집합(perfect set)은?",
    "why": "\\([1,2]\\)는 닫혀 있고 모든 점이 집적점이다.",
    "choices": [
      "\\((1,2)\\)",
      "\\([1,2]\\)",
      "\\(\\{1,2\\}\\)",
      "\\([1,2]\\cup\\{4\\}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.abbott-s3-connected-perfect.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 칸토어 집합 구성에서 처음 네 번의 가운데 삼분의 일 제거 후 남는 닫힌 구간의 수는?",
    "why": "매 단계 구간 수가 두 배이므로 \\(2^4=16\\)이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "ba01a.abbott-s3-connected-perfect.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수의 표준위상에서 가산 개의 닫힌집합이 각각 내부가 비어 있으면 그 합집합의 내부도 비어 있다.",
    "why": "베르 범주 정리에 따라 비어 있지 않은 열린구간은 이러한 집합들의 가산 합집합으로 덮일 수 없다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("abbott",3,[
  "ba01a.abbott-s3-open-closed",
  "ba01a.abbott-s3-compact",
  "ba01a.abbott-s3-connected-perfect"
]);
MA.challenge.registerTopic("ba01a.abbott-s8-gauge-integral",[
  {
    "id": "ba01a.abbott-s8-gauge-integral.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 닫힌구간에서 게이지 적분에 쓰이는 게이지 \\(\\delta\\)에 필요한 조건은?",
    "why": "게이지는 각 점에서 양수이면 되며 연속일 필요는 없다.",
    "choices": [
      "모든 점에서 양수",
      "연속함수",
      "상수함수",
      "적분값이 1"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01a.abbott-s8-gauge-integral.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 닫힌구간에서 리만 적분가능한 함수에 대한 게이지 적분은?",
    "why": "게이지를 상수로 선택할 수 있으므로 리만 적분값과 일치한다.",
    "choices": [
      "항상 0",
      "리만 적분과 같은 값",
      "항상 발산",
      "상적분의 두 배"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.abbott-s8-gauge-integral.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(x)=x^{-1/3}\\) (\\(0<x\\le1\\)), \\(f(0)=0\\)의 \\([0,1]\\) 위 게이지 적분값은?",
    "why": "이상적분 \\(\\lim_{a\\downarrow0}\\frac32(1-a^{2/3})=3/2\\)가 수렴하며 게이지 적분과 같다.",
    "written": {
      "type": "rational",
      "expected": "3/2"
    }
  }
]);
MA.challenge.registerTopic("ba01a.abbott-s8-baire-metric",[
  {
    "id": "ba01a.abbott-s8-baire-metric.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "완비 거리공간의 정의는?",
    "why": "모든 코시 수열이 공간 내부의 점으로 수렴해야 한다.",
    "choices": [
      "모든 유계 수열이 수렴",
      "공간이 반드시 옹골",
      "모든 수열이 코시 수열",
      "모든 코시 수열이 공간에서 수렴"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.abbott-s8-baire-metric.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준거리의 유리수 공간 \\(\\mathbb Q\\)가 완비가 아닌 이유를 보여 주는 수열은?",
    "why": "절삭한 유리수들은 코시 수열이나 실수 극한이 무리수이다.",
    "choices": [
      "\\((-1)^n\\)",
      "\\(\\lfloor 10^n\\sqrt3\\rfloor/10^n\\)",
      "\\(n\\)",
      "\\(1/n\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.abbott-s8-baire-metric.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^2\\)에서 거리 \\(d(u,v)=\\lvert u_1-v_1\\rvert+\\lvert u_2-v_2\\rvert\\)를 사용한다. \\(d((2,-3),(-1,4))\\)는?",
    "why": "좌표 차의 절댓값 합은 \\(3+7=10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  }
]);
MA.challenge.registerTopic("ba01a.abbott-s8-gamma-fourier",[
  {
    "id": "ba01a.abbott-s8-gamma-fourier.q01",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(s>0\\)에 대해 \\(\\Gamma(s)=\\int_0^\\infty t^{s-1}e^{-t}\\,dt\\)라 할 때 부분적분으로 얻는 관계는?",
    "why": "\\(t^se^{-t}\\)의 양 끝 극한이 0이므로 \\(\\Gamma(s+1)=s\\Gamma(s)\\)이다.",
    "choices": [
      "\\(\\Gamma(s+1)=\\Gamma(s)/s\\)",
      "\\(\\Gamma(s+1)=s\\Gamma(s)\\)",
      "\\(\\Gamma(s+1)=(s+1)\\Gamma(s)\\)",
      "\\(\\Gamma(s+1)=s+\\Gamma(s)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.abbott-s8-gamma-fourier.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "감마함수의 값 \\(\\Gamma(5)/\\Gamma(3)\\)을 구하라.",
    "why": "점화식을 두 번 적용하면 \\(4\\cdot3=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "ba01a.abbott-s8-gamma-fourier.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수값 \\(2\\pi\\)-주기 홀함수 f가 \\([-\\pi,\\pi]\\)에서 리만 적분가능하면 모든 코사인 푸리에 계수는 0이다.",
    "why": "짝함수인 코사인과 f의 곱은 홀함수이므로 대칭구간에서 적분이 0이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("abbott",8,[
  "ba01a.abbott-s8-gauge-integral",
  "ba01a.abbott-s8-baire-metric",
  "ba01a.abbott-s8-gamma-fourier"
]);
MA.challenge.registerTopic("ba01a.apostol-s3-metric-balls",[
  {
    "id": "ba01a.apostol-s3-metric-balls.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "거리공간 \\((X,d)\\)에서 열린 공 \\(B(a,r)\\) (\\(r>0\\))의 정의는?",
    "why": "중심에서 거리가 반지름보다 엄격히 작은 점들의 집합이다.",
    "choices": [
      "\\(\\{x:d(a,x)\\le r\\}\\)",
      "\\(\\{x:d(a,x)=r\\}\\)",
      "\\(\\{x:d(a,x)>r\\}\\)",
      "\\(\\{x:d(a,x)<r\\}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.apostol-s3-metric-balls.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 전체에 이산거리(서로 다른 두 점의 거리는 1)를 주었다. 반지름 1인 열린 공 \\(B(4,1)\\)은?",
    "why": "다른 점의 거리는 정확히 1이라 열린 공에 들어가지 않는다.",
    "choices": [
      "\\(\\varnothing\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\{3,4,5\\}\\)",
      "\\(\\{4\\}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.apostol-s3-metric-balls.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^2\\)의 유클리드 거리에서 \\((1,2)\\)와 \\((7,10)\\) 사이의 거리는?",
    "why": "\\(\\sqrt{6^2+8^2}=10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  }
]);
MA.challenge.registerTopic("ba01a.apostol-s3-closure-boundary",[
  {
    "id": "ba01a.apostol-s3-closure-boundary.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "거리공간 X에서 집합 A의 폐포를 나타내는 것은?",
    "why": "폐포의 점은 모든 열린 근방이 A와 만나는 점이다.",
    "choices": [
      "A의 여집합",
      "A의 고립점만",
      "모든 열린 근방이 A와 만나는 점의 집합",
      "A의 내부"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.apostol-s3-closure-boundary.q02",
    "language": "ko",
    "difficulty": 3,
    "prompt": "부분공간 \\(X=[0,2]\\)에서 \\(A=[0,1)\\)의 상대 경계는?",
    "why": "0은 X에서 A의 내부점이다. 상대 폐포는 \\([0,1]\\)이고 상대 내부는 A이므로 경계는 1뿐이다.",
    "choices": [
      "\\(\\{0,1\\}\\)",
      "\\([0,1]\\)",
      "\\(\\{1\\}\\)",
      "\\(\\{0\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.apostol-s3-closure-boundary.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수에서 \\(A=\\{2,3,8\\}\\cup(4,6)\\)의 고립점 개수는?",
    "why": "2, 3, 8만 각각 A의 다른 점을 피하는 근방을 갖는다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.registerTopic("ba01a.apostol-s3-compact-metric",[
  {
    "id": "ba01a.apostol-s3-compact-metric.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "거리공간에서 옹골집합 K의 닫힌 부분집합 F는 어떤 성질을 갖는가?",
    "why": "F의 열린 덮개에 K에서의 여집합을 추가하여 유한 부분덮개를 얻는다.",
    "choices": [
      "반드시 열린집합이다",
      "옹골이다",
      "반드시 연결이다",
      "반드시 유한이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.apostol-s3-compact-metric.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "이산거리의 집합 \\(X=\\{1,2,3,4,5,6\\}\\)을 반지름 \\(1/2\\)인 열린 공들로 덮는 최소 공의 수는?",
    "why": "각 공은 중심 하나만 포함하므로 6개가 필요하다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ba01a.apostol-s3-compact-metric.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 거리공간에서 닫히고 유계인 부분집합은 옹골이다.",
    "why": "무한 이산거리공간 전체는 닫히고 유계이나 한 점 집합들의 덮개에 유한 부분덮개가 없다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("apostol",3,[
  "ba01a.apostol-s3-metric-balls",
  "ba01a.apostol-s3-closure-boundary",
  "ba01a.apostol-s3-compact-metric"
]);
MA.challenge.registerTopic("ba01a.apostol-s6-total-variation",[
  {
    "id": "ba01a.apostol-s6-total-variation.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수값 함수 f의 \\([a,b]\\) 위 전변동은 무엇의 상한인가?",
    "why": "모든 분할에 대해 연속한 분할점에서의 함수값 차의 절댓값을 합한다.",
    "choices": [
      "\\(\\sum_i f(x_i)\\)",
      "\\(\\sum_i\\lvert f(x_i)-f(x_{i-1})\\rvert\\)",
      "\\(\\sum_i(f(x_i)-f(x_{i-1}))\\)",
      "\\(\\sum_i\\lvert x_i-x_{i-1}\\rvert\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.apostol-s6-total-variation.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수값 f가 \\([a,b]\\)에서 단조감소할 때 전변동은?",
    "why": "각 증분의 부호가 일정하므로 절댓값 합은 망원합이다.",
    "choices": [
      "\\(f(a)-f(b)\\)",
      "\\(b-a\\)",
      "\\(f(b)-f(a)\\)",
      "\\(f(a)+f(b)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01a.apostol-s6-total-variation.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(x)=\\lvert x-2\\rvert\\)의 \\([0,5]\\) 위 전변동을 구하라.",
    "why": "2까지 2만큼 감소하고 이후 3만큼 증가한다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.registerTopic("ba01a.apostol-s6-jordan-decomposition",[
  {
    "id": "ba01a.apostol-s6-jordan-decomposition.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 유한 구간의 실수값 유계변동함수에 대한 조르당 분해는?",
    "why": "유계변동함수는 두 단조증가(비감소) 함수의 차로 표현된다.",
    "choices": [
      "두 연속함수의 합",
      "항상 미분가능",
      "두 비감소 함수의 차",
      "두 상수함수의 곱"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.apostol-s6-jordan-decomposition.q02",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계변동이 연속성을 보장하지 않는다는 반례는? 모든 함수의 정의역은 \\([0,1]\\)이다.",
    "why": "계단함수는 단조이고 점프 불연속을 가진다.",
    "choices": [
      "\\(x^2\\)",
      "\\(\\mathbf1_{[1/2,1]}(x)\\)",
      "\\(\\lvert x-1/2\\rvert\\)",
      "\\(\\sin x\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.apostol-s6-jordan-decomposition.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "분할점 \\(0,1,2,3\\)에서 값이 각각 \\(1,4,-2,0\\)이며 각 사이에서 선형인 함수의 전변동은?",
    "why": "각 선형 조각은 단조이므로 \\(3+6+2=11\\)이다.",
    "written": {
      "type": "integer",
      "expected": "11"
    }
  }
]);
MA.challenge.registerTopic("ba01a.apostol-s6-rectifiable-paths",[
  {
    "id": "ba01a.apostol-s6-rectifiable-paths.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 공간의 \\(C^1\\) 경로 \\(\\gamma:[a,b]\\to\\mathbb R^m\\)의 길이 공식은?",
    "why": "분할에 따른 현 길이의 상한은 속력의 적분과 같다.",
    "choices": [
      "\\(\\int_a^b\\lVert\\gamma'(t)\\rVert^2\\,dt\\)",
      "\\(\\int_a^b\\lVert\\gamma'(t)\\rVert\\,dt\\)",
      "\\(\\int_a^b\\lVert\\gamma(t)\\rVert\\,dt\\)",
      "\\(\\lVert\\gamma(b)-\\gamma(a)\\rVert\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.apostol-s6-rectifiable-paths.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 평면에서 \\((0,0)\\)에서 \\((3,4)\\)로, 다시 \\((3,8)\\)로 직선 이동한 경로의 길이는?",
    "why": "두 선분 길이 \\(5+4=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "ba01a.apostol-s6-rectifiable-paths.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계변동인 실수값 연속함수 f의 그래프 경로 \\(t\\mapsto(t,f(t))\\)는 유한 닫힌구간에서 정류가능하다.",
    "why": "현 길이 합은 구간 길이와 f의 전변동의 합 이하이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("apostol",6,[
  "ba01a.apostol-s6-total-variation",
  "ba01a.apostol-s6-jordan-decomposition",
  "ba01a.apostol-s6-rectifiable-paths"
]);
MA.challenge.registerTopic("ba01a.apostol-s13-implicit-function",[
  {
    "id": "ba01a.apostol-s13-implicit-function.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(F:\\mathbb R^2\\to\\mathbb R\\)가 \\((a,b)\\) 근방에서 \\(C^1\\)이고 \\(F(a,b)=0\\)이다. y를 x의 \\(C^1\\) 함수로 국소적으로 풀 수 있게 하는 충분조건은?",
    "why": "음함수정리는 종속변수에 대한 편미분이 0이 아니면 적용된다.",
    "choices": [
      "\\(F_y(a,b)\\ne0\\)",
      "\\(F_x(a,b)=0\\)",
      "\\(F_y(a,b)=0\\)",
      "\\(F(a,b)=1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01a.apostol-s13-implicit-function.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(x^2+2y^2=9\\)를 \\((1,2)\\) 근방에서 \\(y=g(x)\\)로 나타낸다. 미분 공식은?",
    "why": "연쇄법칙으로 \\(2x+4g(x)g'(x)=0\\)이다.",
    "choices": [
      "\\(g'(x)=-2g(x)/x\\)",
      "\\(g'(x)=-x/g(x)\\)",
      "\\(g'(x)=-x/(2g(x))\\)",
      "\\(g'(x)=x/(2g(x))\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.apostol-s13-implicit-function.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(x^2+xy+y=0\\)의 \\((1,-1/2)\\) 근방에서 \\(y=g(x)\\)일 때 \\(g'(1)\\)은?",
    "why": "\\(g'=-(2x+y)/(x+1)\\)에 대입하면 \\(-3/4\\)이다.",
    "written": {
      "type": "rational",
      "expected": "-3/4"
    }
  }
]);
MA.challenge.registerTopic("ba01a.apostol-s13-unconstrained-extrema",[
  {
    "id": "ba01a.apostol-s13-unconstrained-extrema.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "열린집합 \\(U\\subset\\mathbb R^n\\)에서 미분가능한 실수값 f가 내부점 p에서 국소 극값을 가지면?",
    "why": "모든 좌표방향의 일변수 제한 함수가 극값을 가지므로 기울기가 0이다.",
    "choices": [
      "헤세 행렬이 양의 정부호",
      "\\(\\nabla f(p)=0\\)",
      "\\(f(p)=0\\)",
      "f가 상수"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.apostol-s13-unconstrained-extrema.q02",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점이 정지점이지만 국소 극값이 아닌 실수값 함수는? 정의역은 \\(\\mathbb R^2\\)이다.",
    "why": "두 좌표축에서 부호가 반대이고 원점에서 기울기는 0이다.",
    "choices": [
      "\\(-x^2-y^2\\)",
      "\\(x^4+y^4\\)",
      "\\(x^2+3y^2\\)",
      "\\(x^2-3y^2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.apostol-s13-unconstrained-extrema.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(x,y)=2x^2+y^2-8x+6y\\)의 유일한 최소점 좌표를 구하라.",
    "why": "완전제곱으로 \\(2(x-2)^2+(y+3)^2-17\\)이다.",
    "written": {
      "type": "integer-vector",
      "expected": "(2,-3)"
    }
  }
]);
MA.challenge.registerTopic("ba01a.apostol-s13-constrained-extrema",[
  {
    "id": "ba01a.apostol-s13-constrained-extrema.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "제약 \\(x^2+y^2=1\\) 위에서 \\(f=3x+4y\\)의 최대값은?",
    "why": "코시–슈바르츠 부등식의 상계 5는 \\((3/5,4/5)\\)에서 달성된다.",
    "choices": [
      "\\(4\\)",
      "\\(7\\)",
      "\\(5\\)",
      "\\(25\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.apostol-s13-constrained-extrema.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "제약 \\(x+y=6\\) 위에서 \\(x^2+y^2\\)의 최소값은?",
    "why": "\\(x=y=3\\)에서 최소이고 값은 18이다.",
    "written": {
      "type": "integer",
      "expected": "18"
    }
  },
  {
    "id": "ba01a.apostol-s13-constrained-extrema.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "미분가능한 목적함수 f와 제약함수 g에 대해 \\(g(p)=0\\), \\(\\nabla g(p)\\ne0\\)이고 g가 p 근방에서 \\(C^1\\)이면 제약집합 위의 국소 극값 p에서 \\(\\nabla f(p)=\\lambda\\nabla g(p)\\)인 실수 \\(\\lambda\\)가 존재한다.",
    "why": "정칙 제약의 접공간은 g의 기울기에 수직이고 f의 미분은 그 접공간에서 0이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("apostol",13,[
  "ba01a.apostol-s13-implicit-function",
  "ba01a.apostol-s13-unconstrained-extrema",
  "ba01a.apostol-s13-constrained-extrema"
]);
MA.challenge.registerTopic("ba01a.apostol-s15-measurable-sets",[
  {
    "id": "ba01a.apostol-s15-measurable-sets.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "평면의 르벡측도에서 직사각형 \\([a,b]\\times[c,d]\\) (\\(a<b,c<d\\))의 측도는?",
    "why": "두 변의 길이를 곱한다.",
    "choices": [
      "\\((b-a)+(d-c)\\)",
      "\\(0\\)",
      "\\(bd\\)",
      "\\((b-a)(d-c)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.apostol-s15-measurable-sets.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^2\\)에서 가산 개의 점으로 이루어진 집합의 르벡측도는?",
    "why": "한 점의 측도가 0이고 가산 준가법성을 적용한다.",
    "choices": [
      "점 개수와 같다",
      "항상 양수",
      "\\(0\\)",
      "항상 무한대"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.apostol-s15-measurable-sets.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(E=([0,3]\\times[0,2])\\setminus([1,2]\\times[0,1])\\)의 평면 르벡측도는?",
    "why": "큰 직사각형에서 작은 직사각형의 넓이를 빼면 \\(6-1=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.registerTopic("ba01a.apostol-s15-tonelli-fubini",[
  {
    "id": "ba01a.apostol-s15-tonelli-fubini.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f:\\mathbb R^2\\to[0,\\infty]\\)가 Borel 가측일 때 Tonelli 정리가 보장하는 것은?",
    "why": "비음수 함수는 적분이 무한일 수 있어도 두 반복적분과 이중 르벡적분이 같다.",
    "choices": [
      "f가 연속",
      "적분이 반드시 유한",
      "반복적분 순서를 바꾸어도 값이 같다",
      "f가 유계"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.apostol-s15-tonelli-fubini.q02",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(x,y)=e^{-2x-3y}\\)를 \\((0,\\infty)^2\\) 위에서 르벡적분한 값은?",
    "why": "Tonelli와 변수분리로 \\((1/2)(1/3)=1/6\\)이다.",
    "choices": [
      "\\(1/5\\)",
      "\\(6\\)",
      "\\(5/6\\)",
      "\\(1/6\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.apostol-s15-tonelli-fubini.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([0,2]\\times[0,3]\\)에서 \\(f(x,y)=xy\\)의 이중 르벡적분값은?",
    "why": "연속함수이므로 Fubini로 \\(2\\cdot(9/2)=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  }
]);
MA.challenge.registerTopic("ba01a.apostol-s15-transformation-convergence",[
  {
    "id": "ba01a.apostol-s15-transformation-convergence.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가역 선형변환 \\(A:\\mathbb R^2\\to\\mathbb R^2\\)와 르벡 가측집합 E에 대해 \\(m(AE)\\)는?",
    "why": "변수변환에서 야코비안의 절댓값이 면적 배율이다.",
    "choices": [
      "\\(\\det A\\,m(E)\\)",
      "\\(m(E)\\) 항상",
      "\\(m(E)/\\lvert\\det A\\rvert\\)",
      "\\(\\lvert\\det A\\rvert m(E)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.apostol-s15-transformation-convergence.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "선형변환 \\(T(x,y)=(2x+y,3y)\\)에 의한 단위정사각형의 상의 르벡측도는?",
    "why": "삼각행렬의 행렬식은 \\(2\\cdot3=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ba01a.apostol-s15-transformation-convergence.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "평면의 르벡적분에서 각 \\(f_n\\)이 적분가능하고 점별로 0에 수렴하기만 하면 적분도 반드시 0에 수렴한다.",
    "why": "\\(f_n=\\mathbf1_{[n,n+1)\\times[0,1]}\\)은 점별로 0에 수렴하지만 각 적분은 1이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("apostol",15,[
  "ba01a.apostol-s15-measurable-sets",
  "ba01a.apostol-s15-tonelli-fubini",
  "ba01a.apostol-s15-transformation-convergence"
]);
MA.challenge.registerTopic("ba01a.apostol-s16-cauchy-theorem",[
  {
    "id": "ba01a.apostol-s16-cauchy-theorem.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "f가 단순연결 열린집합 U에서 정칙이고 \\(\\gamma\\)가 U 안의 조각별 \\(C^1\\) 닫힌 경로일 때 적분값은?",
    "why": "코시 정리에 의해 닫힌 경로 적분은 0이다.",
    "choices": [
      "\\(f(0)\\)",
      "경로 길이",
      "\\(2\\pi i\\)",
      "\\(0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.apostol-s16-cauchy-theorem.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "반시계 방향 원 \\(\\lvert z\\rvert=2\\)를 따라 \\(1/(z-3)\\)을 적분하면?",
    "why": "특이점 3은 원 밖에 있어 원판 근방에서 정칙이다.",
    "choices": [
      "\\(2\\pi i\\)",
      "\\(-2\\pi i\\)",
      "\\(6\\pi i\\)",
      "\\(0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.apostol-s16-cauchy-theorem.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "반시계 방향 단위원을 세 번 도는 경로의 원점에 대한 감김수는?",
    "why": "반시계 방향 한 바퀴당 감김수가 1 증가한다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.registerTopic("ba01a.apostol-s16-residues",[
  {
    "id": "ba01a.apostol-s16-residues.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "고립 특이점 a에서 로랑급수의 어느 계수가 유수인가?",
    "why": "유수는 \\((z-a)^{-1}\\) 항의 계수이다.",
    "choices": [
      "\\(c_1\\)",
      "\\(c_0\\)",
      "\\(c_{-1}\\)",
      "\\(c_{-2}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.apostol-s16-residues.q02",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(z)=e^{2z}/z^3\\)의 원점 유수는?",
    "why": "지수급수의 \\(z^2\\) 계수는 \\(2^2/2!=2\\)이다.",
    "choices": [
      "\\(1\\)",
      "\\(2\\)",
      "\\(0\\)",
      "\\(4\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.apostol-s16-residues.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(z)=(3z+1)/(z-2)\\)의 z=2에서 유수를 구하라.",
    "why": "분자에 2를 대입하면 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  }
]);
MA.challenge.registerTopic("ba01a.apostol-s16-contour-evaluation",[
  {
    "id": "ba01a.apostol-s16-contour-evaluation.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "반시계 방향 원 \\(\\lvert z\\rvert=3\\) 위에서 \\(\\oint (z+1)/(z-1)\\,dz\\)의 값은?",
    "why": "내부 단순극 1의 유수가 2이므로 유수정리를 적용하면 된다.",
    "choices": [
      "\\(-4\\pi i\\)",
      "\\(2\\pi i\\)",
      "\\(4\\pi i\\)",
      "\\(0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.apostol-s16-contour-evaluation.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "반시계 방향 원 \\(\\gamma:\\lvert z\\rvert=4\\)에 대해 \\((2\\pi i)^{-1}\\oint_\\gamma (2/z+5/(z-3))\\,dz\\)의 값은?",
    "why": "두 극 모두 내부에 있으므로 유수의 합 \\(2+5=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "ba01a.apostol-s16-contour-evaluation.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "고립 특이점의 유수가 0이면 그 특이점은 반드시 제거가능하다.",
    "why": "\\(1/z^2\\)는 원점에서 유수가 0이지만 2차 극을 가진다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("apostol",16,[
  "ba01a.apostol-s16-cauchy-theorem",
  "ba01a.apostol-s16-residues",
  "ba01a.apostol-s16-contour-evaluation"
]);
MA.challenge.registerTopic("ba01a.bartle-sherbert-s4-epsilon-delta",[
  {
    "id": "ba01a.bartle-sherbert-s4-epsilon-delta.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(c\\)가 \\(A\\subset\\mathbb R\\)의 집적점일 때 \\(\\lim_{x\\to c,\\ x\\in A}f(x)=L\\)의 정의에서 \\(\\delta\\)는 무엇에 의존해 선택할 수 있는가?",
    "why": "각 양의 오차 \\(\\varepsilon\\)에 대해 모든 충분히 가까운 x에 공통인 \\(\\delta\\)를 선택한다.",
    "choices": [
      "\\(f(c)\\)만",
      "반드시 1",
      "각 x마다 별도 선택",
      "\\(\\varepsilon\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.bartle-sherbert-s4-epsilon-delta.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(x)=7x-2\\)이고 \\(c=3\\)이다. \\(0<\\lvert x-3\\rvert<\\delta\\)이면 \\(\\lvert f(x)-19\\rvert<\\varepsilon\\)을 보장하는 선택은?",
    "why": "오차가 \\(7\\lvert x-3\\rvert\\)이므로 \\(\\varepsilon/7\\)을 택한다.",
    "choices": [
      "\\(7\\varepsilon\\)",
      "\\(\\varepsilon/2\\)",
      "\\(\\varepsilon\\)",
      "\\(\\varepsilon/7\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.bartle-sherbert-s4-epsilon-delta.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\lim_{x\\to2}(x^2+3x-4)\\)를 구하라.",
    "why": "다항식의 연속성으로 \\(4+6-4=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.registerTopic("ba01a.bartle-sherbert-s4-sequential-limits",[
  {
    "id": "ba01a.bartle-sherbert-s4-sequential-limits.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 함수 f의 c에서 유한한 극한 L을 판정하는 수열 조건은? c는 정의역의 집적점이다.",
    "why": "정의역 안의 c와 다른 점들로 이루어진 c에 수렴하는 모든 수열에 대해 함수값이 L에 수렴해야 한다.",
    "choices": [
      "함수값 수열이 유계이면 충분",
      "모든 그러한 수열에 대해 성립",
      "상수수열만 확인",
      "그러한 수열 하나에 대해 성립"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.bartle-sherbert-s4-sequential-limits.q02",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(x)=\\sin(1/x)\\) (\\(x\\ne0\\))의 0에서 극한이 없음을 보이는 방법은?",
    "why": "역수가 각각 \\(2\\pi n+\\pi/2\\)와 \\(2\\pi n+3\\pi/2\\)인 두 수열의 함수값은 1과 -1이다.",
    "choices": [
      "양의 점만 하나 확인",
      "함수값 극한이 다른 두 수열을 구성",
      "f가 유계임을 증명",
      "f(0)을 0으로 정의"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.bartle-sherbert-s4-sequential-limits.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\lim_{x\\to4}(x^2-16)/(x-4)\\)를 구하라.",
    "why": "\\(x\\ne4\\)이면 식은 \\(x+4\\)이므로 극한은 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.registerTopic("ba01a.bartle-sherbert-s4-one-sided-infinite",[
  {
    "id": "ba01a.bartle-sherbert-s4-one-sided-infinite.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(x)=1/(x-3)\\)의 \\(x\\to3^-\\)에서 확장실수 극한은?",
    "why": "분모는 음수이며 0에 가까워지므로 함수값은 음의 무한대로 간다.",
    "choices": [
      "\\(0\\)",
      "\\(3\\)",
      "\\(-\\infty\\)",
      "\\(+\\infty\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.bartle-sherbert-s4-one-sided-infinite.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\lim_{x\\to+\\infty}(5x^2-1)/(2x^2+7)\\)를 구하라.",
    "why": "분자와 분모를 \\(x^2\\)로 나누면 \\(5/2\\)이다.",
    "written": {
      "type": "rational",
      "expected": "5/2"
    }
  },
  {
    "id": "ba01a.bartle-sherbert-s4-one-sided-infinite.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 함수의 c에서 오른쪽 극한이 2이고 왼쪽 극한이 5라면 c에서 함수값을 적절히 정하여 양쪽 극한을 존재하게 할 수 있다.",
    "why": "삭제근방에서의 함수값만 극한을 결정한다. 서로 다른 좌우 극한을 바꿀 수 없다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("bartle-sherbert",4,[
  "ba01a.bartle-sherbert-s4-epsilon-delta",
  "ba01a.bartle-sherbert-s4-sequential-limits",
  "ba01a.bartle-sherbert-s4-one-sided-infinite"
]);
MA.challenge.registerTopic("ba01a.bartle-sherbert-s10-gauge-partitions",[
  {
    "id": "ba01a.bartle-sherbert-s10-gauge-partitions.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌구간 \\([a,b]\\)의 태그 분할 \\((I_i,t_i)\\)가 양의 게이지 \\(\\delta\\)에 대해 세밀하다는 조건은?",
    "why": "각 분할구간은 태그 중심의 열린 게이지 근방에 포함된다.",
    "choices": [
      "\\(\\delta(t_i)=0\\)",
      "\\(t_i\\notin I_i\\)",
      "\\(I_i\\subset(t_i-\\delta(t_i),t_i+\\delta(t_i))\\)",
      "\\(I_i=[a,b]\\) 항상"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.bartle-sherbert-s10-gauge-partitions.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 닫힌구간의 모든 양의 게이지에 대해 세밀한 태그 분할의 존재를 보장하는 결과는?",
    "why": "쿠쟁 보조정리는 양의 게이지에 대해 유한한 세밀한 태그 분할을 보장한다.",
    "choices": [
      "쿠쟁 보조정리",
      "중간값정리",
      "로피탈 법칙",
      "베르 범주 정리"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01a.bartle-sherbert-s10-gauge-partitions.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\([0,2]\\) 위 상수함수 \\(f=4\\)의 게이지 적분값은?",
    "why": "모든 태그 분할의 합은 \\(4(2-0)=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.registerTopic("ba01a.bartle-sherbert-s10-improper-integrals",[
  {
    "id": "ba01a.bartle-sherbert-s10-improper-integrals.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한구간에서 비음수 르벡 적분가능 함수 f의 일반화 리만(게이지) 적분은?",
    "why": "르벡 적분가능 함수는 게이지 적분가능하고 두 값이 일치한다.",
    "choices": [
      "항상 무한대",
      "르벡 적분값과 같다",
      "르벡 적분값의 제곱",
      "항상 0"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.bartle-sherbert-s10-improper-integrals.q02",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(x)=x^{-2/3}\\) (\\(0<x\\le8\\)), \\(f(0)=0\\)이다. \\([0,8]\\)의 게이지 적분값은?",
    "why": "수렴하는 이상적분으로 \\([3x^{1/3}]_0^8=6\\)이다.",
    "choices": [
      "\\(6\\)",
      "\\(3\\)",
      "\\(8\\)",
      "발산"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01a.bartle-sherbert-s10-improper-integrals.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([1,\\infty)\\)에서 \\(x^{-3}\\)의 이상적분값을 구하라.",
    "why": "원시함수는 \\(-1/(2x^2)\\)이고 무한대에서 0으로 간다.",
    "written": {
      "type": "rational",
      "expected": "1/2"
    }
  }
]);
MA.challenge.registerTopic("ba01a.bartle-sherbert-s10-convergence",[
  {
    "id": "ba01a.bartle-sherbert-s10-convergence.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([0,1]\\)에서 르벡 적분가능한 함수열 \\(f_n\\)이 가측 f에 점별 수렴하고 모든 n에 대해 \\(\\lvert f_n\\rvert\\le g\\)인 적분가능한 \\(g\\ge0\\)가 있다. 어떤 정리가 적분과 극한의 교환을 보장하는가?",
    "why": "르벡 지배수렴정리를 적용하며 이 경우 게이지 적분값도 동일하다.",
    "choices": [
      "볼차노–바이어슈트라스 정리",
      "평균값정리",
      "지배수렴정리",
      "롤의 정리"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.bartle-sherbert-s10-convergence.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f_n(x)=x/n\\)을 \\([0,2]\\)에서 게이지 적분한다. \\(\\lim_{n\\to\\infty}\\int_0^2f_n(x)\\,dx\\)는?",
    "why": "각 적분은 \\(2/n\\)이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  },
  {
    "id": "ba01a.bartle-sherbert-s10-convergence.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 닫힌구간의 모든 게이지 적분가능 함수는 유계이다.",
    "why": "\\(x^{-1/2}\\)을 \\((0,1]\\)에서 정의하고 0에서 값을 0으로 두면 비유계이지만 적분값 2를 갖는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("bartle-sherbert",10,[
  "ba01a.bartle-sherbert-s10-gauge-partitions",
  "ba01a.bartle-sherbert-s10-improper-integrals",
  "ba01a.bartle-sherbert-s10-convergence"
]);
MA.challenge.registerTopic("ba01a.bartle-sherbert-s11-open-sets",[
  {
    "id": "ba01a.bartle-sherbert-s11-open-sets.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준거리의 실수에서 열린집합 U의 조건은?",
    "why": "U의 각 점 주위에 U에 포함되는 양의 반지름 열린구간이 존재한다.",
    "choices": [
      "모든 점이 내부점",
      "유계이다",
      "모든 점이 고립점",
      "여집합이 비어 있다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01a.bartle-sherbert-s11-open-sets.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수에서 닫힌집합의 임의 교집합은?",
    "why": "여집합은 열린집합의 합집합이므로 열린집합이다.",
    "choices": [
      "닫힌집합",
      "반드시 열린집합",
      "반드시 비유계",
      "반드시 유한집합"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01a.bartle-sherbert-s11-open-sets.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=(-3,-1)\\cup(2,4)\\)의 실수에서 경계에 있는 점의 개수는?",
    "why": "네 구간 끝점만 경계에 속한다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.registerTopic("ba01a.bartle-sherbert-s11-compact-continuity",[
  {
    "id": "ba01a.bartle-sherbert-s11-compact-continuity.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수의 표준위상에서 하이네–보렐 정리에 따른 옹골성의 동치조건은?",
    "why": "실수의 부분집합은 닫히고 유계일 때 그리고 그때에만 옹골이다.",
    "choices": [
      "닫히고 비유계",
      "열리고 유계",
      "가산",
      "닫히고 유계"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.bartle-sherbert-s11-compact-continuity.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연속함수 \\(f(x)=2-x^2\\)에 의한 \\([-1,3]\\)의 상은?",
    "why": "최대값은 2, 최소값은 -7이고 중간값정리로 사이 값도 모두 얻는다.",
    "choices": [
      "\\((-7,2)\\)",
      "\\([-7,1]\\)",
      "\\([-7,2]\\)",
      "\\([1,2]\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.bartle-sherbert-s11-compact-continuity.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "옹골집합 \\(K=\\{-4,-1,2\\}\\) 위에서 연속함수 \\(f(x)=x^2+x\\)의 최대값은?",
    "why": "세 값은 12, 0, 6이므로 최대값은 12이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  }
]);
MA.challenge.registerTopic("ba01a.bartle-sherbert-s11-metric-space",[
  {
    "id": "ba01a.bartle-sherbert-s11-metric-space.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "거리함수 d가 만족해야 하는 삼각부등식은?",
    "why": "두 점의 직접 거리는 중간점을 거치는 거리의 합 이하이다.",
    "choices": [
      "\\(d(x,z)\\le d(x,y)+d(y,z)\\)",
      "\\(x\\ne y\\)이면 \\(d(x,y)<0\\)",
      "\\(d(x,z)\\ge d(x,y)+d(y,z)\\)",
      "\\(d(x,z)=d(x,y)\\) 항상"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01a.bartle-sherbert-s11-metric-space.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^2\\)에 최대거리 \\(d(u,v)=\\max_i\\lvert u_i-v_i\\rvert\\)를 준다. \\(d((2,8),(5,1))\\)는?",
    "why": "좌표 차의 절댓값 중 최대는 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "ba01a.bartle-sherbert-s11-metric-space.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "거리공간에서 서로 다른 두 점 사이의 거리는 반드시 1보다 크다.",
    "why": "실수 표준거리에서 0과 1/2의 거리는 1/2이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("bartle-sherbert",11,[
  "ba01a.bartle-sherbert-s11-open-sets",
  "ba01a.bartle-sherbert-s11-compact-continuity",
  "ba01a.bartle-sherbert-s11-metric-space"
]);
MA.challenge.registerTopic("ba01a.kim-s2-euclidean-geometry",[
  {
    "id": "ba01a.kim-s2-euclidean-geometry.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 공간 \\(\\mathbb R^3\\)에서 벡터 \\(v=(a,b,c)\\)의 유클리드 노름은?",
    "why": "유클리드 노름은 좌표 제곱합의 제곱근이다.",
    "choices": [
      "\\(a+b+c\\)",
      "\\(a^2+b^2+c^2\\)",
      "\\(\\max(a,b,c)\\)",
      "\\(\\sqrt{a^2+b^2+c^2}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.kim-s2-euclidean-geometry.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 공간 \\(\\mathbb R^2\\)에서 중심 (1,2), 반지름 2인 열린 공에 속하는 점은?",
    "why": "\\((2,3)\\)의 중심까지 거리는 \\(\\sqrt2<2\\)이다.",
    "choices": [
      "\\((0,0)\\)",
      "\\((3,2)\\)",
      "\\((2,3)\\)",
      "\\((1,4)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.kim-s2-euclidean-geometry.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(u=(2,-1,3)\\)과 \\(v=(1,4,2)\\)의 표준 내적을 구하라.",
    "why": "\\(2-4+6=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.registerTopic("ba01a.kim-s2-cauchy-compact",[
  {
    "id": "ba01a.kim-s2-cauchy-compact.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 공간 \\(\\mathbb R^n\\)에서 모든 코시 수열에 대해 성립하는 것은?",
    "why": "각 좌표가 실수의 코시 수열이므로 좌표별 극한으로 수렴한다.",
    "choices": [
      "항상 유한 개의 값만 취함",
      "항상 단조",
      "공간 내에서 수렴",
      "반드시 발산"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.kim-s2-cauchy-compact.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 평면의 다음 집합 중 옹골집합은?",
    "why": "닫힌 원판은 닫히고 유계이다.",
    "choices": [
      "\\(\\{(x,y):x^2+y^2\\le4\\}\\)",
      "\\(\\{(x,y):x^2+y^2<4\\}\\)",
      "\\(\\{(x,y):x>0,y>0\\}\\)",
      "\\(\\{(x,y):y=0\\}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01a.kim-s2-cauchy-compact.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 공간에서 \\(p_n=(2+1/n,3-2/n)\\) (\\(n\\ge1\\))의 극한 좌표를 구하라.",
    "why": "두 좌표의 극한은 각각 2와 3이다.",
    "written": {
      "type": "integer-vector",
      "expected": "(2,3)"
    }
  }
]);
MA.challenge.registerTopic("ba01a.kim-s2-connectedness",[
  {
    "id": "ba01a.kim-s2-connectedness.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 평면에서 다음 집합 중 연결집합은?",
    "why": "직사각형은 볼록이며 임의의 두 점을 선분으로 연결할 수 있다.",
    "choices": [
      "\\(\\{(x,y):y^2=1\\}\\)",
      "\\(\\{(x,y):x\\ne0\\}\\)",
      "\\(\\{(0,0),(1,1)\\}\\)",
      "\\([0,1]\\times[2,3]\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.kim-s2-connectedness.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "평면에서 집합 \\(([0,1]\\times[0,1])\\cup([3,4]\\times[0,1])\\cup\\{(9,9)\\}\\)의 연결성분 수는?",
    "why": "두 직사각형과 한 점은 각각 연결이고 양의 거리로 분리되어 있다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ba01a.kim-s2-connectedness.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유클리드 평면에서 연결집합들의 합집합은 교집합 조건 없이도 항상 연결이다.",
    "why": "서로 다른 한 점 집합 둘의 합집합은 분리된다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("kim",2,[
  "ba01a.kim-s2-euclidean-geometry",
  "ba01a.kim-s2-cauchy-compact",
  "ba01a.kim-s2-connectedness"
]);
MA.challenge.registerTopic("ba01a.kim-s7-continuous-function-space",[
  {
    "id": "ba01a.kim-s7-continuous-function-space.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수값 연속함수공간 \\(C([0,1])\\)에서 최대노름의 정의는?",
    "why": "연속함수의 절댓값은 옹골구간에서 최대값을 갖는다.",
    "choices": [
      "\\(\\lVert f\\rVert_\\infty=\\min_{x\\in[0,1]}\\lvert f(x)\\rvert\\)",
      "\\(\\lVert f\\rVert_\\infty=f(0)\\)",
      "\\(\\lVert f\\rVert_\\infty=\\int_0^1f(x)\\,dx\\)",
      "\\(\\lVert f\\rVert_\\infty=\\max_{x\\in[0,1]}\\lvert f(x)\\rvert\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.kim-s7-continuous-function-space.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "최대노름을 갖춘 \\(C([0,1],\\mathbb R)\\)에서 코시 수열의 극한에 대한 옳은 설명은?",
    "why": "최대노름 코시 조건은 고른 코시 조건이며 연속함수들의 고른 극한은 연속이다.",
    "choices": [
      "극한이 존재하지 않는다",
      "연속함수로 최대노름 수렴한다",
      "극한은 반드시 불연속",
      "반드시 상수로 수렴"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.kim-s7-continuous-function-space.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(x)=3x-1\\), \\(g(x)=x+2\\)를 \\([0,1]\\) 위의 실수값 연속함수로 본다. 최대노름 거리 \\(\\lVert f-g\\rVert_\\infty\\)는?",
    "why": "차는 \\(2x-3\\)이고 절댓값의 최대는 x=0에서 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.registerTopic("ba01a.kim-s7-sequence-spaces",[
  {
    "id": "ba01a.kim-s7-sequence-spaces.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 수열공간 \\(\\ell^2\\)의 원소에 대한 조건은?",
    "why": "좌표 제곱들의 무한급수가 유한해야 한다.",
    "choices": [
      "모든 n에서 \\(x_n=0\\)",
      "\\(\\sum_{n=1}^\\infty x_n^2=\\infty\\)",
      "모든 n에서 \\(x_n=1\\)",
      "\\(\\sum_{n=1}^\\infty x_n^2<\\infty\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.kim-s7-sequence-spaces.q02",
    "language": "ko",
    "difficulty": 3,
    "prompt": "다음 중 \\(\\ell^2\\)에는 속하지만 \\(\\ell^1\\)에는 속하지 않는 실수 수열은? \\(n\\ge1\\)이다.",
    "why": "제곱급수 \\(\\sum 1/n^2\\)는 수렴하고 조화급수 \\(\\sum 1/n\\)은 발산한다.",
    "choices": [
      "\\((1/\\sqrt n)_n\\)",
      "\\((1/n^2)_n\\)",
      "\\((1/n)_n\\)",
      "\\((1)_n\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.kim-s7-sequence-spaces.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\ell^2\\)에서 수열 \\(x=(3,-4,0,0,\\ldots)\\)의 표준 노름은?",
    "why": "\\(\\sqrt{9+16}=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.registerTopic("ba01a.kim-s7-improper-integrable-spaces",[
  {
    "id": "ba01a.kim-s7-improper-integrable-spaces.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([1,\\infty)\\)에서 실수 함수 f와 g가 각각 제곱적분가능하다. 코시–슈바르츠 부등식으로 얻는 것은? 적분은 이상적분으로 해석하며 f,g는 연속이다.",
    "why": "유한구간에서 부등식을 적용하고 상한을 무한대로 보내면 곱의 절댓값도 적분가능하다.",
    "choices": [
      "\\(\\int_1^\\infty f^2=\\int_1^\\infty g^2\\)",
      "\\(\\int_1^\\infty\\lvert fg\\rvert\\le(\\int_1^\\infty f^2)^{1/2}(\\int_1^\\infty g^2)^{1/2}\\)",
      "\\(\\int_1^\\infty fg=0\\)",
      "\\(\\int_1^\\infty\\lvert fg\\rvert=\\infty\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.kim-s7-improper-integrable-spaces.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(x)=x^{-2}\\) (\\(x\\ge1\\))의 제곱적분 \\(\\int_1^\\infty f(x)^2\\,dx\\)를 구하라.",
    "why": "\\(\\int_1^\\infty x^{-4}\\,dx=1/3\\)이다.",
    "written": {
      "type": "rational",
      "expected": "1/3"
    }
  },
  {
    "id": "ba01a.kim-s7-improper-integrable-spaces.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\([1,\\infty)\\)에서 연속인 실수값 제곱적분가능 함수는 반드시 절대적분가능하다. 여기서 적분은 이상적분이다.",
    "why": "\\(f(x)=1/x\\)는 제곱의 적분은 유한하지만 절댓값의 적분은 발산한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("kim",7,[
  "ba01a.kim-s7-continuous-function-space",
  "ba01a.kim-s7-sequence-spaces",
  "ba01a.kim-s7-improper-integrable-spaces"
]);
MA.challenge.registerTopic("ba01a.kim-s8-parameter-continuity",[
  {
    "id": "ba01a.kim-s8-parameter-continuity.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(h:[0,1]\\times[0,2]\\to\\mathbb R\\)가 연속이다. \\(F(t)=\\int_0^1h(x,t)\\,dx\\)에 대해 반드시 성립하는 것은? 적분은 리만 적분이다.",
    "why": "옹골 직사각형 위 고른연속성으로 t의 변화에 따른 적분 오차가 0으로 간다.",
    "choices": [
      "F는 항상 양수",
      "F는 반드시 미분가능",
      "F는 연속",
      "F는 상수"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.kim-s8-parameter-continuity.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "h와 \\(\\partial_t h\\)가 \\([0,1]\\times[-1,1]\\)에서 연속일 때 \\(F(t)=\\int_0^1h(x,t)\\,dx\\)의 \\(-1<t<1\\)에서 도함수는?",
    "why": "연속인 편도함수의 고른연속성을 이용하여 미분과 리만 적분을 교환한다.",
    "choices": [
      "\\(\\int_0^1\\partial_t h(x,t)\\,dx\\)",
      "\\(0\\)",
      "\\(h(1,t)-h(0,t)\\)",
      "\\(\\int_0^1\\partial_x h(x,t)\\,dx\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01a.kim-s8-parameter-continuity.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(t)=\\int_0^2(tx^2+t^2)\\,dx\\)일 때 \\(F'(1)\\)을 구하라.",
    "why": "적분 안에서 미분하여 \\(\\int_0^2(x^2+2)\\,dx=8/3+4=20/3\\)이다.",
    "written": {
      "type": "rational",
      "expected": "20/3"
    }
  }
]);
MA.challenge.registerTopic("ba01a.kim-s8-gamma-integral",[
  {
    "id": "ba01a.kim-s8-gamma-integral.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 \\(s>0\\)의 감마함수 정의는?",
    "why": "감마함수는 양의 반직선에서 거듭제곱과 지수감쇠의 곱을 이상적분한다.",
    "choices": [
      "\\(\\int_0^1 x^{s-1}\\,dx\\)",
      "\\(\\int_0^\\infty e^{-sx}\\,dx\\)",
      "\\(\\int_0^\\infty x^se^x\\,dx\\)",
      "\\(\\int_0^\\infty x^{s-1}e^{-x}\\,dx\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.kim-s8-gamma-integral.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 \\(s>0\\)에서 \\(\\int_0^\\infty x^{s-1}e^{-4x}\\,dx\\)를 감마함수로 표현하면?",
    "why": "\\(u=4x\\)를 대입하면 계수는 \\(4^{-s}\\)이다.",
    "choices": [
      "\\(4^{-1}\\Gamma(s)\\) 항상",
      "\\(4^{-s}\\Gamma(s)\\)",
      "\\(\\Gamma(4s)\\)",
      "\\(4^s\\Gamma(s)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.kim-s8-gamma-integral.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\Gamma(4)\\)의 값을 구하라.",
    "why": "\\(\\Gamma(1)=1\\)과 점화식으로 \\(3!=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.registerTopic("ba01a.kim-s8-integral-transform",[
  {
    "id": "ba01a.kim-s8-integral-transform.q01",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(s>2\\)에서 \\(f(t)=e^{2t}\\) (\\(t\\ge0\\))의 라플라스 변환 \\(\\mathcal Lf(s)=\\int_0^\\infty e^{-st}f(t)\\,dt\\)는?",
    "why": "감쇠율은 \\(s-2>0\\)이므로 적분값은 그 역수이다.",
    "choices": [
      "\\(1/(s+2)\\)",
      "\\(1/(s-2)\\)",
      "\\(s-2\\)",
      "\\(e^{2s}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.kim-s8-integral-transform.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathcal Lf(s)=\\int_0^\\infty e^{-st}f(t)\\,dt\\)에서 \\(f(t)=t\\)일 때 \\(\\mathcal Lf(2)\\)를 구하라.",
    "why": "부분적분 또는 감마함수로 \\(1/2^2=1/4\\)이다.",
    "written": {
      "type": "rational",
      "expected": "1/4"
    }
  },
  {
    "id": "ba01a.kim-s8-integral-transform.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연속함수 \\(f(t)=e^t\\) (\\(t\\ge0\\))의 라플라스 적분 \\(\\int_0^\\infty e^{-st}f(t)\\,dt\\)는 모든 실수 \\(s>0\\)에서 수렴한다.",
    "why": "적분함수는 \\(e^{-(s-1)t}\\)이며 s가 1 이하이면 적분이 발산한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("kim",8,[
  "ba01a.kim-s8-parameter-continuity",
  "ba01a.kim-s8-gamma-integral",
  "ba01a.kim-s8-integral-transform"
]);
MA.challenge.registerTopic("ba01a.pma-s2-countability",[
  {
    "id": "ba01a.pma-s2-countability.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "집합 A가 가산무한이라는 말의 의미는?",
    "why": "자연수 전체와 A 사이에 전단사 함수가 존재한다.",
    "choices": [
      "\\(\\mathbb R\\)과 전단사",
      "A가 공집합",
      "A가 유한",
      "\\(\\mathbb N\\)과 전단사"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.pma-s2-countability.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "다음 중 비가산 집합은?",
    "why": "비퇴화 실수구간은 비가산이고 나머지는 가산이다.",
    "choices": [
      "\\(\\mathbb Z\\times\\mathbb Z\\)",
      "\\(\\{n^2:n\\in\\mathbb N\\}\\)",
      "\\([2,3]\\)",
      "\\(\\mathbb Q\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.pma-s2-countability.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 유한집합 A, B의 원소 수가 각각 4, 7이고 교집합의 원소 수가 2이다. 합집합의 원소 수는?",
    "why": "포함배제 원리로 \\(4+7-2=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  }
]);
MA.challenge.registerTopic("ba01a.pma-s2-metric-topology",[
  {
    "id": "ba01a.pma-s2-metric-topology.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "거리공간 X에서 A의 집적점 p에 대한 조건은?",
    "why": "모든 양의 반지름 열린 공이 p와 다른 A의 점을 포함해야 한다.",
    "choices": [
      "p가 고립점",
      "모든 근방이 \\(A\\setminus\\{p\\}\\)와 만남",
      "p가 A에 속하기만 하면 됨",
      "어떤 근방 하나가 A와 만남"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.pma-s2-metric-topology.q02",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 표준위상에서 집합 \\(A=\\{1/n:n\\ge2\\}\\cup\\{3\\}\\)의 집적점 집합은?",
    "why": "역수 수열의 유일한 집적점은 0이고 3은 고립점이다.",
    "choices": [
      "\\(A\\)",
      "\\(A\\cup\\{0\\}\\)",
      "\\(\\{0,3\\}\\)",
      "\\(\\{0\\}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01a.pma-s2-metric-topology.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수에서 \\(A=\\{2,4\\}\\cup\\{6+1/n:n\\ge1\\}\\)이다. A의 고립점 중 6 미만인 정수들의 집합을 구하라.",
    "why": "6 미만의 A의 원소는 2와 4뿐이며 모두 고립점이다.",
    "written": {
      "type": "integer-set",
      "expected": "{2,4}"
    }
  }
]);
MA.challenge.registerTopic("ba01a.pma-s2-compact-connected",[
  {
    "id": "ba01a.pma-s2-compact-connected.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "거리공간에서 옹골집합 K 안의 닫힌집합들의 족이 유한교차성질을 갖는다면?",
    "why": "전체 교집합이 비었다면 여집합들이 K를 덮고 유한 부분덮개가 존재하여 모순이다.",
    "choices": [
      "전체 교집합이 반드시 한 점",
      "K는 유한집합",
      "전체 교집합이 비어 있지 않다",
      "집합들이 모두 같다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.pma-s2-compact-connected.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수에서 \\(E=[-2,-1]\\cup[0,1]\\cup[4,6]\\)의 연결성분 개수를 구하라.",
    "why": "세 구간은 각각 연결이고 서로 양의 간격으로 분리되어 있다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ba01a.pma-s2-compact-connected.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수의 모든 비어 있지 않은 완전집합은 내부가 비어 있지 않다.",
    "why": "표준 칸토어 집합은 비어 있지 않은 완전집합이지만 내부가 비어 있다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("pma",2,[
  "ba01a.pma-s2-countability",
  "ba01a.pma-s2-metric-topology",
  "ba01a.pma-s2-compact-connected"
]);
MA.challenge.registerTopic("ba01a.pma-s8-power-series-exponential",[
  {
    "id": "ba01a.pma-s8-power-series-exponential.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 지수함수 \\(e^z\\)를 정의하는 모든 \\(z\\in\\mathbb C\\)에서 수렴하는 급수는?",
    "why": "지수급수의 n번째 계수는 \\(1/n!\\)이고 비율판정법으로 수렴반경이 무한대이다.",
    "choices": [
      "\\(\\sum_{n=0}^\\infty n!z^n\\)",
      "\\(\\sum_{n=1}^\\infty z^n/n\\)",
      "\\(\\sum_{n=0}^\\infty z^n/n!\\)",
      "\\(\\sum_{n=0}^\\infty z^n\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.pma-s8-power-series-exponential.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 \\(x>0\\)에서 자연로그의 도함수는?",
    "why": "지수함수의 역함수 미분법으로 도함수는 \\(1/x\\)이다.",
    "choices": [
      "\\(1/x\\)",
      "\\(\\log x\\)",
      "\\(e^x\\)",
      "\\(x\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01a.pma-s8-power-series-exponential.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(e^{3x}\\)의 원점 거듭제곱급수에서 \\(x^2\\)의 계수를 구하라.",
    "why": "지수급수에 \\(3x\\)를 대입하면 \\(3^2/2!=9/2\\)이다.",
    "written": {
      "type": "rational",
      "expected": "9/2"
    }
  }
]);
MA.challenge.registerTopic("ba01a.pma-s8-trigonometric-fourier",[
  {
    "id": "ba01a.pma-s8-trigonometric-fourier.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 \\(\\theta\\)에 대한 \\(e^{i\\theta}\\)의 표현은?",
    "why": "지수급수의 짝수항과 홀수항을 분리하면 코사인과 사인 급수가 된다.",
    "choices": [
      "\\(e^\\theta\\)",
      "\\(\\sin\\theta+i\\cos\\theta\\)",
      "\\(\\cos\\theta+i\\sin\\theta\\)",
      "\\(\\cos\\theta-i\\sin\\theta\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.pma-s8-trigonometric-fourier.q02",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(2\\pi\\)-주기 함수 \\(f(x)=2+3\\cos(2x)\\)의 실수 푸리에 전개를 \\(a_0/2+\\sum_{n\\ge1}(a_n\\cos nx+b_n\\sin nx)\\)로 쓴다. \\(a_0,a_2\\)는?",
    "why": "상수항은 \\(a_0/2=2\\)이고 코사인 직교성으로 \\(a_2=3\\)이다.",
    "choices": [
      "\\((4,6)\\)",
      "\\((4,3)\\)",
      "\\((2,3)\\)",
      "\\((0,3)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01a.pma-s8-trigonometric-fourier.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\sin(5x)\\)의 원점 거듭제곱급수에서 \\(x\\)의 계수는?",
    "why": "사인 급수의 첫 항은 \\(5x\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.registerTopic("ba01a.pma-s8-gamma-function",[
  {
    "id": "ba01a.pma-s8-gamma-function.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 \\(x>0\\)에 대해 감마함수의 점화식은?",
    "why": "정의 적분에 부분적분을 적용하면 \\(\\Gamma(x+1)=x\\Gamma(x)\\)이다.",
    "choices": [
      "\\(\\Gamma(x+1)=x^2\\Gamma(x)\\)",
      "\\(\\Gamma(x+1)=\\Gamma(x)+1\\)",
      "\\(\\Gamma(x+1)=x\\Gamma(x)\\)",
      "\\(\\Gamma(x+1)=\\Gamma(x)/x\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01a.pma-s8-gamma-function.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\Gamma(6)/\\Gamma(4)\\)를 구하라.",
    "why": "점화식을 적용하면 \\(5\\cdot4=20\\)이다.",
    "written": {
      "type": "integer",
      "expected": "20"
    }
  },
  {
    "id": "ba01a.pma-s8-gamma-function.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 s에 대한 감마함수 정의 이상적분 \\(\\int_0^\\infty t^{s-1}e^{-t}\\,dt\\)는 s=0에서도 수렴한다.",
    "why": "s=0에서 적분함수는 0 근방에서 \\(1/t\\)와 같은 차수이므로 발산한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("pma",8,[
  "ba01a.pma-s8-power-series-exponential",
  "ba01a.pma-s8-trigonometric-fourier",
  "ba01a.pma-s8-gamma-function"
]);
MA.challenge.registerTopic("ba01b.pma-s10-forms",[
  {
    "id": "ba01b.pma-s10-forms.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 좌표공간 \\(\\mathbb R^3\\)에서 2-형식은 어느 것인가?",
    "why": "2-형식은 두 1-형식의 쐐기곱을 계수로 결합한다.",
    "choices": [
      "\\(xyz\\)",
      "\\(z\\,dx\\wedge dy\\)",
      "\\(z\\,dx\\)",
      "\\(dx\\wedge dy\\wedge dz\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01b.pma-s10-forms.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\omega=(2x+y)dy+3y\\,dx\\)일 때 \\(d\\omega=c\\,dx\\wedge dy\\)의 \\(c\\)는?",
    "why": "\\(c=\\partial_x(2x+y)-\\partial_y(3y)=2-3=-1\\).",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "ba01b.pma-s10-forms.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(u,v)=(u+v,2u-v)\\)일 때 \\(F^*(dx\\wedge dy)\\)는?",
    "why": "야코비안 행렬식은 \\(-1-2=-3\\)이다.",
    "choices": [
      "\\(3du\\wedge dv\\)",
      "\\(du\\wedge dv\\)",
      "\\(0\\)",
      "\\(-3du\\wedge dv\\)"
    ],
    "answerIndex": 3
  }
]);
MA.challenge.registerTopic("ba01b.pma-s10-chains",[
  {
    "id": "ba01b.pma-s10-chains.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "매끄러운 곡선 \\(\\gamma:[0,1]\\to\\mathbb R^2\\)에서 1-형식을 적분하려면 무엇을 하는가?",
    "why": "당김형식은 매개변수 구간 위의 1-형식이다.",
    "choices": [
      "\\(\\gamma^*\\omega\\)를 구간에서 적분",
      "곡선의 길이만 적분",
      "계수를 항상 절댓값으로 바꿈",
      "외미분만 적분"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01b.pma-s10-chains.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\gamma(t)=(t,t^2)\\), \\(0\\le t\\le1\\) 방향에서 \\(\\int_\\gamma y\\,dx\\)는?",
    "why": "당김형식은 \\(t^2dt\\)이므로 적분은 \\(1/3\\)이다.",
    "written": {
      "type": "rational",
      "expected": "1/3"
    }
  },
  {
    "id": "ba01b.pma-s10-chains.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "매끄러운 유향 2-사슬 \\(C\\)와 그 근방의 매끄러운 1-형식 \\(\\omega\\)에 대해 경계 방향을 유도된 방향으로 잡으면?",
    "why": "스토크스 정리는 외미분 적분을 경계 적분으로 바꾼다.",
    "choices": [
      "\\(\\int_C d\\omega=0\\) 항상",
      "\\(\\int_{\\partial C}\\omega=1\\) 항상",
      "\\(\\int_C d\\omega=\\int_{\\partial C}\\omega\\)",
      "\\(\\int_C d\\omega=-\\int_{\\partial C}\\omega\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ba01b.pma-s10-exactness",[
  {
    "id": "ba01b.pma-s10-exactness.q01",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^2\\setminus\\{0\\}\\)에서 닫혔으나 완전하지 않은 1-형식은?",
    "why": "각도 1-형식의 반시계 단위원 적분은 \\(2\\pi\\)이며 외미분은 0이다.",
    "choices": [
      "\\(dx\\)",
      "\\(d(xy)\\)",
      "\\(x\\,dy\\)",
      "\\((-y\\,dx+x\\,dy)/(x^2+y^2)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01b.pma-s10-exactness.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(x,y)=x^2+xy\\)이고 곡선이 \\((1,0)\\)에서 \\((2,1)\\)로 향할 때 \\(\\int_\\gamma df\\)는? 곡선은 조각별 매끄럽다.",
    "why": "끝점 값의 차이 \\(6-1=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ba01b.pma-s10-exactness.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "열린 집합 위 매끄러운 완전 1-형식은 항상 닫혀 있다.",
    "why": "\\(d(df)=0\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("pma",10,[
  "ba01b.pma-s10-forms",
  "ba01b.pma-s10-chains",
  "ba01b.pma-s10-exactness"
]);
MA.challenge.registerTopic("ba01b.spivak-com-s1-norms",[
  {
    "id": "ba01b.spivak-com-s1-norms.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^2\\)의 표준 유클리드 노름은?",
    "why": "내적 자기 자신 값의 제곱근이다.",
    "choices": [
      "\\(x^2+y^2\\)",
      "\\(\\max(x,y)\\)",
      "\\(\\sqrt{x^2+y^2}\\)",
      "\\(x+y\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01b.spivak-com-s1-norms.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 내적에서 \\((2,-3,1)\\cdot(4,1,-2)\\)를 구하라.",
    "why": "\\(8-3-2=3\\).",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ba01b.spivak-com-s1-norms.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 공간에서 \\(u,v\\)가 영벡터가 아닐 때 코시-슈바르츠 부등식의 등호 조건은?",
    "why": "등호는 두 벡터가 선형종속일 때 정확히 성립한다.",
    "choices": [
      "선형종속",
      "직교",
      "길이가 같음",
      "합이 영벡터가 아님"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ba01b.spivak-com-s1-subsets",[
  {
    "id": "ba01b.spivak-com-s1-subsets.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^2\\)에서 집합 \\(A\\)가 열려 있다는 조건은?",
    "why": "각 점마다 집합에 포함되는 양의 반지름 열린 공이 존재해야 한다.",
    "choices": [
      "집합이 유계",
      "각 점에 그런 열린 공이 존재",
      "하나의 점에만 열린 공 존재",
      "경계점 모두 포함"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01b.spivak-com-s1-subsets.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=[-2,3]\\times[1,4]\\)에서 원점까지의 최소 유클리드 거리는?",
    "why": "\\(y\\ge1\\)이고 \\((0,1)\\)에서 거리 1을 달성한다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ba01b.spivak-com-s1-subsets.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계이지만 콤팩트하지 않은 \\(\\mathbb R^2\\)의 집합은?",
    "why": "구멍 뚫린 원판은 원점을 극한점으로 가지지만 포함하지 않아 닫히지 않았다.",
    "choices": [
      "\\(\\{x:\\|x\\|\\le1\\}\\)",
      "\\(\\{(1,2)\\}\\)",
      "\\([0,1]^2\\)",
      "\\(\\{x:0<\\|x\\|\\le1\\}\\)"
    ],
    "answerIndex": 3
  }
]);
MA.challenge.registerTopic("ba01b.spivak-com-s1-continuity",[
  {
    "id": "ba01b.spivak-com-s1-continuity.q01",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(0,0)=0\\)이고 그 외에서 \\(f(x,y)=xy/(x^2+y^2)\\)일 때 원점에서의 연속성 및 극한에 대한 올바른 판단은?",
    "why": "\\(y=x\\)에서는 값이 \\(1/2\\)이고 \\(y=0\\)에서는 0이므로 극한이 없다.",
    "choices": [
      "불연속",
      "연속이며 극한 0",
      "극한 \\(1/2\\)",
      "모든 방향에서 극한 0"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01b.spivak-com-s1-continuity.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(x,y)=(x-y,2x+y)\\)에 대해 \\(F(x,y)=(-5,11)\\)인 \\((x,y)\\)를 정수벡터로 입력하라.",
    "why": "두 식을 더해 \\(3x=6\\)을 얻고 \\(x=2,y=7\\)이다.",
    "written": {
      "type": "integer-vector",
      "expected": "(2,7)"
    }
  },
  {
    "id": "ba01b.spivak-com-s1-continuity.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연속함수 \\(f:\\mathbb R^2\\to\\mathbb R\\)와 열린 집합 \\(U\\subseteq\\mathbb R\\)에 대해 \\(f^{-1}(U)\\)는 열린 집합이다.",
    "why": "연속성의 열린집합 역상 특성이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("spivak-com",1,[
  "ba01b.spivak-com-s1-norms",
  "ba01b.spivak-com-s1-subsets",
  "ba01b.spivak-com-s1-continuity"
]);
MA.challenge.registerTopic("ba01b.tao-a1-s2-peano",[
  {
    "id": "ba01b.tao-a1-s2-peano.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "자연수에 0을 포함할 때 페아노 공리에서 0과 후속자 \\(S\\)에 대한 조건은?",
    "why": "0은 어떠한 자연수의 후속자도 아니다.",
    "choices": [
      "\\(S(0)=0\\)",
      "모든 자연수는 후속자",
      "\\(S\\)는 상수함수",
      "모든 \\(n\\)에 대해 \\(S(n)\\ne0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01b.tao-a1-s2-peano.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S^k\\)를 \\(k\\)회 후속자 합성이라 할 때 \\(S^3(S^4(0))\\)을 자연수로 입력하라.",
    "why": "총 일곱 번 후속자를 적용한다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "ba01b.tao-a1-s2-peano.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "명제 \\(P(n)\\)을 모든 자연수에 대해 증명할 충분조건은?",
    "why": "기초 단계와 모든 자연수에 대한 귀납 단계가 필요하다.",
    "choices": [
      "모든 \\(n\\)에 대해 \\(P(n)\\Rightarrow P(S(n))\\)만",
      "\\(P(0)\\) 및 모든 \\(n\\)에 대해 \\(P(n)\\Rightarrow P(S(n))\\)",
      "\\(P(0)\\)만",
      "\\(P(1)\\)만"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ba01b.tao-a1-s2-addition",[
  {
    "id": "ba01b.tao-a1-s2-addition.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 번째 변수에 대한 재귀로 자연수 덧셈을 정의할 때 올바른 규칙은?",
    "why": "0을 더하면 그대로이고 후속자를 더하면 합의 후속자가 된다.",
    "choices": [
      "\\(a+0=a,\\ a+S(b)=a+b\\)",
      "\\(a+0=S(a),\\ a+S(b)=a+b\\)",
      "\\(a+0=a,\\ a+S(b)=S(a+b)\\)",
      "\\(a+0=0,\\ a+S(b)=S(a+b)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01b.tao-a1-s2-addition.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자연수 \\(n\\)이 \\(n+4=11\\)을 만족한다. \\(n\\)은?",
    "why": "\\(7+4=11\\)이고 덧셈 소거법칙으로 유일하다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "ba01b.tao-a1-s2-addition.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자연수에서 \\(a<b\\)를 \\(b=a+c\\)인 양의 자연수 \\(c\\)의 존재로 정의한다. 반드시 성립하는 것은?",
    "why": "두 변에 \\(d\\)를 더해도 같은 양의 차이 \\(c\\)가 남는다.",
    "choices": [
      "모든 자연수 \\(d\\)에 대해 \\(a+d<b+d\\)",
      "\\(b<a\\)",
      "\\(a=b\\)",
      "\\(a+1=b\\) 항상"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ba01b.tao-a1-s2-multiplication",[
  {
    "id": "ba01b.tao-a1-s2-multiplication.q01",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자연수 \\(a,b,c\\)에 대해 \\(ab=ac\\)에서 \\(b=c\\)를 보장하는 추가 조건은?",
    "why": "양의 자연수에 의한 곱셈은 엄격한 순서를 보존한다.",
    "choices": [
      "\\(b<c\\)가 가능함",
      "\\(a>0\\)",
      "\\(a=0\\)",
      "\\(b+c>0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01b.tao-a1-s2-multiplication.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자연수 \\(n\\)에 대해 \\(3(n+2)=2n+26\\)이다. \\(n\\)은?",
    "why": "분배법칙으로 \\(2n+(n+6)=2n+26\\)이고 소거하면 \\(n+6=26\\)이다. 따라서 20이다.",
    "written": {
      "type": "integer",
      "expected": "20"
    }
  },
  {
    "id": "ba01b.tao-a1-s2-multiplication.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 자연수 \\(a,b,c\\)에 대해 \\(ab=ac\\)이면 \\(b=c\\)이다.",
    "why": "\\(a=0,b=1,c=2\\)가 반례이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("tao-a1",2,[
  "ba01b.tao-a1-s2-peano",
  "ba01b.tao-a1-s2-addition",
  "ba01b.tao-a1-s2-multiplication"
]);
MA.challenge.registerTopic("ba01b.tao-a1-s4-integers",[
  {
    "id": "ba01b.tao-a1-s4-integers.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 구성에서 자연수쌍 \\((a,b)\\)가 \\(a-b\\)를 나타낸다. \\((a,b)\\sim(c,d)\\)의 조건은?",
    "why": "차이가 같다는 조건을 자연수 덧셈만으로 표현한다.",
    "choices": [
      "\\(a+d=b+c\\)",
      "\\(a+c=b+d\\)",
      "\\(ab=cd\\)",
      "\\(a=b\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01b.tao-a1-s4-integers.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 \\((3,8)\\)과 \\((5,2)\\)의 합을 정수로 입력하라. \\((a,b)\\)는 \\(a-b\\)를 뜻한다.",
    "why": "\\(-5+3=-2\\).",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "ba01b.tao-a1-s4-integers.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 \\(a<0\\) 및 \\(b<0\\)에 대해 항상 성립하는 것은?",
    "why": "두 음수의 곱은 양수이다.",
    "choices": [
      "\\(a+b>0\\)",
      "\\(a=b\\)",
      "\\(ab>0\\)",
      "\\(ab<0\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ba01b.tao-a1-s4-rationals",[
  {
    "id": "ba01b.tao-a1-s4-rationals.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 \\(a,b,c,d\\)와 \\(b,d\\ne0\\)에 대해 유리수 \\(a/b=c/d\\)의 조건은?",
    "why": "분모가 0이 아니므로 교차곱으로 판정한다.",
    "choices": [
      "\\(ac=bd\\)",
      "\\(a=c\\) 항상",
      "\\(b=d\\) 항상",
      "\\(ad=bc\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01b.tao-a1-s4-rationals.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유리수 \\(-7/12+5/18\\)을 기약분수로 입력하라.",
    "why": "공통분모 36을 쓰면 \\((-21+10)/36=-11/36\\)이다.",
    "written": {
      "type": "rational",
      "expected": "-11/36"
    }
  },
  {
    "id": "ba01b.tao-a1-s4-rationals.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리수 \\(a<b\\) 사이의 유리수를 항상 주는 식은?",
    "why": "중점과 양 끝점의 차이는 각각 \\((b-a)/2>0\\)이다.",
    "choices": [
      "\\(b-a\\)",
      "\\((a+b)/2\\)",
      "\\(a+b\\)",
      "\\(ab\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ba01b.tao-a1-s4-order",[
  {
    "id": "ba01b.tao-a1-s4-order.q01",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리수에서 \\(x^2<2\\)인 양수 중 최대 원소가 있다는 주장을 반박하는 근거는?",
    "why": "\\(x\\)가 조건을 만족하면 \\(y=(2x+2)/(x+2)\\)는 유리수이고 \\(y-x=(2-x^2)/(x+2)>0\\), \\(2-y^2=2(2-x^2)/(x+2)^2>0\\)이다.",
    "choices": [
      "2가 집합의 원소이다",
      "모든 후보가 음수이다",
      "모든 후보보다 큰 조건 만족 유리수를 만들 수 있다",
      "집합이 비어 있다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01b.tao-a1-s4-order.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(-3/4<x<5/4\\)를 만족하는 정수 \\(x\\)의 개수는?",
    "why": "가능한 정수는 0과 1이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ba01b.tao-a1-s4-order.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유리수 \\(a<b\\)와 \\(c<0\\)에 대해 \\(ac>bc\\)이다.",
    "why": "음수 곱셈은 부등호 방향을 뒤집는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("tao-a1",4,[
  "ba01b.tao-a1-s4-integers",
  "ba01b.tao-a1-s4-rationals",
  "ba01b.tao-a1-s4-order"
]);
MA.challenge.registerTopic("ba01b.tao-a1-s8-cardinality",[
  {
    "id": "ba01b.tao-a1-s8-cardinality.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "집합이 가산무한이라는 뜻은?",
    "why": "자연수 전체와 일대일대응이 존재한다.",
    "choices": [
      "상한 존재",
      "\\(\\mathbb N\\)과 전단사 존재",
      "유한집합임",
      "\\(\\mathbb R\\)과 전단사 존재"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01b.tao-a1-s8-cardinality.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "0부터 시작하는 자연수에서 짝수 집합으로 가는 전단사 \\(f(n)=2n\\)에 대해 \\(f^{-1}(38)\\)은?",
    "why": "\\(2n=38\\)의 해는 19이다.",
    "written": {
      "type": "integer",
      "expected": "19"
    }
  },
  {
    "id": "ba01b.tao-a1-s8-cardinality.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가산무한 집합 \\(A,B\\)에 대해 \\(A\\times B\\)는?",
    "why": "자연수쌍을 대각선 순서로 열거할 수 있다.",
    "choices": [
      "유한",
      "비가산",
      "항상 공집합",
      "가산무한"
    ],
    "answerIndex": 3
  }
]);
MA.challenge.registerTopic("ba01b.tao-a1-s8-sums",[
  {
    "id": "ba01b.tao-a1-s8-sums.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가산 집합 \\(A\\) 위 비음수 함수 \\(f\\)의 합을 순서와 무관하게 정의하는 방법은?",
    "why": "유한 부분합의 상한이 합이며 무한대도 허용한다.",
    "choices": [
      "\\(\\sup_{F\\subset A,\\ F\\text{ finite}}\\sum_{a\\in F}f(a)\\)",
      "유한 부분합의 하한",
      "최대 항만 취함",
      "임의의 단일 항"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01b.tao-a1-s8-sums.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\{1,3,5,\\ldots\\}\\) 위에서 \\(\\sum_{a\\in A}2^{-a}\\)를 계산하라.",
    "why": "첫 항 \\(1/2\\), 공비 \\(1/4\\)인 등비급수이므로 \\(2/3\\)이다.",
    "written": {
      "type": "rational",
      "expected": "2/3"
    }
  },
  {
    "id": "ba01b.tao-a1-s8-sums.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "가산 집합 \\(A\\)에서 실수 함수 \\(f\\)가 \\(\\sum_{a\\in A}\\lvert f(a)\\rvert<\\infty\\)를 만족한다. 열거 순서를 바꾸면?",
    "why": "절대수렴은 재배열에 따른 합의 불변성을 보장한다.",
    "choices": [
      "발산할 수 있다",
      "항의 개수가 유한해진다",
      "합이 보존된다",
      "항상 합이 0이 된다"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ba01b.tao-a1-s8-uncountable",[
  {
    "id": "ba01b.tao-a1-s8-uncountable.q01",
    "language": "ko",
    "difficulty": 3,
    "prompt": "임의의 집합 \\(A\\)에 대해 \\(g:A\\to\\mathcal P(A)\\)가 전사일 수 없는 이유는?",
    "why": "\\(D=\\{a\\in A:a\\notin g(a)\\}\\)가 어떤 \\(g(a)\\)와도 같을 수 없다.",
    "choices": [
      "멱집합이 항상 공집합이다",
      "모든 함수가 단사이다",
      "\\(A\\)는 항상 유한하다",
      "대각선 집합이 상에 없다"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01b.tao-a1-s8-uncountable.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\{1,2,3,4,5,6\\}\\)의 부분집합 중 1을 포함하고 2와 3 중 정확히 하나를 포함하는 집합은 몇 개인가?",
    "why": "2와 3 중 하나를 고르고 4, 5, 6의 포함 여부를 독립적으로 정하므로 \\(2\\cdot2^3=16\\)이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "ba01b.tao-a1-s8-uncountable.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 무한 부분집합 \\(A\\subseteq\\mathbb R\\)은 비가산이다.",
    "why": "\\(\\mathbb N\\)은 실수의 가산무한 부분집합이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("tao-a1",8,[
  "ba01b.tao-a1-s8-cardinality",
  "ba01b.tao-a1-s8-sums",
  "ba01b.tao-a1-s8-uncountable"
]);
MA.challenge.registerTopic("ba01b.wade-s8-vectors",[
  {
    "id": "ba01b.wade-s8-vectors.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 내적을 갖는 \\(\\mathbb R^3\\)에서 \\(u,v\\)가 직교한다는 조건은?",
    "why": "직교는 내적이 0이라는 뜻이다.",
    "choices": [
      "\\(\\|u\\|=\\|v\\|\\)",
      "\\(u=v\\)",
      "\\(u\\cdot v=0\\)",
      "\\(u+v=0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01b.wade-s8-vectors.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(u=(2,1,-2)\\)의 유클리드 노름을 구하라.",
    "why": "\\(\\sqrt{4+1+4}=3\\).",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ba01b.wade-s8-vectors.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(u=(1,2),v=(3,-1)\\)의 내적이 양수일 때 두 벡터 사이 각은?",
    "why": "내적은 1이므로 코사인이 양수이다.",
    "choices": [
      "예각",
      "직각",
      "둔각",
      "평각"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ba01b.wade-s8-planes",[
  {
    "id": "ba01b.wade-s8-planes.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^3\\)에서 \\(n=(1,-2,3)\\)에 수직이고 원점을 지나는 평면은?",
    "why": "법선과 평면 위 벡터의 내적이 0이다.",
    "choices": [
      "\\(x=y=z\\)",
      "\\(x-2y+3z=0\\)",
      "\\(x+2y+3z=0\\)",
      "\\(x-2y+3z=1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01b.wade-s8-planes.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "선형변환 \\(T(x,y)=(2x+y,x-3y)\\)의 \\(T(-1,2)\\)를 구하라.",
    "why": "대입하여 \\((0,-7)\\)이다.",
    "written": {
      "type": "integer-vector",
      "expected": "(0,-7)"
    }
  },
  {
    "id": "ba01b.wade-s8-planes.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T:\\mathbb R^3\\to\\mathbb R^2\\)가 \\(T(x,y,z)=(x+y,y+z)\\)일 때 영공간은?",
    "why": "\\(x=-y,z=-y\\)이므로 한 벡터가 생성한다.",
    "choices": [
      "\\(\\operatorname{span}\\{(1,1,1)\\}\\)",
      "\\(\\{0\\}\\)",
      "\\(\\mathbb R^3\\)",
      "\\(\\operatorname{span}\\{(1,-1,1)\\}\\)"
    ],
    "answerIndex": 3
  }
]);
MA.challenge.registerTopic("ba01b.wade-s8-topology",[
  {
    "id": "ba01b.wade-s8-topology.q01",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\{(x,y):x^2+y^2<4,\\ y\\ne0\\}\\)의 \\(\\mathbb R^2\\)에서의 폐포는?",
    "why": "원판 내부의 빠진 지름과 원주 모두 \\(A\\)의 극한점이다.",
    "choices": [
      "\\(\\{(x,y):x^2+y^2\\le4\\}\\)",
      "\\(A\\)",
      "\\(\\{(x,y):x^2+y^2=4\\}\\)",
      "\\(\\mathbb R^2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01b.wade-s8-topology.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "점 \\((3,4)\\)에서 직선 \\(y=1\\)까지의 최소 유클리드 거리는?",
    "why": "직선 위 점 \\((u,1)\\)까지 거리의 제곱은 \\((u-3)^2+9\\)이며 최소 거리는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ba01b.wade-s8-topology.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 공간의 모든 닫힌 집합은 유계이다.",
    "why": "\\(\\mathbb R^n\\) 자체는 \\(n\\ge1\\)에서 닫혀 있고 유계가 아니다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("wade",8,[
  "ba01b.wade-s8-vectors",
  "ba01b.wade-s8-planes",
  "ba01b.wade-s8-topology"
]);
MA.challenge.registerTopic("ba01b.wade-s9-sequences",[
  {
    "id": "ba01b.wade-s9-sequences.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(x_n\\in\\mathbb R^m\\)이 \\(a\\)로 수렴한다는 뜻은?",
    "why": "임의의 양의 오차에 대해 충분히 뒤의 항은 그 오차보다 가깝다.",
    "choices": [
      "어떤 한 항만 \\(a\\)에 가까움",
      "모든 항이 \\(a\\)와 같음",
      "수열이 유계임",
      "\\(\\forall\\varepsilon>0\\ \\exists N\\ \\forall n\\ge N:\\|x_n-a\\|<\\varepsilon\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01b.wade-s9-sequences.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(n\\ge1\\)에서 \\(x_n=(2+1/n,(3n-1)/n)\\)의 극한을 정수벡터로 입력하라.",
    "why": "성분별 극한은 2와 3이다.",
    "written": {
      "type": "integer-vector",
      "expected": "(2,3)"
    }
  },
  {
    "id": "ba01b.wade-s9-sequences.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^m\\)의 코시 수열에 대해 반드시 성립하는 것은?",
    "why": "유클리드 공간은 완비이므로 모든 코시 수열이 수렴한다.",
    "choices": [
      "발산",
      "공간 안의 점으로 수렴",
      "항이 모두 같음",
      "극한이 반드시 원점"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ba01b.wade-s9-compactness",[
  {
    "id": "ba01b.wade-s9-compactness.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "하이네-보렐 정리에 의해 \\(K\\subseteq\\mathbb R^m\\)가 콤팩트일 필요충분조건은?",
    "why": "유클리드 공간에서는 닫히고 유계인 것이 콤팩트성과 동치이다.",
    "choices": [
      "닫히기만 함",
      "유계이기만 함",
      "닫히고 유계",
      "열리고 유계"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01b.wade-s9-compactness.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(K=[-1,2]\\times[0,3]\\) 위 \\(f(x,y)=2x-y\\)의 최댓값은?",
    "why": "\\(x=2,y=0\\)에서 최대 4를 달성한다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ba01b.wade-s9-compactness.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계 수열이 반드시 수렴하지 않음을 보이는 \\(\\mathbb R^2\\) 수열은?",
    "why": "짝수항과 홀수항의 극한이 서로 다르다.",
    "choices": [
      "\\(((-1)^n,1/n)\\)",
      "\\((1/n,2/n)\\)",
      "\\((2,2)\\)",
      "\\((1+1/n,0)\\)"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ba01b.wade-s9-function-limits",[
  {
    "id": "ba01b.wade-s9-function-limits.q01",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점 이외에서 \\(f(x,y)=x^2y/(x^4+y^2)\\)이다. 원점 극한에 대한 올바른 판단은?",
    "why": "\\(y=x^2\\)에서 \\(1/2\\), \\(y=0\\)에서 0이다.",
    "choices": [
      "극한 \\(1/2\\)",
      "극한 없음",
      "극한 0",
      "극한 1"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01b.wade-s9-function-limits.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\lim_{(x,y)\\to(2,-1)}(x^2+3y)\\)를 구하라.",
    "why": "다항식은 연속이므로 \\(4-3=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ba01b.wade-s9-function-limits.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연속 실수값 함수는 비어 있지 않은 유클리드 콤팩트 집합에서 최댓값을 달성한다.",
    "why": "극값정리의 직접적인 결론이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("wade",9,[
  "ba01b.wade-s9-sequences",
  "ba01b.wade-s9-compactness",
  "ba01b.wade-s9-function-limits"
]);
MA.challenge.registerTopic("ba01b.wade-s13-curves",[
  {
    "id": "ba01b.wade-s13-curves.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "조각별 \\(C^1\\) 유향 곡선 \\(\\gamma:[a,b]\\to\\mathbb R^3\\)을 따라 연속 벡터장 \\(F\\)의 일 적분은?",
    "why": "접선과 벡터장의 내적을 매개변수로 적분한다.",
    "choices": [
      "\\(\\int_a^b F(\\gamma(t))\\cdot\\gamma'(t)dt\\)",
      "\\(\\int_a^b\\|F(\\gamma(t))\\|dt\\)",
      "\\(\\int_a^b\\|\\gamma'(t)\\|dt\\)",
      "\\(\\int_a^b F(\\gamma(t))dt\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01b.wade-s13-curves.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\gamma(t)=(2t,t)\\), \\(0\\le t\\le1\\)의 증가 방향에서 \\(F=(y,x)\\)의 일 적분은?",
    "why": "내적은 \\(4t\\)이므로 적분은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ba01b.wade-s13-curves.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F=\\nabla f\\)이고 \\(f\\)가 \\(C^1\\)일 때 같은 두 끝점을 갖는 조각별 매끄러운 유향 곡선의 일 적분은?",
    "why": "선적분 기본정리에 의해 \\(f\\)의 끝점 차이로 같다.",
    "choices": [
      "항상 양수",
      "항상 0",
      "서로 같다",
      "곡선 길이에 비례한다"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ba01b.wade-s13-green-gauss",[
  {
    "id": "ba01b.wade-s13-green-gauss.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "평면 영역 \\(D\\)의 양의 방향 조각별 매끄러운 경계와 근방의 \\(C^1\\) 함수 \\(P,Q\\)에 대한 그린 정리는?",
    "why": "순환형 그린 정리의 피적분함수는 \\(Q_x-P_y\\)이다.",
    "choices": [
      "\\(\\oint_{\\partial D}Pdx+Qdy=\\iint_D(P_y-Q_x)dA\\)",
      "\\(\\oint_{\\partial D}Pdx+Qdy=\\iint_D(P_x+Q_y)dA\\)",
      "\\(\\oint_{\\partial D}Pdx+Qdy=0\\) 항상",
      "\\(\\oint_{\\partial D}Pdx+Qdy=\\iint_D(Q_x-P_y)dA\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01b.wade-s13-green-gauss.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위 정육면체 \\([0,1]^3\\)의 바깥 방향 경계에서 \\(F=(2x,3y,-z)\\)의 총 플럭스는?",
    "why": "발산은 \\(2+3-1=4\\)이며 부피가 1이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ba01b.wade-s13-green-gauss.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "직사각형 \\([0,2]\\times[0,3]\\)의 반시계 방향 경계에서 \\(\\oint (x-y)dx+(2x+y)dy\\)는?",
    "why": "그린 정리로 \\(Q_x-P_y=3\\)이고 넓이는 6이므로 18이다.",
    "choices": [
      "0",
      "18",
      "-18",
      "6"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ba01b.wade-s13-stokes",[
  {
    "id": "ba01b.wade-s13-stokes.q01",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S=[0,2]\\times[0,1]\\times\\{0\\}\\)에 위쪽 법선을 주고 \\(F=(-y,2x,z)\\)라 하자. 유도된 경계의 순환은?",
    "why": "회전의 세 번째 성분은 3이고 넓이는 2이므로 스토크스 정리에 의해 6이다.",
    "choices": [
      "3",
      "0",
      "6",
      "-6"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01b.wade-s13-stokes.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(F=(0,4x,0)\\)의 회전 \\(\\nabla\\times F\\)의 세 번째 성분은?",
    "why": "\\(\\partial_x(4x)-\\partial_y0=4\\).",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ba01b.wade-s13-stokes.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "스토크스 정리에서 유향 곡면의 방향을 뒤집으면 유도된 경계 방향도 뒤집힌다.",
    "why": "경계 방향은 곡면 방향에 의해 결정된다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("wade",13,[
  "ba01b.wade-s13-curves",
  "ba01b.wade-s13-green-gauss",
  "ba01b.wade-s13-stokes"
]);
MA.challenge.registerTopic("ba01b.zorich2-s9-metric-continuity",[
  {
    "id": "ba01b.zorich2-s9-metric-continuity.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "거리공간 \\((X,d_X),(Y,d_Y)\\) 사이 함수 \\(f\\)가 \\(a\\in X\\)에서 연속이라는 조건은?",
    "why": "입력 거리의 작은 변화로 출력 거리의 임의의 오차를 보장한다.",
    "choices": [
      "\\(f\\)가 전사",
      "\\(\\forall\\varepsilon>0\\ \\exists\\delta>0:d_X(x,a)<\\delta\\Rightarrow d_Y(f(x),f(a))<\\varepsilon\\)",
      "모든 \\(x\\)에 대해 \\(f(x)=f(a)\\)",
      "\\(d_Y(f(x),f(a))=d_X(x,a)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01b.zorich2-s9-metric-continuity.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 거리의 실수 전체에서 \\(f(x)=5x-1\\)에 대해 최적의 전역 Lipschitz 상수를 \\(L\\)이라 하자. \\(1/L\\)은?",
    "why": "두 점의 출력 거리와 입력 거리의 비가 5이다.",
    "written": {
      "type": "rational",
      "expected": "1/5"
    }
  },
  {
    "id": "ba01b.zorich2-s9-metric-continuity.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "거리공간 사이 연속함수 \\(f:X\\to Y\\)에 대해 \\(V\\subseteq Y\\)가 닫혔다면?",
    "why": "열린집합 역상 특성을 여집합에 적용한다.",
    "choices": [
      "\\(f^{-1}(V)\\)는 반드시 열림",
      "닫힌 집합의 상은 항상 닫힘",
      "\\(f^{-1}(V)\\)는 반드시 공집합",
      "\\(f^{-1}(V)\\)는 닫힘"
    ],
    "answerIndex": 3
  }
]);
MA.challenge.registerTopic("ba01b.zorich2-s9-compact-connected",[
  {
    "id": "ba01b.zorich2-s9-compact-connected.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "콤팩트 거리공간 \\(X\\)의 연속상 \\(f(X)\\)는?",
    "why": "열린 덮개의 역상을 이용해 유한 부분덮개를 얻는다.",
    "choices": [
      "콤팩트",
      "반드시 유한",
      "반드시 열림",
      "반드시 이산"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01b.zorich2-s9-compact-connected.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(x)=x^2-4x+5\\)가 \\([0,4]\\)에서 갖는 최솟값은?",
    "why": "\\((x-2)^2+1\\)로 쓰면 최솟값은 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ba01b.zorich2-s9-compact-connected.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 공간 \\(X\\)에서 연속함수 \\(f:X\\to\\mathbb R\\)가 값 -2와 3을 모두 취한다면?",
    "why": "연속상은 연결이고 실수의 연결 부분집합은 구간이다.",
    "choices": [
      "반드시 전사",
      "값은 두 개뿐",
      "0도 취한다",
      "반드시 단사"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ba01b.zorich2-s9-uniform-homeomorphism",[
  {
    "id": "ba01b.zorich2-s9-uniform-homeomorphism.q01",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 거리의 \\(\\mathbb R\\)에서 연속이지만 균등연속이 아닌 함수는?",
    "why": "\\(x^2\\)에서 \\(x_n=n,y_n=n+1/n\\)의 입력 거리는 0으로 가지만 출력 차이는 2로 간다.",
    "choices": [
      "\\(f(x)=3x\\)",
      "\\(f(x)=\\sin x\\)",
      "\\(f(x)=0\\)",
      "\\(f(x)=x^2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01b.zorich2-s9-uniform-homeomorphism.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "보통 거리에서 위상동형 \\(f:\\mathbb R\\to\\mathbb R\\), \\(f(x)=2x+3\\)의 \\(f^{-1}(11)\\)은?",
    "why": "\\(2x+3=11\\)에서 \\(x=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ba01b.zorich2-s9-uniform-homeomorphism.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "콤팩트 거리공간에서 거리공간으로 가는 연속함수는 균등연속이다.",
    "why": "하이네-칸토어 정리이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("zorich2",9,[
  "ba01b.zorich2-s9-metric-continuity",
  "ba01b.zorich2-s9-compact-connected",
  "ba01b.zorich2-s9-uniform-homeomorphism"
]);
MA.challenge.registerTopic("ba01b.zorich2-s13-scalar-line",[
  {
    "id": "ba01b.zorich2-s13-scalar-line.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정칙인 \\(C^1\\) 곡선 \\(\\gamma:[a,b]\\to\\mathbb R^3\\) 위 연속함수 \\(f\\)의 스칼라 선적분은?",
    "why": "호길이 요소는 \\(ds=\\|\\gamma'(t)\\|dt\\)이다.",
    "choices": [
      "\\(\\int_a^b\\|\\gamma'(t)\\|dt\\)",
      "\\(\\int_a^b f(\\gamma'(t))dt\\)",
      "\\(\\int_a^b f(\\gamma(t))\\|\\gamma'(t)\\|dt\\)",
      "\\(\\int_a^b f(\\gamma(t))dt\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01b.zorich2-s13-scalar-line.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\gamma(t)=(3t,4t)\\), \\(0\\le t\\le2\\) 위 \\(f(x,y)=x\\)의 스칼라 선적분은?",
    "why": "속력은 5이고 적분은 \\(\\int_0^2 15t\\,dt=30\\)이다.",
    "written": {
      "type": "integer",
      "expected": "30"
    }
  },
  {
    "id": "ba01b.zorich2-s13-scalar-line.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "동일한 정칙 곡선을 반대 방향으로 매개화할 때 스칼라 선적분 \\(\\int_\\gamma f\\,ds\\)는?",
    "why": "호길이 요소에는 방향 부호가 없다.",
    "choices": [
      "값이 그대로다",
      "부호가 바뀐다",
      "항상 0이다",
      "값이 두 배가 된다"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ba01b.zorich2-s13-oriented-line",[
  {
    "id": "ba01b.zorich2-s13-oriented-line.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "조각별 매끄러운 유향 곡선에서 \\(\\int_\\gamma Pdx+Qdy\\)를 계산하는 올바른 표현은? \\(\\gamma(t)=(x(t),y(t))\\), \\(a\\le t\\le b\\), \\(P,Q\\)는 연속이다.",
    "why": "각 좌표 미분을 매개변수에 대해 당긴다.",
    "choices": [
      "\\(\\int_a^b(x'+y')dt\\)",
      "\\(\\int_a^b(P(\\gamma)x'+Q(\\gamma)y')dt\\)",
      "\\(\\int_a^b(P(\\gamma)+Q(\\gamma))dt\\)",
      "\\(\\int_a^b(P(\\gamma)x+Q(\\gamma)y)dt\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01b.zorich2-s13-oriented-line.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\gamma(t)=(t^2,t)\\), \\(0\\le t\\le1\\) 증가 방향에서 \\(\\int_\\gamma x\\,dy\\)는?",
    "why": "\\(dy=dt\\)이므로 \\(\\int_0^1t^2dt=1/3\\)이다.",
    "written": {
      "type": "rational",
      "expected": "1/3"
    }
  },
  {
    "id": "ba01b.zorich2-s13-oriented-line.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\([0,3]\\times[0,1]\\)의 반시계 경계에서 \\(\\oint (2y\\,dx-x\\,dy)\\)는?",
    "why": "그린 정리로 \\(-1-2=-3\\)을 넓이 3에 곱한다.",
    "choices": [
      "9",
      "-3",
      "0",
      "-9"
    ],
    "answerIndex": 3
  }
]);
MA.challenge.registerTopic("ba01b.zorich2-s13-surfaces",[
  {
    "id": "ba01b.zorich2-s13-surfaces.q01",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(r(u,v)=(u,v,u+2v)\\), \\((u,v)\\in[0,1]^2\\)인 곡면의 넓이는?",
    "why": "\\(r_u\\times r_v=(-1,-2,1)\\)의 노름은 \\(\\sqrt6\\)이다.",
    "choices": [
      "\\(\\sqrt6\\)",
      "6",
      "3",
      "1"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01b.zorich2-s13-surfaces.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(z=2\\), \\(0\\le x\\le3\\), \\(0\\le y\\le2\\)인 평면 조각에서 벡터장 \\(F=(1,0,2x+y)\\)의 위쪽 플럭스는?",
    "why": "위쪽 법선과의 내적은 \\(2x+y\\)이며 이중적분은 \\(18+6=24\\)이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "ba01b.zorich2-s13-surfaces.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유향 곡면의 법선 방향을 뒤집어도 모든 벡터장의 플럭스는 그대로이다.",
    "why": "플럭스는 부호가 반전되며 0이 아닌 경우 값이 달라진다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("zorich2",13,[
  "ba01b.zorich2-s13-scalar-line",
  "ba01b.zorich2-s13-oriented-line",
  "ba01b.zorich2-s13-surfaces"
]);
MA.challenge.registerTopic("ba01b.zorich2-s14-differential-operators",[
  {
    "id": "ba01b.zorich2-s14-differential-operators.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 직교 좌표의 \\(C^1\\) 벡터장 \\(F=(P,Q,R)\\)의 발산은?",
    "why": "발산은 각 성분의 대응 좌표 편미분의 합이다.",
    "choices": [
      "\\(P_y+Q_z+R_x\\)",
      "\\(P_xQ_yR_z\\)",
      "\\(P+Q+R\\)",
      "\\(P_x+Q_y+R_z\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01b.zorich2-s14-differential-operators.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f(x,y,z)=xy+2z^2\\)의 \\((2,3,1)\\)에서의 기울기를 구하라.",
    "why": "\\(\\nabla f=(y,x,4z)\\)이므로 \\((3,2,4)\\)이다.",
    "written": {
      "type": "integer-vector",
      "expected": "(3,2,4)"
    }
  },
  {
    "id": "ba01b.zorich2-s14-differential-operators.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C^2\\) 스칼라 함수 \\(f\\) (\\(\\mathbb R^3\\)의 열린 집합 위)에 대해 항상 성립하는 것은?",
    "why": "혼합 편미분이 교환되므로 기울기의 회전은 0이다.",
    "choices": [
      "\\(\\Delta f=f\\)",
      "\\(\\nabla\\times\\nabla f=0\\)",
      "\\(\\Delta f=0\\)",
      "\\(\\nabla f=0\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ba01b.zorich2-s14-potential-fields",[
  {
    "id": "ba01b.zorich2-s14-potential-fields.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "열린 영역의 벡터장 \\(F\\)가 스칼라 퍼텐셜을 갖는다는 것은?",
    "why": "미분 가능한 스칼라 함수의 기울기로 표현된다는 뜻이다.",
    "choices": [
      "\\(F\\)가 상수",
      "\\(F\\)의 발산이 1",
      "어떤 \\(f\\)에 대해 \\(F=\\nabla f\\)",
      "\\(F\\)의 각 성분이 양수"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01b.zorich2-s14-potential-fields.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F=(2x+y,x+4y)\\)인 평면 벡터장의 퍼텐셜 \\(f\\)를 \\(f(0,0)=0\\)으로 정할 때 \\(f(2,1)\\)은?",
    "why": "\\(f=x^2+xy+2y^2\\)이므로 \\(4+2+2=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "ba01b.zorich2-s14-potential-fields.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^2\\)에서 발산은 0이지만 스칼라 퍼텐셜이 존재하지 않는 벡터장은?",
    "why": "\\((y,-x)\\)의 발산은 0이지만 \\(Q_x-P_y=-2\\)이므로 기울기장이 아니다.",
    "choices": [
      "\\((y,-x)\\)",
      "\\((x,-y)\\)",
      "\\((y,x)\\)",
      "\\((1,0)\\)"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ba01b.zorich2-s14-flux-identities",[
  {
    "id": "ba01b.zorich2-s14-flux-identities.q01",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원점 중심의 반지름 2인 공 \\(B\\)의 바깥 방향 경계에서 \\(F=(x,2y,3z)\\)의 플럭스는?",
    "why": "발산은 6이고 공의 부피는 \\(32\\pi/3\\)이므로 \\(64\\pi\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(64\\pi\\)",
      "\\(32\\pi\\)",
      "\\(16\\pi\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01b.zorich2-s14-flux-identities.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f(x,y,z)=2x^2-y^2+3z^2\\)의 라플라시안은?",
    "why": "\\(4-2+6=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "ba01b.zorich2-s14-flux-identities.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^3\\)의 열린 집합 위 \\(C^2\\) 벡터장 \\(F\\)에 대해 \\(\\nabla\\cdot(\\nabla\\times F)=0\\)이다.",
    "why": "혼합 편미분 항이 쌍으로 소거된다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("zorich2",14,[
  "ba01b.zorich2-s14-differential-operators",
  "ba01b.zorich2-s14-potential-fields",
  "ba01b.zorich2-s14-flux-identities"
]);
MA.challenge.registerTopic("ba01b.zorich2-s15-orientation-pullback",[
  {
    "id": "ba01b.zorich2-s15-orientation-pullback.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유향 \\(k\\)차원 매끄러운 다양체에서 적분할 수 있는 형식의 차수는? 여기서는 일반적인 다양체 전체 위의 미분형식 적분을 뜻한다.",
    "why": "적분은 다양체 차원과 같은 차수의 형식에 정의된다.",
    "choices": [
      "\\(k\\)",
      "\\(k-1\\)",
      "\\(2k\\)",
      "항상 0"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01b.zorich2-s15-orientation-pullback.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(r(u,v)=(2u,v,u-v)\\)에 대해 \\(r^*(dx\\wedge dz)=c\\,du\\wedge dv\\)의 \\(c\\)는?",
    "why": "\\(2du\\wedge(du-dv)=-2du\\wedge dv\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "ba01b.zorich2-s15-orientation-pullback.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매끄러운 사상 \\(F:M\\to N\\)과 매끄러운 형식 \\(\\omega\\)에 대해 성립하는 것은?",
    "why": "외미분은 당김형식 연산과 교환한다.",
    "choices": [
      "\\(F^*\\omega=0\\) 항상",
      "\\(d(F^*\\omega)=0\\) 항상",
      "\\(d(F^*\\omega)=F^*(d\\omega)\\)",
      "\\(d(F^*\\omega)=-F^*(d\\omega)\\) 항상"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ba01b.zorich2-s15-integration",[
  {
    "id": "ba01b.zorich2-s15-integration.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유향 다양체에서 좌표계로 정의한 적분을 전역으로 결합할 때 일반적으로 쓰는 도구는?",
    "why": "단위 분할은 국소 적분의 합을 구성하며 중복을 조절한다.",
    "choices": [
      "직교 기저만",
      "푸리에 변환",
      "한 점에서의 미분",
      "단위 분할"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01b.zorich2-s15-integration.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(r(u,v)=(u,v,u^2)\\), \\((u,v)\\in[0,1]^2\\)의 \\(du\\wedge dv\\) 방향 유향 곡면에서 \\(\\int_S z\\,dx\\wedge dy\\)는?",
    "why": "당김형식은 \\(u^2du\\wedge dv\\)이므로 \\(1/3\\)이다.",
    "written": {
      "type": "rational",
      "expected": "1/3"
    }
  },
  {
    "id": "ba01b.zorich2-s15-integration.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 유향 경계 없는 \\(2\\)차원 다양체 \\(M\\) 위 매끄러운 1-형식 \\(\\alpha\\)에 대해 \\(\\int_M d\\alpha\\)는?",
    "why": "스토크스 정리와 빈 경계 때문에 0이다.",
    "choices": [
      "항상 양수",
      "0",
      "1",
      "항상 음수"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ba01b.zorich2-s15-stokes-boundary",[
  {
    "id": "ba01b.zorich2-s15-stokes-boundary.q01",
    "language": "ko",
    "difficulty": 3,
    "prompt": "평면의 삼각형 \\(T=\\{(x,y):x,y\\ge0,x+y\\le2\\}\\)를 \\(dx\\wedge dy\\)로 유향화한다. 유도 경계에서 \\(\\int_{\\partial T}3x\\,dy\\)는?",
    "why": "외미분은 \\(3dx\\wedge dy\\)이고 넓이는 2이므로 6이다.",
    "choices": [
      "3",
      "0",
      "6",
      "-6"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01b.zorich2-s15-stokes-boundary.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "구간 \\([1,3]\\)에 증가 방향을 주고 0-형식 \\(f(t)=t^2\\)를 정의한다. \\(\\int_{[1,3]}df\\)는?",
    "why": "경계의 부호를 적용하면 \\(f(3)-f(1)=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "ba01b.zorich2-s15-stokes-boundary.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "콤팩트 유향 다양체 위 최고차 형식의 적분은 다양체 방향을 반대로 하면 부호가 바뀐다.",
    "why": "방향을 반전하면 모든 유향 좌표 적분의 부호가 반전된다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("zorich2",15,[
  "ba01b.zorich2-s15-orientation-pullback",
  "ba01b.zorich2-s15-integration",
  "ba01b.zorich2-s15-stokes-boundary"
]);
MA.challenge.registerTopic("ba01b.zorich2-s16-uniform-convergence",[
  {
    "id": "ba01b.zorich2-s16-uniform-convergence.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "집합 \\(E\\)에서 실수값 함수열 \\(f_n\\)이 \\(f\\)로 균등수렴한다는 조건은?",
    "why": "하나의 \\(N\\)이 모든 \\(x\\in E\\)에 대해 동시에 작동해야 한다.",
    "choices": [
      "각 \\(n\\)에 대해 한 점에서만 오차가 작다",
      "\\(\\forall\\varepsilon>0\\ \\exists N\\ \\forall n\\ge N\\ \\forall x\\in E:\\lvert f_n(x)-f(x)\\rvert<\\varepsilon\\)",
      "\\(N\\)이 각 \\(x\\)에 의존해도 된다",
      "모든 \\(f_n\\)이 연속이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01b.zorich2-s16-uniform-convergence.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f_n(x)=x/(n+2)\\), \\(x\\in[0,3]\\), \\(n\\ge1\\)일 때 \\(\\sup_{x\\in[0,3]}\\lvert f_4(x)\\rvert\\)는?",
    "why": "최댓값은 \\(x=3\\)에서 \\(3/6=1/2\\)이다.",
    "written": {
      "type": "rational",
      "expected": "1/2"
    }
  },
  {
    "id": "ba01b.zorich2-s16-uniform-convergence.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\([0,1]\\)에서 \\(f_n(x)=x^n\\) (\\(n\\ge1\\))은 어떤 수렴을 하는가?",
    "why": "점별극한은 \\([0,1)\\)에서 0, 1에서 1이다. 연속함수의 균등극한은 연속이어야 하므로 균등수렴하지 않는다.",
    "choices": [
      "균등하게 0으로 수렴",
      "점별수렴도 하지 않음",
      "균등하게 1로 수렴",
      "점별수렴하지만 균등수렴하지 않음"
    ],
    "answerIndex": 3
  }
]);
MA.challenge.registerTopic("ba01b.zorich2-s16-series",[
  {
    "id": "ba01b.zorich2-s16-series.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "함수급수 \\(\\sum f_n\\)에 대해 바이어슈트라스 M 판정법의 충분조건은?",
    "why": "각 항의 절댓값을 수렴하는 비음수 수급수의 항으로 제어한다.",
    "choices": [
      "모든 \\(x\\)에서 \\(\\lvert f_n(x)\\rvert\\le M_n\\), \\(\\sum M_n<\\infty\\)",
      "각 \\(f_n\\)이 유계라는 조건만",
      "각 \\(f_n\\)이 연속이라는 조건만",
      "\\(M_n\\to0\\)만"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01b.zorich2-s16-series.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(x\\in[0,1]\\)에서 \\(S(x)=\\sum_{n=1}^\\infty x^n/3^n\\)일 때 \\(S(1)\\)은?",
    "why": "공비 \\(1/3\\)인 등비급수는 \\((1/3)/(1-1/3)=1/2\\)이다.",
    "written": {
      "type": "rational",
      "expected": "1/2"
    }
  },
  {
    "id": "ba01b.zorich2-s16-series.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연속 함수열 \\(f_n:[0,2]\\to\\mathbb R\\)가 \\(f\\)로 균등수렴하고 \\(\\sup\\lvert f_n-f\\rvert\\le 1/n\\)이다. 모든 \\(n\\ge1\\)에 대해 적분 오차의 절댓값에 대한 보편적 상계는?",
    "why": "적분 오차는 구간 길이 2와 최대 오차의 곱 이하이다.",
    "choices": [
      "항상 0",
      "\\(1/(2n)\\)",
      "\\(2/n\\)",
      "\\(1/n^2\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ba01b.zorich2-s16-differentiation-families",[
  {
    "id": "ba01b.zorich2-s16-differentiation-families.q01",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f_n\\in C^1([0,1])\\), \\(f_n(0)\\) 수렴, \\(f_n'\\)가 \\(g\\)로 균등수렴할 때 반드시 성립하는 것은?",
    "why": "기본정리로 \\(f_n(x)=f_n(0)+\\int_0^x f_n'(t)dt\\)이며 균등수렴하여 극한의 도함수는 \\(g\\)이다.",
    "choices": [
      "\\(f_n\\)은 반드시 상수함수",
      "\\(g=0\\) 항상",
      "\\(f_n\\)은 발산",
      "\\(f_n\\)은 어떤 \\(C^1\\) 함수 \\(f\\)로 균등수렴하고 \\(f'=g\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01b.zorich2-s16-differentiation-families.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f_n(x)=2x+x^2/n\\) (\\(n\\ge1\\))의 \\([0,1]\\) 위 균등극한을 \\(f\\)라 할 때 \\(f'(1/2)\\)는?",
    "why": "극한은 \\(f(x)=2x\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ba01b.zorich2-s16-differentiation-families.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "임의의 거리공간에서 연속 실수값 함수의 균등극한은 연속이다.",
    "why": "삼각부등식과 한 근사함수의 연속성을 적용한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("zorich2",16,[
  "ba01b.zorich2-s16-uniform-convergence",
  "ba01b.zorich2-s16-series",
  "ba01b.zorich2-s16-differentiation-families"
]);
MA.challenge.registerTopic("ba01b.zorich2-s17-proper-integrals",[
  {
    "id": "ba01b.zorich2-s17-proper-integrals.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(f\\)가 \\([0,1]\\times[0,2]\\)에서 연속일 때 \\(F(t)=\\int_0^1 f(x,t)dx\\)는 \\([0,2]\\)에서 어떤 성질을 갖는가?",
    "why": "콤팩트 직사각형에서 \\(f\\)는 균등연속이므로 매개변수 변화에 따른 적분 오차가 0으로 간다.",
    "choices": [
      "반드시 다항식",
      "항상 미분불가능",
      "연속이다",
      "반드시 상수"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01b.zorich2-s17-proper-integrals.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(F(t)=\\int_0^2(tx+1)dx\\)일 때 \\(F(3)\\)은?",
    "why": "\\(F(t)=2t+2\\)이므로 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "ba01b.zorich2-s17-proper-integrals.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(f\\)와 \\(\\partial_t f\\)가 \\([0,1]\\times[-1,1]\\)에서 연속이다. \\(F(t)=\\int_0^1 f(x,t)dx\\)의 내부점 도함수는?",
    "why": "적분 기호 아래 미분 정리를 적용한다.",
    "choices": [
      "\\(\\int_0^1\\partial_t f(x,t)dx\\)",
      "\\(f(1,t)-f(0,t)\\)",
      "\\(\\int_0^1\\partial_x f(x,t)dx\\)",
      "\\(0\\) 항상"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ba01b.zorich2-s17-improper-integrals",[
  {
    "id": "ba01b.zorich2-s17-improper-integrals.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "매개변수 \\(t\\in E\\)에서 이상적분 \\(\\int_0^\\infty f(x,t)dx\\)가 균등수렴한다는 뜻은? 각 유한 절단 적분은 존재한다.",
    "why": "절단 적분이 \\(t\\)의 함수로서 균등수렴해야 한다.",
    "choices": [
      "모든 적분값이 정수",
      "\\(F_R(t)=\\int_0^R f(x,t)dx\\)가 \\(R\\to\\infty\\)에서 \\(E\\) 위 균등수렴",
      "각 \\(t\\)에서만 수렴",
      "모든 \\(t\\)에서 \\(f(x,t)=0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01b.zorich2-s17-improper-integrals.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(t>0\\)에서 \\(F(t)=\\int_0^\\infty e^{-tx}dx\\)일 때 \\(F(4)\\)는?",
    "why": "절단 적분은 \\((1-e^{-tR})/t\\)이며 극한은 \\(1/t\\)이다.",
    "written": {
      "type": "rational",
      "expected": "1/4"
    }
  },
  {
    "id": "ba01b.zorich2-s17-improper-integrals.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F_R(t)=\\int_0^R e^{-tx}dx\\)가 \\(t>0\\)에서 \\(1/t\\)로 균등수렴하지 않는 이유는?",
    "why": "오차 \\(e^{-tR}/t\\)는 고정된 \\(R>0\\)에서 \\(t\\to0^+\\)이면 무한대로 간다.",
    "choices": [
      "각 \\(t>0\\)에서 적분 발산",
      "극한함수가 0",
      "오차가 항상 0",
      "최대 오차의 상한이 모든 유한 \\(R\\)에서 무한대"
    ],
    "answerIndex": 3
  }
]);
MA.challenge.registerTopic("ba01b.zorich2-s17-special-functions",[
  {
    "id": "ba01b.zorich2-s17-special-functions.q01",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(s>0\\)에서 \\(\\Gamma(s)=\\int_0^\\infty x^{s-1}e^{-x}dx\\)이다. 옳은 점화식은?",
    "why": "부분적분으로 경계항이 사라져 \\(\\Gamma(s+1)=s\\Gamma(s)\\)를 얻는다.",
    "choices": [
      "\\(\\Gamma(s+1)=s\\Gamma(s)\\)",
      "\\(\\Gamma(s+1)=\\Gamma(s)/s\\)",
      "\\(\\Gamma(s+1)=\\Gamma(s)+1\\)",
      "\\(\\Gamma(s+1)=s+\\Gamma(s)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ba01b.zorich2-s17-special-functions.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\Gamma(s+1)=s\\Gamma(s)\\) (\\(s>0\\))일 때 \\(\\Gamma(6)/\\Gamma(3)\\)은?",
    "why": "점화식을 세 번 적용하면 \\(5\\cdot4\\cdot3=60\\)이다.",
    "written": {
      "type": "integer",
      "expected": "60"
    }
  },
  {
    "id": "ba01b.zorich2-s17-special-functions.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 \\(t\\in[1,2]\\)에서 \\(0\\le e^{-tx}\\le e^{-x}\\) (\\(x\\ge0\\))이므로 \\(\\int_0^\\infty e^{-tx}dx\\)는 이 매개변수 구간에서 균등수렴한다.",
    "why": "꼬리 적분은 \\(\\int_R^\\infty e^{-x}dx=e^{-R}\\) 이하이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("zorich2",17,[
  "ba01b.zorich2-s17-proper-integrals",
  "ba01b.zorich2-s17-improper-integrals",
  "ba01b.zorich2-s17-special-functions"
]);
MA.challenge.registerTopic("ba01b.zorich2-s19-orders",[
  {
    "id": "ba01b.zorich2-s19-orders.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(x\\to0^+\\)에서 \\(f(x)=o(x^2)\\)라는 뜻은?",
    "why": "작은 o는 비율이 0으로 수렴한다는 뜻이다.",
    "choices": [
      "\\(f(x)/x^2\\to1\\)",
      "\\(f(x)/x^2\\)가 반드시 무한대",
      "\\(f(x)=x^2\\)",
      "\\(f(x)/x^2\\to0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ba01b.zorich2-s19-orders.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(x\\to0\\)에서 \\(f(x)=3x^2+7x^4\\)일 때 \\(\\lim f(x)/x^2\\)는?",
    "why": "비율은 \\(3+7x^2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ba01b.zorich2-s19-orders.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(x\\to0\\)에서 \\(O(x^2)\\)이지만 \\(o(x^2)\\)는 아닌 함수는?",
    "why": "\\(x^2\\)로 나눈 비율은 1이므로 유계이나 0으로 가지 않는다.",
    "choices": [
      "\\(0\\)",
      "\\(x^2\\)",
      "\\(x^3\\)",
      "\\(x^4\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ba01b.zorich2-s19-expansion-algebra",[
  {
    "id": "ba01b.zorich2-s19-expansion-algebra.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(x\\to0\\)에서 \\(e^{2x}\\)의 1차 점근전개는?",
    "why": "함숫값은 1이고 도함수는 원점에서 2이다.",
    "choices": [
      "\\(1-2x+o(x)\\)",
      "\\(2x+o(x)\\)",
      "\\(1+2x+o(x)\\)",
      "\\(2+x+o(x)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ba01b.zorich2-s19-expansion-algebra.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\cos(3x)=1+cx^2+o(x^2)\\) (\\(x\\to0\\))의 \\(c\\)는?",
    "why": "코사인의 2차 항은 \\(-(3x)^2/2\\)이다.",
    "written": {
      "type": "rational",
      "expected": "-9/2"
    }
  },
  {
    "id": "ba01b.zorich2-s19-expansion-algebra.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(f(x)=1+2x+3x^2+o(x^2)\\)일 때 \\(x\\to0\\)에서 \\(1/f(x)\\)의 2차 전개는?",
    "why": "\\(1+ax+bx^2\\)를 곱해 1차와 2차 계수를 0으로 놓으면 \\(a=-2,b=1\\)이다.",
    "choices": [
      "\\(1-2x+x^2+o(x^2)\\)",
      "\\(1+2x+3x^2+o(x^2)\\)",
      "\\(1-2x-3x^2+o(x^2)\\)",
      "\\(1+2x-x^2+o(x^2)\\)"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ba01b.zorich2-s19-asymptotic-integrals",[
  {
    "id": "ba01b.zorich2-s19-asymptotic-integrals.q01",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(I(\\lambda)=\\int_0^1(1+2t)e^{-\\lambda t}dt\\)에서 \\(\\lambda\\to+\\infty\\)일 때 올바른 2항 점근전개는?",
    "why": "무한구간 적분은 \\(1/\\lambda+2/\\lambda^2\\)이고 1 이후의 꼬리는 지수적으로 작다.",
    "choices": [
      "\\(\\lambda^{-1}-2\\lambda^{-2}+o(\\lambda^{-2})\\)",
      "\\(\\lambda^{-1}+2\\lambda^{-2}+o(\\lambda^{-2})\\)",
      "\\(2\\lambda^{-1}+\\lambda^{-2}+o(\\lambda^{-2})\\)",
      "\\(1+2\\lambda^{-1}+o(\\lambda^{-1})\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ba01b.zorich2-s19-asymptotic-integrals.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\lambda>0\\)에서 \\(J(\\lambda)=\\int_0^\\infty 5e^{-\\lambda t}dt\\)이다. \\(\\lim_{\\lambda\\to\\infty}\\lambda J(\\lambda)\\)는?",
    "why": "적분은 정확히 \\(5/\\lambda\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ba01b.zorich2-s19-asymptotic-integrals.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(x\\to0^+\\)에서 \\(r(x)=o(x^3)\\)이면 \\(r(x)=o(x^2)\\)이다.",
    "why": "\\(r(x)/x^2=x(r(x)/x^3)\\to0\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("zorich2",19,[
  "ba01b.zorich2-s19-orders",
  "ba01b.zorich2-s19-expansion-algebra",
  "ba01b.zorich2-s19-asymptotic-integrals"
]);
MA.challenge.registerKinds({
  "ba01a.abbott-s3-open-closed.q01": "definition",
  "ba01a.abbott-s3-open-closed.q02": "counterexample",
  "ba01a.abbott-s3-open-closed.q03": "calculation",
  "ba01a.abbott-s3-compact.q01": "theorem",
  "ba01a.abbott-s3-compact.q02": "theorem",
  "ba01a.abbott-s3-compact.q03": "application",
  "ba01a.abbott-s3-connected-perfect.q01": "definition",
  "ba01a.abbott-s3-connected-perfect.q02": "calculation",
  "ba01a.abbott-s3-connected-perfect.q03": "theorem",
  "ba01a.abbott-s8-gauge-integral.q01": "definition",
  "ba01a.abbott-s8-gauge-integral.q02": "theorem",
  "ba01a.abbott-s8-gauge-integral.q03": "calculation",
  "ba01a.abbott-s8-baire-metric.q01": "definition",
  "ba01a.abbott-s8-baire-metric.q02": "counterexample",
  "ba01a.abbott-s8-baire-metric.q03": "calculation",
  "ba01a.abbott-s8-gamma-fourier.q01": "theorem",
  "ba01a.abbott-s8-gamma-fourier.q02": "calculation",
  "ba01a.abbott-s8-gamma-fourier.q03": "theorem",
  "ba01a.apostol-s3-metric-balls.q01": "definition",
  "ba01a.apostol-s3-metric-balls.q02": "application",
  "ba01a.apostol-s3-metric-balls.q03": "calculation",
  "ba01a.apostol-s3-closure-boundary.q01": "definition",
  "ba01a.apostol-s3-closure-boundary.q02": "counterexample",
  "ba01a.apostol-s3-closure-boundary.q03": "calculation",
  "ba01a.apostol-s3-compact-metric.q01": "theorem",
  "ba01a.apostol-s3-compact-metric.q02": "calculation",
  "ba01a.apostol-s3-compact-metric.q03": "counterexample",
  "ba01a.apostol-s6-total-variation.q01": "definition",
  "ba01a.apostol-s6-total-variation.q02": "theorem",
  "ba01a.apostol-s6-total-variation.q03": "calculation",
  "ba01a.apostol-s6-jordan-decomposition.q01": "theorem",
  "ba01a.apostol-s6-jordan-decomposition.q02": "counterexample",
  "ba01a.apostol-s6-jordan-decomposition.q03": "calculation",
  "ba01a.apostol-s6-rectifiable-paths.q01": "theorem",
  "ba01a.apostol-s6-rectifiable-paths.q02": "calculation",
  "ba01a.apostol-s6-rectifiable-paths.q03": "theorem",
  "ba01a.apostol-s13-implicit-function.q01": "theorem",
  "ba01a.apostol-s13-implicit-function.q02": "application",
  "ba01a.apostol-s13-implicit-function.q03": "calculation",
  "ba01a.apostol-s13-unconstrained-extrema.q01": "theorem",
  "ba01a.apostol-s13-unconstrained-extrema.q02": "counterexample",
  "ba01a.apostol-s13-unconstrained-extrema.q03": "calculation",
  "ba01a.apostol-s13-constrained-extrema.q01": "application",
  "ba01a.apostol-s13-constrained-extrema.q02": "calculation",
  "ba01a.apostol-s13-constrained-extrema.q03": "theorem",
  "ba01a.apostol-s15-measurable-sets.q01": "definition",
  "ba01a.apostol-s15-measurable-sets.q02": "theorem",
  "ba01a.apostol-s15-measurable-sets.q03": "calculation",
  "ba01a.apostol-s15-tonelli-fubini.q01": "theorem",
  "ba01a.apostol-s15-tonelli-fubini.q02": "application",
  "ba01a.apostol-s15-tonelli-fubini.q03": "calculation",
  "ba01a.apostol-s15-transformation-convergence.q01": "theorem",
  "ba01a.apostol-s15-transformation-convergence.q02": "calculation",
  "ba01a.apostol-s15-transformation-convergence.q03": "counterexample",
  "ba01a.apostol-s16-cauchy-theorem.q01": "theorem",
  "ba01a.apostol-s16-cauchy-theorem.q02": "application",
  "ba01a.apostol-s16-cauchy-theorem.q03": "calculation",
  "ba01a.apostol-s16-residues.q01": "definition",
  "ba01a.apostol-s16-residues.q02": "application",
  "ba01a.apostol-s16-residues.q03": "calculation",
  "ba01a.apostol-s16-contour-evaluation.q01": "application",
  "ba01a.apostol-s16-contour-evaluation.q02": "calculation",
  "ba01a.apostol-s16-contour-evaluation.q03": "counterexample",
  "ba01a.bartle-sherbert-s4-epsilon-delta.q01": "definition",
  "ba01a.bartle-sherbert-s4-epsilon-delta.q02": "application",
  "ba01a.bartle-sherbert-s4-epsilon-delta.q03": "calculation",
  "ba01a.bartle-sherbert-s4-sequential-limits.q01": "theorem",
  "ba01a.bartle-sherbert-s4-sequential-limits.q02": "counterexample",
  "ba01a.bartle-sherbert-s4-sequential-limits.q03": "calculation",
  "ba01a.bartle-sherbert-s4-one-sided-infinite.q01": "application",
  "ba01a.bartle-sherbert-s4-one-sided-infinite.q02": "calculation",
  "ba01a.bartle-sherbert-s4-one-sided-infinite.q03": "counterexample",
  "ba01a.bartle-sherbert-s10-gauge-partitions.q01": "definition",
  "ba01a.bartle-sherbert-s10-gauge-partitions.q02": "theorem",
  "ba01a.bartle-sherbert-s10-gauge-partitions.q03": "calculation",
  "ba01a.bartle-sherbert-s10-improper-integrals.q01": "theorem",
  "ba01a.bartle-sherbert-s10-improper-integrals.q02": "application",
  "ba01a.bartle-sherbert-s10-improper-integrals.q03": "calculation",
  "ba01a.bartle-sherbert-s10-convergence.q01": "theorem",
  "ba01a.bartle-sherbert-s10-convergence.q02": "calculation",
  "ba01a.bartle-sherbert-s10-convergence.q03": "counterexample",
  "ba01a.bartle-sherbert-s11-open-sets.q01": "definition",
  "ba01a.bartle-sherbert-s11-open-sets.q02": "theorem",
  "ba01a.bartle-sherbert-s11-open-sets.q03": "calculation",
  "ba01a.bartle-sherbert-s11-compact-continuity.q01": "theorem",
  "ba01a.bartle-sherbert-s11-compact-continuity.q02": "application",
  "ba01a.bartle-sherbert-s11-compact-continuity.q03": "calculation",
  "ba01a.bartle-sherbert-s11-metric-space.q01": "definition",
  "ba01a.bartle-sherbert-s11-metric-space.q02": "calculation",
  "ba01a.bartle-sherbert-s11-metric-space.q03": "counterexample",
  "ba01a.kim-s2-euclidean-geometry.q01": "definition",
  "ba01a.kim-s2-euclidean-geometry.q02": "application",
  "ba01a.kim-s2-euclidean-geometry.q03": "calculation",
  "ba01a.kim-s2-cauchy-compact.q01": "theorem",
  "ba01a.kim-s2-cauchy-compact.q02": "theorem",
  "ba01a.kim-s2-cauchy-compact.q03": "calculation",
  "ba01a.kim-s2-connectedness.q01": "theorem",
  "ba01a.kim-s2-connectedness.q02": "calculation",
  "ba01a.kim-s2-connectedness.q03": "counterexample",
  "ba01a.kim-s7-continuous-function-space.q01": "definition",
  "ba01a.kim-s7-continuous-function-space.q02": "theorem",
  "ba01a.kim-s7-continuous-function-space.q03": "calculation",
  "ba01a.kim-s7-sequence-spaces.q01": "definition",
  "ba01a.kim-s7-sequence-spaces.q02": "counterexample",
  "ba01a.kim-s7-sequence-spaces.q03": "calculation",
  "ba01a.kim-s7-improper-integrable-spaces.q01": "theorem",
  "ba01a.kim-s7-improper-integrable-spaces.q02": "calculation",
  "ba01a.kim-s7-improper-integrable-spaces.q03": "counterexample",
  "ba01a.kim-s8-parameter-continuity.q01": "theorem",
  "ba01a.kim-s8-parameter-continuity.q02": "theorem",
  "ba01a.kim-s8-parameter-continuity.q03": "calculation",
  "ba01a.kim-s8-gamma-integral.q01": "definition",
  "ba01a.kim-s8-gamma-integral.q02": "application",
  "ba01a.kim-s8-gamma-integral.q03": "calculation",
  "ba01a.kim-s8-integral-transform.q01": "application",
  "ba01a.kim-s8-integral-transform.q02": "calculation",
  "ba01a.kim-s8-integral-transform.q03": "counterexample",
  "ba01a.pma-s2-countability.q01": "definition",
  "ba01a.pma-s2-countability.q02": "theorem",
  "ba01a.pma-s2-countability.q03": "calculation",
  "ba01a.pma-s2-metric-topology.q01": "definition",
  "ba01a.pma-s2-metric-topology.q02": "counterexample",
  "ba01a.pma-s2-metric-topology.q03": "calculation",
  "ba01a.pma-s2-compact-connected.q01": "theorem",
  "ba01a.pma-s2-compact-connected.q02": "calculation",
  "ba01a.pma-s2-compact-connected.q03": "counterexample",
  "ba01a.pma-s8-power-series-exponential.q01": "definition",
  "ba01a.pma-s8-power-series-exponential.q02": "theorem",
  "ba01a.pma-s8-power-series-exponential.q03": "calculation",
  "ba01a.pma-s8-trigonometric-fourier.q01": "application",
  "ba01a.pma-s8-trigonometric-fourier.q02": "application",
  "ba01a.pma-s8-trigonometric-fourier.q03": "calculation",
  "ba01a.pma-s8-gamma-function.q01": "theorem",
  "ba01a.pma-s8-gamma-function.q02": "calculation",
  "ba01a.pma-s8-gamma-function.q03": "counterexample",
  "ba01b.pma-s10-forms.q01": "definition",
  "ba01b.pma-s10-forms.q02": "calculation",
  "ba01b.pma-s10-forms.q03": "application",
  "ba01b.pma-s10-chains.q01": "definition",
  "ba01b.pma-s10-chains.q02": "calculation",
  "ba01b.pma-s10-chains.q03": "theorem",
  "ba01b.pma-s10-exactness.q01": "counterexample",
  "ba01b.pma-s10-exactness.q02": "calculation",
  "ba01b.pma-s10-exactness.q03": "theorem",
  "ba01b.spivak-com-s1-norms.q01": "definition",
  "ba01b.spivak-com-s1-norms.q02": "calculation",
  "ba01b.spivak-com-s1-norms.q03": "theorem",
  "ba01b.spivak-com-s1-subsets.q01": "definition",
  "ba01b.spivak-com-s1-subsets.q02": "calculation",
  "ba01b.spivak-com-s1-subsets.q03": "counterexample",
  "ba01b.spivak-com-s1-continuity.q01": "application",
  "ba01b.spivak-com-s1-continuity.q02": "calculation",
  "ba01b.spivak-com-s1-continuity.q03": "theorem",
  "ba01b.tao-a1-s2-peano.q01": "definition",
  "ba01b.tao-a1-s2-peano.q02": "calculation",
  "ba01b.tao-a1-s2-peano.q03": "theorem",
  "ba01b.tao-a1-s2-addition.q01": "definition",
  "ba01b.tao-a1-s2-addition.q02": "calculation",
  "ba01b.tao-a1-s2-addition.q03": "application",
  "ba01b.tao-a1-s2-multiplication.q01": "theorem",
  "ba01b.tao-a1-s2-multiplication.q02": "calculation",
  "ba01b.tao-a1-s2-multiplication.q03": "counterexample",
  "ba01b.tao-a1-s4-integers.q01": "definition",
  "ba01b.tao-a1-s4-integers.q02": "calculation",
  "ba01b.tao-a1-s4-integers.q03": "application",
  "ba01b.tao-a1-s4-rationals.q01": "definition",
  "ba01b.tao-a1-s4-rationals.q02": "calculation",
  "ba01b.tao-a1-s4-rationals.q03": "theorem",
  "ba01b.tao-a1-s4-order.q01": "counterexample",
  "ba01b.tao-a1-s4-order.q02": "calculation",
  "ba01b.tao-a1-s4-order.q03": "theorem",
  "ba01b.tao-a1-s8-cardinality.q01": "definition",
  "ba01b.tao-a1-s8-cardinality.q02": "calculation",
  "ba01b.tao-a1-s8-cardinality.q03": "theorem",
  "ba01b.tao-a1-s8-sums.q01": "definition",
  "ba01b.tao-a1-s8-sums.q02": "calculation",
  "ba01b.tao-a1-s8-sums.q03": "application",
  "ba01b.tao-a1-s8-uncountable.q01": "theorem",
  "ba01b.tao-a1-s8-uncountable.q02": "calculation",
  "ba01b.tao-a1-s8-uncountable.q03": "counterexample",
  "ba01b.wade-s8-vectors.q01": "definition",
  "ba01b.wade-s8-vectors.q02": "calculation",
  "ba01b.wade-s8-vectors.q03": "application",
  "ba01b.wade-s8-planes.q01": "definition",
  "ba01b.wade-s8-planes.q02": "calculation",
  "ba01b.wade-s8-planes.q03": "application",
  "ba01b.wade-s8-topology.q01": "application",
  "ba01b.wade-s8-topology.q02": "calculation",
  "ba01b.wade-s8-topology.q03": "counterexample",
  "ba01b.wade-s9-sequences.q01": "definition",
  "ba01b.wade-s9-sequences.q02": "calculation",
  "ba01b.wade-s9-sequences.q03": "theorem",
  "ba01b.wade-s9-compactness.q01": "theorem",
  "ba01b.wade-s9-compactness.q02": "calculation",
  "ba01b.wade-s9-compactness.q03": "counterexample",
  "ba01b.wade-s9-function-limits.q01": "counterexample",
  "ba01b.wade-s9-function-limits.q02": "calculation",
  "ba01b.wade-s9-function-limits.q03": "theorem",
  "ba01b.wade-s13-curves.q01": "definition",
  "ba01b.wade-s13-curves.q02": "calculation",
  "ba01b.wade-s13-curves.q03": "theorem",
  "ba01b.wade-s13-green-gauss.q01": "theorem",
  "ba01b.wade-s13-green-gauss.q02": "calculation",
  "ba01b.wade-s13-green-gauss.q03": "application",
  "ba01b.wade-s13-stokes.q01": "application",
  "ba01b.wade-s13-stokes.q02": "calculation",
  "ba01b.wade-s13-stokes.q03": "theorem",
  "ba01b.zorich2-s9-metric-continuity.q01": "definition",
  "ba01b.zorich2-s9-metric-continuity.q02": "calculation",
  "ba01b.zorich2-s9-metric-continuity.q03": "theorem",
  "ba01b.zorich2-s9-compact-connected.q01": "theorem",
  "ba01b.zorich2-s9-compact-connected.q02": "calculation",
  "ba01b.zorich2-s9-compact-connected.q03": "theorem",
  "ba01b.zorich2-s9-uniform-homeomorphism.q01": "counterexample",
  "ba01b.zorich2-s9-uniform-homeomorphism.q02": "calculation",
  "ba01b.zorich2-s9-uniform-homeomorphism.q03": "theorem",
  "ba01b.zorich2-s13-scalar-line.q01": "definition",
  "ba01b.zorich2-s13-scalar-line.q02": "calculation",
  "ba01b.zorich2-s13-scalar-line.q03": "theorem",
  "ba01b.zorich2-s13-oriented-line.q01": "definition",
  "ba01b.zorich2-s13-oriented-line.q02": "calculation",
  "ba01b.zorich2-s13-oriented-line.q03": "application",
  "ba01b.zorich2-s13-surfaces.q01": "application",
  "ba01b.zorich2-s13-surfaces.q02": "calculation",
  "ba01b.zorich2-s13-surfaces.q03": "counterexample",
  "ba01b.zorich2-s14-differential-operators.q01": "definition",
  "ba01b.zorich2-s14-differential-operators.q02": "calculation",
  "ba01b.zorich2-s14-differential-operators.q03": "theorem",
  "ba01b.zorich2-s14-potential-fields.q01": "definition",
  "ba01b.zorich2-s14-potential-fields.q02": "calculation",
  "ba01b.zorich2-s14-potential-fields.q03": "counterexample",
  "ba01b.zorich2-s14-flux-identities.q01": "application",
  "ba01b.zorich2-s14-flux-identities.q02": "calculation",
  "ba01b.zorich2-s14-flux-identities.q03": "theorem",
  "ba01b.zorich2-s15-orientation-pullback.q01": "definition",
  "ba01b.zorich2-s15-orientation-pullback.q02": "calculation",
  "ba01b.zorich2-s15-orientation-pullback.q03": "theorem",
  "ba01b.zorich2-s15-integration.q01": "definition",
  "ba01b.zorich2-s15-integration.q02": "calculation",
  "ba01b.zorich2-s15-integration.q03": "application",
  "ba01b.zorich2-s15-stokes-boundary.q01": "application",
  "ba01b.zorich2-s15-stokes-boundary.q02": "calculation",
  "ba01b.zorich2-s15-stokes-boundary.q03": "theorem",
  "ba01b.zorich2-s16-uniform-convergence.q01": "definition",
  "ba01b.zorich2-s16-uniform-convergence.q02": "calculation",
  "ba01b.zorich2-s16-uniform-convergence.q03": "counterexample",
  "ba01b.zorich2-s16-series.q01": "theorem",
  "ba01b.zorich2-s16-series.q02": "calculation",
  "ba01b.zorich2-s16-series.q03": "application",
  "ba01b.zorich2-s16-differentiation-families.q01": "theorem",
  "ba01b.zorich2-s16-differentiation-families.q02": "calculation",
  "ba01b.zorich2-s16-differentiation-families.q03": "theorem",
  "ba01b.zorich2-s17-proper-integrals.q01": "theorem",
  "ba01b.zorich2-s17-proper-integrals.q02": "calculation",
  "ba01b.zorich2-s17-proper-integrals.q03": "application",
  "ba01b.zorich2-s17-improper-integrals.q01": "definition",
  "ba01b.zorich2-s17-improper-integrals.q02": "calculation",
  "ba01b.zorich2-s17-improper-integrals.q03": "counterexample",
  "ba01b.zorich2-s17-special-functions.q01": "application",
  "ba01b.zorich2-s17-special-functions.q02": "calculation",
  "ba01b.zorich2-s17-special-functions.q03": "theorem",
  "ba01b.zorich2-s19-orders.q01": "definition",
  "ba01b.zorich2-s19-orders.q02": "calculation",
  "ba01b.zorich2-s19-orders.q03": "counterexample",
  "ba01b.zorich2-s19-expansion-algebra.q01": "application",
  "ba01b.zorich2-s19-expansion-algebra.q02": "calculation",
  "ba01b.zorich2-s19-expansion-algebra.q03": "application",
  "ba01b.zorich2-s19-asymptotic-integrals.q01": "application",
  "ba01b.zorich2-s19-asymptotic-integrals.q02": "calculation",
  "ba01b.zorich2-s19-asymptotic-integrals.q03": "theorem"
});

const coastal = MA.coast?.fields.get("basic-analysis");
if (coastal) for (const key of ["abbott/3", "abbott/8", "apostol/3", "apostol/6", "apostol/13", "apostol/15", "apostol/16", "bartle-sherbert/4", "bartle-sherbert/10", "bartle-sherbert/11", "kim/2", "kim/7", "kim/8", "pma/2", "pma/8", "pma/10", "spivak-com/1", "tao-a1/2", "tao-a1/4", "tao-a1/8", "wade/8", "wade/9", "wade/13", "zorich2/9", "zorich2/13", "zorich2/14", "zorich2/15", "zorich2/16", "zorich2/17", "zorich2/19"]) {
 const [book, stage] = key.split('/');
 const n = Number(stage);
 const current = new Set(MA.challenge.chapterTopics(book,n));
 const topics = [...coastal.anchors].filter(([topic, stages])=>stages.includes(key) && !current.has(topic)).map(([topic])=>topic);
 if (topics.length) MA.challenge.supplement(book,n,topics);
}
})();
