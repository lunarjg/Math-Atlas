// Original bilingual chapter battles for murphy-cstar.
'use strict';
MA.challenge.registerTopic("oa03.murphy.ch06",[
  {
    "id": "oa03.murphy.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소 C*-대수 \\(M_2\\otimes_{\\min}M_5\\)와 동형인 것은?",
    "why": "행렬 단위의 텐서곱은 크기 10의 행렬 단위를 이룬다.",
    "choices": [
      "\\(M_7\\)",
      "\\(M_2\\oplus M_5\\)",
      "\\(M_{10}\\)",
      "\\(M_{25}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "oa03.murphy.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 C*-대수의 직접계에서 모든 연결 사상이 단사 *-준동형이다. 극한으로 가는 표준 사상의 성질은?",
    "why": "단사 *-준동형은 등거리이고 극한 노름은 이를 보존한다.",
    "choices": [
      "항상 전사",
      "등거리",
      "항상 영사상",
      "항상 유한 계수"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa03.murphy.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "비어 있지 않은 콤팩트 Hausdorff 공간 \\(X,Y\\)에 대해 \\(C(X)\\otimes_{\\min} C(Y)\\)는 무엇인가?",
    "why": "곱공간의 분리변수 함수들의 선형생성공간은 Stone–Weierstrass 정리에 의해 조밀하다.",
    "choices": [
      "\\(C(X\\times Y)\\)",
      "항상 영대수",
      "항상 무한차원 비가환 대수",
      "항상 단순 무한차원 대수"
    ],
    "answerIndex": 0
  },
  {
    "id": "oa03.murphy.ch06.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\((M_3\\oplus M_4)\\otimes_{\\min}M_2\\)의 복소 벡터공간 차원은? 답은 정수로 입력하라.",
    "why": "차원은 \\((9+16)4=100\\)이다.",
    "written": {
      "type": "integer",
      "expected": "100"
    }
  },
  {
    "id": "oa03.murphy.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 복소 C*-대수 \\(A,B\\)에 대해 \\(A\\odot B\\)의 최소 및 최대 C*-텐서 노름은 일치한다.",
    "why": "비핵적 C*-대수의 정의적 특성에 의해 어떤 상대 대수와는 두 노름이 다르다. 예를 들어 자유군 두 생성원의 축소 군 C*-대수는 비핵적이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa03.murphy.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A_n=\\mathbb C^2\\)이고 모든 연결 사상이 \\((a,b)\\mapsto(a,a)\\)인 직접계의 C*-극한은?",
    "why": "두 번째 좌표만 가진 원소는 다음 단계에서 사라지고 첫 좌표는 그대로 보존된다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb C^2\\)",
      "\\(C([0,1])\\)",
      "\\(\\mathbb C\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "oa03.murphy.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "복소 C*-대수 \\(A\\)가 핵적이고 \\(B\\)는 임의의 복소 C*-대수이다. 대수적 텐서곱 위의 항등사상에서 유도되는 표준 사상은?",
    "why": "핵성에 의해 최소 및 최대 노름이 같으므로 최대 완비화에서 최소 완비화로 가는 사상은 동형이다.",
    "choices": [
      "최대에서 최소로 가는 *-동형",
      "최대에서 최소로 가는 비단사 사상",
      "최소에서 최대 방향만 존재",
      "두 완비화가 모두 영대수"
    ],
    "answerIndex": 0
  },
  {
    "id": "oa03.murphy.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=M_2\\oplus M_3\\), \\(B=M_5\\oplus M_2\\)를 복소 행렬 대수로 두자. \\(q:B\\to M_5\\)는 첫 좌표 사영이다. 최소 텐서곱에 대한 \\(\\operatorname{id}_A\\otimes q\\)의 핵의 복소 차원은? 답은 정수로 입력하라.",
    "why": "텐서곱은 직합에 대해 분배되고, 이 사상은 둘째 좌표에 해당하는 \\(A\\otimes_{\\min}M_2\\)를 죽인다. 핵의 복소 차원은 \\((2^2+3^2)\\cdot2^2=52\\)이다.",
    "written": {
      "type": "integer",
      "expected": "52"
    }
  },
  {
    "id": "oa03.murphy.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 행렬 대수는 복소수 위에 있다. \\(A_n=M_{2^n}\\oplus M_{2^n}\\)의 연결사상을 \\((a,b)\\mapsto(\\operatorname{diag}(a,b),\\operatorname{diag}(b,0))\\)로 둔다. 1단계에서 \\(p\\)는 첫 블록에서만, \\(q\\)는 둘째 블록에서만 랭크가 1인 사영이다. 두 사영의 5단계 상을 각각 \\(p_5,q_5\\)라 할 때 \\(\\dim_{\\mathbb C}(q_5A_5q_5)-\\dim_{\\mathbb C}(p_5A_5p_5)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "랭크 벡터는 한 단계마다 \\((r,s)\\mapsto(r+s,s)\\)로 변한다. 4회 뒤 두 벡터는 각각 \\((1,0)\\)와 \\((4,1)\\)이고, 모서리 대수의 복소 차원은 각각 \\(1\\)과 \\(4^2+1=17\\)이므로 차이는 16이다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  }
]);
MA.challenge.assignTopics("murphy-cstar",6,["oa03.murphy.ch06"]);
MA.challenge.registerTopic("oa03.murphy.ch07",[
  {
    "id": "oa03.murphy.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(M_m(M_8(\\mathbb C))\\)의 사영으로 랭크 17인 \\(K_0(M_8(\\mathbb C))\\)의 류를 나타내려면 최소 양의 정수 \\(m\\)은?",
    "why": "\\(M_m(M_8(\\mathbb C))\\cong M_{8m}(\\mathbb C)\\)이므로 \\(8m\\ge17\\)인 최소 정수는 3이다.",
    "choices": [
      "\\(1\\)",
      "\\(2\\)",
      "\\(3\\)",
      "\\(8\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "oa03.murphy.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M_6(\\mathbb C)\\)의 두 사영이 안정 Murray–von Neumann 동치일 필요충분조건은?",
    "why": "복소 행렬 사영의 동치는 계수로 분류되며 영 블록 안정화도 계수를 보존한다.",
    "choices": [
      "대각 성분이 모두 같음",
      "계수가 같음",
      "곱이 영임",
      "서로 가환함"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa03.murphy.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(K_1(C(S^1))\\)에서 단위원 함수 \\(u(z)=z^{-3}\\)의 클래스는 감김수 관례로 무엇인가?",
    "why": "역방향으로 세 번 감기므로 감김수는 -3이다.",
    "choices": [
      "-3",
      "3",
      "0",
      "1"
    ],
    "answerIndex": 0
  },
  {
    "id": "oa03.murphy.ch07.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(K_0(\\mathbb C\\oplus M_2\\oplus M_7)\\)의 자유 아벨 군 계수는? 답은 정수로 입력하라.",
    "why": "각 행렬 블록은 정수군 하나를 기여한다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "oa03.murphy.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 단위원 있는 복소 C*-대수에서 \\([1_A]\\ne0\\) in \\(K_0(A)\\)이다.",
    "why": "Cuntz 대수 \\(\\mathcal O_2\\)는 단위원이 있지만 \\(K_0=0\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa03.murphy.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원 보존 포함 \\(M_2\\oplus M_3\\to M_7\\oplus M_8\\)의 중복도 행렬이 \\(\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}\\)이다. 최소 사영 기저에서 유도된 \\(K_0\\) 사상의 여핵은?",
    "why": "행렬식은 3이고 원소들의 최대공약수는 1이므로 Smith 표준형은 \\(\\operatorname{diag}(1,3)\\)이다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(0\\)",
      "\\(\\mathbb Z/3\\mathbb Z\\)",
      "\\((\\mathbb Z/3\\mathbb Z)^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "oa03.murphy.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A\\)가 단위원 있는 복소 C*-대수이고 \\(p,q\\in A\\)가 사영이며 \\([p]=[q]\\) in \\(K_0(A)\\)이다. 추가 가정 없이 반드시 성립하는 것은?",
    "why": "Grothendieck 군의 정의에 의해 어떤 사영 클래스를 양쪽에 더하면 사영 모노이드에서 같아진다. 소거는 일반적으로 보장되지 않는다.",
    "choices": [
      "두 사영이 A에서 유니터리 동치",
      "두 사영이 같음",
      "두 사영이 직교",
      "어떤 사영을 양쪽에 직합하면 안정 Murray–von Neumann 동치"
    ],
    "answerIndex": 3
  },
  {
    "id": "oa03.murphy.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(|z|=1\\)에서 \\(G(z)=\\begin{pmatrix}z^{-3}&1\\\\z/2&z\\end{pmatrix}\\)로 두고, 극분해의 유니터리 인자를 \\(u(z)=G(z)(G(z)^*G(z))^{-1/2}\\)라 하자. 행렬식의 감김수를 기준으로 \\(u\\)의 정수 \\(K_1(C(S^1))\\) 류를 구하라.",
    "why": "\\(\\det G=z^{-2}(1-z^3/2)\\)는 원 위에서 0이 아니므로 \\(u\\)가 잘 정의된다. 극분해에서 양의 실수인 행렬식의 절댓값만 제거되며, \\(1-z^3/2\\)는 영을 피하는 호모토피 \\(1-tz^3/2\\), \\(0\\le t\\le1\\)로 1에 연결되므로 감김수는 \\(-2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  },
  {
    "id": "oa03.murphy.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=M_5\\oplus M_9\\)에서 사영 \\(p,q\\)의 성분별 계수는 각각 \\((4,2),(1,6)\\)이다. \\(A\\to M_{37}\\)인 단위원 보존 포함의 중복도가 \\((2,3)\\)일 때 유도된 \\([p]-[q]\\)의 정수값은? 최소 사영을 생성원으로 삼는다.",
    "why": "계수 차이는 \\((3,-4)\\)이므로 \\(2\\cdot3+3\\cdot(-4)=-6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-6"
    }
  }
]);
MA.challenge.assignTopics("murphy-cstar",7,["oa03.murphy.ch07"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "oa03.murphy.ch06.q01",
  "oa03.murphy.ch06.q02",
  "oa03.murphy.ch06.q03",
  "oa03.murphy.ch06.q04",
  "oa03.murphy.ch06.q05",
  "oa03.murphy.ch06.q06",
  "oa03.murphy.ch06.q07",
  "oa03.murphy.ch06.q08",
  "oa03.murphy.ch06.q09",
  "oa03.murphy.ch07.q01",
  "oa03.murphy.ch07.q02",
  "oa03.murphy.ch07.q03",
  "oa03.murphy.ch07.q04",
  "oa03.murphy.ch07.q05",
  "oa03.murphy.ch07.q06",
  "oa03.murphy.ch07.q07",
  "oa03.murphy.ch07.q08",
  "oa03.murphy.ch07.q09"
] });
