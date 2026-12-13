// Original bilingual chapter battles for bosch.
'use strict';
MA.challenge.registerTopic("ca08.bosch.ch04",[
  {
    "id": "ca08.bosch.ch04.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/12\\otimes_{\\mathbb Z}\\mathbb Z/8\\)의 구조는?",
    "why": "몫환과의 텐서곱은 \\(\\mathbb Z/(12,8)=\\mathbb Z/4\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z/4\\)",
      "\\(\\mathbb Z/8\\)",
      "\\(\\mathbb Z/12\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca08.bosch.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)가 체일 때 다음 중 \\(k[t]\\) 위 충실 평탄 대수는?",
    "why": "다항식 대수는 상수항을 직합인자로 갖는 자유 가군이다. 나머지는 평탄하지 않거나 \\(k[t]/(t)\\)를 소멸시킨다.",
    "choices": [
      "\\(k[t]/(t)\\)",
      "\\(k[t,t^{-1}]\\)",
      "\\(k[t,u]\\)",
      "\\(k(t)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca08.bosch.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k[t]\\), \\(M=A^2\\oplus A/(t^3)\\)이다. \\(M\\otimes_A A/(t^2)\\)의 \\(k\\)-차원은? 답은 정수로 입력하라.",
    "why": "자유 부분은 차원 4, 순환 부분은 차원 2이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ca08.bosch.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z\\)-가군의 단사 \\(3\\mathbb Z\\hookrightarrow\\mathbb Z\\)를 \\(\\mathbb F_3\\)으로 기저변환하면 어떤 사상이 되는가?",
    "why": "원천에서 \\(3\\)을 자유 생성원으로 택하면 포함 사상은 \\(3\\)을 곱하는 사상이다. \\(\\mathbb F_3\\)에서는 두 가군이 각각 1차원이고 사상은 0이다.",
    "choices": [
      "\\(\\mathbb F_3\\to\\mathbb F_3\\)인 영사상",
      "\\(\\mathbb F_3\\)의 항등사상",
      "\\(0\\to\\mathbb F_3\\)인 단사",
      "\\(\\mathbb F_3\\to 0\\)인 전사"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca08.bosch.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R\\)-대수 \\(B=\\mathbb R[x]/(x^2+1)\\)에 대해 \\(B\\otimes_{\\mathbb R}\\mathbb C\\)의 원시 멱등원 개수는? 답은 정수로 입력하라.",
    "why": "서로 다른 두 근에 중국인의 나머지 정리를 적용하면 \\(\\mathbb C\\times\\mathbb C\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca08.bosch.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A\\to B\\)가 충실 평탄하고 \\(f:M\\to N\\)이 가군 사상이다. \\(B\\otimes_A f\\)가 단사이면 반드시 성립하는 것은?",
    "why": "평탄성으로 핵의 텐서곱이 0이고 충실성으로 원래 핵도 0이다. 분할이나 전사는 보장되지 않는다.",
    "choices": [
      "f는 전사이다",
      "f는 분할 단사이다",
      "N은 자유 가군이다",
      "f는 단사이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca08.bosch.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[x,y]\\), \\(B=A_x\\times A_y\\)이다. 이 평탄 기저변환이 검출하지 못하는 비영 가군은?",
    "why": "\\(A/(x,y)\\)는 두 국소화에서 모두 0이다. 나머지는 적어도 한 국소화에서 살아남는다.",
    "choices": [
      "\\(A/(x)\\)",
      "\\(A/(x,y)\\)",
      "\\(A/(y)\\)",
      "\\(A\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca08.bosch.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)는 체, \\(A=k[t]\\), \\(B=A[u]/(u^3-t)\\)이다. 유한 생성 \\(A\\)-가군 \\(M\\)에 대해 \\(M\\otimes_A B\\cong B^4\\)이면 \\(M\\)의 최소 생성원 수는? 답은 정수로 입력하라.",
    "why": "B는 계수환 위 계수 3의 자유 가군이다. 충실 평탄 강하로 M은 유한 사영이고 PID 위 자유이다. 분수체에서 계수를 비교하면 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ca08.bosch.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A\\to B\\)가 충실 평탄이면 모든 유한 생성 \\(A\\)-가군 \\(M\\)에 대해 \\(B\\otimes_A M\\)이 자유라는 사실만으로 \\(M\\)이 자유임을 결론낼 수 있다.",
    "why": "반례: \\(A=\\mathbb Z[\\sqrt{-5}]\\)의 비주 아이디얼은 가역 가군이다. 유한한 주 열린 덮개에서 자명화하고 국소화들의 곱을 B로 택하면 충실 평탄이며 기저변환은 자유이지만 원래는 자유가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("bosch",4,["ca08.bosch.ch04"]);
MA.challenge.registerTopic("ca08.bosch.ch05",[
  {
    "id": "ca08.bosch.ch05.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/9,\\mathbb Z)\\)은?",
    "why": "곱하기 9인 길이 1 자유 분해에 Hom을 적용하면 여핵은 \\(\\mathbb Z/9\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/9\\)",
      "\\(\\mathbb Q/\\mathbb Z\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca08.bosch.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\operatorname{Tor}_1^{\\mathbb Z}(\\mathbb Z/6\\oplus\\mathbb Z/10,\\mathbb Z/15)\\)의 원소 수는? 답은 정수로 입력하라.",
    "why": "각 순환 부분의 Tor는 곱하기 6, 10의 핵으로 각각 원소 3개, 5개를 갖는다. 곱은 15이다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  },
  {
    "id": "ca08.bosch.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k[t]\\)에서 \\(\\operatorname{Tor}_2^A(A/(t),A/(t^4))\\)는?",
    "why": "첫 가군은 길이 1의 자유 분해를 가지므로 2차 Tor는 0이다.",
    "choices": [
      "\\(0\\)",
      "\\(k\\)",
      "\\(A/(t^4)\\)",
      "\\(A\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca08.bosch.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k[t]\\), \\(N=A/(t^5)\\)이다. \\(\\operatorname{Ext}^1_A(A/(t^2)\\oplus A,N)\\)의 \\(k\\)-차원은? 답은 정수로 입력하라.",
    "why": "첫 부분은 \\(N/t^2N\\)이고 자유 부분은 0이므로 차원 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca08.bosch.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z\\)-가군의 짧은 완전열 \\(0\\to\\mathbb Z\\to E\\to\\mathbb Z/3\\to0\\)이 분할된다면 \\(E\\)에 반드시 존재하는 것은?",
    "why": "분할이면 단면이 존재하므로 \\(\\mathbb Z/3\\)의 생성원이 \\(E\\)에서 정확히 위수 3인 원소로 올라간다.",
    "choices": [
      "위수 9인 원소",
      "위수 3인 원소",
      "서로 독립인 두 무한 위수 생성원",
      "위수 2인 원소"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca08.bosch.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위에서 \\(A=k[x,y]\\), \\(\\mathfrak m=(x,y)\\), \\(K=A/\\mathfrak m\\)이라 하자. \\(0\\to\\mathfrak m\\to A\\to K\\to0\\)을 이용하여 \\(\\operatorname{Tor}_1^A(K,K)\\)를 구하라.",
    "why": "\\(A\\)가 자유이므로 긴 완전열에서 \\(\\operatorname{Tor}_1^A(K,K)\\)는 \\(\\mathfrak m/\\mathfrak m^2\\to A/\\mathfrak m\\)의 핵이다. 이 사상은 0이고 \\(x,y\\)의 클래스가 원천의 기저다.",
    "choices": [
      "\\(0\\)",
      "\\(K\\)",
      "\\(A\\)",
      "\\(K^2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca08.bosch.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[x,y]\\), \\(K=A/(x,y)\\)이다. \\(\\operatorname{Ext}^1_A(K,A)\\)의 구조는?",
    "why": "자유 분해의 쌍대 복합체에서 중간 핵은 \\((x,y)\\) 벡터의 배수로 이루어져 앞 미분의 상과 같다. 따라서 0이다.",
    "choices": [
      "\\(0\\)",
      "\\(K\\)",
      "\\(A\\)",
      "\\(K^2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca08.bosch.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=k[t]/(t^6)\\), \\(M=A/(t^2)\\), \\(N=A/(t^5)\\)이다. \\(\\operatorname{Ext}^2_A(M,N)\\)의 \\(k\\)-차원은? 답은 정수로 입력하라.",
    "why": "자유 분해의 미분은 곱하기 \\(t^2,t^4\\)가 교대한다. 2차 Ext는 \\(\\ker(t^2:N\\to N)/t^4N\\)이다. 차원은 2-1=1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ca08.bosch.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 가환환 \\(A\\)와 가군 \\(M\\)에 대해 \\(\\operatorname{Tor}_1^A(M,M)=0\\)이면 M은 평탄하다.",
    "why": "반례: \\(A=k[x,y]\\), \\(M=(x,y)\\)이다. 분해 \\(0\\to A\\to A^2\\to M\\to0\\)의 첫 사상은 \\((-y,x)\\)이고 M과 텐서해도 단사이다. 그러나 원점에서 M은 계수 1이고 최소 생성원 2개이므로 유한 제시 평탄 가군일 수 없다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("bosch",5,["ca08.bosch.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca08.bosch.ch04.q01",
  "ca08.bosch.ch04.q02",
  "ca08.bosch.ch04.q03",
  "ca08.bosch.ch04.q04",
  "ca08.bosch.ch04.q05",
  "ca08.bosch.ch04.q06",
  "ca08.bosch.ch04.q07",
  "ca08.bosch.ch04.q08",
  "ca08.bosch.ch04.q09",
  "ca08.bosch.ch05.q01",
  "ca08.bosch.ch05.q02",
  "ca08.bosch.ch05.q03",
  "ca08.bosch.ch05.q04",
  "ca08.bosch.ch05.q05",
  "ca08.bosch.ch05.q06",
  "ca08.bosch.ch05.q07",
  "ca08.bosch.ch05.q08",
  "ca08.bosch.ch05.q09"
] });
