// Original bilingual chapter battles for kato-ptlo.
'use strict';
MA.challenge.registerTopic("sp03.kato.ch04",[
  {
    "id": "sp03.kato.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가역 유계 연산자 \\(A\\)에 대해 \\(\\|A^{-1}E\\|<1\\)이면 어느 연산자가 반드시 가역인가?",
    "why": "\\(A+E=A(I+A^{-1}E)\\)이고 Neumann 급수가 적용된다.",
    "choices": [
      "\\(E\\)",
      "\\(A-E^{-1}\\)",
      "\\(A+E\\)",
      "\\(I-A^{-1}A\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sp03.kato.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(T:D(T)\\subset H\\to H\\)가 닫혀 있고 \\(B:H\\to H\\)가 유계라고 하자. \\(T\\)의 출력에 \\(B\\)를 합성할 때 옳은 것은?",
    "why": "\\(B\\)가 유계 역을 갖는다면 \\(BTx_n\\to y\\)에서 \\(Tx_n\\to B^{-1}y\\)를 얻으므로 \\(T\\)의 닫힘이 보존된다. 임의의 유계 \\(B\\)에 대해서는 적용할 수 없으며, 예를 들어 \\(B=0\\)이고 \\(D(T)\\)가 조밀한 진부분공간이면 실패한다.",
    "choices": [
      "\\(B\\)가 유계 역을 가지면 \\(D(T)\\) 위의 \\(BT\\)는 닫혀 있다.",
      "모든 유계 \\(B\\)에 대해 \\(D(T)\\) 위의 \\(BT\\)는 닫혀 있다.",
      "모든 유계 \\(B\\)에 대해 \\(BT\\)는 유계이다.",
      "\\(B=0\\)이면 합성의 정의에 따라 \\(D(BT)=H\\)이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "sp03.kato.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유계 연산자 \\(T\\)의 레졸벤트점 \\(z\\)에서 \\(\\|(T-zI)^{-1}\\|=4\\)라 하자. \\(\\|E\\|\\le1/8\\)일 때 \\(\\|(T+E-zI)^{-1}\\|\\)에 대해 보장되는 상계는?",
    "why": "Neumann 급수 인수의 역노름은 \\(1/(1-4/8)=2\\) 이하이므로 원래 레졸벤트 노름을 곱하면 \\(8\\)이다.",
    "choices": [
      "\\(4\\)",
      "\\(8\\)",
      "\\(2\\)",
      "\\(6\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sp03.kato.ch04.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=\\operatorname{diag}(2,5)\\), \\(E=\\operatorname{diag}(-3,1)\\)일 때 \\(\\det(A+E)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "대각 성분은 \\(-1,6\\)이므로 곱은 \\(-6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-6"
    }
  },
  {
    "id": "sp03.kato.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유계 연산자의 노름 수렴은 강한 연산자 수렴을 함의한다.",
    "why": "\\(\\|(T_n-T)x\\|\\leq\\|T_n-T\\|\\|x\\|\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "sp03.kato.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "닫힌 \\(T\\)에 대해 \\(\\|Bx\\|\\leq a\\|Tx\\|+b\\|x\\|\\), \\(0\\leq a<1\\), \\(b\\geq0\\)이다. \\(D(T+B)=D(T)\\)일 때 반드시 참인 것은?",
    "why": "\\((1-a)\\|Tx\\|\\leq\\|(T+B)x\\|+b\\|x\\|\\)이므로 두 그래프 노름은 동치이고 완비성이 보존된다.",
    "choices": [
      "\\(B\\)는 반드시 유계이다.",
      "두 스펙트럼은 같다.",
      "\\(T+B\\)는 반드시 가역이다.",
      "\\(T+B\\)는 닫혀 있다."
    ],
    "answerIndex": 3
  },
  {
    "id": "sp03.kato.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\ell^2\\)에서 \\(Te_n=ne_n\\)인 최대 정의역 연산자를 취한다. \\(B=-T\\)일 때 상대 경계 상수 \\(a=1,b=0\\)이다. 어떤 결론이 옳은가?",
    "why": "합은 진부분공간인 조밀한 \\(D(T)\\) 위의 영 연산자이다. 유한 절단으로 정의역 밖의 벡터에 수렴할 수 있으므로 닫혀 있지 않다.",
    "choices": [
      "합은 자기수반이다.",
      "합은 닫혀 있지 않다.",
      "합의 정의역은 전체 공간이다.",
      "합은 가역이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "sp03.kato.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\begin{pmatrix}2&8\\\\0&2\\end{pmatrix}\\)에 \\(E=\\begin{pmatrix}0&0\\\\t&0\\end{pmatrix}\\)를 더한다. \\(A+E\\)가 고유값 \\(-2\\)를 갖게 하는 실수 \\(t\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\(\\det(A+E+2I)=16-8t=0\\)이므로 \\(t=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "sp03.kato.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\operatorname{diag}(-4,1,7)\\), \\(B=A+uu^*\\), \\(u=(1,2,0)^T\\)이다. \\(B\\)의 음의 고유값을 중복도만큼 세어 그 개수에 \\(-3\\)을 곱하라. 답은 정수로 입력하라.",
    "why": "첫 두 좌표 블록은 \\(\\begin{pmatrix}-3&2\\\\2&5\\end{pmatrix}\\)이고 행렬식은 \\(-19\\)이다. 따라서 부호가 반대인 고유값 두 개와 양의 고유값 \\(7\\)이 있다. 결과는 \\(-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  }
]);
MA.challenge.assignTopics("kato-ptlo",4,["sp03.kato.ch04"]);
MA.challenge.registerTopic("sp03.kato.ch05",[
  {
    "id": "sp03.kato.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 Hilbert 공간에서 유계 연산자 \\(T\\)의 수반에 대해 항상 참인 것은?",
    "why": "수반의 노름은 원래 연산자의 노름과 같다.",
    "choices": [
      "\\(T^*=T\\)",
      "\\(\\|T^*\\|=\\|T\\|\\)",
      "\\(T^*T=I\\)",
      "\\(TT^*=T^*T\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "sp03.kato.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "조밀하게 정의된 연산자 \\(T\\)에 대해 \\((\\operatorname{ran}T)^\\perp\\)는 무엇인가?",
    "why": "상에 직교한다는 것은 수반의 정의에서 대응하는 벡터가 영이라는 뜻이다.",
    "choices": [
      "\\(\\ker T\\)",
      "\\(D(T)\\)",
      "\\(\\ker T^*\\)",
      "\\(\\operatorname{ran}T^*\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "sp03.kato.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자기수반 연산자 \\(T\\)와 실수 \\(s\\), \\(r\\ne0\\)에 대해 \\(z=s+ir\\)이다. resolvent 노름의 보편적 상계는?",
    "why": "\\(\\|(T-zI)x\\|^2=\\|(T-sI)x\\|^2+r^2\\|x\\|^2\\)이며 자기수반성으로 비실수 점은 resolvent에 속한다.",
    "choices": [
      "\\(1/\\lvert r\\rvert\\)",
      "\\(0\\)",
      "\\(1/(1+r^2)\\)",
      "\\(1/(1+\\lvert r\\rvert)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "sp03.kato.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(T=\\begin{pmatrix}1&i\\\\0&2\\end{pmatrix}\\)일 때 \\(\\operatorname{tr}(T^*T)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "모든 성분의 절댓값 제곱 합은 \\(1+1+4=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "sp03.kato.ch05.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "무한차원 Hilbert 공간에서 모든 유계 자기수반 연산자는 콤팩트하다.",
    "why": "항등 연산자는 자기수반이지만 정규직교열을 수렴 부분열 없는 열로 보낸다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "sp03.kato.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S\\)를 \\(\\ell^2(\\mathbb N)\\)의 단측 전진 이동이라 하자. \\(S^*S=I\\)임을 이용할 때 옳은 것은?",
    "why": "\\(S\\)는 등거리이므로 상이 닫혀 있고 단사이다. 그러나 첫 좌표가 항상 영이어서 전사가 아니다.",
    "choices": [
      "\\(S\\)는 가역이다.",
      "\\(S\\)는 정상 연산자이다.",
      "\\(S^*\\)는 단사이다.",
      "\\(S\\)의 상은 닫혀 있지만 전체 공간은 아니다."
    ],
    "answerIndex": 3
  },
  {
    "id": "sp03.kato.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(Te_n=ne_n\\)인 자기수반 대각 연산자를 최대 정의역에 두고 \\(R=(T+iI)^{-1}\\)라 하자. 옳은 것은?",
    "why": "대각 성분 \\((n+i)^{-1}\\)은 영으로 수렴하므로 유한계수 절단이 노름으로 수렴한다. 상은 \\(D(T)\\)로 조밀하지만 진부분공간이다.",
    "choices": [
      "\\(R\\)는 콤팩트하고 상은 닫혀 있지 않다.",
      "\\(R\\)는 유한계수이다.",
      "\\(R\\)는 전체 공간 위에서 유계 역을 갖는다.",
      "\\(R\\)의 핵은 무한차원이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "sp03.kato.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\begin{pmatrix}3&2i\\\\-2i&3\\end{pmatrix}\\), \\(v=(1,i)^T\\)이다. \\(v^*A^{-1}v\\)의 역수에 \\(2\\)를 곱한 값을 구하라. 답은 정수로 입력하라.",
    "why": "\\(Av=v\\)이고 \\(v^*v=2\\)이므로 값은 \\(2/2=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "sp03.kato.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H=\\mathbb C^4\\)에서 \\(T(x_1,x_2,x_3,x_4)=(x_2,2x_3,0,0)\\)이다. \\(\\operatorname{tr}((T^*T-TT^*)^2)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "두 곱의 대각 성분은 각각 \\((0,1,4,0)\\)과 \\((1,4,0,0)\\)이다. 차의 제곱합은 \\(1+9+16=26\\)이다.",
    "written": {
      "type": "integer",
      "expected": "26"
    }
  }
]);
MA.challenge.assignTopics("kato-ptlo",5,["sp03.kato.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "sp03.kato.ch04.q01",
  "sp03.kato.ch04.q02",
  "sp03.kato.ch04.q03",
  "sp03.kato.ch04.q04",
  "sp03.kato.ch04.q05",
  "sp03.kato.ch04.q06",
  "sp03.kato.ch04.q07",
  "sp03.kato.ch04.q08",
  "sp03.kato.ch04.q09",
  "sp03.kato.ch05.q01",
  "sp03.kato.ch05.q02",
  "sp03.kato.ch05.q03",
  "sp03.kato.ch05.q04",
  "sp03.kato.ch05.q05",
  "sp03.kato.ch05.q06",
  "sp03.kato.ch05.q07",
  "sp03.kato.ch05.q08",
  "sp03.kato.ch05.q09"
] });
