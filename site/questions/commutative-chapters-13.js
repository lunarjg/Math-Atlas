// Original bilingual chapter battles for sharp.
'use strict';
MA.challenge.registerTopic("ca13.sharp.ch10",[
  {
    "id": "ca13.sharp.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(M=\\mathbb Z/12\\oplus\\mathbb Z/18\\)의 소멸자 아이디얼은?",
    "why": "두 성분의 소멸자 교집합은 최소공배수 36으로 생성된다.",
    "choices": [
      "\\((6)\\)",
      "\\((216)\\)",
      "\\((36)\\)",
      "\\((12)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca13.sharp.ch10.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R=\\mathbb Q[t]\\), \\(M=R/(t^2)\\oplus R/(t^3)\\)이다. \\(M/tM\\)은 어느 모듈과 동형인가?",
    "why": "각 순환 성분을 t로 나눈 몫은 \\(R/(t)\\)이다.",
    "choices": [
      "\\(R/(t^2)\\)",
      "\\((R/(t))^2\\)",
      "\\(R/(t^5)\\)",
      "\\(R^2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca13.sharp.ch10.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(M=\\mathbb Z^2/\\langle(2,4)\\rangle\\)의 유한 위수 원소들의 개수를 구하라. 답은 정수로 입력하라.",
    "why": "\\((1,2)\\)는 원시 벡터이며 \\((1,2),(0,1)\\)은 정수 기저이다. 따라서 \\(M\\cong\\mathbb Z/2\\oplus\\mathbb Z\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca13.sharp.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/45\\)의 3-일차 성분은?",
    "why": "\\(45=9\\cdot5\\)이므로 중국인의 나머지 정리에 의해 3-일차 성분은 위수 9의 순환군이다.",
    "choices": [
      "\\(\\mathbb Z/9\\)",
      "\\(\\mathbb Z/3\\)",
      "\\(\\mathbb Z/15\\)",
      "\\(\\mathbb Z/5\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca13.sharp.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z\\)-모듈 \\(\\mathbb Q\\)는 비틀림이 없으므로 자유 모듈이다.",
    "why": "유한 생성 가정이 없다. 자유 정수 모듈의 비영 원소가 모든 양의 정수로 나누어질 수는 없지만 유리수에서는 가능하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca13.sharp.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 생성 정수 모듈 M에 대해 \\(M\\otimes\\mathbb Q\\cong\\mathbb Q^2\\), \\(|M/5M|=125\\), 비틀림 부분의 위수가 25이다. M의 구조는?",
    "why": "자유 계수는 2이다. 5로 나눈 몫의 차원이 3이므로 비틀림 순환 성분은 하나이고 위수는 25이다.",
    "choices": [
      "\\(\\mathbb Z^2\\oplus(\\mathbb Z/5)^2\\)",
      "\\(\\mathbb Z^3\\oplus\\mathbb Z/25\\)",
      "\\(\\mathbb Z\\oplus\\mathbb Z/25\\)",
      "\\(\\mathbb Z^2\\oplus\\mathbb Z/25\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca13.sharp.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Q[t]\\), \\(M=R/(t^2+1)\\oplus R/((t^2+1)^2)\\), \\(N=M\\otimes_{\\mathbb Q}\\mathbb C\\)라 하자. \\(t-i\\)의 곱셈사상을 \\(D:N\\to N\\)이라 할 때 \\(\\dim_{\\mathbb C}(\\ker D\\cap\\operatorname{im} D)\\)를 정수로 구하라.",
    "why": "근 \\(-i\\)에 해당하는 직합성분에서 \\(D\\)는 가역이므로 기여가 없다. 근 \\(i\\)에 해당하는 성분 중 길이 1인 성분은 상이 0이고, 길이 2인 성분은 핵과 상이 일치하며 차원이 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ca13.sharp.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Q[t]\\)에서 \\(R/(t^2)\\oplus R/(t(t-1))\\)의 비단위 불변인자를 나눗셈 순서로 나열한 것은?",
    "why": "두 소멸 다항식의 최대공약수와 최소공배수는 각각 t와 \\(t^2(t-1)\\)이다. 서로소 일차 성분을 재결합하면 이 두 불변인자를 얻는다.",
    "choices": [
      "\\(t^2,\\ t(t-1)\\)",
      "\\(t,\\ t^2(t-1)\\)",
      "\\(t^3(t-1)\\)",
      "\\(t,\\ t,\\ t(t-1)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca13.sharp.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=\\mathbb Z/8\\oplus\\mathbb Z/12\\)에서 \\(\\mathbb Z/6\\)으로 가는 모듈 준동형 중 전사인 것의 개수는? 답은 정수로 입력하라.",
    "why": "목표를 2-성분과 3-성분으로 분해한다. 2-성분으로 가는 사상은 두 생성자의 이미지 중 적어도 하나가 비영이어야 하므로 3개이다. 3-성분에는 두 번째 생성자만 기여하며 비영 이미지가 2개이다. 두 성분 전사는 전체 전사와 동치이므로 6개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("sharp",10,["ca13.sharp.ch10"]);
MA.challenge.registerTopic("ca13.sharp.ch11",[
  {
    "id": "ca13.sharp.ch11.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유리수 위 행렬 \\(A=\\begin{pmatrix}0&-2\\\\1&3\\end{pmatrix}\\)의 최소다항식은?",
    "why": "특성다항식은 \\(t^2-3t+2\\)이고 A는 스칼라 행렬이 아니므로 최소다항식의 차수는 2이다.",
    "choices": [
      "\\(t^2-3t+2\\)",
      "\\(t-1\\)",
      "\\(t-2\\)",
      "\\(t^2+3t+2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca13.sharp.ch11.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소수 위에서 크기 3과 2의 Jordan 블록이 모두 고윳값 4를 갖는다. 해당 행렬의 최소다항식은?",
    "why": "각 블록의 최소다항식의 최소공배수를 취하면 지수는 가장 큰 블록 크기인 3이다.",
    "choices": [
      "\\((t-4)^5\\)",
      "\\((t-4)^2\\)",
      "\\((t-4)^3\\)",
      "\\(t-4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca13.sharp.ch11.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=\\operatorname{diag}(2,2,3,5)\\)에 대해 \\(I,A,A^2,\\ldots\\)가 생성하는 유리수 벡터 공간의 차원은? 답은 정수로 입력하라.",
    "why": "최소다항식은 서로 다른 세 고윳값에 대응하는 일차 인자의 곱이다. 생성 대수는 그 다항식에 의한 몫이므로 차원은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ca13.sharp.ch11.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 행렬 \\(A=\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}\\)에 관한 옳은 진술은?",
    "why": "최소다항식 \\(t^2+1\\)은 실수 위에서 분해되지 않지만 복소수 위에서 서로 다른 두 근을 갖는다.",
    "choices": [
      "실수 위에서 대각화 가능하다.",
      "복소수 위에서 대각화 가능하다.",
      "복소수 위에서 멱영이다.",
      "실수 위에서 고윳값 1을 갖는다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ca13.sharp.ch11.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 위의 두 정사각행렬이 유사하면 모든 양의 정수 k에 대해 그 k제곱의 계수가 같다. 여기서 계수는 행렬의 rank를 뜻한다.",
    "why": "\\(B=P^{-1}AP\\)이면 \\(B^k=P^{-1}A^kP\\)이고 가역행렬을 곱해도 계수는 변하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca13.sharp.ch11.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "6차 멱영행렬 N에 대해 \\(\\dim\\ker N=3\\), \\(\\dim\\ker N^2=5\\), \\(N^3=0\\)이다. Jordan 블록 크기의 목록은?",
    "why": "핵 차원의 증가량은 3,2,1이다. 이는 각각 크기가 1,2,3 이상인 블록 수이므로 크기는 3,2,1이다.",
    "choices": [
      "4, 1, 1",
      "2, 2, 2",
      "3, 2, 1",
      "3, 3"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca13.sharp.ch11.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리수 위 행렬 A의 비단위 불변인자가 \\(t-2\\)와 \\((t-2)^2(t+1)\\)이다. \\(\\dim_{\\mathbb Q}\\ker(A^2-A-2I)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "작용 다항식은 \\((t-2)(t+1)\\)이다. 순환 성분에서 곱셈의 핵 차원은 불변인자와 작용 다항식의 최대공약수 차수이다. 각각 1과 2이므로 합은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ca13.sharp.ch11.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리수 위 두 4차 행렬의 특성다항식은 모두 \\((t^2+1)^2\\)이다. 어느 추가 조건이 두 행렬의 유사성을 보장하는가?",
    "why": "기약인자 \\(t^2+1\\)에 대한 분할은 크기 2 하나 또는 크기 1 둘뿐이다. 최소다항식이 같으면 두 경우를 구별할 수 있다.",
    "choices": [
      "두 행렬의 행렬식이 같다.",
      "두 행렬의 대각합이 같다.",
      "두 행렬이 가역이다.",
      "두 행렬의 최소다항식이 같다."
    ],
    "answerIndex": 3
  },
  {
    "id": "ca13.sharp.ch11.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한체 \\(\\mathbb F_3\\) 위에서 \\(A=J_2(0)\\oplus J_1(0)\\)이다. 여기서 J는 Jordan 블록이다. A와 교환하는 모든 3차 행렬의 개수를 구하라(가역일 필요 없음). 답은 정수로 입력하라.",
    "why": "교환 행렬은 \\(\\mathbb F_3[t]/(t^2)\\oplus\\mathbb F_3[t]/(t)\\)의 모듈 자기준동형이다. 네 블록 준동형 공간의 차원은 각각 2,1,1,1이다. 따라서 전체 차원은 5이고 개수는 \\(3^5=243\\)이다.",
    "written": {
      "type": "integer",
      "expected": "243"
    }
  }
]);
MA.challenge.assignTopics("sharp",11,["ca13.sharp.ch11"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca13.sharp.ch10.q01",
  "ca13.sharp.ch10.q02",
  "ca13.sharp.ch10.q03",
  "ca13.sharp.ch10.q04",
  "ca13.sharp.ch10.q05",
  "ca13.sharp.ch10.q06",
  "ca13.sharp.ch10.q07",
  "ca13.sharp.ch10.q08",
  "ca13.sharp.ch10.q09",
  "ca13.sharp.ch11.q01",
  "ca13.sharp.ch11.q02",
  "ca13.sharp.ch11.q03",
  "ca13.sharp.ch11.q04",
  "ca13.sharp.ch11.q05",
  "ca13.sharp.ch11.q06",
  "ca13.sharp.ch11.q07",
  "ca13.sharp.ch11.q08",
  "ca13.sharp.ch11.q09"
] });
