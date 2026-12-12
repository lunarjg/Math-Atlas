// Applied mathematics: original selective-objective questions. Explicit candidate roles in boss-classification.js.
'use strict';
(()=>{
const banks={
  "ap.convex": [
    {
      "id": "ap.convex.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(x,y)=2x²+2xy+3y²의 Hessian 행렬식은?",
      "why": "H=[[4,2],[2,6]]이므로 24−4=20이다.",
      "written": {
        "type": "integer",
        "expected": "20"
      }
    },
    {
      "id": "ap.convex.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(x)=max(x,−2x)의 x=0에서 부분미분 집합은?",
      "why": "좌우 기울기 사이의 모든 값이 지지직선의 기울기이다.",
      "choices": [
        "[−2,1]",
        "{−2,1}",
        "[−1,2]"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.convex.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "볼록함수 f가 볼록집합 C에서 국소최소점을 가지면?",
      "why": "더 낮은 점으로 향하는 선분에서 임의로 가까운 더 낮은 점이 생긴다.",
      "choices": [
        "그 점은 전역최소점이다",
        "반드시 유일하다",
        "반드시 미분가능하다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.convex.q04",
      "difficulty": 3,
      "language": "ko",
      "prompt": "실수 위의 유한 볼록함수 f가 두 서로 다른 점에서 같은 전역최솟값을 갖는다. 그 사이에서 f는?",
      "why": "볼록성에 의한 상계와 전역 최솟값 하계가 일치한다.",
      "choices": [
        "일정하다",
        "엄격히 감소한다",
        "반드시 미분불가능하다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.convex.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "\\(f(x,y)=x^2+4xy+y^2\\)는 \\(\\mathbb R^2\\)에서 볼록한가?",
      "why": "직선 \\((x,y)=(t,-t)\\)에 제한하면 \\(-2t^2\\)로 볼록하지 않다.",
      "choices": [
        "볼록하다",
        "볼록하지 않다",
        "원점의 열린 근방에서만 볼록하다"
      ],
      "answerIndex": 1
    }
  ],
  "ap.duality": [
    {
      "id": "ap.duality.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "min x² subject to 3−x≤0의 최적 KKT 승수는?",
      "why": "정상성 2x−λ=0과 x=3에서 λ=6이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "ap.duality.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "KKT 조건에서 부등식 제약 g(x*)=−2이면 승수 λ는?",
      "why": "상보성 λg(x*)=0이다.",
      "choices": [
        "0",
        "2",
        "−2"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.duality.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "표준 볼록 최적화에서 유한 최적값과 Slater 조건을 가정할 때 보장되는 것은?",
      "why": "엄격한 실행가능성으로 쌍대 간극이 사라진다.",
      "choices": [
        "강한 쌍대성",
        "목적함수의 엄격한 볼록성",
        "모든 실행가능점의 최적성"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.duality.q04",
      "difficulty": 3,
      "language": "ko",
      "prompt": "f(x)=x²의 Fenchel 켤레 f*(3)의 값은?",
      "why": "sup_x(3x−x²)는 x=3/2에서 9/4이다.",
      "written": {
        "type": "rational",
        "expected": "9/4"
      }
    },
    {
      "id": "ap.duality.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "\\((x-1)^2\\)를 \\(4-x\\le0\\)에서 최소화할 때, 이 제약의 최적 KKT 승수는?",
      "why": "최적점은 \\(x=4\\)이다. 정상성 \\(2(x-1)-\\lambda=0\\)에서 \\(\\lambda=6\\)이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    }
  ],
  "ap.lp": [
    {
      "id": "ap.lp.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "max 3x+2y subject to x+y≤4, x≤2, x,y≥0의 최적값은?",
      "why": "(2,2)에서 10이고 3x+2y=2(x+y)+x≤10이다.",
      "written": {
        "type": "integer",
        "expected": "10"
      }
    },
    {
      "id": "ap.lp.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "min 2x+3y subject to x+y≥5, x,y≥0의 쌍대 최적값은?",
      "why": "쌍대 max 5u, 0≤u≤2, u≤3에서 u=2이다.",
      "written": {
        "type": "integer",
        "expected": "10"
      }
    },
    {
      "id": "ap.lp.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "선형계획 실행가능 영역이 무계이면 최소화 목적함수도 반드시 아래로 무계인가?",
      "why": "min x subject to x≥0의 최적값은 0이다.",
      "choices": [
        "아니다",
        "그렇다",
        "실행가능해가 존재하지 않는다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.lp.q04",
      "difficulty": 3,
      "language": "ko",
      "prompt": "max x+4y subject to 2x+y≤6, x+2y≤6, x,y≥0의 최적값은?",
      "why": "(0,3)에서 12이며 x+4y≤2(x+2y)≤12이다.",
      "written": {
        "type": "integer",
        "expected": "12"
      }
    },
    {
      "id": "ap.lp.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "\\(x+y\\le6,\\ x\\le4,\\ x,y\\ge0\\)일 때 \\(4x+3y\\)의 최댓값은?",
      "why": "\\(4x+3y=3(x+y)+x\\le18+4=22\\)이고 \\((4,2)\\)에서 달성한다.",
      "written": {
        "type": "integer",
        "expected": "22"
      }
    }
  ],
  "ap.descent": [
    {
      "id": "ap.descent.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(x)=3x²에서 x₀=2, gradient descent step size 1/12일 때 x₁은?",
      "why": "2−12/12=1이다.",
      "written": {
        "type": "rational",
        "expected": "1"
      }
    },
    {
      "id": "ap.descent.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(x,y)=x²+4y²에서 (3,2)로부터 정확한 Newton step을 한 번 수행한다. 새 점의 좌표 합은?",
      "why": "이차함수의 Hessian은 가역이며 Newton step은 원점으로 이동한다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "ap.descent.q03",
      "difficulty": 3,
      "language": "ko",
      "prompt": "양의 정부호 Hessian의 이차함수에 exact line search를 사용한 steepest descent에서 연속 gradient의 관계는?",
      "why": "직선 위 최소화의 일차조건이 새 gradient와 이전 방향의 내적 0을 준다.",
      "choices": [
        "서로 직교한다",
        "항상 평행하다",
        "항상 길이가 같다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.descent.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(x)=x²에서 고정 step size α의 gradient descent가 모든 시작점에서 0으로 수렴하는 범위는?",
      "why": "반복 배율 1−2α의 절댓값이 1 미만이어야 한다.",
      "choices": [
        "0<α<1",
        "α>1",
        "α=1만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.descent.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "\\(f(x)=2(x-1)^2\\)에서 \\(x_0=5\\), 스텝 크기 \\(1/8\\)로 경사하강법을 한 번 적용한 \\(x_1\\)은?",
      "why": "\\(f'(5)=16\\)이므로 \\(x_1=5-16/8=3\\)이다.",
      "written": {
        "type": "rational",
        "expected": "3"
      }
    }
  ],
  "ap.control": [
    {
      "id": "ap.control.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "A=[[0,1],[0,0]], B=(0,1)ᵀ인 2차원 선형계의 controllability matrix의 rank는?",
      "why": "B와 AB=(1,0)ᵀ가 독립이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ap.control.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "선형계 x'=Ax+Bu에서 A=0이고 n=2, B=(1,0)ᵀ이면 도달 가능한 부분공간은?",
      "why": "AB=0이므로 도달 공간은 B의 상이다.",
      "choices": [
        "x축",
        "평면 전체",
        "y축"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.control.q03",
      "difficulty": 3,
      "language": "ko",
      "prompt": "실수 선형계 x'=Ax+Bu가 controllable일 때 상태 피드백으로 가능한 것은?",
      "why": "극 배치 정리는 A+BK의 고유값을 지정한다.",
      "choices": [
        "폐루프 극의 임의 배치(켤레쌍 조건)",
        "A 자체의 고유값 변경",
        "B를 0으로 변경"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.control.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "상태공간 차원 n인 선형계에서 controllability matrix의 rank가 n−1이면?",
      "why": "Kalman rank 조건은 full rank를 요구한다.",
      "choices": [
        "제어불가능하다",
        "제어가능하다",
        "B=0이어야 한다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.control.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "두 상태의 선형계에서 \\(A=\\operatorname{diag}(0,1)\\)이고 입력벡터가 \\(B=(1,1)^{\\mathsf T}\\)이다. 제어가능성 행렬 \\([B\\;AB]\\)의 계수(rank)는?",
      "why": "\\(AB=(0,1)^{\\mathsf T}\\)이므로 두 열은 선형독립이다.",
      "choices": [
        "\\(0\\)",
        "\\(1\\)",
        "\\(2\\)"
      ],
      "answerIndex": 2
    }
  ],
  "ap.variational": [
    {
      "id": "ap.variational.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "J[y]=∫₀¹(y')² dx, y(0)=0, y(1)=3의 최소값은?",
      "why": "y=3x이며 Cauchy–Schwarz로 전역최소이다.",
      "written": {
        "type": "integer",
        "expected": "9"
      }
    },
    {
      "id": "ap.variational.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "L(y,y')=(y')²/2+y²/2의 Euler–Lagrange 방정식은?",
      "why": "d/dx(∂L/∂y')−∂L/∂y=0에 대입한다.",
      "choices": [
        "y''=y",
        "y''=−y",
        "y'=y²"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.variational.q03",
      "difficulty": 3,
      "language": "ko",
      "prompt": "L(q,q',t)가 t에 명시적으로 의존하지 않으면 Euler–Lagrange 해에서 보존되는 양은?",
      "why": "시간 병진 대칭으로 에너지 형태의 양이 보존된다.",
      "choices": [
        "q'∂L/∂q'−L",
        "L 자체가 항상 일정",
        "q 자체가 항상 일정"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.variational.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "y(0)=0,y(1)=1에서 ∫₀¹(y')² dx를 최소화하는 함수의 x=1/3 값은?",
      "why": "최소화 함수는 y=x이다.",
      "written": {
        "type": "rational",
        "expected": "1/3"
      }
    },
    {
      "id": "ap.variational.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "절대연속인 \\(y\\) 중 \\(y(0)=1,\\ y(2)=5\\)를 만족하는 함수에 대해 \\(\\int_0^2(y'(x))^2\\,dx\\)의 최솟값은?",
      "why": "Cauchy–Schwarz로 \\(4^2\\le 2\\int_0^2(y')^2\\,dx\\)이며 \\(y(x)=1+2x\\)에서 등호이다.",
      "written": {
        "type": "integer",
        "expected": "8"
      }
    }
  ],
  "ap.roots": [
    {
      "id": "ap.roots.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "x²−5=0에 Newton 방법을 x₀=2에서 한 번 적용한 x₁은?",
      "why": "2−(4−5)/4=9/4이다.",
      "written": {
        "type": "rational",
        "expected": "9/4"
      }
    },
    {
      "id": "ap.roots.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "길이 16의 초기 이분법 구간을 6회 반으로 줄이면 길이의 역수는?",
      "why": "길이는 16/64=1/4이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ap.roots.q03",
      "difficulty": 3,
      "language": "ko",
      "prompt": "단순근 근처의 Newton 방법에서 일반적인 국소 이차수렴의 핵심 가정은?",
      "why": "Taylor 전개와 비영 도함수가 일차 오차항을 제거한다.",
      "choices": [
        "근에서 f'≠0이고 충분한 매끄러움",
        "근에서 f'=0",
        "모든 초기값에서 수렴"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.roots.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(x)=x³에 Newton 방법을 x₀=3에서 한 번 적용한 x₁은?",
      "why": "x−x³/(3x²)=2x/3이다.",
      "written": {
        "type": "rational",
        "expected": "2"
      }
    },
    {
      "id": "ap.roots.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "\\(f(x)=x^2-7\\)에 Newton 방법을 \\(x_0=3\\)에서 한 번 적용한 \\(x_1\\)은?",
      "why": "\\(x_1=3-(9-7)/6=8/3\\)이다.",
      "written": {
        "type": "rational",
        "expected": "8/3"
      }
    }
  ],
  "ap.interp": [
    {
      "id": "ap.interp.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "(0,1),(1,4),(2,9)를 지나는 차수 ≤2 다항식의 x=3에서 값은?",
      "why": "다항식은 (x+1)²이다.",
      "written": {
        "type": "integer",
        "expected": "16"
      }
    },
    {
      "id": "ap.interp.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "x=0,2에서 값이 1,4인 선형 보간다항식의 x=1 값은?",
      "why": "중점에서 두 값의 평균이다.",
      "written": {
        "type": "rational",
        "expected": "5/2"
      }
    },
    {
      "id": "ap.interp.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "고차 다항식 보간에서 균일 절점 대신 Chebyshev 절점을 쓰는 주된 이유는?",
      "why": "절점 선택은 보간 오차에 영향을 준다.",
      "choices": [
        "절점 다항식의 최대 크기와 경계 부근 진동을 줄이기 위해",
        "모든 함수의 오차를 0으로 만들기 위해",
        "차수를 무한대로 만들기 위해"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.interp.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "절점 0,1,3에서 f(x)=x²의 2차 divided difference는?",
      "why": "이차 다항식의 최고차항 계수와 같다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ap.interp.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "\\((-1,1),(0,2),(2,10)\\)을 지나는 차수 2 이하의 보간다항식 \\(p\\)에 대해 \\(p(1)\\)은?",
      "why": "세 점을 잇는 이차식은 \\(p(x)=x^2+2x+2\\)이므로 \\(p(1)=5\\)이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    }
  ],
  "ap.quad": [
    {
      "id": "ap.quad.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "[0,2]에서 f(x)=x²에 단일 사다리꼴 공식을 적용한 값은?",
      "why": "2에 양 끝값 평균 2를 곱한다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ap.quad.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "[0,2]에서 f(x)=x³에 단일 Simpson 공식을 적용한 값은?",
      "why": "(2/6)(0+4·1+8)=4이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ap.quad.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f가 C²이고 [a,b]에서 f''≥0이면 복합 사다리꼴 공식과 실제 적분값의 관계는?",
      "why": "볼록함수의 현은 그래프 위에 있다.",
      "choices": [
        "근사값이 크거나 같다",
        "근사값이 작거나 같다",
        "항상 같다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.quad.q04",
      "difficulty": 3,
      "language": "ko",
      "prompt": "[0,1]에서 f(x)=x²에 한 구간 중점 공식을 적용할 때 실제 적분값에서 근사값을 뺀 값은?",
      "why": "1/3−1/4=1/12이다.",
      "written": {
        "type": "rational",
        "expected": "1/12"
      }
    },
    {
      "id": "ap.quad.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "\\([0,2]\\)에서 \\(f(x)=x^2+2x\\)에 대해 한 구간 중점 공식의 근삿값을 정확한 적분값에서 빼면?",
      "why": "정확한 적분은 \\(20/3\\), 중점 근사는 \\(2f(1)=6\\)이므로 차이는 \\(2/3\\)이다.",
      "written": {
        "type": "rational",
        "expected": "2/3"
      }
    }
  ],
  "ap.matrixsolve": [
    {
      "id": "ap.matrixsolve.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "A=[[4,2],[2,5]]=LLᵀ의 양의 대각 하삼각 L에서 L₂₂는?",
      "why": "L₁₁=2,L₂₁=1,L₂₂²=5−1=4이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ap.matrixsolve.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Gaussian elimination에서 부분 피벗팅을 사용하는 주된 목적은?",
      "why": "열의 큰 원소를 피벗으로 골라 승수 크기를 제한한다.",
      "choices": [
        "작은 피벗으로 나눌 때 생기는 수치 오차를 줄인다",
        "정확한 rank를 항상 증가시킨다",
        "모든 행렬을 대칭으로 바꾼다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.matrixsolve.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "A=[[2,1],[1,2]], b=(3,0)ᵀ의 해 x에서 첫 좌표는?",
      "why": "2x₁+x₂=3, x₁+2x₂=0에서 x₁=2이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ap.matrixsolve.q04",
      "difficulty": 3,
      "language": "ko",
      "prompt": "가역 n×n 행렬 A에서 행 교환 없는 LU 분해가 비영 피벗으로 가능할 필요충분조건은?",
      "why": "각 피벗은 연속 선도 주부분행렬식의 비이다.",
      "choices": [
        "모든 선도 주부분행렬식이 0이 아니다",
        "모든 원소가 0이 아니다",
        "모든 고유값이 양수이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.matrixsolve.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "\\(A=\\begin{pmatrix}3&1\\\\1&2\\end{pmatrix}\\), \\(b=(7,4)^{\\mathsf T}\\)일 때 \\(Ax=b\\)의 해에서 두 번째 좌표는?",
      "why": "둘째 식을 세 배 한 뒤 첫째 식을 빼면 \\(5x_2=12-7=5\\)이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    }
  ],
  "ap.leastsq": [
    {
      "id": "ap.leastsq.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "벡터 (1,3,8)을 span{(1,1,1)}에 직교투영한다. 투영점 첫 좌표는?",
      "why": "세 좌표의 평균은 4이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ap.leastsq.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "A가 full column rank이고 thin QR 분해 A=QR일 때 최소제곱을 푸는 삼각계는?",
      "why": "Q의 열들이 직교정규이다.",
      "choices": [
        "Rx=Qᵀb",
        "Qx=Rb",
        "Rᵀx=Qb"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.leastsq.q03",
      "difficulty": 3,
      "language": "ko",
      "prompt": "A가 full column rank일 때 κ₂(AᵀA)와 κ₂(A)의 관계는?",
      "why": "AᵀA의 고유값은 A의 특잇값 제곱이다.",
      "choices": [
        "κ₂(AᵀA)=κ₂(A)²",
        "항상 동일",
        "κ₂(AᵀA)=1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.leastsq.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "점 (0,1),(1,2),(2,6)에 최소제곱 직선 y=a+bx를 적합한다. 기울기 b는?",
      "why": "평균 x=1이고 Σ(x−1)y=5, Σ(x−1)²=2이다.",
      "written": {
        "type": "rational",
        "expected": "5/2"
      }
    },
    {
      "id": "ap.leastsq.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "\\((2,3,5)\\)를 \\(\\operatorname{span}\\{(1,2,2)\\}\\)에 직교투영한다. 투영점의 첫 좌표는?",
      "why": "방향벡터와의 내적을 그 벡터의 제곱길이로 나누면 \\((2+6+10)/(1+4+4)=2\\)이다.",
      "written": {
        "type": "rational",
        "expected": "2"
      }
    }
  ],
  "ap.ode": [
    {
      "id": "ap.ode.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "y'=−2y, y₀=1, h=1/4에서 명시적 Euler 두 step 후 y₂는?",
      "why": "매 step 배율은 1−2h=1/2이다.",
      "written": {
        "type": "rational",
        "expected": "1/4"
      }
    },
    {
      "id": "ap.ode.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "y'=−3y, y₀=1, h=1에서 후진 Euler 한 step의 값은?",
      "why": "y₁=1−3y₁이다.",
      "written": {
        "type": "rational",
        "expected": "1/4"
      }
    },
    {
      "id": "ap.ode.q03",
      "difficulty": 3,
      "language": "ko",
      "prompt": "시험방정식 y'=λy에서 Re λ<0일 때 후진 Euler의 절대 안정성은?",
      "why": "증폭인자 1/(1−hλ)의 절댓값은 1 미만이다.",
      "choices": [
        "모든 h>0에서 안정",
        "h가 충분히 크면 항상 불안정",
        "λ가 순허수일 때만 안정"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.ode.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "명시적 Euler의 y'=−4y에 대한 엄격한 절대 안정 조건은?",
      "why": "증폭인자 1−4h의 절댓값이 1 미만이다.",
      "choices": [
        "0<h<1/2",
        "h>1/2",
        "h=1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.ode.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "\\(y'=-3y,\\ y_0=4,\\ h=1/6\\)에서 전진 Euler 두 단계 후 \\(y_2\\)는?",
      "why": "한 단계의 증폭인자는 \\(1-3h=1/2\\)이므로 \\(y_2=4(1/2)^2=1\\)이다.",
      "written": {
        "type": "rational",
        "expected": "1"
      }
    }
  ],
  "ap.fdm": [
    {
      "id": "ap.fdm.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(x)=x⁴에서 x=0,h=1의 중심 2차 차분값은?",
      "why": "1+1−0=2이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ap.fdm.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "1차원 열방정식 u_t=u_xx의 표준 FTCS에서 Δx=1/2일 때 von Neumann 안정성을 위한 최대 Δt는?",
      "why": "확산수 Δt/(Δx)²가 1/2 이하여야 한다.",
      "written": {
        "type": "rational",
        "expected": "1/8"
      }
    },
    {
      "id": "ap.fdm.q03",
      "difficulty": 3,
      "language": "ko",
      "prompt": "Lax 등가 정리에서 잘 설정된 선형 초기값 문제에 대한 일관된 차분법의 수렴성과 동치인 것은?",
      "why": "일관성과 안정성이 수렴을 보장한다.",
      "choices": [
        "안정성",
        "격자 대칭성",
        "오차가 항상 정확히 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.fdm.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "−u''=0, 양 끝점 u₀=1,u₃=7이고 내부점에 중심차분을 적용한다. u₂는?",
      "why": "내부점은 이웃 평균이므로 1,3,5,7이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "ap.fdm.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "\\(u_t=2u_{xx}\\)를 표준 1차원 FTCS로 근사한다. \\(\\Delta x=1/2\\)에서 von Neumann 안정성을 위한 최대 \\(\\Delta t\\)는?",
      "why": "확산수 \\(2\\Delta t/(\\Delta x)^2\\)가 \\(1/2\\) 이하여야 하므로 \\(\\Delta t\\le1/16\\)이다.",
      "written": {
        "type": "rational",
        "expected": "1/16"
      }
    }
  ],
  "ap.entropy": [
    {
      "id": "ap.entropy.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "확률 (1/2,1/4,1/8,1/8)의 base-2 entropy에 4를 곱한 값은?",
      "why": "H=1/2+1/2+3/8+3/8=7/4이다.",
      "written": {
        "type": "integer",
        "expected": "7"
      }
    },
    {
      "id": "ap.entropy.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "X가 8개 값에서 균등하고 Y=X이면 I(X;Y)는 몇 bit인가?",
      "why": "H(X|Y)=0이고 H(X)=3이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "ap.entropy.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "독립인 유한 이산확률변수 X,Y의 joint entropy는?",
      "why": "연쇄법칙과 독립성을 쓴다.",
      "choices": [
        "H(X)+H(Y)",
        "H(X)H(Y)",
        "max(H(X),H(Y))"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.entropy.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "유한 표본공간에서 D(P||Q)=0의 필요충분조건은?",
      "why": "Gibbs 부등식의 등호 조건이다.",
      "choices": [
        "P=Q",
        "P와 Q가 독립",
        "P가 균등"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.entropy.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "네 기호의 확률이 \\((1/2,1/4,1/4,0)\\)이다. \\(0\\log_2 0=0\\)으로 둘 때 Shannon 엔트로피는 몇 비트인가?",
      "why": "세 비영 확률의 기여가 각각 \\(1/2\\)비트이므로 합은 \\(3/2\\)이다.",
      "written": {
        "type": "rational",
        "expected": "3/2"
      }
    }
  ],
  "ap.channel": [
    {
      "id": "ap.channel.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "binary erasure channel의 erasure 확률이 1/4이면 capacity는 몇 bit/use인가?",
      "why": "C=1−ε이다.",
      "written": {
        "type": "rational",
        "expected": "3/4"
      }
    },
    {
      "id": "ap.channel.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "binary symmetric channel의 crossover 확률이 1/2이면 capacity는?",
      "why": "출력은 입력과 독립이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "ap.channel.q03",
      "difficulty": 3,
      "language": "ko",
      "prompt": "Markov chain X→Y→Z의 데이터 처리 부등식은?",
      "why": "추가 처리로 원래 변수에 관한 정보가 늘지 않는다.",
      "choices": [
        "I(X;Z)≤I(X;Y)",
        "I(X;Z)≥I(X;Y)",
        "I(X;Z)=H(X) 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.channel.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "잡음 없는 16진 입력·출력 채널의 capacity는 몇 bit/use인가?",
      "why": "균등 입력에서 log₂16=4이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ap.channel.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "소거 확률 \\(2/5\\)인 이진 소거 채널의 용량은 사용당 몇 비트인가?",
      "why": "균등한 입력의 1비트는 소거되지 않을 때만 전달되므로 용량은 \\(1-2/5=3/5\\)이다.",
      "written": {
        "type": "rational",
        "expected": "3/5"
      }
    }
  ],
  "ap.sourcecode": [
    {
      "id": "ap.sourcecode.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "이진 코드 길이 (1,2,2,3)가 prefix code에 가능한가?",
      "why": "Kraft 합은 9/8이다.",
      "choices": [
        "불가능",
        "가능하며 완전하다",
        "항상 길이를 유지해 가능"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.sourcecode.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "확률 (1/2,1/4,1/4)의 기호에 코드 0,10,11을 부여한다. 평균 길이는?",
      "why": "1/2·1+1/4·2+1/4·2=3/2이다.",
      "written": {
        "type": "rational",
        "expected": "3/2"
      }
    },
    {
      "id": "ap.sourcecode.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "유한 기호원에서 Huffman 코딩이 최소화하는 것은?",
      "why": "두 최소확률 기호의 결합을 반복하는 최적 탐욕 알고리즘이다.",
      "choices": [
        "이진 prefix code 중 기대 코드 길이",
        "항상 최대 코드 길이",
        "기호 entropy 자체"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.sourcecode.q04",
      "difficulty": 3,
      "language": "ko",
      "prompt": "기호 확률 (1/3,1/3,1/3)인 기호원에서 단일 기호의 최적 이진 prefix code 평균 길이는 entropy와 어떤 관계인가?",
      "why": "최적 길이는 (1,2,2)로 평균 5/3>log₂3이다.",
      "choices": [
        "엄격히 크다",
        "같다",
        "작다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.sourcecode.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "이진 접두 코드에 길이가 \\(1,3,3,3,3\\)인 다섯 코드어를 둘 수 있는가?",
      "why": "Kraft 합은 \\(1/2+4/8=1\\)이다. 예를 들어 \\(0,100,101,110,111\\)이 가능하다.",
      "choices": [
        "가능하다",
        "코드어가 다섯 개라서 불가능하다",
        "길이 1과 3을 섞을 수 없어 불가능하다"
      ],
      "answerIndex": 0
    }
  ],
  "ap.estimation": [
    {
      "id": "ap.estimation.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "독립 동일분포 X₁,…,X₈의 분산이 6이면 표본평균의 분산은?",
      "why": "독립성으로 Var(X̄)=6/8이다.",
      "written": {
        "type": "rational",
        "expected": "3/4"
      }
    },
    {
      "id": "ap.estimation.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Bernoulli(p) 독립표본 (1,1,0,1,0)의 p에 대한 최대우도추정량은?",
      "why": "우도 최댓값은 성공 비율에서 얻어진다.",
      "written": {
        "type": "rational",
        "expected": "3/5"
      }
    },
    {
      "id": "ap.estimation.q03",
      "difficulty": 3,
      "language": "ko",
      "prompt": "충분통계량 S와 제곱적분 가능한 불편추정량 T에 대해 E[T|S]는?",
      "why": "반복 기댓값과 총분산 법칙을 쓴다.",
      "choices": [
        "불편성을 유지하며 분산이 증가하지 않는다",
        "반드시 분산 0이다",
        "항상 편향이 크다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.estimation.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "N(θ,1) 독립표본 4개에서 정칙 불편추정량의 Cramér–Rao 분산 하한은?",
      "why": "각 관측 정보량 1의 합은 4이다.",
      "written": {
        "type": "rational",
        "expected": "1/4"
      }
    },
    {
      "id": "ap.estimation.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Bernoulli 모형에서 독립 관측값이 \\(0,1,1,0,1,1\\)이다. 성공확률 \\(p\\)의 최대우도추정량 값은?",
      "why": "성공 4회, 전체 6회이므로 최대우도추정값은 \\(4/6=2/3\\)이다.",
      "written": {
        "type": "rational",
        "expected": "2/3"
      }
    }
  ],
  "ap.testing": [
    {
      "id": "ap.testing.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "검정이 대립가설에서 기각확률 0.85를 가지면 그 점의 제2종 오류 확률은?",
      "why": "1−0.85=0.15이다.",
      "written": {
        "type": "rational",
        "expected": "3/20"
      }
    },
    {
      "id": "ap.testing.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "5개 가설의 가족별 오류율을 0.05 이하로 제한하는 Bonferroni 개별 유의수준은?",
      "why": "합집합 상계로 0.05/5=0.01이다.",
      "written": {
        "type": "rational",
        "expected": "1/100"
      }
    },
    {
      "id": "ap.testing.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "단순 귀무가설과 단순 대립가설의 고정 수준에서 Neyman–Pearson 보조정리가 제시하는 최강력 검정은?",
      "why": "대립 대 귀무 우도비가 큰 관측을 우선 기각한다.",
      "choices": [
        "우도비 검정(필요시 무작위화)",
        "항상 양측 t 검정",
        "표본 중앙값만 사용"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.testing.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "p-value 0.03 자체가 의미하지 않는 것은?",
      "why": "p-value는 가설의 사후확률이 아니다.",
      "choices": [
        "귀무가설이 참일 사후확률이 0.03이다",
        "유효한 p-value라면 0.05 수준에서 기각 가능",
        "관측된 검정통계량에 의존하는 수치이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.testing.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "여덟 가설을 검정한다. Bonferroni 방법으로 가족별 오류율을 \\(0.04\\) 이하로 제한할 때 동일하게 배분한 개별 유의수준은?",
      "why": "전체 한도를 여덟 검정에 나누면 \\(0.04/8=0.005=1/200\\)이다.",
      "written": {
        "type": "rational",
        "expected": "1/200"
      }
    }
  ],
  "ap.asympt": [
    {
      "id": "ap.asympt.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "√n(Tₙ−2)⇒N(0,3), g(t)=t²일 때 √n(g(Tₙ)−4)의 점근분산은?",
      "why": "g'(2)=4이므로 4²·3=48이다.",
      "written": {
        "type": "integer",
        "expected": "48"
      }
    },
    {
      "id": "ap.asympt.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Xₙ⇒N(0,1), Yₙ→P 2이면 Xₙ+Yₙ의 극한분포는?",
      "why": "Slutsky 정리에 의해 상수만큼 이동한다.",
      "choices": [
        "N(2,1)",
        "N(0,3)",
        "N(0,1)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.asympt.q03",
      "difficulty": 3,
      "language": "ko",
      "prompt": "√n Tₙ⇒N(0,1)이고 g(t)=t²이면 n g(Tₙ)의 극한분포는?",
      "why": "연속사상 정리를 √n Tₙ의 제곱에 적용한다.",
      "choices": [
        "자유도 1인 χ² 분포",
        "N(0,1)",
        "상수 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.asympt.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "√n(Tₙ−1)⇒N(0,4), g(t)=3t+2일 때 √n(g(Tₙ)−5)의 점근분산은?",
      "why": "기울기 제곱 9를 4에 곱한다.",
      "written": {
        "type": "integer",
        "expected": "36"
      }
    },
    {
      "id": "ap.asympt.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "\\(\\sqrt n(T_n-3)\\Rightarrow N(0,2)\\)이고 \\(g(t)=t^2\\)이다. \\(\\sqrt n(g(T_n)-9)\\)의 점근분산은?",
      "why": "델타 방법에서 \\(g'(3)=6\\)이므로 점근분산은 \\(6^2\\cdot2=72\\)이다.",
      "written": {
        "type": "integer",
        "expected": "72"
      }
    }
  ],
  "ap.decision": [
    {
      "id": "ap.decision.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "두 모수에서 결정규칙 A의 risk가 (2,7), B가 (4,4)이고 선택지가 A,B 두 개뿐이다. minimax risk는?",
      "why": "최대 위험은 각각 7과 4이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ap.decision.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "θ의 사후분포가 0에 1/4, 2에 3/4의 확률을 갖는다. 제곱오차 손실에서 Bayes 행동은?",
      "why": "사후평균이 사후 기대 제곱오차를 최소화한다.",
      "written": {
        "type": "rational",
        "expected": "3/2"
      }
    },
    {
      "id": "ap.decision.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "추정량 T의 평균제곱오차(MSE)는 어떻게 분해되는가?",
      "why": "E[(T−θ)²]를 E[T] 중심으로 전개한다.",
      "choices": [
        "분산 + 편향의 제곱",
        "분산 − 편향의 제곱",
        "표준편차 + 편향"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.decision.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "두 모수에서 A의 위험이 (2,6)이다. 균등 사전확률에 대한 A의 Bayes risk는?",
      "why": "(2+6)/2=4이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ap.decision.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "\\(\\theta\\)의 사후확률이 \\(\\theta=-1\\)에서 \\(1/3\\), \\(\\theta=2\\)에서 \\(2/3\\)이다. 제곱오차 손실에서 베이즈 행동은?",
      "why": "사후평균 \\((-1)/3+2(2/3)=1\\)이 사후 기대손실을 최소화한다.",
      "written": {
        "type": "rational",
        "expected": "1"
      }
    }
  ],
  "ap.lowerbound": [
    {
      "id": "ap.lowerbound.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "두 확률분포 P,Q의 total variation이 0이면?",
      "why": "TV=0은 두 측도가 동일하다는 의미이다.",
      "choices": [
        "모든 검정의 두 분포 하 기각확률이 같다",
        "완벽히 구별 가능하다",
        "KL divergence가 반드시 무한대다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.lowerbound.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "두 단순가설의 total variation 거리가 1/4이다. 동일 사전확률로 최적 검정할 때 평균 오류 확률은?",
      "why": "최소 오류는 (1−TV)/2=3/8이다.",
      "written": {
        "type": "rational",
        "expected": "3/8"
      }
    },
    {
      "id": "ap.lowerbound.q03",
      "difficulty": 3,
      "language": "ko",
      "prompt": "Le Cam 두 점 방법에서 두 모수의 거리와 두 분포의 TV에 대한 바람직한 조합은?",
      "why": "모수 차이는 손실을 만들고 분포 유사성은 구분을 어렵게 한다.",
      "choices": [
        "모수는 멀고 TV는 작다",
        "모수와 TV 모두 0",
        "모수는 같고 TV는 1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.lowerbound.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "P,Q의 KL divergence D(P||Q)가 0이면 두 분포의 TV는?",
      "why": "Pinsker 부등식 또는 KL 등호 조건으로 TV=0이다.",
      "choices": [
        "0",
        "1",
        "무한대"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.lowerbound.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "두 단순가설의 사전확률이 각각 \\(1/2\\)이고 두 분포의 총변동거리 \\(\\sup_A|P(A)-Q(A)|\\)가 \\(2/5\\)이다. 최소 평균 오류확률은?",
      "why": "동일 사전확률에서 최적 오류확률은 \\((1-\\operatorname{TV}(P,Q))/2=3/10\\)이다.",
      "written": {
        "type": "rational",
        "expected": "3/10"
      }
    }
  ],
  "ap.hamilton": [
    {
      "id": "ap.hamilton.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "H(q,p)=p²/2+2q²에서 (q,p)=(3,1)일 때 p'는?",
      "why": "p'=−∂H/∂q=−4q이다.",
      "written": {
        "type": "integer",
        "expected": "-12"
      }
    },
    {
      "id": "ap.hamilton.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "H=p²/2+9q²/2인 조화진동자의 각진동수는?",
      "why": "q''=−9q이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "ap.hamilton.q03",
      "difficulty": 3,
      "language": "ko",
      "prompt": "시간독립 Hamiltonian의 정준 흐름에서 H가 보존되는 이유는?",
      "why": "Poisson bracket의 반대칭성을 쓴다.",
      "choices": [
        "dH/dt={H,H}=0",
        "q와 p가 각각 일정",
        "모든 정준변환이 항등변환"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.hamilton.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Poisson bracket {f,g}=f_q g_p−f_p g_q에서 {q²,p²}의 (q,p)=(2,3)에서 값은?",
      "why": "4qp=24이다.",
      "written": {
        "type": "integer",
        "expected": "24"
      }
    },
    {
      "id": "ap.hamilton.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "정준 변수 \\(q,p\\)의 Hamiltonian이 \\(H(q,p)=p^2/2+3q^2\\)이다. \\((q,p)=(-2,1)\\)에서 \\(\\dot p\\)는?",
      "why": "\\(\\dot p=-\\partial H/\\partial q=-6q\\)이므로 값은 \\(12\\)이다.",
      "written": {
        "type": "integer",
        "expected": "12"
      }
    }
  ],
  "ap.quantum": [
    {
      "id": "ap.quantum.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "정규화 상태 ψ=(3/5,4/5)ᵀ에서 첫 표준기저 상태의 측정 확률은?",
      "why": "Born 규칙에 따라 진폭 절댓값의 제곱이다.",
      "written": {
        "type": "rational",
        "expected": "9/25"
      }
    },
    {
      "id": "ap.quantum.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "상태 ψ=(1/√2,1/√2)ᵀ와 관측량 A=diag(1,7)의 기댓값은?",
      "why": "(1+7)/2=4이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ap.quantum.q03",
      "difficulty": 3,
      "language": "ko",
      "prompt": "시간독립 자기수반 H에 의해 U(t)=exp(−itH)가 정의될 때 보존되는 것은?",
      "why": "스펙트럼 정리에 의해 U(t)는 unitary이다.",
      "choices": [
        "상태의 Hilbert norm",
        "모든 관측량의 기댓값",
        "항상 모든 상태의 방향"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.quantum.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "서로 교환하는 유한차원 Hermitian 행렬 두 개의 성질은?",
      "why": "각 고유공간은 다른 행렬에 대해 불변이다.",
      "choices": [
        "공통 직교정규 고유기저가 존재",
        "반드시 같은 고유값",
        "항상 둘 다 스칼라 행렬"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.quantum.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "정규화 상태 \\(\\psi=(1/2,\\sqrt3/2)^{\\mathsf T}\\)에서 관측량 \\(A=\\operatorname{diag}(2,6)\\)의 기댓값은?",
      "why": "각 고유값에 측정 확률을 곱해 더하면 \\(2(1/4)+6(3/4)=5\\)이다.",
      "written": {
        "type": "rational",
        "expected": "5"
      }
    }
  ],
  "ap.forms": [
    {
      "id": "ap.forms.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "R²의 1-form α=x² dy−y dx에 대해 dα의 dx∧dy 계수를 x=2에서 계산하면?",
      "why": "dα=(2x+1)dx∧dy이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "ap.forms.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "R²에서 α=y dx+x dy는 어떤 함수의 외미분인가?",
      "why": "d(xy)=y dx+x dy이다.",
      "choices": [
        "xy",
        "x²+y²",
        "x−y"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.forms.q03",
      "difficulty": 3,
      "language": "ko",
      "prompt": "닫힌 1-form이 모든 점에서 국소적으로 exact이면 전역적으로도 반드시 exact인가?",
      "why": "S¹에 적분이 0이 아닌 닫힌 1-form이 있다.",
      "choices": [
        "아니다",
        "그렇다",
        "모든 다양체에서 H¹=0이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.forms.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "단위 정사각형의 반시계방향 경계에서 α=x dy의 선적분은?",
      "why": "Stokes 정리로 ∫ dx∧dy=1이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ap.forms.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "1-형식 \\(\\alpha=x^3\\,dy-2y\\,dx\\)에 대해 \\(x=1\\)에서 \\(d\\alpha\\)의 \\(dx\\wedge dy\\) 계수는?",
      "why": "\\(d\\alpha=(3x^2+2)\\,dx\\wedge dy\\)이므로 계수는 \\(5\\)이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    }
  ],
  "ap.eigen": [
    {
      "id": "ap.eigen.q01",
      "difficulty": 2,
      "language": "ko",
      "prompt": "A=diag(−2,4), x=(1,1)ᵀ의 Rayleigh quotient는?",
      "why": "(−2+4)/2=1이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ap.eigen.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "A=[[5,2],[2,5]]의 최소 고유값은?",
      "why": "(1,−1)ᵀ에 대응하는 값은 5−2이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "ap.eigen.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "실수 대칭행렬의 최대 고유값의 변분 특성은?",
      "why": "최대 고유벡터가 상계를 달성한다.",
      "choices": [
        "단위구면에서 xᵀAx의 최대값",
        "단위구면에서 xᵀAx의 최소값",
        "모든 x에서 xᵀAx의 평균"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.eigen.q04",
      "difficulty": 3,
      "language": "ko",
      "prompt": "실수 대칭행렬의 최소 고유값이 양수라는 조건과 동치인 것은?",
      "why": "직교 고유기저에서 이차형식을 전개한다.",
      "choices": [
        "모든 비영 x에 대해 xᵀAx>0",
        "모든 행렬 원소가 양수",
        "모든 행렬 원소가 0이 아님"
      ],
      "answerIndex": 0
    },
    {
      "id": "ap.eigen.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "\\(A=\\operatorname{diag}(-1,4)\\), \\(x=(2,1)^{\\mathsf T}\\)의 Rayleigh 몫은?",
      "why": "분자가 \\(-1\\cdot 4+4=0\\), 분모가 \\(4+1=5\\)이다.",
      "written": {
        "type": "rational",
        "expected": "0"
      }
    }
  ]
};
for(const [topic,rows] of Object.entries(banks)) MA.challenge.registerTopic(topic,rows);
const mappings={
  "boyd-cvx/3": [
    "ap.convex"
  ],
  "rockafellar-ca/4": [
    "ap.convex"
  ],
  "bertsekas-nlp/2": [
    "ap.convex"
  ],
  "nesterov-lco/2": [
    "ap.convex"
  ],
  "boyd-cvx/5": [
    "ap.duality"
  ],
  "rockafellar-ca/28": [
    "ap.duality"
  ],
  "bertsekas-nlp/3": [
    "ap.duality"
  ],
  "bertsekas-nlp/5": [
    "ap.duality"
  ],
  "nocedal-wright/12": [
    "ap.duality"
  ],
  "luenberger-ovsm/8": [
    "ap.duality"
  ],
  "bertsimas-tsitsiklis/2": [
    "ap.lp"
  ],
  "bertsimas-tsitsiklis/4": [
    "ap.lp"
  ],
  "nocedal-wright/13": [
    "ap.lp"
  ],
  "bertsekas-nlp/1": [
    "ap.descent"
  ],
  "boyd-cvx/9": [
    "ap.descent"
  ],
  "nesterov-lco/1": [
    "ap.descent"
  ],
  "nocedal-wright/2": [
    "ap.descent"
  ],
  "luenberger-ovsm/10": [
    "ap.descent"
  ],
  "sontag-mct/3": [
    "ap.control"
  ],
  "liberzon-cvoc/2": [
    "ap.variational"
  ],
  "arnold-mmcm/3": [
    "ap.variational"
  ],
  "courant-hilbert-1/4": [
    "ap.variational"
  ],
  "burden-faires/2": [
    "ap.roots"
  ],
  "quarteroni-sacco-saleri/6": [
    "ap.roots"
  ],
  "suli-mayers/1": [
    "ap.roots"
  ],
  "burden-faires/3": [
    "ap.interp"
  ],
  "quarteroni-sacco-saleri/8": [
    "ap.interp"
  ],
  "suli-mayers/6": [
    "ap.interp"
  ],
  "burden-faires/4": [
    "ap.quad"
  ],
  "quarteroni-sacco-saleri/9": [
    "ap.quad"
  ],
  "suli-mayers/7": [
    "ap.quad"
  ],
  "golub-vanloan/3": [
    "ap.matrixsolve"
  ],
  "higham-asna/9": [
    "ap.matrixsolve"
  ],
  "trefethen-bau/20": [
    "ap.matrixsolve"
  ],
  "burden-faires/6": [
    "ap.matrixsolve"
  ],
  "quarteroni-sacco-saleri/3": [
    "ap.matrixsolve"
  ],
  "suli-mayers/2": [
    "ap.matrixsolve"
  ],
  "golub-vanloan/5": [
    "ap.leastsq"
  ],
  "higham-asna/20": [
    "ap.leastsq"
  ],
  "trefethen-bau/11": [
    "ap.leastsq"
  ],
  "luenberger-ovsm/4": [
    "ap.leastsq"
  ],
  "iserles/1": [
    "ap.ode"
  ],
  "iserles/4": [
    "ap.ode"
  ],
  "burden-faires/5": [
    "ap.ode"
  ],
  "leveque-fdm/5": [
    "ap.ode"
  ],
  "leveque-fdm/7": [
    "ap.ode"
  ],
  "leveque-fdm/8": [
    "ap.ode"
  ],
  "quarteroni-sacco-saleri/11": [
    "ap.ode"
  ],
  "suli-mayers/12": [
    "ap.ode"
  ],
  "leveque-fdm/1": [
    "ap.fdm"
  ],
  "leveque-fdm/9": [
    "ap.fdm"
  ],
  "iserles/8": [
    "ap.fdm"
  ],
  "iserles/16": [
    "ap.fdm"
  ],
  "burden-faires/12": [
    "ap.fdm"
  ],
  "cover-thomas/2": [
    "ap.entropy"
  ],
  "csiszar-korner/3": [
    "ap.entropy"
  ],
  "mackay-itila/2": [
    "ap.entropy"
  ],
  "yeung-itnc/2": [
    "ap.entropy"
  ],
  "cover-thomas/7": [
    "ap.channel"
  ],
  "csiszar-korner/6": [
    "ap.channel"
  ],
  "mackay-itila/9": [
    "ap.channel"
  ],
  "mackay-itila/10": [
    "ap.channel"
  ],
  "polyanskiy-wu/19": [
    "ap.channel"
  ],
  "yeung-itnc/7": [
    "ap.channel"
  ],
  "cover-thomas/5": [
    "ap.sourcecode"
  ],
  "mackay-itila/4": [
    "ap.sourcecode"
  ],
  "mackay-itila/5": [
    "ap.sourcecode"
  ],
  "polyanskiy-wu/10": [
    "ap.sourcecode"
  ],
  "yeung-itnc/4": [
    "ap.sourcecode"
  ],
  "lehmann-casella/6": [
    "ap.estimation"
  ],
  "shao-ms/3": [
    "ap.estimation"
  ],
  "shao-ms/4": [
    "ap.estimation"
  ],
  "schervish-ts/5": [
    "ap.estimation"
  ],
  "lehmann-romano/3": [
    "ap.testing"
  ],
  "shao-ms/6": [
    "ap.testing"
  ],
  "schervish-ts/4": [
    "ap.testing"
  ],
  "vandervaart-as/2": [
    "ap.asympt"
  ],
  "vandervaart-as/3": [
    "ap.asympt"
  ],
  "schervish-ts/7": [
    "ap.asympt"
  ],
  "lehmann-romano/11": [
    "ap.asympt"
  ],
  "schervish-ts/3": [
    "ap.decision"
  ],
  "lehmann-romano/1": [
    "ap.decision"
  ],
  "lehmann-romano/8": [
    "ap.decision"
  ],
  "lehmann-casella/4": [
    "ap.decision"
  ],
  "lehmann-casella/5": [
    "ap.decision"
  ],
  "mackay-itila/36": [
    "ap.decision"
  ],
  "tsybakov-ine/2": [
    "ap.lowerbound"
  ],
  "abraham-marsden/3": [
    "ap.hamilton"
  ],
  "arnold-mmcm/9": [
    "ap.hamilton"
  ],
  "takhtajan-qm/1": [
    "ap.hamilton"
  ],
  "teschl-mmqm/5": [
    "ap.quantum"
  ],
  "takhtajan-qm/2": [
    "ap.quantum"
  ],
  "nakahara-gtp/1": [
    "ap.quantum"
  ],
  "frankel-gp/2": [
    "ap.forms"
  ],
  "frankel-gp/3": [
    "ap.forms"
  ],
  "abraham-marsden/2": [
    "ap.forms"
  ],
  "arnold-mmcm/7": [
    "ap.forms"
  ],
  "courant-hilbert-1/5": [
    "ap.eigen"
  ],
  "golub-vanloan/8": [
    "ap.eigen"
  ],
  "trefethen-bau/24": [
    "ap.eigen"
  ],
  "suli-mayers/5": [
    "ap.eigen"
  ],
  "quarteroni-sacco-saleri/5": [
    "ap.eigen"
  ]
};
for(const [key,topics] of Object.entries(mappings)){const [book,n]=key.split('/');MA.challenge.assignTopics(book,Number(n),topics);}
})();
