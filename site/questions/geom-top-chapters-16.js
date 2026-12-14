// Original bilingual chapter battles for lickorish-kt.
'use strict';
MA.challenge.registerTopic("gt16.lickorish.ch13",[
  {
    "id": "gt16.lickorish.ch13.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "수술 링크의 linking matrix가 \\(\\begin{pmatrix}2&1\\\\1&0\\end{pmatrix}\\)이다. 양의 고윳값과 음의 고윳값의 개수는?",
    "why": "행렬식이 \\(-1\\)이므로 두 고윳값의 부호가 반대이다.",
    "choices": [
      "(2,0)",
      "(1,1)",
      "(0,2)",
      "(1,0)"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt16.lickorish.ch13.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Kirby 색의 수술 평가를 \\(F(L)\\), 양·음의 1-framed unknot 평가를 각각 \\(u,v\\ne0\\)라 하자. 양·음의 관성지수가 \\(p,n\\)일 때 두 종류의 blow-up에 불변인 정규화는? 영이 아닌 임의의 두 인자에 대해 성립하는 공식을 고르라.",
    "why": "각 blow-up은 평가에 해당 unknot 인자를 곱하고 해당 관성지수를 1 증가시킨다.",
    "choices": [
      "\\(F u^p v^n\\)",
      "\\(F/(u^n v^p)\\)",
      "\\(F/(u^p v^n)\\)",
      "\\(F/(uv)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt16.lickorish.ch13.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 수술 행렬이 \\(\\operatorname{diag}(2,6)\\)일 때 첫 정수 호몰로지군은?",
    "why": "수술 행렬의 cokernel을 취하면 된다.",
    "choices": [
      "\\(\\mathbb Z/2\\oplus\\mathbb Z/6\\)",
      "\\(\\mathbb Z/12\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt16.lickorish.ch13.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 수술 행렬이 \\(B=\\begin{pmatrix}2&1&0\\\\1&4&1\\\\0&1&2\\end{pmatrix}\\)이다. 결과 \\(3\\)-다양체의 \\(\\mathbb F_2\\) 계수 첫째 Betti 수를 구하라.",
    "why": "\\(\\mathbb F_2\\) 위에서 첫째 호몰로지는 \\(B\\)를 법 \\(2\\)로 줄인 행렬의 여핵이다. 그 행렬의 첫째 행과 셋째 행은 같고 둘째 행은 이들과 독립이므로 랭크는 \\(2\\)이다. 여핵의 차원은 \\(3-2=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "gt16.lickorish.ch13.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "수술 링크의 한 성분의 프레이밍 부호는 그 성분을 다른 성분 위로 핸들 슬라이드해도 항상 그대로이다.",
    "why": "연결수가 \\(0\\)인 분리된 두 성분의 프레이밍을 \\(1,-2\\)로 잡는다. 첫 성분을 둘째 성분 위로 슬라이드하면 새 대각성분은 \\(1+(-2)+2\\cdot0=-1\\)이어서 부호가 바뀐다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt16.lickorish.ch13.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(F\\)가 handle slide에 불변이고 split ±1 unknot 추가 시 각각 \\(u,v\\ne0\\)를 곱한다고 하자. \\(uv\\ne1\\)이다. \\(F\\ne0\\)인 링크에 양·음 blow-up을 하나씩 하면 \\(F/u^{\\sigma}\\)는 어떻게 변하는가?",
    "why": "서명은 그대로지만 평가는 \\(uv\\)배가 된다. 서명만으로는 이 정규화가 충분하지 않다.",
    "choices": [
      "불변",
      "u배",
      "v배",
      "uv배"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt16.lickorish.ch13.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "수술 행렬 \\(B=\\begin{pmatrix}0&2\\\\2&0\\end{pmatrix}\\)에 handle slide를 적용하고 split +1 unknot을 추가한다. 반드시 유지되는 것은?",
    "why": "정수 unimodular 합동과 단위 블록 추가는 cokernel을 보존한다. 서명과 크기, 양의 관성지수는 증가한다.",
    "choices": [
      "서명",
      "첫 정수 호몰로지군",
      "행렬 크기",
      "양의 관성지수"
    ],
    "answerIndex": 1
  },
  {
    "id": "gt16.lickorish.ch13.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "수술 행렬 \\(B=\\begin{pmatrix}2&1&0\\\\1&2&1\\\\0&1&-1\\end{pmatrix}\\)의 서명에서 첫 정수 호몰로지군의 위수를 빼라.",
    "why": "선도 주행렬식은 \\(2,3,-5\\)이다. LDL 피벗 부호는 +,+,-이므로 서명 1, 호몰로지 위수 5, 차는 -4이다.",
    "written": {
      "type": "integer",
      "expected": "-4"
    }
  },
  {
    "id": "gt16.lickorish.ch13.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "수술 행렬 \\(B=\\begin{pmatrix}4&1\\\\1&3\\end{pmatrix}\\)에 대해 연결형식의 부호 관례를 \\(\\lambda([x],[y])=x^{\\mathsf T}B^{-1}y\\bmod\\mathbb Z\\)로 정한다. 표준기저를 \\(e_1,e_2\\)라 하고, \\(\\lambda([e_1+e_2],[e_2])\\)의 \\([0,1)\\) 안의 대표값을 \\(r\\)이라 할 때 \\(11r\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(B^{-1}=\\tfrac1{11}\\begin{pmatrix}3&-1\\\\-1&4\\end{pmatrix}\\)이다. 따라서 \\((e_1+e_2)^{\\mathsf T}B^{-1}e_2=3/11\\)이며 이미 원하는 범위 안에 있다. 답은 \\(3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("lickorish-kt",13,["gt16.lickorish.ch13"]);
MA.challenge.registerTopic("gt16.lickorish.ch14",[
  {
    "id": "gt16.lickorish.ch14.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Kauffman bracket의 loop 인자 \\(\\delta=-A^2-A^{-2}\\)를 사용한다. \\(A=1\\), unknot 평가 1일 때 4성분 unlink의 평가는?",
    "why": "\\(\\delta^3=(-2)^3=-8\\)이다.",
    "choices": [
      "8",
      "16",
      "-8",
      "-16"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt16.lickorish.ch14.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양의 curl의 bracket 인자가 \\(-A^3\\)일 때 writhe가 2인 유향 도표의 Jones 정규화 인자는?",
    "why": "\\((-A^3)^{-2}=A^{-6}\\)이다.",
    "choices": [
      "\\(A^{-6}\\)",
      "\\(A^6\\)",
      "\\(-A^{-6}\\)",
      "\\(A^{-2}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt16.lickorish.ch14.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Temperley–Lieb 대수에서 \\(e^2=\\delta e\\), \\(\\delta\\ne0\\)이다. \\(1-ce\\)가 \\(e\\)를 소거하려면 \\(c\\)는?",
    "why": "\\((1-ce)e=(1-c\\delta)e\\)이다. 여기서 표준 생성원은 0이 아니다.",
    "choices": [
      "\\(0\\)",
      "\\(2/\\delta\\)",
      "\\(-1/\\delta\\)",
      "\\(1/\\delta\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt16.lickorish.ch14.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양자차원을 \\(d_0=1,d_1=2,d_{j+1}=2d_j-d_{j-1}\\)로 특수화한다. \\(d_5\\)를 구하라. 답은 정수로 입력하라.",
    "why": "귀납적으로 \\(d_j=j+1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "gt16.lickorish.ch14.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\delta=0\\)인 표준 2-strand Temperley–Lieb 대수에서 \\(1-ce\\) 꼴의 원소는 어떤 복소수 \\(c\\)에 대해서도 \\(e\\)를 소거하지 못한다.",
    "why": "\\(e^2=0\\)이고 \\(e\\ne0\\)이므로 곱은 항상 \\(e\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "gt16.lickorish.ch14.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(e^2=2e\\), \\(R=2-e\\), \\(T(1)=4,T(e)=2\\)인 닫힘 평가 모형에서 \\(T(R^3)\\)은?",
    "why": "\\(P=e/2\\)는 멱등원이고 \\(R=2(1-P)\\)이다. 따라서 \\(T(R^3)=8(4-1)=24\\)이다.",
    "choices": [
      "8",
      "16",
      "24",
      "32"
    ],
    "answerIndex": 2
  },
  {
    "id": "gt16.lickorish.ch14.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(d_0=1,d_1=\\sqrt2,d_{j+1}=\\sqrt2 d_j-d_{j-1}\\)이다. Jones–Wenzl 재귀에서 \\(f_{n+1}\\)을 만들 때 \\(d_n\\)으로 나눈다고 하자. 처음으로 분모가 0이 되는 projector는?",
    "why": "\\(d_2=1,d_3=0\\)이므로 \\(f_4\\)에서 처음 문제가 생긴다.",
    "choices": [
      "\\(f_1\\)",
      "\\(f_2\\)",
      "\\(f_3\\)",
      "\\(f_4\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "gt16.lickorish.ch14.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "세 줄 Temperley–Lieb 대수에서 \\(e_i^2=2e_i\\) 및 \\(e_1e_2e_1=e_1,\\ e_2e_1e_2=e_2\\)라 하자. 선형 닫힘 평가 \\(T\\)는 \\(T(e_i)=4\\), \\(T(e_1e_2)=T(e_2e_1)=2\\)를 만족한다. \\(R=e_1e_2-e_2e_1\\)에 대해 \\(T(R^2)\\)를 구하라. 답은 정수로 입력하라.",
    "why": "\\((e_1e_2)^2=e_1e_2\\), \\((e_2e_1)^2=e_2e_1\\)이며 가운데 두 교차항은 각각 \\(2e_1,2e_2\\)이다. 따라서 \\(T(R^2)=2+2-2\\cdot4-2\\cdot4=-12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-12"
    }
  },
  {
    "id": "gt16.lickorish.ch14.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathrm{SU}(2)\\) 레벨 \\(2\\)에서 세 색의 양자 차원은 \\(1,\\sqrt2,1\\), 비틀림 인자는 \\(1,e^{3\\pi i/8},-1\\)이라고 하자. 프레이밍 \\(m\\)을 가진 자명매듭의 Kirby 색 평가가 \\(F_m=\\sum_j d_j^2\\theta_j^m\\)일 때 \\(|F_4|^2\\)를 구하라. 답은 정수로 입력하라.",
    "why": "두 끝 색의 기여는 각각 \\(1\\)이다. 가운데 색의 양자 차원 제곱은 \\(2\\)이고 비틀림의 네제곱이 \\(e^{3\\pi i/2}=-i\\)이므로 \\(F_4=2-2i\\)이다. 절댓값 제곱은 \\(8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.assignTopics("lickorish-kt",14,["gt16.lickorish.ch14"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "gt16.lickorish.ch13.q01",
  "gt16.lickorish.ch13.q02",
  "gt16.lickorish.ch13.q03",
  "gt16.lickorish.ch13.q04",
  "gt16.lickorish.ch13.q05",
  "gt16.lickorish.ch13.q06",
  "gt16.lickorish.ch13.q07",
  "gt16.lickorish.ch13.q08",
  "gt16.lickorish.ch13.q09",
  "gt16.lickorish.ch14.q01",
  "gt16.lickorish.ch14.q02",
  "gt16.lickorish.ch14.q03",
  "gt16.lickorish.ch14.q04",
  "gt16.lickorish.ch14.q05",
  "gt16.lickorish.ch14.q06",
  "gt16.lickorish.ch14.q07",
  "gt16.lickorish.ch14.q08",
  "gt16.lickorish.ch14.q09"
] });
