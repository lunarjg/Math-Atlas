// Original bilingual chapter battles for davidson-cstar.
'use strict';
MA.challenge.registerTopic("oa01.davidson.ch03",[
  {
    "id": "oa01.davidson.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(M_2(\\mathbb C)\\oplus M_3(\\mathbb C)\\)의 복소 벡터공간 차원은?",
    "why": "\\(2^2+3^2=13\\)이다.",
    "choices": [
      "\\(5\\)",
      "\\(6\\)",
      "\\(13\\)",
      "\\(25\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "oa01.davidson.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M_3(\\mathbb C)\\)에서 랭크 1인 사영 두 개는 어떤 관계인가?",
    "why": "정규직교기저를 대응시키는 유니터리로 켤레 관계를 얻는다.",
    "choices": [
      "항상 동일하다",
      "유니터리 켤레이다",
      "항상 직교한다",
      "서로 다른 랭크를 가진다"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa01.davidson.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "중복도 행렬의 행은 목표 블록, 열은 출발 블록이다. 출발 블록 크기가 \\((2,3)\\)이고 단위원 보존 포함의 중복도 행렬이 \\(\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}\\)일 때 두 번째 목표 블록 크기는? 답은 정수로 입력하라.",
    "why": "\\(1\\cdot2+3\\cdot3=11\\)이다.",
    "written": {
      "type": "integer",
      "expected": "11"
    }
  },
  {
    "id": "oa01.davidson.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "증가하는 유한차원 C*-부분대수들의 합집합의 노름 폐포는 AF C*-대수이다.",
    "why": "이는 AF 대수의 정의에 해당한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "oa01.davidson.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원 보존 *-준동형 \\(M_4(\\mathbb C)\\to M_n(\\mathbb C)\\)이 존재할 수 있는 \\(n\\)은?",
    "why": "표준 4차원 표현의 직합이므로 크기는 4의 배수이다.",
    "choices": [
      "\\(6\\)",
      "\\(9\\)",
      "\\(10\\)",
      "\\(12\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "oa01.davidson.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연속 두 단위원 보존 포함의 중복도 행렬이 각각 \\(A=\\begin{pmatrix}1&2\\\\0&1\\end{pmatrix}\\), \\(B=\\begin{pmatrix}2&1\\\\1&1\\end{pmatrix}\\)이다. 행은 목표, 열은 출발 블록이다. 첫 단계 두 번째 블록의 최소 사영이 마지막 첫 번째 블록에서 갖는 랭크는? 답은 정수로 입력하라.",
    "why": "합성은 \\(BA\\)이고 그 \\((1,2)\\) 성분은 \\(2\\cdot2+1=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "oa01.davidson.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "각 단계가 \\(M_{2^n}(\\mathbb C)\\oplus M_{2^n}(\\mathbb C)\\)이고 다음 단계로의 단위원 보존 포함이 \\((a,b)\\mapsto(\\operatorname{diag}(a,b),\\operatorname{diag}(b,b))\\)이다. 극한의 영이 아닌 진 닫힌 양쪽 아이디얼은 몇 개인가?",
    "why": "첫 블록의 후손은 항상 첫 블록뿐이므로 이 블록들이 하나의 진 아이디얼을 이룬다. 반면 어느 단계의 두 번째 블록이라도 포함하는 아이디얼은 다음 단계의 두 블록 전부를 포함하며, 닫힌 아이디얼은 각 단계와의 교집합들로부터 생성되므로 다른 진 아이디얼은 없다.",
    "choices": [
      "정확히 하나",
      "없다",
      "정확히 둘",
      "무한히 많다"
    ],
    "answerIndex": 0
  },
  {
    "id": "oa01.davidson.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원 보존 포함 \\(M_2(\\mathbb C)\\oplus M_5(\\mathbb C)\\to M_{29}(\\mathbb C)\\oplus M_{31}(\\mathbb C)\\)의 중복도 행렬이 \\(\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}\\)이다(행은 목표, 열은 출발). 모든 중복도가 양수이고 \\(b+d=6\\)이며 행렬식이 음수일 때, \\(a\\)의 최댓값은? 답은 정수로 입력하라.",
    "why": "단위원 보존에서 \\(2a+5b=29\\), \\(2c+5d=31\\)이므로 \\((b,d)=(1,5),(3,3),(5,1)\\)이다. 이때 행렬식은 각각 \\(57,-3,-63\\)이고, 음수인 경우 \\(a=7,2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "oa01.davidson.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원 보존 단사 연결사상을 갖는 유한차원 C*-대수의 귀납극한이 단순임을 보장하는 Bratteli 조건은?",
    "why": "각 단계의 모든 블록이 충분히 뒤의 한 단계의 모든 블록에 도달하면 비영 아이디얼은 전체를 생성한다.",
    "choices": [
      "모든 단계에 블록이 두 개 이상 있다",
      "모든 포함행렬이 정사각행렬이다",
      "각 단계마다 이후 어떤 단계로의 합성 중복도 행렬의 모든 성분이 양수이다",
      "모든 블록 크기가 짝수이다"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("davidson-cstar",3,["oa01.davidson.ch03"]);
MA.challenge.registerTopic("oa01.davidson.ch04",[
  {
    "id": "oa01.davidson.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(K_0(M_6(\\mathbb C))\\cong\\mathbb Z\\)에서 최소 사영의 류를 1로 정규화한다. 단위원의 류는?",
    "why": "단위원의 랭크는 6이다.",
    "choices": [
      "\\(1\\)",
      "\\(6\\)",
      "\\(36\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa01.davidson.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M_3(\\mathbb C)\\oplus M_7(\\mathbb C)\\)에서 사영 \\(p,q\\)의 랭크 벡터가 각각 \\((2,6),(1,2)\\)이다. \\([p]-[q]\\)의 두 번째 좌표는? 답은 정수로 입력하라.",
    "why": "랭크 좌표에서 차는 \\((1,4)\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "oa01.davidson.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M_2(\\mathbb C)\\oplus M_5(\\mathbb C)\\)의 순서 있는 \\(K_0\\)에서 양의 원뿔은?",
    "why": "행렬 안정화에서 각 좌표의 임의 비음수 랭크가 실현된다.",
    "choices": [
      "\\(\\mathbb Z_{\\ge0}^2\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\{(a,b):a+b\\ge0\\}\\)",
      "\\(\\{0,1,2\\}\\times\\{0,1,2,3,4,5\\}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "oa01.davidson.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원을 가진 AF 대수에서 \\(K_0\\)의 모든 양의 원소는 대수 자체의 사영으로 표현된다.",
    "why": "복소수 대수에서 양의 원소 2는 행렬 안정화에서는 실현되지만 대수 자체에서는 실현되지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa01.davidson.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원 보존 포함 \\(M_{3^n}(\\mathbb C)\\to M_{3^{n+1}}(\\mathbb C)\\)의 귀납극한의 \\(K_0\\) 군은?",
    "why": "랭크 좌표 연결사상은 3배이며 단계 \\(n\\)의 정수 \\(k\\)를 \\(k/3^n\\)으로 보내면 극한을 얻는다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/3\\mathbb Z\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Z[1/3]\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "oa01.davidson.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "랭크 좌표에서 모든 연결사상이 \\(T=\\begin{pmatrix}1&1\\\\1&1\\end{pmatrix}\\)인 단위원 보존 AF 계를 생각하자. 행은 목표, 열은 출발 블록이다. 한 단계에서 \\((8,-3)\\)과 \\((x,2)\\)가 극한 \\(K_0\\)에서 같은 류를 나타낼 때 정수 \\(x\\)는?",
    "why": "첫 적용 이후 두 벡터의 좌표 합만 남고 대각선에서는 2배 사상이 단사이다. 따라서 \\(5=x+2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "oa01.davidson.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원을 가진 AF 대수의 랭크 좌표 연결행렬이 항상 \\(T=\\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}\\)이다(행은 목표, 열은 출발). 한 단계의 벡터 \\(v=(2,-1)\\)이 극한에서 나타내는 류는?",
    "why": "\\(Tv=(3,0)\\)이므로 양수이고, \\(T\\)는 행렬식 3으로 단사이므로 영이 아니다.",
    "choices": [
      "영이다",
      "양의 원뿔에 속하며 영이 아니다",
      "음의 원뿔에만 속한다",
      "양의 원뿔과 음의 원뿔 모두에 속하지 않는다"
    ],
    "answerIndex": 1
  },
  {
    "id": "oa01.davidson.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원 보존 AF 계의 0단계 블록 크기는 \\((6,8)\\)이고, 1단계로의 중복도 행렬은 \\(T=\\begin{pmatrix}3&2\\\\2&3\\end{pmatrix}\\)이다(행은 목표, 열은 출발). 0단계의 랭크 좌표 \\((-1,4)\\)가 나타내는 \\(K_0\\) 류의 1단계 상을 각각 나타내는 쌍별 직교 사영을 1단계 대수 안에 최대 몇 개 놓을 수 있는가? 답은 정수로 입력하라.",
    "why": "1단계 랭크는 \\(T(-1,4)=(5,10)\\), 블록 크기는 \\(T(6,8)=(34,36)\\)이다. 직교 사영 \\(k\\)개에는 \\(5k\\le34\\), \\(10k\\le36\\)이 필요하고, 각 블록에서 서로소 좌표부분공간을 택하면 이 조건으로 충분하므로 최대 3개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "oa01.davidson.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원을 가진 AF 대수 두 개의 순서 있는 \\(K_0\\) 군이 동형이다. 단위원 보존 *-동형을 결론내리기 위해 Elliott 분류정리에서 추가로 요구하는 조건은?",
    "why": "가산 귀납계로 주어진 AF 대수의 분류 불변량은 단위원 류를 포함한 순서 있는 \\(K_0\\)이다.",
    "choices": [
      "각 유한 단계의 차원이 동일해야 한다",
      "모든 포함행렬이 가역이어야 한다",
      "가산 귀납계로 주어지고 순서 동형이 단위원 류를 보존해야 한다",
      "두 대수 모두 가환이어야 한다"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("davidson-cstar",4,["oa01.davidson.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "oa01.davidson.ch03.q01",
  "oa01.davidson.ch03.q02",
  "oa01.davidson.ch03.q03",
  "oa01.davidson.ch03.q04",
  "oa01.davidson.ch03.q05",
  "oa01.davidson.ch03.q06",
  "oa01.davidson.ch03.q07",
  "oa01.davidson.ch03.q08",
  "oa01.davidson.ch03.q09",
  "oa01.davidson.ch04.q01",
  "oa01.davidson.ch04.q02",
  "oa01.davidson.ch04.q03",
  "oa01.davidson.ch04.q04",
  "oa01.davidson.ch04.q05",
  "oa01.davidson.ch04.q06",
  "oa01.davidson.ch04.q07",
  "oa01.davidson.ch04.q08",
  "oa01.davidson.ch04.q09"
] });
