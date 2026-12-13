// Original bilingual chapter battles for matsumura.
'use strict';
MA.challenge.registerTopic("ca05.matsumura.ch03",[
  {
    "id": "ca05.matsumura.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "포함 \\(\\mathbb Z\\subset\\mathbb Z[i]\\)에서 아이디얼 \\((2)\\)의 확대는 어떤 성질을 갖는가?",
    "why": "\\((2)=((1+i)^2)\\)이고 \\(1+i\\)는 소원이므로 확대는 일차 아이디얼이지만 소아이디얼은 아니다.",
    "choices": [
      "소아이디얼",
      "소가 아닌 일차 아이디얼",
      "단위 아이디얼",
      "영 아이디얼"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca05.matsumura.ch03.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "포함 \\(k[x]\\subset k[x,y]\\)에서 \\((y-x^2)\\)의 수축은? 여기서 \\(k\\)는 체이다.",
    "why": "대입 \\(y=x^2\\)의 핵이 해당 아이디얼이며 \\(k[x]\\) 위에서는 항등사상이다.",
    "choices": [
      "\\((x)\\)",
      "\\((x^2)\\)",
      "\\((0)\\)",
      "\\((1)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca05.matsumura.ch03.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\)에 대해 \\(A=k[t^4]\\), \\(B=k[t]\\)라 하자. \\(B\\)의 \\(A\\)-가군으로서의 최소 생성원 수는? 정수로 입력하시오.",
    "why": "나머지 차수에 따라 \\(1,t,t^2,t^3\\)이 자유기저이다. 분수체로 스칼라를 확장하면 차원이 4이므로 더 적게 생성할 수 없다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ca05.matsumura.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 단사 정수적 환 확장 \\(A\\subset B\\)에서 \\(A\\)의 모든 소아이디얼은 \\(B\\)의 어떤 소아이디얼의 수축이다.",
    "why": "이는 lying-over 정리이다. 단사성과 정수성이 가정되어 있다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca05.matsumura.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\)에 대해 \\(k[x]\\subset k[x,x^{-1}]\\)에서 \\((x)\\) 위에 놓이는 소아이디얼이 없는 이유는?",
    "why": "\\(x\\)가 확대환에서 단원이므로 \\((x)\\)를 포함하는 진아이디얼이 없다. 이 확장은 정수적이지 않다.",
    "choices": [
      "확장이 단사가 아니다",
      "기저환이 정역이 아니다",
      "확대환에 소아이디얼이 전혀 없다",
      "\\(x\\)가 확대환에서 단원이 된다"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca05.matsumura.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\mathbb Q[u]\\subset B=\\mathbb Q[t]\\)에서 \\(u=t^3\\)이다. \\((u-1)\\) 위에 놓이는 서로 다른 소아이디얼 수는? 정수로 입력하시오.",
    "why": "몫은 \\(\\mathbb Q[t]/(t^3-1)\\)이고 \\(t^3-1=(t-1)(t^2+t+1)\\)이다. 두 인수는 서로 다른 기약다항식이다. 몫의 모든 소아이디얼은 체 \\(A/(u-1)\\) 위에 놓인다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca05.matsumura.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수적 확장 \\(A\\subset B\\)에서 \\(P\\subsetneq Q\\)가 \\(B\\)의 소아이디얼이다. 반드시 성립하는 것은?",
    "why": "수축은 포함을 보존한다. 정수적 확장의 incomparability 정리에 의해 서로 비교 가능한 서로 다른 소아이디얼의 수축은 같을 수 없다.",
    "choices": [
      "\\(P\\cap A\\subsetneq Q\\cap A\\)",
      "두 수축은 항상 같다",
      "\\(P\\cap A\\)는 극대이다",
      "\\(Q\\cap A=(0)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca05.matsumura.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(A=\\mathbb F_5[x]\\), \\(B=A[y]/(y^2-x)\\)라 하자. 섬유환 \\(B/xB\\)에서 멱영인 원소의 개수를 정수로 입력하라. 0도 포함한다.",
    "why": "섬유환은 \\(\\mathbb F_5[y]/(y^2)\\)이다. 상수항이 0인 원소만 멱영이고 \\(y\\)의 계수는 다섯 가지이므로 답은 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ca05.matsumura.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(A=k[t^2,t^3]\\subset B=k[t]\\)이다. \\(I=(t^2)A\\)에 대해 옳은 것은?",
    "why": "\\(t\\)는 모닉 다항식 \\(X^2-t^2\\)의 근이므로 정수적이다. \\(t^3\\)은 \\(IB\\cap A\\)에 속하지만 \\(t\\)가 \\(A\\)에 없으므로 \\(I\\)에는 속하지 않는다.",
    "choices": [
      "확장은 정수적이지 않다",
      "\\(IB\\cap A=I\\)",
      "\\(IB\\cap A\\)는 \\(I\\)를 진포함한다",
      "\\(IB=B\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("matsumura",3,["ca05.matsumura.ch03"]);
MA.challenge.registerTopic("ca05.matsumura.ch04",[
  {
    "id": "ca05.matsumura.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(K=k(t)\\)에서 \\(v=\\operatorname{ord}_t\\)이고 \\(V=\\{0\\}\\cup\\{f:v(f)\\ge0\\}\\)이다. 다음 중 \\(V\\)의 단원은?",
    "why": "단원은 값이 0인 원소이다. \\(1+t\\)의 값은 0이다.",
    "choices": [
      "\\(t\\)",
      "\\(1+t\\)",
      "\\(t^{-1}\\)",
      "\\(0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca05.matsumura.ch04.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(V=\\mathbb F_7[t]_{(t)}\\)의 잉여체를 \\(\\mathbb F_7\\)과 동일시한다. \\((3t^2+t^4)/(2t^2+t^3)\\)의 잉여류를 \\(0\\)부터 \\(6\\) 사이의 정수로 입력하라.",
    "why": "\\(t^2\\)를 약분해 \\((3+t^2)/(2+t)\\)로 쓴 뒤 \\(t=0\\)을 대입한다. \\(\\mathbb F_7\\)에서 \\(2^{-1}=4\\)이므로 \\(3\\cdot4=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ca05.matsumura.ch04.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "분수체 \\(K\\)를 갖는 부치환 \\(V\\)에서 영이 아닌 \\(a,b\\in V\\)에 대해 \\(v(a)<v(b)\\)이다. 옳은 것은?",
    "why": "\\(v(b/a)>0\\)이므로 \\(b/a\\)는 극대 아이디얼에 속한다. 따라서 \\((b)\\)는 \\((a)\\)에 진포함된다.",
    "choices": [
      "\\((b)\\subsetneq(a)\\)",
      "\\((a)\\subsetneq(b)\\)",
      "\\((a)=(b)\\)",
      "두 아이디얼은 비교 불가능하다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca05.matsumura.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "분수체 \\(K\\)를 갖는 부치환 \\(V\\)의 임의의 두 아이디얼은 포함관계로 비교 가능하다.",
    "why": "비교 불가능하면 \\(a\\in I\\setminus J\\), \\(b\\in J\\setminus I\\)를 고를 수 있다. \\(a/b\\) 또는 \\(b/a\\)가 \\(V\\)에 속하므로 모순이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca05.matsumura.ch04.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(K=k(x,y)\\)에서 \\(R=k[x,y]_{(x,y)}\\)이다. \\(x\\)-진 부치환 \\(V=\\{0\\}\\cup\\{f:v_x(f)\\ge0\\}\\)에 대해 옳은 것은?",
    "why": "\\(R\\)의 분모는 상수항이 0이 아니므로 값 0이다. 따라서 \\(R\\subset V\\)이다. 그러나 극대 아이디얼의 수축은 \\((x)R\\)이며 \\(y\\)는 \\(V\\)의 단원이다.",
    "choices": [
      "\\(V\\)는 \\(R\\)을 지배한다",
      "\\(R\\)은 \\(V\\)에 포함되지 않는다",
      "\\(R\\subset V\\)이지만 \\(V\\)는 \\(R\\)을 지배하지 않는다",
      "\\(V=R\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca05.matsumura.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=k((x))((y))\\)에서 값군 \\(\\mathbb Z^2\\)에 사전식 순서를 주고 \\(v(f)=(\\operatorname{ord}_y f,\\operatorname{ord}_x a)\\)라 하자. \\(a\\)는 \\(f\\)의 첫 번째 영 아닌 \\(y\\) 계수이다. \\(V=\\{0\\}\\cup\\{f:v(f)\\ge(0,0)\\}\\)의 Krull 차원은? 정수로 입력하시오.",
    "why": "값군은 \\(x,y\\)의 값으로 생성되는 \\(\\mathbb Z^2\\) 전체이다. 볼록 부분군은 \\(0\\), \\(\\{0\\}\\times\\mathbb Z\\), \\(\\mathbb Z^2\\)뿐이다. 부치환의 소아이디얼과 볼록 부분군의 역순 대응에 의해 차원은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca05.matsumura.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "분수체 \\(K\\)를 갖는 부치환 \\(V\\)의 값군이 순서군 \\(\\mathbb Q\\) 전체이다. 극대 아이디얼 \\(M\\)에 대해 옳은 것은?",
    "why": "양의 값에는 최소 원소가 없으므로 \\(M\\)은 주아이디얼이 아니다. 모든 유한 생성 아이디얼은 값이 최소인 생성원 하나로 생성되므로 \\(M\\)은 유한 생성도 아니다.",
    "choices": [
      "\\(M=(0)\\)",
      "\\(M\\)은 영 아닌 주아이디얼이다",
      "\\(M\\)은 유한 생성이지만 주아이디얼이 아니다",
      "\\(M\\)은 유한 생성이 아니다"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca05.matsumura.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(K=k(t)\\)에서 \\(V=k[t]_{(t)}\\)이다. \\(I=(t^3)\\), \\(J=(t^7)\\)에 대해 \\(V\\)-가군 \\((I+J)/(IJ)\\)의 길이는? 정수로 입력하시오.",
    "why": "\\(I+J=(t^3)\\)이고 \\(IJ=(t^{10})\\)이다. 몫은 \\(V/(t^7)\\)과 동형이며 \\(t\\)의 거듭제곱에 따른 여과의 각 인자는 잉여체이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "ca05.matsumura.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "분수체 \\(K\\)를 갖는 부치환 \\(V\\)와 국소환 \\(R\\)에 대해 \\(R\\subset V\\subset K\\), \\(\\operatorname{Frac}(R)=K\\)이고 \\(V\\)가 \\(R\\)을 지배한다. \\(R\\) 자체도 부치환이면 반드시 성립하는 것은?",
    "why": "만약 \\(z\\in V\\setminus R\\)이면 \\(z^{-1}\\in R\\)이고 이는 \\(R\\)의 비단원이다. 지배에 의해 \\(z^{-1}\\)은 \\(V\\)의 극대 아이디얼에 속하지만 \\(z\\)가 \\(V\\)에 있으므로 단원이다. 모순이다.",
    "choices": [
      "\\(V\\)는 반드시 체이다",
      "\\(V=R\\)",
      "\\(R\\)의 극대 아이디얼은 반드시 영이다",
      "\\(V\\)는 반드시 이산 부치환이다"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("matsumura",4,["ca05.matsumura.ch04"]);
