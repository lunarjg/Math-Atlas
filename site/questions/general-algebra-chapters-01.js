// Original general algebra chapter battles. Existing banks and grading remain unchanged.
'use strict';
(()=>{
MA.challenge.registerTopic("ga01a.aluffi-s2-group-laws",[
  {
    "id": "ga01a.aluffi-s2-group-laws.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "군의 항등원 \\(e\\)가 만족하는 조건은?",
    "why": "항등원은 어느 쪽에 곱해도 모든 원소를 그대로 둔다.",
    "choices": [
      "모든 \\(g\\)에 대해 \\(g^2=e\\)",
      "모든 \\(g\\)에 대해 \\(eg=ge=g\\)",
      "모든 \\(g\\)에 대해 \\(eg=e\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01a.aluffi-s2-group-laws.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "군에서 \\(ab=ac\\)이면 어떤 결론이 성립하는가?",
    "why": "왼쪽에 \\(a^{-1}\\)을 곱하면 된다.",
    "choices": [
      "\\(a=e\\)",
      "\\(b=c^{-1}\\)",
      "\\(b=c\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.aluffi-s2-group-laws.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "덧셈군 \\(\\mathbb Z/18\\mathbb Z\\)에서 \\([12]\\)의 위수를 구하시오.",
    "why": "최소 양의 \\(k\\)는 \\(18\\mid 12k\\)를 만족하므로 \\(k=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.registerTopic("ga01a.aluffi-s2-homomorphisms",[
  {
    "id": "ga01a.aluffi-s2-homomorphisms.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "군 준동형 \\(f:G\\to H\\)의 정의 조건은?",
    "why": "곱을 보존하는 사상이 군 준동형이다.",
    "choices": [
      "\\(f(xy)=f(y)f(x)\\)",
      "모든 \\(x\\)에 대해 \\(f(x)=x\\)",
      "\\(f(xy)=f(x)f(y)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.aluffi-s2-homomorphisms.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "덧셈군 준동형 \\(f:\\mathbb Z/24\\mathbb Z\\to\\mathbb Z/24\\mathbb Z\\), \\(f([x])=[9x]\\)의 핵의 크기는?",
    "why": "\\(24\\mid9x\\)이면 \\(8\\mid x\\)이므로 핵은 세 원소를 갖는다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ga01a.aluffi-s2-homomorphisms.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "군 준동형 \\(f:G\\to H\\)에서 \\(f(a)=f(b)\\)와 동치인 조건은?",
    "why": "\\(f(b^{-1}a)=f(b)^{-1}f(a)\\)이므로 이 원소가 항등원인지 확인하면 된다.",
    "choices": [
      "\\(a,b\\in\\ker f\\)",
      "\\(b^{-1}a\\in\\ker f\\)",
      "\\(ab\\in\\ker f\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ga01a.aluffi-s2-actions",[
  {
    "id": "ga01a.aluffi-s2-actions.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "군 \\(G\\)의 집합 \\(X\\) 위 왼쪽 작용에서 \\(g(hx)\\)는 무엇과 같은가?",
    "why": "작용의 결합 조건은 \\(g(hx)=(gh)x\\)이다.",
    "choices": [
      "\\((gh)x\\)",
      "\\((hg)x\\)",
      "\\(hx\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.aluffi-s2-actions.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/15\\mathbb Z\\)가 \\(\\mathbb Z/15\\mathbb Z\\) 위에 \\([g]\\cdot[x]=[x+5g]\\)로 작용한다. \\([2]\\)의 궤도 크기는?",
    "why": "가능한 값은 \\([2],[7],[12]\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ga01a.aluffi-s2-actions.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "군의 모든 작용에서 서로 다른 두 군 원소는 반드시 서로 다른 순열을 유도한다.",
    "why": "비자명한 군의 자명한 작용에서는 모든 원소가 항등순열을 유도한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("aluffi",2,[
  "ga01a.aluffi-s2-group-laws",
  "ga01a.aluffi-s2-homomorphisms",
  "ga01a.aluffi-s2-actions"
]);
MA.challenge.registerTopic("ga01a.aluffi-s4-conjugacy",[
  {
    "id": "ga01a.aluffi-s4-conjugacy.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "군 \\(G\\)에서 원소 \\(x\\)의 중심화군 \\(C_G(x)\\)는?",
    "why": "중심화군은 \\(x\\)와 교환하는 모든 군 원소로 이루어진다.",
    "choices": [
      "\\(\\{g\\in G:gx=xg\\}\\)",
      "\\(\\{g\\in G:g^2=x\\}\\)",
      "\\(\\{g\\in G:gx=e\\}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.aluffi-s4-conjugacy.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S_5\\)에서 순열 \\((1\\ 2\\ 3\\ 4)\\)의 켤레류 크기는?",
    "why": "고정점을 5가지로 고르고 남은 네 원소의 4-순환을 6가지로 고른다.",
    "written": {
      "type": "integer",
      "expected": "30"
    }
  },
  {
    "id": "ga01a.aluffi-s4-conjugacy.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 군에서 켤레류의 크기가 1인 원소는 정확히 어느 집합에 속하는가?",
    "why": "모든 \\(g\\)에 대해 \\(gxg^{-1}=x\\)인 조건은 중심의 정의와 같다.",
    "choices": [
      "교환자 부분군",
      "항등원이 아닌 모든 원소",
      "중심"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ga01a.aluffi-s4-sylow",[
  {
    "id": "ga01a.aluffi-s4-sylow.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "위수가 \\(2^3\\cdot 7\\)인 군의 Sylow 2-부분군의 위수는?",
    "why": "Sylow 2-부분군의 위수는 군의 위수를 나누는 최대 2의 거듭제곱이다.",
    "choices": [
      "\\(7\\)",
      "\\(8\\)",
      "\\(2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01a.aluffi-s4-sylow.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "위수가 63인 군에서 Sylow 7-부분군의 개수는?",
    "why": "개수는 9의 약수이며 7로 나눈 나머지가 1인 수는 1뿐이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ga01a.aluffi-s4-sylow.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "위수가 45인 군에 대해 Sylow 정리로 반드시 보장되는 것은?",
    "why": "Sylow 5-부분군 개수는 9의 약수이면서 5로 나눈 나머지가 1이므로 1이다.",
    "choices": [
      "정규인 위수 5의 부분군",
      "위수 25의 부분군",
      "군 전체가 순환군"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ga01a.aluffi-s4-extensions",[
  {
    "id": "ga01a.aluffi-s4-extensions.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "반직접곱 \\(N\\rtimes H\\)를 구성할 때 필요한 작용은?",
    "why": "\\(H\\)의 각 원소가 \\(N\\)의 자기동형을 유도해야 한다.",
    "choices": [
      "\\(N\\to H\\) 전사",
      "\\(H\\to N\\) 임의 함수",
      "\\(H\\to\\operatorname{Aut}(N)\\) 준동형"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.aluffi-s4-extensions.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_4\\times C_{10}\\)에서 모든 원소의 위수 중 최댓값은?",
    "why": "각 성분의 위수의 최소공배수가 곱군에서의 위수이며 최댓값은 20이다.",
    "written": {
      "type": "integer",
      "expected": "20"
    }
  },
  {
    "id": "ga01a.aluffi-s4-extensions.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 위수 16의 아벨군은 서로 동형이다.",
    "why": "\\(C_{16}\\)에는 위수 16인 원소가 있지만 \\(C_4\\times C_4\\)에는 없다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("aluffi",4,[
  "ga01a.aluffi-s4-conjugacy",
  "ga01a.aluffi-s4-sylow",
  "ga01a.aluffi-s4-extensions"
]);
MA.challenge.registerTopic("ga01a.fraleigh-s1-symmetry",[
  {
    "id": "ga01a.fraleigh-s1-symmetry.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정삼각형의 대칭은 꼭짓점 집합에서 어떤 함수를 유도하는가?",
    "why": "대칭은 가역적이며 꼭짓점을 꼭짓점으로 보내므로 전단사이다.",
    "choices": [
      "전단사",
      "상수 함수",
      "항상 항등함수"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s1-symmetry.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정오각형을 보존하는 회전은 항등회전을 포함하여 몇 개인가?",
    "why": "회전각은 \\(72^\\circ\\)의 다섯 배수 중 하나이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ga01a.fraleigh-s1-symmetry.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정사각형의 한 대각선에 대한 반사를 연속 두 번 적용하면 무엇이 되는가?",
    "why": "반사는 각 점을 대칭점으로 보낸 뒤 원래 점으로 되돌린다.",
    "choices": [
      "90도 회전",
      "평행이동",
      "항등변환"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s1-modular-arithmetic",[
  {
    "id": "ga01a.fraleigh-s1-modular-arithmetic.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 \\(a,b\\)가 11을 법으로 합동이라는 뜻은?",
    "why": "두 정수의 차가 11의 배수일 때 합동이다.",
    "choices": [
      "\\(a=b\\)",
      "\\(11\\mid(a-b)\\)",
      "\\(11\\mid(a+b)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01a.fraleigh-s1-modular-arithmetic.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(-37\\)의 8을 법으로 한 최소 음이 아닌 나머지는?",
    "why": "\\(-37=8(-5)+3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ga01a.fraleigh-s1-modular-arithmetic.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "합동식 \\(4a\\equiv4b\\pmod{12}\\)이면 항상 \\(a\\equiv b\\pmod{12}\\)이다.",
    "why": "\\(a=0,b=3\\)이면 왼쪽 합동은 성립하지만 오른쪽은 성립하지 않는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s1-number-operations",[
  {
    "id": "ga01a.fraleigh-s1-number-operations.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수의 덧셈에서 \\(a\\)와 더하여 0이 되는 원소는?",
    "why": "\\(a+(-a)=0\\)이다.",
    "choices": [
      "\\(a\\)",
      "\\(1-a\\)",
      "\\(-a\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s1-number-operations.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 \\(u,v\\)가 모두 홀수라면 \\(u+v\\)에 대해 반드시 성립하는 것은?",
    "why": "두 홀수의 합은 \\(2(k+l+1)\\) 꼴이다.",
    "choices": [
      "짝수이다.",
      "홀수이다.",
      "소수이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s1-number-operations.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "양의 정수 집합에서 뺄셈은 항상 양의 정수를 결과로 준다.",
    "why": "예를 들어 \\(2-5=-3\\)은 양의 정수가 아니다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("fraleigh",1,[
  "ga01a.fraleigh-s1-symmetry",
  "ga01a.fraleigh-s1-modular-arithmetic",
  "ga01a.fraleigh-s1-number-operations"
]);
MA.challenge.registerTopic("ga01a.fraleigh-s2-closure",[
  {
    "id": "ga01a.fraleigh-s2-closure.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "집합 \\(S\\) 위 이항연산의 정의역과 공역은?",
    "why": "두 원소의 순서쌍마다 \\(S\\)의 원소 하나가 정해져야 한다.",
    "choices": [
      "\\(S\\to S\\)",
      "\\(S\\times S\\to S\\)",
      "\\(S\\to S\\times S\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01a.fraleigh-s2-closure.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 집합에서 어떤 식이 이항연산을 정의하는가?",
    "why": "\\(a-2b\\)는 모든 정수 쌍에 대해 정수이다.",
    "choices": [
      "\\(a*b=a/b\\)",
      "\\(a*b=\\sqrt{a+b}\\)",
      "\\(a*b=a-2b\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s2-closure.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 위 \\(a*b=2a+b-4\\)로 정의하자. \\((3*5)*2\\)의 값은?",
    "why": "\\(3*5=7\\)이며 \\(7*2=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s2-associativity",[
  {
    "id": "ga01a.fraleigh-s2-associativity.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "이항연산 \\(*\\)의 결합법칙을 나타내는 식은?",
    "why": "결합법칙은 세 원소의 괄호 위치를 바꿔도 결과가 같음을 뜻한다.",
    "choices": [
      "\\(a*b=b*a\\)",
      "\\(a*a=a\\)",
      "\\((a*b)*c=a*(b*c)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s2-associativity.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 위 \\(a*b=a+b+6\\)은 왜 결합법칙을 만족하는가?",
    "why": "양쪽 괄호 표현 모두 \\(a+b+c+12\\)로 전개된다.",
    "choices": [
      "두 괄호 표현이 항상 같다.",
      "모든 원소의 제곱이 0이다.",
      "\\(0\\)이 항등원이기 때문이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s2-associativity.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "가환인 이항연산은 반드시 결합법칙을 만족한다.",
    "why": "실수의 평균 연산에서 \\((0*0)*4=2\\)이지만 \\(0*(0*4)=1\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s2-tables",[
  {
    "id": "ga01a.fraleigh-s2-tables.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 집합의 연산표에서 행이 왼쪽 인수이고 열이 오른쪽 인수일 때, \\(a*b\\)는 어디에서 읽는가?",
    "why": "정의된 순서대로 \\(a\\)행과 \\(b\\)열의 교차 칸을 읽는다.",
    "choices": [
      "\\(a\\)행 \\(b\\)열",
      "\\(b\\)행 \\(a\\)열",
      "\\(a\\)행 \\(a\\)열"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s2-tables.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S=\\{0,1\\}\\) 위에서 정의 가능한 서로 다른 이항연산의 총수는?",
    "why": "네 순서쌍 각각에 결과 두 가지를 독립적으로 고른다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "ga01a.fraleigh-s2-tables.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 집합의 연산표가 주대각선에 대해 대칭이다. 어떤 성질이 반드시 성립하는가?",
    "why": "대각선 대칭은 \\(a*b=b*a\\)와 정확히 같다.",
    "choices": [
      "결합법칙",
      "항등원의 존재",
      "가환법칙"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("fraleigh",2,[
  "ga01a.fraleigh-s2-closure",
  "ga01a.fraleigh-s2-associativity",
  "ga01a.fraleigh-s2-tables"
]);
MA.challenge.registerTopic("ga01a.fraleigh-s3-isomorphism",[
  {
    "id": "ga01a.fraleigh-s3-isomorphism.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "이항구조 사이의 동형사상이 되기 위한 조건은?",
    "why": "전단사이면서 이항연산을 보존해야 한다.",
    "choices": [
      "단사이기만 하면 됨",
      "원소 이름을 그대로 유지",
      "전단사이며 연산 보존"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s3-isomorphism.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "동형사상 \\(f:(S,*)\\to(T,\\circ)\\)의 연산 보존 식은?",
    "why": "먼저 연산하고 사상한 결과와 먼저 사상하고 연산한 결과가 같다.",
    "choices": [
      "\\(f(a*b)=f(a)\\circ f(b)\\)",
      "\\(f(a*b)=f(b)\\)",
      "\\(f(a*b)=f(a)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s3-isomorphism.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "동형사상 \\(f:S\\to T\\)의 역함수에 대해 무엇이 성립하는가?",
    "why": "전단사인 연산 보존 사상의 역함수도 연산을 보존한다.",
    "choices": [
      "역함수는 연산을 반드시 뒤집는다.",
      "역함수도 동형사상이다.",
      "역함수는 단사일 수 없다."
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s3-transport",[
  {
    "id": "ga01a.fraleigh-s3-transport.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "동형인 두 유한 이항구조의 원소 수는 어떤 관계인가?",
    "why": "동형사상은 전단사이므로 원소 수가 같다.",
    "choices": [
      "서로 같다.",
      "항상 두 배 차이이다.",
      "한쪽만 유한하다."
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s3-transport.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 위 \\(a*b=a+b+9\\)라 하자. \\(f(a)=a+9\\)는 보통 덧셈 구조로의 동형사상이다. \\(f(4*2)\\)는?",
    "why": "\\(4*2=15\\)이고 \\(f(15)=24\\)이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "ga01a.fraleigh-s3-transport.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "양의 실수의 곱셈 구조에서 실수의 덧셈 구조로 가는 동형사상은?",
    "why": "로그는 전단사이고 \\(\\log(xy)=\\log x+\\log y\\)이다.",
    "choices": [
      "\\(x\\mapsto x^2\\)",
      "\\(x\\mapsto x+1\\)",
      "\\(x\\mapsto\\ln x\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s3-invariants",[
  {
    "id": "ga01a.fraleigh-s3-invariants.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "한 이항구조가 가환이면 그와 동형인 이항구조는 어떤 성질을 갖는가?",
    "why": "동형사상으로 모든 두 원소의 교환 관계를 옮길 수 있다.",
    "choices": [
      "원소가 반드시 하나이다.",
      "가환이다.",
      "항상 비가환이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01a.fraleigh-s3-invariants.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S=\\{0,1,2\\}\\)에서 \\(a*b=a\\)로 정한다. 이 이항구조의 자기동형사상은 몇 개인가?",
    "why": "모든 전단사 \\(f\\)에 대해 \\(f(a*b)=f(a)=f(a)*f(b)\\)이므로 \\(3!=6\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ga01a.fraleigh-s3-invariants.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "원소 수가 같은 두 유한 이항구조는 항상 동형이다.",
    "why": "두 원소 집합의 왼쪽 사영 연산과 상수 연산은 각각 결과가 두 가지와 한 가지이므로 동형이 아니다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("fraleigh",3,[
  "ga01a.fraleigh-s3-isomorphism",
  "ga01a.fraleigh-s3-transport",
  "ga01a.fraleigh-s3-invariants"
]);
MA.challenge.registerTopic("ga01a.fraleigh-s7-generation",[
  {
    "id": "ga01a.fraleigh-s7-generation.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "군 \\(G\\)에서 생성집합 \\(S\\)라는 말의 뜻은?",
    "why": "\\(S\\)를 포함하는 가장 작은 부분군이 \\(G\\) 전체여야 한다.",
    "choices": [
      "\\(\\langle S\\rangle=G\\)",
      "\\(S=G\\)만 가능",
      "\\(S\\)가 반드시 부분군"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s7-generation.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "부분집합 \\(S\\)가 생성하는 부분군은 무엇으로 이루어지는가?",
    "why": "\\(S\\)의 원소와 그 역원들의 모든 유한 곱으로 이루어지며 빈 곱은 항등원이다.",
    "choices": [
      "두 원소의 곱만",
      "원소와 역원의 유한 곱",
      "\\(S\\)의 원소만"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01a.fraleigh-s7-generation.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "덧셈군 \\(\\mathbb Z/42\\mathbb Z\\)에서 \\([14],[21]\\)이 생성하는 부분군의 위수는?",
    "why": "생성 부분군은 7의 배수인 잉여류 전체이며 원소가 6개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s7-cayley-arrows",[
  {
    "id": "ga01a.fraleigh-s7-cayley-arrows.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "오른쪽 곱셈을 사용하는 Cayley 유향그래프에서 생성원 \\(s\\)로 표시한 간선의 도착점은?",
    "why": "오른쪽 곱셈 규약에 따라 도착점은 \\(gs\\)이다.",
    "choices": [
      "\\(g^{-1}s\\)",
      "\\(gs\\)",
      "\\(sg\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01a.fraleigh-s7-cayley-arrows.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/13\\mathbb Z\\)의 Cayley 유향그래프에서 간선마다 \\([4]\\)를 더한다. \\([1]\\)에서 시작해 5개 간선을 따르면 어디에 도착하는가? 최소 음이 아닌 대표를 쓰시오.",
    "why": "\\(1+5\\cdot4=21\\equiv8\\pmod{13}\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "ga01a.fraleigh-s7-cayley-arrows.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 군의 Cayley 유향그래프에서 생성원 \\(s\\)에 해당하는 간선만 남겼다. 각 유향 순환의 길이는?",
    "why": "\\(gs^k=g\\)인 최소 양의 \\(k\\)는 \\(s\\)의 위수이다.",
    "choices": [
      "\\(s\\)의 위수",
      "군의 위수 항상",
      "생성집합의 크기"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s7-connectivity",[
  {
    "id": "ga01a.fraleigh-s7-connectivity.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "생성집합으로 정의된 유한 군의 Cayley 유향그래프에서 항등원으로부터 모든 꼭짓점에 도달할 수 있는가?",
    "why": "유한 군에서 각 생성원의 역원은 그 생성원의 음이 아닌 거듭제곱이므로 유향경로로 표현할 수 있다.",
    "choices": [
      "아벨군에서만 가능하다.",
      "생성원이 하나일 때만 가능하다.",
      "항상 가능하다."
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s7-connectivity.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/16\\mathbb Z\\)에서 \\([6]\\) 하나만을 간선 증가량으로 사용한 Cayley 유향그래프의 연결성분 수는?",
    "why": "생성 부분군의 위수가 8이므로 잉여류에 대응하는 성분은 2개이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ga01a.fraleigh-s7-connectivity.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "군 \\(G\\)가 두 원소 \\(a,b\\)로 생성되면 \\(a,ab\\)로도 생성된다.",
    "why": "\\(b=a^{-1}(ab)\\)이므로 새 생성원으로 기존 생성원 모두를 표현할 수 있다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("fraleigh",7,[
  "ga01a.fraleigh-s7-generation",
  "ga01a.fraleigh-s7-cayley-arrows",
  "ga01a.fraleigh-s7-connectivity"
]);
MA.challenge.registerTopic("ga01a.fraleigh-s12-distance",[
  {
    "id": "ga01a.fraleigh-s12-distance.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 평면의 등거리변환이 보존하는 양은?",
    "why": "모든 두 점 사이의 거리를 보존한다.",
    "choices": [
      "항상 각 점의 원점까지 거리",
      "모든 점의 좌표",
      "거리"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s12-distance.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "평행이동 \\(T_v\\)의 역변환은?",
    "why": "벡터 \\(v\\)를 더한 뒤 \\(-v\\)를 더하면 원래 점으로 돌아간다.",
    "choices": [
      "\\(T_{-v}\\)",
      "\\(T_v\\) 항상",
      "\\(T_{2v}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s12-distance.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원점 중심의 반시계방향 90도 회전으로 점 \\((5,-3)\\)을 옮긴 결과를 순서쌍으로 쓰시오.",
    "why": "회전 공식은 \\((x,y)\\mapsto(-y,x)\\)이다.",
    "written": {
      "type": "integer-vector",
      "expected": "(3,5)"
    }
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s12-reflections",[
  {
    "id": "ga01a.fraleigh-s12-reflections.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "직선 \\(\\ell\\)에 대한 반사가 점별로 고정하는 집합은?",
    "why": "대칭축 위의 점과 그 점들만 반사에 의해 움직이지 않는다.",
    "choices": [
      "\\(\\ell\\)",
      "\\(\\ell\\)에 수직인 모든 직선",
      "평면 전체"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s12-reflections.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "먼저 \\(y=2\\)에 대해 반사하고 이어서 \\(y=7\\)에 대해 반사한다. 결과 평행이동 벡터를 쓰시오.",
    "why": "\\(y\\mapsto4-y\\mapsto14-(4-y)=y+10\\)이다.",
    "written": {
      "type": "integer-vector",
      "expected": "(0,10)"
    }
  },
  {
    "id": "ga01a.fraleigh-s12-reflections.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "서로 다른 두 직선이 한 점에서 만난다. 두 직선에 대한 반사를 차례대로 합성하면 어떤 등거리변환이 되는가?",
    "why": "합성은 교점을 중심으로 두 직선 사이 유향각의 두 배만큼 회전한다.",
    "choices": [
      "영이 아닌 평행이동",
      "한 직선에 대한 반사",
      "교점을 중심으로 한 회전"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s12-orientation",[
  {
    "id": "ga01a.fraleigh-s12-orientation.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "평면 등거리변환 중 방향을 뒤집는 것은?",
    "why": "직선 반사의 선형 부분은 행렬식이 -1이다.",
    "choices": [
      "평행이동",
      "직선 반사",
      "회전"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01a.fraleigh-s12-orientation.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "원점 중심 회전 \\(R_\\alpha\\)와 \\(R_\\beta\\)의 합성은?",
    "why": "같은 중심에 대한 회전각은 합성 시 더해진다.",
    "choices": [
      "\\(R_{\\alpha\\beta}\\)",
      "\\(R_{\\alpha-\\beta}\\)",
      "\\(R_{\\alpha+\\beta}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s12-orientation.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "방향을 보존하는 평면 등거리변환이 서로 다른 두 점을 고정하면 항등변환이다.",
    "why": "영이 아닌 평행이동은 고정점이 없고 비항등 회전은 회전 중심만 고정한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("fraleigh",12,[
  "ga01a.fraleigh-s12-distance",
  "ga01a.fraleigh-s12-reflections",
  "ga01a.fraleigh-s12-orientation"
]);
MA.challenge.registerTopic("ga01a.fraleigh-s15-quotient-elements",[
  {
    "id": "ga01a.fraleigh-s15-quotient-elements.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정규부분군 \\(N\\triangleleft G\\)에 대한 몫군 \\(G/N\\)의 항등원은?",
    "why": "항등원의 잉여류 \\(eN\\)은 \\(N\\) 자체이다.",
    "choices": [
      "\\(G\\)",
      "\\(\\{e\\}\\) 항상",
      "\\(N\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s15-quotient-elements.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정규부분군 \\(N\\triangleleft G\\)에 대해 \\(aN=bN\\)일 조건은?",
    "why": "잉여류가 같을 필요충분조건은 \\(b^{-1}a\\in N\\)이다.",
    "choices": [
      "\\(b^{-1}a\\in N\\)",
      "\\(a=b\\)",
      "\\(a,b\\notin N\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s15-quotient-elements.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "덧셈군 \\(\\mathbb Z/36\\mathbb Z\\)를 \\(\\langle[12]\\rangle\\)로 나눈 몫군의 위수는?",
    "why": "부분군의 위수가 3이므로 몫군의 위수는 12이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s15-quotient-computations",[
  {
    "id": "ga01a.fraleigh-s15-quotient-computations.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "순환군의 몫군에 대해 항상 성립하는 것은?",
    "why": "원래 군의 생성원의 상이 몫군 전체를 생성한다.",
    "choices": [
      "순환군이다.",
      "반드시 자명군이다.",
      "항상 무한군이다."
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s15-quotient-computations.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(G=\\mathbb Z/30\\mathbb Z\\), \\(N=\\langle[10]\\rangle\\)이다. \\([4]+N\\)의 \\(G/N\\)에서의 위수는?",
    "why": "\\(4k\\)가 10의 배수가 되는 최소 양의 \\(k\\)는 5이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ga01a.fraleigh-s15-quotient-computations.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(G/N\\)이 아벨군일 때 모든 \\(a,b\\in G\\)에 대해 무엇이 반드시 성립하는가?",
    "why": "\\(aNbN=bNaN\\)을 정리하면 교환자 \\(aba^{-1}b^{-1}\\)가 \\(N\\)에 속한다.",
    "choices": [
      "\\(ab=ba\\)",
      "\\(a,b\\in N\\)",
      "\\(aba^{-1}b^{-1}\\in N\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s15-simplicity",[
  {
    "id": "ga01a.fraleigh-s15-simplicity.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "비자명한 군이 단순군이라는 뜻은?",
    "why": "정규부분군은 자명부분군과 군 자신뿐이어야 한다.",
    "choices": [
      "모든 부분군이 정규이다.",
      "비자명한 진부분군 중 정규인 것이 없다.",
      "진부분군이 전혀 없다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01a.fraleigh-s15-simplicity.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 아벨군 \\(G\\)가 단순군일 필요충분조건은?",
    "why": "모든 부분군이 정규이며, 비자명 원소가 전체를 생성해야 하므로 소수 위수의 순환군이다.",
    "choices": [
      "\\(G\\)의 위수가 짝수",
      "\\(G\\)가 순환군이면 충분",
      "\\(G\\)의 위수가 소수"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s15-simplicity.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 단순군 \\(G\\)에 지수가 2인 부분군 \\(H\\)가 존재하면 \\(G\\)의 위수는 2이다.",
    "why": "지수 2인 부분군은 정규이고 진부분군이므로 단순성에 의해 자명부분군이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("fraleigh",15,[
  "ga01a.fraleigh-s15-quotient-elements",
  "ga01a.fraleigh-s15-quotient-computations",
  "ga01a.fraleigh-s15-simplicity"
]);
MA.challenge.registerTopic("ga01a.fraleigh-s18-ring-axioms",[
  {
    "id": "ga01a.fraleigh-s18-ring-axioms.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환 \\(R\\)의 덧셈에 관하여 반드시 성립하는 것은?",
    "why": "환의 덧셈 구조는 아벨군이어야 한다.",
    "choices": [
      "\\((R,+)\\)는 순환군",
      "\\((R,+)\\)에는 역원이 없음",
      "\\((R,+)\\)는 아벨군"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s18-ring-axioms.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환의 왼쪽 분배법칙은 어느 식인가?",
    "why": "왼쪽에서 곱하는 연산은 덧셈을 보존한다.",
    "choices": [
      "\\(a(b+c)=ab+ac\\)",
      "\\(a(b+c)=ba+ca\\)",
      "\\(a(b+c)=ab+c\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s18-ring-axioms.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "환 \\(R\\)에서 모든 \\(a\\in R\\)에 대해 \\(a0\\)의 값은?",
    "why": "\\(a0=a(0+0)=a0+a0\\)에서 덧셈 소거법칙을 적용한다.",
    "choices": [
      "\\(-a\\)",
      "\\(0\\)",
      "\\(a\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s18-units",[
  {
    "id": "ga01a.fraleigh-s18-units.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "항등원 \\(1\\ne0\\)인 가환환에서 단원(unit)의 정의는?",
    "why": "곱셈 역원을 갖는 원소를 단원이라 한다.",
    "choices": [
      "어떤 \\(b\\)에 대해 \\(ab=1\\)인 \\(a\\)",
      "어떤 \\(b\\)에 대해 \\(a+b=0\\)인 \\(a\\)",
      "모든 \\(b\\)에 대해 \\(ab=0\\)인 \\(a\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s18-units.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "환 \\(\\mathbb Z/15\\mathbb Z\\)의 모든 단원을 최소 음이 아닌 대표들의 집합으로 쓰시오.",
    "why": "15와 서로소인 잉여류만 곱셈 역원을 갖는다.",
    "written": {
      "type": "integer-set",
      "expected": "{1,2,4,7,8,11,13,14}"
    }
  },
  {
    "id": "ga01a.fraleigh-s18-units.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원환에서 \\(x^2=0\\)이면 \\(1+x\\)는 단원이다.",
    "why": "\\((1+x)(1-x)=(1-x)(1+x)=1-x^2=1\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s18-fields",[
  {
    "id": "ga01a.fraleigh-s18-fields.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "다음 중 체인 것은?",
    "why": "유리수에서는 0이 아닌 모든 수가 유리수인 역수를 갖는다.",
    "choices": [
      "\\(\\mathbb Z/9\\mathbb Z\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01a.fraleigh-s18-fields.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(\\mathbb Z/11\\mathbb Z\\)에서 \\([7]x=[9]\\)의 해를 최소 음이 아닌 정수 대표로 쓰시오.",
    "why": "\\(7\\cdot6=42\\equiv9\\pmod{11}\\)이며 역원이 있어 해는 유일하다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ga01a.fraleigh-s18-fields.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(F\\)에서 영이 아닌 원소 전체 \\(F^\\times\\)는 곱셈에 대해 어떤 구조인가?",
    "why": "곱셈이 가환이며 항등원과 모든 역원이 존재한다.",
    "choices": [
      "아벨군",
      "덧셈에 대한 부분군",
      "항상 유한 순환군"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("fraleigh",18,[
  "ga01a.fraleigh-s18-ring-axioms",
  "ga01a.fraleigh-s18-units",
  "ga01a.fraleigh-s18-fields"
]);
MA.challenge.registerTopic("ga01a.fraleigh-s19-zero-divisors",[
  {
    "id": "ga01a.fraleigh-s19-zero-divisors.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "항등원 \\(1\\ne0\\)인 가환환에서 영인자란 무엇인가?",
    "why": "영이 아닌 원소가 다른 영이 아닌 원소와 곱해 0이 되면 영인자이다.",
    "choices": [
      "\\(a\\ne0\\)이고 어떤 \\(b\\ne0\\)에 대해 \\(ab=0\\)",
      "\\(a=0\\)만 해당",
      "\\(a\\)가 단원"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s19-zero-divisors.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/18\\mathbb Z\\)의 영이 아닌 영인자의 개수를 구하시오.",
    "why": "17개의 영이 아닌 잉여류 중 6개가 단원이므로 나머지 11개가 영인자이다.",
    "written": {
      "type": "integer",
      "expected": "11"
    }
  },
  {
    "id": "ga01a.fraleigh-s19-zero-divisors.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "항등원이 있는 가환환에서 단원 \\(u\\)와 원소 \\(v\\)가 \\(uv=0\\)을 만족하면?",
    "why": "양변에 \\(u^{-1}\\)을 곱하면 \\(v=0\\)이다.",
    "choices": [
      "\\(u=0\\)",
      "\\(v=u\\)",
      "\\(v=0\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s19-domain-cancellation",[
  {
    "id": "ga01a.fraleigh-s19-domain-cancellation.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정역의 정의로 옳은 것은?",
    "why": "정역은 \\(1\\ne0\\)인 가환환으로 영이 아닌 영인자가 없다.",
    "choices": [
      "덧셈이 가환이 아닌 환",
      "영인자가 없는 비영 가환 단위원환",
      "모든 원소가 단원인 환"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01a.fraleigh-s19-domain-cancellation.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정역에서 \\(a\\ne0\\)이고 \\(ab=ac\\)라면?",
    "why": "\\(a(b-c)=0\\)이고 영인자가 없으므로 \\(b=c\\)이다.",
    "choices": [
      "\\(a=1\\)",
      "\\(b=-c\\)",
      "\\(b=c\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s19-domain-cancellation.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 유한 정역은 체이다.",
    "why": "영이 아닌 \\(a\\)에 대한 곱셈 사상 \\(x\\mapsto ax\\)는 소거법칙으로 단사이고 유한성으로 전사이므로 1의 원상이 존재한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s19-characteristic",[
  {
    "id": "ga01a.fraleigh-s19-characteristic.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원환의 표수가 양의 정수 \\(m\\)이라는 뜻은?",
    "why": "\\(m\\)은 \\(m\\cdot1=0\\)을 만족하는 최소 양의 정수이다.",
    "choices": [
      "환의 전체 원소 수",
      "모든 단원의 위수의 합",
      "\\(m\\cdot1=0\\)인 최소 양의 정수"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s19-characteristic.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단위원환 \\(\\mathbb Z/8\\mathbb Z\\times\\mathbb Z/12\\mathbb Z\\)의 표수를 구하시오.",
    "why": "\\((1,1)\\)의 덧셈 위수는 8과 12의 최소공배수인 24이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "ga01a.fraleigh-s19-characteristic.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정역의 양의 표수가 소수여야 하는 이유는?",
    "why": "합성수 \\(m=ab\\)가 표수이면 \\(a\\cdot1,b\\cdot1\\)이 영이 아니면서 곱이 0이 되어 모순이다.",
    "choices": [
      "정역의 모든 원소는 단원이다.",
      "합성수 표수는 영인자를 만든다.",
      "모든 정역은 유한하다."
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("fraleigh",19,[
  "ga01a.fraleigh-s19-zero-divisors",
  "ga01a.fraleigh-s19-domain-cancellation",
  "ga01a.fraleigh-s19-characteristic"
]);
MA.challenge.registerTopic("ga01a.fraleigh-s20-fermat",[
  {
    "id": "ga01a.fraleigh-s20-fermat.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "소수 \\(p\\)와 \\(p\\nmid a\\)인 정수 \\(a\\)에 대한 Fermat 소정리의 형태는?",
    "why": "영이 아닌 잉여류의 곱셈군에서 \\([a]\\)의 위수는 \\(p-1\\)을 나눈다.",
    "choices": [
      "\\(a^{p-1}\\equiv0\\pmod p\\)",
      "\\(a^{p-1}\\equiv1\\pmod p\\)",
      "\\(a^p\\equiv1\\pmod p\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01a.fraleigh-s20-fermat.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(5^{123}\\)을 13으로 나눈 최소 음이 아닌 나머지는?",
    "why": "\\(123\\equiv3\\pmod{12}\\)이므로 \\(5^{123}\\equiv5^3\\equiv8\\pmod{13}\\)이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "ga01a.fraleigh-s20-fermat.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 \\(a\\)와 소수 \\(p\\)에 대해 조건 없이 \\(a^{p-1}\\equiv1\\pmod p\\)가 성립한다.",
    "why": "\\(a=p=5\\)이면 왼쪽은 0과 합동이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s20-totient",[
  {
    "id": "ga01a.fraleigh-s20-totient.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "양의 정수 \\(n\\)에 대한 Euler 함수 \\(\\varphi(n)\\)의 정의는?",
    "why": "\\(1\\)부터 \\(n\\)까지의 정수 중 \\(n\\)과 서로소인 정수를 센다.",
    "choices": [
      "\\(n-1\\) 항상",
      "\\(n\\)의 양의 약수 수",
      "\\(\\#\\{k:1\\le k\\le n,\\ \\gcd(k,n)=1\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s20-totient.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\varphi(72)\\)의 값을 구하시오.",
    "why": "\\(72=2^3\\cdot3^2\\)이므로 \\(72(1-1/2)(1-1/3)=24\\)이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "ga01a.fraleigh-s20-totient.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "서로소인 양의 정수 \\(m,n\\)에 대해 \\(\\varphi(mn)\\)은?",
    "why": "중국인의 나머지 정리로 가역 잉여류가 두 법의 가역 잉여류 쌍과 대응한다.",
    "choices": [
      "\\(mn\\)",
      "\\(\\varphi(m)\\varphi(n)\\)",
      "\\(\\varphi(m)+\\varphi(n)\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s20-euler-applications",[
  {
    "id": "ga01a.fraleigh-s20-euler-applications.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 \\(a\\)가 양의 정수 \\(n>1\\)과 서로소일 때 Euler 정리가 보장하는 합동식은?",
    "why": "가역 잉여류의 곱셈군의 위수는 \\(\\varphi(n)\\)이다.",
    "choices": [
      "\\(a^{\\varphi(n)}\\equiv1\\pmod n\\)",
      "\\(a^n\\equiv1\\pmod n\\)",
      "\\(a^{\\varphi(n)}\\equiv a\\pmod n\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s20-euler-applications.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(7^{85}\\)을 20으로 나눈 최소 음이 아닌 나머지는?",
    "why": "\\(\\varphi(20)=8\\)이고 \\(85\\equiv5\\pmod8\\)이다. \\(7^2\\equiv9\\)와 \\(7^4\\equiv1\\)이므로 나머지는 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "ga01a.fraleigh-s20-euler-applications.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "서로소인 정수 \\(a,n\\)에서 \\(n>1\\)이고 \\(a\\)의 법 \\(n\\)에서의 곱셈 위수를 \\(d\\)라 하자. 반드시 성립하는 것은?",
    "why": "Lagrange 정리에 따라 원소의 위수는 가역 잉여류 군의 위수를 나눈다.",
    "choices": [
      "\\(d=\\varphi(n)\\) 항상",
      "\\(d\\mid n\\) 항상",
      "\\(d\\mid\\varphi(n)\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("fraleigh",20,[
  "ga01a.fraleigh-s20-fermat",
  "ga01a.fraleigh-s20-totient",
  "ga01a.fraleigh-s20-euler-applications"
]);
MA.challenge.registerTopic("ga01a.fraleigh-s21-fraction-equivalence",[
  {
    "id": "ga01a.fraleigh-s21-fraction-equivalence.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정역 \\(D\\)의 분수체를 구성할 때 \\(b,d\\ne0\\)인 순서쌍 \\((a,b),(c,d)\\)의 동치 조건은?",
    "why": "분수의 교차 곱이 같을 때 같은 분수를 나타낸다.",
    "choices": [
      "\\(ab=cd\\)",
      "\\(a=c\\) 항상",
      "\\(ad=bc\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s21-fraction-equivalence.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "분수체의 분수 \\(a/b\\)에서 분모 \\(b\\)에 대한 제한은?",
    "why": "분모는 정역의 영이 아닌 원소여야 한다.",
    "choices": [
      "\\(b\\ne0\\)",
      "\\(b\\)는 반드시 단원",
      "\\(b=a\\) 항상"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s21-fraction-equivalence.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\operatorname{Frac}(\\mathbb Z)\\)에서 \\((-18,24)\\)가 나타내는 분수를 기약분수로 쓰시오.",
    "why": "분자와 분모를 6으로 나누면 \\(-3/4\\)이다.",
    "written": {
      "type": "rational",
      "expected": "-3/4"
    }
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s21-fraction-operations",[
  {
    "id": "ga01a.fraleigh-s21-fraction-operations.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정역의 분수체에서 영이 아닌 분수 \\(a/b\\)의 곱셈 역원은?",
    "why": "\\(a\\ne0\\)이므로 \\(b/a\\)가 정의되며 두 분수의 곱은 1이다.",
    "choices": [
      "\\(b/a\\)",
      "\\(-a/b\\)",
      "\\(-b/a\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s21-fraction-operations.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\operatorname{Frac}(\\mathbb Z)\\)에서 \\(2/9+5/12\\)의 값을 구하시오.",
    "why": "공통분모 36을 사용하면 \\(8/36+15/36=23/36\\)이다.",
    "written": {
      "type": "rational",
      "expected": "23/36"
    }
  },
  {
    "id": "ga01a.fraleigh-s21-fraction-operations.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정역 \\(D\\)의 분수체에서 \\(a/b=0\\)일 필요충분조건은?",
    "why": "\\(a/b=0/1\\)의 동치 조건은 \\(a\\cdot1=b\\cdot0\\)이다.",
    "choices": [
      "\\(b=1\\)",
      "\\(a=b\\)",
      "\\(a=0\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s21-embedding",[
  {
    "id": "ga01a.fraleigh-s21-embedding.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정역 \\(D\\)에서 그 분수체로 가는 표준 매장 사상은?",
    "why": "원소 \\(a\\)를 분수 \\(a/1\\)로 보내면 연산이 보존되고 단사이다.",
    "choices": [
      "\\(a\\mapsto a/a\\)",
      "\\(a\\mapsto a/1\\)",
      "\\(a\\mapsto1/a\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01a.fraleigh-s21-embedding.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정역 \\(D\\)가 이미 체라면 \\(\\operatorname{Frac}(D)\\)는 \\(D\\)와 어떤 관계인가?",
    "why": "모든 분수 \\(a/b\\)는 \\(D\\)에서 \\(ab^{-1}\\)로 표현되므로 표준 매장이 전사이기도 하다.",
    "choices": [
      "반드시 더 크다.",
      "분수체는 존재하지 않는다.",
      "동형이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s21-embedding.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정역 \\(D\\)의 분수체 \\(K\\)에서 \\(D\\)의 표준 매장 상을 포함하는 부분체는 \\(K\\)뿐이다.",
    "why": "그 부분체는 \\(a/1\\)과 영이 아닌 \\(b/1\\)의 역원을 포함하므로 모든 분수 \\(a/b\\)를 포함한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("fraleigh",21,[
  "ga01a.fraleigh-s21-fraction-equivalence",
  "ga01a.fraleigh-s21-fraction-operations",
  "ga01a.fraleigh-s21-embedding"
]);
MA.challenge.registerTopic("ga01a.fraleigh-s22-formal-polynomials",[
  {
    "id": "ga01a.fraleigh-s22-formal-polynomials.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환 \\(R\\) 위 다항식환 \\(R[x]\\)에서 다항식이 같다는 의미는?",
    "why": "다항식은 형식적 계수열이므로 같은 차수의 모든 계수가 일치해야 한다.",
    "choices": [
      "모든 대응 계수가 같다.",
      "상수항만 같다.",
      "차수가 같으면 충분하다."
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s22-formal-polynomials.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "영이 아닌 다항식의 선도계수란?",
    "why": "가장 높은 차수의 영이 아닌 항의 계수를 뜻한다.",
    "choices": [
      "계수들의 합",
      "최고차항의 계수",
      "상수항"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01a.fraleigh-s22-formal-polynomials.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\((\\mathbb Z/7\\mathbb Z)[x]\\)에서 \\((3x^2+5x+1)(4x+2)\\)의 \\(x^2\\) 계수를 최소 음이 아닌 대표로 쓰시오.",
    "why": "\\(3\\cdot2+5\\cdot4=26\\equiv5\\pmod7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s22-degree",[
  {
    "id": "ga01a.fraleigh-s22-degree.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정역 \\(D\\) 위 영이 아닌 다항식 \\(f,g\\in D[x]\\)에 대해 \\(\\deg(fg)\\)는?",
    "why": "두 선도계수의 곱은 영이 아니므로 최고차항이 사라지지 않는다.",
    "choices": [
      "\\(\\deg f\\deg g\\)",
      "\\(\\deg f+\\deg g\\)",
      "\\(\\max(\\deg f,\\deg g)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01a.fraleigh-s22-degree.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\((\\mathbb Z/6\\mathbb Z)[x]\\)에서 \\(f=2x^3+1\\), \\(g=3x^2+2\\)이다. \\(fg\\)의 차수를 구하시오.",
    "why": "\\(x^5\\) 항의 계수는 0이며 \\(fg=4x^3+3x^2+2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ga01a.fraleigh-s22-degree.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "비영 가환 단위원환 \\(R\\)에서 \\(f\\in R[x]\\)가 최고차항 계수 1인 다항식이고 \\(g\\in R[x]\\)가 영이 아니면 \\(\\deg(fg)=\\deg f+\\deg g\\)이다.",
    "why": "곱의 최고차항 계수는 \\(g\\)의 영이 아닌 선도계수와 같으므로 사라지지 않는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s22-evaluation-division",[
  {
    "id": "ga01a.fraleigh-s22-evaluation-division.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환환 \\(R\\)에서 다항식 \\(f(x)=a_0+a_1x+a_2x^2\\)의 \\(r\\in R\\)에서의 값은?",
    "why": "부정원 \\(x\\)를 \\(r\\)로 바꾸고 환 연산으로 계산한다.",
    "choices": [
      "\\(a_0+a_1+a_2\\)",
      "\\(a_0r+a_1r^2+a_2r^3\\)",
      "\\(a_0+a_1r+a_2r^2\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s22-evaluation-division.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q[x]\\)에서 \\(f(x)=x^3-2x+5\\)를 \\(x-3\\)으로 나눌 때 나머지는?",
    "why": "나머지 정리에 따라 나머지는 \\(f(3)=27-6+5=26\\)이다.",
    "written": {
      "type": "integer",
      "expected": "26"
    }
  },
  {
    "id": "ga01a.fraleigh-s22-evaluation-division.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(F\\) 위 다항식 나눗셈에서 \\(f=qg+r\\), \\(g\\ne0\\)일 때 나머지 \\(r\\)가 만족하는 조건은?",
    "why": "나눗셈 알고리즘은 나머지가 0이거나 나누는 다항식보다 차수가 낮을 때 종료된다.",
    "choices": [
      "\\(r=g\\) 항상",
      "\\(r=0\\) 또는 \\(\\deg r<\\deg g\\)",
      "\\(\\deg r=\\deg g\\) 항상"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("fraleigh",22,[
  "ga01a.fraleigh-s22-formal-polynomials",
  "ga01a.fraleigh-s22-degree",
  "ga01a.fraleigh-s22-evaluation-division"
]);
MA.challenge.registerTopic("ga01a.fraleigh-s24-matrix-rings",[
  {
    "id": "ga01a.fraleigh-s24-matrix-rings.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(F\\) 위 \\(n\\ge2\\)인 \\(n\\times n\\) 정사각행렬환 \\(M_n(F)\\)의 곱셈 항등원은?",
    "why": "대각성분이 1이고 나머지가 0인 행렬은 양쪽 곱셈에서 모든 행렬을 보존한다.",
    "choices": [
      "영행렬",
      "모든 성분이 1인 행렬",
      "단위행렬 \\(I_n\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s24-matrix-rings.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(A=\\begin{pmatrix}1&3\\\\0&2\\end{pmatrix}\\), \\(B=\\begin{pmatrix}2&1\\\\4&0\\end{pmatrix}\\)이다. \\(AB-BA\\)의 \\((1,1)\\) 성분은?",
    "why": "\\(AB\\)의 해당 성분은 14이고 \\(BA\\)의 성분은 2이므로 차는 12이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "ga01a.fraleigh-s24-matrix-rings.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(F\\) 위 \\(2\\times2\\) 행렬 \\(A\\)가 행렬환의 단원일 필요충분조건은?",
    "why": "행렬이 가역일 필요충분조건은 행렬식이 영이 아니라는 것이다.",
    "choices": [
      "모든 성분이 영이 아님",
      "\\(\\det A\\ne0\\)",
      "\\(\\operatorname{tr} A\\ne0\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s24-quaternions",[
  {
    "id": "ga01a.fraleigh-s24-quaternions.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 사원수환 \\(\\mathbb H\\)에서 원소는 어떤 꼴로 표현되는가?",
    "why": "\\(1,i,j,k\\)를 실수 벡터공간의 기저로 사용한다.",
    "choices": [
      "\\(a+bi+cj+dk,\\ a,b,c,d\\in\\mathbb R\\)",
      "\\(a+bi,\\ a,b\\in\\mathbb R\\)만",
      "\\(a+bj,\\ a,b\\in\\mathbb Z\\)만"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01a.fraleigh-s24-quaternions.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표준 사원수 규약 \\(ij=k\\), \\(ji=-k\\)에서 \\((2i)(3j)-(3j)(2i)\\)의 \\(k\\) 계수를 구하시오.",
    "why": "첫 곱은 \\(6k\\)이고 둘째 곱은 \\(-6k\\)이므로 차는 \\(12k\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "ga01a.fraleigh-s24-quaternions.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 사원수환에서 \\(q=2+i-j\\)의 켤레 \\(\\bar q\\)는?",
    "why": "켤레는 실수 성분을 유지하고 세 허수 성분의 부호를 반전한다.",
    "choices": [
      "\\(-2+i-j\\)",
      "\\(2+i+j\\)",
      "\\(2-i+j\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ga01a.fraleigh-s24-noncommutative-laws",[
  {
    "id": "ga01a.fraleigh-s24-noncommutative-laws.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원을 가진 비가환환에서 원소 \\(a\\)의 양쪽 곱셈 역원 \\(b\\)가 만족하는 조건은?",
    "why": "양쪽 순서에서 모두 곱셈 항등원을 얻어야 한다.",
    "choices": [
      "\\(a+b=1\\)",
      "\\(ab=ba=1\\)",
      "\\(ab=0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01a.fraleigh-s24-noncommutative-laws.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "비가환환에서 단원 \\(a,b\\)의 곱 \\(ab\\)의 역원은?",
    "why": "양쪽 곱을 전개하면 \\(b^{-1}a^{-1}\\)이 양쪽 역원임을 알 수 있다.",
    "choices": [
      "\\(a^{-1}b^{-1}\\) 항상",
      "\\(-ab\\)",
      "\\(b^{-1}a^{-1}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01a.fraleigh-s24-noncommutative-laws.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "영이 아닌 두 행렬 \\(A,B\\in M_2(\\mathbb R)\\)는 \\(AB=0\\)을 만족할 수 없다.",
    "why": "\\(A=\\operatorname{diag}(1,0)\\), \\(B=\\operatorname{diag}(0,1)\\)은 모두 영이 아니지만 곱은 영행렬이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("fraleigh",24,[
  "ga01a.fraleigh-s24-matrix-rings",
  "ga01a.fraleigh-s24-quaternions",
  "ga01a.fraleigh-s24-noncommutative-laws"
]);
MA.challenge.registerTopic("ga01b.fraleigh-s25-positive-cone",[
  {
    "id": "ga01b.fraleigh-s25-positive-cone.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "순서환에서 양의 원소들의 집합 \\(P\\)가 만족해야 하는 조건은?",
    "why": "양의 원소 두 개의 합과 곱은 모두 양수이다.",
    "choices": [
      "덧셈과 곱셈에 대해 닫혀 있다",
      "덧셈 역원에 대해 닫혀 있다",
      "0을 포함한다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s25-positive-cone.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "순서체에서 \\(a<b\\)의 양의 원소를 이용한 정의는?",
    "why": "차 \\(b-a\\)가 양수라는 것이 순서의 정의이다.",
    "choices": [
      "\\(b-a>0\\)",
      "\\(a-b>0\\)",
      "\\(ab>0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s25-positive-cone.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "순서체에서 \\(a<0\\)이면 \\(a^{-1}<0\\)이다.",
    "why": "역원이 양수라면 음수와 양수의 곱인 \\(1\\)이 음수가 되어 모순이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s25-inequalities",[
  {
    "id": "ga01b.fraleigh-s25-inequalities.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "순서체에서 \\(a<b\\), \\(c<0\\)일 때 반드시 성립하는 것은?",
    "why": "음수 \\(c\\)를 곱하면 부등호 방향이 바뀐다.",
    "choices": [
      "\\(ac>bc\\)",
      "\\(ac=bc\\)",
      "\\(ac<bc\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s25-inequalities.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유리수의 표준 순서에서 \\(-3<2x+1<9\\)를 만족하는 정수 \\(x\\)의 개수는?",
    "why": "\\(-2<x<4\\)이므로 가능한 정수는 \\(-1,0,1,2,3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ga01b.fraleigh-s25-inequalities.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "순서체에서 \\(0<a<b\\)일 때 옳은 것은?",
    "why": "\\(a^{-1}-b^{-1}=(b-a)/(ab)>0\\)이다.",
    "choices": [
      "\\(b^{-1}<0<a^{-1}\\)",
      "\\(0<b^{-1}<a^{-1}\\)",
      "\\(0<a^{-1}<b^{-1}\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s25-orderability",[
  {
    "id": "ga01b.fraleigh-s25-orderability.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "다음 중 순서체가 될 수 있는 체는?",
    "why": "유리수체는 표준 순서를 갖는다. 유한체는 양의 표수를 가지며 복소수체에는 제곱이 음수인 원소가 있다.",
    "choices": [
      "\\(\\mathbb C\\)",
      "\\(\\mathbb F_5\\)",
      "\\(\\mathbb Q\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s25-orderability.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표수가 0인 모든 체에는 체의 연산과 양립하는 순서가 존재한다.",
    "why": "복소수체에서 \\(i^2=-1\\)이지만 순서체에서 0이 아닌 제곱은 양수이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "ga01b.fraleigh-s25-orderability.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "순서체 \\(F\\)에서 \\(1+1+\\cdots+1\\) (\\(n\\)개, \\(n>0\\))은 어떤 원소인가?",
    "why": "\\(1=1^2>0\\)이고 양수의 합은 양수이므로 표수는 0이다.",
    "choices": [
      "n이 짝수이면 음수",
      "충분히 큰 n에서 0",
      "항상 양수"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("fraleigh",25,[
  "ga01b.fraleigh-s25-positive-cone",
  "ga01b.fraleigh-s25-inequalities",
  "ga01b.fraleigh-s25-orderability"
]);
MA.challenge.registerTopic("ga01b.fraleigh-s26-kernels",[
  {
    "id": "ga01b.fraleigh-s26-kernels.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환 준동형 \\(f:R\\to S\\)의 핵은?",
    "why": "핵은 0으로 가는 원소들의 집합이다.",
    "choices": [
      "\\(f(R)\\)",
      "\\(f^{-1}(1)\\)",
      "\\(f^{-1}(0)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s26-kernels.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "환 준동형 \\(f:R\\to S\\)가 단사일 필요충분조건은?",
    "why": "덧셈군의 준동형으로 보아 핵이 자명할 때 정확히 단사이다.",
    "choices": [
      "\\(\\ker f=R\\)",
      "\\(\\ker f=\\{0\\}\\)",
      "\\(f(R)=S\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01b.fraleigh-s26-kernels.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "자연스러운 환 준동형 \\(\\mathbb Z/36\\mathbb Z\\to\\mathbb Z/9\\mathbb Z\\)의 핵의 원소 수는?",
    "why": "핵은 9의 배수인 잉여류 네 개이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s26-ideals",[
  {
    "id": "ga01b.fraleigh-s26-ideals.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환환 \\(R\\)의 덧셈 부분군 \\(I\\)가 아이디얼이기 위한 추가 조건은?",
    "why": "아이디얼은 환의 임의의 원소를 곱하는 연산에 닫혀 있어야 한다.",
    "choices": [
      "\\(I\\)가 체이다",
      "\\(I\\)가 1을 포함한다",
      "모든 \\(r\\in R\\)에 대해 \\(rI\\subseteq I\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s26-ideals.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "부분환 \\(\\mathbb Z\\subset\\mathbb Q\\)은 \\(\\mathbb Q\\)의 아이디얼이다.",
    "why": "\\(1\\in\\mathbb Z\\)이지만 \\((1/2)\\cdot1\\notin\\mathbb Z\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "ga01b.fraleigh-s26-ideals.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환 \\(\\mathbb Z/42\\mathbb Z\\)에서 14가 생성하는 아이디얼의 원소 수는?",
    "why": "14의 배수는 0, 14, 28의 세 잉여류이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s26-quotients",[
  {
    "id": "ga01b.fraleigh-s26-quotients.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "아이디얼 \\(I\\)에 대한 몫환에서 \\((a+I)(b+I)\\)의 정의는?",
    "why": "아이디얼의 흡수 성질 덕분에 대표원 곱으로 정의할 수 있다.",
    "choices": [
      "\\(ab+I\\)",
      "\\(ab+R\\)",
      "\\(a+b+I\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s26-quotients.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z[x]/(x^2-2,x-3)\\)의 원소 수는?",
    "why": "\\(x=3\\)을 대입하면 남는 관계는 \\(7=0\\)이므로 \\(\\mathbb Z/7\\mathbb Z\\)와 동형이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "ga01b.fraleigh-s26-quotients.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Q[x]\\)에서 \\(f\\mapsto f(2)\\)의 상으로 유도되는 몫환 동형은?",
    "why": "나머지 정리에 의해 핵은 \\((x-2)\\)이며 상은 모든 유리수이다.",
    "choices": [
      "\\(\\mathbb Q[x]/(x-2)\\cong\\mathbb Q\\)",
      "\\(\\mathbb Q[x]/(x-2)\\cong\\mathbb Q[x]\\)",
      "\\(\\mathbb Q[x]/(x)\\cong\\{0\\}\\)"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("fraleigh",26,[
  "ga01b.fraleigh-s26-kernels",
  "ga01b.fraleigh-s26-ideals",
  "ga01b.fraleigh-s26-quotients"
]);
MA.challenge.registerTopic("ga01b.fraleigh-s28-monomial-order",[
  {
    "id": "ga01b.fraleigh-s28-monomial-order.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단항식 순서에서 곱과의 양립 조건은?",
    "why": "단항식을 같은 단항식으로 곱해도 순서가 보존된다.",
    "choices": [
      "\\(u<v\\Rightarrow uw>vw\\)",
      "\\(u<v\\Rightarrow uw<vw\\)",
      "\\(u<v\\Rightarrow u=v\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01b.fraleigh-s28-monomial-order.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "사전식 순서 \\(x>y\\)에서 \\(2xy^4+3x^2-y^8\\)의 선도 단항식은?",
    "why": "사전식 순서는 먼저 \\(x\\)의 지수를 비교하므로 \\(x^2\\)가 가장 크다.",
    "choices": [
      "\\(x^2\\)",
      "\\(xy^4\\)",
      "\\(y^8\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s28-monomial-order.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "사전식 순서 \\(x>y\\)에서 전체 차수가 더 큰 단항식은 항상 더 크다.",
    "why": "\\(x>y^5\\)이지만 전체 차수는 각각 1과 5이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s28-division",[
  {
    "id": "ga01b.fraleigh-s28-division.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단항식 \\(x^a y^b\\)가 \\(x^c y^d\\)를 나눌 조건은?",
    "why": "몫의 지수들이 모두 음이 아닌 정수여야 한다.",
    "choices": [
      "\\(a\\ge c,\\ b\\ge d\\)",
      "\\(a+b\\le c+d\\)만",
      "\\(a\\le c,\\ b\\le d\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s28-division.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q[x,y]\\)에서 \\(x>y\\) 사전식 순서로 \\(x^2+2xy\\)를 \\(x-y\\)로 나눈 나머지의 \\(y^2\\) 계수는?",
    "why": "\\(x=y\\)를 대입하면 나머지 \\(3y^2\\)를 얻는다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ga01b.fraleigh-s28-division.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "아이디얼 \\(I\\)의 Gröbner 기저로 다항식 \\(f\\)를 나누었을 때 \\(f\\in I\\)인 조건은?",
    "why": "Gröbner 기저로 나눈 정규 나머지가 0일 때 정확히 아이디얼에 속한다.",
    "choices": [
      "몫이 0이다",
      "나머지가 상수이다",
      "나머지가 0이다"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s28-basis-criterion",[
  {
    "id": "ga01b.fraleigh-s28-basis-criterion.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Gröbner 기저 \\(G\\)의 선도 단항식들은 무엇을 생성하는가?",
    "why": "기저의 선도 단항식들은 해당 아이디얼의 선도 단항식 아이디얼을 생성한다.",
    "choices": [
      "선도 단항식 아이디얼",
      "상수항들의 집합",
      "전체 다항식환"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s28-basis-criterion.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q[x,y]\\)에서 \\(I=(x^3,y^2)\\)이다. 몫환의 유리수 벡터공간 차원은?",
    "why": "표준 단항식은 \\(x^a y^b\\)에서 \\(0\\le a<3,0\\le b<2\\)인 여섯 개이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ga01b.fraleigh-s28-basis-criterion.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "사전식 순서 \\(x>y\\)에서 \\(G=\\{x+y,x-y\\}\\subset\\mathbb Q[x,y]\\)가 생성하는 아이디얼의 Gröbner 기저가 아닌 이유는?",
    "why": "차 \\(2y\\)가 아이디얼에 있지만 그 선도 단항식 \\(y\\)는 두 기저 후보의 선도 단항식 \\(x\\)로 나누어지지 않는다.",
    "choices": [
      "\\(y\\)가 선도 아이디얼에 있지만 \\(x\\)로 나누어지지 않는다",
      "기저 원소에 상수가 없다",
      "두 다항식은 같은 차수이다"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("fraleigh",28,[
  "ga01b.fraleigh-s28-monomial-order",
  "ga01b.fraleigh-s28-division",
  "ga01b.fraleigh-s28-basis-criterion"
]);
MA.challenge.registerTopic("ga01b.fraleigh-s32-constructible-fields",[
  {
    "id": "ga01b.fraleigh-s32-constructible-fields.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "작도 가능한 실수의 의미는?",
    "why": "단위 길이와 원점을 출발점으로 유한 번의 자와 컴퍼스 작도를 통해 얻을 수 있다.",
    "choices": [
      "자와 컴퍼스로 유한 번의 작도를 통해 얻는 수",
      "모든 대수적 실수",
      "모든 양의 실수"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s32-constructible-fields.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "작도 가능한 실수 \\(a,b\\)에서 \\(b\\ne0\\)이면 반드시 작도 가능한 수는?",
    "why": "작도 가능한 실수들은 체를 이룬다.",
    "choices": [
      "\\(a/b\\)",
      "항상 \\(\\pi b\\)",
      "항상 \\(\\sqrt[3]{b}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s32-constructible-fields.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 실대수적 수는 작도 가능하다.",
    "why": "\\(\\sqrt[3]{2}\\)의 유리수 위 차수는 3이므로 작도 불가능하다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s32-quadratic-towers",[
  {
    "id": "ga01b.fraleigh-s32-quadratic-towers.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "작도 가능성을 설명하는 체의 확대탑에서 각 단계의 차수는 무엇인가?",
    "why": "직선과 원의 교점은 일차 또는 이차 방정식을 풀어 얻는다.",
    "choices": [
      "항상 3",
      "임의의 소수",
      "1 또는 2"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s32-quadratic-towers.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "세 번의 진정한 이차확대 \\(\\mathbb Q\\subset K_1\\subset K_2\\subset K_3\\)에서 \\([K_3:\\mathbb Q]\\)는?",
    "why": "확대 차수의 곱셈법칙으로 8이다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "ga01b.fraleigh-s32-quadratic-towers.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리수 위 최소다항식 차수가 12인 실수에 대한 결론은?",
    "why": "작도 가능하다면 차수는 2의 거듭제곱을 나누어야 한다. 12는 그렇지 않다.",
    "choices": [
      "차수가 짝수이므로 작도 가능하다",
      "작도 불가능하다",
      "반드시 작도 가능하다"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s32-classical-problems",[
  {
    "id": "ga01b.fraleigh-s32-classical-problems.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위 정육면체의 부피를 두 배로 만드는 작도 문제에 필요한 길이는?",
    "why": "변의 길이를 \\(s\\)라 하면 \\(s^3=2\\)이다.",
    "choices": [
      "\\(\\sqrt[3]{2}\\)",
      "\\(\\sqrt2\\)",
      "\\(2\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s32-classical-problems.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\cos(20^\\circ)\\)에 대해 삼중각 공식으로 \\(u=2\\cos(20^\\circ)\\)가 만족하는 monic 정수 다항식 \\(u^3+au+b=0\\)에서 \\(a\\)는?",
    "why": "\\(2\\cos60^\\circ=u^3-3u=1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-3"
    }
  },
  {
    "id": "ga01b.fraleigh-s32-classical-problems.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위 원과 같은 넓이를 가진 정사각형을 자와 컴퍼스로 작도할 수 없는 이유는?",
    "why": "필요한 변 길이는 \\(\\sqrt\\pi\\)이며, 이는 초월수이다. 모든 작도 가능 수는 대수적이다.",
    "choices": [
      "모든 무리수는 작도 불가능하다",
      "필요한 길이가 음수이다",
      "필요한 길이가 초월수이다"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("fraleigh",32,[
  "ga01b.fraleigh-s32-constructible-fields",
  "ga01b.fraleigh-s32-quadratic-towers",
  "ga01b.fraleigh-s32-classical-problems"
]);
MA.challenge.registerTopic("ga01b.fraleigh-s34-first-isomorphism",[
  {
    "id": "ga01b.fraleigh-s34-first-isomorphism.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "군 준동형 \\(f:G\\to H\\)에 대한 제1동형정리의 결론은?",
    "why": "핵으로 나눈 몫군은 준동형의 상과 동형이다.",
    "choices": [
      "\\(G\\cong\\ker f\\)",
      "\\(G/\\ker f\\cong f(G)\\)",
      "\\(G/\\ker f\\cong H\\) 항상"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01b.fraleigh-s34-first-isomorphism.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "위수가 84인 군에서 준동형의 상의 위수가 21이면 핵의 위수는?",
    "why": "제1동형정리와 라그랑주 정리에 의해 84/21이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ga01b.fraleigh-s34-first-isomorphism.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "핵이 자명한 군 준동형은 항상 전사이다.",
    "why": "포함 사상 \\(\\mathbb Z\\to\\mathbb Q\\)은 단사이지만 전사가 아니다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s34-second-isomorphism",[
  {
    "id": "ga01b.fraleigh-s34-second-isomorphism.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(H\\le G\\), \\(N\\trianglelefteq G\\)일 때 제2동형정리가 비교하는 두 몫군은?",
    "why": "\\(H\\to HN/N\\)의 핵은 \\(H\\cap N\\)이다.",
    "choices": [
      "\\(G/H,\\ G/N\\)",
      "\\(H/N,\\ HN/H\\)",
      "\\(H/(H\\cap N),\\ HN/N\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s34-second-isomorphism.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한군의 부분군 \\(H\\)와 정규부분군 \\(N\\)에 대해 \\(|H|=18,|N|=20,|H\\cap N|=2\\)이면 \\(|HN|\\)은?",
    "why": "곱집합의 크기는 두 위수의 곱을 교집합의 위수로 나눈 값이다.",
    "written": {
      "type": "integer",
      "expected": "180"
    }
  },
  {
    "id": "ga01b.fraleigh-s34-second-isomorphism.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(H\\cap N=\\{e\\}\\)일 때 자연 사상 \\(H\\to HN/N\\)은?",
    "why": "핵이 자명하고 정의상 전사이므로 동형이다.",
    "choices": [
      "동형",
      "단사이지만 전사가 아님",
      "항상 영 사상"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s34-third-correspondence",[
  {
    "id": "ga01b.fraleigh-s34-third-correspondence.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(N\\subseteq K\\trianglelefteq G\\), \\(N\\trianglelefteq G\\)일 때 제3동형정리의 결론은?",
    "why": "자연 사상 \\(G/N\\to G/K\\)의 핵은 \\(K/N\\)이다.",
    "choices": [
      "\\((G/N)/(K/N)\\cong K\\)",
      "\\((G/N)/(K/N)\\cong G/K\\)",
      "\\(G/N\\cong G/K\\) 항상"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01b.fraleigh-s34-third-correspondence.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "위수 120인 군 \\(G\\)의 정규부분군 \\(N\\subset K\\)의 위수가 각각 5, 30이면 \\(|(G/N)/(K/N)|\\)은?",
    "why": "제3동형정리로 G/K의 위수와 같다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ga01b.fraleigh-s34-third-correspondence.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(N\\trianglelefteq G\\)일 때 \\(G/N\\)의 정규부분군에 대응하는 \\(G\\)의 부분군은?",
    "why": "몫사상의 역상은 N을 포함하고 정규성을 보존한다.",
    "choices": [
      "N에 포함되는 모든 부분군",
      "N을 포함하는 정규부분군",
      "N과 교집합이 자명한 부분군"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("fraleigh",34,[
  "ga01b.fraleigh-s34-first-isomorphism",
  "ga01b.fraleigh-s34-second-isomorphism",
  "ga01b.fraleigh-s34-third-correspondence"
]);
MA.challenge.registerTopic("ga01b.fraleigh-s41-simplices",[
  {
    "id": "ga01b.fraleigh-s41-simplices.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "추상 단체 복합체에 단체가 포함되면 반드시 포함되는 것은?",
    "why": "단체 복합체는 단체의 모든 면에 대해 닫혀 있다.",
    "choices": [
      "그 단체의 모든 면",
      "같은 차원의 모든 단체",
      "그 단체를 포함하는 모든 단체"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s41-simplices.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "서로 다른 네 꼭짓점으로 이루어진 3-단체의 1차원 면의 수는?",
    "why": "네 꼭짓점에서 두 개씩 선택한다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ga01b.fraleigh-s41-simplices.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "두 방향이 반대인 같은 유향 단체는 정수 계수 사슬군에서 어떤 관계인가?",
    "why": "방향을 뒤집으면 사슬의 부호가 바뀐다.",
    "choices": [
      "서로 독립인 생성원",
      "항상 같은 원소",
      "서로 덧셈 역원"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s41-boundary",[
  {
    "id": "ga01b.fraleigh-s41-boundary.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유향 변 \\([u,v]\\)의 경계는?",
    "why": "경계는 끝점에서 시작점을 뺀 사슬이다.",
    "choices": [
      "\\([u]+[v]\\)",
      "\\([u]-[v]\\)",
      "\\([v]-[u]\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s41-boundary.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유향 삼각형 \\([a,b,c]\\)의 경계는?",
    "why": "각 꼭짓점을 제거한 면에 교대로 부호를 부여한다.",
    "choices": [
      "\\([a]+[b]+[c]\\)",
      "\\([b,c]+[a,c]+[a,b]\\)",
      "\\([b,c]-[a,c]+[a,b]\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s41-boundary.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 계수 사슬 \\(3[a,b]+2[b,c]-[a,c]\\)의 경계에서 꼭짓점 \\([b]\\)의 계수는?",
    "why": "첫 변에서 3, 둘째 변에서 -2가 기여한다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s41-cycles-boundaries",[
  {
    "id": "ga01b.fraleigh-s41-cycles-boundaries.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 계수 단체 호몰로지에서 \\(H_n\\)의 정의는?",
    "why": "사이클군을 경계군으로 나눈 몫군이다.",
    "choices": [
      "\\(\\operatorname{im}\\partial_n/\\ker\\partial_{n+1}\\)",
      "\\(C_n/\\ker\\partial_n\\)",
      "\\(\\ker\\partial_n/\\operatorname{im}\\partial_{n+1}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s41-cycles-boundaries.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 1-사이클은 모든 단체 복합체에서 1-경계이다.",
    "why": "삼각형의 테두리만 있는 복합체의 순환 사슬은 0이 아니지만 2-단체가 없다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "ga01b.fraleigh-s41-cycles-boundaries.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\partial_n\\partial_{n+1}=0\\)이 보장하는 것은?",
    "why": "모든 경계는 다시 경계를 취하면 0이므로 사이클이다.",
    "choices": [
      "\\(\\partial_n\\)이 항상 전사",
      "\\(\\operatorname{im}\\partial_{n+1}\\subseteq\\ker\\partial_n\\)",
      "\\(\\ker\\partial_n=0\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("fraleigh",41,[
  "ga01b.fraleigh-s41-simplices",
  "ga01b.fraleigh-s41-boundary",
  "ga01b.fraleigh-s41-cycles-boundaries"
]);
MA.challenge.registerTopic("ga01b.fraleigh-s42-components",[
  {
    "id": "ga01b.fraleigh-s42-components.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 계수 비축약 0차 호몰로지의 자유 생성원에 대응하는 것은?",
    "why": "변의 경계 관계로 같은 연결성분의 꼭짓점들이 동일시된다.",
    "choices": [
      "모든 변",
      "연결성분",
      "모든 삼각형"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01b.fraleigh-s42-components.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 개의 서로소 삼각형 테두리와 세 개의 고립 꼭짓점으로 이루어진 복합체의 0차 Betti 수는?",
    "why": "각 테두리와 각 고립 꼭짓점이 각각 한 연결성분이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ga01b.fraleigh-s42-components.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결된 비어 있지 않은 유한 단체 복합체의 정수 계수 비축약 0차 호몰로지는?",
    "why": "모든 꼭짓점이 경계 관계로 하나의 생성원과 동일시된다.",
    "choices": [
      "0",
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Z\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s42-graphs",[
  {
    "id": "ga01b.fraleigh-s42-graphs.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "1차원 단체 복합체에서 1-경계군은 무엇인가?",
    "why": "2-단체가 없어서 2차 경계 사상의 상은 0이다.",
    "choices": [
      "모든 1-사이클",
      "자명군",
      "모든 1-사슬"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01b.fraleigh-s42-graphs.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결된 그래프를 1차원 단체 복합체로 보자. 꼭짓점 7개, 변 11개일 때 1차 Betti 수는?",
    "why": "경계 사상의 계수는 6이므로 핵의 계수는 11-6이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ga01b.fraleigh-s42-graphs.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "연결된 유한 그래프의 1차 호몰로지는 항상 0이다.",
    "why": "삼각형의 테두리에는 하나의 독립 순환이 존재한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s42-filled-simplices",[
  {
    "id": "ga01b.fraleigh-s42-filled-simplices.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "2-단체 하나를 모든 면과 함께 포함한 복합체의 1차 정수 호몰로지는?",
    "why": "유일한 독립 1-사이클은 채워진 삼각형의 경계이므로 몫군에서 0이다.",
    "choices": [
      "0",
      "위수 2인 순환군",
      "정수의 덧셈군"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s42-filled-simplices.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "삼각형 두 개가 한 꼭짓점만 공유하고 각각 테두리만 있는 복합체에 한 삼각형의 내부를 채웠다. 1차 Betti 수는?",
    "why": "두 독립 사이클 중 한 개가 2-경계가 되므로 한 개가 남는다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ga01b.fraleigh-s42-filled-simplices.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "사면체의 테두리 복합체(3-단체 자체는 제외)의 정수 계수 2차 호몰로지는?",
    "why": "네 면의 방향을 맞춘 합이 2-사이클을 생성하며 3-경계는 없다.",
    "choices": [
      "0",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^4\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("fraleigh",42,[
  "ga01b.fraleigh-s42-components",
  "ga01b.fraleigh-s42-graphs",
  "ga01b.fraleigh-s42-filled-simplices"
]);
MA.challenge.registerTopic("ga01b.fraleigh-s43-surface-homology",[
  {
    "id": "ga01b.fraleigh-s43-surface-homology.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "닫힌 연결 가향 곡면의 최고차 정수 호몰로지군은?",
    "why": "일관된 방향의 기본 사이클이 2차 호몰로지를 생성한다.",
    "choices": [
      "\\(\\mathbb Z\\)",
      "0",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s43-surface-homology.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "종수 3인 닫힌 연결 가향 곡면의 1차 정수 호몰로지의 자유 계수는?",
    "why": "가향 곡면의 1차 호몰로지는 손잡이마다 독립 생성원 두 개를 갖는다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ga01b.fraleigh-s43-surface-homology.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 닫힌 연결 곡면의 2차 정수 호몰로지는 정수의 덧셈군과 동형이다.",
    "why": "실사영평면은 비가향이므로 2차 정수 호몰로지가 0이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s43-torsion",[
  {
    "id": "ga01b.fraleigh-s43-torsion.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "호몰로지군의 꼬임 원소란 무엇인가?",
    "why": "어떤 양의 정수 배가 0인 원소이다.",
    "choices": [
      "유한 위수의 원소",
      "무한 위수의 원소",
      "모든 자유 생성원"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s43-torsion.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z^2\\oplus\\mathbb Z/6\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\)의 꼬임 부분군의 위수는?",
    "why": "두 유한 순환군의 직접합이 꼬임 부분군이다.",
    "written": {
      "type": "integer",
      "expected": "24"
    }
  },
  {
    "id": "ga01b.fraleigh-s43-torsion.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "클라인 병과 원환면을 정수 계수 1차 호몰로지로 구별할 수 있는 이유는?",
    "why": "클라인 병의 1차 호몰로지는 \\(\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\), 원환면의 것은 \\(\\mathbb Z^2\\)이다.",
    "choices": [
      "두 군은 모두 유한군이다",
      "원환면의 1차 호몰로지는 0이다",
      "클라인 병에는 0이 아닌 꼬임 원소가 있고 원환면에는 없다"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s43-euler-invariant",[
  {
    "id": "ga01b.fraleigh-s43-euler-invariant.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 단체 복합체의 오일러 특성수는 어떻게 계산하는가?",
    "why": "각 차원 단체의 개수를 차원에 따라 교대 부호로 합한다.",
    "choices": [
      "단체 수의 교대합",
      "모든 단체 수의 곱",
      "최대 차원의 단체 수"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s43-euler-invariant.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "어떤 닫힌 연결 가향 곡면의 삼각분할에 꼭짓점 12개, 변 42개, 면 28개가 있다. 종수는?",
    "why": "\\(\\chi=12-42+28=-2=2-2g\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ga01b.fraleigh-s43-euler-invariant.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "두 공간의 같은 차수 정수 호몰로지군이 서로 동형이 아닐 때 내릴 수 있는 결론은?",
    "why": "위상동형은 모든 차수에서 호몰로지 동형을 유도한다.",
    "choices": [
      "두 공간은 모두 비연결이다",
      "두 공간은 위상동형이 아니다",
      "두 공간의 차원은 반드시 다르다"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("fraleigh",43,[
  "ga01b.fraleigh-s43-surface-homology",
  "ga01b.fraleigh-s43-torsion",
  "ga01b.fraleigh-s43-euler-invariant"
]);
MA.challenge.registerTopic("ga01b.fraleigh-s45-irreducibles",[
  {
    "id": "ga01b.fraleigh-s45-irreducibles.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정역에서 기약원소의 정의는?",
    "why": "0이 아닌 비단원이며, 두 원소의 곱으로 나타내면 하나는 단원이어야 한다.",
    "choices": [
      "곱셈 역원을 가진 원소",
      "0이 아닌 비단원으로서 모든 두 인수 분해에 단원이 등장한다",
      "모든 비영원소"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01b.fraleigh-s45-irreducibles.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정역에서 두 원소가 동반원이라는 의미는?",
    "why": "두 원소 중 하나가 다른 하나에 단원을 곱한 것이다.",
    "choices": [
      "합이 0이다",
      "곱이 반드시 1이다",
      "단원 배만큼 차이 난다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s45-irreducibles.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유일인수분해정역에서는 모든 기약원소가 소원소이다.",
    "why": "기약인수분해의 유일성으로 곱을 나누는 기약원소는 한 인수를 나눈다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s45-factorization",[
  {
    "id": "ga01b.fraleigh-s45-factorization.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유일인수분해정역에서 인수분해의 유일성은 무엇을 무시하는가?",
    "why": "기약인수의 순서와 단원 배는 유일성의 예외이다.",
    "choices": [
      "기약인수의 중복도",
      "기약인수 개수",
      "인수 순서와 동반원 교체"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s45-factorization.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 1260의 소인수분해에서 중복도를 포함한 양의 소인수의 개수는?",
    "why": "\\(1260=2^2\\cdot3^2\\cdot5\\cdot7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ga01b.fraleigh-s45-factorization.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Z[\\sqrt{-5}]\\)에서 2가 소원소가 아님을 보여 주는 곱은?",
    "why": "\\((1+\\sqrt{-5})(1-\\sqrt{-5})=6\\)은 2로 나누어지지만 두 인수는 모두 2로 나누어지지 않는다.",
    "choices": [
      "\\(2\\cdot3\\)",
      "\\((1+\\sqrt{-5})(1-\\sqrt{-5})\\)",
      "\\(1\\cdot1\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s45-divisibility",[
  {
    "id": "ga01b.fraleigh-s45-divisibility.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유일인수분해정역에서 0이 아닌 두 원소의 최대공약수는 무엇에 대해 유일한가?",
    "why": "최대공약수들은 서로 나누므로 단원 배만큼 차이 난다.",
    "choices": [
      "임의의 비단원 배",
      "단원 배",
      "덧셈 상수"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01b.fraleigh-s45-divisibility.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q[x]\\)에서 \\(f=x^4(x-2)^2\\), \\(g=x^3(x-2)^5\\)의 monic 최대공약수의 차수는?",
    "why": "공통 기약인수의 지수는 각각 작은 쪽을 선택하므로 차수는 3+2이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ga01b.fraleigh-s45-divisibility.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유일인수분해정역에서 서로 동반원이 아닌 기약원소 \\(p,q\\)가 모두 \\(a\\)를 나누면 반드시 성립하는 것은?",
    "why": "\\(a\\ne0\\)이면 인수분해에 두 기약인수가 각각 존재하며 \\(a=0\\)인 경우도 성립한다.",
    "choices": [
      "\\(p+q\\mid a\\) 항상",
      "\\(pq\\mid a\\)",
      "\\(p^2q^2\\mid a\\) 항상"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("fraleigh",45,[
  "ga01b.fraleigh-s45-irreducibles",
  "ga01b.fraleigh-s45-factorization",
  "ga01b.fraleigh-s45-divisibility"
]);
MA.challenge.registerTopic("ga01b.fraleigh-s46-euclidean-function",[
  {
    "id": "ga01b.fraleigh-s46-euclidean-function.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 정역의 나눗셈 성질에서 나머지에 요구하는 조건은?",
    "why": "\\(a=bq+r\\)에서 \\(r=0\\)이거나 유클리드 함수값이 제수보다 작아야 한다.",
    "choices": [
      "\\(r=0\\) 또는 \\(\\delta(r)>\\delta(b)\\)",
      "\\(r=b\\)",
      "\\(r=0\\) 또는 \\(\\delta(r)<\\delta(b)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s46-euclidean-function.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(F\\) 위 다항식환 \\(F[x]\\)의 표준 유클리드 함수는?",
    "why": "0이 아닌 다항식의 차수를 사용하면 나눗셈 나머지의 차수가 감소한다.",
    "choices": [
      "계수의 합",
      "다항식의 차수",
      "상수항의 절댓값"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01b.fraleigh-s46-euclidean-function.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 정역의 유클리드 함수는 언제나 하나로 결정된다.",
    "why": "정수환에서는 \\(|n|\\)과 \\(|n|+1\\)이 모두 나눗셈 감소 조건을 만족한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s46-algorithm",[
  {
    "id": "ga01b.fraleigh-s46-algorithm.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유클리드 알고리즘을 사용하여 391과 299의 양의 최대공약수를 구하라.",
    "why": "나머지는 차례로 92, 23, 0이므로 최대공약수는 23이다.",
    "written": {
      "type": "integer",
      "expected": "23"
    }
  },
  {
    "id": "ga01b.fraleigh-s46-algorithm.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q[x]\\)에서 \\(x^3-4x\\)를 \\(x-3\\)으로 나눈 나머지는?",
    "why": "나머지 정리로 27-12이다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  },
  {
    "id": "ga01b.fraleigh-s46-algorithm.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 알고리즘에서 \\(a=bq+r\\)일 때 공약수에 관한 옳은 관계는?",
    "why": "\\(a,b\\)의 공약수는 \\(r=a-bq\\)도 나누며 역도 성립한다.",
    "choices": [
      "a,b의 공약수 집합과 b,r의 공약수 집합이 같다",
      "r이 0일 때만 공약수 집합이 같다",
      "a,b의 공약수는 r을 절대로 나누지 않는다"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s46-principal-ideals",[
  {
    "id": "ga01b.fraleigh-s46-principal-ideals.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 유클리드 정역에 대해 반드시 참인 것은?",
    "why": "0이 아닌 아이디얼에서 유클리드 함수값이 최소인 원소를 택하면 그 원소가 아이디얼을 생성한다.",
    "choices": [
      "반드시 유한환이다",
      "주아이디얼 정역이다",
      "반드시 체이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01b.fraleigh-s46-principal-ideals.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z\\)에서 아이디얼 \\((84,132)\\)의 양의 생성원은?",
    "why": "두 수의 최대공약수가 아이디얼을 생성한다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "ga01b.fraleigh-s46-principal-ideals.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유클리드 정역의 0이 아닌 아이디얼 \\(I\\)에서 유클리드 함수값이 최소인 비영원소 \\(d\\)를 골랐다. \\(a\\in I\\)에 대한 유클리드 나눗셈 \\(a=dq+r\\)에서 왜 \\(r=0\\)인가?",
    "why": "\\(r=a-dq\\in I\\)이고 비영이라면 \\(d\\)의 최소성에 모순된다.",
    "choices": [
      "나머지는 아이디얼 밖에 있으므로",
      "비영 나머지는 최소성에 모순",
      "모든 아이디얼 원소가 단원이므로"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("fraleigh",46,[
  "ga01b.fraleigh-s46-euclidean-function",
  "ga01b.fraleigh-s46-algorithm",
  "ga01b.fraleigh-s46-principal-ideals"
]);
MA.challenge.registerTopic("ga01b.fraleigh-s48-automorphism-definition",[
  {
    "id": "ga01b.fraleigh-s48-automorphism-definition.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 자기동형의 정의는?",
    "why": "체에서 자기 자신으로 가는 전단사 체 준동형이다.",
    "choices": [
      "자기 자신으로 가는 체 동형",
      "모든 자기 함수",
      "모든 덧셈 준동형"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s48-automorphism-definition.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표수 0인 체의 자기동형이 항상 고정하는 부분체는?",
    "why": "자기동형은 1을 고정하므로 1에서 생성되는 소체도 고정한다.",
    "choices": [
      "유리수와 동형인 소체",
      "전체 체의 모든 원소",
      "모든 대수적 확대체"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s48-automorphism-definition.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체의 모든 자기동형은 항등 사상이다.",
    "why": "복소켤레 사상은 복소수체의 비자명한 자기동형이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s48-images-of-generators",[
  {
    "id": "ga01b.fraleigh-s48-images-of-generators.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(F(\\alpha)\\)의 F-자기동형이 \\(\\alpha\\)를 고정한다면 그 사상은?",
    "why": "모든 원소는 \\(\\alpha\\)에 대한 F-계수 유리식이므로 고정된다.",
    "choices": [
      "항상 복소켤레",
      "영 사상",
      "항등 사상"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s48-images-of-generators.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q(\\sqrt{11})\\)의 유리수를 고정하는 체 자기동형의 개수는?",
    "why": "\\(\\sqrt{11}\\)의 상은 두 근 중 하나이며 각각 자기동형을 정한다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ga01b.fraleigh-s48-images-of-generators.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Q(\\sqrt[3]{7})\\subset\\mathbb R\\)의 유리수를 고정하는 자기동형이 자명한 이유는?",
    "why": "\\(x^3-7\\)의 유일한 실근만 확대체에 있으므로 생성원의 상이 고정된다.",
    "choices": [
      "확대 차수가 3이면 모든 자기동형이 자명하다",
      "최소다항식의 다른 근들이 실수가 아니다",
      "생성원이 초월수이다"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s48-fixed-fields",[
  {
    "id": "ga01b.fraleigh-s48-fixed-fields.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 자기동형 \\(\\sigma\\)의 고정체는?",
    "why": "고정체는 자기동형 아래에서 값이 변하지 않는 원소들의 집합이다.",
    "choices": [
      "\\(\\{a:\\sigma(a)=a\\}\\)",
      "\\(\\{a:\\sigma(a)=0\\}\\)",
      "\\(\\{a:\\sigma(a)=-a\\}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s48-fixed-fields.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\sigma\\)가 \\(\\mathbb Q(\\sqrt5)\\)의 자기동형으로 \\(\\sigma(\\sqrt5)=-\\sqrt5\\)이다. \\((3+2\\sqrt5)\\sigma(3+2\\sqrt5)\\)는?",
    "why": "켤레의 곱이므로 9-20이다.",
    "written": {
      "type": "integer",
      "expected": "-11"
    }
  },
  {
    "id": "ga01b.fraleigh-s48-fixed-fields.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Q(\\sqrt2,\\sqrt3)\\)에서 \\(\\sqrt2\\)의 부호만 바꾸는 자기동형의 고정체는?",
    "why": "기저 \\(1,\\sqrt2,\\sqrt3,\\sqrt6\\)에서 \\(\\sqrt2,\\sqrt6\\)의 계수가 0이어야 고정된다.",
    "choices": [
      "\\(\\mathbb Q(\\sqrt3)\\)",
      "\\(\\mathbb Q(\\sqrt2)\\)",
      "\\(\\mathbb Q(\\sqrt6)\\)"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("fraleigh",48,[
  "ga01b.fraleigh-s48-automorphism-definition",
  "ga01b.fraleigh-s48-images-of-generators",
  "ga01b.fraleigh-s48-fixed-fields"
]);
MA.challenge.registerTopic("ga01b.fraleigh-s49-transport-polynomials",[
  {
    "id": "ga01b.fraleigh-s49-transport-polynomials.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 동형 \\(\\sigma:F\\to F'\\)가 유도하는 다항식환 동형은 어떻게 정의하는가?",
    "why": "다항식의 각 계수에 \\(\\sigma\\)를 적용하고 부정원은 그대로 둔다.",
    "choices": [
      "상수항에만 적용한다",
      "지수에만 적용한다",
      "\\(\\sum a_i x^i\\mapsto\\sum\\sigma(a_i)x^i\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s49-transport-polynomials.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 동형으로 계수를 옮겼을 때 기약다항식의 기약성은 어떻게 되는가?",
    "why": "인수분해가 생기면 역동형으로 원래 다항식의 인수분해를 얻는다.",
    "choices": [
      "항상 사라진다",
      "보존된다",
      "차수가 1일 때만 보존된다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01b.fraleigh-s49-transport-polynomials.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\sigma\\)는 \\(\\mathbb Q(\\sqrt3)\\)에서 \\(\\sqrt3\\)의 부호를 바꾼다. \\(f=x^2+(4+\\sqrt3)x+2\\sqrt3\\)의 계수를 옮긴 다항식에서 상수항의 \\(\\sqrt3\\) 계수는?",
    "why": "상수항 \\(2\\sqrt3\\)은 \\(-2\\sqrt3\\)으로 간다.",
    "written": {
      "type": "integer",
      "expected": "-2"
    }
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s49-simple-extension",[
  {
    "id": "ga01b.fraleigh-s49-simple-extension.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\alpha\\)가 F 위 대수적이고 최소다항식이 p일 때 \\(F(\\alpha)\\)를 나타내는 몫환은?",
    "why": "평가 준동형의 핵은 최소다항식이 생성하는 아이디얼이다.",
    "choices": [
      "\\(F[x]/(p)\\)",
      "\\(F[x]/(x)\\) 항상",
      "\\(F[x]\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s49-simple-extension.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\sigma:F\\to E\\)가 체 동형이고 \\(p\\)가 \\(\\alpha\\)의 F 위 최소다항식이다. \\(\\beta\\)가 계수별 상 \\(\\sigma(p)\\)의 근이라면 어떤 동형이 존재하는가?",
    "why": "동형 확장 정리로 \\(\\sigma\\)를 확장하고 \\(\\alpha\\)를 \\(\\beta\\)로 보내는 동형이 존재한다.",
    "choices": [
      "\\(F[x]\\to E(\\beta)\\)",
      "\\(F(\\alpha)\\to E\\) 항상",
      "\\(F(\\alpha)\\to E(\\beta)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s49-simple-extension.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q(\\sqrt{13})\\to\\mathbb C\\)인 유리수를 고정하는 체 매장이 \\(\\sqrt{13}\\)을 13으로 보낼 수 있다.",
    "why": "상은 \\(x^2-13\\)의 근이어야 하는데 13은 근이 아니다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s49-extension-uniqueness",[
  {
    "id": "ga01b.fraleigh-s49-extension-uniqueness.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(F(\\alpha)\\)에서 F 위의 체 매장을 유일하게 결정하는 추가 정보는?",
    "why": "모든 원소는 생성원에 대한 유리식으로 나타난다.",
    "choices": [
      "정의역의 원소 수",
      "공역의 표수만",
      "\\(\\alpha\\)의 상"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s49-extension-uniqueness.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q(\\sqrt[3]{11})\\)에서 복소수체로 가는 유리수를 고정하는 매장의 수는?",
    "why": "아이젠슈타인 판정법으로 최소다항식은 \\(x^3-11\\)이며 서로 다른 복소근 세 개가 각각 매장을 정한다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ga01b.fraleigh-s49-extension-uniqueness.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\alpha\\)의 F 위 최소다항식 차수가 5이고 대수적으로 닫힌 체 L이 F를 포함한다. F-매장 \\(F(\\alpha)\\to L\\)의 수가 5보다 작을 수 있는 이유는?",
    "why": "매장은 서로 다른 근과 대응하므로 최소다항식에 중근이 있으면 그 수가 차수보다 작다.",
    "choices": [
      "모든 매장은 생성원을 0으로 보낸다",
      "대수적으로 닫힌 체에는 다항식의 근이 없다",
      "최소다항식이 중근을 가질 수 있다"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("fraleigh",49,[
  "ga01b.fraleigh-s49-transport-polynomials",
  "ga01b.fraleigh-s49-simple-extension",
  "ga01b.fraleigh-s49-extension-uniqueness"
]);
MA.challenge.registerTopic("ga01b.fraleigh-s52-pure-inseparability",[
  {
    "id": "ga01b.fraleigh-s52-pure-inseparability.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표수 \\(p>0\\)인 체 F 위 대수적 원소 \\(\\alpha\\)가 순수 비분리라는 조건은?",
    "why": "어떤 음이 아닌 정수 n에 대해 \\(\\alpha^{p^n}\\)이 F에 속한다.",
    "choices": [
      "\\(\\alpha^{p^n}\\in F\\)인 n이 존재",
      "최소다항식이 항상 일차",
      "\\(\\alpha^n=1\\)인 n만 존재"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s52-pure-inseparability.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "순수 비분리 확대란 무엇인가?",
    "why": "확대체의 모든 원소가 기초체 위 순수 비분리인 대수적 확대이다.",
    "choices": [
      "모든 원소가 기초체 위 순수 비분리인 확대",
      "모든 최소다항식이 서로 다른 근을 갖는 확대",
      "모든 원소가 초월적인 확대"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s52-pure-inseparability.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "표수 0인 체는 자명하지 않은 순수 비분리 대수적 확대를 가질 수 있다.",
    "why": "표수 0에서는 모든 대수적 확대가 분리적이며 순수 비분리성과 분리성을 동시에 가지면 자명하다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s52-frobenius-roots",[
  {
    "id": "ga01b.fraleigh-s52-frobenius-roots.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표수 5인 체에서 \\((a+b)^5\\)는?",
    "why": "중간 이항계수들이 5의 배수여서 모두 사라진다.",
    "choices": [
      "\\(a^5-b^5\\)",
      "\\(a^5+b^5\\)",
      "\\(5a+5b\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01b.fraleigh-s52-frobenius-roots.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(t\\)가 초월원일 때 \\(\\mathbb F_3(t)\\) 위 \\(x^9-t\\)의 대수적 폐포에서 서로 다른 근의 수는?",
    "why": "한 근을 \\(\\alpha\\)라 하면 \\(x^9-t=(x-\\alpha)^9\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ga01b.fraleigh-s52-frobenius-roots.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 \\(p>0\\)에서 \\(a\\)가 F의 원소이다. 대수적 폐포 안의 \\(x^p-a\\)의 근 두 개 \\(u,v\\)는 왜 같은가?",
    "why": "\\((u-v)^p=u^p-v^p=0\\)이고 체에는 0이 아닌 멱영원소가 없다.",
    "choices": [
      "\\((u-v)^p=0\\)이므로 \\(u=v\\)",
      "모든 체의 원소가 서로 같으므로",
      "\\(u^p=v^p\\)이면 항상 \\(u=-v\\)"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s52-degrees-and-embeddings",[
  {
    "id": "ga01b.fraleigh-s52-degrees-and-embeddings.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "순수 비분리 확대의 기초체를 고정하는 대수적 폐포로의 매장은 몇 개 존재하는가?",
    "why": "각 원소는 기초체 원소의 p-거듭제곱근으로서 유일하게 결정된다.",
    "choices": [
      "정확히 하나",
      "하나도 없다",
      "확대 차수만큼 항상 존재"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01b.fraleigh-s52-degrees-and-embeddings.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(t\\)가 초월원이고 \\(\\alpha^{16}=t\\)이다. \\([\\mathbb F_2(t)(\\alpha):\\mathbb F_2(t)]\\)는?",
    "why": "\\(x^{16}-t\\)는 \\(\\mathbb F_2[t]\\)에서 소원소 t에 대한 아이젠슈타인 판정법을 만족한다.",
    "written": {
      "type": "integer",
      "expected": "16"
    }
  },
  {
    "id": "ga01b.fraleigh-s52-degrees-and-embeddings.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 순수 비분리 확대 \\(E/F\\)가 표수 \\(p>0\\)에서 가질 수 있는 차수의 형태는?",
    "why": "순수 비분리 원소를 차례로 첨가하면 각 단계의 차수는 p의 거듭제곱이다.",
    "choices": [
      "항상 p+1",
      "\\(p^n\\) (\\(n\\ge0\\))",
      "p와 서로소인 정수만"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("fraleigh",52,[
  "ga01b.fraleigh-s52-pure-inseparability",
  "ga01b.fraleigh-s52-frobenius-roots",
  "ga01b.fraleigh-s52-degrees-and-embeddings"
]);
MA.challenge.registerTopic("ga01b.fraleigh-s54-biquadratic",[
  {
    "id": "ga01b.fraleigh-s54-biquadratic.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(K=\\mathbb Q(\\sqrt2,\\sqrt7)\\)의 갈루아군을 생성하는 두 자기동형은?",
    "why": "두 제곱근의 부호를 독립적으로 바꾸는 사상이 자기동형이다.",
    "choices": [
      "두 제곱근을 모두 0으로 보내는 사상",
      "각각 한 제곱근의 부호만 바꾸는 사상",
      "두 제곱근을 서로 바꾸는 사상과 항등"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01b.fraleigh-s54-biquadratic.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q(\\sqrt3,\\sqrt{13})/\\mathbb Q\\)의 이차 중간체의 개수는?",
    "why": "갈루아군은 Klein 4원군이며 위수 2인 부분군이 세 개이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ga01b.fraleigh-s54-biquadratic.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Q(\\sqrt2,\\sqrt{11})\\)에서 두 제곱근의 부호를 동시에 바꾸는 자기동형의 고정체는?",
    "why": "두 근의 곱 \\(\\sqrt{22}\\)는 고정되며 고정체 차수는 2이다.",
    "choices": [
      "\\(\\mathbb Q(\\sqrt{11})\\)",
      "\\(\\mathbb Q(\\sqrt{22})\\)",
      "\\(\\mathbb Q(\\sqrt2)\\)"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s54-cubic-splitting",[
  {
    "id": "ga01b.fraleigh-s54-cubic-splitting.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(x^3-5\\)의 유리수 위 분해체를 얻는 데 실근 \\(\\alpha=\\sqrt[3]5\\) 외에 첨가하면 충분한 원소는?",
    "why": "원시 3차 단위근 \\(\\omega\\)를 첨가하면 근은 \\(\\alpha,\\omega\\alpha,\\omega^2\\alpha\\)이다.",
    "choices": [
      "유리수 5",
      "항상 원시 5차 단위근",
      "원시 3차 단위근"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s54-cubic-splitting.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(x^3-17\\)의 유리수 위 분해체의 확대 차수는?",
    "why": "실근을 첨가하면 차수 3이며 비실수 원시 3차 단위근을 첨가하면 차수가 2배가 된다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ga01b.fraleigh-s54-cubic-splitting.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(x^3-5\\)의 유리수 위 분해체의 갈루아군은 아벨군이다.",
    "why": "기약 삼차식의 분해체 차수가 6이므로 갈루아군은 비아벨군 \\(S_3\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01b.fraleigh-s54-galois-correspondence",[
  {
    "id": "ga01b.fraleigh-s54-galois-correspondence.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 갈루아 확대 \\(K/F\\)의 중간체 M에 대해 \\(M/F\\)가 갈루아 확대일 조건은?",
    "why": "갈루아 대응에 의해 M에 대응하는 부분군이 전체 갈루아군에서 정규여야 한다.",
    "choices": [
      "대응 부분군이 무조건 순환군",
      "대응 부분군의 위수가 항상 1",
      "\\(\\operatorname{Gal}(K/M)\\trianglelefteq\\operatorname{Gal}(K/F)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01b.fraleigh-s54-galois-correspondence.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "갈루아군이 \\(S_3\\)인 유한 갈루아 확대에서 기초체 위 차수가 3인 중간체는 몇 개인가?",
    "why": "지수 3인 부분군은 위수 2이며 세 전치가 각각 그러한 부분군을 생성한다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ga01b.fraleigh-s54-galois-correspondence.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "갈루아군이 \\(S_3\\)인 유한 갈루아 확대에서 유일한 이차 중간체에 대응하는 부분군은?",
    "why": "지수 2인 부분군은 위수 3인 교대군이며 유일하다.",
    "choices": [
      "항등원만 포함하는 부분군",
      "전치 하나가 생성하는 부분군",
      "\\(A_3\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("fraleigh",54,[
  "ga01b.fraleigh-s54-biquadratic",
  "ga01b.fraleigh-s54-cubic-splitting",
  "ga01b.fraleigh-s54-galois-correspondence"
]);
MA.challenge.registerKinds({
  "ga01a.aluffi-s2-group-laws.q01": "definition",
  "ga01a.aluffi-s2-group-laws.q02": "theorem",
  "ga01a.aluffi-s2-group-laws.q03": "calculation",
  "ga01a.aluffi-s2-homomorphisms.q01": "definition",
  "ga01a.aluffi-s2-homomorphisms.q02": "calculation",
  "ga01a.aluffi-s2-homomorphisms.q03": "theorem",
  "ga01a.aluffi-s2-actions.q01": "definition",
  "ga01a.aluffi-s2-actions.q02": "calculation",
  "ga01a.aluffi-s2-actions.q03": "counterexample",
  "ga01a.aluffi-s4-conjugacy.q01": "definition",
  "ga01a.aluffi-s4-conjugacy.q02": "calculation",
  "ga01a.aluffi-s4-conjugacy.q03": "theorem",
  "ga01a.aluffi-s4-sylow.q01": "definition",
  "ga01a.aluffi-s4-sylow.q02": "theorem",
  "ga01a.aluffi-s4-sylow.q03": "theorem",
  "ga01a.aluffi-s4-extensions.q01": "definition",
  "ga01a.aluffi-s4-extensions.q02": "calculation",
  "ga01a.aluffi-s4-extensions.q03": "counterexample",
  "ga01a.fraleigh-s1-symmetry.q01": "definition",
  "ga01a.fraleigh-s1-symmetry.q02": "calculation",
  "ga01a.fraleigh-s1-symmetry.q03": "theorem",
  "ga01a.fraleigh-s1-modular-arithmetic.q01": "definition",
  "ga01a.fraleigh-s1-modular-arithmetic.q02": "calculation",
  "ga01a.fraleigh-s1-modular-arithmetic.q03": "counterexample",
  "ga01a.fraleigh-s1-number-operations.q01": "definition",
  "ga01a.fraleigh-s1-number-operations.q02": "theorem",
  "ga01a.fraleigh-s1-number-operations.q03": "counterexample",
  "ga01a.fraleigh-s2-closure.q01": "definition",
  "ga01a.fraleigh-s2-closure.q02": "definition",
  "ga01a.fraleigh-s2-closure.q03": "calculation",
  "ga01a.fraleigh-s2-associativity.q01": "definition",
  "ga01a.fraleigh-s2-associativity.q02": "theorem",
  "ga01a.fraleigh-s2-associativity.q03": "counterexample",
  "ga01a.fraleigh-s2-tables.q01": "definition",
  "ga01a.fraleigh-s2-tables.q02": "calculation",
  "ga01a.fraleigh-s2-tables.q03": "theorem",
  "ga01a.fraleigh-s3-isomorphism.q01": "definition",
  "ga01a.fraleigh-s3-isomorphism.q02": "definition",
  "ga01a.fraleigh-s3-isomorphism.q03": "theorem",
  "ga01a.fraleigh-s3-transport.q01": "theorem",
  "ga01a.fraleigh-s3-transport.q02": "calculation",
  "ga01a.fraleigh-s3-transport.q03": "theorem",
  "ga01a.fraleigh-s3-invariants.q01": "theorem",
  "ga01a.fraleigh-s3-invariants.q02": "calculation",
  "ga01a.fraleigh-s3-invariants.q03": "counterexample",
  "ga01a.fraleigh-s7-generation.q01": "definition",
  "ga01a.fraleigh-s7-generation.q02": "definition",
  "ga01a.fraleigh-s7-generation.q03": "calculation",
  "ga01a.fraleigh-s7-cayley-arrows.q01": "definition",
  "ga01a.fraleigh-s7-cayley-arrows.q02": "calculation",
  "ga01a.fraleigh-s7-cayley-arrows.q03": "theorem",
  "ga01a.fraleigh-s7-connectivity.q01": "theorem",
  "ga01a.fraleigh-s7-connectivity.q02": "theorem",
  "ga01a.fraleigh-s7-connectivity.q03": "theorem",
  "ga01a.fraleigh-s12-distance.q01": "definition",
  "ga01a.fraleigh-s12-distance.q02": "definition",
  "ga01a.fraleigh-s12-distance.q03": "calculation",
  "ga01a.fraleigh-s12-reflections.q01": "definition",
  "ga01a.fraleigh-s12-reflections.q02": "calculation",
  "ga01a.fraleigh-s12-reflections.q03": "theorem",
  "ga01a.fraleigh-s12-orientation.q01": "theorem",
  "ga01a.fraleigh-s12-orientation.q02": "theorem",
  "ga01a.fraleigh-s12-orientation.q03": "theorem",
  "ga01a.fraleigh-s15-quotient-elements.q01": "definition",
  "ga01a.fraleigh-s15-quotient-elements.q02": "definition",
  "ga01a.fraleigh-s15-quotient-elements.q03": "calculation",
  "ga01a.fraleigh-s15-quotient-computations.q01": "theorem",
  "ga01a.fraleigh-s15-quotient-computations.q02": "calculation",
  "ga01a.fraleigh-s15-quotient-computations.q03": "theorem",
  "ga01a.fraleigh-s15-simplicity.q01": "definition",
  "ga01a.fraleigh-s15-simplicity.q02": "theorem",
  "ga01a.fraleigh-s15-simplicity.q03": "theorem",
  "ga01a.fraleigh-s18-ring-axioms.q01": "definition",
  "ga01a.fraleigh-s18-ring-axioms.q02": "definition",
  "ga01a.fraleigh-s18-ring-axioms.q03": "theorem",
  "ga01a.fraleigh-s18-units.q01": "definition",
  "ga01a.fraleigh-s18-units.q02": "calculation",
  "ga01a.fraleigh-s18-units.q03": "theorem",
  "ga01a.fraleigh-s18-fields.q01": "theorem",
  "ga01a.fraleigh-s18-fields.q02": "calculation",
  "ga01a.fraleigh-s18-fields.q03": "theorem",
  "ga01a.fraleigh-s19-zero-divisors.q01": "definition",
  "ga01a.fraleigh-s19-zero-divisors.q02": "calculation",
  "ga01a.fraleigh-s19-zero-divisors.q03": "theorem",
  "ga01a.fraleigh-s19-domain-cancellation.q01": "definition",
  "ga01a.fraleigh-s19-domain-cancellation.q02": "theorem",
  "ga01a.fraleigh-s19-domain-cancellation.q03": "theorem",
  "ga01a.fraleigh-s19-characteristic.q01": "definition",
  "ga01a.fraleigh-s19-characteristic.q02": "calculation",
  "ga01a.fraleigh-s19-characteristic.q03": "theorem",
  "ga01a.fraleigh-s20-fermat.q01": "definition",
  "ga01a.fraleigh-s20-fermat.q02": "calculation",
  "ga01a.fraleigh-s20-fermat.q03": "counterexample",
  "ga01a.fraleigh-s20-totient.q01": "definition",
  "ga01a.fraleigh-s20-totient.q02": "calculation",
  "ga01a.fraleigh-s20-totient.q03": "theorem",
  "ga01a.fraleigh-s20-euler-applications.q01": "theorem",
  "ga01a.fraleigh-s20-euler-applications.q02": "calculation",
  "ga01a.fraleigh-s20-euler-applications.q03": "theorem",
  "ga01a.fraleigh-s21-fraction-equivalence.q01": "definition",
  "ga01a.fraleigh-s21-fraction-equivalence.q02": "definition",
  "ga01a.fraleigh-s21-fraction-equivalence.q03": "calculation",
  "ga01a.fraleigh-s21-fraction-operations.q01": "definition",
  "ga01a.fraleigh-s21-fraction-operations.q02": "calculation",
  "ga01a.fraleigh-s21-fraction-operations.q03": "theorem",
  "ga01a.fraleigh-s21-embedding.q01": "theorem",
  "ga01a.fraleigh-s21-embedding.q02": "theorem",
  "ga01a.fraleigh-s21-embedding.q03": "theorem",
  "ga01a.fraleigh-s22-formal-polynomials.q01": "definition",
  "ga01a.fraleigh-s22-formal-polynomials.q02": "definition",
  "ga01a.fraleigh-s22-formal-polynomials.q03": "calculation",
  "ga01a.fraleigh-s22-degree.q01": "theorem",
  "ga01a.fraleigh-s22-degree.q02": "calculation",
  "ga01a.fraleigh-s22-degree.q03": "theorem",
  "ga01a.fraleigh-s22-evaluation-division.q01": "definition",
  "ga01a.fraleigh-s22-evaluation-division.q02": "calculation",
  "ga01a.fraleigh-s22-evaluation-division.q03": "theorem",
  "ga01a.fraleigh-s24-matrix-rings.q01": "definition",
  "ga01a.fraleigh-s24-matrix-rings.q02": "calculation",
  "ga01a.fraleigh-s24-matrix-rings.q03": "theorem",
  "ga01a.fraleigh-s24-quaternions.q01": "definition",
  "ga01a.fraleigh-s24-quaternions.q02": "calculation",
  "ga01a.fraleigh-s24-quaternions.q03": "theorem",
  "ga01a.fraleigh-s24-noncommutative-laws.q01": "definition",
  "ga01a.fraleigh-s24-noncommutative-laws.q02": "theorem",
  "ga01a.fraleigh-s24-noncommutative-laws.q03": "counterexample",
  "ga01b.fraleigh-s25-positive-cone.q01": "definition",
  "ga01b.fraleigh-s25-positive-cone.q02": "definition",
  "ga01b.fraleigh-s25-positive-cone.q03": "theorem",
  "ga01b.fraleigh-s25-inequalities.q01": "theorem",
  "ga01b.fraleigh-s25-inequalities.q02": "calculation",
  "ga01b.fraleigh-s25-inequalities.q03": "theorem",
  "ga01b.fraleigh-s25-orderability.q01": "definition",
  "ga01b.fraleigh-s25-orderability.q02": "counterexample",
  "ga01b.fraleigh-s25-orderability.q03": "theorem",
  "ga01b.fraleigh-s26-kernels.q01": "definition",
  "ga01b.fraleigh-s26-kernels.q02": "theorem",
  "ga01b.fraleigh-s26-kernels.q03": "calculation",
  "ga01b.fraleigh-s26-ideals.q01": "definition",
  "ga01b.fraleigh-s26-ideals.q02": "counterexample",
  "ga01b.fraleigh-s26-ideals.q03": "calculation",
  "ga01b.fraleigh-s26-quotients.q01": "definition",
  "ga01b.fraleigh-s26-quotients.q02": "calculation",
  "ga01b.fraleigh-s26-quotients.q03": "theorem",
  "ga01b.fraleigh-s28-monomial-order.q01": "definition",
  "ga01b.fraleigh-s28-monomial-order.q02": "definition",
  "ga01b.fraleigh-s28-monomial-order.q03": "counterexample",
  "ga01b.fraleigh-s28-division.q01": "definition",
  "ga01b.fraleigh-s28-division.q02": "calculation",
  "ga01b.fraleigh-s28-division.q03": "theorem",
  "ga01b.fraleigh-s28-basis-criterion.q01": "definition",
  "ga01b.fraleigh-s28-basis-criterion.q02": "calculation",
  "ga01b.fraleigh-s28-basis-criterion.q03": "counterexample",
  "ga01b.fraleigh-s32-constructible-fields.q01": "definition",
  "ga01b.fraleigh-s32-constructible-fields.q02": "theorem",
  "ga01b.fraleigh-s32-constructible-fields.q03": "counterexample",
  "ga01b.fraleigh-s32-quadratic-towers.q01": "definition",
  "ga01b.fraleigh-s32-quadratic-towers.q02": "calculation",
  "ga01b.fraleigh-s32-quadratic-towers.q03": "theorem",
  "ga01b.fraleigh-s32-classical-problems.q01": "definition",
  "ga01b.fraleigh-s32-classical-problems.q02": "calculation",
  "ga01b.fraleigh-s32-classical-problems.q03": "theorem",
  "ga01b.fraleigh-s34-first-isomorphism.q01": "definition",
  "ga01b.fraleigh-s34-first-isomorphism.q02": "calculation",
  "ga01b.fraleigh-s34-first-isomorphism.q03": "counterexample",
  "ga01b.fraleigh-s34-second-isomorphism.q01": "definition",
  "ga01b.fraleigh-s34-second-isomorphism.q02": "calculation",
  "ga01b.fraleigh-s34-second-isomorphism.q03": "theorem",
  "ga01b.fraleigh-s34-third-correspondence.q01": "definition",
  "ga01b.fraleigh-s34-third-correspondence.q02": "calculation",
  "ga01b.fraleigh-s34-third-correspondence.q03": "theorem",
  "ga01b.fraleigh-s41-simplices.q01": "definition",
  "ga01b.fraleigh-s41-simplices.q02": "calculation",
  "ga01b.fraleigh-s41-simplices.q03": "theorem",
  "ga01b.fraleigh-s41-boundary.q01": "definition",
  "ga01b.fraleigh-s41-boundary.q02": "theorem",
  "ga01b.fraleigh-s41-boundary.q03": "calculation",
  "ga01b.fraleigh-s41-cycles-boundaries.q01": "definition",
  "ga01b.fraleigh-s41-cycles-boundaries.q02": "counterexample",
  "ga01b.fraleigh-s41-cycles-boundaries.q03": "theorem",
  "ga01b.fraleigh-s42-components.q01": "definition",
  "ga01b.fraleigh-s42-components.q02": "calculation",
  "ga01b.fraleigh-s42-components.q03": "theorem",
  "ga01b.fraleigh-s42-graphs.q01": "definition",
  "ga01b.fraleigh-s42-graphs.q02": "calculation",
  "ga01b.fraleigh-s42-graphs.q03": "counterexample",
  "ga01b.fraleigh-s42-filled-simplices.q01": "definition",
  "ga01b.fraleigh-s42-filled-simplices.q02": "calculation",
  "ga01b.fraleigh-s42-filled-simplices.q03": "theorem",
  "ga01b.fraleigh-s43-surface-homology.q01": "definition",
  "ga01b.fraleigh-s43-surface-homology.q02": "calculation",
  "ga01b.fraleigh-s43-surface-homology.q03": "counterexample",
  "ga01b.fraleigh-s43-torsion.q01": "definition",
  "ga01b.fraleigh-s43-torsion.q02": "calculation",
  "ga01b.fraleigh-s43-torsion.q03": "theorem",
  "ga01b.fraleigh-s43-euler-invariant.q01": "definition",
  "ga01b.fraleigh-s43-euler-invariant.q02": "calculation",
  "ga01b.fraleigh-s43-euler-invariant.q03": "theorem",
  "ga01b.fraleigh-s45-irreducibles.q01": "definition",
  "ga01b.fraleigh-s45-irreducibles.q02": "definition",
  "ga01b.fraleigh-s45-irreducibles.q03": "theorem",
  "ga01b.fraleigh-s45-factorization.q01": "definition",
  "ga01b.fraleigh-s45-factorization.q02": "calculation",
  "ga01b.fraleigh-s45-factorization.q03": "counterexample",
  "ga01b.fraleigh-s45-divisibility.q01": "theorem",
  "ga01b.fraleigh-s45-divisibility.q02": "calculation",
  "ga01b.fraleigh-s45-divisibility.q03": "theorem",
  "ga01b.fraleigh-s46-euclidean-function.q01": "definition",
  "ga01b.fraleigh-s46-euclidean-function.q02": "definition",
  "ga01b.fraleigh-s46-euclidean-function.q03": "counterexample",
  "ga01b.fraleigh-s46-algorithm.q01": "calculation",
  "ga01b.fraleigh-s46-algorithm.q02": "calculation",
  "ga01b.fraleigh-s46-algorithm.q03": "theorem",
  "ga01b.fraleigh-s46-principal-ideals.q01": "theorem",
  "ga01b.fraleigh-s46-principal-ideals.q02": "calculation",
  "ga01b.fraleigh-s46-principal-ideals.q03": "theorem",
  "ga01b.fraleigh-s48-automorphism-definition.q01": "definition",
  "ga01b.fraleigh-s48-automorphism-definition.q02": "definition",
  "ga01b.fraleigh-s48-automorphism-definition.q03": "counterexample",
  "ga01b.fraleigh-s48-images-of-generators.q01": "theorem",
  "ga01b.fraleigh-s48-images-of-generators.q02": "calculation",
  "ga01b.fraleigh-s48-images-of-generators.q03": "theorem",
  "ga01b.fraleigh-s48-fixed-fields.q01": "definition",
  "ga01b.fraleigh-s48-fixed-fields.q02": "calculation",
  "ga01b.fraleigh-s48-fixed-fields.q03": "theorem",
  "ga01b.fraleigh-s49-transport-polynomials.q01": "definition",
  "ga01b.fraleigh-s49-transport-polynomials.q02": "theorem",
  "ga01b.fraleigh-s49-transport-polynomials.q03": "calculation",
  "ga01b.fraleigh-s49-simple-extension.q01": "definition",
  "ga01b.fraleigh-s49-simple-extension.q02": "theorem",
  "ga01b.fraleigh-s49-simple-extension.q03": "counterexample",
  "ga01b.fraleigh-s49-extension-uniqueness.q01": "theorem",
  "ga01b.fraleigh-s49-extension-uniqueness.q02": "calculation",
  "ga01b.fraleigh-s49-extension-uniqueness.q03": "theorem",
  "ga01b.fraleigh-s52-pure-inseparability.q01": "definition",
  "ga01b.fraleigh-s52-pure-inseparability.q02": "definition",
  "ga01b.fraleigh-s52-pure-inseparability.q03": "counterexample",
  "ga01b.fraleigh-s52-frobenius-roots.q01": "theorem",
  "ga01b.fraleigh-s52-frobenius-roots.q02": "calculation",
  "ga01b.fraleigh-s52-frobenius-roots.q03": "theorem",
  "ga01b.fraleigh-s52-degrees-and-embeddings.q01": "theorem",
  "ga01b.fraleigh-s52-degrees-and-embeddings.q02": "calculation",
  "ga01b.fraleigh-s52-degrees-and-embeddings.q03": "theorem",
  "ga01b.fraleigh-s54-biquadratic.q01": "definition",
  "ga01b.fraleigh-s54-biquadratic.q02": "calculation",
  "ga01b.fraleigh-s54-biquadratic.q03": "theorem",
  "ga01b.fraleigh-s54-cubic-splitting.q01": "definition",
  "ga01b.fraleigh-s54-cubic-splitting.q02": "calculation",
  "ga01b.fraleigh-s54-cubic-splitting.q03": "counterexample",
  "ga01b.fraleigh-s54-galois-correspondence.q01": "theorem",
  "ga01b.fraleigh-s54-galois-correspondence.q02": "calculation",
  "ga01b.fraleigh-s54-galois-correspondence.q03": "theorem"
});

// The coastal pass ran while these stages were unassigned. Apply only its
// existing anchors for the stages just created, without changing other banks.
const coastal = MA.coast?.fields.get("general-algebra");
if (coastal) {
  for (const key of ["aluffi/2", "aluffi/4", "fraleigh/1", "fraleigh/2", "fraleigh/3", "fraleigh/7", "fraleigh/12", "fraleigh/15", "fraleigh/18", "fraleigh/19", "fraleigh/20", "fraleigh/21", "fraleigh/22", "fraleigh/24", "fraleigh/25", "fraleigh/26", "fraleigh/28", "fraleigh/32", "fraleigh/34", "fraleigh/41", "fraleigh/42", "fraleigh/43", "fraleigh/45", "fraleigh/46", "fraleigh/48", "fraleigh/49", "fraleigh/52", "fraleigh/54"]) {
    const [book, stage] = key.split('/');
    const n = Number(stage);
    const current = new Set(MA.challenge.chapterTopics(book,n));
    const topics = [...coastal.anchors].filter(([topic, stages]) => stages.includes(key) && !current.has(topic)).map(([topic]) => topic);
    if (topics.length) MA.challenge.supplement(book,n,topics);
  }
}
})();
