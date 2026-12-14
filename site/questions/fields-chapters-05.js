// Original bilingual chapter battles for morandi.
'use strict';
MA.challenge.registerTopic("fi05.morandi.ch03",[
  {
    "id": "fi05.morandi.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(x^3-5\\)의 유리수체 위 분해체의 Galois 군은?",
    "why": "5를 소수로 사용하는 Eisenstein 판정법으로 기약이다. 판별식이 음수여서 유리수의 제곱이 아니므로 Galois 군은 \\(S_3\\)이다.",
    "choices": [
      "자명군",
      "\\(C_3\\)",
      "\\(S_3\\)",
      "\\(C_6\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi05.morandi.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 Galois 확대의 군이 \\(A_4\\)일 때 Klein 사원군의 고정체는 기저체 위 어떤 확대인가?",
    "why": "부분군은 정규이고 몫군은 \\(C_3\\)이다.",
    "choices": [
      "비정규 삼차 확대",
      "순환 삼차 확대",
      "순환 사차 확대",
      "비분리 확대"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi05.morandi.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(t\\)가 초월원이고 \\(K=\\mathbb F_3(t)\\)이다. \\(x^3-t\\)의 분해체는 \\(K\\) 위에서 어떤 확대인가?",
    "why": "\\(t\\)는 세제곱이 아니며 유일한 근을 첨가하면 순수 비분리 삼차 확대가 된다.",
    "choices": [
      "분리 비정규",
      "분리 정규",
      "비분리 비정규",
      "비분리 정규"
    ],
    "answerIndex": 3
  },
  {
    "id": "fi05.morandi.ch03.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Q(\\zeta_{21})\\)에서 \\(\\zeta_{21}\\)이 원시 21차 단위근일 때 확대 차수는? 답은 정수로 입력하라.",
    "why": "\\(\\varphi(21)=2\\cdot6=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "fi05.morandi.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 Galois 확대의 군이 아벨군이면 모든 중간체는 기저체 위 Galois 확대이다.",
    "why": "아벨군의 모든 부분군은 정규이며 분리성은 상속된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fi05.morandi.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 0인 체 위 Galois 군이 \\(S_4\\)인 분해체에서 지표 4인 부분군의 고정체를 택한다. 그 고정체의 정규폐포 차수는?",
    "why": "위수 6인 부분군은 Sylow 3-부분군을 정규화하므로 점 안정자이다. 모든 켤레의 교집합은 자명하다.",
    "choices": [
      "4",
      "12",
      "24",
      "6"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi05.morandi.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=\\mathbb Q(\\sqrt[4]{2})\\)의 자기동형군과 고정체에 대한 옳은 설명은?",
    "why": "실수체 안의 근은 양과 음의 사제곱근뿐이다. 부호 변경의 고정체는 \\(\\mathbb Q(\\sqrt2)\\)이다.",
    "choices": [
      "위수 4, 고정체 \\(\\mathbb Q\\)",
      "위수 2, 고정체 \\(\\mathbb Q(\\sqrt2)\\)",
      "위수 1, 고정체 \\(K\\)",
      "위수 2, 고정체 \\(\\mathbb Q\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi05.morandi.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 Galois 확대 \\(L/F\\)의 군이 \\(C_2^3\\)이다. 서로 다른 이차 중간체 두 개의 합성체로 얻을 수 있는 서로 다른 사차 중간체의 수는? 답은 정수로 입력하라.",
    "why": "쌍대 벡터공간의 모든 2차원 부분공간이 해당하며 그 수는 \\((7\\cdot6)/(3\\cdot2)=7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "fi05.morandi.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(L/F\\)가 군 \\(D_{10}\\) (위수 10)을 갖는 유한 Galois 확대이다. 기저체 위 비정규인 진중간체의 수는? 답은 정수로 입력하라.",
    "why": "비정규 부분군은 다섯 반사 부분군뿐이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("morandi",3,["fi05.morandi.ch03"]);
MA.challenge.registerTopic("fi05.morandi.ch04",[
  {
    "id": "fi05.morandi.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "무한 Galois 확대 \\(L/F\\)의 유한 중간체 \\(E/F\\)가 정규가 아니다. Krull 위상에서 \\(H=\\operatorname{Gal}(L/E)\\)는 어떤 부분군인가?",
    "why": "유한 중간체의 점별 안정자는 열린 부분군이다. Galois 대응에 의해 \\(H\\)가 정규일 필요충분조건은 \\(E/F\\)가 정규인 것이므로 \\(H\\)는 정규가 아니다.",
    "choices": [
      "닫혀 있지만 열려 있지 않은 정규 부분군",
      "열린 정규 부분군",
      "열린 비정규 부분군",
      "조밀한 진부분군"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi05.morandi.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "무한 Galois 확대에서 부분군 \\(H\\)와 그 Krull 폐포의 고정체 관계는?",
    "why": "각 원소의 안정자는 닫혀 있으므로 고정체는 같다.",
    "choices": [
      "항상 같다",
      "항상 진포함이다",
      "유한 부분군일 때만 같다",
      "정규 부분군일 때만 같다"
    ],
    "answerIndex": 0
  },
  {
    "id": "fi05.morandi.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표수 2에서 \\(L=\\bigcup_{n\\ge0}\\mathbb F_2(t^{1/2^n})\\)이다. \\(L/\\mathbb F_2(t)\\)의 성질은?",
    "why": "각 원소는 순수 비분리이고 최소다항식은 유일한 근만 가지므로 정규이다.",
    "choices": [
      "초월 확대",
      "분리 비정규 확대",
      "무한 Galois 확대",
      "무한 순수 비분리 정규 확대"
    ],
    "answerIndex": 3
  },
  {
    "id": "fi05.morandi.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=\\mathbb Z_3\\times C_5\\)인 무한 Galois 확대에서 \\(H=9\\mathbb Z_3\\times\\{1\\}\\)의 고정체 차수는? 여기서 \\(\\mathbb Z_3\\)은 3진 정수군이다.",
    "why": "열린 부분군의 지표는 \\(9\\cdot5=45\\)이다.",
    "written": {
      "type": "integer",
      "expected": "45"
    }
  },
  {
    "id": "fi05.morandi.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "무한 Galois 확대의 모든 유한 부분군은 Krull 위상에서 닫혀 있다.",
    "why": "Krull 위상은 Hausdorff이므로 유한 집합은 닫혀 있다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fi05.morandi.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "무한 Galois 확대 \\(L/F\\)의 군을 가법 위상군 \\(\\prod_{p\\ \\mathrm{prime}}\\mathbb Z_p\\)와 동일시하자. 각 \\(p\\) 좌표가 \\(p\\)인 원소가 생성하는 순환 부분군을 \\(H\\)라 하고 \\(E=L^H\\)라 하자. 유한 중간체 \\(F\\subseteq M\\subseteq E\\)의 가능한 차수는?",
    "why": "중국인의 나머지 정리를 유한 개의 소수 거듭제곱에 적용하면 \\(\\overline H=\\prod_p p\\mathbb Z_p\\)이다. 따라서 \\(\\operatorname{Gal}(E/F)\\cong\\prod_p C_p\\)이다. 유한 연속 몫은 유한 개의 서로 다른 소수에 대응하는 인자들의 곱을 통해 분해되므로 가능한 차수는 정확히 제곱인수가 없는 양의 정수이다.",
    "choices": [
      "모든 양의 정수",
      "제곱인수가 없는 모든 양의 정수",
      "소수만",
      "2의 거듭제곱만"
    ],
    "answerIndex": 1
  },
  {
    "id": "fi05.morandi.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "무한 Galois 확대 \\(L/F\\)에서 Galois 군 \\(G\\)의 닫힌 부분군 \\(H\\)가 정규가 아니라고 하자. \\(E=L^H\\)의 기저체 위 정규폐포는 무엇인가?",
    "why": "정규폐포는 모든 켤레체의 합성체이며 대응 부분군은 모든 켤레 부분군의 교집합이다.",
    "choices": [
      "\\(L^G\\)",
      "\\(L^H\\)",
      "\\(L^{\\bigcap_{g\\in G}gHg^{-1}}\\)",
      "\\(L^{\\overline{\\langle gHg^{-1}:g\\in G\\rangle}}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fi05.morandi.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "무한 Galois 확대 \\(L/F\\)의 군을 가법군 \\(\\mathbb Z_2^2\\)와 동일시하고 \\(D=L^{2\\mathbb Z_2\\times\\mathbb Z_2}\\)라 하자. \\(E/F\\)가 순환 사차이고 \\(E\\cap D=F\\)인 중간체 \\(E\\)는 몇 개인가? 답은 정수로 입력하라.",
    "why": "연속 전사 \\(\\mathbb Z_2^2\\to C_4\\)의 두 생성원상 중 하나는 홀수여야 한다. \\(E\\)의 유일한 이차 부분체는 이 전사를 2로 줄인 사상에 대응한다. 따라서 홀짝 순서쌍이 \\((1,0)\\)이면 제외하고, \\((0,1),(1,1)\\)마다 네 개의 전사를 얻는다. 같은 핵에 대응하는 전사가 두 개이므로 답은 \\(8/2=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "fi05.morandi.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "무한 Galois 확대 \\(L/F\\)의 군을 \\(S_4\\times\\mathbb Z_5\\)와 동일시하고 \\(H=\\langle(12)(34)\\rangle\\times5\\mathbb Z_5\\)라 하자. \\(L^H\\) 안에서 \\(F\\) 위 Galois인 가장 큰 중간체의 차수를 구하라. 답은 정수로 입력하라.",
    "why": "구하는 체는 \\(H\\)를 포함하는 가장 작은 닫힌 정규 부분군의 고정체이다. 세 이중 전치가 생성하는 군은 Klein 네원군 \\(V_4\\)이므로 이 정규 부분군은 \\(V_4\\times5\\mathbb Z_5\\)이고 지수는 \\(6\\cdot5=30\\)이다.",
    "written": {
      "type": "integer",
      "expected": "30"
    }
  }
]);
MA.challenge.assignTopics("morandi",4,["fi05.morandi.ch04"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fi05.morandi.ch03.q01",
  "fi05.morandi.ch03.q02",
  "fi05.morandi.ch03.q03",
  "fi05.morandi.ch03.q04",
  "fi05.morandi.ch03.q05",
  "fi05.morandi.ch03.q06",
  "fi05.morandi.ch03.q07",
  "fi05.morandi.ch03.q08",
  "fi05.morandi.ch03.q09",
  "fi05.morandi.ch04.q01",
  "fi05.morandi.ch04.q02",
  "fi05.morandi.ch04.q03",
  "fi05.morandi.ch04.q04",
  "fi05.morandi.ch04.q05",
  "fi05.morandi.ch04.q06",
  "fi05.morandi.ch04.q07",
  "fi05.morandi.ch04.q08",
  "fi05.morandi.ch04.q09"
] });
