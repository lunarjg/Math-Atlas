// Original bilingual chapter battles for matsumura.
'use strict';
MA.challenge.registerTopic("ca06.matsumura.ch06",[
  {
    "id": "ca06.matsumura.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(k\\)를 체라 하자. \\(R=k[x,y]/(xy)\\)에서 정칙원은?",
    "why": "\\(R\\)은 두 좌표축의 좌표환이며 극소 소아이디얼은 \\((x),(y)\\)이다. 영인자는 그 합집합이고 \\(x+y\\)는 어느 쪽에도 속하지 않는다.",
    "choices": [
      "\\(x\\)",
      "\\(y\\)",
      "\\(x+y\\)",
      "\\(x^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca06.matsumura.ch06.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(k\\)를 체라 하자. \\(k[x,y]\\)에서 정칙열인 것은?",
    "why": "\\(x^2\\)는 영인자가 아니고 그 몫환은 \\(k[y]\\) 위 자유 모듈이므로 \\(y\\)도 영인자가 아니다. 나머지는 두 번째 원소가 몫에서 영인자이다.",
    "choices": [
      "\\((x,xy)\\)",
      "\\((x^2,y)\\)",
      "\\((xy,x)\\)",
      "\\((y,y^2)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca06.matsumura.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)를 체라 하자. \\(R=k[x,y]_{(x,y)}\\)에서 \\(x^2,y^2\\)가 생성하는 아이디얼과 \\(x^2,xy,y^2\\)가 생성하는 아이디얼을 비교한다. 첫 번째 몫에서 0이 아니지만 두 번째 몫에서는 0인 원소는?",
    "why": "첫 몫의 \\(k\\)-기저는 \\(1,x,y,xy\\)이고 두 번째 몫에서는 혼합항 \\(xy\\)도 사라진다.",
    "choices": [
      "\\(x\\)",
      "\\(x^2\\)",
      "\\(xy\\)",
      "\\(1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca06.matsumura.ch06.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)를 체라 하자. 정칙열 \\((x,y)\\)를 \\(k[x,y]_x\\)로 국소화하면 생성 아이디얼이 진아이디얼이어야 한다는 정의 아래 여전히 정칙열이다.",
    "why": "\\(x\\)가 단원이 되므로 생성 아이디얼은 전체 환이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca06.matsumura.ch06.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)를 체라 하자. \\(R=k[x,y,z]/(xz,yz)\\)에서 \\(x\\)를 뒤집은 환의 정칙열은?",
    "why": "\\(R_x=k[x,x^{-1},y]\\)이다. \\(y,x-1\\)은 차례로 영인자가 아니며 진아이디얼을 생성한다. 다른 보기에는 단원 또는 영이 포함된다.",
    "choices": [
      "\\((z,y)\\)",
      "\\((x,y)\\)",
      "\\((y,z)\\)",
      "\\((y,x-1)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca06.matsumura.ch06.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k=\\mathbb F_5\\), \\(R=k[x,y,z]/(xz,z^2)\\)라 하자. \\(a\\in k\\) 중 \\((y,x-a)\\)가 정칙열이 되는 값은 몇 개인가? 정수로 입력하라.",
    "why": "\\(y\\)는 다항식 변수이므로 정칙이다. \\(R/(y)\\cong k[x]\\oplus kz\\)에서 \\(x-a\\)는 첫 성분에는 단사, 둘째 성분에는 \\(-a\\)로 작용한다. 생성 아이디얼은 모든 \\(a\\)에 대해 진아이디얼이므로 \\(a\\ne0\\)인 4가지가 답이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ca06.matsumura.ch06.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)를 체라 하자. \\(R=k[x,y]\\times k[z]\\)에서 \\(a=(x,0)\\), \\(b=(y,1)\\)이다. 생성 아이디얼이 진아이디얼이어야 한다는 정의로, 두 순서 \\((a,b)\\)와 \\((b,a)\\)의 정칙성을 비교하라.",
    "why": "\\(a\\)는 두 번째 성분을 소멸시킨다. \\(b\\)는 정칙이고 그 몫은 \\(k[x]\\)이며 \\(a\\)의 상은 \\(x\\)이다. 따라서 역순만 정칙열이다.",
    "choices": [
      "둘 다 정칙열",
      "원래 순서만 정칙열",
      "역순만 정칙열",
      "둘 다 정칙열 아님"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca06.matsumura.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)를 체라 하자. \\(R=k[x,y,z]_{(x,y,z)}/(x^2,xy)\\)에서 극대 아이디얼에 속하는 정칙열의 최대 길이는? 정수로 입력하라.",
    "why": "\\(z\\)는 다항식 변수이므로 정칙이다. 그 몫에서 영이 아닌 \\(x\\)의 상을 극대 아이디얼 전체가 죽이므로 깊이는 0이다. 깊이 감소 정리에 따라 원래 깊이는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ca06.matsumura.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)를 체라 하자. \\(R=k[x,y]_{(x,y)}\\)에서 \\(I=(x^2,xy,y^3)\\)이다. \\(I\\) 안의 정칙열 최대 길이와 \\(R/I\\)의 길이의 곱은? 정수로 입력하라.",
    "why": "\\((x^2,y^3)\\)는 정칙열이고 차원 2가 상한이다. 몫의 기저는 \\(1,x,y,y^2\\)이므로 곱은 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.assignTopics("matsumura",6,["ca06.matsumura.ch06"]);
MA.challenge.registerTopic("ca06.matsumura.ch07",[
  {
    "id": "ca06.matsumura.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(k\\)를 체라 하자. \\(k[x,y]_{(x,y)}/(y-x^2)\\)의 정칙성은?",
    "why": "\\(y=x^2\\)를 대입하면 \\(k[x]_{(x)}\\)이고 차원과 매장 차원이 모두 1이다.",
    "choices": [
      "1차원 정칙국소환",
      "2차원 정칙국소환",
      "1차원 비정칙국소환",
      "0차원 비정칙국소환"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca06.matsumura.ch07.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(k\\)를 체라 하자. \\(R=k[x,y,z]_{(x,y,z)}/(x^2+y^3,z-xy)\\)의 매장 차원은? 정수로 입력하라.",
    "why": "극대 아이디얼의 제곱을 법으로 하면 유일한 선형 관계는 \\(z=0\\)이다. 따라서 \\(x,y\\)의 상이 기저이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca06.matsumura.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)를 체라 하자. 정칙환이지만 정역이 아닌 예는?",
    "why": "\\(k\\times k\\)의 모든 소아이디얼에서의 국소화는 체이다. 다른 보기들은 각각 원점에서 비정칙이다.",
    "choices": [
      "\\(k[t]/(t^2)\\)",
      "\\(k\\times k\\)",
      "\\(k[x,y]/(xy)\\)",
      "\\(k[t^2,t^3]\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca06.matsumura.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R\\)이 Noetherian 정칙국소환이고 \\(\\mathfrak p\\)가 높이 1인 소아이디얼이면, \\(R_{\\mathfrak p}\\)의 극대 아이디얼은 한 원소로 생성된다.",
    "why": "국소화는 정칙국소환이고 그 차원은 \\(\\operatorname{ht}(\\mathfrak p)=1\\)이다. 정칙성에 의해 극대 아이디얼의 최소 생성원 수는 이 차원과 같다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca06.matsumura.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)를 체라 하자. \\(R=k[x,y]/(xy)\\)의 소아이디얼 \\(\\mathfrak p=(x)\\)에서의 국소화는?",
    "why": "\\(y\\)가 단원이므로 \\(x=0\\)이고 나머지 모든 영이 아닌 \\(k[y]\\) 원소도 뒤집힌다.",
    "choices": [
      "\\(k[y]\\)",
      "\\(k[x,y]_{(x,y)}\\)",
      "\\(k[x]/(x^2)\\)",
      "\\(k(y)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca06.matsumura.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)가 표수 0인 체이고 \\(R=k[u,v,w]_{(u,v,w)}/(uv-w^2)\\)이다. 옳은 것은?",
    "why": "이 환은 \\(k[s,t]\\)에서 부호 동시 반전의 불변환을 국소화한 것이다. 불변환은 정규 정역이다. 차원은 2, 매장 차원은 3이므로 비정칙이다.",
    "choices": [
      "정칙국소환",
      "정역이지만 정규가 아님",
      "정규 정역이지만 비정칙",
      "정역이 아님"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca06.matsumura.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)를 체라 하자. \\(R=k[x,y,z]/(xy)\\)의 비정칙 소아이디얼 전체는?",
    "why": "\\(x,y\\) 중 하나가 소아이디얼 밖이면 국소화는 다항식환의 국소화이다. 둘 다 안에 있으면 두 원소가 국소화에서도 영이 아닌 영인자로 남아 정칙국소환일 수 없다.",
    "choices": [
      "\\(V(x)\\)",
      "\\(V(x,y)\\)",
      "\\(V(z)\\)",
      "\\(\\varnothing\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca06.matsumura.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)를 체라 하자. \\(R=k[a,b,c,d]_{(a,b,c,d)}/(ab-cd,a-b)\\)에서 매장 차원에서 Krull 차원을 뺀 값은? 정수로 입력하라.",
    "why": "\\(b=a\\)를 제거하면 세 변수의 국소 다항식환에서 영이 아닌 이차식 하나로 나눈다. 차원은 2이고 선형 관계가 없어 매장 차원은 3이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ca06.matsumura.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k\\)를 체라 하자. \\(R=k[x,y]_{(x,y)}\\)의 아이디얼 \\(I=(x^3,x^2y,xy^2,y^4)\\)의 최소 생성원 수는? 정수로 입력하라.",
    "why": "Nakayama 보조정리에 의해 \\(\\dim_k I/\\mathfrak m I\\)를 구한다. 네 단항식 중 어느 것도 다른 생성원의 양의 차수 단항식 배수가 아니므로 네 상은 독립이며 생성한다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("matsumura",7,["ca06.matsumura.ch07"]);
