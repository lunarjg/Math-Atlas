// Original bilingual chapter battles for walters-ergodic.
'use strict';
MA.challenge.registerTopic("dyn01.walters.ch02",[
  {
    "id": "dyn01.walters.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "균등측도를 가진 \\(\\mathbb Z/7\\mathbb Z\\)에서 \\(T(x)=x+2\\)이다. \\(f(x)=e^{2\\pi ix/7}\\)에 대한 \\(U_Tf=f\\circ T\\)의 고윳값은?",
    "why": "직접 대입하면 \\(f(x+2)=e^{4\\pi i/7}f(x)\\)이다.",
    "choices": [
      "\\(e^{-4\\pi i/7}\\)",
      "\\(e^{4\\pi i/7}\\)",
      "\\(e^{2\\pi i/7}\\)",
      "\\(1\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dyn01.walters.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "균등측도인 8점 공간에서 순열의 순환 길이가 각각 3, 5이다. 이 계와 측도 보존 켤레인 순열의 순환 길이는?",
    "why": "켤레는 궤도 길이를 보존하며 같은 순환형은 점들의 재배열로 켤레가 된다.",
    "choices": [
      "2, 6",
      "4, 4",
      "5, 3",
      "1, 7"
    ],
    "answerIndex": 2
  },
  {
    "id": "dyn01.walters.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "균등측도인 12점 공간에서 순열의 순환 길이가 2, 4, 6이다. 복소 Koopman 연산자의 고윳값 \\(-1\\)의 중복도를 구하라. 답은 정수로 입력하라.",
    "why": "각 짝수 길이 순환은 \\(-1\\) 고유공간에 한 차원씩 기여한다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "dyn01.walters.ch02.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가역 측도 보존 변환 사이의 측도론적 동형은 복소 Koopman 연산자의 유니터리 동치를 유도한다.",
    "why": "동형에 의한 함수의 당김은 유니터리이며 두 Koopman 작용을 얽는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dyn01.walters.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Haar 측도를 가진 원에서 \\(R_\\alpha(x)=x+\\alpha\\)와 \\(R_{-\\alpha}\\)를 켤레시키는 사상은?",
    "why": "반사 \\(h(x)=-x\\)는 Haar 측도를 보존하고 \\(hR_\\alpha=R_{-\\alpha}h\\)를 만족한다.",
    "choices": [
      "모든 \\(\\alpha\\)에 대해 항등사상",
      "상수사상",
      "모든 \\(\\alpha\\)에 대해 \\(x\\mapsto x+1/2\\)",
      "\\(x\\mapsto -x\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "dyn01.walters.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "네 점 공간에서 두 개의 2-순환으로 작용하는 순열을 생각하자. 첫 시스템은 모든 점의 질량이 \\(1/4\\)이고, 둘째 시스템은 한 순환의 각 점에 \\(1/6\\), 다른 순환의 각 점에 \\(1/3\\)의 질량을 준다. 두 시스템의 관계는?",
    "why": "각 2-순환은 질량을 반영해 기저를 정규화하더라도 복소 Koopman 고유값 \\(1,-1\\)을 하나씩 준다. 따라서 스펙트럼 동형이지만, 질량이 \\(1/4\\)인 원자가 둘째 공간에는 없어 측도론적 동형은 아니다.",
    "choices": [
      "스펙트럼 동형이지만 측도론적 동형은 아니다",
      "측도론적 동형이다",
      "스펙트럼 동형이 아니다",
      "두 계 모두 에르고딕이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "dyn01.walters.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "균등측도인 유한 순열계에서 복소 Koopman 연산자 \\(U\\)가 \\(\\dim\\ker(U^j-I)=3,5,9\\)를 각각 \\(j=1,2,4\\)에서 만족한다. 길이가 4의 배수인 순환의 수는? 답은 정수로 입력하라.",
    "why": "각 순환 길이 \\(l\\)은 \\(\\gcd(l,j)\\)를 기여한다. \\(j=4\\)와 \\(j=2\\)의 차이는 4의 배수 길이 순환마다 2이다. 따라서 2개이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dyn01.walters.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Haar 원 회전에서 \\(\\alpha\\)가 무리수이다. \\(R_\\alpha\\)와 \\(R_{2\\alpha}\\)의 복소 Koopman 연산자를 비교하라.",
    "why": "첫 계의 고윳값 \\(e^{2\\pi i\\alpha}\\)는 두 번째 계에 없다. 존재한다면 \\((2k-1)\\alpha\\)가 정수여야 한다.",
    "choices": [
      "둘은 측도론적 동형이다",
      "둘은 스펙트럼 동형이 아니다",
      "둘은 스펙트럼 동형이지만 측도론적 동형은 아니다",
      "두 번째 계는 에르고딕이 아니다"
    ],
    "answerIndex": 1
  },
  {
    "id": "dyn01.walters.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "균등 측도를 갖는 유한 공간의 순열 \\(T\\)는 길이 3, 3, 4인 순환들로 이루어져 있다. \\(T\\)와 가환하는 순열 중 홀순열은 몇 개인가? 답은 정수로 입력하라.",
    "why": "두 3-순환은 서로 독립적으로 3가지씩 회전할 수 있고, 두 순환을 교환할지 정할 수 있다. 이 \\(18\\)가지 선택 각각에 대해 독립적으로 4-순환을 4가지 방식으로 회전시킬 수 있으며, 홀수 거듭제곱의 4-순환이 부호를 바꾸므로 그중 정확히 두 가지가 전체를 홀순열로 만든다. 답은 \\(36\\)이다.",
    "written": {
      "type": "integer",
      "expected": "36"
    }
  }
]);
MA.challenge.assignTopics("walters-ergodic",2,["dyn01.walters.ch02"]);
MA.challenge.registerTopic("dyn01.walters.ch03",[
  {
    "id": "dyn01.walters.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Haar 측도인 2차원 토러스에서 평행이동 \\(T(x,y)=(x+\\alpha,y+\\beta)\\)를 생각하자. \\(U_Tf=f\\circ T\\)에서 \\(f=e^{2\\pi i(2x-3y)}\\)의 고윳값은?",
    "why": "평행이동을 지수에 대입한다.",
    "choices": [
      "\\(e^{2\\pi i(2\\alpha+3\\beta)}\\)",
      "\\(e^{2\\pi i(-2\\alpha+3\\beta)}\\)",
      "\\(e^{2\\pi i(2\\alpha-3\\beta)}\\)",
      "\\(e^{2\\pi i(\\alpha-\\beta)}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "dyn01.walters.ch03.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "균등측도인 11점 단일 순환계의 서로 다른 복소 Koopman 고윳값 개수는? 답은 정수로 입력하라.",
    "why": "11차 단위근이 각각 한 번 나타난다.",
    "written": {
      "type": "integer",
      "expected": "11"
    }
  },
  {
    "id": "dyn01.walters.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가역 에르고딕 확률측도 보존 변환의 영이 아닌 복소 \\(L^2\\) 고유함수에 대해 반드시 성립하는 것은?",
    "why": "유니터리성으로 고윳값의 절댓값은 1이다. 따라서 고유함수의 절댓값은 불변이며 에르고딕성에 의해 거의 어디서나 양의 상수이다.",
    "choices": [
      "항상 실수값이다",
      "항상 평균이 1이다",
      "항상 연속이다",
      "절댓값이 거의 어디서나 양의 상수이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "dyn01.walters.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가역 확률측도 보존 변환에서 복소 고유함수들의 선형생성이 전체 \\(L^2\\)에서 조밀하다고 해서 반드시 에르고딕인 것은 아니다.",
    "why": "균등측도인 두 점의 항등변환은 모든 함수가 고유함수이지만 에르고딕이 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "dyn01.walters.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Haar 토러스에서 \\(T(x,y)=(x+\\sqrt2,y+\\sqrt3)\\)이다. 이 계가 이산 스펙트럼을 갖는 직접적인 이유는?",
    "why": "토러스의 Fourier 문자들은 복소 \\(L^2\\)의 완비 정규직교계이며 각각 평행이동의 고유함수이다.",
    "choices": [
      "Fourier 문자들이 완비 고유함수계를 이룬다",
      "모든 궤도가 유한하다",
      "Koopman 연산자의 상이 유한차원이다",
      "모든 고윳값이 단위근이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "dyn01.walters.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "균등 측도를 갖는 \\(\\mathbb Z/12\\mathbb Z\\times\\mathbb Z/18\\mathbb Z\\)에서 \\(T(x,y)=(x+4,y+3)\\), \\(V(x,y)=(x+2,y+2)\\)로 둔다. \\(U_Tf=f\\circ T\\), \\(U_Vf=f\\circ V\\)일 때 \\(U_Tf=-f\\)와 \\(U_Vf=f\\)를 동시에 만족하는 공간의 복소 차원은? 답은 정수로 입력하라.",
    "why": "주파수 \\((m,n)\\)에 대해 \\(U_V\\)의 고유값이 1이라는 조건은 \\(3m+2n\\equiv0\\pmod{18}\\)이다. 따라서 \\(m=2r\\), \\(n\\equiv-3r+9k\\pmod{18}\\), \\(0\\le r<6\\), \\(k=0,1\\)이다. \\(U_T\\)의 고유값 지수는 \\(m/3+n/6\\equiv r/6+k/2\\pmod1\\)이다. 이 값이 \\(1/2\\)인 쌍은 \\((r,k)=(3,0),(0,1)\\) 두 개이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "dyn01.walters.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Haar 토러스의 평행이동 \\(T(x,y)=(x+\\alpha,y+3\\alpha)\\)에서 \\(\\alpha\\)는 무리수이다. 복소 \\(L^2\\) 불변 부분공간은 어떤 함수족의 닫힌 선형생성인가? 각 선택지에서 \\(k\\in\\mathbb Z\\)이다.",
    "why": "문자 지표 \\((m,n)\\)의 고윳값이 1일 조건은 \\(m+3n=0\\)이다. 따라서 해당 문자들의 닫힌 선형생성공간이다.",
    "choices": [
      "\\(e^{2\\pi ik(x+3y)}\\)",
      "\\(e^{2\\pi ik(y-3x)}\\)",
      "\\(e^{2\\pi ikx}\\)",
      "\\(e^{2\\pi iky}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "dyn01.walters.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 확률공간 위의 가역 에르고딕 측도 보존 변환 두 개가 이산 스펙트럼을 갖고, 복소 Koopman 고윳값 집합이 같다. 적용할 수 있는 결론은?",
    "why": "에르고딕 이산 스펙트럼 계에서는 고윳값 군이 측도론적 동형을 결정한다(Halmos–von Neumann 정리).",
    "choices": [
      "반드시 위상적으로 켤레이다",
      "반드시 유한 순환계이다",
      "측도론적으로 동형이다",
      "고윳값 중복도가 달라질 수 있다"
    ],
    "answerIndex": 2
  },
  {
    "id": "dyn01.walters.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Haar 측도를 가진 \\(\\mathbb T\\times\\mathbb Z/15\\mathbb Z\\)에서 \\(T(x,j)=(x+\\alpha,j+2)\\)이며 \\(\\alpha\\)는 무리수이다. 복소 Koopman 고윳값 중 위수가 정확히 5인 것의 개수는? 답은 정수로 입력하라.",
    "why": "고윳값은 \\(e^{2\\pi i(m\\alpha+2k/15)}\\)이다. 유한 위수이면 \\(m=0\\)이어야 한다. 15차 단위근 중 정확히 위수 5인 것은 \\(\\varphi(5)=4\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("walters-ergodic",3,["dyn01.walters.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "dyn01.walters.ch02.q01",
  "dyn01.walters.ch02.q02",
  "dyn01.walters.ch02.q03",
  "dyn01.walters.ch02.q04",
  "dyn01.walters.ch02.q05",
  "dyn01.walters.ch02.q06",
  "dyn01.walters.ch02.q07",
  "dyn01.walters.ch02.q08",
  "dyn01.walters.ch02.q09",
  "dyn01.walters.ch03.q01",
  "dyn01.walters.ch03.q02",
  "dyn01.walters.ch03.q03",
  "dyn01.walters.ch03.q04",
  "dyn01.walters.ch03.q05",
  "dyn01.walters.ch03.q06",
  "dyn01.walters.ch03.q07",
  "dyn01.walters.ch03.q08",
  "dyn01.walters.ch03.q09"
] });
