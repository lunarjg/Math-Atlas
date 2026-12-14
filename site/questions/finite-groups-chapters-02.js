// Original bilingual chapter battles for isaacs-fgt.
'use strict';
MA.challenge.registerTopic("fg02.isaacs.ch04",[
  {
    "id": "fg02.isaacs.ch04.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "교환자 \\([x,y]=x^{-1}y^{-1}xy\\)가 항등원일 필요충분조건은?",
    "why": "양변에 곱하면 \\(xy=yx\\)와 동치이다.",
    "choices": [
      "두 원소의 위수가 같다",
      "두 원소가 가환한다",
      "두 원소가 중심에 속한다",
      "두 원소가 서로 역원이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg02.isaacs.ch04.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "군 \\(G\\)의 유도부분군 \\(G'\\)에 관한 설명 중 옳은 것은?",
    "why": "모든 교환자를 포함하는 최소 정규부분군이며 그 몫은 아벨군이다.",
    "choices": [
      "항상 중심에 포함된다",
      "항상 순환군이다",
      "아벨 몫을 만드는 최소 정규부분군이다",
      "모든 진부분군에 포함된다"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg02.isaacs.ch04.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(D_{10}=\\langle r,s\\mid r^5=s^2=1,srs=r^{-1}\\rangle\\)의 유도부분군은? 교환자의 관례는 \\([x,y]=x^{-1}y^{-1}xy\\)이다.",
    "why": "\\([r,s]=r^{-2}\\)가 회전부분군을 생성하며 회전부분군으로 나눈 몫은 아벨군이다.",
    "choices": [
      "\\(\\langle r\\rangle\\)",
      "\\(\\langle s\\rangle\\)",
      "\\(1\\)",
      "\\(D_{10}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg02.isaacs.ch04.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=S_3\\times C_7\\)일 때 \\(|G/G'|\\)를 구하라. 답은 정수로 입력하라.",
    "why": "직접곱의 유도부분군은 성분별 유도부분군의 곱이다. 따라서 아벨화의 위수는 \\(2\\cdot7=14\\)이다.",
    "written": {
      "type": "integer",
      "expected": "14"
    }
  },
  {
    "id": "fg02.isaacs.ch04.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 군의 유도부분군은 특성부분군이다.",
    "why": "자기동형은 교환자를 교환자로 보내며 역자기동형도 마찬가지이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg02.isaacs.ch04.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군 \\(G\\)에서 \\(G/Z(G)\\)가 순환군이라는 가정으로부터 반드시 따르는 결론은?",
    "why": "몫의 생성원을 \\(gZ(G)\\)라 하면 모든 원소는 \\(g^iz\\) 꼴이다. 이러한 원소들은 서로 가환한다.",
    "choices": [
      "\\(|G|\\)는 소수이다",
      "\\(G\\)는 순환군이다",
      "\\(G'=Z(G)\\)",
      "\\(G'=1\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fg02.isaacs.ch04.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(N\\triangleleft G\\)이고 \\(N\\)과 \\(G/N\\)이 모두 아벨군이다. 반드시 성립하는 것은?",
    "why": "\\(G'\\le N\\)이므로 \\(G'\\)는 아벨군이다. 따라서 두 번째 유도부분군은 자명하다. \\(S_3\\)와 \\(N=A_3\\)는 나머지 결론의 반례이다.",
    "choices": [
      "\\(G\\)는 아벨군이다",
      "\\(G''=1\\)",
      "\\(N\\le Z(G)\\)",
      "\\(G'\\le Z(G)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg02.isaacs.ch04.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=UT_3(\\mathbb F_5)\\)를 대각성분이 1인 상삼각행렬군이라 하자. 순서쌍 \\((x,y)\\in G^2\\) 중 \\([x,y]\\)가 지정된 비항등 중심원소와 같은 것의 개수를 구하라. 교환자의 관례는 \\([x,y]=x^{-1}y^{-1}xy\\)이다. 답은 정수로 입력하라.",
    "why": "좌표 \\((a,b,c)\\)에서 교환자의 중심좌표는 \\(ab'-a'b\\)이다. 첫 벡터는 24가지, 둘째 벡터는 지정된 비영 행렬식에 대해 5가지이며 중심좌표는 각각 5가지이다. 따라서 \\(24\\cdot5\\cdot25=3000\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3000"
    }
  },
  {
    "id": "fg02.isaacs.ch04.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=A_4\\times S_4\\)의 두 번째 유도부분군 \\(G''\\)의 지표를 구하라. 답은 정수로 입력하라.",
    "why": "\\(A_4'=V_4\\), \\(S_4'=A_4\\)이고 \\(V_4\\)는 아벨군이다. 따라서 \\(G''=1\\times V_4\\)이고 지표는 \\(12\\cdot24/4=72\\)이다.",
    "written": {
      "type": "integer",
      "expected": "72"
    }
  }
]);
MA.challenge.assignTopics("isaacs-fgt",4,["fg02.isaacs.ch04"]);
MA.challenge.registerTopic("fg02.isaacs.ch05",[
  {
    "id": "fg02.isaacs.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한군 \\(G\\)와 부분군 \\(H\\)에 대한 표준 이송 사상의 공역은?",
    "why": "코셋 인자들의 곱을 \\(H'\\)로 나눈 몫에서 취하여 순서 의존성을 제거한다.",
    "choices": [
      "\\(G/H\\)",
      "\\(H\\)",
      "\\(H/H'\\)",
      "\\(G'\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg02.isaacs.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(H\\le Z(G)\\)이고 \\([G:H]=m\\)이다. \\(h\\in H\\)의 이송값은?",
    "why": "모든 오른쪽 코셋이 고정되고 각 대표원에서 얻는 인자는 \\(h\\)이다.",
    "choices": [
      "\\(h^m\\)",
      "\\(h\\)",
      "\\(1\\)",
      "\\(h^{-m}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg02.isaacs.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "오른쪽 코셋들에 대한 \\(g\\)의 작용에서 길이 \\(l\\)인 순환의 시작 대표원이 \\(t\\)이다. 이 순환의 이송 인자는?",
    "why": "대표원 사이의 인자들을 순환 순서대로 곱하면 중간 대표원이 소거되어 \\(tg^lt^{-1}\\)이 남는다.",
    "choices": [
      "\\(g^lH'\\)",
      "\\(t^lg t^{-l}H'\\)",
      "\\(tg^{-l}t^{-1}H'\\)",
      "\\(tg^lt^{-1}H'\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "fg02.isaacs.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=\\langle a\\rangle\\)의 위수가 21이고 \\(H=\\langle a^3\\rangle\\)이다. 이송값 \\(V(a)\\)의 위수를 구하라. 답은 정수로 입력하라.",
    "why": "코셋 작용은 길이 3인 한 순환이므로 \\(V(a)=a^3\\)이고 위수는 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "fg02.isaacs.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 이송 사상 \\(G\\to H/H'\\)은 \\(H\\)가 정규부분군이 아니어도 정의된다.",
    "why": "오른쪽 코셋 집합에 대한 오른쪽 곱셈 작용은 정규성을 요구하지 않는다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "fg02.isaacs.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=S_3\\), \\(H=A_3\\)일 때 이송 사상 \\(V:G\\to H\\)은 어떤 사상인가?",
    "why": "이송은 준동형이고 아벨 공역을 가지므로 위수 2인 아벨화를 통해 인수분해된다. 위수 3인 군으로의 그런 준동형은 자명하다.",
    "choices": [
      "전사이다",
      "자명한 준동형이다",
      "\\(H\\) 위에서 항등사상이다",
      "핵의 위수가 2이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "fg02.isaacs.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(P\\)가 유한군 \\(G\\)의 Sylow \\(p\\)-부분군이고 \\(P\\le Z(N_G(P))\\)이다. 반드시 성립하는 것은?",
    "why": "Burnside의 정규 p-여군 정리에 의해 정규 p-여군이 존재한다. \\(S_3\\)에서 p=2는 P의 정규성 및 직접곱 결론을 반박하고, \\(C_p\\)는 이송이 자명하다는 결론을 반박한다.",
    "choices": [
      "\\(P\\)는 정규부분군이다",
      "\\(G\\)는 \\(P\\)와 p-여군의 직접곱이다",
      "정규 p-여군이 존재한다",
      "\\(P\\)로의 이송은 자명하다"
    ],
    "answerIndex": 2
  },
  {
    "id": "fg02.isaacs.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=D_{18}=\\langle r,s\\mid r^9=s^2=1,srs=r^{-1}\\rangle\\), \\(H=\\langle s\\rangle\\)이다. 이송 \\(V:G\\to H\\)의 핵의 위수를 구하라. 답은 정수로 입력하라.",
    "why": "대표원 \\(r^i\\)에 대해 오른쪽 곱셈 s는 지표 i를 -i로 보낸다. 고정 코셋은 하나이고 나머지는 길이 2인 순환이다. 따라서 \\(V(s)=s\\)이고 전사이므로 핵의 위수는 9이다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "fg02.isaacs.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G=S_5\\), \\(H=\\operatorname{Stab}_G(5)\\cong S_4\\)라 하자. 표준 이송 \\(V:G\\to H/H'\\)의 핵의 위수를 구하라. 답은 정수로 입력하라.",
    "why": "오른쪽 잉여류 \\(Ht\\)를 \\(t^{-1}(5)\\)로 표시한다. 전치 \\(g=(12)\\)는 이 집합에서 고정점 세 개와 길이 \\(2\\)인 궤도 하나를 가진다. 고정점의 이송 인자 \\(tgt^{-1}\\)는 \\(H\\)의 전치이므로 홀순열이며, 길이 \\(2\\) 궤도의 인자는 \\(tg^2t^{-1}=1\\)이다. 따라서 이송은 \\(H/H'\\cong C_2\\) 위로 전사하고, 핵의 위수는 \\(120/2=60\\)이다.",
    "written": {
      "type": "integer",
      "expected": "60"
    }
  }
]);
MA.challenge.assignTopics("isaacs-fgt",5,["fg02.isaacs.ch05"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "fg02.isaacs.ch04.q01",
  "fg02.isaacs.ch04.q02",
  "fg02.isaacs.ch04.q03",
  "fg02.isaacs.ch04.q04",
  "fg02.isaacs.ch04.q05",
  "fg02.isaacs.ch04.q06",
  "fg02.isaacs.ch04.q07",
  "fg02.isaacs.ch04.q08",
  "fg02.isaacs.ch04.q09",
  "fg02.isaacs.ch05.q01",
  "fg02.isaacs.ch05.q02",
  "fg02.isaacs.ch05.q03",
  "fg02.isaacs.ch05.q04",
  "fg02.isaacs.ch05.q05",
  "fg02.isaacs.ch05.q06",
  "fg02.isaacs.ch05.q07",
  "fg02.isaacs.ch05.q08",
  "fg02.isaacs.ch05.q09"
] });
