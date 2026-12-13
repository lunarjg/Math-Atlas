// Original bilingual chapter battles for bh.
'use strict';
MA.challenge.registerTopic("ca17.bh.ch08",[
  {
    "id": "ca17.bh.ch08.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\)에 대해 \\(R=k[[x,y]]\\), \\(M=R/(x)\\)이다. \\((x,y)\\)가 \\(M\\)-정칙열이 아닌 이유는?",
    "why": "\\(x\\)가 영이 아닌 모듈 전체를 소멸시키므로 첫 단계에서 단사성이 실패한다.",
    "choices": [
      "환의 차원이 1이다.",
      "\\(x\\)의 곱셈이 단사가 아니다.",
      "\\(y\\)가 단원이다.",
      "모듈이 유한 생성이 아니다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ca17.bh.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)는 체이다. \\(R=k[[t]]\\), \\(M=k((t))\\)이다. 왜 \\(M\\)은 big Cohen–Macaulay 모듈이 아닌가?",
    "why": "모든 매개변수는 분수체에서 가역이므로 \\(tM=M\\)이다. 정칙열의 최종 몫이 영이 아니어야 한다는 조건이 실패한다.",
    "choices": [
      "모듈이 무한 생성이다.",
      "\\(t\\)가 영인자이다.",
      "\\(M/tM=0\\)이다.",
      "환이 국소환이 아니다."
    ],
    "answerIndex": 2
  },
  {
    "id": "ca17.bh.ch08.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)는 체이다. \\(R=k[[x,y]]\\), \\(M=R^{\\oplus 3}\\)이다. \\(M/(x^2,y)M\\)의 \\(k\\)-차원은? 답은 정수로 입력하라.",
    "why": "각 자유 성분의 몫은 기저 \\(1,x\\)를 가지므로 차원은 \\(3\\cdot2=6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ca17.bh.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Noether 국소환 위의 균형 big Cohen–Macaulay 모듈에서는 모든 매개변수계가 모듈 정칙열이다.",
    "why": "이는 균형 조건의 정의이다. 최종 몫의 비소멸도 정칙열 조건에 포함한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca17.bh.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)는 체이다. \\(R=k[[u,v]]/(uv)\\)에서 다음 중 매개변수계인 한 원소 열은?",
    "why": "차원은 1이고 \\(u+v\\)로 나눈 몫은 \\(k[[u]]/(u^2)\\)로 Artin 환이다. 다른 몫은 양의 차원이다.",
    "choices": [
      "\\(u\\)",
      "\\(v\\)",
      "\\(uv\\)",
      "\\(u+v\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca17.bh.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)는 체이다. \\(R=k[[x,y]]\\), \\(M=R\\oplus R[1/x]\\)이다. 다음 중 옳은 것은?",
    "why": "임의의 매개변수계는 정칙 국소환 \\(R\\)에서 정칙이다. 국소화의 평탄성은 각 단계의 단사성을 보존하고, 자유 성분은 최종 몫의 비소멸을 보장한다.",
    "choices": [
      "균형 big Cohen–Macaulay 모듈이다.",
      "어떤 매개변수계도 정칙이 아니다.",
      "유한 생성이므로 균형이다.",
      "\\(M/\\mathfrak mM=0\\)이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "ca17.bh.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)는 체이다. \\(R=k[[x,y]]\\), \\(N=R[1/x]/yR[1/x]\\), \\(M=R\\oplus N\\)이다. 두 순서 \\((x,y)\\), \\((y,x)\\) 중 \\(M\\)-정칙인 순서의 개수는? 답은 정수로 입력하라.",
    "why": "\\(x\\)는 \\(N\\)에서 가역이므로 첫 순서에서는 첫 몫이 \\(R/xR\\)이고 이후에도 정칙이다. 반대 순서는 \\(yN=0\\), \\(N\\ne0\\) 때문에 실패한다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ca17.bh.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)는 체이다. \\(R=k[[x,y]]\\), \\(M=R\\oplus R/(x)\\)이다. 어떤 매개변수계가 \\(M\\)-정칙일 수 있는가?",
    "why": "유한 생성 모듈의 깊이는 직합 성분 깊이의 최솟값이다. 여기서는 1이므로 길이 2인 정칙열은 없다.",
    "choices": [
      "모든 매개변수계",
      "첫 원소가 \\(y\\)인 모든 매개변수계",
      "없다.",
      "\\((x+y,x-y)\\)가 매개변수계인 경우에 한하여 가능하다."
    ],
    "answerIndex": 2
  },
  {
    "id": "ca17.bh.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(R=k[[x,y,z]]\\), \\(N=R[1/z]/(x,y^2)R[1/z]\\), \\(B=R\\oplus N\\)이라 하자. \\(I=(x^2,y^2)\\)일 때 \\(\\operatorname{Tor}_2^R(R/I,B)\\)의 \\(k((z))\\) 위 차원은? 답은 정수로 입력하라.",
    "why": "\\(R\\) 위 정칙열 \\((x^2,y^2)\\)의 Koszul 해석을 쓴다. 자유 성분은 양의 차수 Tor를 주지 않고, \\(N\\)에서는 두 원소가 모두 0으로 작용하므로 미분이 0이다. 따라서 두 번째 Tor는 \\(N\\cong k((z))[y]/(y^2)\\)이고 차원은 \\(2\\)이다. \\((z,x,y)\\)는 \\(B\\) 위 정칙인 매개변수계이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("bh",8,["ca17.bh.ch08"]);
MA.challenge.registerTopic("ca17.bh.ch09",[
  {
    "id": "ca17.bh.ch09.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)는 체이다. \\(R=k[[x,y,z]]\\), \\(M=R/(x,y)\\)이다. Auslander–Buchsbaum 공식에 따른 관계는?",
    "why": "\\(R\\)은 깊이 3, \\(M\\)은 깊이 1이며 유한 사영차원을 갖는다. 따라서 사영차원은 2이다.",
    "choices": [
      "\\(\\operatorname{pd}_R M=1\\)",
      "\\(\\operatorname{pd}_R M=2\\)",
      "\\(\\operatorname{pd}_R M=3\\)",
      "\\(\\operatorname{pd}_R M=\\infty\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca17.bh.ch09.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)는 체이다. \\(R=k[[a,b,c,d]]\\) 위에서 영이 아닌 유한 길이 모듈 \\(L\\)의 사영차원은? 답은 정수로 입력하라.",
    "why": "정칙 국소환이므로 사영차원은 유한하다. 유한 길이 모듈의 깊이는 0이므로 Auslander–Buchsbaum 공식으로 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ca17.bh.ch09.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[[t]]/(t^2)\\)에서 잉여체 \\(k\\)의 사영차원이 무한임을 보여 주는 것은?",
    "why": "\\(t\\) 곱셈을 반복하는 자유 분해는 \\(\\ker(t)=tR\\)이므로 완전하고 최소이다. 모든 차수에서 자유 성분이 남는다.",
    "choices": [
      "환이 Artin 환이다.",
      "잉여체의 길이가 1이다.",
      "환의 깊이가 0이다.",
      "\\(t\\) 곱셈을 반복하는 무한 최소 자유 분해가 존재한다."
    ],
    "answerIndex": 3
  },
  {
    "id": "ca17.bh.ch09.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)는 체이다. \\(R=k[[x,y]]\\)에서 \\(R/(x)\\)는 유한 사영차원을 가지므로 유한 길이이다.",
    "why": "사영차원은 1이지만 몫은 \\(k[[y]]\\)이므로 길이는 무한이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca17.bh.ch09.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)는 체이다. \\(R=k[[x,y]]\\), \\(M=R/(x)\\), \\(\\mathfrak p=(y)\\)이다. \\(M_{\\mathfrak p}\\)는?",
    "why": "\\(x\\notin\\mathfrak p\\)이므로 국소화에서 가역이 된다. 동시에 \\(xM=0\\)이므로 국소화된 모듈은 영이다.",
    "choices": [
      "\\(0\\)",
      "\\(R_{\\mathfrak p}\\)",
      "\\(k\\)",
      "\\(R_{\\mathfrak p}/yR_{\\mathfrak p}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca17.bh.ch09.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[[x,y,z]]\\)에서 차수 \\(2,1,0\\)의 자유 복합체 \\(R\\xrightarrow{(-y,x)^{\\mathsf T}}R^2\\xrightarrow{(zx,zy)}R\\)를 생각하자. 새 교차 정리의 유한 길이 가정이 실패하는 호몰로지는?",
    "why": "\\(z\\)는 영인자가 아니므로 마지막 사상의 핵은 \\((x,y)\\)의 관계 가군이며 \\((-y,x)^{\\mathsf T}\\)로 생성된다. 첫 사상도 단사이다. 따라서 \\(H_1=H_2=0\\)이지만 \\(H_0=R/z(x,y)\\)는 \\(R/(z)\\)로 전사하므로 길이가 무한하다.",
    "choices": [
      "\\(H_1\\)만",
      "\\(H_2\\)만",
      "\\(H_0\\)만",
      "없다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca17.bh.ch09.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)는 체이다. \\(R=k[[x,y]]\\), \\(M=R/(x^2,y)\\), \\(N=R/(x)\\)이다. \\(\\operatorname{Tor}_1^R(M,N)\\)의 길이는? 답은 정수로 입력하라.",
    "why": "\\(N\\)의 길이 1 자유 분해를 \\(M\\)과 텐서하면 Tor는 \\(M\\)에서 \\(x\\) 곱셈의 핵이다. 이는 \\(kx\\)이므로 길이 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ca17.bh.ch09.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[[t]]\\), \\(K=k((t))\\), \\(M=R\\oplus K\\)라 하자. 깊이를 \\(\\inf\\{i:\\operatorname{Ext}_R^i(k,M)\\ne0\\}\\)로 정의할 때 \\((\\operatorname{pd}_R M,\\operatorname{depth}_R M)\\)는?",
    "why": "주 아이디얼 정역 위 모든 가군의 사영 차원은 최대 \\(1\\)이다. \\(K\\ne0\\)이고 \\(tK=K\\)이므로 자유일 수 없으며, 따라서 사영도 아니다. \\(t\\)의 곱으로 주어지는 잉여체 해석을 이용하면 \\(K\\) 성분의 Ext는 모두 0이고, \\(R\\) 성분에서는 처음 0이 아닌 Ext가 차수 \\(1\\)이다. 유한 생성성 없이 표준 Auslander–Buchsbaum 공식을 적용할 수 없다.",
    "choices": [
      "\\((0,1)\\)",
      "\\((1,1)\\)",
      "\\((1,0)\\)",
      "\\((0,0)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca17.bh.ch09.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)는 체이다. \\(R=k[[x,y,z]]\\), \\(M=R/(x,y)\\), \\(N=R/(y,z)\\)이다. \\(\\sum_{i\\ge0}(-1)^i\\ell_R(\\operatorname{Tor}_i^R(M,N))\\)의 값은? 답은 정수로 입력하라.",
    "why": "\\(M\\)의 Koszul 분해를 \\(N=k[[x]]\\)과 텐서하면 \\((x,0)\\)의 Koszul 복합체가 된다. \\(x\\)는 정칙이므로 호몰로지는 차수 0과 1에서 각각 \\(k\\), 나머지는 영이다. 따라서 값은 0이다.",
    "written": {
      "type": "integer",
      "expected": "0"
    }
  }
]);
MA.challenge.assignTopics("bh",9,["ca17.bh.ch09"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca17.bh.ch08.q01",
  "ca17.bh.ch08.q02",
  "ca17.bh.ch08.q03",
  "ca17.bh.ch08.q04",
  "ca17.bh.ch08.q05",
  "ca17.bh.ch08.q06",
  "ca17.bh.ch08.q07",
  "ca17.bh.ch08.q08",
  "ca17.bh.ch08.q09",
  "ca17.bh.ch09.q01",
  "ca17.bh.ch09.q02",
  "ca17.bh.ch09.q03",
  "ca17.bh.ch09.q04",
  "ca17.bh.ch09.q05",
  "ca17.bh.ch09.q06",
  "ca17.bh.ch09.q07",
  "ca17.bh.ch09.q08",
  "ca17.bh.ch09.q09"
] });
