// Original bilingual chapter battles for altman-kleiman.
'use strict';
MA.challenge.registerTopic("ca16.altman.ch17",[
  {
    "id": "ca16.altman.ch17.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x,y]\\), \\(M=R/(x)\\)에서 연관 소 아이디얼은? 여기서 \\(k\\)는 체이다.",
    "why": "\\(M\\)은 \\(k[y]\\) 위 자유 계수 1 모듈이므로 모든 비영 원소의 소멸자는 \\((x)\\)이다.",
    "choices": [
      "\\((0)\\)",
      "\\((x)\\)",
      "\\((y)\\)",
      "\\((x,y)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca16.altman.ch17.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[t]\\)에서 \\(R/(t^2(t-1)^3)\\)의 서로 다른 연관 소 아이디얼 개수는? 여기서 \\(k\\)는 체이다. 답은 정수로 입력하라.",
    "why": "중국인의 나머지 정리로 두 일차 소 아이디얼의 거듭제곱 몫으로 분해된다. 각각 하나의 연관 소 아이디얼을 갖는다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca16.altman.ch17.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x,y]\\), \\(M=R/(x^2,xy)\\)에서 \\(\\bar x\\)의 소멸자는? 여기서 \\(k\\)는 체이다.",
    "why": "아이디얼 몫 \\((x^2,xy):x=(x,y)\\)이다.",
    "choices": [
      "\\((x)\\)",
      "\\((y)\\)",
      "\\((x^2,xy)\\)",
      "\\((x,y)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca16.altman.ch17.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R\\)이 정역이고 \\(M\\)이 비영 자유 \\(R\\)-모듈이면 \\(\\operatorname{Ass}_R M=\\{(0)\\}\\)이다.",
    "why": "모든 비영 벡터는 비영 좌표를 가지며 그 좌표의 소멸자는 영 아이디얼이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca16.altman.ch17.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\)에 대해 \\(R=k[x,y]\\), \\(M=R/(xy)\\)라 하자. 다음 중 \\(M\\)에서 곱셈이 단사인 원소는?",
    "why": "\\((xy)=(x)\\cap(y)\\)이므로 두 소 아이디얼의 합집합 밖에 있는 \\(x+y\\)만 가능하다.",
    "choices": [
      "\\(x\\)",
      "\\(y\\)",
      "\\(x+y\\)",
      "\\(xy\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca16.altman.ch17.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(R=k[x,y,z]\\), \\(I=(x^2,xy)\\), \\(\\mathfrak p=(x,z)\\)라 하자. \\(R_{\\mathfrak p}\\) 위 모듈 \\((R/I)_{\\mathfrak p}\\)의 연관 소 아이디얼 집합은?",
    "why": "\\(y\\notin\\mathfrak p\\)이므로 \\(I R_{\\mathfrak p}=xR_{\\mathfrak p}\\)이다. 이 소 아이디얼로 나눈 몫은 정역이므로 연관 소 아이디얼은 \\(xR_{\\mathfrak p}\\) 하나뿐이다. 특히 극대 아이디얼 \\(\\mathfrak p R_{\\mathfrak p}\\)과는 다르다.",
    "choices": [
      "\\(\\{xR_{\\mathfrak p}\\}\\)",
      "\\(\\{\\mathfrak p R_{\\mathfrak p}\\}\\)",
      "\\(\\{xR_{\\mathfrak p},\\mathfrak p R_{\\mathfrak p}\\}\\)",
      "\\(\\varnothing\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca16.altman.ch17.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y]_{(x,y)}\\), \\(M=R/(x^3,x^2y,y^2)\\)에서 socle \\(0:_M(x,y)\\)의 \\(k\\)-차원은? 여기서 \\(k\\)는 체이다. 답은 정수로 입력하라.",
    "why": "표준 단항식은 \\(1,x,x^2,y,xy\\)이다. 두 변수 모두로 곱해 영이 되는 기저 원소는 \\(x^2,xy\\)뿐이며 다른 항의 곱은 상쇄되지 않는다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca16.altman.ch17.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[u,v]\\), \\(M=R/(u^2v,uv^2)\\)에 대해 \\(\\operatorname{Ass}_R M\\)은? 여기서 \\(k\\)는 체이다.",
    "why": "\\((\\overline{uv})\\cong R/(u,v)\\)이고 그 몫은 \\(R/(uv)\\)이다. 후자의 연관 소 아이디얼은 \\((u),(v)\\)이며 이들은 원래 모듈의 최소 지지 소 아이디얼이므로 연관된다. 완전열로 다른 후보는 없다.",
    "choices": [
      "\\(\\{(u),(v)\\}\\)",
      "\\(\\{(u,v)\\}\\)",
      "\\(\\{(u),(v),(u,v)\\}\\)",
      "\\(\\{(u),(u,v)\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca16.altman.ch17.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y]\\), \\(M=R/(x^2,xy(y-1))\\), \\(f=x+y\\)라 하자. \\(f\\)로 곱하는 사상 \\(M\\to M\\)의 핵의 서로 다른 연관 소 아이디얼 수는? 여기서 \\(k\\)는 체이다. 답은 정수로 입력하라.",
    "why": "부분모듈 \\((\\bar x)\\)는 \\(R/(x,y(y-1))\\)와 동형이고, 중국인의 나머지 정리로 연관 소 아이디얼이 \\((x,y),(x,y-1)\\)이다. 그 몫 \\(R/(x)\\)의 유일한 연관 소 아이디얼 \\((x)\\)도 \\(M\\)의 최소 지지 소 아이디얼이어서 연관된다. 완전열로 다른 후보는 없다. 곱셈의 핵의 연관 소 아이디얼은 \\(M\\)의 연관 소 아이디얼 중 \\(f\\)를 포함하는 것인데, 목록에서 \\((x,y)\\) 하나뿐이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.assignTopics("altman-kleiman",17,["ca16.altman.ch17"]);
MA.challenge.registerTopic("ca16.altman.ch19",[
  {
    "id": "ca16.altman.ch19.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[t]\\)에서 \\(R/(t^4)\\)의 모듈 길이는? 여기서 \\(k\\)는 체이다. 답은 정수로 입력하라.",
    "why": "\\(t\\)의 거듭제곱 여과의 네 인자가 모두 \\(R/(t)\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ca16.altman.ch19.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "짧은 완전열 \\(0\\to A\\to B\\to C\\to0\\)에서 \\(\\ell(B)=7\\), \\(\\ell(C)=3\\)이면 \\(\\ell(A)\\)는?",
    "why": "길이 가법성으로 \\(7-3=4\\)이다.",
    "choices": [
      "\\(3\\)",
      "\\(4\\)",
      "\\(7\\)",
      "\\(10\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca16.altman.ch19.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=\\mathbb R[t]\\)에서 \\(R/(t^2+1)\\)의 \\(R\\)-모듈 길이는?",
    "why": "다항식이 실수 위 기약이므로 몫은 단순 모듈이다. 실수 벡터공간 차원과 길이는 다르다.",
    "choices": [
      "\\(1\\)",
      "\\(2\\)",
      "\\(0\\)",
      "\\(\\infty\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca16.altman.ch19.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 유한 길이 모듈의 모든 부분모듈은 유한 길이를 갖는다.",
    "why": "부분모듈의 엄격한 사슬은 원래 모듈의 사슬이므로 길이가 유계이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca16.altman.ch19.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x,y]\\) 위 모듈 중 유한 길이를 갖는 것은? 여기서 \\(k\\)는 체이다.",
    "why": "\\(R/(x,y)^2\\)는 유한 차원 \\(k\\)-벡터공간이다. 나머지는 다항식환의 무한 엄격 사슬을 포함하거나 그 환으로 전사한다.",
    "choices": [
      "\\(R\\)",
      "\\(R/(x)\\)",
      "\\(R/(xy)\\)",
      "\\(R/(x,y)^2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca16.altman.ch19.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Q[t]\\)에서 \\(M=R/((t^2+1)^3(t-2)^2)\\)이다. \\(t^4-1\\)을 곱하는 사상 \\(M\\to M\\)의 상의 \\(R\\)-모듈 길이는? 답은 정수로 입력하라.",
    "why": "중국인의 나머지 정리로 두 기약 인자에 대응하는 성분으로 나눈다. \\(t^4-1=(t^2+1)(t^2-1)\\)은 \\(t^2+1\\)로 정확히 한 번 나누어지고 \\(t=2\\)에서는 영이 아니다. 첫 성분의 상은 길이 \\(3-1=2\\), 두 번째 성분에서는 곱셈이 가역이라 상의 길이가 \\(2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ca16.altman.ch19.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y]\\), \\(I=(x^2,y)\\), \\(J=(x,y^3)\\)이다. \\(R/(I\\cap J)\\)의 \\(R\\)-모듈 길이는? 여기서 \\(k\\)는 체이다.",
    "why": "자연스러운 완전열 \\(0\\to R/(I\\cap J)\\to R/I\\oplus R/J\\to R/(I+J)\\to 0\\)을 쓴다. 두 몫의 길이는 \\(2,3\\)이고 \\(I+J=(x,y)\\)이므로 마지막 길이는 \\(1\\)이다. 길이는 \\(2+3-1=4\\)이다.",
    "choices": [
      "\\(2\\)",
      "\\(3\\)",
      "\\(4\\)",
      "\\(5\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca16.altman.ch19.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[x,y]\\), \\(I=(x,y)^2\\), \\(J=(x-1,y)^3\\)이다. \\(R/(I\\cap J)\\)의 길이는? 여기서 \\(k\\)는 체이다. 답은 정수로 입력하라.",
    "why": "두 아이디얼은 서로소이다. 각 국소 성분의 잉여체는 \\(k\\)이며 차수 2 미만과 3 미만의 단항식 수가 각각 3과 6이다. 길이 합은 9이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "ca16.altman.ch19.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "국소환 \\((R,\\mathfrak m)\\) 위 유한 길이 모듈 \\(M\\)에서 \\(\\ell(M)=\\dim_{R/\\mathfrak m}(M/\\mathfrak m M)\\)이다. 반드시 성립하는 것은?",
    "why": "몫은 잉여체 위 벡터공간이므로 그 길이는 주어진 차원이다. 길이 가법성으로 \\(\\ell(\\mathfrak m M)=0\\)이므로 \\(\\mathfrak m M=0\\)이다.",
    "choices": [
      "\\(M=0\\)",
      "\\(\\mathfrak m M=0\\)",
      "\\(M\\cong R\\)",
      "\\(\\mathfrak m=0\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("altman-kleiman",19,["ca16.altman.ch19"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca16.altman.ch17.q01",
  "ca16.altman.ch17.q02",
  "ca16.altman.ch17.q03",
  "ca16.altman.ch17.q04",
  "ca16.altman.ch17.q05",
  "ca16.altman.ch17.q06",
  "ca16.altman.ch17.q07",
  "ca16.altman.ch17.q08",
  "ca16.altman.ch17.q09",
  "ca16.altman.ch19.q01",
  "ca16.altman.ch19.q02",
  "ca16.altman.ch19.q03",
  "ca16.altman.ch19.q04",
  "ca16.altman.ch19.q05",
  "ca16.altman.ch19.q06",
  "ca16.altman.ch19.q07",
  "ca16.altman.ch19.q08",
  "ca16.altman.ch19.q09"
] });
