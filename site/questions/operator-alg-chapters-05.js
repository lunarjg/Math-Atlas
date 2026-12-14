// Original bilingual chapter battles for conway-cot.
'use strict';
MA.challenge.registerTopic("oa05.conway.ch05",[
  {
    "id": "oa05.conway.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "C* 대수의 영이 아닌 멱등원 \\(e\\)에 대해, 노름의 곱셈 부등식으로 바로 얻는 최선의 보편적 하한은?",
    "why": "\\(e^2=e\\)이므로 \\(0<\\|e\\|\\le\\|e\\|^2\\)이다. \\(\\|e\\|\\)로 나누면 하한이 나오고, 영이 아닌 직교사영에서 등호가 성립한다.",
    "choices": [
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa05.conway.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M_3(\\mathbb C)\\)의 비영 진양측 아이디얼은 몇 개인가?",
    "why": "비영 원소의 비영 성분을 행렬단위로 추출하면 모든 행렬단위를 얻는다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 0
  },
  {
    "id": "oa05.conway.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원 C* 대수의 양의 원소 \\(a\\)에 대해 반드시 성립하는 것은?",
    "why": "양의 제곱근은 연속 함수계산으로 유일하게 존재한다.",
    "choices": [
      "\\(a\\)는 가역이다.",
      "\\(a\\)는 사영이다.",
      "\\(a\\)는 유일한 양의 제곱근을 갖는다.",
      "\\(a\\)의 스펙트럼은 유한하다."
    ],
    "answerIndex": 2
  },
  {
    "id": "oa05.conway.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(a=\\operatorname{diag}(-3,1,2)\\)일 때 \\(\\|a^*a\\|\\)를 구하라. 답은 정수로 입력하라.",
    "why": "대각 성분은 9, 1, 4이므로 최댓값은 9이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "oa05.conway.ch05.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 단위원 *-준동형은 양의 원소를 양의 원소로 보낸다.",
    "why": "\\(a=b^*b\\)이면 상도 같은 형태이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "oa05.conway.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=C([0,1])\\)에서 \\(f(t)=t(1-t)\\)가 생성하는 닫힌 아이디얼에 속하는 함수는?",
    "why": "닫힌 아이디얼은 두 끝점에서 사라지는 함수 전체이다. 실제로 그런 g는 \\(gf/(f+\\varepsilon)\\)로 균등근사된다.",
    "choices": [
      "\\(1\\)",
      "\\(t\\)",
      "\\(1-t\\)",
      "\\(\\sqrt{t(1-t)}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "oa05.conway.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S\\)가 무한차원 단측 이동 연산자일 때 Calkin 대수에서 그 상은 무엇인가?",
    "why": "\\(S^*S=I\\)이고 \\(SS^*=I-P\\)이며 P는 계수 1 사영이다. 따라서 상은 유니터리이다. 또한 \\(S-S^*\\)는 표준기저에서 노름이 0으로 가지 않아 콤팩트하지 않으므로 상은 자기수반이 아니다.",
    "choices": [
      "자기수반 유니터리",
      "자기수반이 아닌 유니터리",
      "유니터리가 아닌 등거리원소",
      "영원소"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa05.conway.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=M_2(\\mathbb C)\\oplus M_3(\\mathbb C)\\)에서 \\(a=(E_{12},0)\\)가 생성하는 닫힌 양측 아이디얼로 나눈 몫의 복소 차원은? 답은 정수로 입력하라.",
    "why": "첫 성분의 단순성으로 아이디얼은 첫 성분 전체이고 몫은 두 번째 성분이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "oa05.conway.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(p,q\\)가 각각 계수 2, 3인 \\(M_5(\\mathbb C)\\)의 사영이고 \\(pq=0\\)이다. \\(a=2p-q\\)가 생성하는 비단위원 *-대수의 복소 차원은? 답은 정수로 입력하라.",
    "why": "\\(a^2=4p+q\\)이므로 \\(p=(a^2+a)/6\\), \\(q=(a^2-2a)/3\\)이다. 두 독립 사영의 선형생성공간은 곱에 닫혀 있다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("conway-cot",5,["oa05.conway.ch05"]);
MA.challenge.registerTopic("oa05.conway.ch08",[
  {
    "id": "oa05.conway.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연산자 대수 \\(A\\)의 반사성을 나타내는 등식은?",
    "why": "정의상 모든 공통 불변부분공간을 보존하는 연산자 전체와 일치해야 한다.",
    "choices": [
      "\\(A=A^*\\)",
      "\\(A=A^{\\prime}\\)",
      "\\(A=\\operatorname{AlgLat}A\\)",
      "\\(A=B(H)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "oa05.conway.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 힐베르트 공간에서 자기수반 연산자의 닫힌 불변부분공간은 반드시 무엇인가?",
    "why": "자기수반성으로 직교여공간도 불변이다.",
    "choices": [
      "환원부분공간",
      "고유공간",
      "1차원 공간",
      "유한 여차원 공간"
    ],
    "answerIndex": 0
  },
  {
    "id": "oa05.conway.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb C^2\\)에서 모든 상삼각행렬의 공통 불변 직선은?",
    "why": "대각행렬 때문에 좌표축이어야 하고 E12는 두 번째 축을 보존하지 않는다.",
    "choices": [
      "\\(\\mathbb Ce_2\\)",
      "\\(\\mathbb Ce_1\\)",
      "\\(\\mathbb C(e_1+e_2)\\)",
      "\\(\\mathbb C(e_1-e_2)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa05.conway.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb C^4\\)의 표준기저 각 직선을 보존하는 연산자 대수의 복소 차원은? 답은 정수로 입력하라.",
    "why": "각 열은 해당 좌표축에 속하므로 대각행렬 전체이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "oa05.conway.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "반사적 연산자 대수는 약연산자 위상에서 닫혀 있다.",
    "why": "각 닫힌 부분공간 M의 보존 조건은 \\(\\langle Tx,y\\rangle=0\\) (x는 M, y는 직교여공간)들의 교집합이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "oa05.conway.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(J=E_{12}+E_{23}\\)이고 \\(A=\\operatorname{span}(I,J,J^2)\\)이다. \\(\\operatorname{AlgLat}A\\)는?",
    "why": "단일 Jordan 블록의 불변부분공간은 초기 좌표 깃발뿐이다. 최대 비영 좌표가 k인 벡터의 반복 J 작용이 첫 k개 좌표를 생성한다. 따라서 깃발 보존 대수는 상삼각행렬 전체이다.",
    "choices": [
      "\\(A\\)",
      "대각행렬 전체",
      "\\(M_3(\\mathbb C)\\)",
      "상삼각행렬 전체"
    ],
    "answerIndex": 3
  },
  {
    "id": "oa05.conway.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\{\\operatorname{diag}(B,B):B\\in M_2(\\mathbb C)\\}\\)이다. 반사성을 증명하기에 충분한 공통 불변부분공간 모음은?",
    "why": "두 좌표 블록은 블록 대각성을 강제하고 대각 그래프는 두 블록이 같도록 강제한다. 다른 선택지는 이 조건을 모두 강제하지 못한다.",
    "choices": [
      "첫 블록만",
      "두 좌표 블록만",
      "두 좌표 블록과 \\(\\{(x,x):x\\in\\mathbb C^2\\}\\)",
      "\\(\\{(x,x):x\\in\\mathbb C^2\\}\\)만"
    ],
    "answerIndex": 2
  },
  {
    "id": "oa05.conway.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb C^5=U\\oplus V\\)이고 차원은 각각 2, 3이다. U를 보존하는 모든 연산자 대수의 복소 차원에서 U와 V를 모두 보존하는 대수의 복소 차원을 빼라. 답은 정수로 입력하라.",
    "why": "차이는 V에서 U로 가는 자유 블록의 차원 \\(2\\cdot3=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "oa05.conway.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\operatorname{span}(I,E_{13})\\subset M_3(\\mathbb C)\\)라 하자. \\(\\operatorname{AlgLat}A\\)의 복소 차원을 구하여라. 답은 정수로 입력하라.",
    "why": "\\(\\ker E_{13}=\\operatorname{span}(e_1,e_2)\\) 안의 모든 직선이 불변이므로 반사적 폐포의 연산자는 이 평면에서 스칼라 \\(a\\)로 작용한다. 불변평면 \\(\\operatorname{span}(e_1,e_3)\\)에 의해 \\(e_3\\)의 상은 \\(b e_3+c e_1\\)이다. 불변평면 \\(\\operatorname{span}(e_1,e_3+e_2)\\)을 보존하려면 \\(b=a\\)여야 한다. 따라서 반사적 폐포는 \\(A\\)이고 차원은 \\(2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("conway-cot",8,["oa05.conway.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "oa05.conway.ch05.q01",
  "oa05.conway.ch05.q02",
  "oa05.conway.ch05.q03",
  "oa05.conway.ch05.q04",
  "oa05.conway.ch05.q05",
  "oa05.conway.ch05.q06",
  "oa05.conway.ch05.q07",
  "oa05.conway.ch05.q08",
  "oa05.conway.ch05.q09",
  "oa05.conway.ch08.q01",
  "oa05.conway.ch08.q02",
  "oa05.conway.ch08.q03",
  "oa05.conway.ch08.q04",
  "oa05.conway.ch08.q05",
  "oa05.conway.ch08.q06",
  "oa05.conway.ch08.q07",
  "oa05.conway.ch08.q08",
  "oa05.conway.ch08.q09"
] });
