// Original bilingual chapter battles for bogachev.
'use strict';
MA.challenge.registerTopic("me14.bogachev.ch03",[
  {
    "id": "me14.bogachev.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "르베그 측도 \\(\\lambda\\)를 \\([1,4]\\)에 제한한 측도의 전체 질량은?",
    "why": "구간 길이는 3이다.",
    "choices": [
      "1",
      "3",
      "4",
      "5"
    ],
    "answerIndex": 1
  },
  {
    "id": "me14.bogachev.ch03.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mu=2\\delta_0+3\\delta_1\\)이고 \\(f(x)=1\\)이면 밀어낸 측도는?",
    "why": "두 원자의 질량이 1에 합쳐진다.",
    "choices": [
      "\\(2\\delta_1\\)",
      "\\(3\\delta_1\\)",
      "\\(5\\delta_1\\)",
      "\\(5\\delta_0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "me14.bogachev.ch03.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mu=\\delta_1+4\\delta_3\\)일 때 \\(\\int x^2\\,d\\mu\\)는? 정수로 답하라.",
    "why": "\\(1+4\\cdot9=37\\)이다.",
    "written": {
      "type": "integer",
      "expected": "37"
    }
  },
  {
    "id": "me14.bogachev.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\{(x,y)\\in[0,1]^2:y<x\\}\\)의 \\(x=1/4\\) 단면의 르베그 측도는?",
    "why": "단면은 \\([0,1/4)\\)이다.",
    "choices": [
      "1/4",
      "1/2",
      "3/4",
      "1"
    ],
    "answerIndex": 0
  },
  {
    "id": "me14.bogachev.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 측도 \\(\\mu\\)와 음이 아닌 가측 함수 \\(f\\)에 대해 \\(f\\mu\\)는 항상 유한 측도이다.",
    "why": "반례: \\((0,1)\\)의 르베그 측도와 \\(f(x)=1/x\\)는 무한 적분을 준다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "me14.bogachev.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(N\\subset[0,1]\\)이 보렐 영집합이고 \\(S\\subset N\\)이 비보렐 집합이다. \\(A=\\{0\\}\\times S\\)에 대한 옳은 설명은? 곱측도는 보렐 르베그 측도의 곱이다.",
    "why": "보렐 영집합 \\(\\{0\\}\\times N\\)의 부분집합이므로 완비화에서 가측이다. 그러나 0에서의 단면이 비보렐이므로 원래 곱 시그마 대수에는 속하지 않는다.",
    "choices": [
      "원래 곱 시그마 대수에 속한다",
      "완비화에서도 비가측이다",
      "완비화에서만 가측이다",
      "양의 곱측도를 가진다"
    ],
    "answerIndex": 2
  },
  {
    "id": "me14.bogachev.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "집합 \\(X=\\{1,2,3\\}\\)에서 \\(\\mu\\)의 각 점 질량은 순서대로 \\(2,1,3\\)이다. \\(K(i,\\cdot)=\\delta_i+i\\delta_0\\)를 적분하여 \\(\\nu(B)=\\int K(i,B)\\,d\\mu(i)\\)를 얻은 뒤, \\(\\nu\\)를 \\(D=\\{0,1,2\\}\\)에 제한하고 확률측도 \\(Q\\)로 정규화한다. \\(16\\int (1+y)\\,dQ(y)\\)를 정수로 구하라.",
    "why": "0의 질량은 \\(2+2+9=13\\)이고, 1과 2의 질량은 각각 2와 1이다. 제한한 측도의 총질량은 16이므로 \\(16\\int(1+y)\\,dQ(y)=13+2\\cdot2+3\\cdot1=20\\)이다.",
    "written": {
      "type": "integer",
      "expected": "20"
    }
  },
  {
    "id": "me14.bogachev.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\([-1,1]\\)에서 \\(d\\mu=2|x|\\,dx\\)라 하자. \\(\\mu\\)를 \\([-1,-1/2]\\cup[0,3/4]\\)에 제한한 뒤 \\(T(x)=x^2\\)로 밀어낸 측도의 르베그 밀도는 거의 모든 곳에서 무엇인가?",
    "why": "두 단조 가지에서 각각 \\(t=x^2\\)로 치환하면 \\(2|x|\\,dx\\)가 르베그 측도로 옮겨진다. 두 영상은 \\([1/4,1]\\)과 \\([0,9/16]\\)이므로 밀도를 합하며 겹치는 구간에서는 2가 된다.",
    "choices": [
      "\\(\\mathbf{1}_{[0,9/16]}+\\mathbf{1}_{[1/4,1]}\\)",
      "\\(\\mathbf{1}_{[0,1]}\\)",
      "\\(\\mathbf{1}_{[0,9/16]}\\)",
      "\\(2\\mathbf{1}_{[1/4,9/16]}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "me14.bogachev.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\([0,2]^2\\)에서 밀도 \\(6x\\)인 측도를 \\(0\\le y\\le x\\)에 제한한다. 두 번째 좌표로 밀어낸 측도의 \\([1,2]\\) 질량은? 정수로 답하라.",
    "why": "단면 적분은 \\(\\int_y^2 6x\\,dx=12-3y^2\\)이다. 이를 1부터 2까지 적분하면 \\(12-7=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("bogachev",3,["me14.bogachev.ch03"]);
MA.challenge.registerTopic("me14.bogachev.ch10",[
  {
    "id": "me14.bogachev.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "균등한 네 점에서 \\(X\\)의 값이 순서대로 1, 5, 2, 8이다. 첫 두 점과 나머지 두 점으로 생성된 시그마 대수에 대한 조건부기댓값의 첫 점 값은?",
    "why": "첫 원자에서 평균은 \\((1+5)/2=3\\)이다.",
    "choices": [
      "1",
      "3",
      "4",
      "5"
    ],
    "answerIndex": 1
  },
  {
    "id": "me14.bogachev.ch10.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(X\\)가 적분 가능하고 \\(\\mathcal G\\)가 부분 시그마 대수이다. \\(E[X\\mid\\mathcal G]\\)의 두 버전은 반드시 어떤 관계인가?",
    "why": "조건부기댓값의 유일성은 거의 확실한 동등성이다.",
    "choices": [
      "거의 확실히 같다",
      "모든 점에서 같다",
      "항상 서로 독립이다",
      "항상 상수이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "me14.bogachev.ch10.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(P(A)=1/4\\), \\(E[X\\mid\\sigma(A)]=8\\mathbf1_A+4\\mathbf1_{A^c}\\)일 때 \\(E[X]\\)는? 정수로 답하라.",
    "why": "전체 기댓값은 \\(8/4+3\\cdot4/4=5\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "me14.bogachev.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(U,V\\)가 독립인 균등 \\([0,1]\\) 확률변수이다. \\(U\\)가 주어졌을 때 \\(V\\)의 정칙 조건부분포로 가능한 커널은? 여기서 \\(\\lambda\\)는 르베그 측도이다.",
    "why": "독립성에 의해 모든 \\(u\\)에서 균등분포를 택할 수 있다.",
    "choices": [
      "\\(K(u,\\cdot)=\\delta_u\\)",
      "\\(K(u,\\cdot)=\\delta_0\\)",
      "\\(K(u,\\cdot)=\\lambda|_{[0,1]}\\)",
      "\\(K(u,\\cdot)=u\\lambda|_{[0,1]}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "me14.bogachev.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(X\\in L^1\\)이고 \\(\\mathcal G\\)가 자명한 시그마 대수이면 \\(E[X\\mid\\mathcal G]=E[X]\\) 거의 확실히 성립한다.",
    "why": "상수 기댓값이 가측성과 적분 조건을 만족한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "me14.bogachev.ch10.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(U\\)는 균등 \\([0,1]\\)이고 \\(Y=U^2\\)이다. \\(Y\\)의 \\(U\\)에 대한 정칙 조건부분포 \\(K(u)=\\delta_{u^2}\\)를 \\(u=1/2\\)에서만 바꾸려 한다. 보렐 확률 커널 및 조건부분포 성질을 유지하는 변경은?",
    "why": "한 점은 주변분포의 영집합이다. 그 점에서 임의의 확률측도로 바꾸어도 가측성과 적분 항등식이 유지된다. 단, 모든 점에서 관계식을 지지해야 한다는 추가 조건은 없다.",
    "choices": [
      "영측도로 변경",
      "질량 2인 측도로 변경",
      "어떤 보렐 집합에 음의 값을 주는 부호측도로 변경",
      "\\(\\delta_1\\)로 변경"
    ],
    "answerIndex": 3
  },
  {
    "id": "me14.bogachev.ch10.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "세 점의 확률이 각각 \\(1/6,2/6,3/6\\)이고 \\(X\\)의 값은 0, 9, 4이다. \\(\\mathcal G\\)는 첫 두 점을 하나의 원자로 묶고 셋째 점을 분리한다. \\(E[(X-E[X\\mid\\mathcal G])^2]\\)는? 정수로 답하라.",
    "why": "조건부 평균은 첫 원자에서 6, 셋째에서 4이다. 따라서 \\(36/6+2\\cdot9/6=9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "me14.bogachev.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "확률공간의 부분 시그마 대수 \\(\\mathcal G\\)에 대해 \\(\\overline{\\mathcal G}\\)는 \\(P|_{\\mathcal G}\\)의 완비화이다. 전체 공간도 완비화하고 \\(X\\in L^1\\)라 하자. 옳은 것은?",
    "why": "완비화의 각 사건은 원래 사건과 영집합만큼 다르므로 기존 조건부기댓값은 새 적분 조건도 만족한다. 점별 유일성은 따르지 않는다.",
    "choices": [
      "완비화하면 조건부기댓값이 항상 상수가 된다",
      "\\(E[X\\mid\\overline{\\mathcal G}]=E[X\\mid\\mathcal G]\\)가 거의 확실히 성립한다",
      "완비화하면 점별 유일성이 생긴다",
      "완비화하면 항상 X 자체가 조건부기댓값이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "me14.bogachev.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(U\\)는 균등 \\([0,1]\\)이고 \\(Y\\in\\{0,1\\}\\)의 조건부분포는 \\(P(Y=1\\mid U=u)=u^2\\)이다. \\(12E[U\\mid Y=1]\\)을 구하라. 정수로 답하라.",
    "why": "조건부 평균은 \\(\\int_0^1 u^3du/\\int_0^1 u^2du=3/4\\)이므로 9이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  }
]);
MA.challenge.assignTopics("bogachev",10,["me14.bogachev.ch10"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "me14.bogachev.ch03.q01",
  "me14.bogachev.ch03.q02",
  "me14.bogachev.ch03.q03",
  "me14.bogachev.ch03.q04",
  "me14.bogachev.ch03.q05",
  "me14.bogachev.ch03.q06",
  "me14.bogachev.ch03.q07",
  "me14.bogachev.ch03.q08",
  "me14.bogachev.ch03.q09",
  "me14.bogachev.ch10.q01",
  "me14.bogachev.ch10.q02",
  "me14.bogachev.ch10.q03",
  "me14.bogachev.ch10.q04",
  "me14.bogachev.ch10.q05",
  "me14.bogachev.ch10.q06",
  "me14.bogachev.ch10.q07",
  "me14.bogachev.ch10.q08",
  "me14.bogachev.ch10.q09"
] });
