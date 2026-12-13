// Original bilingual Eisenbud chapter battles: systems of parameters and Koszul homology.
'use strict';
MA.challenge.registerTopic("comm-eisenbud-02.ch10",[
  {
    "id": "comm-eisenbud-02.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\)에 대하여 \\(R=k[x,y,z]\\)라 하자. 아이디얼 \\(I=(xy,xz)\\) 위의 극소 소아이디얼들의 높이 집합은 무엇인가?",
    "why": "\\(I=x(y,z)\\)이므로 이를 포함하는 소아이디얼은 \\(x\\)를 포함하거나 \\(y,z\\)를 모두 포함한다. 따라서 극소 소아이디얼은 \\((x)\\)와 \\((y,z)\\)이며, 각각 높이가 1과 2이다.",
    "choices": [
      "\\(\\{1\\}\\)",
      "\\(\\{2\\}\\)",
      "\\(\\{1,2\\}\\)",
      "\\(\\{2,3\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "comm-eisenbud-02.ch10.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x,y]_{(x,y)}\\)에서 다음 중 매개변수계(system of parameters)를 이루는 순서쌍은 무엇인가?",
    "why": "\\(R\\)은 2차원 국소환이다. 두 원소가 매개변수계를 이루려면 그 몫환이 0차원이어야 한다. \\((x^2,y^3)\\)의 몫환은 유한 차원 \\(k\\)-벡터공간이다. 나머지 아이디얼은 각각 높이 1인 소아이디얼 \\((x),(y),(x+y)\\)에 포함된다.",
    "choices": [
      "\\((x^2,y^3)\\)",
      "\\((x^2,xy)\\)",
      "\\((xy,y^2)\\)",
      "\\((x+y,(x+y)^2)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "comm-eisenbud-02.ch10.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R=k[x_1,x_2,x_3,x_4,x_5]\\)라 하자. 아이디얼 \\(I=(x_1,x_2,x_3)\\)을 생성하는 데 필요한 원소의 최소 개수를 구하여라. 답은 정수로 입력하라.",
    "why": "\\(I\\)는 높이 3인 소아이디얼이다. 일반화된 Krull 높이 정리에 의해 생성원은 적어도 3개 필요하다. 주어진 세 원소가 실제로 생성하므로 최소 개수는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "comm-eisenbud-02.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R\\)이 4차원 Noetherian 국소환이고 \\(I\\)가 두 원소로 생성되는 진아이디얼이라고 하자. 반드시 성립하는 명제는 무엇인가?",
    "why": "일반화된 Krull 높이 정리는 두 원소로 생성된 아이디얼 위의 극소 소아이디얼의 높이를 2 이하로 제한한다. 극소성이 없는 소아이디얼에는 이 결론이 적용되지 않으며, 높이가 정확히 2일 필요도 없다.",
    "choices": [
      "\\(I\\) 위의 모든 소아이디얼의 높이는 2 이하이다.",
      "\\(I\\) 위의 모든 극소 소아이디얼의 높이는 정확히 2이다.",
      "\\(I\\)는 반드시 소아이디얼이다.",
      "\\(I\\) 위의 모든 극소 소아이디얼의 높이는 2 이하이다."
    ],
    "answerIndex": 3
  },
  {
    "id": "comm-eisenbud-02.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x,y,z,w]_{(x,y,z,w)}/(xy)\\)라 하자. \\(R\\)의 매개변수계에 포함되는 원소의 개수를 구하여라. 답은 정수로 입력하라.",
    "why": "\\((xy)\\) 위의 극소 소아이디얼은 \\((x)\\)와 \\((y)\\)이다. 두 성분의 차원은 모두 3이므로 \\(\\dim R=3\\)이다. 매개변수계의 길이는 국소환의 차원과 같다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "comm-eisenbud-02.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y,z]_{(x,y,z)}/(xy,xz)\\)라 하자. 다음 중 \\(R\\)의 매개변수계는 무엇인가? 각 변수는 몫환에서의 상을 나타낸다.",
    "why": "극소 성분은 \\(x=0\\)인 2차원 성분과 \\(y=z=0\\)인 1차원 성분이므로 \\(\\dim R=2\\)이다. \\(x+y=z=0\\)을 추가하면 \\(y=-x\\)이고 \\(xy=0\\)에서 \\(x^2=0\\)을 얻는다. 따라서 몫환은 0차원이다. 첫 번째 선택지는 \\(x\\)축을 남기고, 세 번째는 \\(z\\)축을 남기며, 네 번째는 \\(x=0,y+z=0\\)인 직선을 남긴다.",
    "choices": [
      "\\((y,z)\\)",
      "\\((x+y,z)\\)",
      "\\((x,y)\\)",
      "\\((x,y+z)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "comm-eisenbud-02.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y,z]_{(x,y,z)}/(xy)\\)에서 매개변수계 \\((x+y,z^3)\\)로 나눈 몫환의 \\(k\\)-벡터공간 차원을 구하여라. 답은 정수로 입력하라.",
    "why": "\\(y=-x\\)를 대입하면 \\(xy=0\\)은 \\(x^2=0\\)이 된다. 따라서 몫환은 \\(k[x,z]/(x^2,z^3)\\)와 동형이다. 이 환은 이미 국소 Artinian 환이므로 추가 국소화는 필요하지 않다. 기저는 \\(x^iz^j\\), \\(0\\le i<2\\), \\(0\\le j<3\\)으로 주어지므로 차원은 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "comm-eisenbud-02.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Noetherian 국소환 \\((R,\\mathfrak m)\\)의 차원이 4이고, \\(a\\in\\mathfrak m\\)에 대하여 \\(\\dim R/(a)=3\\)이다. 다음 중 반드시 가능한 것은 무엇인가?",
    "why": "3차원 국소환 \\(R/(a)\\)의 매개변수계 세 원소를 \\(R\\)로 들어 올리면 \\(a\\)와 함께 길이 4인 매개변수계를 이룬다. 차원 감소가 비영인자임을 뜻하지는 않는다. 예를 들어 다섯 변수의 다항식환을 원점에서 국소화한 뒤 \\((x^2,xy)\\)로 나눈 환은 4차원이고, \\(y\\)로 한 번 더 나누면 3차원이지만 \\(xy=0\\)이고 \\(x\\ne0\\)이다.",
    "choices": [
      "\\(a\\) 하나만으로 매개변수계를 구성하는 것",
      "\\(a\\)가 비영인자임을 결론짓는 것",
      "\\(a\\)에 세 원소를 추가하여 매개변수계를 구성하는 것",
      "\\(a\\)에 두 원소만 추가하여 매개변수계를 구성하는 것"
    ],
    "answerIndex": 2
  },
  {
    "id": "comm-eisenbud-02.ch10.q09",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Noetherian 국소환 \\((R,\\mathfrak m)\\)에서 \\(a\\in\\mathfrak m\\)가 비영인자라면, \\((a)\\)를 포함하는 모든 극소 소아이디얼의 높이는 1이다.",
    "why": "Krull의 주 아이디얼 정리에 의해 \\((a)\\) 위의 극소 소아이디얼은 높이가 1 이하이다. 극소 소아이디얼은 결합 소아이디얼이므로 비영인자를 포함할 수 없다. 따라서 이 경우 높이 0은 불가능하고 높이는 정확히 1이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("eisenbud",10,["comm-eisenbud-02.ch10"]);
MA.challenge.registerTopic("comm-eisenbud-02.ch17",[
  {
    "id": "comm-eisenbud-02.ch17.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x,y]_{(x,y)}\\)에서 다음 중 정칙열(regular sequence)은 무엇인가?",
    "why": "\\(x^2\\)는 정역 \\(R\\)에서 비영인자이다. 또한 \\(R/(x^2)\\)에서 \\(y\\)에 의한 곱셈은 단사이다. 첫 번째 선택지에서는 \\(x\\)가 두 번째 원소를 소멸시키고, 두 번째에서는 \\(y\\)가 두 번째 원소를 소멸시킨다. 네 번째에서는 두 번째 원소의 상이 0이다.",
    "choices": [
      "\\((x^2,xy)\\)",
      "\\((xy,x)\\)",
      "\\((x^2,y)\\)",
      "\\((x,x^2+y x)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "comm-eisenbud-02.ch17.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(K_\\bullet(x,y;R)\\)의 표준 기저를 \\(e_1,e_2\\)라 하고 \\(d(e_1)=x\\), \\(d(e_2)=y\\)라 하자. 표준 부호 규약에서 \\(d(e_1\\wedge e_2)\\)는 무엇인가? 여기서 \\(R=\\mathbb Q[x,y]\\)이다.",
    "why": "Koszul 미분의 graded Leibniz 규칙에 의해 \\(d(e_1\\wedge e_2)=d(e_1)e_2-e_1d(e_2)=xe_2-ye_1\\)이다. 이 원소에 미분을 다시 적용하면 \\(xy-yx=0\\)이다.",
    "choices": [
      "\\(xe_2-ye_1\\)",
      "\\(ye_2-xe_1\\)",
      "\\(xe_2+ye_1\\)",
      "\\(xe_1-ye_2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "comm-eisenbud-02.ch17.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "다섯 원소에 대한 Koszul 복합체 \\(K_\\bullet(a_1,a_2,a_3,a_4,a_5;R)\\)에서 \\(R\\ne0\\)인 가환환이라 하자. 자유 가군 \\(K_2\\)의 랭크를 구하여라. 답은 정수로 입력하라.",
    "why": "\\(K_2=\\bigwedge^2 R^5\\)이다. 표준 기저는 \\(e_i\\wedge e_j\\), \\(i<j\\)이므로 랭크는 \\(\\binom{5}{2}=10\\)이다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "comm-eisenbud-02.ch17.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[t]/(t^7)\\)에서 한 원소 \\(t^3\\)에 대한 Koszul 복합체를 생각하자. \\(\\dim_k H_1(K_\\bullet(t^3;R))\\)을 구하여라. 답은 정수로 입력하라.",
    "why": "한 원소에 대한 Koszul 복합체의 1차 호몰로지는 그 원소의 소멸자이다. \\(t^3\\)을 곱했을 때 0이 되는 원소들은 \\((t^4)\\)를 이루며, 기저는 \\(t^4,t^5,t^6\\)이다. 따라서 차원은 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "comm-eisenbud-02.ch17.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x,y]\\)에서 Koszul 복합체 \\(K_\\bullet(x,y;R)\\)의 호몰로지를 올바르게 나타낸 것은 무엇인가?",
    "why": "\\(x,y\\)는 정칙열이다. 정칙열에 대한 Koszul 복합체는 그 원소들로 생성된 아이디얼의 몫환의 자유 분해를 제공한다. 따라서 \\(H_0=R/(x,y)\\cong k\\)이고 양의 차수 호몰로지는 모두 0이다.",
    "choices": [
      "\\(H_0=0,\\ H_1=k,\\ H_2=0\\)",
      "\\(H_0=k,\\ H_1=k,\\ H_2=0\\)",
      "\\(H_0=k,\\ H_1=0,\\ H_2=k\\)",
      "\\(H_0=k,\\ H_1=0,\\ H_2=0\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "comm-eisenbud-02.ch17.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y]\\)에서 \\(K_\\bullet(x^2,xy;R)\\)의 1차 호몰로지를 \\(R\\)-가군으로 계산하면 무엇인가?",
    "why": "1차 순환은 \\(ax^2+bxy=0\\)을 만족하는 \\((a,b)\\)이다. 정역에서 \\(x\\)를 소거하면 \\(ax+by=0\\)이고, \\(x,y\\)가 서로소이므로 모든 해는 \\((-yc,xc)\\)이다. 1차 경계는 \\((-xyc,x^2c)=x(-yc,xc)\\)이다. 따라서 순환가군은 \\(R\\), 경계가군은 그 안의 \\(xR\\)에 대응하여 호몰로지는 \\(R/(x)\\)이다.",
    "choices": [
      "\\(0\\)",
      "\\(R/(x)\\)",
      "\\(R/(y)\\)",
      "\\(R/(x,y)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "comm-eisenbud-02.ch17.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y]/(x^2,y^2)\\)라 하자. 두 원소 \\(x,y\\)에 대한 Koszul 복합체의 1차 호몰로지의 \\(k\\)-벡터공간 차원을 구하여라. 답은 정수로 입력하라.",
    "why": "\\(R\\)의 기저는 \\(1,x,y,xy\\)이다. \\(d_1:R^2\\to R\\)의 상은 \\((x,y)\\)이며 차원은 3이다. 따라서 \\(\\dim_k\\ker d_1=8-3=5\\)이다. \\(d_2(r)=(-yr,xr)\\)의 핵은 \\(x,y\\)를 모두 곱했을 때 0이 되는 원소들로, \\(xy\\)가 생성하는 1차원 공간이다. 따라서 \\(\\dim_k\\operatorname{im}d_2=4-1=3\\)이고, \\(\\dim_k H_1=5-3=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "comm-eisenbud-02.ch17.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Noetherian 국소환 \\((R,\\mathfrak m)\\)에서 \\(a,b\\in\\mathfrak m\\)가 정칙열이고 \\(S=R/(a,b)\\)라 하자. 중복 원소를 추가한 Koszul 복합체 \\(K_\\bullet(a,b,a+b;R)\\)의 호몰로지는 무엇인가?",
    "why": "세 번째 기저를 \\(e_3-e_1-e_2\\)로 바꾸면 그 미분은 0이다. 따라서 주어진 Koszul 복합체는 \\(K_\\bullet(a,b,0;R)\\)와 동형이다. 이는 \\(K_\\bullet(a,b;R)\\)와 영미분을 갖는 한 원소 Koszul 복합체의 텐서곱이다. 따라서 각 차수의 호몰로지는 \\(H_i(K(a,b))\\oplus H_{i-1}(K(a,b))\\)이다. 정칙열에 대한 Koszul 복합체의 양의 차수 호몰로지는 소멸하므로 0차와 1차에만 각각 \\(S\\)가 남는다.",
    "choices": [
      "\\(H_0=S,\\ H_i=0\\ (i\\ge1)\\)",
      "\\(H_0=S,\\ H_1=0,\\ H_2=S,\\ H_3=0\\)",
      "\\(H_0=S,\\ H_1=S,\\ H_2=H_3=0\\)",
      "\\(H_0=S,\\ H_1=S^2,\\ H_2=S,\\ H_3=0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "comm-eisenbud-02.ch17.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "임의의 Noetherian 국소환 \\((R,\\mathfrak m)\\)에서 \\(a,b\\in\\mathfrak m\\)에 대한 Koszul 복합체가 \\(H_2(K_\\bullet(a,b;R))=0\\)을 만족하면, \\(a,b\\)는 반드시 정칙열이다.",
    "why": "\\(R=k[x]_{(x)}\\), \\(a=x\\), \\(b=0\\)을 취한다. \\(x\\)가 비영인자이므로 \\(x\\)와 \\(0\\)을 동시에 소멸시키는 원소는 0뿐이고, 따라서 \\(H_2=0\\)이다. 그러나 \\(R/(x)\\cong k\\)에서 두 번째 원소가 0이므로 정칙열은 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("eisenbud",17,["comm-eisenbud-02.ch17"]);
