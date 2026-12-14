// Original bilingual chapter battles for mccleary.
'use strict';
MA.challenge.registerTopic("at25.mccleary.ch08",[
  {
    "id": "at25.mccleary.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(S^3\\to *\\leftarrow S^5\\)의 호모토피 당김 공간은?",
    "why": "점 위의 호모토피 당김은 곱이다.",
    "choices": [
      "\\(S^8\\)",
      "\\(S^3\\times S^5\\)",
      "\\(S^3\\vee S^5\\)",
      "\\(S^2\\times S^4\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at25.mccleary.ch08.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=\\mathbb Q[x]\\), \\(|x|=4\\), \\(M=A/(x^2)\\)이다. \\(\\operatorname{Tor}_1^A(M,\\mathbb Q)\\)의 내부 차수는?",
    "why": "관계 \\(x^2\\)의 내부 차수는 8이고, 이에 대응하는 자유분해의 미분은 증강 가군 \\(\\mathbb Q\\)와 텐서하면 0이 된다.",
    "choices": [
      "2",
      "4",
      "8",
      "7"
    ],
    "answerIndex": 2
  },
  {
    "id": "at25.mccleary.ch08.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=\\mathbb Q[x]\\), \\(|x|=2\\), \\(M=A/(x^3)\\), \\(N=A/(x^2)\\)일 때 \\(\\dim_{\\mathbb Q}(M\\otimes_A N)\\)은? 답은 정수로 입력하라.",
    "why": "텐서곱은 \\(A/(x^2)\\)이므로 기저는 1과 x이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at25.mccleary.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "코호몰로지 EMSS에서 \\(E_r^{-s,t}\\)의 전체 차수는 \\(t-s\\)이다. \\(E_2^{-4,9}\\)에서 나가는 \\(d_2\\)의 표적은?",
    "why": "미분의 이중 차수는 \\((r,1-r)\\)이다.",
    "choices": [
      "\\(E_2^{-2,8}\\)",
      "\\(E_2^{-6,10}\\)",
      "\\(E_2^{-2,10}\\)",
      "\\(E_2^{-4,10}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at25.mccleary.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "포함 \\(\\mathbb CP^2\\to\\mathbb CP^\\infty\\)의 호모토피 섬유의 유리 코호몰로지가 처음으로 양의 차수에서 비영인 차수는? 답은 정수로 입력하라.",
    "why": "이 포함은 Hopf 원다발의 분류사상이며 호모토피 섬유는 \\(S^5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "at25.mccleary.ch08.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유리수 계수에서 두 사상 \\(S^2\\to\\mathbb CP^\\infty\\)가 각각 기본 생성원을 2배, 3배로 당긴다. 호모토피 당김의 유리 코호몰로지 대수는?",
    "why": "당김은 곱 위의 원다발이고 Euler 류는 \\(2a-3b\\)이다. Gysin 열에서 차수 2의 몫에서는 \\([a]\\ne0\\), 차수 3과 5의 푸시포워드에서는 각각 \\(2a+3b\\)와 \\(ab\\)가 생성원이다. 사영 공식과 \\(a(2a+3b)=3ab\\ne0\\)에 따라 두 양의 차수 생성원의 곱은 비영이다.",
    "choices": [
      "\\(H^*(S^5;\\mathbb Q)\\)",
      "\\(H^*(S^2\\vee S^3;\\mathbb Q)\\)",
      "\\(H^*(S^1\\times S^2\\times S^2;\\mathbb Q)\\)",
      "\\(H^*(S^2\\times S^3;\\mathbb Q)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at25.mccleary.ch08.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결 공간의 호모토피 당김에 대한 EMSS에서 기저가 단순연결이라는 가정을 제거할 때, 일반적인 강수렴 주장을 반박하는 예는? 계수는 유리수이다.",
    "why": "\\(G=A_5\\)는 60차 유한군이므로 평균화로 양의 차수 유리 코호몰로지가 소멸한다. 따라서 \\(E_2\\)에는 차수 0의 1차원만 있지만 \\(\\Omega BG\\)는 60개의 성분을 가져 \\(H^0(\\Omega BG;\\mathbb Q)\\)는 60차원이다.",
    "choices": [
      "\\(*\\to *\\leftarrow *\\)",
      "\\(*\\to BG\\leftarrow *\\), \\(G=A_5\\)",
      "\\(*\\to S^3\\leftarrow *\\)",
      "\\(S^2\\to *\\leftarrow S^2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at25.mccleary.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\mathbb Q[x,y]\\), \\(|x|=|y|=2\\), \\(M=A/(x^2,y^3)\\), \\(N=A/(x,y^2)\\)이다. 전체 차수 \\(t-s\\)가 7인 \\(\\operatorname{Tor}_s^A(M,N)_t\\)의 차원 합은? 답은 정수로 입력하라.",
    "why": "정칙열의 Koszul 분해를 N과 텐서하면 미분은 0이다. 차수 1 생성원의 내부 차수는 4, 6이고 N의 기저 차수는 0, 2이다. 전체 차수 7은 내부 차수 6 생성원에 y를 곱한 경우뿐이다. 차수 2 생성원의 전체 차수는 8 이상이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "at25.mccleary.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "강수렴하는 곱셈적 EMSS에서 모든 미분이 0이고 가법 확장이 해결되면 곱 확장도 자동으로 해결된다.",
    "why": "반례 모형으로 차수 2와 4의 생성원 \\(a,b\\)에 감소 여과 차수 1과 3을 부여하라. \\(a^2=b\\)와 \\(a^2=0\\)인 두 대수에서 나머지 양의 차수 곱은 0으로 둔다. 두 경우 모두 연관 등급에서 \\(a^2\\)는 0이지만 원래 대수는 서로 다르다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("mccleary",8,["at25.mccleary.ch08"]);
MA.challenge.registerTopic("at25.mccleary.ch12",[
  {
    "id": "at25.mccleary.ch12.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정확쌍에서 \\(D\\xrightarrow{i}D\\xrightarrow{j}E\\xrightarrow{k}D\\)일 때 E 위 첫 미분은?",
    "why": "정의에 따라 \\(d=jk\\)이며 \\(kj=0\\)이므로 제곱은 0이다.",
    "choices": [
      "\\(ij\\)",
      "\\(kj\\)",
      "\\(jk\\)",
      "\\(ki\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at25.mccleary.ch12.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 코체인 복합체가 차수 0과 1에서 각각 정수군이고 미분이 6배 사상이다. mod 2 Bockstein \\(\\beta:H^0(C;\\mathbb F_2)\\to H^1(C;\\mathbb F_2)\\)의 계수는 0 또는 1 중 무엇인가?",
    "why": "정수 올림의 미분을 2로 나누면 3이고 mod 2에서 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "at25.mccleary.ch12.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "감소 여과된 코체인 복합체에서 \\(d_r:E_r^{p,q}\\to E_r^{p+r,q-r+1}\\)이다. \\(E_3^{5,2}\\)로 들어오는 미분의 출발점은?",
    "why": "p에서 3을 빼고 q에 2를 더한다.",
    "choices": [
      "\\(E_3^{8,0}\\)",
      "\\(E_3^{2,0}\\)",
      "\\(E_3^{5,1}\\)",
      "\\(E_3^{2,4}\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at25.mccleary.ch12.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 위 스펙트럴 열에서 한 페이지의 전체 차원은 19이고 그 페이지 전체에서 미분의 계수는 4이다. 다음 페이지의 전체 차원을 정수로 입력하라.",
    "why": "핵의 차원은 15이고 상의 차원은 4이므로 몫의 차원은 11이다.",
    "written": {
      "type": "integer",
      "expected": "11"
    }
  },
  {
    "id": "at25.mccleary.ch12.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한하고 전부를 포함하며 분리된 감소 여과를 가진 아벨군 \\(H\\)의 비영 연관 등급 조각이 정확히 두 개이며 각각 \\(\\mathbb Z/3\\)이다. 가능한 \\(H\\)는?",
    "why": "9차 순환군의 3배 부분군과 그 몫은 모두 3차 순환군이다.",
    "choices": [
      "\\(\\mathbb Z/9\\)",
      "\\(\\mathbb Z/6\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z/27\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at25.mccleary.ch12.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정확쌍에서 \\(D=\\mathbb Z/8\\), \\(E=\\mathbb F_2\\oplus\\mathbb F_2\\), \\(i(x)=2x\\), \\(j(x)=(x\\bmod2,0)\\), \\(k(a,b)=4b\\)이다. 유도 정확쌍을 반복할 때 처음 비영인 미분은?",
    "why": "첫 미분은 4의 mod 2로 0이다. 두 번째는 4의 2배 원상 2를 j에 넣어 0이다. 세 번째는 다시 2배 원상 1을 넣어 비영이다.",
    "choices": [
      "\\(d_1\\)",
      "\\(d_2\\)",
      "\\(d_3\\)",
      "\\(d_4\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at25.mccleary.ch12.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 코호몰로지 Serre 열에서 원다발 \\(P\\to\\mathbb CP^2\\)의 Euler 류가 \\(4x\\)이다. \\(H^4(P;\\mathbb Z)\\)는?",
    "why": "섬유 생성원 u에 대해 \\(d_2(u)=4x\\)이므로 \\(d_2(xu)=4x^2\\)이다. 전체 차수 4에서 유일한 생존 조각은 그 여핵이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z/4\\)",
      "\\(\\mathbb Z/16\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at25.mccleary.ch12.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "감소 여과된 유리 코체인 복합체의 기저는 차수 0에서 a,b, 차수 1에서 c,d이다. 여과 차수는 각각 0,1,2,4이며 \\(\\partial a=c+d,\\partial b=c\\), 차수 1의 미분은 0이다. \\(E_0\\)를 연관 등급으로 두면 마지막 비영 미분의 페이지 번호는? 답은 정수로 입력하라.",
    "why": "\\(d_1[b]=[c]\\)이므로 \\(b,c\\)는 \\(E_2\\)에 남지 않는다. 여과 차수 0인 \\(a-b\\)를 대표로 택하면 미분은 \\(d\\)이고, 두 생존 생성원 사이의 여과 차수 차이가 4이므로 \\(d_2,d_3\\)는 0이고 \\(d_4[a-b]=[d]\\ne0\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "at25.mccleary.ch12.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "감소 여과 \\(F^pC=C\\)가 모든 정수 p에서 성립하는 비영 코호몰로지 복합체 C의 연관 등급 열은 0이다. 따라서 분리성 가정 없이도 이 열이 실제 코호몰로지를 복원한다고 결론 내릴 수 있다.",
    "why": "모든 여과 몫은 0이지만 코호몰로지는 비영이다. 여과의 교집합이 전체이므로 분리되지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("mccleary",12,["at25.mccleary.ch12"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at25.mccleary.ch08.q01",
  "at25.mccleary.ch08.q02",
  "at25.mccleary.ch08.q03",
  "at25.mccleary.ch08.q04",
  "at25.mccleary.ch08.q05",
  "at25.mccleary.ch08.q06",
  "at25.mccleary.ch08.q07",
  "at25.mccleary.ch08.q08",
  "at25.mccleary.ch08.q09",
  "at25.mccleary.ch12.q01",
  "at25.mccleary.ch12.q02",
  "at25.mccleary.ch12.q03",
  "at25.mccleary.ch12.q04",
  "at25.mccleary.ch12.q05",
  "at25.mccleary.ch12.q06",
  "at25.mccleary.ch12.q07",
  "at25.mccleary.ch12.q08",
  "at25.mccleary.ch12.q09"
] });
