// Original bilingual chapter battles for may.
'use strict';
MA.challenge.registerTopic("at22.may.ch15",[
  {
    "id": "at22.may.ch15.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(X=S^2\\vee S^3\\)에서 Hurewicz 사상 \\(\\pi_2(X)\\to H_2(X;\\mathbb Z)\\)의 성질은?",
    "why": "단일연결 공간이므로 2차 Hurewicz 정리에 의해 동형이다.",
    "choices": [
      "영사상",
      "단사이나 전사가 아님",
      "동형",
      "전사이나 단사가 아님"
    ],
    "answerIndex": 2
  },
  {
    "id": "at22.may.ch15.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(X=S^1\\vee S^1\\)의 1차 정수 Hurewicz 사상의 핵은?",
    "why": "1차 Hurewicz 사상은 기본군의 아벨화이므로 핵은 교환자 부분군이다.",
    "choices": [
      "기본군 전체",
      "교환자 부분군",
      "자명군",
      "한 원의 생성원이 생성하는 부분군"
    ],
    "answerIndex": 1
  },
  {
    "id": "at22.may.ch15.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(S^3\\)에 차수 12인 사상으로 4-셀 하나를 붙인 공간 \\(X\\)에서 \\(\\pi_3(X)\\)의 위수를 구하라. 답은 정수로 입력하라.",
    "why": "셀룰러 근사로 2-연결이고, \\(H_3=\\mathbb Z/12\\)이므로 Hurewicz 정리를 적용한다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "at22.may.ch15.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "비어 있지 않은 세 연결 성분을 가진 CW 복합체의 \\(\\widetilde H_0(X;\\mathbb Z)\\)는?",
    "why": "CW 복합체에서는 연결 성분과 경로 연결 성분이 일치한다. 축소 0차 호몰로지는 증대 사상 \\(\\mathbb Z^3\\to\\mathbb Z\\)의 핵이므로 자유 계수는 2이다.",
    "choices": [
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z^3\\)",
      "\\(0\\)",
      "\\(\\mathbb Z/3\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at22.may.ch15.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단일연결 CW 복합체에서 \\(H_2(X;\\mathbb Z)=0\\)이면 \\(\\pi_2(X)=0\\)이다.",
    "why": "2차 Hurewicz 사상이 동형이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at22.may.ch15.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X=Y=S^3\\vee S^3\\)에서 기점 보존 사상 \\(f:X\\to Y\\)의 \\(H_3(-;\\mathbb Z)\\) 행렬이 \\(\\begin{pmatrix}3&2\\\\5&3\\end{pmatrix}\\)이다. 반드시 성립하는 것은?",
    "why": "행렬식이 \\(-1\\)이므로 \\(H_3\\)에서 동형이다. 다른 차수의 호몰로지도 자동으로 동형이며 두 공간은 단일연결 CW 복합체이므로 호몰로지 Whitehead 정리를 적용할 수 있다.",
    "choices": [
      "위상동형이다",
      "셀별 전단사이다",
      "변형수축이다",
      "호모토피 동치이다"
    ],
    "answerIndex": 3
  },
  {
    "id": "at22.may.ch15.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S^4\\vee S^4\\)에 두 5-셀을 붙인다. 부착 사상의 Hurewicz 벡터가 \\((6,2),(3,5)\\)일 때 \\(\\pi_4\\)의 위수는? 답은 정수로 입력하라.",
    "why": "3-연결이므로 Hurewicz 동형을 적용한다. 셀 경계 행렬의 행렬식 절댓값은 \\(30-6=24\\)이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "at22.may.ch15.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "연결 CW 복합체의 정수 축소 호몰로지가 모두 0이다. 수축 가능성을 보장하는 추가 조건은?",
    "why": "단일연결이면 첫 비영 호모토피군이 Hurewicz 정리에 의해 비영 호몰로지를 주므로 모든 호모토피군이 사라진다. Whitehead 정리를 적용한다.",
    "choices": [
      "유한 차원",
      "단일연결",
      "콤팩트",
      "정점이 하나"
    ],
    "answerIndex": 1
  },
  {
    "id": "at22.may.ch15.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "차원 공리를 만족하는 보통 호몰로지 이론 \\(h_*\\)의 계수군은 \\(h_0(*)\\cong\\mathbb Z^3\\)이다. \\(A=S^2\\vee S^2\\vee S^5\\)에 차수 7로 첫 번째 \\(S^2\\)에 붙이는 3-셀과, 상수 사상으로 붙이는 3-셀을 하나씩 추가하여 \\(X\\)를 얻는다. \\(h_2(X)\\)의 자유 계수를 정수로 구하라.",
    "why": "현수, 유한 쐐기 가법성, 차원 공리로 \\(h_2(A)\\cong\\mathbb Z^3\\oplus\\mathbb Z^3\\)이고 \\(h_3(X,A)\\cong\\mathbb Z^3\\oplus\\mathbb Z^3\\)이다. 연결사상은 \\(7\\,\\mathrm{id}\\)와 0을 각각 첫째 및 둘째 성분으로 보내고 \\(h_2(X,A)=0\\)이므로 여핵의 자유 계수는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("may",15,["at22.may.ch15"]);
MA.challenge.registerTopic("at22.may.ch18",[
  {
    "id": "at22.may.ch18.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "CW 복합체의 정수 셀룰러 경계 \\(d_3\\)의 행렬이 \\(\\begin{pmatrix}2&1\\\\0&4\\end{pmatrix}\\)이다. 쌍대 기저에서 \\(\\delta^2\\)는?",
    "why": "코체인 미분은 경계 사상의 쌍대이므로 전치 행렬이다.",
    "choices": [
      "\\(\\begin{pmatrix}2&1\\\\0&4\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}2&0\\\\1&4\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}-2&0\\\\-1&-4\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}4&0\\\\1&2\\end{pmatrix}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at22.may.ch18.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(S^2\\)에 차수 10의 부착 사상으로 3-셀 하나를 붙인다. 정수 \\(H^3\\)의 위수는?",
    "why": "\\(\\delta^2\\)는 10배 사상이고 다음 미분은 0이므로 여핵의 위수는 10이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "at22.may.ch18.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "연결된 비어 있지 않은 CW 복합체 \\(X\\)에서 정수 계수의 \\((H^0(X),\\widetilde H^0(X))\\)는?",
    "why": "0차 코호몰로지는 상수 함수에 해당하며 축소하면 사라진다.",
    "choices": [
      "\\((0,0)\\)",
      "\\((\\mathbb Z,\\mathbb Z)\\)",
      "\\((\\mathbb Z,0)\\)",
      "\\((0,\\mathbb Z)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at22.may.ch18.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 계수에서 \\(f:S^5\\to S^5\\)의 차수가 -3이다. \\(f^*:H^5(S^5)\\to H^5(S^5)\\)는?",
    "why": "평가 쌍의 자연성으로 코호몰로지에서도 차수만큼 곱한다.",
    "choices": [
      "\\(x\\mapsto -3x\\)",
      "\\(x\\mapsto 3x\\)",
      "\\(x\\mapsto -x\\)",
      "\\(x\\mapsto 0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at22.may.ch18.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 계수의 유한 CW 복합체에서 셀룰러 코체인 군의 자유 계수는 항상 같은 차수 코호몰로지 군의 자유 계수와 같다.",
    "why": "반례로 원판을 정점 하나, 1-셀 하나, 차수 1로 붙인 2-셀 하나로 표현하면 \\(C^1=\\mathbb Z\\)이나 \\(H^1=0\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "at22.may.ch18.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "CW 복합체 \\(X\\)의 2-골격이 \\(S^2\\vee S^2\\)이고 3-셀 하나의 경계 벡터가 \\((4,6)\\)이다. 고차 셀이 없을 때 정수 \\(H^2(X)\\)의 원시 생성원은 쌍대 셀 기저에서 무엇인가?",
    "why": "핵은 \\(4a+6b=0\\)의 정수 해이며 \\((3,-2)\\)가 생성한다.",
    "choices": [
      "\\((2,-3)\\)",
      "\\((4,6)\\)",
      "\\((6,-4)\\)",
      "\\((3,-2)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at22.may.ch18.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S^3\\vee S^3\\vee S^3\\)에 두 4-셀을 경계 벡터 \\((2,1,0),(0,2,4)\\)로 붙인다. \\(\\mathbb F_2\\) 계수 \\(H^3\\)의 차원은? 답은 정수로 입력하라.",
    "why": "전치 경계 행렬을 2로 줄이면 첫 행만 비영이므로 행렬의 계수는 1이다. 이전 코체인 군은 0이어서 코호몰로지는 핵 자체이고, 그 차원은 \\(3-1=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at22.may.ch18.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X\\)는 \\(A=S^3\\)에 차수 6의 부착 사상으로 4-셀 하나를 붙인 공간이다. 정수 계수의 연결 사상 \\(H^3(A)\\to H^4(X,A)\\)의 성질은?",
    "why": "생성원을 하나씩 가지는 두 \\(\\mathbb Z\\) 사이의 연결 사상은 부착 사상의 차수에 따라 6배이다(기저의 부호 선택에 따라 \\(-6\\)배). 따라서 단사이나 전사는 아니다.",
    "choices": [
      "영사상",
      "동형",
      "단사이나 전사가 아님",
      "전사이나 단사가 아님"
    ],
    "answerIndex": 2
  },
  {
    "id": "at22.may.ch18.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\bigvee_{j=1}^{4}S^2\\)에 경계 벡터 \\((2,0,0,0),(1,3,0,1),(0,0,5,0)\\)를 갖는 3-셀 세 개를 붙인 공간 \\(X\\)의 정수 \\(H^3(X)\\)의 위수를 구하라.",
    "why": "전치 경계의 여핵에서 네 번째 열은 두 번째 생성원을 죽인다. 남은 생성원은 첫 번째와 세 번째이며 각각 2와 5의 관계만 남으므로 여핵은 \\(\\mathbb Z/2\\oplus\\mathbb Z/5\\), 위수는 10이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  }
]);
MA.challenge.assignTopics("may",18,["at22.may.ch18"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at22.may.ch15.q01",
  "at22.may.ch15.q02",
  "at22.may.ch15.q03",
  "at22.may.ch15.q04",
  "at22.may.ch15.q05",
  "at22.may.ch15.q06",
  "at22.may.ch15.q07",
  "at22.may.ch15.q08",
  "at22.may.ch15.q09",
  "at22.may.ch18.q01",
  "at22.may.ch18.q02",
  "at22.may.ch18.q03",
  "at22.may.ch18.q04",
  "at22.may.ch18.q05",
  "at22.may.ch18.q06",
  "at22.may.ch18.q07",
  "at22.may.ch18.q08",
  "at22.may.ch18.q09"
] });
