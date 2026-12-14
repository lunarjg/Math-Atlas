// Original bilingual chapter battles for lee-smooth.
'use strict';
MA.challenge.registerTopic("dt10.lee.ch18",[
  {
    "id": "dt10.lee.ch18.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(S^2\\)의 실수 de Rham 코호몰로지 중 0이 아닌 차수는?",
    "why": "구면의 실수 특이 코호몰로지는 0차와 2차에서만 비자명하며 de Rham 정리를 적용한다.",
    "choices": [
      "0, 1",
      "0, 2",
      "1, 2",
      "2, 3"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt10.lee.ch18.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "닫힌 1-형식 \\(\\alpha\\)가 모든 매끄러운 닫힌 곡선에서 적분값 0을 갖는다. 무엇이 성립하는가?",
    "why": "각 연결성분에서 기준점부터의 경로적분이 경로와 무관하여 원시함수를 정의한다.",
    "choices": [
      "항상 0이다",
      "항상 평행이다",
      "완전형식이다",
      "반드시 영이 아닌 코호몰로지류이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt10.lee.ch18.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "방향이 주어진 닫힌 다양체 \\(M\\)에서 완전 최고차 미분형식의 적분은?",
    "why": "경계가 없으므로 Stokes 정리에 의해 0이다.",
    "choices": [
      "0",
      "1",
      "-1",
      "차원에 따라 다름"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt10.lee.ch18.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(T^3\\)의 2차 실수 de Rham 코호몰로지 차원을 구하라. 답은 정수로 입력하라.",
    "why": "외대수 구조에서 \\(\\binom{3}{2}=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dt10.lee.ch18.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매끄러운 호모토피 동치인 다양체는 동형인 de Rham 코호몰로지 환을 갖는다.",
    "why": "당김은 곱을 보존하고 호모토피 불변이므로 두 당김이 서로 역이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt10.lee.ch18.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S^2\\times S^3\\)에서 \\(F(u,v)=(-u,-v)\\)라 하자. 실수 de Rham 코호몰로지 \\(H^2,H^3,H^5\\)에 대한 \\(F^*\\)의 작용을 나타내는 부호를 그 순서대로 고르라.",
    "why": "\\(S^n\\)의 대척 사상은 차수가 \\((-1)^{n+1}\\)이다. 두 인자에서 부호는 각각 \\(-1,+1\\)이며, 최고차 생성원은 두 생성원의 외곱이므로 부호의 곱은 \\(-1\\)이다.",
    "choices": [
      "\\((+,+,+)\\)",
      "\\((-,+,+)\\)",
      "\\((+,-,-)\\)",
      "\\((-,+,-)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt10.lee.ch18.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=T^2\\times S^2\\)에서 닫힌 \\(2\\)-형식 \\(\\omega\\)를 취한다. \\(T^2\\times\\{p\\}\\) 위의 적분은 \\(0\\)이고 \\(\\{t\\}\\times S^2\\) 위의 적분은 \\(3\\)이다. \\(H^2_{\\mathrm{dR}}(M)\\)에서 \\([\\omega]\\)를 나타내는 올바른 식은? 여기서 \\(a,b\\)는 각 인자에서 적분이 \\(1\\)인 생성원의 당김이다.",
    "why": "두 인자에서 당긴 정규화 생성원 \\(a,b\\)에 대해 Künneth 정리는 \\(H^2\\)의 기저 \\((a,b)\\)를 준다. 구면의 \\(H^1\\)이 \\(0\\)이어서 교차항은 없고, 주어진 두 적분은 계수 \\(0,3\\)을 준다.",
    "choices": [
      "\\(0\\)",
      "\\(3b\\)",
      "\\(3a\\)",
      "\\(3(a+b)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt10.lee.ch18.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T^2\\)의 표준 방향에서 닫힌 1-형식 \\(\\alpha,\\beta\\)의 표준 두 생성 곡선에 대한 주기가 각각 \\((3,1),(2,4)\\)이다. \\(\\int_{T^2}\\alpha\\wedge\\beta\\)를 구하라. 답은 정수로 입력하라.",
    "why": "주기로 코호몰로지류가 결정되며 외곱 계수는 \\(3\\cdot4-1\\cdot2=10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "dt10.lee.ch18.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=(S^2\\times S^2)\\setminus\\{p\\}\\)의 전체 실수 de Rham Betti 수의 합을 구하라. 답은 정수로 입력하라.",
    "why": "점 제거의 상대 코호몰로지는 4차에서만 1차원이며 원래 최고차 코호몰로지로의 사상은 동형이다. 따라서 0차와 2차만 남아 차원 합은 1+2=3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("lee-smooth",18,["dt10.lee.ch18"]);
MA.challenge.registerTopic("dt10.lee.ch19",[
  {
    "id": "dt10.lee.ch19.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^3\\)에서 \\(D=\\ker dz\\)의 최대 연결 적분잎은?",
    "why": "접벡터의 z 성분이 0이므로 z가 일정한 평면이다.",
    "choices": [
      "\\(z=c\\)",
      "\\(x=c\\)",
      "\\(y=c\\)",
      "구면"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt10.lee.ch19.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "매끄러운 상수 랭크 분포에 대한 Frobenius 정리의 조건은?",
    "why": "분포의 국소 단면들의 Lie 괄호가 다시 분포의 단면이어야 한다.",
    "choices": [
      "모든 단면이 완비",
      "모든 단면이 서로 직교",
      "Lie 괄호에 대해 닫힘",
      "분포의 랭크가 짝수"
    ],
    "answerIndex": 2
  },
  {
    "id": "dt10.lee.ch19.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "전사 매끄러운 사상 \\(f:M^5\\to N^2\\)의 미분이 모든 점에서 전사이다. \\(\\ker df\\)의 잎은?",
    "why": "정칙 섬유의 연결성분이 최대 연결 적분다양체이다.",
    "choices": [
      "기저 전체",
      "섬유의 연결성분",
      "모든 섬유의 합집합",
      "임의의 곡선"
    ],
    "answerIndex": 1
  },
  {
    "id": "dt10.lee.ch19.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^6\\)에서 \\(dx_1+dx_2\\)와 \\(dx_3-dx_4\\)의 공통 핵의 랭크는? 답은 정수로 입력하라.",
    "why": "두 공변벡터가 독립이므로 랭크는 6-2=4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "dt10.lee.ch19.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 매끄러운 랭크 1 분포는 적분가능하다.",
    "why": "국소 생성자 \\(X\\)에 대해 \\([fX,gX]=(fXg-gXf)X\\)이므로 involutive이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt10.lee.ch19.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^3\\)에서 \\(D=\\ker(dz-x^2\\,dy)\\)이다. 평면 \\(x=0\\)에서는 \\(D\\)의 국소 단면들의 Lie 괄호가 그 점의 \\(D\\)에 속한다. 이 평면의 점 근방에서 분포의 적분가능성에 대해 옳은 결론은?",
    "why": "분포의 틀 \\(X=\\partial_x,\\ Y=\\partial_y+x^2\\partial_z\\)에 대해 \\([X,Y]=2x\\partial_z\\)이다. 이 괄호는 \\(x=0\\)에서 사라지지만 \\(x\\ne0\\)에서는 분포에 속하지 않는다. 평면의 어떤 점의 열린 근방도 \\(x\\ne0\\)인 점을 포함한다.",
    "choices": [
      "평면의 모든 점 근방에서 적분가능하다",
      "원점의 근방에서만 적분가능하다",
      "평면에서 분포의 랭크가 감소한다",
      "평면의 어느 점의 열린 근방에서도 적분가능하지 않다"
    ],
    "answerIndex": 3
  },
  {
    "id": "dt10.lee.ch19.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T^2\\)에서 무리수 \\(a\\)에 대해 \\(X=\\partial_x+a\\partial_y\\)가 생성하는 분포의 잎은?",
    "why": "랭크 1이므로 적분가능하다. 흐름은 무리수 기울기의 직선이며 토러스에서 조밀하고 주기적이지 않다.",
    "choices": [
      "조밀한 몰입 직선",
      "닫힌 원",
      "2차원 토러스 전체",
      "고립점"
    ],
    "answerIndex": 0
  },
  {
    "id": "dt10.lee.ch19.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb R^4\\)에서 \\(X=\\partial_x\\), \\(Y=\\partial_y+x\\partial_z+z\\partial_w\\)이다. 두 벡터장과 모든 반복 Lie 괄호가 원점에서 생성하는 벡터공간의 차원은? 답은 정수로 입력하라.",
    "why": "\\([X,Y]=\\partial_z\\), \\([\\partial_z,Y]=\\partial_w\\)이며 원점에서 X,Y와 함께 표준 기저를 이룬다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "dt10.lee.ch19.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T^2=\\mathbb R^2/\\mathbb Z^2\\)에서 \\(D=\\ker(6dx+9dy)\\)이다. 함수 \\(f(x,y)=6x+9y\\pmod 1\\)의 영 섬유에 포함된 최대 연결 적분잎의 개수는? 답은 정수로 입력하라.",
    "why": "원시 정수 벡터 \\((2,3)\\)가 정의하는 원값 함수는 연결 섬유를 갖는다. f는 그 함수에 3배 덮개를 합성한 것이므로 영 섬유는 세 연결성분이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("lee-smooth",19,["dt10.lee.ch19"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "dt10.lee.ch18.q01",
  "dt10.lee.ch18.q02",
  "dt10.lee.ch18.q03",
  "dt10.lee.ch18.q04",
  "dt10.lee.ch18.q05",
  "dt10.lee.ch18.q06",
  "dt10.lee.ch18.q07",
  "dt10.lee.ch18.q08",
  "dt10.lee.ch18.q09",
  "dt10.lee.ch19.q01",
  "dt10.lee.ch19.q02",
  "dt10.lee.ch19.q03",
  "dt10.lee.ch19.q04",
  "dt10.lee.ch19.q05",
  "dt10.lee.ch19.q06",
  "dt10.lee.ch19.q07",
  "dt10.lee.ch19.q08",
  "dt10.lee.ch19.q09"
] });
