// Original analysis questions; selective chapter objectives.
'use strict';
(()=>{
const banks={
  "ex.laplace": [
    {
      "id": "ex.laplace.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "R²에서 Δ(x²−y²)는?",
      "why": "2−2=0.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "ex.laplace.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "R³에서 Δ(x²+y²+z²)는?",
      "why": "각 좌표의 이차미분이 2이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "ex.laplace.q03",
      "difficulty": 1,
      "language": "ko",
      "prompt": "조화함수의 평균값 성질에서 원의 중심값은?",
      "why": "반지름에 관계없이 평균값이다.",
      "choices": [
        "경계 평균",
        "경계 최대값",
        "경계 최소값"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.laplace.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "단위원판에서 경계값 cos(3θ)의 조화확장 u(r,θ)는?",
      "why": "극좌표 Laplacian과 원점 정칙성을 이용한다.",
      "choices": [
        "r³cos(3θ)",
        "r cos(3θ)",
        "r⁻³cos(3θ)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.laplace.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "유계 연결 영역에서 경계에 0이고 내부에서 조화인 연속함수는?",
      "why": "u와 −u에 최대원리를 적용한다.",
      "choices": [
        "항등적으로 0",
        "양의 상수",
        "부호가 바뀌는 비영함수"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.laplace.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "R²에서 log r은 r>0에서 어떤 방정식을 만족하는가?",
      "why": "u''+u'/r=0이다.",
      "choices": [
        "Δu=0",
        "Δu=1",
        "Δu=r⁻²"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.laplace.q07",
      "difficulty": 3,
      "language": "ko",
      "prompt": "두 조화함수 u,v의 곱이 조화일 필요충분조건은?",
      "why": "Δ(uv)=2∇u·∇v이다.",
      "choices": [
        "∇u·∇v=0",
        "u=v",
        "둘 다 유계"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.laplace.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "조화함수 u의 각 편미분이 존재하는 내부에서 그 편미분은?",
      "why": "조화함수는 매끄럽고 Δ와 편미분이 교환된다.",
      "choices": [
        "조화함수",
        "항상 상수",
        "항상 양수"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.laplace.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "경계에서 u≤v인 두 조화함수가 유계 영역 폐포에서 연속이면?",
      "why": "u−v에 최대원리를 쓴다.",
      "choices": [
        "내부에서도 u≤v",
        "내부에서 u>v",
        "경계가 같을 때만 비교 가능"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.laplace.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "R² 전체에서 위로 유계인 실수 조화함수는?",
      "why": "양의 조화함수에 대한 Liouville 정리를 적용한다.",
      "choices": [
        "상수",
        "반드시 0",
        "일차함수일 수 있다"
      ],
      "answerIndex": 0
    }
  ],
  "ex.heat": [
    {
      "id": "ex.heat.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "u_t=k u_xx에서 k>0의 역할은?",
      "why": "k는 확산의 세기를 정한다.",
      "choices": [
        "확산계수",
        "파동 속도 자체",
        "공간 차원"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.heat.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "열방정식 u_t=u_xx, u(x,0)=sin(2x)의 해 중 하나는?",
      "why": "공간 이차미분은 −4를 곱한다.",
      "choices": [
        "e⁻⁴ᵗsin(2x)",
        "e⁴ᵗsin(2x)",
        "sin(2x−t)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.heat.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "실수선의 열핵 G_t의 전체 적분은?",
      "why": "Gaussian 정규화에 따른다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.heat.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "열방정식에서 상수 초기조건 c의 bounded 해는?",
      "why": "상수는 공간 및 시간 미분이 0이다.",
      "choices": [
        "c",
        "ce⁻ᵗ",
        "ct"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.heat.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Dirichlet 경계가 0인 [0,π]에서 u_t=u_xx, 초기 sin x+sin 3x의 t→∞ 지배 모드는?",
      "why": "낮은 고유값 모드의 감쇠가 느리다.",
      "choices": [
        "e⁻ᵗsin x",
        "e⁻⁹ᵗsin 3x",
        "sin x+sin 3x"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.heat.q06",
      "difficulty": 3,
      "language": "ko",
      "prompt": "주기적 매끄러운 해 u_t=u_xx에서 ∫u² dx의 시간미분은?",
      "why": "부분적분에서 경계항이 사라진다.",
      "choices": [
        "−2∫u_x² dx",
        "2∫u_x² dx",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.heat.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "두 열핵 G_s와 G_t를 convolution하면?",
      "why": "Gaussian 분산은 합성곱에서 더해진다.",
      "choices": [
        "G_(s+t)",
        "G_(st)",
        "G_(s−t)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.heat.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "열방정식의 초기조건을 t=0에서 지정하는 문제는?",
      "why": "시간 진화 방정식의 출발 상태를 정한다.",
      "choices": [
        "초기값 문제",
        "고유값 문제만",
        "정적 경계 문제만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.heat.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "u_t=u_xx에서 u(x,t)=x²+at라면 a는?",
      "why": "u_t=a, u_xx=2.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ex.heat.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "0 Dirichlet 경계가 있는 유계 영역의 열방정식에서 양의 초기값의 최댓값은 시간에 따라?",
      "why": "포물형 최대원리 때문이다.",
      "choices": [
        "증가하지 않는다",
        "반드시 증가한다",
        "언제나 보존된다"
      ],
      "answerIndex": 0
    }
  ],
  "ex.wave": [
    {
      "id": "ex.wave.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "1차원 파동방정식 u_tt=c²u_xx에서 c>0의 의미는?",
      "why": "특성선은 x±ct이다.",
      "choices": [
        "전파 속도",
        "확산계수",
        "감쇠율"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.wave.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "u(x,0)=f(x), u_t(x,0)=0인 실수선 파동방정식의 d'Alembert 해는?",
      "why": "두 진행파의 평균이다.",
      "choices": [
        "(f(x−ct)+f(x+ct))/2",
        "f(x−ct)",
        "f(x+ct)−f(x−ct)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.wave.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "u_tt=9u_xx에서 진행 속도는?",
      "why": "c²=9이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "ex.wave.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "u_tt=u_xx이고 u(x,0)=0,u_t(x,0)=2인 해는?",
      "why": "d'Alembert 적분 또는 직접 대입을 이용한다.",
      "choices": [
        "2t",
        "2x",
        "2xt"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.wave.q05",
      "difficulty": 3,
      "language": "ko",
      "prompt": "주기적 매끄러운 파동해의 에너지 E=∫(u_t²+c²u_x²)/2는?",
      "why": "시간미분 후 부분적분하면 0이다.",
      "choices": [
        "보존된다",
        "반드시 감소한다",
        "반드시 증가한다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.wave.q06",
      "difficulty": 1,
      "language": "ko",
      "prompt": "두 방향 진행파 f(x−ct),g(x+ct)의 합은?",
      "why": "선형성과 직접미분을 이용한다.",
      "choices": [
        "파동방정식의 해",
        "오직 f=g일 때 해",
        "해가 될 수 없다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.wave.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "c>0인 실수선의 파동방정식 u_tt=c²u_xx에서 초기 변위와 속도가 모두 [−1,1] 밖에서 0이면 t≥0의 해는 어디서 반드시 0인가?",
      "why": "유한 전파 속도로부터 따른다.",
      "choices": [
        "|x|>1+ct",
        "|x|<1+ct",
        "모든 x"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.wave.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "파동방정식 u_tt=u_xx, u(x,0)=sin x,u_t(x,0)=0의 해는?",
      "why": "공간과 시간의 고유방정식을 맞춘다.",
      "choices": [
        "cos t sin x",
        "e⁻ᵗsin x",
        "sin(t+x)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.wave.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "고정 양 끝점 [0,L]의 정상파에서 n번째 각진동수는?",
      "why": "공간 고유값 (nπ/L)²의 제곱근이다.",
      "choices": [
        "nπc/L",
        "n²πc/L",
        "L/(nπc)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.wave.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "고정 양 끝점의 파동해에 초기 속도 0, 첫 고유모드 초기 변위를 주면 시간에 따른 에너지는?",
      "why": "운동 및 위치 에너지가 교환된다.",
      "choices": [
        "일정하다",
        "진폭 제곱과 함께 항상 감소",
        "주기마다 0으로 떨어짐"
      ],
      "answerIndex": 0
    }
  ],
  "ex.characteristics": [
    {
      "id": "ex.characteristics.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "u_t+a u_x=0의 특성선 위 u는?",
      "why": "연쇄법칙으로 du/dt=0이다.",
      "choices": [
        "상수",
        "일차 증가",
        "지수 감소"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.characteristics.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "u_t+2u_x=0,u(x,0)=x²일 때 u(5,1)은?",
      "why": "(5−2)²이다.",
      "written": {
        "type": "integer",
        "expected": "9"
      }
    },
    {
      "id": "ex.characteristics.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "u_t−3u_x=0,u(x,0)=eˣ의 해는?",
      "why": "특성은 x+3t가 일정하다.",
      "choices": [
        "e^(x+3t)",
        "e^(x−3t)",
        "e^(3x+t)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.characteristics.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Burgers 방정식 u_t+uu_x=0의 매끄러운 특성선에서 u는?",
      "why": "du/dt=u_t+uu_x이다.",
      "choices": [
        "상수",
        "시간에 따라 선형 증가",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.characteristics.q05",
      "difficulty": 3,
      "language": "ko",
      "prompt": "Burgers 방정식에서 u₀(ξ)=−ξ이면 특성 x(t)=ξ(1−t)가 동시에 교차하는 시간은?",
      "why": "계수 1−t가 0이 된다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.characteristics.q06",
      "difficulty": 1,
      "language": "ko",
      "prompt": "u_x=0인 연결 직사각형 영역의 해의 형태는?",
      "why": "x 방향 변화가 없다.",
      "choices": [
        "u(x,y)=g(y)",
        "u(x,y)=g(x)",
        "u가 반드시 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.characteristics.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "u_x+u_y=0의 해 중 하나는?",
      "why": "편미분의 합이 상쇄된다.",
      "choices": [
        "sin(x−y)",
        "sin(x+y)",
        "x+y"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.characteristics.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "u_t+u_x=u, u(x,0)=f(x)의 해는?",
      "why": "특성 위 du/dt=u이다.",
      "choices": [
        "eᵗf(x−t)",
        "e⁻ᵗf(x−t)",
        "f(x+t)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.characteristics.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "특성선이 교차하면 비선형 일차 PDE의 고전해는 왜 문제되는가?",
      "why": "단일값 매끄러운 해가 깨질 수 있다.",
      "choices": [
        "서로 다른 초기값이 한 점에 도달할 수 있다",
        "공간차원이 늘어난다",
        "선형성이 생긴다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.characteristics.q10",
      "difficulty": 1,
      "language": "ko",
      "prompt": "일차 PDE에서 특성법은 어떤 방정식으로 환원하는가?",
      "why": "곡선 위 연쇄법칙을 사용한다.",
      "choices": [
        "상미분방정식",
        "행렬식 계산만",
        "무한급수만"
      ],
      "answerIndex": 0
    }
  ],
  "ex.sobolev": [
    {
      "id": "ex.sobolev.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "W^{1,p}(Ω)의 함수에 요구되는 것은?",
      "why": "Sobolev 공간의 정의이다.",
      "choices": [
        "함수와 일차 약미분이 Lᵖ",
        "함수의 모든 고전미분이 연속",
        "함수가 반드시 매끄러움"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.sobolev.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "(-1,1)에서 |x|의 약미분은?",
      "why": "원점 한 점을 제외한 고전미분이며 점프는 원래 함수에 없다.",
      "choices": [
        "sgn x",
        "2δ₀",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.sobolev.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "(-1,1)에서 Heaviside 함수는 W^{1,2}에 속하는가?",
      "why": "약미분이 Dirac 질량이므로 L² 함수가 아니다.",
      "choices": [
        "아니다",
        "항상 속한다",
        "상수로만 표현하면 속한다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.sobolev.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "H¹(Ω)는 어떤 Sobolev 공간의 표준 표기인가?",
      "why": "Hilbert Sobolev 공간이다.",
      "choices": [
        "W^{1,2}(Ω)",
        "W^{2,1}(Ω)",
        "W^{0,∞}(Ω)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.sobolev.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "R³에서 표준 Sobolev 부등식 W^{1,2}→Lᵖ의 임계 지수 p는?",
      "why": "2n/(n−2)=6이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "ex.sobolev.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "R⁵의 W^{1,2} Sobolev 임계 지수는?",
      "why": "2·5/(5−2)=10/3이다.",
      "written": {
        "type": "rational",
        "expected": "10/3"
      }
    },
    {
      "id": "ex.sobolev.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "유계 Lipschitz 영역 Ω⊂R³에서 H¹→L² embedding은?",
      "why": "Rellich–Kondrachov 정리이다.",
      "choices": [
        "compact",
        "항상 isometric",
        "정의되지 않는다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.sobolev.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "W₀^{1,p}(Ω)의 정의는?",
      "why": "경계 0 조건을 약한 의미로 표현한다.",
      "choices": [
        "C_c^∞의 W^{1,p} 폐포",
        "모든 상수함수의 폐포",
        "Lᵖ의 점별수렴 폐포"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.sobolev.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "연결 유계 Lipschitz 영역에서 u∈H₀¹이고 ∇u=0 a.e.이면?",
      "why": "Poincaré 부등식이 적용된다.",
      "choices": [
        "u=0 a.e.",
        "임의 상수",
        "u가 무한대"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.sobolev.q10",
      "difficulty": 3,
      "language": "ko",
      "prompt": "1차원 유계구간에서 H¹ 함수의 연속 대표가 만족하는 차이 추정은?",
      "why": "기본정리와 Cauchy–Schwarz를 사용한다.",
      "choices": [
        "|u(x)−u(y)|≤‖u'‖₂|x−y|^(1/2)",
        "차이가 항상 0",
        "|u(x)−u(y)|≤‖u'‖₂|x−y|²"
      ],
      "answerIndex": 0
    }
  ],
  "ex.elliptic": [
    {
      "id": "ex.elliptic.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "−Δu=f의 약형식은?",
      "why": "시험함수에 대해 부분적분한다.",
      "choices": [
        "∫∇u·∇v=∫fv",
        "∫uv=∫∇f·∇v",
        "∫∇u·∇v=−∫fv"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.elliptic.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "−u''=2, u(0)=u(1)=0의 해 u(1/2)는?",
      "why": "u=x(1−x)이다.",
      "written": {
        "type": "rational",
        "expected": "1/4"
      }
    },
    {
      "id": "ex.elliptic.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "주계수 행렬 diag(1,4)의 최소 ellipticity 상수는?",
      "why": "가장 작은 고유값이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.elliptic.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "실대칭 계수행렬 A(x)의 uniform ellipticity에 필요한 균일한 양의 하계 조건은?",
      "why": "이차형식의 균일 양의 하계이다.",
      "choices": [
        "ξᵀA(x)ξ≥λ|ξ|²인 λ>0 존재",
        "trace A=0",
        "모든 원소 동일"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.elliptic.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "유계 Lipschitz 영역 Ω에서 u∈H₀¹(Ω)이고 ∫|∇u|²=0이면?",
      "why": "Poincaré 부등식에 따른다.",
      "choices": [
        "0",
        "임의 비영함수",
        "어떤 조화함수든 가능"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.elliptic.q06",
      "difficulty": 3,
      "language": "ko",
      "prompt": "유계 영역 Dirichlet 문제의 두 약해의 유일성을 보이려면?",
      "why": "차이의 에너지가 0이 된다.",
      "choices": [
        "차이를 시험함수로 넣는다",
        "두 해의 합을 미분만 한다",
        "경계를 무시한다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.elliptic.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "실수 Hilbert space에서 bilinear form a의 Lax–Milgram coercivity 조건은?",
      "why": "쌍선형형식이 norm을 제어한다.",
      "choices": [
        "a(u,u)≥α‖u‖², α>0",
        "a(u,u)=0",
        "a(u,v)=1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.elliptic.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "u∈H₀¹가 −Δu=f의 약해일 때 에너지 최소화 functional은?",
      "why": "첫 변분이 약방정식이다.",
      "choices": [
        "∫|∇u|²/2−∫fu",
        "∫|∇u|²+∫fu",
        "∫u만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.elliptic.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "순수 Neumann 문제 −Δu=f, ∂νu=0의 필요한 적합 조건은?",
      "why": "상수 시험함수 또는 발산정리를 적용한다.",
      "choices": [
        "∫Ω f=0",
        "f>0",
        "∫Ω f=1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.elliptic.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "순수 Neumann 문제에서 연결 영역의 해가 존재하면 유일성은?",
      "why": "차이의 에너지가 0이므로 상수이다.",
      "choices": [
        "상수 차이까지 유일",
        "항상 완전히 유일",
        "모든 조화함수 차이까지"
      ],
      "answerIndex": 0
    }
  ],
  "ex.distributions": [
    {
      "id": "ex.distributions.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "분포의 일차미분은 시험함수 φ에 대해?",
      "why": "부분적분 부호를 정의에 반영한다.",
      "choices": [
        "⟨T',φ⟩=−⟨T,φ'⟩",
        "⟨T',φ⟩=⟨T,φ'⟩",
        "⟨T',φ⟩=φ(0)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.distributions.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "⟨δ₀',φ⟩는?",
      "why": "분포미분 정의를 적용한다.",
      "choices": [
        "−φ'(0)",
        "φ'(0)",
        "φ(0)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.distributions.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Heaviside H의 분포미분은?",
      "why": "−∫₀∞φ'=φ(0)이다.",
      "choices": [
        "δ₀",
        "0",
        "H"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.distributions.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "xδ₀의 분포값은?",
      "why": "⟨δ₀,xφ⟩=0이다.",
      "choices": [
        "0",
        "δ₀",
        "δ₀'"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.distributions.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "xδ₀'는?",
      "why": "−(xφ)'(0)=−φ(0)이다.",
      "choices": [
        "−δ₀",
        "δ₀",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.distributions.q06",
      "difficulty": 3,
      "language": "ko",
      "prompt": "|x|의 두 번째 분포미분은?",
      "why": "첫 미분 sgn x의 점프는 2이다.",
      "choices": [
        "2δ₀",
        "δ₀",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.distributions.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "δ_a*δ_b는?",
      "why": "convolution이 이동 위치를 더한다.",
      "choices": [
        "δ_(a+b)",
        "δ_(a−b)",
        "항상 δ₀"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.distributions.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "분포를 매끄러운 함수와 곱할 때 정의는?",
      "why": "fφ는 다시 시험함수이다.",
      "choices": [
        "⟨fT,φ⟩=⟨T,fφ⟩",
        "⟨T,φ⟩+f",
        "점별 T값 사용"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.distributions.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "분포 T가 실수선에서 T'=0이면?",
      "why": "미분이 0인 분포의 특성이다.",
      "choices": [
        "상수에 해당하는 정칙분포",
        "반드시 0",
        "Dirac 질량"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.distributions.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "⟨δ₀'',φ⟩는?",
      "why": "두 번 미분 부호는 (+)이다.",
      "choices": [
        "φ''(0)",
        "−φ''(0)",
        "φ'(0)"
      ],
      "answerIndex": 0
    }
  ],
  "ex.fseries": [
    {
      "id": "ex.fseries.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "2π 주기 복소 Fourier 계수의 정규화는?",
      "why": "기저 eⁱⁿˣ의 직교성을 사용한다.",
      "choices": [
        "cₙ=(1/2π)∫₀²π f(x)e⁻ⁱⁿˣ dx",
        "cₙ=∫f(x)eⁱⁿˣdx",
        "cₙ=f(n)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.fseries.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(x)=cos 3x의 c₃는?",
      "why": "cos 3x=(e³ⁱˣ+e⁻³ⁱˣ)/2.",
      "written": {
        "type": "rational",
        "expected": "1/2"
      }
    },
    {
      "id": "ex.fseries.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(x)=2+sin x의 평균 Fourier 계수 c₀는?",
      "why": "sin의 주기 적분은 0이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ex.fseries.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(x)=e^(−2ix)의 비영 Fourier 계수의 인덱스는?",
      "why": "복소 지수기저 자체이다.",
      "written": {
        "type": "integer",
        "expected": "-2"
      }
    },
    {
      "id": "ex.fseries.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "실수 f에 대해 c_−n은?",
      "why": "적분을 켤레 취하면 지수 부호가 바뀐다.",
      "choices": [
        "cₙ의 복소켤레",
        "항상 −cₙ",
        "항상 cₙ"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.fseries.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f가 짝함수이고 실수값이면 사인 계수는?",
      "why": "홀함수의 대칭 적분은 0이다.",
      "choices": [
        "모두 0",
        "모두 1",
        "코사인 계수와 같음"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.fseries.q07",
      "difficulty": 3,
      "language": "ko",
      "prompt": "정규화 측도 dx/(2π)에서 f=1+2cos x의 L² norm 제곱은?",
      "why": "Parseval에서 1²+1²+1²=3이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "ex.fseries.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Fourier 부분합의 Cesàro 평균에 대응하는 핵은?",
      "why": "산술평균된 Dirichlet kernel이다.",
      "choices": [
        "Fejér kernel",
        "Poisson 미분핵",
        "Dirac 질량 자체"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.fseries.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "연속 2π 주기 f의 Fejér 평균 수렴 방식은?",
      "why": "Fejér kernel은 양의 approximate identity이다.",
      "choices": [
        "균등수렴",
        "언제나 점별 발산",
        "L¹ 약수렴만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.fseries.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "점프 불연속이 있는 조각 C¹ 주기함수의 Fourier 급수는 점프점에서?",
      "why": "Dirichlet 수렴정리이다.",
      "choices": [
        "좌우극한의 평균",
        "오른쪽 극한만",
        "왼쪽 극한만"
      ],
      "answerIndex": 0
    }
  ],
  "ex.ftransform": [
    {
      "id": "ex.ftransform.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Fourier 변환을 Ff(ξ)=∫f(x)e^(−2πixξ)dx로 정의한다. Ff(0)은?",
      "why": "지수인자가 1이다.",
      "choices": [
        "∫f",
        "f(0)",
        "∫f'"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ftransform.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "같은 정규화에서 f(x)=e^(−πx²)의 Fourier 변환은?",
      "why": "표준 Gaussian의 자기쌍대성이다.",
      "choices": [
        "e^(−πξ²)",
        "e^(−2πξ²)",
        "δ₀"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ftransform.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(x−a)의 Fourier 변환은?",
      "why": "변수 치환으로 위상인자가 생긴다.",
      "choices": [
        "e^(−2πiaξ)Ff(ξ)",
        "Ff(ξ−a)",
        "aFf(ξ)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ftransform.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "e^(2πiax)f(x)의 Fourier 변환은?",
      "why": "지수의 결합으로 이동한다.",
      "choices": [
        "Ff(ξ−a)",
        "Ff(ξ+a)",
        "e^(−2πiaξ)Ff(ξ)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ftransform.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Schwartz 함수의 f'의 Fourier 변환은?",
      "why": "부분적분한다.",
      "choices": [
        "2πiξFf(ξ)",
        "−2πiξFf(ξ)",
        "Ff'(ξ)만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ftransform.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "a>0에서 f(ax)의 변환은?",
      "why": "변수 치환의 Jacobian은 1/a이다.",
      "choices": [
        "a⁻¹Ff(ξ/a)",
        "aFf(aξ)",
        "Ff(ξ+a)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ftransform.q07",
      "difficulty": 3,
      "language": "ko",
      "prompt": "동일 정규화에서 Schwartz f에 Fourier 변환을 두 번 적용하면?",
      "why": "Fourier 역변환의 부호를 이용한다.",
      "choices": [
        "f(−x)",
        "f(x) 항상",
        "−f(x)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ftransform.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "L¹(R) 함수의 Fourier 변환은 무한대에서?",
      "why": "Riemann–Lebesgue 보조정리이다.",
      "choices": [
        "0으로 수렴",
        "항상 발산",
        "f(0)으로 수렴"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ftransform.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "L²(R)로 확장된 Fourier 변환이 보존하는 양은?",
      "why": "Plancherel 정리이다.",
      "choices": [
        "L² norm",
        "항상 L¹ norm",
        "모든 점별 절댓값"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ftransform.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Ff(ξ)=∫f(x)e^(−2πixξ)dx일 때 Schwartz 함수 xf(x)의 Fourier 변환은?",
      "why": "ξ 미분에서 −2πix가 나온다.",
      "choices": [
        "−(Ff)'/(2πi)",
        "2πi(Ff)'",
        "ξFf(ξ)"
      ],
      "answerIndex": 0
    }
  ],
  "ex.convolution": [
    {
      "id": "ex.convolution.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "ℝⁿ 위 L¹ 함수 f,g의 convolution f*g(x)의 a.e. 정의는?",
      "why": "이동 적분으로 정의한다.",
      "choices": [
        "∫f(x−y)g(y)dy",
        "f(x)g(x)",
        "∫f(y)g(y)dy"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.convolution.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f,g가 비음수 L¹이고 적분이 각각 2,3이면 f*g의 적분은?",
      "why": "Tonelli에 의해 곱으로 분리된다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "ex.convolution.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "실수선에서 f=g=1_[0,1]이면 (f*g)(1/2)는?",
      "why": "두 구간의 겹침 길이이다.",
      "written": {
        "type": "rational",
        "expected": "1/2"
      }
    },
    {
      "id": "ex.convolution.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "같은 두 indicator의 convolution 지지집합은?",
      "why": "합집합이 아니라 Minkowski 합이다.",
      "choices": [
        "[0,2]",
        "[0,1]",
        "[−1,1]"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.convolution.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f∈L¹,g∈L²일 때 Young 부등식의 상계는?",
      "why": "convolution Young 부등식이다.",
      "choices": [
        "‖f*g‖₂≤‖f‖₁‖g‖₂",
        "‖f*g‖₂≥‖f‖₁‖g‖₂",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.convolution.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "L¹ approximate identity φ_ε와 f∈Lᵖ, 1≤p<∞에 대해?",
      "why": "평행이동의 Lᵖ 연속성을 사용한다.",
      "choices": [
        "f*φ_ε→f in Lᵖ",
        "항상 점별로 정확히 f",
        "Lᵖ norm이 무한대로 발산"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.convolution.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f*g의 Fourier 변환은?",
      "why": "Fubini 및 변수 치환이다.",
      "choices": [
        "Ff·Fg",
        "Ff+Fg",
        "Ff/Fg"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.convolution.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Schwartz f,g에 convolution을 취하면?",
      "why": "미분 및 빠른 감쇠가 보존된다.",
      "choices": [
        "Schwartz 함수",
        "항상 다항식",
        "불연속 함수"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.convolution.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f,g∈L¹이고 f,g의 지지집합이 각각 [−2,0],[1,3]에 포함되면 합성곱 지지는?",
      "why": "Minkowski 합에 포함된다.",
      "choices": [
        "[−1,3]에 포함",
        "[1,3]에 반드시 포함",
        "[−2,0]에 포함"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.convolution.q10",
      "difficulty": 3,
      "language": "ko",
      "prompt": "Schwartz f,g에서 (f*g)'는?",
      "why": "미분과 적분을 교환하고 부분적분한다.",
      "choices": [
        "f'*g=f*g'",
        "f'*g'",
        "f'g+fg'"
      ],
      "answerIndex": 0
    }
  ],
  "ex.maximal": [
    {
      "id": "ex.maximal.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "중심 Hardy–Littlewood maximal 함수 Mf의 정의는?",
      "why": "모든 반지름의 국소평균을 본다.",
      "choices": [
        "중심 공 위 |f| 평균의 supremum",
        "f의 전체 적분",
        "f의 편미분"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.maximal.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "상수 함수 f=c에 대해 Mf는?",
      "why": "모든 평균이 |c|이다.",
      "choices": [
        "|c|",
        "c²",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.maximal.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Mf에 대해 subadditivity는?",
      "why": "삼각부등식 뒤 supremum을 취한다.",
      "choices": [
        "M(f+g)≤Mf+Mg",
        "M(f+g)=Mf+Mg 항상",
        "M(f+g)≥Mf+Mg"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.maximal.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f∈L¹(Rⁿ)의 weak-(1,1) 추정은?",
      "why": "covering lemma로 얻는 약한 추정이다.",
      "choices": [
        "m{Mf>λ}≤C‖f‖₁/λ",
        "≤Cλ‖f‖₁",
        "=0 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.maximal.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "1<p<∞에서 maximal operator는?",
      "why": "Hardy–Littlewood maximal 정리이다.",
      "choices": [
        "Lᵖ에서 bounded",
        "Lᵖ에서 항상 unbounded",
        "Lᵖ를 L⁰으로만 보냄"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.maximal.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "R에서 f=1_[0,1]의 Mf는 x≫1에서 대략 어떤 크기인가?",
      "why": "구간 [0,1]에 닿는 반지름이 x 정도이다.",
      "choices": [
        "1/x",
        "e⁻ˣ",
        "x"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.maximal.q07",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Lebesgue differentiation theorem에서 거의 모든 x의 작은 공 평균의 극한은?",
      "why": "국소 적분가능 함수에 성립한다.",
      "choices": [
        "f(x)",
        "∫f",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.maximal.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Lebesgue 점에서 |f(x)|와 Mf(x)의 관계는?",
      "why": "작은 반지름 평균의 극한을 취한다.",
      "choices": [
        "|f(x)|≤Mf(x)",
        "|f(x)|≥Mf(x) 항상",
        "항상 같다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.maximal.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Mf는 L∞ norm을 얼마나 늘릴 수 있는가?",
      "why": "평균은 essential supremum 이하이다.",
      "choices": [
        "늘리지 않는다",
        "항상 두 배",
        "임의로 무한 증가"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.maximal.q10",
      "difficulty": 3,
      "language": "ko",
      "prompt": "R에서 f=1_[0,1]이면 Mf∈L¹인가?",
      "why": "1/x 꼬리의 적분은 발산한다.",
      "choices": [
        "아니다",
        "그렇다",
        "f가 bounded라서 항상 그렇다"
      ],
      "answerIndex": 0
    }
  ],
  "ex.interpolation": [
    {
      "id": "ex.interpolation.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Riesz–Thorin 정리가 다루는 것은?",
      "why": "끝점 boundedness에서 중간 지수를 얻는다.",
      "choices": [
        "선형연산자의 Lᵖ-Lᑫ norm 보간",
        "다항식 점별 보간",
        "함수의 미분차수만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.interpolation.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "L¹과 L∞ 사이 θ=1/2의 보간 지수 p는?",
      "why": "1/p=(1−θ)/1+θ/∞.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ex.interpolation.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "L²와 L⁴ 사이 θ=1/2의 p는?",
      "why": "1/p=1/4+1/8=3/8.",
      "written": {
        "type": "rational",
        "expected": "8/3"
      }
    },
    {
      "id": "ex.interpolation.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "끝점 operator norm이 4,9이고 θ=1/2이면 Riesz–Thorin 상계는?",
      "why": "4^(1/2)9^(1/2)=6이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "ex.interpolation.q05",
      "difficulty": 3,
      "language": "ko",
      "prompt": "L²→L² norm≤2, L∞→L∞ norm≤8이면 L⁴→L⁴ 상계는?",
      "why": "θ=1/2에서 기하평균이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ex.interpolation.q06",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Hölder 켤레 지수 p,q의 관계는?",
      "why": "곱의 적분 상계 조건이다.",
      "choices": [
        "1/p+1/q=1",
        "p+q=1",
        "pq=1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.interpolation.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "p=3의 Hölder 켤레 지수는?",
      "why": "1/q=2/3이다.",
      "written": {
        "type": "rational",
        "expected": "3/2"
      }
    },
    {
      "id": "ex.interpolation.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "유한 측도공간에서 p<q일 때 Lᑫ와 Lᵖ의 포함 관계는?",
      "why": "Hölder와 유한 측도를 사용한다.",
      "choices": [
        "Lᑫ⊂Lᵖ",
        "Lᵖ⊂Lᑫ 항상",
        "포함 관계가 없다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.interpolation.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "확률공간에서 f∈L⁴이면 norm 관계는?",
      "why": "측도 1의 Hölder 부등식이다.",
      "choices": [
        "‖f‖₂≤‖f‖₄",
        "‖f‖₂≥‖f‖₄ 항상",
        "항상 같다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.interpolation.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Marcinkiewicz 보간의 전형적 출발점은?",
      "why": "중간 지수에서 strong type을 얻는다.",
      "choices": [
        "sublinear 연산자의 두 weak type 추정",
        "연산자의 고유값 두 개",
        "두 점에서의 함수값"
      ],
      "answerIndex": 0
    }
  ],
  "ex.cstar": [
    {
      "id": "ex.cstar.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "C*-대수의 norm 항등식은?",
      "why": "C*-identity이다.",
      "choices": [
        "‖a*a‖=‖a‖²",
        "‖a*a‖=‖a‖",
        "‖a*a‖=0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cstar.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "C*-대수에서 a*a의 spectrum은 어디에 놓이는가?",
      "why": "a*a는 positive element이다.",
      "choices": [
        "[0,∞)",
        "(−∞,0]",
        "허수축"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cstar.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "unitary u의 norm은? (비영 unital C*-대수)",
      "why": "u*u=1이므로 norm 제곱이 1이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.cstar.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "projection p≠0의 norm은?",
      "why": "p*p=p이므로 ‖p‖²=‖p‖이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.cstar.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "self-adjoint a의 spectrum은?",
      "why": "self-adjoint functional calculus의 결과이다.",
      "choices": [
        "실수",
        "항상 양수",
        "단위원"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cstar.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "normal a의 norm과 spectral radius의 관계는?",
      "why": "C*-identity와 normality를 이용한다.",
      "choices": [
        "같다",
        "항상 norm이 두 배",
        "spectral radius가 더 크다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cstar.q07",
      "difficulty": 3,
      "language": "ko",
      "prompt": "M₂(C)에서 A=[[0,1],[0,0]]에 대한 ‖A*A‖의 값은?",
      "why": "A*A=diag(0,1)이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.cstar.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "unital *-homomorphism은 norm을?",
      "why": "스펙트럼 포함 및 C*-identity이다.",
      "choices": [
        "늘리지 않는다",
        "항상 두 배로 만든다",
        "항상 보존한다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cstar.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "injective *-homomorphism은?",
      "why": "C*-대수의 충실한 표현은 isometric이다.",
      "choices": [
        "isometric",
        "항상 zero map",
        "norm을 반드시 줄임"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cstar.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "positive a의 positive 제곱근은?",
      "why": "연속 함수계산으로 유일한 positive root가 생긴다.",
      "choices": [
        "유일하다",
        "항상 두 개",
        "존재하지 않을 수 있음"
      ],
      "answerIndex": 0
    }
  ],
  "ex.comm-cstar": [
    {
      "id": "ex.comm-cstar.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "compact Hausdorff X의 C(X)의 involution은?",
      "why": "복소켤레가 involution이다.",
      "choices": [
        "점별 복소켤레",
        "미분",
        "역함수"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.comm-cstar.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "C(X)에서 f의 spectrum은?",
      "why": "f−λ가 가역일 필요충분조건은 영점을 갖지 않는 것이다.",
      "choices": [
        "f(X)",
        "f의 적분",
        "항상 {0}"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.comm-cstar.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "C([0,1])에서 f(t)=t(1−t)의 norm은?",
      "why": "최댓값은 t=1/2에서 1/4이다.",
      "written": {
        "type": "rational",
        "expected": "1/4"
      }
    },
    {
      "id": "ex.comm-cstar.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "C(X)에서 f가 positive일 필요충분조건은?",
      "why": "점별 함수계산이다.",
      "choices": [
        "f가 실수 비음수",
        "f의 적분이 양수",
        "f가 가역"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.comm-cstar.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "C(X)에서 projection에 해당하는 함수는?",
      "why": "p²=p이고 연속이다.",
      "choices": [
        "clopen 집합의 indicator",
        "임의 연속함수",
        "항상 다항식"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.comm-cstar.q06",
      "difficulty": 3,
      "language": "ko",
      "prompt": "연결 compact X의 C(X)에 존재하는 projection은?",
      "why": "비자명 clopen 집합이 없다.",
      "choices": [
        "0과 1뿐",
        "무한히 많음",
        "1만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.comm-cstar.q07",
      "difficulty": 1,
      "language": "ko",
      "prompt": "commutative unital C*-대수의 Gelfand spectrum의 점은?",
      "why": "복소값 곱셈 선형함수이다.",
      "choices": [
        "비영 character",
        "모든 vector",
        "모든 ideal의 원소"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.comm-cstar.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "C(X)에서 평가 character ev_x의 kernel은?",
      "why": "정의상 f(x)=0이다.",
      "choices": [
        "x에서 사라지는 함수의 ideal",
        "상수함수 전체",
        "모든 함수"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.comm-cstar.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "C([0,1])에서 t↦t−2는 가역인가?",
      "why": "구간에서 영점이 없으므로 역수가 연속이다.",
      "choices": [
        "그렇다",
        "아니다",
        "t=0에서만 가역"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.comm-cstar.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "unital commutative C*-대수는 Gelfand 표현으로?",
      "why": "Gelfand–Naimark 정리이다.",
      "choices": [
        "compact Hausdorff 공간의 C(X)와 *-동형",
        "항상 M₂(C)와 동형",
        "항상 C₀(R)와 동형"
      ],
      "answerIndex": 0
    }
  ],
  "ex.von-neumann": [
    {
      "id": "ex.von-neumann.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "S⊂B(H)의 commutant S'는?",
      "why": "TS=ST 조건이다.",
      "choices": [
        "모든 S 원소와 교환하는 연산자",
        "S의 여집합",
        "S의 norm 폐포"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.von-neumann.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "B(Cⁿ)의 commutant는?",
      "why": "모든 matrix unit과 교환하면 스칼라이다.",
      "choices": [
        "스칼라 행렬",
        "모든 대각행렬",
        "모든 행렬"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.von-neumann.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Cⁿ 위 모든 대각행렬의 commutant는?",
      "why": "서로 다른 대각성분을 갖는 행렬과 교환해야 한다.",
      "choices": [
        "대각행렬 전체",
        "스칼라만",
        "B(Cⁿ)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.von-neumann.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "unital *-subalgebra A⊂B(H)의 double commutant A''는?",
      "why": "von Neumann bicommutant 정리이다.",
      "choices": [
        "A의 strong operator closure",
        "A의 대수적 dual",
        "항상 B(H)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.von-neumann.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "von Neumann algebra가 factor라는 뜻은?",
      "why": "Z(M)=M∩M' 조건이다.",
      "choices": [
        "center가 C1",
        "대수가 유한차원",
        "대수가 가환"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.von-neumann.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "M₂(C)의 중심의 복소차원은?",
      "why": "스칼라 행렬만 중심에 속한다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.von-neumann.q07",
      "difficulty": 3,
      "language": "ko",
      "prompt": "가환 von Neumann algebra가 factor이면?",
      "why": "가환이면 중심이 전체이다.",
      "choices": [
        "C1",
        "B(H) 항상",
        "L∞([0,1]) 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.von-neumann.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "projection p,q가 orthogonal이면 pq는?",
      "why": "orthogonal projection의 range가 직교한다.",
      "choices": [
        "0",
        "p+q",
        "1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.von-neumann.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "p,q가 orthogonal projection일 때 p+q는?",
      "why": "(p+q)²=p+q이며 self-adjoint이다.",
      "choices": [
        "projection",
        "unitary 항상",
        "nilpotent"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.von-neumann.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "B(H)에서 SOT convergence가 norm convergence를 함의하는가?",
      "why": "ℓ²의 tail projection은 강수렴하지만 norm은 1이다.",
      "choices": [
        "일반적으로 아니다",
        "항상 그렇다",
        "유한차원에서도 아니다"
      ],
      "answerIndex": 0
    }
  ],
  "ex.compact-op": [
    {
      "id": "ex.compact-op.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "compact operator T의 정의는?",
      "why": "단위공 상의 폐포가 compact이다.",
      "choices": [
        "bounded set의 상이 상대 compact",
        "T의 spectrum이 유한",
        "T가 항상 유한 rank"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.compact-op.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "무한차원 Hilbert 공간의 identity는 compact인가?",
      "why": "직교정규수열에 수렴 부분수열이 없다.",
      "choices": [
        "아니다",
        "그렇다",
        "separable일 때만 그렇다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.compact-op.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "ℓ²에서 Teₙ=eₙ/n이고 T_N이 처음 N개 좌표만 남긴 절단이면 ‖T−T_N‖은? (N≥1)",
      "why": "대각 꼬리의 최대 절댓값은 n=N+1에서 1/(N+1)이다.",
      "choices": [
        "1/(N+1)",
        "1/N",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.compact-op.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "ℓ²에서 T eₙ=eₙ/n은 compact인가?",
      "why": "유한 rank 절단이 norm으로 수렴한다.",
      "choices": [
        "그렇다",
        "아니다",
        "n=1에서만 정의됨"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.compact-op.q05",
      "difficulty": 3,
      "language": "ko",
      "prompt": "무한차원 Banach 공간에서 compact invertible operator가 존재하는가?",
      "why": "T⁻¹T=I가 compact가 되어 모순이다.",
      "choices": [
        "아니다",
        "항상 존재",
        "Hilbert 공간에서만 존재"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.compact-op.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "복소 Banach 공간 위 compact operator T의 비영 spectrum은 일반적으로?",
      "why": "Riesz–Schauder 이론이다.",
      "choices": [
        "고유값들로 이루어짐",
        "항상 연속구간",
        "항상 공집합"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.compact-op.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "compact self-adjoint T의 비영 고유값의 중복도는?",
      "why": "해당 고유공간의 단위공이 compact여야 한다.",
      "choices": [
        "유한",
        "반드시 1",
        "무한"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.compact-op.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "compact operator들의 norm 극한은?",
      "why": "compact operator ideal은 norm-closed이다.",
      "choices": [
        "compact",
        "항상 finite rank",
        "항상 identity"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.compact-op.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "bounded S와 compact T에 대해 ST는?",
      "why": "연속연산자가 상대 compact 집합을 보존한다.",
      "choices": [
        "compact",
        "항상 invertible",
        "항상 zero"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.compact-op.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "복소 Banach 공간 위 compact operator T의 서로 다른 비영 고유값들의 유일한 가능한 집적점은?",
      "why": "Riesz–Schauder spectral theorem이다.",
      "choices": [
        "0",
        "1",
        "무한대"
      ],
      "answerIndex": 0
    }
  ],
  "ex.spectrum": [
    {
      "id": "ex.spectrum.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "bounded operator T의 resolvent set 정의는?",
      "why": "spectrum의 여집합이다.",
      "choices": [
        "λI−T가 bounded inverse를 갖는 λ",
        "모든 고유값",
        "‖T‖보다 작은 모든 수"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.spectrum.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "비영 복소 Banach 공간에서 bounded T의 spectrum은?",
      "why": "resolvent 이론의 기본 정리이다.",
      "choices": [
        "비어 있지 않은 compact 집합",
        "항상 열린 집합",
        "항상 유한 집합"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.spectrum.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "T=diag(−2,3,5)의 spectral radius는?",
      "why": "고유값 절댓값의 최대이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "ex.spectrum.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "nilpotent bounded T의 spectrum은?",
      "why": "Tᵐ=0과 spectral mapping으로 따른다.",
      "choices": [
        "{0}",
        "단위원",
        "{1}"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.spectrum.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "‖T‖<1이면 I−T의 역원은?",
      "why": "Neumann series이다.",
      "choices": [
        "Σₖ₌₀∞Tᵏ",
        "I+T만",
        "Σₖ₌₀∞(−T)ᵏ"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.spectrum.q06",
      "difficulty": 3,
      "language": "ko",
      "prompt": "ℓ² unilateral shift S의 spectrum은?",
      "why": "|λ|>1은 resolvent이고 |λ|<1은 adjoint 고유값 때문에 spectrum이다.",
      "choices": [
        "닫힌 단위원판",
        "단위원만",
        "{0}"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.spectrum.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "복소 다항식 p에 대해 σ(p(T))는?",
      "why": "spectral mapping theorem이다.",
      "choices": [
        "p(σ(T))",
        "p(‖T‖) 한 점",
        "σ(T) 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.spectrum.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "T의 spectrum이 {1,2}일 때 σ(T²−I)는?",
      "why": "다항식 λ²−1을 적용한다.",
      "choices": [
        "{0,3}",
        "{1,4}",
        "{−1,1}"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.spectrum.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "spectral radius 공식은?",
      "why": "Gelfand spectral radius formula이다.",
      "choices": [
        "limₙ ‖Tⁿ‖^(1/n)",
        "‖T‖/n의 극한",
        "trace T"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.spectrum.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "bounded T에서 σ(T)⊂{0}이라고 T가 반드시 nilpotent인가?",
      "why": "무한차원의 Volterra operator가 반례이다.",
      "choices": [
        "아니다",
        "그렇다",
        "유한차원에서도 아니다"
      ],
      "answerIndex": 0
    }
  ],
  "ex.selfadjoint": [
    {
      "id": "ex.selfadjoint.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "densely defined T의 self-adjoint 조건은?",
      "why": "unbounded 경우 domain equality가 핵심이다.",
      "choices": [
        "T=T* 및 정의역 일치",
        "대칭성만",
        "모든 x에서 Tx=x"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.selfadjoint.q02",
      "difficulty": 1,
      "language": "ko",
      "prompt": "ℓ²의 곱셈 T(xₙ)=(nxₙ)의 자연스러운 정의역은?",
      "why": "Tx가 ℓ²에 속하는 최대 정의역이다.",
      "choices": [
        "Σn²|xₙ|²<∞인 x",
        "ℓ² 전체",
        "유한지지수열만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.selfadjoint.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "self-adjoint T의 spectrum은?",
      "why": "self-adjoint spectral theorem이다.",
      "choices": [
        "실수축에 포함",
        "허수축에 포함",
        "항상 양수"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.selfadjoint.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "self-adjoint T와 z∉R에 대한 resolvent norm의 상계는?",
      "why": "스펙트럼에서 z까지의 거리로 제어한다.",
      "choices": [
        "1/|Im z|",
        "|Im z|",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.selfadjoint.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "orthogonal projection P의 spectral measure는 어느 점에 집중하는가?",
      "why": "P²=P이다.",
      "choices": [
        "0과 1",
        "−1과 1",
        "모든 실수"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.selfadjoint.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "대칭 연산자가 꼭 self-adjoint인가?",
      "why": "unbounded 연산자는 정의역을 비교해야 한다.",
      "choices": [
        "아니다. adjoint 정의역이 더 클 수 있다",
        "항상 그렇다",
        "bounded일 때도 항상 다르다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.selfadjoint.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "self-adjoint T의 e^(itT)는?",
      "why": "스펙트럼 함수의 절댓값이 1이다.",
      "choices": [
        "unitary",
        "projection",
        "nilpotent"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.selfadjoint.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "bounded normal T는 spectral theorem에서 어떻게 표현되는가?",
      "why": "무한차원 spectral representation이다.",
      "choices": [
        "projection-valued measure에 대한 적분",
        "항상 유한 대각행렬",
        "미분연산자만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.selfadjoint.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "self-adjoint T가 T≥mI이면 spectrum의 하계는?",
      "why": "이차형식과 spectral measure를 이용한다.",
      "choices": [
        "m 이상",
        "m 이하만",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.selfadjoint.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "self-adjoint T의 spectral projection E(B)가 T와 갖는 관계는?",
      "why": "같은 spectral measure의 함수계산이다.",
      "choices": [
        "T의 정의역을 보존하고 교환",
        "항상 T와 반교환",
        "T를 0으로 바꿈"
      ],
      "answerIndex": 0
    }
  ],
  "ex.perturb": [
    {
      "id": "ex.perturb.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "self-adjoint bounded A,B의 norm perturbation은 spectrum에 어떤 영향을 주는가?",
      "why": "resolvent의 Neumann series를 이용한다.",
      "choices": [
        "Hausdorff 거리가 ‖A−B‖ 이하",
        "항상 spectrum 불변",
        "임의로 멀어짐"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.perturb.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "A=diag(1,3), B=diag(2,1)일 때 A+tB의 첫 대각 고유값의 t 미분은?",
      "why": "1+2t를 미분한다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ex.perturb.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Hermitian A의 simple eigenvalue λ(t)에 대한 Hellmann–Feynman 공식은?",
      "why": "정규화 고유벡터 식을 미분한다.",
      "choices": [
        "λ'=⟨ψ,A'ψ⟩",
        "λ'=trace A' 항상",
        "λ'=0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.perturb.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "A=diag(0,4), E=diag(1,−1)의 A+tE에서 t=1의 spectral gap은?",
      "why": "고유값 1,3의 차이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ex.perturb.q05",
      "difficulty": 1,
      "language": "ko",
      "prompt": "A가 self-adjoint이고 bounded self-adjoint B를 더하면 A+B는 어느 정의역에서 self-adjoint인가?",
      "why": "bounded perturbation 정리이다.",
      "choices": [
        "D(A)",
        "D(B) 전체만",
        "정의역 없음"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.perturb.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "고립 고유값을 둘러싼 contour Γ에서 Riesz projection은?",
      "why": "resolvent의 Laurent 계수를 추출한다.",
      "choices": [
        "(1/2πi)∮Γ(zI−A)⁻¹ dz",
        "∮Γ A dz",
        "(1/2πi)∮Γ zA dz"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.perturb.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "A=diag(1,4,9)에 norm 1/2 이하인 Hermitian perturbation을 주면 최소 고유값은?",
      "why": "min-max 또는 Weyl 부등식이다.",
      "choices": [
        "[1/2,3/2]에 존재",
        "항상 1",
        "[4,9]에만 존재"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.perturb.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "고립 simple eigenvalue의 충분히 작은 analytic perturbation에서?",
      "why": "Riesz projection의 해석성을 활용한다.",
      "choices": [
        "국소 analytic eigenvalue branch가 존재",
        "항상 분기 불가능",
        "반드시 복소수가 됨"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.perturb.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "self-adjoint A의 고유값이 0,2,5이고 B=3I를 더하면?",
      "why": "스칼라 shift는 spectrum을 이동한다.",
      "choices": [
        "3,5,8",
        "0,6,15",
        "−3,−1,2"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.perturb.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "compact self-adjoint perturbation으로 보존되는 대표적 스펙트럼 부분은?",
      "why": "Weyl theorem이다.",
      "choices": [
        "essential spectrum",
        "모든 discrete eigenvalue",
        "모든 eigenvector"
      ],
      "answerIndex": 0
    }
  ],
  "ex.scattering": [
    {
      "id": "ex.scattering.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "두 self-adjoint Hamiltonian H,H₀의 wave operator Ω₊의 전형적 정의는?",
      "why": "자유 및 상호작용 진화를 장시간 비교한다.",
      "choices": [
        "s-lim_{t→∞} e^(itH)e^(−itH₀)P_ac(H₀)",
        "norm-lim H−H₀",
        "e^(iH₀)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.scattering.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "H=H₀일 때 wave operator는?",
      "why": "두 unitary factor가 상쇄된다.",
      "choices": [
        "P_ac(H₀)",
        "0",
        "H₀"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.scattering.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Ω±가 존재하면 초기 absolutely continuous subspace에서?",
      "why": "unitary의 strong limit이 norm을 보존한다.",
      "choices": [
        "isometry",
        "항상 zero map",
        "항상 compact"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.scattering.q04",
      "difficulty": 1,
      "language": "ko",
      "prompt": "scattering operator S의 전형적 정의는?",
      "why": "입사 자유상태에서 출사 자유상태로 대응한다.",
      "choices": [
        "Ω₊*Ω₋",
        "Ω₊+Ω₋",
        "H−H₀"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.scattering.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "wave operator가 asymptotically complete이면 그 range는?",
      "why": "산란 상태를 모두 포착한다.",
      "choices": [
        "H의 absolutely continuous subspace",
        "H의 모든 bound state",
        "{0}"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.scattering.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "wave operator의 intertwining 관계는?",
      "why": "시간 변수 shift로 얻는다.",
      "choices": [
        "e^(−isH)Ω=Ωe^(−isH₀)",
        "HΩ=−ΩH₀ 항상",
        "ΩH₀=0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.scattering.q07",
      "difficulty": 1,
      "language": "ko",
      "prompt": "bound state는 일반적으로 어떤 spectrum에 대응하는가?",
      "why": "정규화 가능한 고유상태이다.",
      "choices": [
        "point spectrum",
        "항상 absolutely continuous spectrum",
        "resolvent set"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.scattering.q08",
      "difficulty": 3,
      "language": "ko",
      "prompt": "Ω±가 모두 완전하면 S는 자유 ac 공간에서?",
      "why": "두 isometry가 같은 range를 가지므로 합성은 unitary이다.",
      "choices": [
        "unitary",
        "nilpotent",
        "항상 identity"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.scattering.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "short-range scattering에서 비교하는 두 진화의 시간변수는?",
      "why": "입사와 출사의 점근 거동이다.",
      "choices": [
        "t→±∞",
        "t→0만",
        "t=1만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.scattering.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Ω₊와 Ω₋가 다를 수 있는 이유는?",
      "why": "산란의 비자명성이 두 점근 대응의 차이에 나타난다.",
      "choices": [
        "상호작용 전후 자유 점근상태가 다를 수 있음",
        "unitary가 항상 norm을 바꿈",
        "H₀가 반드시 0"
      ],
      "answerIndex": 0
    }
  ],
  "ex.ode-existence": [
    {
      "id": "ex.ode-existence.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Picard–Lindelöf 정리의 y 변수 조건은?",
      "why": "국소 유일성을 보장한다.",
      "choices": [
        "국소 Lipschitz",
        "단순 가측성만",
        "모든 y에서 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ode-existence.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "y'=√|y|, y(0)=0의 해가 유일하지 않은 이유는?",
      "why": "0 해와 지연 후 증가하는 해가 존재한다.",
      "choices": [
        "y=0 근처 Lipschitz 실패",
        "우변이 불연속",
        "초기조건이 없음"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ode-existence.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "y'=y²,y(0)=2의 최대 양의 존재시간은?",
      "why": "y=2/(1−2t)이다.",
      "written": {
        "type": "rational",
        "expected": "1/2"
      }
    },
    {
      "id": "ex.ode-existence.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "y'=−y,y(0)=3의 해는?",
      "why": "변수분리이다.",
      "choices": [
        "3e⁻ᵗ",
        "3eᵗ",
        "3−t"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ode-existence.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "비음수 u(t)≤2+∫₀ᵗ3u(s)ds이면 Grönwall 상계는?",
      "why": "적분형 Grönwall 부등식이다.",
      "choices": [
        "2e³ᵗ",
        "2+3t",
        "3e²ᵗ"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ode-existence.q06",
      "difficulty": 3,
      "language": "ko",
      "prompt": "연속 f(t,y)만 가정하는 Peano 정리의 결론은?",
      "why": "Lipschitz가 없으면 uniqueness는 실패할 수 있다.",
      "choices": [
        "국소 존재, 유일성은 보장하지 않음",
        "전역 유일해",
        "해가 반드시 없음"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ode-existence.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "y'=y,y(0)=a에서 초기값 a에 대한 해의 미분은?",
      "why": "y=aeᵗ이다.",
      "choices": [
        "eᵗ",
        "a eᵗ",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ode-existence.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "초기값 y(0)=y₀인 연립 ODE y′=f(t,y)의 적분방정식에서 y(t)는?",
      "why": "초기시점에서 적분한다.",
      "choices": [
        "y₀+∫₀ᵗ f(s,y(s)) ds",
        "∫y(s)ds만",
        "f(t,y(t))"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ode-existence.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "y'=−y³,y(0)=1에서 양의 시간에 blow-up이 발생하는가?",
      "why": "y=(1+2t)^(-1/2)이다.",
      "choices": [
        "아니다",
        "t=1/2에서 발생",
        "t=1에서 발생"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ode-existence.q10",
      "difficulty": 1,
      "language": "ko",
      "prompt": "유한 최대 존재구간의 끝에서 (t,y(t))가 ODE 정의영역 내부 compact subset에 머문다면 연장정리의 결론은?",
      "why": "연속 우변의 국소 존재정리와 compactness로 연장한다.",
      "choices": [
        "끝점 너머로 연장 가능",
        "반드시 blow-up",
        "유일성 소멸"
      ],
      "answerIndex": 0
    }
  ],
  "ex.linear-ode": [
    {
      "id": "ex.linear-ode.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "상수 행렬 A의 x'=Ax 기본해행렬은?",
      "why": "행렬지수의 미분 성질이다.",
      "choices": [
        "e^(tA)",
        "tA",
        "I+tA 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.linear-ode.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "A=diag(2,−1), x(0)=(1,3)일 때 해는?",
      "why": "각 성분이 독립이다.",
      "choices": [
        "(e²ᵗ,3e⁻ᵗ)",
        "(e⁻ᵗ,3e²ᵗ)",
        "(2t,−3t)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.linear-ode.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "y''−5y'+6y=0의 특성근 집합은?",
      "why": "r²−5r+6=(r−2)(r−3).",
      "choices": [
        "{2,3}",
        "{−2,−3}",
        "{1,6}"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.linear-ode.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "y''−2y'+y=0에서 일반해에 나타나는 두 독립함수는?",
      "why": "중근에 대한 두 번째 해이다.",
      "choices": [
        "eᵗ,teᵗ",
        "eᵗ,e⁻ᵗ",
        "1,t"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.linear-ode.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "y''+4y=0에서 y(0)=1,y'(0)=0인 해는?",
      "why": "초기조건이 cosine 계수를 정한다.",
      "choices": [
        "cos 2t",
        "sin 2t",
        "e²ᵗ"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.linear-ode.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "기본해행렬 Φ의 determinant에 대한 Liouville 공식은?",
      "why": "행렬 미분 공식에서 trace가 나타난다.",
      "choices": [
        "det Φ(t)=det Φ(0) exp(∫tr A)",
        "det Φ=tr A",
        "det Φ=0 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.linear-ode.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "A=[[0,1],[0,0]]이면 e^(tA)는?",
      "why": "A²=0이다.",
      "choices": [
        "I+tA",
        "I+tA+t²I",
        "eᵗI"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.linear-ode.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "비동차 선형방정식의 두 해의 차는?",
      "why": "비동차항이 상쇄된다.",
      "choices": [
        "동차방정식의 해",
        "항상 0",
        "원래 비동차식의 해"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.linear-ode.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "y'+2y=4의 상수 특수해는?",
      "why": "미분항은 0이고 2y=4이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ex.linear-ode.q10",
      "difficulty": 3,
      "language": "ko",
      "prompt": "연속 계수 선형계에서 한 시점에 독립인 n개 해는 다른 모든 시점에서?",
      "why": "Wronskian이 0이 되지 않는다.",
      "choices": [
        "독립",
        "항상 종속",
        "한 번만 독립"
      ],
      "answerIndex": 0
    }
  ],
  "ex.stability": [
    {
      "id": "ex.stability.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "연속시간 자율계에서 equilibrium의 조건은?",
      "why": "상수해가 되는 점이다.",
      "choices": [
        "f(x*)=0",
        "Df(x*)=I",
        "x*=0만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.stability.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "x'=−x+x³에서 원점의 국소 안정성은?",
      "why": "선형화 f'(0)=−1이다.",
      "choices": [
        "점근안정",
        "불안정",
        "중립안정"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.stability.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "x'=x³의 원점은?",
      "why": "양의 초기값은 증가하고 음의 초기값은 감소한다.",
      "choices": [
        "불안정",
        "점근안정",
        "모든 해 주기적"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.stability.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "x'=Ax, A의 고유값이 −1,2일 때 원점은?",
      "why": "안정 및 불안정 방향이 공존한다.",
      "choices": [
        "saddle",
        "sink",
        "center"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.stability.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "x'=−x에서 V=x²의 시간미분은?",
      "why": "∇V·f=2x(−x)이다.",
      "choices": [
        "−2x²",
        "2x²",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.stability.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Lyapunov 함수 V가 원점 근처 positive definite이고 V̇<0 away from 0이면?",
      "why": "엄격한 Lyapunov 조건은 국소 점근안정성을 준다.",
      "choices": [
        "국소 점근안정",
        "반드시 전역 점근안정",
        "불안정"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.stability.q07",
      "difficulty": 1,
      "language": "ko",
      "prompt": "평면 자율계에서 periodic orbit은?",
      "why": "유한 양의 주기를 갖는 비상수 해이다.",
      "choices": [
        "비상수 닫힌 궤도",
        "모든 equilibrium",
        "직선 전체"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.stability.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "2차원 선형계의 고유값이 ±2i이면 원점 유형은?",
      "why": "실수부가 0인 켤레 순허수이며 대각화 가능하다.",
      "choices": [
        "center",
        "saddle",
        "sink"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.stability.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "이산계 xₙ₊₁=2xₙ의 원점은?",
      "why": "배율 절댓값 2>1이다.",
      "choices": [
        "repelling",
        "attracting",
        "모든 초기값이 0으로 감쇠"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.stability.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "hyperbolic equilibrium에서 선형화의 양의 실수부 고유값은?",
      "why": "Hartman–Grobman 및 선형 안정성 이론이다.",
      "choices": [
        "불안정 방향을 준다",
        "점근안정을 보장",
        "항상 무시 가능"
      ],
      "answerIndex": 0
    }
  ],
  "ex.gamma": [
    {
      "id": "ex.gamma.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Γ(z+1)의 함수방정식은?",
      "why": "적분의 부분적분으로 얻는다.",
      "choices": [
        "zΓ(z)",
        "Γ(z)+1",
        "Γ(z)²"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.gamma.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Γ(5)의 값은?",
      "why": "Γ(n)=(n−1)!.",
      "written": {
        "type": "integer",
        "expected": "24"
      }
    },
    {
      "id": "ex.gamma.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Γ(1/2)의 제곱은?",
      "why": "Gaussian 적분으로 Γ(1/2)=√π.",
      "choices": [
        "π",
        "2π",
        "1/π"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.gamma.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "B(2,3)의 값은?",
      "why": "Γ(2)Γ(3)/Γ(5)=2/24.",
      "written": {
        "type": "rational",
        "expected": "1/12"
      }
    },
    {
      "id": "ex.gamma.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Γ(z)의 극점은?",
      "why": "함수방정식으로 단순극이 생긴다.",
      "choices": [
        "0,−1,−2,…",
        "1,2,3,…",
        "반정수 전체"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.gamma.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Γ(1/2)Γ(3/2)는?",
      "why": "Γ(3/2)=Γ(1/2)/2이다.",
      "choices": [
        "π/2",
        "π",
        "2π"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.gamma.q07",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Beta 함수 B(a,b)의 대칭성은?",
      "why": "적분에서 t↦1−t로 바꾼다.",
      "choices": [
        "B(a,b)=B(b,a)",
        "B(a,b)=−B(b,a)",
        "대칭이 아님"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.gamma.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "B(1,n)의 값은? (정수 n≥1)",
      "why": "∫₀¹(1−t)^(n−1)dt이다.",
      "choices": [
        "1/n",
        "n",
        "n!"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.gamma.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Γ(z)Γ(1−z)에 대한 반사공식은?",
      "why": "Euler reflection formula이다.",
      "choices": [
        "π/sin πz",
        "πcos πz",
        "Γ(2z)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.gamma.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Γ(4)/Γ(2)의 값은?",
      "why": "3!/1!=6이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    }
  ],
  "ex.ergodic": [
    {
      "id": "ex.ergodic.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "measure-preserving T의 조건은?",
      "why": "역상으로 측도가 보존된다.",
      "choices": [
        "μ(T⁻¹A)=μ(A)",
        "μ(T⁻¹A)=0 항상",
        "μ(TA)=2μ(A)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ergodic.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "ergodic probability system에서 불변집합의 측도는?",
      "why": "ergodicity 정의이다.",
      "choices": [
        "0 또는 1",
        "항상 1/2",
        "임의 실수"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ergodic.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "원 R/Z의 irrational rotation은 정규화 Lebesgue 측도에 대해 어떤 성질을 갖는가?",
      "why": "Fourier character를 통해 불변함수가 상수임을 보인다.",
      "choices": [
        "ergodic",
        "항상 모든 점 periodic",
        "mixing이면서 모든 궤도 유한"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ergodic.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "rational rotation이 ergodic하지 않은 이유는?",
      "why": "유한 주기 작용의 불변집합을 만들 수 있다.",
      "choices": [
        "비자명 불변집합이 존재",
        "측도 보존 실패",
        "원 위에 정의되지 않음"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ergodic.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "ergodic 확률계에서 f∈L¹의 Birkhoff 시간평균은 a.e. 무엇에 수렴하는가?",
      "why": "불변 σ-algebra에 대한 조건부 기댓값은 상수이다.",
      "choices": [
        "∫f dμ",
        "f(x) 항상",
        "0 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ergodic.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "mixing이 성립하면?",
      "why": "불변 A에 적용하면 μ(A)=μ(A)²이다.",
      "choices": [
        "ergodicity도 성립",
        "모든 궤도가 periodic",
        "측도가 보존되지 않음"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ergodic.q07",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Poincaré recurrence의 기본 가정 중 하나는?",
      "why": "유한 측도가 반복적인 이탈을 제한한다.",
      "choices": [
        "유한 불변측도",
        "공간이 반드시 유한집합",
        "모든 점이 고정점"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ergodic.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Bernoulli shift의 독립 좌표 cylinder들은 충분히 멀리 이동하면?",
      "why": "서로 다른 좌표 집합에 의존한다.",
      "choices": [
        "독립",
        "항상 동일",
        "항상 disjoint"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ergodic.q09",
      "difficulty": 3,
      "language": "ko",
      "prompt": "irrational rotation은 mixing인가?",
      "why": "비자명 character의 상관 절댓값이 감쇠하지 않는다.",
      "choices": [
        "아니다",
        "항상 그렇다",
        "유리수 회전만 mixing"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ergodic.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "ergodic 계에서 T-invariant L² 함수는 a.e.?",
      "why": "level set이 불변이다.",
      "choices": [
        "상수",
        "임의함수",
        "반드시 0"
      ],
      "answerIndex": 0
    }
  ],
  "ex.symbolic": [
    {
      "id": "ex.symbolic.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "두 기호 full shift에서 길이 n word의 수는?",
      "why": "각 자리에 독립적으로 두 선택이 있다.",
      "choices": [
        "2ⁿ",
        "n²",
        "2n"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.symbolic.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "세 기호 full shift의 shift^4 고정점 수는?",
      "why": "길이 4 word가 주기적으로 반복된다.",
      "written": {
        "type": "integer",
        "expected": "81"
      }
    },
    {
      "id": "ex.symbolic.q03",
      "difficulty": 3,
      "language": "ko",
      "prompt": "두 기호 full shift에서 shift² 고정점 중 정확히 주기 2인 점 수는?",
      "why": "4개 중 주기 1인 2개를 뺀다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ex.symbolic.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "m 기호 full shift의 topological entropy는?",
      "why": "word 증가율의 로그이다.",
      "choices": [
        "log m",
        "m²",
        "1/m"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.symbolic.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "금지 word가 11인 binary shift에서 길이 3 허용 word 수는?",
      "why": "000,001,010,100,101이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "ex.symbolic.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "topological conjugacy는 주기점의 정확한 최소주기를?",
      "why": "conjugacy가 반복과 교환하고 가역이다.",
      "choices": [
        "보존한다",
        "두 배로 만든다",
        "항상 1로 바꿈"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.symbolic.q07",
      "difficulty": 1,
      "language": "ko",
      "prompt": "shift of finite type에서 허용 word는 무엇으로 표현할 수 있는가?",
      "why": "유한 금지조건을 상태 전이로 표현한다.",
      "choices": [
        "유한 directed graph의 경로",
        "항상 모든 word",
        "무한 차원 벡터만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.symbolic.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "adjacency matrix A의 directed graph에서 길이 n 닫힌 walk의 수는?",
      "why": "대각항은 시작점과 끝점이 같은 walk 수이다.",
      "choices": [
        "tr(Aⁿ)",
        "det A",
        "tr(A)ⁿ 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.symbolic.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "binary full shift에서 길이 3 주기 word의 총수는?",
      "why": "세 위치마다 두 선택이다.",
      "written": {
        "type": "integer",
        "expected": "8"
      }
    },
    {
      "id": "ex.symbolic.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "topological entropy가 0인 compact 유한 상태 주기계에서 이유는?",
      "why": "entropy는 orbit 복잡도의 지수 증가율이다.",
      "choices": [
        "구별 가능한 orbit segment 수가 지수적으로 증가하지 않음",
        "모든 궤도가 무한",
        "측도가 0이라서"
      ],
      "answerIndex": 0
    }
  ],
  "ex.complex-dyn": [
    {
      "id": "ex.complex-dyn.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "rational map의 Fatou 집합은?",
      "why": "normality에 의해 정의된다.",
      "choices": [
        "iterates가 국소 normal family인 점",
        "모든 고정점",
        "모든 극점"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.complex-dyn.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "z↦z²의 Julia 집합은?",
      "why": "안쪽은 0, 바깥은 ∞로 수렴한다.",
      "choices": [
        "단위원",
        "열린 단위원판",
        "실수축"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.complex-dyn.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(z)=z²에서 z=1의 multiplier는?",
      "why": "f'(1)=2이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ex.complex-dyn.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(z)=z²의 z=0 고정점은?",
      "why": "도함수가 0이다.",
      "choices": [
        "superattracting",
        "repelling",
        "parabolic"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.complex-dyn.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(z)=z²−2의 고정점은?",
      "why": "z²−z−2=0이다.",
      "choices": [
        "2와 −1",
        "0과 2",
        "−2와 1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.complex-dyn.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "degree≥2 rational map에서 repelling periodic point는 어디에 속하는가?",
      "why": "repulsion은 국소 normality와 양립하지 않는다.",
      "choices": [
        "Julia 집합",
        "Fatou 집합 내부",
        "항상 ∞"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.complex-dyn.q07",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Julia 집합의 정의상 Fatou 집합과의 관계는?",
      "why": "두 집합은 sphere를 분할한다.",
      "choices": [
        "Riemann sphere에서 여집합",
        "항상 같음",
        "항상 교집합 비어 있지 않음"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.complex-dyn.q08",
      "difficulty": 3,
      "language": "ko",
      "prompt": "다항식 z↦z³의 filled Julia 집합은?",
      "why": "유계 forward orbit을 갖는 점은 |z|≤1이다.",
      "choices": [
        "닫힌 단위원판",
        "단위원만",
        "Riemann sphere 전체"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.complex-dyn.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(z)=z²+c의 유한 임계점은?",
      "why": "f'(z)=2z이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "ex.complex-dyn.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "polynomial의 Julia 집합과 filled Julia 집합 K의 관계는?",
      "why": "filled Julia의 경계가 Julia 집합이다.",
      "choices": [
        "J=∂K",
        "J=int K",
        "J=K 항상"
      ],
      "answerIndex": 0
    }
  ]
};
for(const [topic,rows] of Object.entries(banks)) MA.challenge.registerTopic(topic,rows);
const mappings={
  "evans/2": [
    "ex.laplace"
  ],
  "folland-pde/2": [
    "ex.laplace"
  ],
  "gilbarg-trudinger/2": [
    "ex.laplace"
  ],
  "john-pde/4": [
    "ex.laplace"
  ],
  "taylor-pde1/2": [
    "ex.laplace"
  ],
  "folland-pde/4": [
    "ex.heat"
  ],
  "john-pde/7": [
    "ex.heat"
  ],
  "evans/7": [
    "ex.heat"
  ],
  "taylor-pde1/6": [
    "ex.heat"
  ],
  "folland-pde/5": [
    "ex.wave"
  ],
  "john-pde/2": [
    "ex.wave"
  ],
  "john-pde/5": [
    "ex.wave"
  ],
  "evans/3": [
    "ex.characteristics"
  ],
  "john-pde/1": [
    "ex.characteristics"
  ],
  "evans/5": [
    "ex.sobolev"
  ],
  "gilbarg-trudinger/7": [
    "ex.sobolev"
  ],
  "taylor-pde1/4": [
    "ex.sobolev"
  ],
  "folland-pde/6": [
    "ex.sobolev"
  ],
  "evans/6": [
    "ex.elliptic"
  ],
  "folland-pde/7": [
    "ex.elliptic"
  ],
  "gilbarg-trudinger/8": [
    "ex.elliptic"
  ],
  "taylor-pde1/5": [
    "ex.elliptic"
  ],
  "hormander-alpdo1/2": [
    "ex.distributions"
  ],
  "hormander-alpdo1/3": [
    "ex.distributions"
  ],
  "taylor-pde1/3": [
    "ex.distributions"
  ],
  "ss-fourier/2": [
    "ex.fseries"
  ],
  "ss-fourier/3": [
    "ex.fseries"
  ],
  "katz/1": [
    "ex.fseries"
  ],
  "katz/2": [
    "ex.fseries"
  ],
  "grafakos/3": [
    "ex.fseries"
  ],
  "duo/1": [
    "ex.fseries"
  ],
  "stein-weiss/7": [
    "ex.fseries"
  ],
  "ss-fourier/5": [
    "ex.ftransform"
  ],
  "ss-fourier/6": [
    "ex.ftransform"
  ],
  "katz/6": [
    "ex.ftransform"
  ],
  "stein-weiss/1": [
    "ex.ftransform"
  ],
  "stein-weiss/4": [
    "ex.ftransform"
  ],
  "reed-simon-2/9": [
    "ex.ftransform"
  ],
  "hormander-alpdo1/7": [
    "ex.ftransform"
  ],
  "duo/2": [
    "ex.maximal"
  ],
  "grafakos/2": [
    "ex.maximal"
  ],
  "stein-h/1": [
    "ex.maximal"
  ],
  "stein-h/2": [
    "ex.maximal"
  ],
  "grafakos/1": [
    "ex.interpolation"
  ],
  "katz/4": [
    "ex.interpolation"
  ],
  "stein-weiss/5": [
    "ex.interpolation"
  ],
  "blackadar-oa/2": [
    "ex.cstar"
  ],
  "brown-ozawa/1": [
    "ex.cstar"
  ],
  "conway-cot/1": [
    "ex.cstar"
  ],
  "davidson-cstar/1": [
    "ex.cstar"
  ],
  "kadison-ringrose-1/4": [
    "ex.cstar"
  ],
  "murphy-cstar/2": [
    "ex.cstar"
  ],
  "takesaki-toa1/1": [
    "ex.cstar"
  ],
  "arveson-invitation/1": [
    "ex.cstar"
  ],
  "conway-cot/2": [
    "ex.comm-cstar"
  ],
  "davidson-cstar/2": [
    "ex.comm-cstar"
  ],
  "blackadar-oa/3": [
    "ex.von-neumann"
  ],
  "kadison-ringrose-1/5": [
    "ex.von-neumann"
  ],
  "kadison-ringrose-2/9": [
    "ex.von-neumann"
  ],
  "conway-cot/7": [
    "ex.von-neumann"
  ],
  "murphy-cstar/4": [
    "ex.von-neumann"
  ],
  "takesaki-toa1/2": [
    "ex.von-neumann"
  ],
  "conway-cot/3": [
    "ex.compact-op"
  ],
  "hislop-sigal/9": [
    "ex.compact-op"
  ],
  "murphy-cstar/1": [
    "ex.spectrum"
  ],
  "hislop-sigal/1": [
    "ex.spectrum"
  ],
  "kato-ptlo/3": [
    "ex.spectrum"
  ],
  "reed-simon-1/6": [
    "ex.spectrum"
  ],
  "schmudgen-usa/2": [
    "ex.spectrum"
  ],
  "davies-stdo/2": [
    "ex.selfadjoint"
  ],
  "hislop-sigal/5": [
    "ex.selfadjoint"
  ],
  "reed-simon-1/7": [
    "ex.selfadjoint"
  ],
  "reed-simon-1/8": [
    "ex.selfadjoint"
  ],
  "reed-simon-2/10": [
    "ex.selfadjoint"
  ],
  "schmudgen-usa/1": [
    "ex.selfadjoint"
  ],
  "schmudgen-usa/4": [
    "ex.selfadjoint"
  ],
  "schmudgen-usa/5": [
    "ex.selfadjoint"
  ],
  "kato-ptlo/2": [
    "ex.perturb"
  ],
  "kato-ptlo/7": [
    "ex.perturb"
  ],
  "reed-simon-4/12": [
    "ex.perturb"
  ],
  "schmudgen-usa/8": [
    "ex.perturb"
  ],
  "reed-simon-3/11": [
    "ex.scattering"
  ],
  "coddington-levinson/1": [
    "ex.ode-existence"
  ],
  "coddington-levinson/2": [
    "ex.ode-existence"
  ],
  "hartman-ode/2": [
    "ex.ode-existence"
  ],
  "hartman-ode/3": [
    "ex.ode-existence"
  ],
  "hartman-ode/5": [
    "ex.ode-existence"
  ],
  "teschl-ode/2": [
    "ex.ode-existence"
  ],
  "hale-ode/1": [
    "ex.ode-existence"
  ],
  "coddington-levinson/3": [
    "ex.linear-ode"
  ],
  "hartman-ode/4": [
    "ex.linear-ode"
  ],
  "hartman-ode/11": [
    "ex.linear-ode"
  ],
  "teschl-ode/3": [
    "ex.linear-ode"
  ],
  "hale-ode/3": [
    "ex.linear-ode"
  ],
  "bender-orszag/1": [
    "ex.linear-ode"
  ],
  "whittaker-watson/10": [
    "ex.linear-ode"
  ],
  "coddington-levinson/13": [
    "ex.stability"
  ],
  "hartman-ode/8": [
    "ex.stability"
  ],
  "hartman-ode/9": [
    "ex.stability"
  ],
  "teschl-ode/7": [
    "ex.stability"
  ],
  "teschl-ode/9": [
    "ex.stability"
  ],
  "hale-ode/2": [
    "ex.stability"
  ],
  "hale-ode/10": [
    "ex.stability"
  ],
  "guckenheimer-holmes/3": [
    "ex.stability"
  ],
  "devaney-chaos/4": [
    "ex.stability"
  ],
  "aar-special/1": [
    "ex.gamma"
  ],
  "whittaker-watson/12": [
    "ex.gamma"
  ],
  "brin-stuck/4": [
    "ex.ergodic"
  ],
  "einsiedler-ward/2": [
    "ex.ergodic"
  ],
  "katok-hasselblatt/4": [
    "ex.ergodic"
  ],
  "walters-ergodic/1": [
    "ex.ergodic"
  ],
  "brin-stuck/3": [
    "ex.symbolic"
  ],
  "devaney-chaos/6": [
    "ex.symbolic"
  ],
  "guckenheimer-holmes/5": [
    "ex.symbolic"
  ],
  "milnor-dyn/4": [
    "ex.complex-dyn"
  ],
  "brin-stuck/8": [
    "ex.complex-dyn"
  ],
  "grafakos/5": [
    "ex.convolution"
  ],
  "duo/4": [
    "ex.convolution"
  ]
};
for(const [key,topics] of Object.entries(mappings)){const [book,n]=key.split('/');MA.challenge.assignTopics(book,Number(n),topics);}
})();
