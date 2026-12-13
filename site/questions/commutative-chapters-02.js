// Original bilingual Atiyah–Macdonald chapter battles: rings, ideals, and modules.
'use strict';
MA.challenge.registerTopic("comm-atiyah-01.ch01",[
  {
    "id": "comm-atiyah-01.ch01.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환 \\(R=\\mathbb Z/30\\mathbb Z\\)에서 다음 아이디얼 중 소아이디얼인 것은 정확히 어느 것인가?",
    "why": "정수환의 몫환에서 \\(R/(d)\\cong\\mathbb Z/d\\mathbb Z\\)이다. 따라서 \\((5)\\)의 몫환은 체이므로 소아이디얼이다. 나머지 세 몫환은 각각 6, 10, 15를 법으로 하는 정수환이며 모두 영인자를 가진다.",
    "choices": [
      "\\((6)\\)",
      "\\((10)\\)",
      "\\((5)\\)",
      "\\((15)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "comm-atiyah-01.ch01.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(k\\)가 체이고 \\(I=(x^4,x^2y^3)\\subset k[x,y]\\)일 때, \\(I\\)의 근기 \\(\\sqrt I\\)는 무엇인가?",
    "why": "\\(x^4\\in I\\)이므로 \\(x\\in\\sqrt I\\)이다. 한편 \\(I\\subseteq(x)\\)이고 \\((x)\\)는 소아이디얼이므로 \\(\\sqrt I\\subseteq(x)\\)이다. 따라서 근기는 \\((x)\\)이다. 첫 번째 보기는 \\(y\\)를 잘못 포함하며, 세 번째와 네 번째 보기는 \\(x\\)를 포함하지 않는다.",
    "choices": [
      "\\((x,y)\\)",
      "\\((x)\\)",
      "\\((x^2)\\)",
      "\\((xy)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "comm-atiyah-01.ch01.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환 \\(\\mathbb Z/360\\mathbb Z\\)의 서로 다른 극대아이디얼의 개수를 정수로 입력하시오.",
    "why": "몫환의 아이디얼 대응정리에 따라 극대아이디얼은 360을 나누는 서로 다른 소수에 대응한다. \\(360=2^3\\cdot3^2\\cdot5\\)이므로 극대아이디얼은 \\((2),(3),(5)\\)의 세 개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "comm-atiyah-01.ch01.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=\\mathbb Z/72\\mathbb Z\\)에서 영멱근기 \\(\\sqrt{(0)}\\)에 속하는 원소의 개수를 정수로 입력하시오. 영원소도 포함한다.",
    "why": "\\(72=2^3\\cdot3^2\\)이므로 어떤 정수의 거듭제곱이 72의 배수가 되기 위한 필요충분조건은 그 정수가 2와 3 모두의 배수인 것이다. 따라서 영멱근기는 \\((6)\\)이며 원소의 개수는 \\(72/6=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "comm-atiyah-01.ch01.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원을 가진 가환환 \\(R\\)의 모든 아이디얼 \\(I,J\\)에 대하여 \\(I+J=R\\)이면 \\(I\\cap J=IJ\\)이다.",
    "why": "참이다. \\(a\\in I,b\\in J\\)에 대하여 \\(a+b=1\\)이 되도록 선택할 수 있다. 임의의 \\(z\\in I\\cap J\\)에 대해 \\(z=za+zb\\in IJ\\)이다. 반대 포함관계 \\(IJ\\subseteq I\\cap J\\)는 항상 성립한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "comm-atiyah-01.ch01.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R\\)을 단위원을 가진 영환이 아닌 가환환이라 하자. \\(R\\)의 모든 진아이디얼이 소아이디얼이라는 가정으로부터 반드시 성립하는 가장 정확한 결론은 무엇인가?",
    "why": "\\((0)\\)이 소아이디얼이므로 \\(R\\)은 정역이다. 영이 아닌 비가역원 \\(a\\)가 존재한다면 \\((a^2)\\)는 진아이디얼이다. 소아이디얼이라는 가정과 \\(a^2\\in(a^2)\\)로부터 \\(a\\in(a^2)\\)이다. 따라서 \\(a=a^2b\\)이고 정역에서 소거하면 \\(ab=1\\)이 되어 모순이다. 그러므로 \\(R\\)은 체이다. 체는 체가 아닌 정역일 수 없으며, 극대아이디얼은 하나뿐이고 영이 아닌 영멱원소도 없다.",
    "choices": [
      "\\(R\\)은 체이다.",
      "\\(R\\)은 체가 아닐 수도 있는 정역이다.",
      "\\(R\\)은 정확히 두 개의 극대아이디얼을 가진다.",
      "\\(R\\)은 영이 아닌 영멱원소를 가진다."
    ],
    "answerIndex": 0
  },
  {
    "id": "comm-atiyah-01.ch01.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)를 체, \\(R=k[x,y]/(xy)\\)라 하고 \\(\\bar x,\\bar y\\)를 각각 \\(x,y\\)의 잉여류라 하자. 다음 중 소아이디얼이지만 극대아이디얼은 아닌 것은 정확히 어느 것인가?",
    "why": "\\(R/(\\bar x)\\cong k[y]\\)는 정역이지만 체가 아니므로 네 번째 보기가 정답이다. \\(R\\) 자체는 영이 아닌 두 원소 \\(\\bar x,\\bar y\\)의 곱이 0이므로 정역이 아니다. 두 번째 아이디얼의 몫환은 \\(k\\)이므로 극대이다. 세 번째 아이디얼의 몫환은 \\(k[x]/(x^2)\\)이며 영이 아닌 영멱원소를 가지므로 정역이 아니다.",
    "choices": [
      "\\((0)\\)",
      "\\((\\bar x,\\bar y)\\)",
      "\\((\\bar x+\\bar y)\\)",
      "\\((\\bar x)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "comm-atiyah-01.ch01.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R\\)을 단위원을 가진 영환이 아닌 가환환이라 하고 \\(a\\in R\\)라 하자. 모든 \\(r\\in R\\)에 대해 \\(1-ra\\)가 가역원이다. 이 조건과 동치인 것은 다음 중 정확히 무엇인가?",
    "why": "\\(a\\)가 모든 극대아이디얼에 속하면 \\(1-ra\\)는 어느 극대아이디얼에도 속할 수 없으므로 가역원이다. 반대로 \\(a\\notin\\mathfrak m\\)인 극대아이디얼이 존재하면 체 \\(R/\\mathfrak m\\)에서 \\(a\\)의 역원을 나타내는 \\(r\\)을 선택하여 \\(1-ra\\in\\mathfrak m\\)을 얻으므로 모순이다. 첫 번째와 세 번째 조건은 서로 동치이지만 주어진 조건보다 강하다. 예를 들어 \\(k[[t]]\\)에서 \\(t\\)는 주어진 조건을 만족하지만 영멱원소가 아니다. 네 번째 조건은 \\(r=a^{-1}\\)을 대입하면 주어진 조건과 양립할 수 없다.",
    "choices": [
      "\\(a\\)가 영멱원소이다.",
      "\\(a\\)가 모든 극대아이디얼에 속한다.",
      "\\(a\\)가 모든 소아이디얼에 속한다.",
      "\\(a\\)가 가역원이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "comm-atiyah-01.ch01.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb F_3[x]/(x^2(x-1)^3(x+1))\\)에서 멱등원, 즉 \\(e^2=e\\)를 만족하는 원소의 개수를 정수로 입력하시오. 0과 1도 포함한다.",
    "why": "세 다항식 \\(x^2,(x-1)^3,x+1\\)은 쌍마다 서로소이다. 중국인의 나머지 정리에 의해 \\(R\\)은 세 몫환 \\(\\mathbb F_3[x]/(x^2)\\), \\(\\mathbb F_3[x]/((x-1)^3)\\), \\(\\mathbb F_3[x]/(x+1)\\)의 직접곱이다. 각 인자는 국소환이다. 국소환에서 멱등원 \\(e\\)에 대해 \\(e(1-e)=0\\)이고 \\(e,1-e\\) 중 하나는 가역원이므로 멱등원은 0과 1뿐이다. 각 성분에서 독립적으로 두 가지를 선택하므로 전체 개수는 \\(2^3=8\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.assignTopics("am",1,["comm-atiyah-01.ch01"]);
MA.challenge.registerTopic("comm-atiyah-01.ch02",[
  {
    "id": "comm-atiyah-01.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z\\)-가군 \\(M=\\mathbb Z/12\\mathbb Z\\oplus\\mathbb Z/18\\mathbb Z\\)의 소멸자 아이디얼 \\(\\operatorname{Ann}_{\\mathbb Z}(M)\\)은 무엇인가?",
    "why": "정수 \\(n\\)이 \\(M\\) 전체를 소멸시키려면 12와 18 모두의 배수여야 한다. 따라서 소멸자는 \\(12\\mathbb Z\\cap18\\mathbb Z=36\\mathbb Z\\)이다. 6과 30은 두 성분을 동시에 소멸시키지 못한다. 216은 두 성분을 소멸시키지만 \\(216\\mathbb Z\\)는 실제 소멸자의 진부분집합이다.",
    "choices": [
      "\\(6\\mathbb Z\\)",
      "\\(30\\mathbb Z\\)",
      "\\(36\\mathbb Z\\)",
      "\\(216\\mathbb Z\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "comm-atiyah-01.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R\\)을 단위원을 가진 영환이 아닌 가환환이라 하자. \\(R\\)-가군 준동형 \\(f:R^2\\to R\\)를 \\(f(u,v)=au+bv\\)로 정의한다. 이 사상이 전사이기 위한 필요충분조건은 무엇인가?",
    "why": "사상의 상은 정확히 \\(aR+bR=(a,b)\\)이다. 따라서 전사성과 두 번째 조건은 동치이다. 첫 번째와 세 번째 조건은 \\(a=b=0\\)에서 성립하지만 사상은 전사가 아니다. 네 번째 조건은 충분하지만 필요하지 않다. 예를 들어 \\(a=1,b=0\\)이어도 전사이다.",
    "choices": [
      "\\(ab=0\\)",
      "\\((a,b)=R\\)",
      "\\((a)\\cap(b)=(0)\\)",
      "\\(a\\)와 \\(b\\)가 모두 가역원이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "comm-atiyah-01.ch02.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z\\)-가군 \\((\\mathbb Z/14\\mathbb Z)\\otimes_{\\mathbb Z}(\\mathbb Z/21\\mathbb Z)\\)의 원소 개수를 정수로 입력하시오.",
    "why": "임의의 \\(\\mathbb Z\\)-가군 \\(N\\)에 대해 \\((\\mathbb Z/m\\mathbb Z)\\otimes_{\\mathbb Z}N\\cong N/mN\\)이다. 따라서 주어진 텐서곱은 \\(\\mathbb Z/\\gcd(14,21)\\mathbb Z\\cong\\mathbb Z/7\\mathbb Z\\)와 동형이다. 원소의 개수는 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "comm-atiyah-01.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(0\\to A\\to B\\to C\\to0\\)이 유한 \\(\\mathbb Z\\)-가군의 짧은 완전열이다. \\(|B|=180\\), \\(|C|=15\\)일 때 \\(|A|\\)를 정수로 입력하시오.",
    "why": "완전성에 의해 \\(A\\)는 \\(B\\to C\\)의 핵과 동형이고 \\(B/A\\cong C\\)이다. 따라서 유한군의 위수 공식으로부터 \\(|B|=|A||C|\\)이며 \\(|A|=180/15=12\\)이다. 완전열이 분할된다는 가정은 필요하지 않다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "comm-atiyah-01.ch02.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "짧은 완전열 \\(0\\to A\\to B\\xrightarrow{p} C\\to0\\)에서 \\(C\\)가 자유 \\(R\\)-가군이면 이 완전열은 분할된다.",
    "why": "\\(C\\)의 기저 원소마다 전사 \\(p\\)에 대한 원상을 택한다. 이 선택을 \\(R\\)-선형으로 연장해 사상 \\(s:C\\to B\\)를 얻으면 \\(p\\circ s=\\operatorname{id}_C\\)이므로 완전열은 분할된다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "comm-atiyah-01.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R\\)을 단위원을 가진 가환환, \\(J(R)\\)을 모든 극대아이디얼의 교집합이라 하자. \\(I\\subseteq J(R)\\)인 아이디얼 \\(I\\)와 유한 생성 \\(R\\)-가군 \\(M\\)에 대해 원소 \\(m_1,\\ldots,m_s\\in M\\)의 잉여류가 \\(M/IM\\)을 \\(R/I\\)-가군으로 생성한다. 반드시 성립하는 결론은 무엇인가?",
    "why": "\\(L=Rm_1+\\cdots+Rm_s\\)라 두면 가정에 의해 \\(M=L+IM\\)이다. 따라서 유한 생성 가군 \\(Q=M/L\\)은 \\(IQ=Q\\)를 만족한다. Nakayama 보조정리에 의해 \\(Q=0\\)이므로 \\(M=L\\)이다. 첫 번째와 세 번째 결론은 \\(R=\\mathbb Z/4\\mathbb Z\\), \\(I=(2)\\), \\(M=R/(2)\\), \\(s=1\\), \\(m_1=\\bar1\\)에서 실패한다. 두 번째 결론은 같은 \\(R,I\\)에 대해 \\(M=R\\), \\(m_1=1\\)로 두면 \\(IM=(2)\\ne0\\)이므로 실패한다.",
    "choices": [
      "\\(m_1,\\ldots,m_s\\)는 \\(M\\)의 기저이다.",
      "\\(IM=0\\)이다.",
      "\\(M\\cong R^s\\)이다.",
      "\\(m_1,\\ldots,m_s\\)는 \\(M\\)을 생성한다."
    ],
    "answerIndex": 3
  },
  {
    "id": "comm-atiyah-01.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)를 체, \\(R=k[t]/(t^3)\\), \\(\\bar t=t+(t^3)\\)라 하자. 포함사상 \\(i:(\\bar t)\\hookrightarrow R\\)에 \\(N=R/(\\bar t^2)\\)를 텐서하여 얻는 사상 \\(i\\otimes\\operatorname{id}_N\\)의 핵과 상의 \\(k\\)-벡터공간 차원을 순서쌍으로 나타내면 무엇인가?",
    "why": "일반적으로 \\(M\\otimes_RR/I\\cong M/IM\\)이다. 여기서 \\(I=(\\bar t^2)\\), \\(M=(\\bar t)\\)이므로 \\(IM=0\\)이다. 따라서 정의역은 \\((\\bar t)\\)와 동형이며 기저는 \\(\\bar t,\\bar t^2\\)이다. 유도된 사상은 \\(R/(\\bar t^2)\\)로의 자연스러운 사상으로, \\(\\bar t\\)는 영이 아닌 원소로 보내고 \\(\\bar t^2\\)는 0으로 보낸다. 따라서 핵과 상의 차원은 각각 1이다. 두 번째 보기는 핵을 누락했고, 세 번째 보기는 상을 누락했으며, 네 번째 보기는 정의역의 차원이 2라는 사실과 모순된다.",
    "choices": [
      "\\((1,1)\\)",
      "\\((0,2)\\)",
      "\\((2,0)\\)",
      "\\((0,1)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "comm-atiyah-01.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 \\(\\mathbb Z\\)-가군의 짧은 완전열 \\(0\\to\\mathbb Z/4\\mathbb Z\\to B\\to\\mathbb Z/4\\mathbb Z\\to0\\)이 존재한다고 하자. 가능한 가운데 가군 \\(B\\)의 동형류 전체를 정확히 나열한 것은 무엇인가?",
    "why": "완전성에 의해 \\(|B|=16\\)이다. 핵의 생성원 하나와 몫의 생성원의 원상 하나로 \\(B\\)를 생성할 수 있으므로 \\(B\\)는 최대 두 개의 생성원을 필요로 한다. 유한 생성 아벨군의 구조정리에 의해 가능한 동형류는 두 번째 보기에 나열된 세 가지뿐이다. 실제로 \\(\\mathbb Z/16\\mathbb Z\\)에서는 4가 생성하는 부분군, \\(\\mathbb Z/8\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\)에서는 \\((2,1)\\)이 생성하는 부분군, \\((\\mathbb Z/4\\mathbb Z)^2\\)에서는 첫 번째 성분을 핵으로 선택하면 모두 핵과 몫이 위수 4인 순환군이다. 가운데 사례에서 몫은 \\((1,0)\\)의 잉여류가 생성한다. 첫 번째 보기는 가운데 사례를 누락한다. 세 번째 보기에 포함된 \\(\\mathbb Z/4\\mathbb Z\\oplus(\\mathbb Z/2\\mathbb Z)^2\\)는 생성원 세 개가 필요하며 가능한 다른 사례들도 누락한다. 네 번째 보기는 비분할 완전열을 배제하므로 틀리다.",
    "choices": [
      "\\(\\mathbb Z/16\\mathbb Z\\), \\(\\mathbb Z/4\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/16\\mathbb Z\\), \\(\\mathbb Z/8\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\), \\(\\mathbb Z/4\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/8\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\), \\(\\mathbb Z/4\\mathbb Z\\oplus(\\mathbb Z/2\\mathbb Z)^2\\)",
      "\\(\\mathbb Z/4\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\)만 가능하다."
    ],
    "answerIndex": 1
  },
  {
    "id": "comm-atiyah-01.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)를 체, \\(R=k[x,y]/(x,y)^3\\)라 하고 \\(\\mathfrak m=(\\bar x,\\bar y)\\)라 하자. \\(R\\)-가군 \\(M=\\mathfrak m\\oplus\\mathfrak m^2\\)를 생성하는 데 필요한 원소의 최소 개수를 정수로 입력하시오.",
    "why": "\\(R\\)은 유일한 극대아이디얼 \\(\\mathfrak m\\)을 가진 국소환이고 \\(R/\\mathfrak m\\cong k\\)이다. \\(\\mathfrak mM=\\mathfrak m^2\\oplus\\mathfrak m^3=\\mathfrak m^2\\oplus0\\)이므로 \\(M/\\mathfrak mM\\cong(\\mathfrak m/\\mathfrak m^2)\\oplus\\mathfrak m^2\\)이다. 첫 번째 성분은 \\(\\bar x,\\bar y\\)의 잉여류를 기저로 가져 차원이 2이고, 두 번째 성분은 \\(\\bar x^2,\\bar x\\bar y,\\bar y^2\\)를 기저로 가져 차원이 3이다. 모든 생성집합은 이 5차원 몫벡터공간을 생성해야 한다. 반대로 Nakayama 보조정리에 의해 몫의 기저를 들어 올린 다섯 원소가 \\(M\\)을 생성한다. 따라서 최소 개수는 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("am",2,["comm-atiyah-01.ch02"]);
