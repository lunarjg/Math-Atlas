// Original bilingual chapter battles for mccleary.
'use strict';
MA.challenge.registerTopic("at19.mccleary.ch07",[
  {
    "id": "at19.mccleary.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위에서 \\(A=k[x], |x|=4\\)이고 증대는 \\(x\\mapsto0\\)이다. EMSS의 \\(E_2^{-s,t}=\\operatorname{Tor}_s^A(k,k)^t\\)에서 양의 Tor 차수의 생성원 위치는?",
    "why": "길이 1의 자유 분해에서 미분은 \\(x\\)를 곱하는 사상이므로 양의 Tor 차수 생성원의 내부 차수는 4이다.",
    "choices": [
      "\\((-1,3)\\)",
      "\\((-1,4)\\)",
      "\\((1,4)\\)",
      "\\((-2,4)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at19.mccleary.ch07.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=k[x]/(x^2), |x|=2\\)에서 증대 가군 \\(k\\)의 최소 자유 분해를 사용한다. \\(\\operatorname{Tor}_3^A(k,k)\\)의 내부 차수는?",
    "why": "모든 분해 미분은 \\(x\\)의 곱셈이며 각 단계에서 내부 차수가 2 증가한다.",
    "choices": [
      "2",
      "4",
      "6",
      "8"
    ],
    "answerIndex": 2
  },
  {
    "id": "at19.mccleary.ch07.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(A=k[x,y], |x|=2, |y|=6\\)에서 증대 가군 두 개의 Tor를 계산한다. Koszul 분해의 최상위 생성원이 갖는 총차수 \\(t-s\\)는? 답은 정수로 입력하라.",
    "why": "두 외대수 생성원의 내부 차수 합은 8이고 Tor 차수는 2이므로 총차수는 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "at19.mccleary.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k[x], |x|=2\\), \\(M=A/(x^3)\\), \\(N=A/(x^2)\\)이다. \\(\\operatorname{Tor}_0^A(M,N)\\)은 어느 가군인가?",
    "why": "텐서곱은 두 이상 합으로 나눈 몫이며 그 합은 \\((x^2)\\)이다.",
    "choices": [
      "\\(A/(x^2)\\)",
      "\\(A/(x^3)\\)",
      "\\(A/(x^5)\\)",
      "\\(A\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at19.mccleary.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단일연결 기저 위의 호모토피 당김에 대한 수렴하는 코호몰로지 EMSS에서 \\(E_2=E_\\infty\\)라는 사실만으로 곱셈 확장 문제가 모두 해결된다.",
    "why": "무한 페이지는 여과된 코호몰로지의 연관 등급 대수를 주므로 숨은 곱셈 확장이 남을 수 있다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "at19.mccleary.ch07.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "양의 열이 모두 영인 코호몰로지 EMSS에서 \\(d_r:E_r^{p,t}\\to E_r^{p+r,t-r+1}\\)이다. \\(E_2^{-4,9}\\)는 1차원이고, \\(E_2^{-6,10}=E_2^{-2,8}=0\\)이다. 2차원인 \\(E_2^{-1,7}\\)로 들어가는 \\(d_2\\)의 랭크가 1이라고 하자. \\(E_3^{-4,9}\\)에서 나가는 \\(d_3\\)의 표적과 그 차원은?",
    "why": "출발 위치의 유입·유출 \\(d_2\\)가 모두 영이므로 \\(E_3^{-4,9}\\)는 1차원이다. \\(d_3\\)의 표적은 \\((-1,7)\\)이고, 양의 열로 가는 \\(d_2\\)는 없으므로 표적 차원은 \\(2-1=1\\)이다.",
    "choices": [
      "\\((-1,7)\\), 2차원",
      "\\((-2,8)\\), 1차원",
      "\\((-1,9)\\), 1차원",
      "\\((-1,7)\\), 1차원"
    ],
    "answerIndex": 3
  },
  {
    "id": "at19.mccleary.ch07.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=k[x]/(x^4), |x|=2\\), \\(M=A/(x^2)\\), \\(N=A/(x^3)\\)이다. \\(\\dim_k\\operatorname{Tor}_2^A(M,N)\\)은? 답은 정수로 입력하라.",
    "why": "\\(M\\)의 자유 분해는 모든 미분이 \\(x^2\\)의 곱셈이다. \\(N\\)에서 핵은 \\(x,x^2\\)의 생성공간이고 상은 \\(x^2\\)의 생성공간이므로 몫의 차원은 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "at19.mccleary.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "계수체가 \\(\\mathbb F_2\\)인 호모토피 당김 \\(X\\times_B^h Y\\)에서 두 사상은 모두 상수 사상이다. 다음 중 \\(X,Y\\)가 모두 단일연결이어도 기저의 기본군 때문에 단일연결 기저용 표준 EMSS 수렴 정리를 직접 적용할 수 없는 것은?",
    "why": "수렴 정리의 단일연결성 가정은 전체 두 공간이 아니라 기저 \\(B\\)에 관한 것이다. \\(S^1\\)의 기본군은 무한 순환군이고, 나머지 세 기저는 단일연결 유한 CW 복합체이다.",
    "choices": [
      "\\(X=Y=S^1,\\ B=S^2\\)",
      "\\(X=Y=*,\\ B=S^3\\vee S^4\\)",
      "\\(X=Y=S^2,\\ B=S^1\\)",
      "\\(X=Y=*,\\ B=\\mathbb CP^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at19.mccleary.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단일연결 유한형 CW 공간 \\(B\\)에서 \\(H^*(B;k)=k[x],\\ |x|=6\\)이다. 경로 공간의 EMSS를 이용할 때 \\(H^*(\\Omega B;k)\\)가 비영인 유일한 양의 차수는? 답은 정수로 입력하라.",
    "why": "Koszul 분해로 비영 위치는 \\((0,0),(-1,6)\\)뿐이어서 \\(r\\ge2\\) 미분은 불가능하다. 수렴과 유한 여과에 의해 양의 차수는 5뿐이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.assignTopics("mccleary",7,["at19.mccleary.ch07"]);
MA.challenge.registerTopic("at19.mccleary.ch10",[
  {
    "id": "at19.mccleary.ch10.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "고전적 mod 2 Adams SS에서 \\(E_2^{s,t}=\\operatorname{Ext}_{\\mathcal A}^{s,t}(H^*(X;\\mathbb F_2),\\mathbb F_2)\\)이고 stem은 \\(t-s\\)이다. \\((s,t)=(3,11)\\)의 원소가 검출할 수 있는 stem은?",
    "why": "안정 호모토피 차수는 내부 차수에서 Adams 여과를 뺀 8이다.",
    "choices": [
      "3",
      "8",
      "11",
      "14"
    ],
    "answerIndex": 1
  },
  {
    "id": "at19.mccleary.ch10.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathcal A\\)를 mod 2 Steenrod 대수라 하고 \\(M\\)은 차수 0의 \\(a\\), 차수 1의 \\(b\\)를 기저로 가지며 \\(Sq^1a=b\\)이다. 나머지 양의 차수 작용은 0이다. \\(\\operatorname{Ext}_{\\mathcal A}^{0,t}(M,\\mathbb F_2)\\)가 비영인 내부 차수는?",
    "why": "차수 0 Ext는 indecomposable 몫의 등급 쌍대이며 \\(b\\)는 양의 Steenrod 작용의 상이다.",
    "choices": [
      "0",
      "1",
      "2",
      "3"
    ],
    "answerIndex": 0
  },
  {
    "id": "at19.mccleary.ch10.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(E=\\mathbb F_2[u]/(u^2), |u|=3\\)의 증대 가군에 대해 \\(\\operatorname{Ext}_E^{4,t}(\\mathbb F_2,\\mathbb F_2)\\)가 비영인 내부 차수 \\(t\\)는? 내부 차수는 자유 분해 생성원의 차수로 센다. 답은 정수로 입력하라.",
    "why": "최소 자유 분해는 매 단계 \\(u\\)를 곱하며 생성원 차수는 3씩 증가한다. Hom을 취하면 미분이 0이므로 12이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "at19.mccleary.ch10.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Adams 미분의 관례가 \\(d_r:(s,t)\\mapsto(s+r,t+r-1)\\)이다. \\(d_2\\)가 \\((5,14)\\)에 도달한다면 출발 위치는?",
    "why": "표적에서 \\((2,1)\\)을 빼면 \\((3,13)\\)이다.",
    "choices": [
      "\\((7,15)\\)",
      "\\((3,12)\\)",
      "\\((3,13)\\)",
      "\\((4,12)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at19.mccleary.ch10.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "강하게 수렴하는 mod 2 Adams SS에서 같은 stem의 인접한 두 여과 몫이 각각 \\(\\mathbb Z/2\\)이면 해당 호모토피 군은 반드시 \\(\\mathbb Z/4\\)이다.",
    "why": "두 몫은 분할 확장과 비분할 확장 모두에서 나타날 수 있다. 추가 여과 정보나 숨은 확장 판정이 필요하다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "at19.mccleary.ch10.q06",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Adams SS에서 \\(a\\in E_2^{0,4}\\)이고 \\(d_2a=b\\ne0\\)이다. 영구 순환인 \\(h\\in E_2^{1,1}\\)에 대해 \\(hb\\ne0\\)라고 하자. 곱셈적 SS에서 \\(ha\\)에 대한 결론은?",
    "why": "Leibniz 법칙으로 \\(d_2(ha)=h d_2a=hb\\ne0\\)이다. 따라서 \\(ha\\)는 다음 페이지에 살아남지 못한다.",
    "choices": [
      "영구 순환이다.",
      "\\(d_2(ha)=hb\\ne0\\)",
      "\\(d_2(ha)=0\\)",
      "여과 0으로 이동한다."
    ],
    "answerIndex": 1
  },
  {
    "id": "at19.mccleary.ch10.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(E=\\mathbb F_2[u,v]/(u^2,v^2), |u|=1, |v|=3\\)이다. 증대 가군의 최소 자유 분해를 두 주기 분해의 텐서곱으로 만들 때 \\(\\dim\\operatorname{Ext}_E^{3,7}(\\mathbb F_2,\\mathbb F_2)\\)은? 답은 정수로 입력하라.",
    "why": "생성원은 \\(i+j=3, i+3j=7\\)을 만족해야 하므로 \\((i,j)=(1,2)\\)뿐이다. 증대 후 Hom 미분은 0이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "at19.mccleary.ch10.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "음의 안정 호모토피 군이 모두 영인 유한 스펙트럼의 강수렴 mod 2 Adams SS에서 한 stem의 \\(E_2^{0,t}\\)가 3차원이다. 이 자리에서 나가는 \\(d_2,d_3\\)의 랭크가 각각 1이고 더 높은 미분은 \\(E_r^{0,t}\\)에서 모두 영이다. 여과 0의 Hurewicz 가장자리 사상이 검출하는 것은?",
    "why": "Adams 여과는 음이 아닌 정수이므로 여과 0으로 들어오는 미분이 없다. 두 유출 미분은 살아남는 차원을 하나씩 줄이므로 검출하는 것은 1차원 몫 \\(F^0/F^1\\)이다.",
    "choices": [
      "1차원 몫 \\(F^0/F^1\\)",
      "2차원 몫 \\(F^0/F^1\\)",
      "1차원 몫 \\(F^1/F^2\\)",
      "3차원 몫 \\(F^0/F^1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at19.mccleary.ch10.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "강수렴하는 mod 2 Adams SS의 한 stem에서 \\(E_\\infty\\)의 여과 1, 2, 4 차원이 각각 2, 1, 1이고 다른 여과는 모두 0이다. 완비 분리 여과를 가정할 때 해당 완비 호모토피 군의 원소 수는? 답은 정수로 입력하라.",
    "why": "분리성과 유한 개의 비영 몫에 의해 여과는 끝나며 군의 크기는 몫의 크기의 곱이다. 따라서 \\(2^{2+1+1}=16\\)이며 확장 유형에 무관하다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  }
]);
MA.challenge.assignTopics("mccleary",10,["at19.mccleary.ch10"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "at19.mccleary.ch07.q01",
  "at19.mccleary.ch07.q02",
  "at19.mccleary.ch07.q03",
  "at19.mccleary.ch07.q04",
  "at19.mccleary.ch07.q05",
  "at19.mccleary.ch07.q06",
  "at19.mccleary.ch07.q07",
  "at19.mccleary.ch07.q08",
  "at19.mccleary.ch07.q09",
  "at19.mccleary.ch10.q01",
  "at19.mccleary.ch10.q02",
  "at19.mccleary.ch10.q03",
  "at19.mccleary.ch10.q04",
  "at19.mccleary.ch10.q05",
  "at19.mccleary.ch10.q06",
  "at19.mccleary.ch10.q07",
  "at19.mccleary.ch10.q08",
  "at19.mccleary.ch10.q09"
] });
