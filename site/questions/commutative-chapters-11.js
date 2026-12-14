// Original bilingual chapter battles for eisenbud.
'use strict';
MA.challenge.registerTopic("ca11.eisenbud.ch18",[
  {
    "id": "ca11.eisenbud.ch18.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\)에 대해 \\(R=k[[x,y]]/(x^2,xy)\\)이다. \\(R\\)의 깊이는?",
    "why": "영이 아닌 \\(x\\)의 잉여류가 극대 아이디얼 전체에 의해 소멸하므로 깊이는 0이다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca11.eisenbud.ch18.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R=k[[x,y,z]]/(xy)\\)에서 다음 중 비영인자(regular element)는?",
    "why": "연관 소아이디얼은 \\((x),(y)\\)이고 \\(x+y\\)는 어느 쪽에도 속하지 않는다.",
    "choices": [
      "\\(x\\)",
      "\\(y\\)",
      "\\(x+y\\)",
      "\\(xy\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca11.eisenbud.ch18.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(S=k[[a,b,c,d]]\\), \\(M=S/(a^2,b^3)\\)일 때 \\(\\operatorname{depth}_S M\\)을 구하라. 답은 정수로 입력하라.",
    "why": "두 거듭제곱은 정칙열이므로 몫은 차원 \\(4-2=2\\)인 Cohen–Macaulay 환이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca11.eisenbud.ch18.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S=k[[x,y,z]]\\), \\(M=S/(x,y)\\oplus S/(z)\\)이다. 옳은 것은?",
    "why": "직합의 깊이는 최소값 1, 차원은 최대값 2이므로 CM이 아니다.",
    "choices": [
      "깊이 2, CM",
      "깊이 1, CM 아님",
      "깊이 0",
      "차원 1"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca11.eisenbud.ch18.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[[t^2,t^3]]\\)에서 \\(t^2\\)는 매개변수이자 비영인자이다.",
    "why": "이 환은 1차원 국소 정역이며 \\(R/(t^2)\\)는 유한 길이이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca11.eisenbud.ch18.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[[x,y,z]]/(xy)\\), \\(I=(x,z)\\)일 때 \\(\\operatorname{grade}(I,R)\\)을 구하라. 답은 정수로 입력하라.",
    "why": "\\(z\\)는 비영인자이다. \\(I\\)는 높이 1인 소아이디얼이며 그곳에서 국소화하면 깊이는 차원 1 이하이다. 따라서 grade는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ca11.eisenbud.ch18.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S=k[[x,y,z,w]]\\)에서 \\(I=(x,y)\\cap(z,w)\\)라 하자. \\(S/I\\)의 차원과 깊이에 관한 설명으로 옳은 것은?",
    "why": "두 최소 소아이디얼의 몫 차원이 모두 2이다. 교집합에 대한 완전열 \\(0\\to S/I\\to S/(x,y)\\oplus S/(z,w)\\to k\\to0\\)에서 가운데 항의 깊이는 2, 끝 항의 깊이는 0이므로 깊이 보조정리에 의해 \\(\\operatorname{depth}(S/I)=1\\)이다.",
    "choices": [
      "차원 1, 깊이 1",
      "차원 2, 깊이 2",
      "차원 2, 깊이 1",
      "차원 2, 깊이 0"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca11.eisenbud.ch18.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S=k[[x,y,z,w]]\\) 위의 0이 아닌 유한 가군 \\(M\\)의 최소 자유분해 길이는 3이다. 최소 자유 덮개 \\(F_0\\to M\\)의 핵인 첫 번째 관계 가군 \\(\\Omega^1M\\)의 깊이 \\(\\operatorname{depth}_S\\Omega^1M\\)을 정수로 구하라.",
    "why": "\\(M\\)의 최소 자유분해를 한 단계에서 자르면 첫 관계 가군에 대한 길이 2의 최소 자유분해가 된다. 따라서 Auslander–Buchsbaum 공식에 의해 깊이는 \\(4-2=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca11.eisenbud.ch18.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S=k[[x,y,z]]\\), \\(I=(x,y)\\cap(z)\\)이다. \\(S/I\\)가 CM이 아닌 이유는?",
    "why": "최소 소아이디얼 \\((x,y),(z)\\)의 몫 차원이 각각 1,2이다. 완비 정칙 국소환의 CM 몫은 등차원이어야 한다.",
    "choices": [
      "영이 아닌 멱영원이 있어서",
      "정역이 아니어서",
      "최소 소아이디얼들의 몫 차원이 달라서",
      "극대 아이디얼이 세 원소로 생성되어서"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("eisenbud",18,["ca11.eisenbud.ch18"]);
MA.challenge.registerTopic("ca11.eisenbud.ch20",[
  {
    "id": "ca11.eisenbud.ch20.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R=k[[x,y]]\\)에서 \\(M\\)은 행렬 \\(A=\\begin{pmatrix}x&y&0\\\\0&x&y\\end{pmatrix}\\)의 여핵이다. \\(\\operatorname{Fitt}_0(M)\\)은?",
    "why": "두 행을 모두 사용하는 소행렬식은 \\(x^2,xy,y^2\\)이다.",
    "choices": [
      "\\((x,y)\\)",
      "\\((x^2,xy,y^2)\\)",
      "\\((xy)\\)",
      "\\(R\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca11.eisenbud.ch20.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R=k[[t]]\\), \\(M=\\operatorname{coker}\\begin{pmatrix}t^2&t\\\\0&t^4\\end{pmatrix}\\)이다. \\(M\\)의 길이는? 답은 정수로 입력하라.",
    "why": "DVR에서 비영 행렬식의 값매김은 여핵의 길이이다. 행렬식은 \\(t^6\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ca11.eisenbud.ch20.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(R=k[[x,y]]\\)에서 \\(A=\\begin{pmatrix}1&x\\\\y&xy\\end{pmatrix}\\)의 여핵은?",
    "why": "둘째 열은 첫째 열의 \\(x\\)배이며 첫째 열은 단위 성분을 가진다. 따라서 여핵은 자유 계수 1이다.",
    "choices": [
      "\\(R\\)",
      "\\(R/(x)\\)",
      "\\(R/(y)\\)",
      "\\(0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca11.eisenbud.ch20.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[[x]]\\)에서 \\(R\\xrightarrow{x}R\\to R/(x)\\to0\\)은 최소 자유분해이다.",
    "why": "\\(x\\)의 곱셈은 단사이고 상은 \\((x)\\)이며 행렬 성분이 극대 아이디얼에 속한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca11.eisenbud.ch20.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[[x,y]]\\)에서 \\(M=\\operatorname{coker}\\begin{pmatrix}x&0\\\\0&y\\end{pmatrix}\\)이다. \\(M_{(x)}\\)의 최소 생성원 수는?",
    "why": "국소화하면 \\(y\\)가 단위가 되어 둘째 성분이 사라지고 첫째 성분은 잉여체가 된다.",
    "choices": [
      "0",
      "2",
      "1",
      "3"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca11.eisenbud.ch20.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[[x,y]]\\)에서 \\(M=R/(x^2,xy,y^2)\\)이다. 표시 행렬 \\(A=(x^2\\;xy\\;y^2)\\)의 관계 행렬로 \\(B=\\begin{pmatrix}-y&0\\\\x&-y\\\\0&x\\end{pmatrix}\\)를 사용한다. 최소 자유분해의 전체 Betti 수의 합은? 답은 정수로 입력하라.",
    "why": "\\(x^2a+xyb+y^2c=0\\)이면 \\(x\\mid c\\), \\(y\\mid a\\)이고 대입하면 관계는 \\(B\\)의 열로 생성된다. \\(B\\)는 단사이고 모든 성분이 극대 아이디얼에 속하므로 Betti 수는 \\(1,3,2\\)이다. 합은 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ca11.eisenbud.ch20.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[[x,y]]\\), \\(M=\\operatorname{coker}\\begin{pmatrix}x&y\\\\0&0\\end{pmatrix}\\)이다. \\(\\operatorname{Fitt}_0(M)\\)과 \\(\\operatorname{Fitt}_1(M)\\)은 순서대로 무엇인가?",
    "why": "2차 소행렬식은 0이고 1차 소행렬식은 \\(x,y\\)를 생성한다. 자유 성분이 있어도 두 번째 Fitting 아이디얼은 비자명하다.",
    "choices": [
      "\\((x,y),R\\)",
      "\\(0,R\\)",
      "\\((x,y),0\\)",
      "\\(0,(x,y)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca11.eisenbud.ch20.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[[t]]\\), \\(M=\\operatorname{coker}\\begin{pmatrix}t^3&t^2&0\\\\0&t^5&t^4\\end{pmatrix}\\)이다. Smith 표준형에서 더 큰 지수의 순환 성분 \\(R/(t^b)\\)의 \\(b\\)는? 답은 정수로 입력하라.",
    "why": "성분들의 최소 값매김은 2이고 최대 소행렬식들의 값매김은 8,7,6이다. 따라서 두 지수의 합은 6이고 큰 지수는 \\(6-2=4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ca11.eisenbud.ch20.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=k[[x,y]]\\), \\(M=\\operatorname{coker}\\begin{pmatrix}x&0\\\\y&x\\\\0&y\\end{pmatrix}\\)이다. \\(M\\)의 사영 차원과 계수(rank)는?",
    "why": "비영 2차 소행렬식 \\(x^2\\) 때문에 분수체 위에서 열 계수는 2이고 원래 사상도 단사이다. 성분이 극대 아이디얼에 있으므로 길이 1의 분해는 최소이며 여핵 계수는 \\(3-2=1\\)이다.",
    "choices": [
      "0, 1",
      "1, 1",
      "2, 1",
      "1, 2"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("eisenbud",20,["ca11.eisenbud.ch20"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca11.eisenbud.ch18.q01",
  "ca11.eisenbud.ch18.q02",
  "ca11.eisenbud.ch18.q03",
  "ca11.eisenbud.ch18.q04",
  "ca11.eisenbud.ch18.q05",
  "ca11.eisenbud.ch18.q06",
  "ca11.eisenbud.ch18.q07",
  "ca11.eisenbud.ch18.q08",
  "ca11.eisenbud.ch18.q09",
  "ca11.eisenbud.ch20.q01",
  "ca11.eisenbud.ch20.q02",
  "ca11.eisenbud.ch20.q03",
  "ca11.eisenbud.ch20.q04",
  "ca11.eisenbud.ch20.q05",
  "ca11.eisenbud.ch20.q06",
  "ca11.eisenbud.ch20.q07",
  "ca11.eisenbud.ch20.q08",
  "ca11.eisenbud.ch20.q09"
] });
