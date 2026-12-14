// Original bilingual chapter battles for megginson.
'use strict';
MA.challenge.registerTopic("fa10.megginson.ch02",[
  {
    "id": "fa10.megginson.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\ell^2\\)의 표준기저 \\(e_n\\)의 약극한은?",
    "why": "모든 \\(y\\in\\ell^2\\)에 대해 \\(y_n\\to0\\)이다.",
    "choices": [
      "0",
      "1",
      "\\(e_1\\)",
      "\\(e_2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa10.megginson.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C[0,1]^*\\)에서 \\(\\delta_{1/n}\\)의 약별 극한은?",
    "why": "모든 연속함수 f에 대해 \\(f(1/n)\\to f(0)\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\delta_0\\)",
      "\\(\\delta_1\\)",
      "\\(2\\delta_0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa10.megginson.ch02.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^3\\)에서 \\(x_n=(2+1/n,-3,4)\\)의 약극한에 함수 \\(f(x)=x_1+2x_2-x_3\\)를 적용한 값은? 답은 정수로 입력하라.",
    "why": "유한차원에서 약수렴과 노름수렴은 같으므로 \\(2-6-4=-8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-8"
    }
  },
  {
    "id": "fa10.megginson.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\ell^1=(c_0)^*\\)에서 \\(a_n=3e_1-5e_{n+1}\\)의 약별 극한의 노름은? 답은 정수로 입력하라.",
    "why": "모든 \\(x\\in c_0\\)에 대해 \\(3x_1-5x_{n+1}\\to3x_1\\)이므로 극한은 \\(3e_1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "fa10.megginson.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\ell^1\\)의 표준기저는 약하게 0으로 수렴한다.",
    "why": "상수 1 수열이 정의하는 유계 선형함수는 모든 기저벡터에서 1이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa10.megginson.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(c_0\\)에서 \\(s_n=\\sum_{k=1}^n e_k\\)의 성질은?",
    "why": "쌍대공간은 \\(\\ell^1\\)이므로 모든 쌍대값은 수렴하지만 좌표별 극한인 상수 1 수열은 \\(c_0\\)에 없다.",
    "choices": [
      "약 Cauchy이지만 약수렴하지 않는다.",
      "약수렴한다.",
      "약 Cauchy가 아니다.",
      "노름에 대해 Cauchy이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "fa10.megginson.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\ell^2\\)에서 단위구면의 약위상 폐포는?",
    "why": "닫힌 단위공은 약닫힘이다. 내부의 x에 대해 x에 직교하는 정규직교열 \\(v_n\\)을 택하면 \\(x+\\sqrt{1-\\|x\\|^2}v_n\\)이 구면에서 x로 약수렴한다.",
    "choices": [
      "단위구면",
      "열린 단위공",
      "닫힌 단위공",
      "전체 공간"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa10.megginson.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "처음 \\(n\\)개 항이 0이고 나머지가 1인 수열 \\(u_n\\)을 \\(\\ell^\\infty=(\\ell^1)^*\\)의 원소로 본다. 옳은 설명은?",
    "why": "\\(\\ell^1\\)과의 쌍대값은 0으로 가지만 수렴수열 공간의 극한 함수는 Hahn–Banach로 확장되며 모든 \\(u_n\\)에서 1이다. 좌표함수 때문에 다른 약극한도 불가능하다.",
    "choices": [
      "0으로 약수렴한다.",
      "0으로 약별수렴하지만 약수렴하지 않는다.",
      "0으로 노름수렴한다.",
      "약별수렴하지 않는다."
    ],
    "answerIndex": 1
  },
  {
    "id": "fa10.megginson.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 \\(\\ell^2\\)에서 \\(x_n\\rightharpoonup x\\), \\(\\|x_n\\|=5\\), \\(\\|x\\|=3\\)이다. \\(\\lim_n\\|2x_n-x\\|^2\\)를 구하라. 답은 정수로 입력하라.",
    "why": "약수렴으로 \\(\\langle x_n,x\\rangle\\to9\\). 제곱노름을 전개하면 \\(100-36+9=73\\)이다.",
    "written": {
      "type": "integer",
      "expected": "73"
    }
  }
]);
MA.challenge.assignTopics("megginson",2,["fa10.megginson.ch02"]);
MA.challenge.registerTopic("fa10.megginson.ch03",[
  {
    "id": "fa10.megginson.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\ell^2\\)에서 \\(Te_n=(-1)^n e_n\\)인 대각연산자의 노름은?",
    "why": "모든 벡터의 노름을 보존한다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa10.megginson.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C[0,1]\\)에 sup 노름을 주고 \\(Tf(x)=\\int_0^x f(t)dt\\)라 하자. 연산자 노름은?",
    "why": "적분 부등식으로 상계 1, 상수함수 1로 달성한다.",
    "choices": [
      "0",
      "2",
      "1",
      "3"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa10.megginson.ch03.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(T:\\mathbb R^4\\to\\mathbb R^2\\), \\(T(a,b,c,d)=(a+b,c-d)\\)의 핵 차원은? 답은 정수로 입력하라.",
    "why": "전사이므로 계수-퇴화차원 정리에 의해 \\(4-2=2\\).",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "fa10.megginson.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb R^2\\)에 최대노름을 주고 \\(T(x,y)=(2x-3y,x+y)\\)라 하자. 연산자 노름은? 답은 정수로 입력하라.",
    "why": "최대 절댓값 행합은 5이며 \\((1,-1)\\)에서 달성된다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "fa10.megginson.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "다항식 공간에 \\([0,1]\\) 위 sup 노름을 주면 미분 연산자는 유계이다.",
    "why": "\\(x^n\\)의 노름은 1이고 도함수의 노름은 n이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa10.megginson.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\ell^2\\)에서 \\(Tx=(x_n/n)_n\\)이라 하자. 옳은 설명은?",
    "why": "유한지지 수열은 치역에 있지만 \\((1/n)_n\\)은 원상이 상수 1이어야 하므로 치역에 없다.",
    "choices": [
      "\\(T\\)의 치역은 전체 공간이다.",
      "\\(T\\)의 치역은 조밀하지만 닫혀 있지 않다.",
      "\\(T\\)의 핵은 무한차원이다.",
      "\\(T\\)는 비유계이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "fa10.megginson.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 지지 수열의 공간 \\(c_{00}\\)에 상한 노름을 주고 \\(T_nx=nx_n\\)이라 하자. 옳은 설명은?",
    "why": "각 x는 유한지지이므로 점별 유계이나 \\(\\|T_n\\|=n\\)이다. 공간의 불완비성 때문에 균등유계성 정리를 적용할 수 없다.",
    "choices": [
      "점별 유계이고 연산자 노름이 균등유계이다.",
      "점별 유계가 아니다.",
      "각 연산자가 비유계이다.",
      "점별 유계이지만 연산자 노름이 균등유계가 아니다."
    ],
    "answerIndex": 3
  },
  {
    "id": "fa10.megginson.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\ell^2\\)의 오른쪽 이동 \\(S\\)와 왼쪽 이동 \\(L\\)에 대한 설명으로 옳은 것은?",
    "why": "\\(LS\\)는 모든 좌표를 복원하지만 \\(SL\\)은 첫 좌표를 지운다. 차이는 첫 좌표로의 사영이다.",
    "choices": [
      "\\(SL=I\\)이다.",
      "\\(LS=I\\)이고 \\(I-SL\\)의 계수(rank)는 1이다.",
      "두 연산자는 서로 역연산자이다.",
      "\\(S\\)는 전사이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "fa10.megginson.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\ell^2\\)에서 \\(P_n\\)을 처음 n개 좌표로의 직교사영이라 하자. \\(A_n=5I-7P_n\\)이고 A는 강연산자 극한이다. \\(\\lim_n\\|A_n\\|^2-\\|A\\|^2\\)는? 답은 정수로 입력하라.",
    "why": "\\(P_nx\\to x\\)이므로 \\(A=-2I\\). 두 직교 부분공간에서 배율은 -2와 5이므로 \\(\\|A_n\\|=5\\). 따라서 \\(25-4=21\\).",
    "written": {
      "type": "integer",
      "expected": "21"
    }
  }
]);
MA.challenge.assignTopics("megginson",3,["fa10.megginson.ch03"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fa10.megginson.ch02.q01",
  "fa10.megginson.ch02.q02",
  "fa10.megginson.ch02.q03",
  "fa10.megginson.ch02.q04",
  "fa10.megginson.ch02.q05",
  "fa10.megginson.ch02.q06",
  "fa10.megginson.ch02.q07",
  "fa10.megginson.ch02.q08",
  "fa10.megginson.ch02.q09",
  "fa10.megginson.ch03.q01",
  "fa10.megginson.ch03.q02",
  "fa10.megginson.ch03.q03",
  "fa10.megginson.ch03.q04",
  "fa10.megginson.ch03.q05",
  "fa10.megginson.ch03.q06",
  "fa10.megginson.ch03.q07",
  "fa10.megginson.ch03.q08",
  "fa10.megginson.ch03.q09"
] });
