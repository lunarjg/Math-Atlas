// Original bilingual chapter battles for cartan-eilenberg.
'use strict';
MA.challenge.registerTopic("ha19.cartan.ch13",[
  {
    "id": "ha19.cartan.ch13.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위의 4차원 아벨 Lie 대수의 자명 계수 2차 호몰로지 차원은?",
    "why": "모든 미분이 0이므로 \\(\\dim H_2=\\binom42=6\\).",
    "choices": [
      "4",
      "5",
      "6",
      "8"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha19.cartan.ch13.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 Lie 대수의 기저 \\(x,y,z\\)에서 유일한 비영 기본 괄호가 \\([x,y]=z\\)일 때 자명 계수 \\(H_1\\)의 차원은?",
    "why": "교환자 부분대수는 \\(\\mathbb Cz\\)이고 \\(H_1\\)은 아벨화이다.",
    "choices": [
      "1",
      "2",
      "3",
      "0"
    ],
    "answerIndex": 1
  },
  {
    "id": "ha19.cartan.ch13.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 Lie 대수 \\(\\mathfrak g=\\mathbb Cx\\)의 1차원 가군에서 \\(x\\)가 3배로 작용한다. \\(\\dim H_0(\\mathfrak g,M)\\)은?",
    "why": "\\(H_0=M/\\mathfrak gM=0\\)이다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha19.cartan.ch13.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "7차원 Lie 대수의 자명 계수 Chevalley–Eilenberg 3차 사슬 공간의 차원을 구하라. 답은 정수로 입력하라.",
    "why": "외대수의 차원은 \\(\\binom73=35\\)이다.",
    "written": {
      "type": "integer",
      "expected": "35"
    }
  },
  {
    "id": "ha19.cartan.ch13.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 Lie 대수의 자명 계수 \\(H_1=0\\)이면 그 Lie 대수는 완전하다(perfect).",
    "why": "\\(H_1=\\mathfrak g/[\\mathfrak g,\\mathfrak g]\\)이므로 참이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha19.cartan.ch13.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathfrak g=\\mathfrak{sl}_2(\\mathbb C)\\)의 표준 기저를 \\(e,f,h\\)라 하자. 자명 계수에서 \\(H_3(\\mathfrak g;\\mathbb C)\\)를 생성하는 비영 류는?",
    "why": "\\([e,f]=h\\)에서 오는 항은 \\(h\\wedge h=0\\)이다. \\([h,e]=2e\\), \\([h,f]=-2f\\)에서 오는 항은 서로 상쇄된다. 4차 사슬이 없으므로 3차 생성원은 경계가 아니다.",
    "choices": [
      "\\([e]\\)",
      "\\([e\\wedge f]\\)",
      "\\([f\\wedge h]\\)",
      "\\([e\\wedge f\\wedge h]\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha19.cartan.ch13.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 2차원 Lie 대수 \\([x,y]=y\\)의 1차원 가군 \\(M_\\lambda\\)에서 \\(x\\)는 \\(\\lambda\\), \\(y\\)는 0으로 작용한다. \\(H^2(\\mathfrak g,M_\\lambda)\\ne0\\)인 값은?",
    "why": "1차 코사슬 \\(f\\)의 미분은 \\((df)(x,y)=(\\lambda-1)f(y)\\)이므로 정확히 1에서 상이 0이다.",
    "choices": [
      "-1",
      "0",
      "1",
      "2"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha19.cartan.ch13.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 Lie 대수 \\(\\mathfrak g=\\mathfrak h_3\\oplus\\mathbb C^2\\)에서 \\(\\mathfrak h_3\\)는 3차원 Heisenberg 대수이다. 자명 계수 \\(H_2(\\mathfrak g,\\mathbb C)\\)의 차원을 구하라. 답은 정수로 입력하라.",
    "why": "Heisenberg 대수의 1, 2차 Betti 수는 각각 2, 2이다. Künneth 공식으로 \\(2+2\\cdot2+1=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "ha19.cartan.ch13.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 Lie 대수 \\(\\mathfrak g=\\mathbb Cx\\ltimes V\\)에서 \\(V\\)는 4차원 아벨 대수이고 \\(\\operatorname{ad}x|_V\\)의 고유값은 \\(1,2,-1,-2\\)이며 대각화 가능하다. 자명 계수 \\(\\dim H_3-\\dim H_2\\)를 구하라. 답은 정수로 입력하라.",
    "why": "외대수에서 무게 0인 부분의 차원은 1, 2, 3차에서 각각 0, 2, 0이다. 사슬을 \\(\\Lambda^j V\\)와 \\(x\\wedge\\Lambda^{j-1}V\\)로 나누면 미분은 후자에서 무게 작용이다. 따라서 두 Betti 수는 모두 2이고 차는 0이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  }
]);
MA.challenge.assignTopics("cartan-eilenberg",13,["ha19.cartan.ch13"]);
MA.challenge.registerTopic("ha19.cartan.ch14",[
  {
    "id": "ha19.cartan.ch14.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "아벨군의 확대 \\(0\\to\\mathbb Z/4\\to E\\to\\mathbb Z/3\\to0\\)에 대해 반드시 성립하는 것은?",
    "why": "몫 생성원의 올림 \\(v\\)에 대해 \\(3v\\)는 핵에 속한다. 핵에서 3의 곱셈이 가역이므로 올림에서 핵의 원소를 빼서 3배가 0인 올림을 얻는다. 이는 단면을 정의한다.",
    "choices": [
      "분할되지 않는다.",
      "항상 분할된다.",
      "가운데 군은 위수 7이다.",
      "가운데 군은 비가환이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ha19.cartan.ch14.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가군의 짧은 완전열 \\(0\\to A\\to E\\to P\\to0\\)에서 \\(P\\)가 사영 가군이다. 대응하는 확대류는?",
    "why": "사영성으로 항등 사상이 올려지므로 완전열이 분할되고 확대류는 0이다.",
    "choices": [
      "항상 영류",
      "항상 비영류",
      "정확히 위수 2인 류",
      "무한 위수인 류"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha19.cartan.ch14.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(0\\to\\mathbb Z\\xrightarrow{\\times5}\\mathbb Z\\to\\mathbb Z/5\\to0\\)의 확대류의 가법 위수는?",
    "why": "이 류는 \\(\\operatorname{Ext}^1(\\mathbb Z/5,\\mathbb Z)\\cong\\mathbb Z/5\\)의 비영류이다. 중간항에 5-비틀림이 없어 분할되지 않는다.",
    "choices": [
      "1",
      "2",
      "4",
      "5"
    ],
    "answerIndex": 3
  },
  {
    "id": "ha19.cartan.ch14.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/8\\oplus\\mathbb Z/9,\\mathbb Z)\\)의 원소 수를 구하라. 답은 정수로 입력하라.",
    "why": "유한 직합에 대한 가법성으로 \\(8\\cdot9=72\\)이다.",
    "written": {
      "type": "integer",
      "expected": "72"
    }
  },
  {
    "id": "ha19.cartan.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 가군의 분할 확대는 대응하는 \\(\\operatorname{Ext}^1\\)의 영류를 나타낸다.",
    "why": "영류는 표준 분할 완전열의 동치류이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha19.cartan.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/12,\\mathbb Z)\\)에서 8에 대응하는 확대를 계수 사상 \\(\\mathbb Z\\xrightarrow{\\times3}\\mathbb Z\\)으로 밀어낸다. 새 확대류의 위수는?",
    "why": "계수에 대한 공변성으로 새 류는 \\(24\\equiv0\\pmod{12}\\)이며 영류의 위수는 1이다.",
    "choices": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answerIndex": 0
  },
  {
    "id": "ha19.cartan.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\operatorname{Ext}^1_{\\mathbb Z}(\\mathbb Z/6,\\mathbb Z)\\)의 류 2를 \\(f:\\mathbb Z/9\\to\\mathbb Z/6, f(1)=2\\)로 당겨온다. 표준 분해에서 새 류는?",
    "why": "0차 올림은 2배, 1차 올림은 \\(9\\cdot2/6=3\\)배이다. 따라서 새 류는 6 mod 9이다.",
    "choices": [
      "2",
      "4",
      "6",
      "8"
    ],
    "answerIndex": 2
  },
  {
    "id": "ha19.cartan.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb C[t]/(t^3)\\), \\(S=R/(t)\\), \\(N=R/(t^2)\\)이다. \\(\\dim_{\\mathbb C}\\operatorname{Ext}^2_R(S,N)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "자유 분해의 미분은 \\(t,t^2,t,\\ldots\\)이다. Hom 적용 후 2차 코호몰로지는 \\(\\ker(t:N\\to N)/t^2N\\)이며 차원은 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ha19.cartan.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "아벨 군 확대 \\(0\\to\\mathbb Z/10\\to E\\to\\mathbb Z/10\\to0\\)를 양 끝의 항등 사상을 보존하는 동치로 분류한다. 중간항 \\(E\\)가 순환군인 확대류의 수에서 비순환군인 확대류의 수를 빼라. 답은 정수로 입력하라.",
    "why": "류 \\(a\\in\\mathbb Z/10\\)의 중간항은 관계 \\(10u=0,10v=au\\)를 갖는다. Smith 표준형의 첫 불변인자는 \\(\\gcd(10,a)\\)이므로 순환군인 류는 1,3,7,9의 네 개이다. 차는 \\(4-6=-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  }
]);
MA.challenge.assignTopics("cartan-eilenberg",14,["ha19.cartan.ch14"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ha19.cartan.ch13.q01",
  "ha19.cartan.ch13.q02",
  "ha19.cartan.ch13.q03",
  "ha19.cartan.ch13.q04",
  "ha19.cartan.ch13.q05",
  "ha19.cartan.ch13.q06",
  "ha19.cartan.ch13.q07",
  "ha19.cartan.ch13.q08",
  "ha19.cartan.ch13.q09",
  "ha19.cartan.ch14.q01",
  "ha19.cartan.ch14.q02",
  "ha19.cartan.ch14.q03",
  "ha19.cartan.ch14.q04",
  "ha19.cartan.ch14.q05",
  "ha19.cartan.ch14.q06",
  "ha19.cartan.ch14.q07",
  "ha19.cartan.ch14.q08",
  "ha19.cartan.ch14.q09"
] });
