// Original bilingual chapter battles for conway-fa.
'use strict';
MA.challenge.registerTopic("fa11.conway.ch08",[
  {
    "id": "fa11.conway.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(a\\)가 C*-대수의 원소이고 \\(\\|a\\|=3\\)이면 \\(\\|a^*a\\|\\)는?",
    "why": "C* 항등식에 의해 9이다.",
    "choices": [
      "\\(3\\)",
      "\\(6\\)",
      "\\(9\\)",
      "\\(27\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa11.conway.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C([0,1])\\)에서 \\(f(t)=t(1-t)\\)의 스펙트럼은?",
    "why": "스펙트럼은 치역이며 최대값은 \\(1/4\\)이다.",
    "choices": [
      "\\([0,1]\\)",
      "\\([0,1/4]\\)",
      "\\(\\{0,1/4\\}\\)",
      "\\([1/4,1]\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa11.conway.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M_2(\\mathbb C)\\)에서 양의 원소는?",
    "why": "정답 행렬의 고윳값은 0과 2이다. 나머지는 음의 고윳값이 있거나 자기수반이 아니다.",
    "choices": [
      "\\(\\operatorname{diag}(1,-1)\\)",
      "\\(\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\)",
      "\\(-I\\)",
      "\\(\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fa11.conway.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb C^3\\)에 좌표별 연산과 최대 노름을 준다. \\(a=(2,-3,1)\\)일 때 \\(\\|(a+5\\cdot1)^{-1}\\|^{-1}\\)를 구하라. 답은 정수로 입력하라.",
    "why": "역원은 \\((1/7,1/2,1/6)\\)이므로 노름은 \\(1/2\\), 그 역수는 \\(2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "fa11.conway.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M_3(\\mathbb C)\\)의 사영 \\(p=\\operatorname{diag}(1,0,1)\\)에 대해 \\(\\operatorname{Tr}(I-2p)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "대각성분은 \\(-1,1,-1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "fa11.conway.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=C([0,1])\\), \\(I=\\{f:f(0)=f(1)=0\\}\\)이다. \\(A/I\\)에서 \\(f(t)=4t(1-t)+2t\\)의 잉여류 노름은?",
    "why": "끝점 평가가 몫을 \\(\\mathbb C^2\\)와 등거리 *-동형으로 식별한다. 끝점 값은 0, 2이다.",
    "choices": [
      "\\(0\\)",
      "\\(2\\)",
      "\\(9/4\\)",
      "\\(4\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa11.conway.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원을 가진 C*-대수에서 \\(v^*v=1\\)이지만 \\(vv^*\\ne1\\)이다. 반드시 성립하는 것은?",
    "why": "\\(p=1-vv^*\\)는 영이 아닌 사영이고 \\(pv=0\\)이다. 따라서 v는 가역도 정규도 아니다.",
    "choices": [
      "\\(v\\)는 가역이다.",
      "\\(v\\)는 정규이다.",
      "\\(1-vv^*\\)는 영이 아닌 사영이다.",
      "\\(\\|v\\|>1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa11.conway.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=M_2(\\mathbb C)\\oplus M_3(\\mathbb C)\\)에서 \\(a=(\\operatorname{diag}(1,0),\\operatorname{diag}(2,0,0))\\)가 생성하는 닫힌 양쪽 아이디얼의 복소 차원에서 \\(C^*(1,a)\\)의 복소 차원을 빼라. 답은 정수로 입력하라.",
    "why": "두 단순 성분에서 모두 영이 아니므로 아이디얼은 A 전체로 차원 13이다. 함수계산에 의해 세 스펙트럼 값 0,1,2는 차원 3을 준다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "fa11.conway.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 단위원 보존 *-준동형 \\(\\pi:A\\to B\\)와 자기수반 원소 \\(a\\)에 대해 \\(\\sigma_B(\\pi(a))=\\sigma_A(a)\\)이다.",
    "why": "첫 좌표 평가 \\(\\mathbb C^2\\to\\mathbb C\\)와 \\(a=(0,1)\\)에서 스펙트럼은 각각 \\(\\{0\\}\\)와 \\(\\{0,1\\}\\)이다. 단사성이 빠졌다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("conway-fa",8,["fa11.conway.ch08"]);
MA.challenge.registerTopic("fa11.conway.ch09",[
  {
    "id": "fa11.conway.ch09.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정규 연산자 \\(T\\)에 대해 반드시 성립하는 것은?",
    "why": "정규성은 \\(T^*T=TT^*\\)를 뜻하므로 두 노름의 제곱이 같다.",
    "choices": [
      "\\(\\|Tx\\|=\\|T^*x\\|\\)",
      "\\(T=T^*\\)",
      "\\(T^2=I\\)",
      "\\(\\sigma(T)\\subset\\mathbb R\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa11.conway.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Lebesgue 측도를 갖는 \\(L^2([0,1])\\)에서 \\(Tf=mf\\)라 하자. \\(m(0)=2i\\)이고 \\(0<t\\le1\\)이면 \\(m(t)=it\\)이다. \\(T\\)의 스펙트럼은?",
    "why": "한 점의 값은 본질적 치역에 영향을 주지 않는다. \\(it\\)의 본질적 치역은 \\(i[0,1]\\)이다.",
    "choices": [
      "\\(i[0,1]\\cup\\{2i\\}\\)",
      "\\([0,1]\\)",
      "\\(i[0,1]\\)",
      "\\(\\{i/2\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fa11.conway.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정규 행렬 \\(T\\)의 고윳값이 \\(2+i,-3, i\\)이면 \\(\\|T\\|\\)는?",
    "why": "정규 행렬의 노름은 고윳값 절댓값의 최대이다.",
    "choices": [
      "\\(\\sqrt5\\)",
      "\\(3\\)",
      "\\(4\\)",
      "\\(6\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fa11.conway.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(T=\\operatorname{diag}(1,i,-1,-i)\\)에 대해 \\(\\dim\\ker(T^2-I)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "제곱이 1인 고윳값은 1과 -1이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "fa11.conway.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(T\\)가 고윳값 \\(-2,1,4\\)를 갖는 자기수반 3차 행렬이다. \\(\\operatorname{Tr}(T|T|)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "함수 \\(t|t|\\)의 값의 합은 \\(-4+1+16=13\\)이다.",
    "written": {
      "type": "integer",
      "expected": "13"
    }
  },
  {
    "id": "fa11.conway.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(T\\)가 \\(L^2([0,1])\\)에서 \\(t\\)에 의한 곱셈 연산자이다. \\(T\\)의 치역에 대한 올바른 설명은?",
    "why": "핵은 영이고 자기수반이므로 치역은 조밀하다. 상수함수 1의 원상은 \\(1/t\\)여야 하나 제곱적분 가능하지 않아 전사가 아니며 치역은 닫히지 않는다.",
    "choices": [
      "영공간이다.",
      "닫힌 진부분공간이다.",
      "전체 공간이다.",
      "조밀한 비닫힌 진부분공간이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "fa11.conway.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유계 정규 연산자 \\(T\\)에 대해 \\(T^3=T\\)이다. 반드시 성립하는 것은?",
    "why": "스펙트럼 사상 정리에 의해 스펙트럼은 \\(\\{-1,0,1\\}\\)의 부분집합이다. 연속 함수계산으로 \\(T=T^*\\)이다.",
    "choices": [
      "\\(T=T^*\\)",
      "\\(T^2=I\\)",
      "\\(T\\ge0\\)",
      "\\(T=0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fa11.conway.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 정규직교기저 \\(e_1,e_2,e_3\\)를 갖는 \\(\\mathbb C^3\\)에서 \\(T=\\operatorname{diag}(-2,0,2)\\)라 하자. \\(M\\)은 \\(x=e_1+e_2\\)에 수직인 부분공간이고 \\(P_M\\)은 그 직교사영이다. \\(S=P_MT|_M\\)의 양의 스펙트럼 사영을 \\(Q\\)라 할 때 \\(\\operatorname{Tr}_M(S^2(2Q-I_M))\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(M\\)의 정규직교기저는 \\((e_1-e_2)/\\sqrt2,e_3\\)이다. 압축 \\(S\\)는 이 기저에서 대각성분이 \\(-1,2\\)이고 \\(2Q-I_M\\)은 대각성분이 \\(-1,1\\)이므로 대각합은 \\(-1+4=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "fa11.conway.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정규 연산자의 모든 닫힌 불변부분공간은 환원부분공간이다.",
    "why": "\\(\\ell^2(\\mathbb Z)\\) 위에서 양방향 이동 \\(Ue_n=e_{n+1}\\)은 유니터리이다. \\(n\\ge0\\)인 기저벡터의 닫힌 선형생성공간은 \\(U\\)에 불변이지만 \\(U^*e_0=e_{-1}\\)을 포함하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("conway-fa",9,["fa11.conway.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fa11.conway.ch08.q01",
  "fa11.conway.ch08.q02",
  "fa11.conway.ch08.q03",
  "fa11.conway.ch08.q04",
  "fa11.conway.ch08.q05",
  "fa11.conway.ch08.q06",
  "fa11.conway.ch08.q07",
  "fa11.conway.ch08.q08",
  "fa11.conway.ch08.q09",
  "fa11.conway.ch09.q01",
  "fa11.conway.ch09.q02",
  "fa11.conway.ch09.q03",
  "fa11.conway.ch09.q04",
  "fa11.conway.ch09.q05",
  "fa11.conway.ch09.q06",
  "fa11.conway.ch09.q07",
  "fa11.conway.ch09.q08",
  "fa11.conway.ch09.q09"
] });
