// Original general algebra chapter battles. Existing banks and grading remain unchanged.
'use strict';
(()=>{
MA.challenge.registerTopic("ga01c.fraleigh-s56-radicals",[
  {
    "id": "ga01c.fraleigh-s56-radicals.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "근호 확장의 한 단계에서 새 원소 a는 이전 체 F에 대해 어떤 조건을 만족해야 하는가?",
    "why": "근호 확장은 어떤 양의 정수 n에 대해 \\(a^n\\)이 이전 체에 속하는 원소 a를 첨가한다.",
    "choices": [
      "어떤 양의 정수 n에 대해 \\(a^n\\in F\\)",
      "a는 F 위 초월적",
      "a는 반드시 F에 속함"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.fraleigh-s56-radicals.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유리수 위의 다항식이 가해군인 갈루아 군을 가지면 무엇이 성립하는가?",
    "why": "표수 0에서 근호 가해성과 갈루아 군의 가해성은 동치이다.",
    "choices": [
      "모든 근이 유리수이다.",
      "근호로 풀 수 있다.",
      "분해체 차수가 1이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.fraleigh-s56-radicals.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 유리계수 5차 다항식은 근호로 풀 수 없다.",
    "why": "예를 들어 \\(x^5-32\\)의 근은 2와 5차 단위근을 이용해 표현된다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01c.fraleigh-s56-solvable-groups",[
  {
    "id": "ga01c.fraleigh-s56-solvable-groups.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가해군의 유도열은 어떤 조건을 만족하는가?",
    "why": "유도 부분군을 반복하면 유한 단계에서 자명군에 도달한다.",
    "choices": [
      "항상 원래 군과 같다.",
      "항상 길이가 1이다.",
      "유한 단계에서 자명군에 도달한다."
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01c.fraleigh-s56-solvable-groups.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S_5\\)의 유도 부분군의 위수를 구하시오.",
    "why": "유도 부분군은 \\(A_5\\)이므로 위수는 \\(5!/2=60\\)이다.",
    "written": {
      "type": "integer",
      "expected": "60"
    }
  },
  {
    "id": "ga01c.fraleigh-s56-solvable-groups.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "왜 \\(A_5\\)를 부분군으로 갖는 유한군은 가해군이 아닌가?",
    "why": "\\(A_5\\)는 비가환 단순군이므로 가해군이 아니며 가해군의 부분군은 가해군이다.",
    "choices": [
      "가해성은 부분군에 유전된다.",
      "가해군은 홀수 위수만 갖는다.",
      "가해군은 모두 순환군이다."
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ga01c.fraleigh-s56-quintic-obstruction",[
  {
    "id": "ga01c.fraleigh-s56-quintic-obstruction.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "일반적인 5차 방정식의 근호 공식이 없다는 말의 의미는?",
    "why": "일부 5차식은 풀리지만 모든 5차식에 적용되는 근호 공식은 없다.",
    "choices": [
      "5차식에는 복소근이 없다.",
      "모든 5차식에 통하는 근호 공식은 없다.",
      "5차식은 수치적으로도 풀 수 없다."
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.fraleigh-s56-quintic-obstruction.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "분해체의 갈루아 군이 \\(S_5\\)인 유리계수 다항식에서 분해체의 유리수체 위 차수는?",
    "why": "표수 0의 분해체는 갈루아 확장이므로 차수는 군의 위수 \\(5!\\)이다.",
    "written": {
      "type": "integer",
      "expected": "120"
    }
  },
  {
    "id": "ga01c.fraleigh-s56-quintic-obstruction.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리수 위 기약 5차식의 갈루아 군이 \\(D_5\\) (위수 10)일 때 근호 가해성은?",
    "why": "\\(C_5\\)는 정규이고 몫은 \\(C_2\\)여서 가해군이다.",
    "choices": [
      "기약이므로 불가능",
      "위수가 10이므로 불가능",
      "가능"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("fraleigh",56,[
  "ga01c.fraleigh-s56-radicals",
  "ga01c.fraleigh-s56-solvable-groups",
  "ga01c.fraleigh-s56-quintic-obstruction"
]);
MA.challenge.registerTopic("ga01c.grillet-s2-sylow",[
  {
    "id": "ga01c.grillet-s2-sylow.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한군 G의 Sylow p-부분군의 위수는?",
    "why": "\\(p^a\\)가 군의 위수를 나누는 최대 p의 거듭제곱이면 그 위수는 \\(p^a\\)이다.",
    "choices": [
      "군의 위수를 나누는 최대 p의 거듭제곱",
      "항상 p",
      "p와 서로소인 최대 약수"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.grillet-s2-sylow.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "위수 45인 군의 Sylow 5-부분군 개수를 구하시오.",
    "why": "개수는 9의 약수이며 5로 나눈 나머지가 1인 수이므로 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ga01c.grillet-s2-sylow.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "위수 99인 군의 Sylow 11-부분군에 대해 항상 성립하는 것은?",
    "why": "개수는 9를 나누고 11로 나눈 나머지가 1이므로 유일하며 정규이다.",
    "choices": [
      "정규일 수 없다.",
      "정규이다.",
      "위수가 99이다."
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ga01c.grillet-s2-series",[
  {
    "id": "ga01c.grillet-s2-series.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "군의 유도 부분군은 무엇으로 생성되는가?",
    "why": "모든 교환자 \\(xyx^{-1}y^{-1}\\)로 생성된다.",
    "choices": [
      "모든 제곱",
      "모든 중심 원소",
      "모든 교환자"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01c.grillet-s2-series.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "군 G의 유도 부분군을 G'라 할 때 \\(G/G'\\)의 성질은?",
    "why": "교환자가 몫에서 자명하므로 몫은 가환군이다.",
    "choices": [
      "가환군",
      "항상 단순군",
      "항상 무한군"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.grillet-s2-series.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 가해군은 가환군이다.",
    "why": "\\(S_3\\)는 비가환이지만 \\(A_3\\)과 그 몫이 가환이므로 가해군이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01c.grillet-s2-products",[
  {
    "id": "ga01c.grillet-s2-products.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "내부 직곱 \\(G=HK\\)에서 H,K에 요구되는 조건은?",
    "why": "두 부분군이 정규이고 교집합이 자명하면 서로 교환하며 분해가 유일하다.",
    "choices": [
      "둘 다 순환군",
      "둘 다 정규이고 교집합이 자명",
      "H=K"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.grillet-s2-products.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_9\\times C_{15}\\)에서 위수가 정확히 3인 원소는 몇 개인가?",
    "why": "각 성분에서 3배가 0인 원소가 3개씩이며 항등원을 제외한다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  },
  {
    "id": "ga01c.grillet-s2-products.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(C_7\\rtimes C_3\\)에서 비자명한 작용이 가능하려면 어떤 사실이 필요한가?",
    "why": "\\(\\operatorname{Aut}(C_7)\\cong C_6\\)에는 위수 3인 원소가 있다.",
    "choices": [
      "\\(C_7\\)이 비가환이다.",
      "3이 7을 나눈다.",
      "\\(\\operatorname{Aut}(C_7)\\)에 위수 3인 원소가 있다."
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("grillet",2,[
  "ga01c.grillet-s2-sylow",
  "ga01c.grillet-s2-series",
  "ga01c.grillet-s2-products"
]);
MA.challenge.registerTopic("ga01c.grillet-s6-ordered-fields",[
  {
    "id": "ga01c.grillet-s6-ordered-fields.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "순서체에서 양수 a,b의 곱은 어떤 부호를 갖는가?",
    "why": "순서와 곱셈의 양립 조건에 의해 양수의 곱은 양수이다.",
    "choices": [
      "양수",
      "음수",
      "항상 0"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.grillet-s6-ordered-fields.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "순서체의 표수는 무엇인가?",
    "why": "1이 양수이므로 그 양의 정수배는 모두 양수이며 0이 아니다.",
    "choices": [
      "2",
      "0",
      "임의의 소수"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.grillet-s6-ordered-fields.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "복소수체는 체 연산과 양립하는 전순서를 줄 수 없는 체의 예이다.",
    "why": "순서체에서 제곱은 음이 아니지만 \\(i^2=-1\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01c.grillet-s6-valuations",[
  {
    "id": "ga01c.grillet-s6-valuations.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가법적 값매김 v의 곱셈 법칙은? (x,y는 0이 아니다.)",
    "why": "가법적 값매김은 곱을 합으로 보낸다.",
    "choices": [
      "\\(v(xy)=v(x)v(y)\\)",
      "\\(v(xy)=\\min(v(x),v(y))\\)",
      "\\(v(xy)=v(x)+v(y)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01c.grillet-s6-valuations.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유리수의 3-adic 절댓값을 \\(\\lvert 3\\rvert_3=1/3\\)으로 정규화한다. \\(\\lvert 162/45\\rvert_3\\)는?",
    "why": "162와 45에 나타나는 3의 지수는 각각 4와 2이다. 따라서 절댓값은 \\(3^{-2}=1/9\\)이다.",
    "written": {
      "type": "rational",
      "expected": "1/9"
    }
  },
  {
    "id": "ga01c.grillet-s6-valuations.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "가법적 비아르키메데스 값매김에서 \\(v(x)=2\\), \\(v(y)=5\\)이면 \\(v(x+y)\\)는?",
    "why": "두 값이 다르면 강한 삼각부등식에서 등호가 성립해 작은 값이 나온다.",
    "choices": [
      "2",
      "5",
      "7"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ga01c.grillet-s6-real-closure",[
  {
    "id": "ga01c.grillet-s6-real-closure.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실폐체의 대수적 폐포는 어떻게 얻는가?",
    "why": "실폐체 F의 대수적 폐포는 \\(F(i)\\)이다.",
    "choices": [
      "초월원 하나 첨가",
      "\\(\\sqrt{-1}\\) 첨가",
      "모든 유리수 제거"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.grillet-s6-real-closure.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실폐체 F에서 \\(x^4-13x^2+36=0\\)의 서로 다른 근은 F 안에 몇 개인가?",
    "why": "\\((x^2-4)(x^2-9)=0\\)이므로 근은 \\(2,-2,3,-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ga01c.grillet-s6-real-closure.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "순서체 F가 실폐체라면 양수 원소 a에 대해 무엇이 성립하는가?",
    "why": "실폐체의 순서에서 양수는 모두 제곱이다.",
    "choices": [
      "a는 초월적이다.",
      "a는 반드시 정수이다.",
      "F 안에서 제곱근을 갖는다."
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("grillet",6,[
  "ga01c.grillet-s6-ordered-fields",
  "ga01c.grillet-s6-valuations",
  "ga01c.grillet-s6-real-closure"
]);
MA.challenge.registerTopic("ga01c.grillet-s7-localization",[
  {
    "id": "ga01c.grillet-s7-localization.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "소 아이디얼 \\(\\mathfrak p\\)에서 국소화할 때 분모로 허용되는 원소는?",
    "why": "분모 집합은 \\(R\\setminus\\mathfrak p\\)이다.",
    "choices": [
      "\\(R\\setminus\\mathfrak p\\)",
      "\\(\\mathfrak p\\)",
      "\\(R\\) 전체"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.grillet-s7-localization.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "국소화 \\(S^{-1}R\\)의 소 아이디얼은 R의 어떤 소 아이디얼과 대응하는가?",
    "why": "분모는 가역원이므로 소 아이디얼은 S와 만나지 않아야 한다.",
    "choices": [
      "S를 포함하는 것",
      "S와 교집합이 공집합인 것",
      "모든 극대 아이디얼"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.grillet-s7-localization.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Z/60\\mathbb Z\\)에서 2의 거듭제곱을 가역화한 환의 원소 수는?",
    "why": "중국인의 나머지 정리에 의해 4 성분은 사라지고 15 성분만 남는다.",
    "written": {
      "type": "integer",
      "expected": "15"
    }
  }
]);
MA.challenge.registerTopic("ga01c.grillet-s7-integrality",[
  {
    "id": "ga01c.grillet-s7-integrality.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "R 위에서 정수적인 원소의 정의에 필요한 다항식의 조건은?",
    "why": "최고차항 계수가 1인 R 계수 다항식의 근이어야 한다.",
    "choices": [
      "상수 다항식",
      "최고차항 계수가 임의의 비영 원소",
      "모닉 다항식"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01c.grillet-s7-integrality.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수적 확장 \\(R\\subseteq S\\)에서 S의 극대 아이디얼의 R로의 축소는?",
    "why": "정수적 확장에서 극대 아이디얼의 축소는 극대이다.",
    "choices": [
      "극대 아이디얼",
      "항상 영 아이디얼",
      "항상 단위 아이디얼"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.grillet-s7-integrality.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유리수체의 모든 원소는 정수환 위에서 정수적이다.",
    "why": "정수환은 정수적으로 닫혀 있으므로 \\(1/7\\)은 정수적이지 않다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01c.grillet-s7-noetherian",[
  {
    "id": "ga01c.grillet-s7-noetherian.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "뇌터 환의 아이디얼에 대한 유한 생성 조건은?",
    "why": "모든 아이디얼이 유한 생성되는 것과 상승 사슬 조건이 동치이다.",
    "choices": [
      "영 아이디얼만 유한 생성",
      "모든 아이디얼이 유한 생성",
      "모든 아이디얼이 단일 생성"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.grillet-s7-noetherian.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 k에 대해 \\(k[x,y]/(x^3,y^2)\\)의 k-차원은?",
    "why": "\\(x^iy^j\\) 중 \\(0\\le i<3\\), \\(0\\le j<2\\)인 단항식이 기저다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "ga01c.grillet-s7-noetherian.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 체 k 위에서 \\(I\\subset k[x]\\)의 영점 집합이 공집합이라면 I는?",
    "why": "약한 영점정리에 의해 진 아이디얼에는 공통 영점이 있다.",
    "choices": [
      "\\((0)\\)",
      "\\((x)\\)",
      "\\((1)\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("grillet",7,[
  "ga01c.grillet-s7-localization",
  "ga01c.grillet-s7-integrality",
  "ga01c.grillet-s7-noetherian"
]);
MA.challenge.registerTopic("ga01c.grillet-s11-direct-limits",[
  {
    "id": "ga01c.grillet-s11-direct-limits.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "직접극한의 보편성질에서 호환되는 사상들은 어디에서 오는가?",
    "why": "각 대상에서 공통 대상 U로 가는 호환 사상은 직접극한을 통해 유일하게 인수분해된다.",
    "choices": [
      "각 대상에서 공통 대상으로",
      "공통 대상에서 각 대상으로",
      "직접극한에서 각 대상으로만"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.grillet-s11-direct-limits.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "포함 사상으로 이루어진 증가하는 부분군 열의 직접극한은?",
    "why": "합집합은 부분군이고 포함 사상들의 보편성질을 만족한다.",
    "choices": [
      "교집합",
      "합집합",
      "직곱"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.grillet-s11-direct-limits.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "군 \\(C_{18}\\)의 부분군 \\(H_i\\)가 위수 2, 6, 18 순으로 증가한다. 이 유한 직접계의 극한 위수는?",
    "why": "마지막 대상이 전체 직접계의 극한이다.",
    "written": {
      "type": "integer",
      "expected": "18"
    }
  }
]);
MA.challenge.registerTopic("ga01c.grillet-s11-tensor",[
  {
    "id": "ga01c.grillet-s11-tensor.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "텐서곱의 보편성질은 어떤 사상을 선형사상으로 바꾸는가?",
    "why": "두 변수에서 각각 선형인 쌍선형 사상이 텐서곱을 통해 인수분해된다.",
    "choices": [
      "임의의 집합 사상",
      "상수 사상만",
      "쌍선형 사상"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01c.grillet-s11-tensor.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/14\\mathbb Z\\otimes_{\\mathbb Z}\\mathbb Z/21\\mathbb Z\\)의 원소 수는?",
    "why": "텐서곱은 최대공약수 7을 법으로 하는 순환군이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "ga01c.grillet-s11-tensor.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "비영 아벨군 두 개의 정수 위 텐서곱은 항상 비영이다.",
    "why": "\\(\\mathbb Z/2\\mathbb Z\\otimes\\mathbb Z/5\\mathbb Z=0\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01c.grillet-s11-hom",[
  {
    "id": "ga01c.grillet-s11-hom.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "R-가군 M,N에 대해 \\(\\operatorname{Hom}_R(M,N)\\)의 원소는?",
    "why": "원소는 덧셈과 R-스칼라 작용을 보존하는 사상이다.",
    "choices": [
      "R-선형사상",
      "모든 집합 사상",
      "단사 사상만"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.grillet-s11-hom.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "아벨군 M,N,P에 대해 \\(\\operatorname{Hom}(M\\oplus N,P)\\)와 자연스럽게 동형인 것은?",
    "why": "각 성분으로 제한하면 두 준동형의 쌍을 얻으며 그 쌍으로 원래 사상을 복원한다.",
    "choices": [
      "\\(\\operatorname{Hom}(M\\cap N,P)\\)",
      "\\(\\operatorname{Hom}(M,P)\\times\\operatorname{Hom}(N,P)\\)",
      "\\(P\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.grillet-s11-hom.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "아벨군의 텐서-Hom 수반에서 \\(\\operatorname{Hom}(A\\otimes B,C)\\)와 자연스럽게 동형인 것은?",
    "why": "쌍선형 사상을 한 변수를 고정하는 방식으로 커리화한다.",
    "choices": [
      "\\(\\operatorname{Hom}(A,C)\\otimes B\\)",
      "\\(\\operatorname{Hom}(C,A\\otimes B)\\)",
      "\\(\\operatorname{Hom}(A,\\operatorname{Hom}(B,C))\\)"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("grillet",11,[
  "ga01c.grillet-s11-direct-limits",
  "ga01c.grillet-s11-tensor",
  "ga01c.grillet-s11-hom"
]);
MA.challenge.registerTopic("ga01c.grillet-s13-algebra-structure",[
  {
    "id": "ga01c.grillet-s13-algebra-structure.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환환 R 위의 단위원을 가진 결합 대수 A에서 구조 사상 \\(R\\to A\\)의 상은 어디에 속하는가?",
    "why": "R의 스칼라 작용은 A의 곱과 양립하므로 상은 중심에 있다.",
    "choices": [
      "중심",
      "영인자의 집합",
      "모든 가역원의 집합"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.grillet-s13-algebra-structure.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 k 위의 단위원을 가진 결합 대수 A의 중심이 k와 같을 때 무엇이라 하는가?",
    "why": "중심 대수의 정의는 중심이 기초체의 스칼라 원소만으로 이루어지는 것이다.",
    "choices": [
      "외대수",
      "중심 대수",
      "반드시 교환 대수"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.grillet-s13-algebra-structure.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(M_2(k)\\)는 체 k 위의 유한차원 결합 대수가 가환일 필요는 없음을 보여 주는 예이다.",
    "why": "\\(M_2(k)\\)에서 \\(E_{12}E_{21}\\)과 \\(E_{21}E_{12}\\)는 다르다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01c.grillet-s13-tensor-algebra",[
  {
    "id": "ga01c.grillet-s13-tensor-algebra.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "벡터공간 V의 텐서 대수에서 차수 0 성분은?",
    "why": "빈 텐서곱은 기초체 k이다.",
    "choices": [
      "V",
      "영공간",
      "기초체 k"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01c.grillet-s13-tensor-algebra.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\dim_k V=4\\)일 때 텐서 대수의 차수 3 성분 차원은?",
    "why": "세 텐서 인자의 기저를 독립적으로 선택한다.",
    "written": {
      "type": "integer",
      "expected": "64"
    }
  },
  {
    "id": "ga01c.grillet-s13-tensor-algebra.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "V에서 결합 단위원 k-대수 B로 가는 선형사상은 텐서 대수의 어떤 사상으로 확장되는가?",
    "why": "텐서 대수의 자유성으로 유일한 단위원 보존 대수 준동형으로 확장된다.",
    "choices": [
      "유일한 단위원 보존 대수 준동형",
      "항상 대수 동형",
      "항상 영사상"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ga01c.grillet-s13-algebra-products",[
  {
    "id": "ga01c.grillet-s13-algebra-products.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 k-대수의 텐서곱에서 순수 텐서의 곱은?",
    "why": "각 성분의 대수 곱을 따로 취한다.",
    "choices": [
      "\\((a\\otimes b)(c\\otimes d)=ab\\otimes cd\\)",
      "\\((a\\otimes b)(c\\otimes d)=ac\\otimes bd\\)",
      "\\((a\\otimes b)(c\\otimes d)=a\\otimes d\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.grillet-s13-algebra-products.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M_3(k)\\otimes_k M_2(k)\\)의 k-차원은?",
    "why": "각 행렬 대수의 차원은 9와 4이며 텐서곱 차원은 그 곱이다.",
    "written": {
      "type": "integer",
      "expected": "36"
    }
  },
  {
    "id": "ga01c.grillet-s13-algebra-products.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "외대수에서 벡터 v의 외적 \\(v\\wedge v\\)는 표수 2에서도 무엇인가?",
    "why": "외대수는 모든 \\(v\\otimes v\\)가 생성하는 아이디얼로 몫을 취해 정의한다.",
    "choices": [
      "\\(v\\)",
      "\\(2v\\)",
      "0"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("grillet",13,[
  "ga01c.grillet-s13-algebra-structure",
  "ga01c.grillet-s13-tensor-algebra",
  "ga01c.grillet-s13-algebra-products"
]);
MA.challenge.registerTopic("ga01c.grillet-s14-order",[
  {
    "id": "ga01c.grillet-s14-order.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "격자에서 \\(a\\vee b\\)는 무엇인가?",
    "why": "join은 두 원소의 최소 상계이다.",
    "choices": [
      "최소 상계",
      "최대 하계",
      "항상 최대 원소"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.grillet-s14-order.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "72의 양의 약수 격자에서 순서를 나눗셈 관계로 둘 때 8과 18의 join은?",
    "why": "join은 최소공배수이다.",
    "written": {
      "type": "integer",
      "expected": "72"
    }
  },
  {
    "id": "ga01c.grillet-s14-order.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 격자는 전순서 집합이다.",
    "why": "두 원소 집합의 멱집합 격자에서 서로 다른 한원소 부분집합은 비교 불가능하다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01c.grillet-s14-distributivity",[
  {
    "id": "ga01c.grillet-s14-distributivity.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "분배 격자에서 meet가 join에 대해 만족하는 법칙은?",
    "why": "meet는 join에 대해 분배된다.",
    "choices": [
      "\\(a\\wedge(b\\vee c)=a\\)",
      "\\(a\\wedge(b\\vee c)=b\\vee c\\)",
      "\\(a\\wedge(b\\vee c)=(a\\wedge b)\\vee(a\\wedge c)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01c.grillet-s14-distributivity.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "벡터공간의 부분공간 격자에서 \\(A\\subseteq C\\)일 때 모듈러 법칙은?",
    "why": "\\(A+(B\\cap C)=(A+B)\\cap C\\)가 성립한다.",
    "choices": [
      "\\(A+(B\\cap C)=(A+B)\\cap C\\)",
      "\\(A+B=C\\)",
      "\\(A\\cap B=0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.grillet-s14-distributivity.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "다이아몬드 격자 \\(M_3\\)의 분배성에 대해 옳은 것은?",
    "why": "서로 다른 세 원자 a,b,c에 대해 \\(a\\wedge(b\\vee c)=a\\)이지만 우변은 0이다.",
    "choices": [
      "분배 격자이다.",
      "분배 격자가 아니다.",
      "전순서이다."
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ga01c.grillet-s14-boolean",[
  {
    "id": "ga01c.grillet-s14-boolean.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "불 대수에서 원소 a의 여원 b는 어떤 조건을 만족하는가?",
    "why": "meet는 0이고 join은 1이어야 한다.",
    "choices": [
      "\\(a\\wedge b=1\\)",
      "\\(a\\vee b=0\\)",
      "\\(a\\wedge b=0,\\ a\\vee b=1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01c.grillet-s14-boolean.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "5원소 집합의 멱집합 불 대수에서 원자는 몇 개인가?",
    "why": "최소 비영 원소는 한원소 부분집합이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "ga01c.grillet-s14-boolean.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "분배 격자에서 여원이 존재하면 그 여원은 몇 개인가?",
    "why": "분배법칙으로 두 여원 b,c에 대해 \\(b=b\\wedge c=c\\)를 얻는다.",
    "choices": [
      "정확히 하나",
      "항상 두 개",
      "무한히 많음"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.assignTopics("grillet",14,[
  "ga01c.grillet-s14-order",
  "ga01c.grillet-s14-distributivity",
  "ga01c.grillet-s14-boolean"
]);
MA.challenge.registerTopic("ga01c.grillet-s15-signature",[
  {
    "id": "ga01c.grillet-s15-signature.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "보편대수에서 연산 기호의 arity는 무엇을 나타내는가?",
    "why": "연산의 입력 개수를 지정한다.",
    "choices": [
      "입력의 개수",
      "대수의 원소 수",
      "공리의 개수"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.grillet-s15-signature.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "3원소 집합 위에 가능한 단항 연산은 몇 개인가?",
    "why": "각 입력에 대해 세 출력 중 하나를 고르므로 \\(3^3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "27"
    }
  },
  {
    "id": "ga01c.grillet-s15-signature.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 대수적 구조의 기본 연산은 이항 연산이다.",
    "why": "군의 표준 signature에는 역원 단항 연산과 항등원 영항 연산도 있다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01c.grillet-s15-congruences",[
  {
    "id": "ga01c.grillet-s15-congruences.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "대수 위의 합동 관계란?",
    "why": "모든 기본 연산과 양립하는 동치관계이다.",
    "choices": [
      "임의의 이항 관계",
      "기본 연산과 양립하는 동치관계",
      "항상 등호 관계만"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.grillet-s15-congruences.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "대수 준동형 f의 핵 합동 관계는 어떻게 정의되는가?",
    "why": "같은 상을 갖는 원소들은 기본 연산과 양립하는 동치류를 이룬다.",
    "choices": [
      "\\(a=b\\)일 때만",
      "\\(f(a)\\ne f(b)\\)",
      "\\(f(a)=f(b)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01c.grillet-s15-congruences.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "군 \\(C_{24}\\)에 대해 군 signature의 합동 관계는 몇 개인가?",
    "why": "합동 관계는 정규 부분군에 대응하고 순환군은 각 약수당 부분군 하나를 가진다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.registerTopic("ga01c.grillet-s15-varieties",[
  {
    "id": "ga01c.grillet-s15-varieties.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "보편대수에서 다양체는 어떤 문장들로 정의되는가?",
    "why": "같은 signature에서 항등식들의 집합으로 정의된다.",
    "choices": [
      "항등식",
      "부등식만",
      "유한성 조건만"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.grillet-s15-varieties.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Birkhoff의 정리에서 다양체가 닫혀 있는 세 연산은?",
    "why": "준동형상, 부분대수, 직곱에 대해 닫혀 있다.",
    "choices": [
      "몫만",
      "준동형상, 부분대수, 직곱",
      "부분집합, 여집합, 합집합"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.grillet-s15-varieties.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자유 대수 \\(F(X)\\)에서 생성 집합 X의 임의의 함수 \\(X\\to A\\)는 무엇을 유일하게 정하는가?",
    "why": "자유 대수의 보편성질에 의해 그 함수를 확장하는 준동형이 유일하다.",
    "choices": [
      "A에서 X로의 역함수",
      "항상 단사 준동형",
      "\\(F(X)\\to A\\)인 준동형"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("grillet",15,[
  "ga01c.grillet-s15-signature",
  "ga01c.grillet-s15-congruences",
  "ga01c.grillet-s15-varieties"
]);
MA.challenge.registerTopic("ga01c.hunger-s2-abelian-structure",[
  {
    "id": "ga01c.hunger-s2-abelian-structure.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 생성 자유 아벨군의 rank는 무엇을 세는가?",
    "why": "rank는 정수 계수 기저의 원소 수이다.",
    "choices": [
      "기저 원소의 수",
      "전체 원소의 수",
      "유한 위수 원소의 수"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.hunger-s2-abelian-structure.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_6\\oplus C_{10}\\)에서 2-primary 성분의 위수는?",
    "why": "각 순환 성분에서 2-primary 부분은 위수 2이므로 곱은 4이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ga01c.hunger-s2-abelian-structure.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 생성 아벨군 \\(G\\)에 대해 \\(G/\\operatorname{Tor}(G)\\)는 어떤 군인가?",
    "why": "구조 정리에서 torsion 성분을 제거하면 유한 rank 자유 아벨군이 남는다.",
    "choices": [
      "유한 비가환군",
      "자유 아벨군",
      "항상 자명군"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.registerTopic("ga01c.hunger-s2-group-actions",[
  {
    "id": "ga01c.hunger-s2-group-actions.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "G가 X에 작용할 때 점 x의 stabilizer는?",
    "why": "x를 고정하는 군 원소들의 부분군이다.",
    "choices": [
      "x의 궤도",
      "X 전체",
      "\\(\\{g\\in G:gx=x\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01c.hunger-s2-group-actions.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S_4\\)가 네 원소 집합의 2원소 부분집합들에 자연스럽게 작용한다. 한 부분집합의 stabilizer 위수는?",
    "why": "선택된 두 원소와 그 여집합을 각각 순열할 수 있다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ga01c.hunger-s2-group-actions.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 p-군이 유한 집합 X에 작용하면 고정점 수와 X의 크기는 어떤 관계인가?",
    "why": "비자명한 궤도의 크기는 p의 배수이므로 두 수는 p를 법으로 합동이다.",
    "choices": [
      "p를 법으로 합동",
      "항상 동일",
      "항상 서로소"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ga01c.hunger-s2-nilpotence-series",[
  {
    "id": "ga01c.hunger-s2-nilpotence-series.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "멱영군의 하중심열은 어떤 조건을 만족하는가?",
    "why": "유한 단계 후 자명군에 도달한다.",
    "choices": [
      "항상 전체 군",
      "유한 단계에서 자명군에 도달",
      "항상 비가환 단순군에 도달"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.hunger-s2-nilpotence-series.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "모든 가해 유한군은 멱영군이다.",
    "why": "\\(S_3\\)는 가해군이지만 Sylow 2-부분군이 정규가 아니므로 멱영군이 아니다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  },
  {
    "id": "ga01c.hunger-s2-nilpotence-series.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군의 모든 Sylow 부분군이 정규이면 그 군의 구조는?",
    "why": "서로 다른 소수의 Sylow 부분군은 교집합이 자명하고 서로 교환하여 내부 직곱을 이룬다.",
    "choices": [
      "항상 순환군",
      "항상 단순군",
      "Sylow 부분군들의 직곱"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("hunger",2,[
  "ga01c.hunger-s2-abelian-structure",
  "ga01c.hunger-s2-group-actions",
  "ga01c.hunger-s2-nilpotence-series"
]);
MA.challenge.registerTopic("ga01c.hunger-s8-chain-conditions",[
  {
    "id": "ga01c.hunger-s8-chain-conditions.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "R-가군 M이 Artinian이라는 뜻은?",
    "why": "부분가군의 모든 하강 사슬이 안정된다.",
    "choices": [
      "부분가군의 하강 사슬 조건",
      "부분가군의 상승 사슬 조건만",
      "모든 부분가군이 자유"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.hunger-s8-chain-conditions.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "뇌터 가군 M의 몫 \\(M/N\\)에 대해 옳은 것은?",
    "why": "몫의 상승 사슬을 M의 부분가군 사슬로 올리면 안정된다.",
    "choices": [
      "반드시 단순 가군",
      "뇌터 가군",
      "반드시 순환 가군"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.hunger-s8-chain-conditions.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/81\\mathbb Z\\)의 정수 위 가군으로서의 composition length는?",
    "why": "\\(81=3^4\\)이고 각 인접 몫은 위수 3이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.registerTopic("ga01c.hunger-s8-primary",[
  {
    "id": "ga01c.hunger-s8-primary.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환환의 진 아이디얼 Q가 primary일 때 \\(ab\\in Q\\), \\(a\\notin Q\\)이면?",
    "why": "primary 조건은 어떤 양의 정수 n에 대해 \\(b^n\\in Q\\)라는 것이다.",
    "choices": [
      "\\(b=0\\)",
      "\\(b\\)가 가역원",
      "어떤 양의 n에 대해 \\(b^n\\in Q\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01c.hunger-s8-primary.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "primary 아이디얼 Q의 radical은 어떤 아이디얼인가?",
    "why": "primary 조건을 거듭제곱에 적용하면 radical의 소 아이디얼 조건을 얻는다.",
    "choices": [
      "소 아이디얼",
      "항상 극대 아이디얼",
      "항상 영 아이디얼"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.hunger-s8-primary.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수환의 \\((25)\\)는 primary이지만 소 아이디얼이 아닌 예이다.",
    "why": "정수환의 \\((25)\\)는 5-primary이지만 \\(5\\cdot5\\in(25)\\)이고 \\(5\\notin(25)\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01c.hunger-s8-dedekind",[
  {
    "id": "ga01c.hunger-s8-dedekind.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Dedekind 정역에서 모든 비영 진 아이디얼은 어떻게 분해되는가?",
    "why": "비영 소 아이디얼들의 곱으로 순서를 제외하고 유일하게 분해된다.",
    "choices": [
      "원소들의 합으로 유일하게",
      "비영 소 아이디얼들의 곱으로 유일하게",
      "항상 하나의 소 아이디얼"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.hunger-s8-dedekind.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수환에서 아이디얼 \\((18)(20)\\)의 양의 생성원에서 소수 2의 지수는?",
    "why": "아이디얼 곱의 생성원은 \\(360\\)이고 2의 지수는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ga01c.hunger-s8-dedekind.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Dedekind 정역 R에서 비영 소 아이디얼 \\(\\mathfrak p\\)에 대한 \\(R_{\\mathfrak p}\\)의 구조는?",
    "why": "비영 소 아이디얼에서 국소화하면 이산값매김환이 된다.",
    "choices": [
      "항상 체",
      "항상 비정역",
      "이산값매김환"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("hunger",8,[
  "ga01c.hunger-s8-chain-conditions",
  "ga01c.hunger-s8-primary",
  "ga01c.hunger-s8-dedekind"
]);
MA.challenge.registerTopic("ga01c.hunger-s9-simple-rings",[
  {
    "id": "ga01c.hunger-s9-simple-rings.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단순환의 양쪽 아이디얼 조건은?",
    "why": "비영 단순환은 영 아이디얼과 전체 환 이외의 양쪽 아이디얼이 없다.",
    "choices": [
      "자명한 양쪽 아이디얼만",
      "모든 왼쪽 아이디얼이 자명",
      "모든 원소가 중심에 속함"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.hunger-s9-simple-rings.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "나눗셈환 D 위의 \\(M_n(D)\\)의 양쪽 아이디얼은?",
    "why": "행렬 단위로 비영 아이디얼에서 모든 행렬 단위를 얻을 수 있다.",
    "choices": [
      "대각행렬 전체만",
      "영 아이디얼과 전체 환",
      "상삼각행렬 전체만"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.hunger-s9-simple-rings.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원을 가진 모든 단순환은 나눗셈환이다.",
    "why": "\\(M_2(k)\\)는 단순환이지만 비영 특이행렬을 포함한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01c.hunger-s9-radical",[
  {
    "id": "ga01c.hunger-s9-radical.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "단위원을 가진 환 R의 Jacobson radical은 무엇의 교집합인가?",
    "why": "모든 극대 왼쪽 아이디얼의 교집합이다.",
    "choices": [
      "모든 부분환",
      "모든 가역원 집합",
      "모든 극대 왼쪽 아이디얼"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01c.hunger-s9-radical.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/72\\mathbb Z\\)의 Jacobson radical에 속한 원소는 몇 개인가?",
    "why": "극대 아이디얼은 2와 3이 생성하는 아이디얼이며 교집합은 6의 배수이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  },
  {
    "id": "ga01c.hunger-s9-radical.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단위원을 가진 환 R에서 \\(a\\in J(R)\\)이면 모든 \\(r\\in R\\)에 대해 어떤 원소가 가역인가?",
    "why": "Jacobson radical의 표준 특성화에 의해 \\(1-ra\\)는 가역이다.",
    "choices": [
      "\\(1-ra\\)",
      "\\(ra\\)",
      "\\(r\\)"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ga01c.hunger-s9-semisimple",[
  {
    "id": "ga01c.hunger-s9-semisimple.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "왼쪽 정칙 가군이 반단순인 환의 왼쪽 정칙 가군은 무엇의 직합인가?",
    "why": "반단순 가군은 단순 가군들의 직합이다.",
    "choices": [
      "자유 가군들만",
      "단순 가군들",
      "영가군들만"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.hunger-s9-semisimple.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(M_4(\\mathbb F_3)\\)의 원소 수를 구하시오.",
    "why": "16개의 행렬 성분을 각각 3가지로 선택할 수 있다.",
    "written": {
      "type": "integer",
      "expected": "43046721"
    }
  },
  {
    "id": "ga01c.hunger-s9-semisimple.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "Artin-Wedderburn 정리에 따라 단위원을 가진 반단순환은 어떤 형태인가?",
    "why": "나눗셈환 위의 전행렬환들의 유한 직곱이다.",
    "choices": [
      "항상 하나의 체",
      "임의의 정역들의 무한 직합",
      "나눗셈환 위 전행렬환들의 유한 직곱"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("hunger",9,[
  "ga01c.hunger-s9-simple-rings",
  "ga01c.hunger-s9-radical",
  "ga01c.hunger-s9-semisimple"
]);
MA.challenge.registerTopic("ga01c.lang-s7-integral-extensions",[
  {
    "id": "ga01c.lang-s7-integral-extensions.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "확장환 B가 A 위에서 정수적이라는 뜻은?",
    "why": "B의 모든 원소가 A 계수 모닉 다항식의 근이다.",
    "choices": [
      "모든 원소가 A 위에서 정수적",
      "모든 원소가 가역",
      "B가 반드시 체"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.lang-s7-integral-extensions.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "A-대수 B가 유한 생성 A-가군이면 어떤 결론이 성립하는가?",
    "why": "행렬식 기법을 곱셈 자기준동형에 적용하면 각 원소의 모닉 방정식을 얻는다.",
    "choices": [
      "B는 반드시 자유 A-가군",
      "B는 A 위에서 정수적",
      "A=B"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.lang-s7-integral-extensions.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수적 확장은 항상 유한 생성 가군 확장이다.",
    "why": "대수적 폐포 \\(\\overline{\\mathbb Q}\\)는 \\(\\mathbb Q\\) 위 정수적이지만 차수가 무한이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01c.lang-s7-prime-extensions",[
  {
    "id": "ga01c.lang-s7-prime-extensions.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "포함 \\(A\\subseteq B\\)에 대해 B의 아이디얼 Q의 contraction은?",
    "why": "축소는 포함 사상에 대한 역상이다.",
    "choices": [
      "\\(QB\\)",
      "\\(A+Q\\)",
      "\\(Q\\cap A\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01c.lang-s7-prime-extensions.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z[i]\\)에서 \\((3)\\)으로 나눈 몫환의 원소 수는?",
    "why": "1과 i의 계수를 각각 3을 법으로 줄일 수 있다.",
    "written": {
      "type": "integer",
      "expected": "9"
    }
  },
  {
    "id": "ga01c.lang-s7-prime-extensions.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수적 확장 \\(A\\subseteq B\\)에서 \\(\\mathfrak p\\in\\operatorname{Spec}(A)\\)에 대해 lying-over 정리가 보장하는 것은?",
    "why": "A의 각 소 아이디얼 위에는 B의 소 아이디얼이 적어도 하나 있다.",
    "choices": [
      "축소가 \\(\\mathfrak p\\)인 B의 소 아이디얼 존재",
      "그런 소 아이디얼은 반드시 유일",
      "\\(\\mathfrak pB\\)는 항상 극대"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ga01c.lang-s7-integral-galois",[
  {
    "id": "ga01c.lang-s7-integral-galois.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 갈루아 확장 L/K에서 A의 L 안의 integral closure B는 무엇인가?",
    "why": "B는 L 안에서 A 위 정수적인 원소들의 환이다.",
    "choices": [
      "L의 모든 원소",
      "A 위 정수적인 L의 원소들",
      "K 위 초월적인 L의 원소들"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.lang-s7-integral-galois.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z[\\sqrt 3]\\)에서 \\(a=2+\\sqrt 3\\)에 대한 두 켤레 원소의 곱은?",
    "why": "곱은 \\((2+\\sqrt 3)(2-\\sqrt 3)=4-3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "ga01c.lang-s7-integral-galois.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "A를 정역, L을 그 분수체 K의 유한 갈루아 확장, B를 A의 L 안의 정수적 폐포라 하자. \\(\\sigma\\in\\operatorname{Gal}(L/K)\\)에 대해 왜 \\(\\sigma(B)=B\\)인가?",
    "why": "갈루아 자기동형은 A를 고정하므로 모닉 방정식의 근을 다시 같은 방정식의 근으로 보낸다. 역함수에도 적용한다.",
    "choices": [
      "B의 모든 원소가 K에 속하므로",
      "갈루아 군이 항상 자명하므로",
      "A 계수 모닉 방정식을 보존하므로"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("lang",7,[
  "ga01c.lang-s7-integral-extensions",
  "ga01c.lang-s7-prime-extensions",
  "ga01c.lang-s7-integral-galois"
]);
MA.challenge.registerTopic("ga01c.lang-s8-transcendence",[
  {
    "id": "ga01c.lang-s8-transcendence.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "K/k의 transcendence basis S는 무엇을 만족하는가?",
    "why": "S는 k 위 대수적으로 독립이고 K는 k(S) 위 대수적이다.",
    "choices": [
      "대수적 독립이며 K/k(S)는 대수적",
      "K의 벡터공간 기저",
      "모든 원소가 k 위 대수적"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.lang-s8-transcendence.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "서로 대수적으로 독립인 x,y에 대해 \\(k(x^2y,xy^3)\\)의 k 위 transcendence degree는?",
    "why": "\\(u=x^2y\\), \\(v=xy^3\\)라 두면 \\(x^5=u^3/v\\), \\(y^5=v^2/u\\)이므로 x,y는 k(u,v) 위 대수적이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ga01c.lang-s8-transcendence.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "k 위에서 각각 초월적인 두 원소는 항상 대수적으로 독립이다.",
    "why": "초월원 t에 대해 t와 \\(t^2\\)는 각각 초월적이지만 \\(Y-X^2=0\\)이라는 관계가 있다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01c.lang-s8-normalization",[
  {
    "id": "ga01c.lang-s8-normalization.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "Noether normalization에서 유한 생성 k-대수 정역 A는 어떤 부분대수 위 유한 가군이 되는가?",
    "why": "대수적으로 독립인 원소들이 생성하는 다항식 부분대수이다.",
    "choices": [
      "항상 k 자체",
      "다항식 부분대수",
      "임의의 부분환"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.lang-s8-normalization.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "A가 유한 생성 k-대수 정역이고 \\(k[t_1,\\dots,t_d]\\subseteq A\\) 위 유한하며 \\(t_i\\)들이 대수적으로 독립이면 d는?",
    "why": "분수체 확장이 대수적이므로 d는 A의 분수체의 초월차수이다.",
    "choices": [
      "A의 k-벡터공간 차원",
      "A의 모든 생성원의 개수",
      "분수체의 k 위 초월차수"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01c.lang-s8-normalization.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(k[t^2,t^5]\\)가 \\(k[t^2]\\) 위 정수적임을 보이는 \\(t^5\\)의 모닉 방정식은? (t는 초월원)",
    "why": "\\((t^5)^2=(t^2)^5\\)이고 계수는 \\(k[t^2]\\)에 속한다.",
    "choices": [
      "\\(X^2-(t^2)^5=0\\)",
      "\\(X-t^2=0\\)",
      "\\(X^2-t^2=0\\)"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ga01c.lang-s8-derivations",[
  {
    "id": "ga01c.lang-s8-derivations.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "k-derivation D가 만족하는 곱 법칙은?",
    "why": "Leibniz 법칙은 \\(D(ab)=aD(b)+bD(a)\\)이다.",
    "choices": [
      "\\(D(ab)=D(a)D(b)\\)",
      "\\(D(ab)=aD(b)+bD(a)\\)",
      "\\(D(ab)=D(a)+D(b)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.lang-s8-derivations.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q(t)\\)에서 D를 t에 대한 미분으로 두자. \\(D(t^4+3t)\\)의 t=2에서의 값은?",
    "why": "미분하면 \\(4t^3+3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "35"
    }
  },
  {
    "id": "ga01c.lang-s8-derivations.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표수 p의 체 K 위 derivation D에 대해 \\(D(a^p)\\)는?",
    "why": "Leibniz 법칙의 반복으로 \\(D(a^p)=pa^{p-1}D(a)=0\\)이다.",
    "choices": [
      "\\(D(a)^p\\)",
      "\\(a^{p-1}D(a)\\)",
      "0"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("lang",8,[
  "ga01c.lang-s8-transcendence",
  "ga01c.lang-s8-normalization",
  "ga01c.lang-s8-derivations"
]);
MA.challenge.registerTopic("ga01c.lang-s9-nullstellensatz",[
  {
    "id": "ga01c.lang-s9-nullstellensatz.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 k 위 다항식 아이디얼 I의 영점 집합 V(I)은?",
    "why": "I의 모든 다항식이 동시에 0이 되는 점들의 집합이다.",
    "choices": [
      "모든 다항식의 공통 영점",
      "I에 속하는 다항식 자체",
      "적어도 하나의 다항식이 0인 점"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01c.lang-s9-nullstellensatz.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "대수적으로 닫힌 k 위에서 \\(I(V(J))\\)는 아이디얼 J의 무엇인가?",
    "why": "강한 Hilbert 영점정리에 따라 J의 radical이다.",
    "choices": [
      "제곱 \\(J^2\\)",
      "radical \\(\\sqrt J\\)",
      "항상 \\((0)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.lang-s9-nullstellensatz.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "대수적으로 닫힌 체 위 서로 다른 두 아이디얼의 영점 집합이 일치할 수도 있다.",
    "why": "\\((x^2)\\)와 \\((x^3)\\)의 영점 집합은 모두 원점이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01c.lang-s9-affine-spaces",[
  {
    "id": "ga01c.lang-s9-affine-spaces.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "대수적으로 닫힌 k 위 아핀 대수적 집합 X의 좌표환은?",
    "why": "X에서 항등적으로 사라지는 다항식의 아이디얼로 몫을 취한다.",
    "choices": [
      "\\(I(X)\\)",
      "\\(k^n\\)",
      "\\(k[x_1,\\dots,x_n]/I(X)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01c.lang-s9-affine-spaces.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "복소 아핀 직선에서 \\(x^4-16=0\\)이 정의하는 대수적 집합의 점 수는?",
    "why": "근은 \\(2,-2,2i,-2i\\)로 모두 서로 다르다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  },
  {
    "id": "ga01c.lang-s9-affine-spaces.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "대수적으로 닫힌 k 위 비어 있지 않은 아핀 대수적 집합 X가 기약일 필요충분조건은?",
    "why": "기약성은 소 아이디얼 \\(I(X)\\)와 동치이므로 좌표환이 정역이어야 한다.",
    "choices": [
      "좌표환이 정역",
      "좌표환이 유한집합",
      "X가 유한 개의 점"
    ],
    "answerIndex": 0
  }
]);
MA.challenge.registerTopic("ga01c.lang-s9-spec",[
  {
    "id": "ga01c.lang-s9-spec.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환환 R의 \\(\\operatorname{Spec}(R)\\)의 점은 무엇인가?",
    "why": "정의상 모든 소 아이디얼이다.",
    "choices": [
      "모든 원소",
      "모든 소 아이디얼",
      "모든 가역원"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01c.lang-s9-spec.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\operatorname{Spec}(\\mathbb Z/90\\mathbb Z)\\)의 점 수는?",
    "why": "소 아이디얼은 90의 서로 다른 소인수 2,3,5에 대응한다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ga01c.lang-s9-spec.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\operatorname{Spec}(R)\\)에서 점 \\(\\mathfrak p\\)의 Zariski closure는?",
    "why": "점을 포함하는 최소 닫힌 집합은 \\(V(\\mathfrak p)\\)이며 이는 \\(\\mathfrak p\\)를 포함하는 소 아이디얼들의 집합이다.",
    "choices": [
      "항상 전체 스펙트럼",
      "\\(\\mathfrak p\\)에 포함되는 소 아이디얼들",
      "\\(\\mathfrak p\\)를 포함하는 소 아이디얼들"
    ],
    "answerIndex": 2
  }
]);
MA.challenge.assignTopics("lang",9,[
  "ga01c.lang-s9-nullstellensatz",
  "ga01c.lang-s9-affine-spaces",
  "ga01c.lang-s9-spec"
]);
MA.challenge.registerTopic("ga01d.lang-s10-chain-conditions",[
  {
    "id": "ga01d.lang-s10-chain-conditions.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환 \\(R\\) 위의 가군 \\(M\\)이 뇌터 가군이라는 조건은?",
    "why": "부분가군의 모든 증가 사슬이 정지하는 것이 뇌터 조건이다.",
    "choices": [
      "모든 감소 사슬이 정지한다",
      "모든 부분가군이 자유 가군이다",
      "모든 증가 사슬이 정지한다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.lang-s10-chain-conditions.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가환 뇌터 환 \\(R\\) 위의 유한 생성 가군 \\(M\\)의 부분가군 \\(N\\)에 대해 항상 성립하는 것은?",
    "why": "유한 생성 가군은 뇌터 가군이며 그 모든 부분가군은 유한 생성이다.",
    "choices": [
      "\\(N\\)은 반드시 직합인자이다",
      "\\(N\\)은 유한 생성이다",
      "\\(N\\)은 자유 가군이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.lang-s10-chain-conditions.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\)에 대해 \\(k[x]/(x^7)\\)의 \\(k[x]\\)-부분가군은 영가군과 전체를 포함해 몇 개인가?",
    "why": "부분가군은 \\((x^j)/(x^7)\\), \\(0\\le j\\le7\\)과 정확히 대응한다.",
    "written": {
      "type": "integer",
      "expected": "8"
    }
  }
]);
MA.challenge.registerTopic("ga01d.lang-s10-associated-primary",[
  {
    "id": "ga01d.lang-s10-associated-primary.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환 환 \\(R\\) 위의 가군 \\(M\\)의 연관 소 아이디얼은 어떤 소 아이디얼인가?",
    "why": "연관 소 아이디얼은 가군의 어떤 원소의 소멸자와 같은 소 아이디얼이다.",
    "choices": [
      "모든 극대 아이디얼",
      "\\(M\\)의 소멸자를 포함하는 모든 아이디얼",
      "\\(\\operatorname{Ann}_R(m)\\) 꼴의 소 아이디얼"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.lang-s10-associated-primary.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x,y]\\)에서 \\(Q=(x^3,y)\\)의 근기는 무엇인가? \\(k\\)는 체이다.",
    "why": "\\(x^3,y\\in Q\\)이므로 \\((x,y)\\subseteq\\sqrt Q\\)이고, \\((x,y)\\)는 소 아이디얼이다.",
    "choices": [
      "\\((x)\\)",
      "\\((x,y)\\)",
      "\\((x^3,y)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.lang-s10-associated-primary.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(R=\\mathbb Q[x]\\), \\(M=R/(x^3(x-2)^2(x^2+1))\\)일 때 서로 다른 연관 소 아이디얼은 몇 개인가?",
    "why": "PID에서 이 순환 가군의 연관 소 아이디얼은 소인수 \\(x,x-2,x^2+1\\)로 생성된다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.registerTopic("ga01d.lang-s10-nakayama",[
  {
    "id": "ga01d.lang-s10-nakayama.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환 \\(R\\)의 제이콥슨 근기 \\(J(R)\\)는 가환 단위원 환에서 무엇의 교집합인가?",
    "why": "제이콥슨 근기는 모든 극대 아이디얼의 교집합이다.",
    "choices": [
      "모든 소 아이디얼",
      "모든 주 아이디얼",
      "모든 극대 아이디얼"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.lang-s10-nakayama.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "국소환 \\((R,\\mathfrak m)\\) 위의 유한 생성 가군 \\(M\\)에 대해 \\(M/\\mathfrak mM\\)의 기저가 세 원소이면 \\(M\\)의 최소 생성원 수는?",
    "why": "생성원은 몫의 생성원으로 내려가며, 나카야마 보조정리에 의해 몫의 기저를 올리면 생성한다.",
    "choices": [
      "정보 부족",
      "3개",
      "2개"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.lang-s10-nakayama.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "임의의 가환 단위원 환 \\(R\\), 아이디얼 \\(I\\), 유한 생성 가군 \\(M\\)에 대해 \\(IM=M\\)이면 항상 \\(M=0\\)이다.",
    "why": "\\(R=\\mathbb Z\\), \\(I=(2)\\), \\(M=\\mathbb Z/3\\mathbb Z\\)이면 2의 곱셈이 전단사이므로 반례이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("lang",10,[
  "ga01d.lang-s10-chain-conditions",
  "ga01d.lang-s10-associated-primary",
  "ga01d.lang-s10-nakayama"
]);
MA.challenge.registerTopic("ga01d.lang-s11-ordered-fields",[
  {
    "id": "ga01d.lang-s11-ordered-fields.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "순서체의 양의 원소 집합 \\(P\\)가 만족해야 하는 닫힘 성질은?",
    "why": "양수의 합과 곱은 양수이다.",
    "choices": [
      "덧셈과 곱셈에 닫혀 있다",
      "뺄셈과 덧셈에 닫혀 있다",
      "부호 반전에 닫혀 있다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.lang-s11-ordered-fields.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "순서체 \\(F\\)에서 \\(a>0\\)이고 \\(b<0\\)이다. 반드시 양수인 원소는?",
    "why": "\\(-b\\)는 양수이므로 \\(-ab=a(-b)>0\\)이다.",
    "choices": [
      "\\(ab\\)",
      "\\(a+b\\)",
      "\\(-ab\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.lang-s11-ordered-fields.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Q(\\sqrt5,\\sqrt7)\\)에는 서로 다른 체 순서가 몇 개 존재하는가?",
    "why": "유리수 위 대수적 순서체의 순서는 실수 매장으로 결정된다. 두 제곱근의 부호를 독립적으로 고를 수 있다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.registerTopic("ga01d.lang-s11-formal-reality",[
  {
    "id": "ga01d.lang-s11-formal-reality.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(F\\)가 형식적 실체(formally real field)라는 조건은?",
    "why": "\\(-1\\)이 유한 개 제곱의 합으로 표현되지 않아야 한다.",
    "choices": [
      "모든 다항식이 근을 갖는다",
      "\\(-1\\)은 제곱의 합이 아니다",
      "모든 양수가 이미 제곱이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.lang-s11-formal-reality.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "형식적 실체 \\(F\\)의 표수는 무엇인가?",
    "why": "양의 표수 \\(p\\)에서는 \\(-1\\)이 \\(p-1\\)개의 1의 제곱의 합이 된다.",
    "choices": [
      "0",
      "2",
      "임의의 소수"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.lang-s11-formal-reality.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 순서체에서 양의 원소는 그 체 안에서 제곱근을 가진다.",
    "why": "통상 순서의 \\(\\mathbb Q\\)에서 3은 양수이지만 유리수의 제곱이 아니다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01d.lang-s11-real-closed",[
  {
    "id": "ga01d.lang-s11-real-closed.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실폐체 \\(F\\)에서 성립하는 성질은?",
    "why": "실폐체에서는 모든 홀수차 다항식이 근을 갖는다.",
    "choices": [
      "모든 홀수차 다항식은 \\(F\\)에 근을 갖는다",
      "모든 이차 다항식은 \\(F\\)에서 분해된다",
      "모든 비영 원소가 제곱이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.lang-s11-real-closed.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실폐체 \\(F\\)에 대해 대수적으로 닫힌 체가 되는 확장은?",
    "why": "실폐체의 대수적 폐포는 \\(\\sqrt{-1}\\)을 첨가한 이차 확장이다.",
    "choices": [
      "\\(F\\)",
      "\\(F(t)\\) (초월원 \\(t\\))",
      "\\(F(\\sqrt{-1})\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.lang-s11-real-closed.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실폐체 \\(F\\)에서 \\((x^2-2)(x^2+1)(x^2-9)\\)의 서로 다른 \\(F\\)-근은 몇 개인가?",
    "why": "2와 9는 양수이므로 각각 두 제곱근을 가지며 \\(-1\\)은 제곱이 아니다. 이 네 근은 서로 다르다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("lang",11,[
  "ga01d.lang-s11-ordered-fields",
  "ga01d.lang-s11-formal-reality",
  "ga01d.lang-s11-real-closed"
]);
MA.challenge.registerTopic("ga01d.lang-s12-absolute-value-axioms",[
  {
    "id": "ga01d.lang-s12-absolute-value-axioms.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "비아르키메데스 절댓값 \\(\\lvert\\cdot\\rvert\\)의 강한 삼각부등식은?",
    "why": "합의 절댓값은 두 절댓값의 최댓값 이하이다.",
    "choices": [
      "\\(\\lvert x+y\\rvert\\le\\max(\\lvert x\\rvert,\\lvert y\\rvert)\\)",
      "\\(\\lvert x+y\\rvert\\le\\min(\\lvert x\\rvert,\\lvert y\\rvert)\\)",
      "\\(\\lvert x+y\\rvert=\\lvert x\\rvert+\\lvert y\\rvert\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.lang-s12-absolute-value-axioms.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "비아르키메데스 절댓값에서 \\(\\lvert a\\rvert<\\lvert b\\rvert\\)이면 \\(\\lvert a+b\\rvert\\)는?",
    "why": "강한 삼각부등식을 \\(a+b\\)와 \\(b=(a+b)-a\\)에 각각 적용한다.",
    "choices": [
      "\\(\\lvert a\\rvert\\)",
      "\\(\\lvert a\\rvert+\\lvert b\\rvert\\)",
      "\\(\\lvert b\\rvert\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.lang-s12-absolute-value-axioms.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정규화 \\(\\lvert5\\rvert_5=1/5\\)인 5진 절댓값으로 \\(\\lvert75/14\\rvert_5\\)를 구하라.",
    "why": "분자 75의 5진 지수는 2이고 분모 14의 지수는 0이다.",
    "written": {
      "type": "rational",
      "expected": "1/25"
    }
  }
]);
MA.challenge.registerTopic("ga01d.lang-s12-valuations",[
  {
    "id": "ga01d.lang-s12-valuations.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정규화된 이산 값매김 \\(v:K^\\times\\to\\mathbb Z\\)의 균등화원(uniformizer)이란?",
    "why": "균등화원은 값매김이 정확히 1인 원소이다.",
    "choices": [
      "\\(v(\\pi)=0\\)인 원소",
      "\\(v(\\pi)=-1\\)인 원소",
      "\\(v(\\pi)=1\\)인 원소"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.lang-s12-valuations.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "이산 값매김환 \\(A=\\{a:v(a)\\ge0\\}\\)에서 단원은 어떤 원소들인가? \\(v(0)=\\infty\\)로 둔다.",
    "why": "단원이려면 원소와 역원이 모두 \\(A\\)에 속해야 하므로 값매김이 0이어야 한다.",
    "choices": [
      "모든 비영 원소",
      "\\(v(a)=0\\)",
      "\\(v(a)>0\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.lang-s12-valuations.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(v_t\\)를 \\(\\mathbb Q(t)\\)의 \\(t\\)-진 값매김으로 둘 때 \\(v_t((t^6+t^9)/(t^2-t^4))\\)를 구하라.",
    "why": "분자와 분모에서 각각 최저차의 비영 항의 차수는 6과 2이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.registerTopic("ga01d.lang-s12-completion",[
  {
    "id": "ga01d.lang-s12-completion.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "절댓값으로 정의된 거리에서 체의 완비성이 뜻하는 것은?",
    "why": "모든 코시 수열이 체 안의 극한을 가져야 한다.",
    "choices": [
      "모든 유계 수열이 수렴한다",
      "모든 다항식이 근을 갖는다",
      "모든 코시 수열이 수렴한다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.lang-s12-completion.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "완비 이산 값매김체의 값매김환 \\(A\\)에서 \\(f\\in A[x]\\), \\(a\\in A\\), \\(f(a)\\in\\mathfrak m\\), \\(f'(a)\\notin\\mathfrak m\\)이다. 헨젤 보조정리가 보장하는 것은?",
    "why": "단순 잉여근은 같은 잉여류에 있는 유일한 근으로 올라간다.",
    "choices": [
      "모든 잉여류에 근 존재",
      "\\(a\\)와 합동인 \\(A\\)의 유일한 근",
      "\\(a\\) 자체가 반드시 근"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.lang-s12-completion.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Q\\)에서 3진 절댓값에 관한 모든 코시 수열은 유리수로 수렴한다.",
    "why": "예를 들어 \\(x^2-7\\)의 1에 합동인 3진 근은 헨젤 보조정리로 존재하지만 유리수가 아니다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("lang",12,[
  "ga01d.lang-s12-absolute-value-axioms",
  "ga01d.lang-s12-valuations",
  "ga01d.lang-s12-completion"
]);
MA.challenge.registerTopic("ga01d.lang-s14-polynomial-action",[
  {
    "id": "ga01d.lang-s14-polynomial-action.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(T:\\mathbb Q^2\\to\\mathbb Q^2\\)의 행렬이 \\(\\begin{pmatrix}2&1\\\\0&3\\end{pmatrix}\\)이다. \\(x\\)가 \\(T\\)로 작용하는 \\(\\mathbb Q[x]\\)-가군에서 \\(x\\cdot(1,2)\\)는?",
    "why": "\\(x\\)의 작용은 \\(T\\)이므로 행렬을 열벡터에 곱하여 \\((4,6)\\)을 얻는다.",
    "choices": [
      "\\((2,6)\\)",
      "\\((4,6)\\)",
      "\\((1,2)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.lang-s14-polynomial-action.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(T\\)의 최소다항식이 \\((x-1)(x-4)\\)이면 어떤 결론이 성립하는가? 기저체는 \\(\\mathbb Q\\)이다.",
    "why": "최소다항식이 서로 다른 일차 인수들의 곱이므로 대각화 가능하다.",
    "choices": [
      "\\(T\\)는 대각화 가능하다",
      "\\(T\\)는 멱영이다",
      "\\(T\\)는 반드시 스칼라 사상이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.lang-s14-polynomial-action.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(k[x]\\)-가군 \\(k[x]/(x^4+x+1)\\)에서 \\(x\\)의 곱셈을 선형사상으로 볼 때 기저체 위 차원은?",
    "why": "나머지 정리에 의해 \\(1,x,x^2,x^3\\)가 기저이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.registerTopic("ga01d.lang-s14-primary-decomposition",[
  {
    "id": "ga01d.lang-s14-primary-decomposition.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 차원 벡터공간에서 고유값 \\(\\lambda\\)의 일반화 고유공간은?",
    "why": "충분히 큰 \\(m\\)에 대한 \\(\\ker((T-\\lambda I)^m)\\)이다.",
    "choices": [
      "\\(\\ker T\\)",
      "\\(\\bigcup_{m\\ge1}\\ker((T-\\lambda I)^m)\\)",
      "\\(\\operatorname{im}(T-\\lambda I)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.lang-s14-primary-decomposition.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "최소다항식이 서로소인 두 다항식 \\(f,g\\)의 곱일 때 \\(V\\)의 분해는?",
    "why": "베주 항등식과 \\(f(T)g(T)=0\\)으로 두 핵의 직합 분해를 얻는다.",
    "choices": [
      "\\(\\ker f(T)\\oplus\\ker g(T)\\)",
      "\\(\\ker f(T)\\cap\\ker g(T)\\)",
      "\\(\\operatorname{im}(f(T)g(T))\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.lang-s14-primary-decomposition.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "멱영 사상 \\(N\\)의 조르당 블록 크기가 4, 3, 1이다. \\(\\dim\\ker N^2\\)는?",
    "why": "크기 \\(s\\)인 블록은 \\(\\min(2,s)\\)만큼 핵에 기여하므로 합은 \\(2+2+1\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.registerTopic("ga01d.lang-s14-characteristic-polynomial",[
  {
    "id": "ga01d.lang-s14-characteristic-polynomial.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 차원 선형사상 \\(T\\)의 최소다항식은?",
    "why": "\\(T\\)를 소멸시키는 최소 차수의 일계수 다항식이며 유일하다.",
    "choices": [
      "특성다항식의 도함수",
      "\\(m(T)=0\\)인 최소 차수 일계수 다항식",
      "최대 차수의 소멸 다항식"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.lang-s14-characteristic-polynomial.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\chi_T\\)와 최소다항식 \\(m_T\\)의 관계 중 항상 참인 것은?",
    "why": "케일리–해밀턴 정리에 의해 \\(\\chi_T(T)=0\\)이며 소멸 다항식은 \\(m_T\\)의 배수이다.",
    "choices": [
      "\\(m_T\\)가 \\(\\chi_T\\)를 나눈다",
      "항상 \\(\\chi_T=m_T\\)이다",
      "두 다항식은 서로소이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.lang-s14-characteristic-polynomial.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "같은 유한 차원 실벡터공간의 두 사상이 동일한 특성다항식을 가지면 항상 서로 닮음이다.",
    "why": "영행렬과 크기 2의 비영 멱영 조르당 블록은 모두 특성다항식이 \\(x^2\\)이지만 계수(rank)가 다르다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("lang",14,[
  "ga01d.lang-s14-polynomial-action",
  "ga01d.lang-s14-primary-decomposition",
  "ga01d.lang-s14-characteristic-polynomial"
]);
MA.challenge.registerTopic("ga01d.lang-s15-orthogonal-sums",[
  {
    "id": "ga01d.lang-s15-orthogonal-sums.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb R^2\\)에서 \\(B(u,v)=2u_1v_1+3u_2v_2\\)이다. \\((1,1)\\)의 직교 여공간을 생성하는 벡터는?",
    "why": "직교 조건은 \\(2v_1+3v_2=0\\)이고 그 해공간은 \\((3,-2)\\)로 생성된다.",
    "choices": [
      "\\((1,-1)\\)",
      "\\((2,-3)\\)",
      "\\((3,-2)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.lang-s15-orthogonal-sums.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 차원 비퇴화 대칭 쌍선형 공간 \\(V\\)에서 \\(B\\)의 \\(U\\)로의 제한이 비퇴화이면 어떤 분해가 성립하는가?",
    "why": "\\(U\\cap U^\\perp=0\\)이고 비퇴화성에 의해 두 차원의 합은 \\(\\dim V\\)이다.",
    "choices": [
      "\\(V=U\\cap U^\\perp\\)",
      "\\(V=U\\oplus U^\\perp\\)",
      "\\(U=U^\\perp\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.lang-s15-orthogonal-sums.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 기저에서 대칭 형식의 그람 행렬이 \\(\\begin{pmatrix}2&1\\\\1&-3\\end{pmatrix}\\)이다. 그 행렬식을 구하라.",
    "why": "행렬식은 \\(2(-3)-1^2=-7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "-7"
    }
  }
]);
MA.challenge.registerTopic("ga01d.lang-s15-ordered-forms",[
  {
    "id": "ga01d.lang-s15-ordered-forms.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 대칭 쌍선형 형식의 양의 관성지수는 무엇인가?",
    "why": "형식이 양의 정부호인 부분공간의 최대 차원이다.",
    "choices": [
      "양의 대각성분의 합",
      "전체 공간의 차원",
      "양의 정부호 부분공간의 최대 차원"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.lang-s15-ordered-forms.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "실수 대칭 형식의 그람 행렬이 \\(\\operatorname{diag}(2,-7,0)\\)이다. 관성 지수 \\((n_+,n_-,n_0)\\)는?",
    "why": "대각 성분 중 양수, 음수, 영인 성분이 각각 하나씩이다.",
    "choices": [
      "\\((1,2,0)\\)",
      "\\((1,1,1)\\)",
      "\\((2,1,0)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.lang-s15-ordered-forms.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 위 비퇴화 대칭 쌍선형 형식에서도 \\(B(v,v)=0\\)인 비영 벡터가 존재할 수 있다.",
    "why": "\\(B\\)의 그람 행렬이 \\(\\operatorname{diag}(1,-1)\\)이면 \\(v=(1,1)\\ne0\\)에서 \\(B(v,v)=0\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01d.lang-s15-alternating-pfaffian",[
  {
    "id": "ga01d.lang-s15-alternating-pfaffian.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표수에 관계없이 쌍선형 형식 \\(B\\)가 교대 형식이라는 조건은?",
    "why": "모든 벡터 \\(v\\)에 대해 \\(B(v,v)=0\\)이다.",
    "choices": [
      "모든 \\(v\\)에 대해 \\(B(v,v)=0\\)",
      "모든 \\(v,w\\)에 대해 \\(B(v,w)=0\\)",
      "모든 비영 \\(v\\)에 대해 \\(B(v,v)>0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.lang-s15-alternating-pfaffian.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 차원 비퇴화 교대 쌍선형 공간의 차원에 대한 제약은?",
    "why": "심플렉틱 기저는 쌍으로 구성되므로 차원은 짝수이다.",
    "choices": [
      "홀수이다",
      "반드시 2이다",
      "짝수이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.lang-s15-alternating-pfaffian.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유리수 위 \\(4\\times4\\) 반대칭 행렬 \\(A\\)의 위삼각 성분이 \\((a_{12},a_{13},a_{14},a_{23},a_{24},a_{34})=(2,1,3,4,5,6)\\)이다. 표준 순서의 파피안 \\(\\operatorname{Pf}(A)\\)을 구하라.",
    "why": "\\(\\operatorname{Pf}(A)=a_{12}a_{34}-a_{13}a_{24}+a_{14}a_{23}=19\\)이다.",
    "written": {
      "type": "integer",
      "expected": "19"
    }
  }
]);
MA.challenge.assignTopics("lang",15,[
  "ga01d.lang-s15-orthogonal-sums",
  "ga01d.lang-s15-ordered-forms",
  "ga01d.lang-s15-alternating-pfaffian"
]);
MA.challenge.registerTopic("ga01d.lang-s19-exterior-algebra",[
  {
    "id": "ga01d.lang-s19-exterior-algebra.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환 환 위 가군 \\(M\\)의 외대수에서 모든 \\(v\\in M\\)에 대해 성립하는 기본 관계는?",
    "why": "외대수는 텐서대수에서 모든 \\(v\\otimes v\\)로 생성된 양측 아이디얼을 몫낸 것이다.",
    "choices": [
      "\\(v\\wedge v=v\\)",
      "\\(v\\wedge w=v\\otimes w\\) (항상)",
      "\\(v\\wedge v=0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.lang-s19-exterior-algebra.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "선형사상 \\(f:V\\to W\\)가 유도하는 \\(\\bigwedge^r f\\)는 분해 가능한 원소에 어떻게 작용하는가?",
    "why": "외대수의 보편성에 의해 각 인자에 \\(f\\)를 적용한다.",
    "choices": [
      "\\(0\\) (항상)",
      "\\(f(v_1)\\wedge\\cdots\\wedge f(v_r)\\)",
      "\\(f(v_1+\\cdots+v_r)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.lang-s19-exterior-algebra.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "7차원 벡터공간 \\(V\\)의 \\(\\bigwedge^3 V\\)의 차원은?",
    "why": "증가하는 세 기저 지표로 구성된 외적들이 기저이므로 \\(\\binom73=35\\)이다.",
    "written": {
      "type": "integer",
      "expected": "35"
    }
  }
]);
MA.challenge.registerTopic("ga01d.lang-s19-fitting-ideals",[
  {
    "id": "ga01d.lang-s19-fitting-ideals.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 표시 \\(R^m\\xrightarrow{A}R^n\\to M\\to0\\)에 대해 \\(\\operatorname{Fitt}_0(M)\\)을 생성하는 것은?",
    "why": "0차 피팅 아이디얼은 표시 행렬의 \\(n\\)차 소행렬식으로 생성된다.",
    "choices": [
      "항상 모든 1차 소행렬식",
      "\\(n\\times n\\) 소행렬식",
      "모든 행의 합"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.lang-s19-fitting-ideals.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=\\mathbb Z\\), \\(M=\\mathbb Z/4\\mathbb Z\\oplus\\mathbb Z/9\\mathbb Z\\)의 0차 피팅 아이디얼은?",
    "why": "대각 표시 행렬 \\(\\operatorname{diag}(4,9)\\)의 행렬식이 36이다.",
    "choices": [
      "\\((36)\\)",
      "\\((1)\\)",
      "\\((13)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.lang-s19-fitting-ideals.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 행렬 \\(A=\\begin{pmatrix}2&0&4\\\\0&6&3\\end{pmatrix}\\)가 표시하는 가군 \\(M=\\operatorname{coker}A\\)의 0차 피팅 아이디얼의 양의 생성원은?",
    "why": "2차 소행렬식은 12, 6, -24이고 최대공약수는 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.registerTopic("ga01d.lang-s19-differentials",[
  {
    "id": "ga01d.lang-s19-differentials.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환 \\(k\\)-대수 \\(A\\)의 \\(k\\)-미분 \\(D:A\\to M\\)이 만족하는 곱에 대한 법칙은?",
    "why": "미분은 \\(k\\)-선형이며 라이프니츠 법칙을 만족한다.",
    "choices": [
      "\\(D(ab)=aD(b)+bD(a)\\)",
      "\\(D(ab)=D(a)D(b)\\)",
      "\\(D(ab)=D(a)+D(b)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.lang-s19-differentials.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "다항식 대수 \\(A=k[x,y]\\)의 켈러 미분 가군 \\(\\Omega^1_{A/k}\\)의 기저는?",
    "why": "다항식 대수의 미분은 생성원들의 미분을 자유롭게 지정할 수 있다.",
    "choices": [
      "\\(x,y\\)",
      "\\(d(xy)\\) 하나",
      "\\(dx,dy\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.lang-s19-differentials.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 가환 \\(\\mathbb F_p\\)-대수 \\(A\\)와 \\(\\mathbb F_p\\)-미분 \\(D\\)에 대해 \\(D(a^p)=0\\)이다.",
    "why": "라이프니츠 법칙을 반복하면 \\(D(a^p)=pa^{p-1}D(a)=0\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("lang",19,[
  "ga01d.lang-s19-exterior-algebra",
  "ga01d.lang-s19-fitting-ideals",
  "ga01d.lang-s19-differentials"
]);
MA.challenge.registerTopic("ga01d.lang-s21-free-resolutions",[
  {
    "id": "ga01d.lang-s21-free-resolutions.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가군 \\(M\\)의 유한 자유 분해란?",
    "why": "유한 개의 자유 가군으로 구성되고 끝에서 \\(M\\)으로 증대된 완전열이다.",
    "choices": [
      "\\(0\\to F_n\\to\\cdots\\to F_0\\to M\\to0\\)인 완전열, 각 \\(F_i\\)는 자유",
      "자유 가군으로 된 임의의 복합체",
      "\\(M\\)의 임의의 직합 분해"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.lang-s21-free-resolutions.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정역 \\(R\\)의 비영 비단원 \\(a\\)에 대해 \\(0\\to R\\xrightarrow{a}R\\to R/(a)\\to0\\)가 완전한 이유는?",
    "why": "\\(a\\)의 곱셈이 단사이며 몫사상의 핵은 \\(aR\\)이다.",
    "choices": [
      "첫 사상이 전사이다",
      "\\(R/(a)\\)가 반드시 자유이다",
      "첫 사상이 단사이고 몫사상의 핵이 \\(aR\\)이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.lang-s21-free-resolutions.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정역 \\(R\\) 위 유한 자유 분해에서 \\(F_0,F_1,F_2\\)만 비영인 유한 계수 자유항이고 그 계수가 \\((\\operatorname{rank}F_0,\\operatorname{rank}F_1,\\operatorname{rank}F_2)=(8,5,2)\\)이다. \\(M\\)의 계수는?",
    "why": "분수체로 국소화하면 완전성이 유지되어 계수는 \\(8-5+2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  }
]);
MA.challenge.registerTopic("ga01d.lang-s21-unimodular-vectors",[
  {
    "id": "ga01d.lang-s21-unimodular-vectors.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환 단위원 환 \\(R\\) 위 행벡터 \\((a_1,\\ldots,a_n)\\)가 단모듈러(unimodular)라는 뜻은?",
    "why": "성분들이 단위 아이디얼을 생성해야 한다.",
    "choices": [
      "모든 성분이 단원",
      "모든 성분이 멱영",
      "\\((a_1,\\ldots,a_n)=R\\) (아이디얼)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.lang-s21-unimodular-vectors.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[x]\\)에서 행벡터 \\((x,x^2+1)\\)의 성질은? \\(k\\)는 체이다.",
    "why": "\\((x^2+1)-x\\cdot x=1\\)이므로 성분들이 단위 아이디얼을 생성한다.",
    "choices": [
      "두 성분의 공통인수가 \\(x\\)이다",
      "단모듈러이다",
      "두 성분이 모두 단원이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.lang-s21-unimodular-vectors.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "단모듈러 정수 행벡터의 어느 성분도 단원이 아닐 수 있다.",
    "why": "\\((6,35)\\)는 최대공약수가 1이지만 어느 성분도 단원이 아니다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01d.lang-s21-koszul-complex",[
  {
    "id": "ga01d.lang-s21-koszul-complex.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환 환 위 수열 \\((a_1,\\ldots,a_n)\\)의 코쥘 복합체에서 차수 \\(i\\)의 가군은?",
    "why": "코쥘 복합체의 기저 가군은 \\(R^n\\)의 외거듭제곱들이다.",
    "choices": [
      "\\(\\bigwedge^i R^n\\)",
      "\\(R^{n+i}\\)",
      "\\(R/(a_i)\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.lang-s21-koszul-complex.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가환 환 \\(R\\) 위 정칙 수열 \\((a_1,\\ldots,a_n)\\)의 코쥘 복합체의 양의 차수 호몰로지는?",
    "why": "정칙 수열에 대한 코쥘 복합체는 \\(R/(a_1,\\ldots,a_n)\\)의 자유 분해이다.",
    "choices": [
      "모두 \\(R\\)과 동형",
      "항상 1차 호몰로지만 비영",
      "모두 0"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.lang-s21-koszul-complex.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "비영 가환 단위원 환 위 길이 5의 수열에 대한 코쥘 복합체에서 차수 2 자유 가군의 계수는?",
    "why": "차수 2 항은 \\(\\bigwedge^2 R^5\\)이며 기저는 지표의 두 원소 부분집합에 대응한다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  }
]);
MA.challenge.assignTopics("lang",21,[
  "ga01d.lang-s21-free-resolutions",
  "ga01d.lang-s21-unimodular-vectors",
  "ga01d.lang-s21-koszul-complex"
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s1-permutations",[
  {
    "id": "ga01d.rotman-ama-s1-permutations.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "유한 집합의 순열의 부호가 \\(-1\\)이라는 것은 무엇을 뜻하는가?",
    "why": "전치의 곱으로 표현할 때 전치의 개수가 홀수이다.",
    "choices": [
      "홀순열이다",
      "순열의 위수가 홀수이다",
      "고정점이 없다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.rotman-ama-s1-permutations.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\sigma=(1\\ 4\\ 3)(2\\ 5)\\)의 부호는?",
    "why": "3-순환은 짝순열이고 전치는 홀순열이므로 곱은 홀순열이다.",
    "choices": [
      "\\(+1\\)",
      "0",
      "\\(-1\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.rotman-ama-s1-permutations.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "서로소 순환의 곱 \\(\\tau=(1\\ 3\\ 7\\ 2)(4\\ 6\\ 5)\\)의 위수를 구하라.",
    "why": "위수는 두 순환 길이의 최소공배수 \\(\\operatorname{lcm}(4,3)=12\\)이다.",
    "written": {
      "type": "integer",
      "expected": "12"
    }
  }
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s1-quotients",[
  {
    "id": "ga01d.rotman-ama-s1-quotients.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "군 준동형 \\(f:G\\to H\\)의 핵은?",
    "why": "공역의 항등원으로 가는 원소들의 집합이다.",
    "choices": [
      "\\(f(G)\\)",
      "\\(f^{-1}(H)\\)",
      "\\(f^{-1}(\\{e_H\\})\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.rotman-ama-s1-quotients.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(N\\trianglelefteq G\\)이면 임의의 대표원 선택에 대해 \\((gN)(hN)=ghN\\)으로 몫군의 곱을 일관되게 정의할 수 있다.",
    "why": "\\(g'=gn,h'=hm\\)이면 \\(g'h'=gh(h^{-1}nh)m\\)이고 정규성 때문에 마지막 두 인자의 곱이 \\(N\\)에 속한다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "ga01d.rotman-ama-s1-quotients.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한군 \\(G\\)에서 \\(H\\)가 부분군이고 \\([G:H]=3\\)이면 \\(H\\)는 반드시 정규 부분군이다.",
    "why": "\\(S_3\\)에서 전치 하나로 생성된 부분군의 지표는 3이지만 켤레에 닫혀 있지 않다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s1-group-actions",[
  {
    "id": "ga01d.rotman-ama-s1-group-actions.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "군 \\(G\\)가 집합 \\(X\\)에 작용할 때 점 \\(x\\in X\\)의 안정자란?",
    "why": "안정자는 \\(x\\)를 고정시키는 군 원소들로 구성된다.",
    "choices": [
      "\\(\\{gx:g\\in G\\}\\)",
      "\\(\\{g\\in G:gx\\ne x\\}\\)",
      "\\(\\{g\\in G:gx=x\\}\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.rotman-ama-s1-group-actions.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한군 \\(G\\)의 점 \\(x\\)에 대한 궤도가 9개 원소를 가지면 어떤 결론이 성립하는가?",
    "why": "궤도–안정자 정리에 의해 궤도 크기는 안정자의 지표이다.",
    "choices": [
      "\\(G\\)에는 원소 9개만 존재한다",
      "\\(9\\)는 \\(\\lvert G\\rvert\\)의 약수이다",
      "안정자는 반드시 자명하다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.rotman-ama-s1-group-actions.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정사각형의 네 꼭짓점을 두 색으로 칠한다. 회전만 동일시할 때 서로 다른 색칠은 몇 개인가? 각 색은 사용하지 않아도 된다.",
    "why": "번사이드 보조정리로 고정 색칠 수 \\(16,2,4,2\\)의 평균을 구한다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.assignTopics("rotman-ama",1,[
  "ga01d.rotman-ama-s1-permutations",
  "ga01d.rotman-ama-s1-quotients",
  "ga01d.rotman-ama-s1-group-actions"
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s2-polynomials-division",[
  {
    "id": "ga01d.rotman-ama-s2-polynomials-division.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb F_5[x]\\)에서 \\((2x^2+1)(3x^3+x)\\)의 최고차항은?",
    "why": "최고차항의 곱은 \\(6x^5=x^5\\)이며 다른 항의 차수는 5보다 작다.",
    "choices": [
      "\\(3x^5\\)",
      "\\(x^5\\)",
      "\\(x^6\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.rotman-ama-s2-polynomials-division.q02",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위의 다항식 \\(f(x)\\)에서 \\(f(a)=0\\)이면 어떤 인수가 존재하는가? \\(a\\in k\\)이다.",
    "why": "나머지 정리에 의해 \\(x-a\\)로 나눈 나머지가 \\(f(a)=0\\)이다.",
    "choices": [
      "\\(x-a\\)",
      "\\(x+a\\) (항상)",
      "\\((x-a)^2\\) (항상)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.rotman-ama-s2-polynomials-division.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_7[x]\\)에서 \\(x^3+2x+4\\)를 \\(x-3\\)으로 나눈 나머지를 0 이상 6 이하의 정수로 나타내라.",
    "why": "\\(3^3+2\\cdot3+4=37\\equiv2\\pmod7\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s2-euclidean-pid",[
  {
    "id": "ga01d.rotman-ama-s2-euclidean-pid.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환 정역 \\(R\\)이 주 아이디얼 정역이라는 뜻은?",
    "why": "모든 아이디얼이 한 원소로 생성되어야 한다.",
    "choices": [
      "모든 아이디얼이 극대이다",
      "모든 비영 원소가 단원이다",
      "모든 아이디얼이 주 아이디얼이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.rotman-ama-s2-euclidean-pid.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q[x]\\)에서 \\((x^2-4,x^2-2x)\\)와 같은 아이디얼은?",
    "why": "두 다항식은 각각 \\((x-2)(x+2)\\), \\(x(x-2)\\)이며 최대공약수는 \\(x-2\\)이다.",
    "choices": [
      "\\((1)\\)",
      "\\((x-2)\\)",
      "\\((x^2-4)\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.rotman-ama-s2-euclidean-pid.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "주 아이디얼 정역에서 모든 비영 진 아이디얼은 극대 아이디얼이다.",
    "why": "\\(\\mathbb Z\\)에서 \\((18)\\subsetneq(3)\\subsetneq\\mathbb Z\\)이다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s2-finite-quotients",[
  {
    "id": "ga01d.rotman-ama-s2-finite-quotients.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위의 비상수 다항식 \\(f\\)에 대해 \\(k[x]/(f)\\)가 체일 필요충분조건은?",
    "why": "몫이 체일 필요충분조건은 \\((f)\\)가 극대 아이디얼인 것이며 이는 \\(f\\)의 기약성과 동치이다.",
    "choices": [
      "\\(f\\)가 기약이다",
      "\\(f\\)가 일계수이다",
      "\\(f\\)의 차수가 짝수이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.rotman-ama-s2-finite-quotients.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_3[x]/(x^2+1)\\)은 어떤 대수적 구조인가?",
    "why": "\\(x^2+1\\)은 \\(\\mathbb F_3\\)에서 근이 없는 이차 다항식이므로 기약이다.",
    "choices": [
      "영인자를 갖는 비영 환",
      "영환",
      "체"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.rotman-ama-s2-finite-quotients.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "환 \\(\\mathbb F_5[x]/(x^2)\\)의 단원 개수를 구하라.",
    "why": "원소는 \\(a+bx\\) 꼴이며 \\(a\\ne0\\)일 때 그리고 그때만 단원이므로 \\(4\\cdot5\\)개이다.",
    "written": {
      "type": "integer",
      "expected": "20"
    }
  }
]);
MA.challenge.assignTopics("rotman-ama",2,[
  "ga01d.rotman-ama-s2-polynomials-division",
  "ga01d.rotman-ama-s2-euclidean-pid",
  "ga01d.rotman-ama-s2-finite-quotients"
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s4-abelian-decomposition",[
  {
    "id": "ga01d.rotman-ama-s4-abelian-decomposition.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(G=C_4\\oplus C_8\\oplus C_3\\)에서 덧셈 표기로 \\(2g=0\\)을 만족하는 원소는 몇 개인가?",
    "why": "각 순환 인자에서 해의 개수는 각각 2, 2, 1이므로 곱은 4이다.",
    "choices": [
      "4",
      "3",
      "8"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.rotman-ama-s4-abelian-decomposition.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(C_{12}\\oplus C_{18}\\)의 3-일차 성분과 동형인 군은?",
    "why": "12와 18의 3-부분은 각각 3과 9이다.",
    "choices": [
      "\\(C_{27}\\)",
      "\\(C_3\\oplus C_3\\)",
      "\\(C_3\\oplus C_9\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.rotman-ama-s4-abelian-decomposition.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "동형을 제외하고 위수가 \\(2^5\\)인 아벨군은 몇 개인가?",
    "why": "유한 아벨군의 분류에 의해 지수 5의 정수 분할과 일대일 대응한다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  }
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s4-sylow-solvability",[
  {
    "id": "ga01d.rotman-ama-s4-sylow-solvability.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "군 \\(G\\)가 가해군이라는 것은 유도열에 대해 무엇을 뜻하는가?",
    "why": "유도열이 유한 단계에서 자명군에 도달해야 한다.",
    "choices": [
      "유한 단계 후 자명군에 도달한다",
      "첫 유도군이 항상 \\(G\\)이다",
      "모든 부분군이 순환군이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.rotman-ama-s4-sylow-solvability.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "위수 35인 군의 실로 7-부분군에 대해 성립하는 것은?",
    "why": "개수는 5의 약수이고 7로 나누어 1과 합동이어야 하므로 1이다.",
    "choices": [
      "정확히 5개이다",
      "정확히 7개이다",
      "유일하며 정규이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.rotman-ama-s4-sylow-solvability.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "위수 56인 군에서 실로 정리의 개수 조건을 만족하는 실로 7-부분군의 가능한 개수 전체를 집합으로 입력하라.",
    "why": "개수는 8의 약수이며 7로 나누어 1과 합동이다. 따라서 1 또는 8이다.",
    "written": {
      "type": "integer-set",
      "expected": "{1,8}"
    }
  }
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s4-free-presentations",[
  {
    "id": "ga01d.rotman-ama-s4-free-presentations.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "집합 \\(S\\) 위 자유군 \\(F(S)\\)의 보편 성질은?",
    "why": "생성원 위의 임의의 함수는 군 준동형으로 유일하게 연장된다.",
    "choices": [
      "함수는 항상 단사 준동형으로 연장된다",
      "공역이 아벨군일 때만 연장된다",
      "임의의 함수 \\(S\\to G\\)가 유일한 군 준동형 \\(F(S)\\to G\\)로 연장된다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.rotman-ama-s4-free-presentations.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "군 표시 \\(\\langle a,b\\mid aba^{-1}b^{-1}=1\\rangle\\)가 정의하는 군은?",
    "why": "두 생성원이 가환한다는 관계 이외에 관계가 없으므로 자유 아벨군 계수 2이다.",
    "choices": [
      "\\(C_2\\oplus C_2\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(F_2\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.rotman-ama-s4-free-presentations.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "유한 생성 자유군에도 무한 계수의 자유 부분군이 존재할 수 있다.",
    "why": "\\(F(a,b)\\to\\mathbb Z\\)에서 \\(a\\mapsto1,b\\mapsto0\\)인 준동형의 핵은 \\(a^nba^{-n}\\) (\\(n\\in\\mathbb Z\\))를 자유기저로 갖는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.assignTopics("rotman-ama",4,[
  "ga01d.rotman-ama-s4-abelian-decomposition",
  "ga01d.rotman-ama-s4-sylow-solvability",
  "ga01d.rotman-ama-s4-free-presentations"
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s5-prime-ideals",[
  {
    "id": "ga01d.rotman-ama-s5-prime-ideals.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환 단위원 환의 진 아이디얼 \\(P\\)가 소 아이디얼일 조건은?",
    "why": "곱이 \\(P\\)에 속하면 적어도 한 인자가 \\(P\\)에 속해야 한다.",
    "choices": [
      "\\(a+b\\in P\\Rightarrow a,b\\in P\\)",
      "\\(ab\\in P\\Rightarrow a\\in P\\text{ or }b\\in P\\)",
      "\\(ab\\in P\\Rightarrow a,b\\in P\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.rotman-ama-s5-prime-ideals.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q[x,y]\\)의 아이디얼 \\((x)\\)에 대한 설명으로 옳은 것은?",
    "why": "몫은 정역 \\(\\mathbb Q[y]\\)이지만 체는 아니다.",
    "choices": [
      "소 아이디얼이지만 극대는 아니다",
      "극대 아이디얼이다",
      "소 아이디얼이 아니다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.rotman-ama-s5-prime-ideals.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/84\\mathbb Z\\)의 서로 다른 극대 아이디얼은 몇 개인가?",
    "why": "극대 아이디얼은 84의 서로 다른 소인수 2, 3, 7과 대응한다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s5-varieties",[
  {
    "id": "ga01d.rotman-ama-s5-varieties.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "대수적으로 닫힌 체 \\(k\\) 위 아핀 대수집합 \\(X\\)의 소멸 아이디얼 \\(I(X)\\)는?",
    "why": "\\(X\\)의 모든 점에서 0인 다항식들의 아이디얼이다.",
    "choices": [
      "\\(X\\)에서 상수인 모든 다항식",
      "\\(X\\) 전체에서 0인 다항식",
      "\\(X\\)의 어떤 점 하나에서만 0인 다항식"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.rotman-ama-s5-varieties.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "대수적으로 닫힌 체 \\(k\\)에서 아이디얼 \\(I\\subseteq k[x_1,\\ldots,x_n]\\)에 대해 강한 영점정리는 무엇을 주는가?",
    "why": "영점 집합의 소멸 아이디얼은 원래 아이디얼의 근기이다.",
    "choices": [
      "\\(I(V(I))=\\sqrt I\\)",
      "\\(I(V(I))=I\\) (항상)",
      "\\(I(V(I))=(0)\\) (항상)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.rotman-ama-s5-varieties.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "모든 아핀 대수집합은 기약이다.",
    "why": "\\(V(xy)\\subset\\mathbb C^2\\)는 서로 다른 두 좌표축의 합집합이므로 기약이 아니다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s5-groebner",[
  {
    "id": "ga01d.rotman-ama-s5-groebner.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "고정된 단항식 순서에서 비영 다항식의 선도 단항식은?",
    "why": "계수가 비영인 단항식 중 순서상 가장 큰 단항식이다.",
    "choices": [
      "차수가 가장 낮은 단항식",
      "비영 계수의 단항식 중 가장 큰 것",
      "계수가 수치상 가장 큰 항"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.rotman-ama-s5-groebner.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q[x,y]\\)의 사전식 순서 \\(x>y\\)에서 \\(f=2x^2+7xy^5+y^{10}\\)의 선도 단항식은?",
    "why": "사전식 순서는 먼저 \\(x\\)의 지수를 비교하므로 \\(x^2\\)가 가장 크다.",
    "choices": [
      "\\(x^2\\)",
      "\\(xy^5\\)",
      "\\(y^{10}\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.rotman-ama-s5-groebner.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(k[x,y]/(x^3,y^2,xy)\\)의 \\(k\\)-차원은?",
    "why": "주어진 단항식 아이디얼에 속하지 않는 표준 단항식은 \\(1,x,x^2,y\\)이다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("rotman-ama",5,[
  "ga01d.rotman-ama-s5-prime-ideals",
  "ga01d.rotman-ama-s5-varieties",
  "ga01d.rotman-ama-s5-groebner"
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s6-projective-injective",[
  {
    "id": "ga01d.rotman-ama-s6-projective-injective.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환 \\(R\\) 위 가군 \\(P\\)가 사영 가군이라는 조건을 들어올림 성질로 표현하면?",
    "why": "사영성은 전사 준동형을 통한 \\(P\\)에서 출발하는 사상의 들어올림을 보장한다.",
    "choices": [
      "모든 전사 \\(A\\to B\\)와 사상 \\(P\\to B\\)에 대해 \\(P\\to A\\)로 들어올릴 수 있다",
      "모든 단사 \\(A\\to B\\)에 대해 \\(A\\to P\\)가 \\(B\\to P\\)로 연장된다",
      "\\(P\\)에서 출발하는 모든 사상이 전사이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.rotman-ama-s6-projective-injective.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(P\\)가 사영 가군이고 \\(F\\to P\\)가 자유 가군에서 출발하는 전사 준동형이면 어떤 결론이 성립하는가?",
    "why": "항등사상 \\(P\\to P\\)를 들어올리면 전사의 오른쪽 역을 얻는다.",
    "choices": [
      "전사는 항상 동형이다",
      "\\(P\\)는 반드시 영가군이다",
      "\\(P\\)는 \\(F\\)의 직합인자와 동형이다"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.rotman-ama-s6-projective-injective.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "자유 \\(\\mathbb Z\\)-가군이라고 해서 단사(injective) 가군일 필요는 없다.",
    "why": "\\(2\\mathbb Z\\to\\mathbb Z\\), \\(2\\mapsto1\\)인 준동형은 \\(\\mathbb Z\\to\\mathbb Z\\)로 연장될 수 없다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s6-tensor-flatness",[
  {
    "id": "ga01d.rotman-ama-s6-tensor-flatness.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환 환 \\(R\\) 위 가군 \\(M\\)이 평탄 가군이라는 뜻은?",
    "why": "텐서 함자 \\(-\\otimes_R M\\)가 완전열을 완전열로 보낸다.",
    "choices": [
      "\\(-\\otimes_R M\\)가 완전 함자이다",
      "\\(-\\otimes_R M\\)가 모든 가군을 자유 가군으로 보낸다",
      "\\(M\\)이 반드시 유한 생성이다"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.rotman-ama-s6-tensor-flatness.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q\\)는 유한 생성 \\(\\mathbb Z\\)-가군이 아니지만 평탄 \\(\\mathbb Z\\)-가군이다.",
    "why": "유한 생성 원소들의 공통분모는 고정되므로 \\(\\mathbb Q\\)를 생성할 수 없다. 한편 \\(\\mathbb Q\\)는 국소화이며 국소화는 완전하다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "ga01d.rotman-ama-s6-tensor-flatness.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\((\\mathbb Z/18\\mathbb Z)\\otimes_{\\mathbb Z}(\\mathbb Z/24\\mathbb Z)\\)의 원소 수는?",
    "why": "두 순환 가군의 텐서곱은 위수가 \\(\\gcd(18,24)=6\\)인 순환 가군이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  }
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s6-categories-functors",[
  {
    "id": "ga01d.rotman-ama-s6-categories-functors.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "공변 함자 \\(F:\\mathcal C\\to\\mathcal D\\)가 합성에 대해 만족하는 성질은?",
    "why": "공변 함자는 합성의 순서를 보존한다.",
    "choices": [
      "\\(F(g\\circ f)=F(f)\\) (항상)",
      "\\(F(g\\circ f)=F(g)\\circ F(f)\\)",
      "\\(F(g\\circ f)=F(f)\\circ F(g)\\) (항상)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.rotman-ama-s6-categories-functors.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가군 범주에서 텐서곱과 Hom의 수반관계 중 옳은 것은? \\(R\\)은 가환 환이다.",
    "why": "쌍선형 사상을 텐서곱에서 출발하는 선형사상 또는 Hom으로 가는 선형사상으로 표현할 수 있다.",
    "choices": [
      "\\(\\operatorname{Hom}_R(A\\otimes_R B,C)\\cong\\operatorname{Hom}_R(A,\\operatorname{Hom}_R(B,C))\\)",
      "\\(\\operatorname{Hom}_R(A\\otimes_R B,C)\\cong A\\otimes_R B\\) (항상)",
      "\\(\\operatorname{Hom}_R(A\\otimes_R B,C)\\cong C\\) (항상)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.rotman-ama-s6-categories-functors.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_3\\) 위 차원이 각각 2와 3인 벡터공간 \\(U,V\\)에 대해 \\(\\operatorname{Hom}_{\\mathbb F_3}(U,V)\\)의 원소 수는?",
    "why": "선형사상의 행렬은 \\(3\\times2\\)이고 각 성분에 세 가지 선택이 있다.",
    "written": {
      "type": "integer",
      "expected": "729"
    }
  }
]);
MA.challenge.assignTopics("rotman-ama",6,[
  "ga01d.rotman-ama-s6-projective-injective",
  "ga01d.rotman-ama-s6-tensor-flatness",
  "ga01d.rotman-ama-s6-categories-functors"
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s9-simplicial-chains",[
  {
    "id": "ga01d.rotman-ama-s9-simplicial-chains.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "체 \\(k\\) 위 단체 호몰로지에서 \\(H_n\\)의 정의는? 경계사상을 \\(\\partial_n:C_n\\to C_{n-1}\\)로 둔다.",
    "why": "호몰로지는 순환들의 공간을 경계들의 공간으로 몫낸 것이다.",
    "choices": [
      "\\(\\ker\\partial_n/\\operatorname{im}\\partial_{n+1}\\)",
      "\\(C_n/\\ker\\partial_n\\)",
      "\\(\\operatorname{im}\\partial_n\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.rotman-ama-s9-simplicial-chains.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "단체 복합체의 경계사상에 대해 항상 성립하는 관계는?",
    "why": "두 번 경계를 취하면 각 여차원 2 면이 반대 부호로 두 번 나타나 상쇄된다.",
    "choices": [
      "\\(\\partial_n\\)은 항상 단사",
      "\\(\\partial_n\\)은 항상 전사",
      "\\(\\partial_n\\partial_{n+1}=0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.rotman-ama-s9-simplicial-chains.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "꼭짓점 5개, 변 7개를 가진 연결된 유한 단체 그래프를 1차원 단체 복합체로 본다. \\(\\mathbb Q\\) 계수의 첫 번째 베티 수는?",
    "why": "연결성 때문에 1차 경계의 계수는 \\(5-1=4\\)이고 2차 단체가 없다. 따라서 \\(7-4=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s9-derived-functors",[
  {
    "id": "ga01d.rotman-ama-s9-derived-functors.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "고정된 오른쪽 \\(R\\)-가군 \\(A\\)에 대해 \\(\\operatorname{Tor}^R_n(A,-)\\)는 어떤 함자의 왼쪽 유도 함자인가?",
    "why": "텐서 함자 \\(A\\otimes_R-\\)의 오른쪽 완전성을 유도 함자로 보완한다.",
    "choices": [
      "\\(\\operatorname{Hom}_R(-,A)\\)",
      "항등 함자",
      "\\(A\\otimes_R-\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.rotman-ama-s9-derived-functors.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "사영 왼쪽 \\(R\\)-가군 \\(P\\)에 대해 모든 왼쪽 \\(R\\)-가군 \\(N\\)과 \\(i>0\\)에 대해 \\(\\operatorname{Ext}_R^i(P,N)=0\\)이다.",
    "why": "\\(P\\)는 길이 0의 사영 분해를 가지므로 높은 차수의 Ext는 사라진다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "ga01d.rotman-ama-s9-derived-functors.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\operatorname{Tor}^{\\mathbb Z}_1(\\mathbb Z/15\\mathbb Z,\\mathbb Z/21\\mathbb Z)\\)의 원소 수를 구하라.",
    "why": "표준 자유 분해를 텐서하면 \\(\\mathbb Z/21\\mathbb Z\\)에서 15를 곱하는 사상의 핵을 얻는다. 그 크기는 \\(\\gcd(15,21)=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s9-extensions-cohomology",[
  {
    "id": "ga01d.rotman-ama-s9-extensions-cohomology.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "군의 짧은 완전열 \\(1\\to N\\to G\\xrightarrow{p}Q\\to1\\)이 분할된다는 뜻은?",
    "why": "몫사상 \\(p\\)의 오른쪽 역인 군 준동형이 존재해야 한다.",
    "choices": [
      "\\(N\\)이 반드시 자명하다",
      "군 준동형 \\(s:Q\\to G\\)가 존재해 \\(p\\circ s=\\operatorname{id}_Q\\)",
      "\\(p\\)가 집합 사상으로 전사가 아니다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.rotman-ama-s9-extensions-cohomology.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "짧은 완전열 \\(1\\to N\\to G\\to Q\\to1\\)이 분할될 때 \\(G\\)는 항상 어떤 형태인가?",
    "why": "분할 사상의 상으로 보충 부분군을 얻고 그 켤레 작용이 반직접곱을 정한다.",
    "choices": [
      "적절한 작용에 대한 반직접곱 \\(N\\rtimes Q\\)",
      "항상 직접곱 \\(N\\times Q\\)",
      "항상 자유곱 \\(N*Q\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ga01d.rotman-ama-s9-extensions-cohomology.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "아벨군의 모든 짧은 완전열은 분할된다.",
    "why": "\\(0\\to\\mathbb Z/2\\mathbb Z\\to\\mathbb Z/4\\mathbb Z\\to\\mathbb Z/2\\mathbb Z\\to0\\)의 가운데 군은 \\((\\mathbb Z/2\\mathbb Z)^2\\)와 동형이 아니므로 분할되지 않는다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.assignTopics("rotman-ama",9,[
  "ga01d.rotman-ama-s9-simplicial-chains",
  "ga01d.rotman-ama-s9-derived-functors",
  "ga01d.rotman-ama-s9-extensions-cohomology"
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s10-localization",[
  {
    "id": "ga01d.rotman-ama-s10-localization.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "가환 환 \\(R\\)의 소 아이디얼 \\(\\mathfrak p\\)에서 국소화한 환 \\(R_{\\mathfrak p}\\)는 어떤 원소들을 가역화하는가?",
    "why": "국소화에 쓰이는 곱셈적 집합은 소 아이디얼의 여집합이다.",
    "choices": [
      "\\(\\mathfrak p\\)의 모든 원소",
      "오직 영원소",
      "\\(R\\setminus\\mathfrak p\\)의 모든 원소"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.rotman-ama-s10-localization.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "가환 환 \\(R\\)에서 \\(R_{\\mathfrak p}\\)의 유일한 극대 아이디얼은?",
    "why": "분자에 \\(\\mathfrak p\\)의 원소를 갖는 분수들이 유일한 극대 아이디얼을 이룬다.",
    "choices": [
      "항상 \\((0)\\)",
      "\\(\\mathfrak pR_{\\mathfrak p}\\)",
      "\\(R_{\\mathfrak p}\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.rotman-ama-s10-localization.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(S=\\mathbb Z\\setminus(7)\\)일 때 \\(S^{-1}\\mathbb Z/(49)S^{-1}\\mathbb Z\\)의 원소 수는?",
    "why": "7의 배수가 아닌 원소는 이미 \\(\\mathbb Z/49\\mathbb Z\\)에서 단원이므로 국소화로 원소가 달라지지 않는다.",
    "written": {
      "type": "integer",
      "expected": "49"
    }
  }
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s10-dedekind-integrality",[
  {
    "id": "ga01d.rotman-ama-s10-dedekind-integrality.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "환 확장 \\(R\\subseteq S\\)에서 \\(s\\in S\\)가 \\(R\\) 위 정수적(integral)이라는 뜻은?",
    "why": "\\(R\\) 계수의 일계수 다항식을 만족해야 한다.",
    "choices": [
      "반드시 \\(R\\)의 단원이다",
      "\\(R[x]\\)의 일계수 다항식의 근이다",
      "임의의 비영 다항식의 근이면 충분하다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.rotman-ama-s10-dedekind-integrality.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "데데킨트 정역의 모든 비영 진 아이디얼은 비영 소 아이디얼의 곱으로 순서를 제외하고 유일하게 분해된다.",
    "why": "이는 데데킨트 정역의 아이디얼 인수분해 정리이다. 개별 소 아이디얼이 주 아이디얼일 필요는 없다.",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0,
    "binary": true
  },
  {
    "id": "ga01d.rotman-ama-s10-dedekind-integrality.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Q\\) 위 대수적인 모든 유리수는 \\(\\mathbb Z\\) 위 정수적이다.",
    "why": "예를 들어 \\(1/2\\)는 유리수이지만 정수 계수의 일계수 다항식의 근이 될 수 없다 (유리근 정리).",
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1,
    "binary": true
  }
]);
MA.challenge.registerTopic("ga01d.rotman-ama-s10-regular-local",[
  {
    "id": "ga01d.rotman-ama-s10-regular-local.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "뇌터 국소환 \\((R,\\mathfrak m,k)\\)이 정칙 국소환인 조건은?",
    "why": "극대 아이디얼의 최소 생성원 수 \\(\\dim_k\\mathfrak m/\\mathfrak m^2\\)가 크룰 차원과 같아야 한다.",
    "choices": [
      "\\(\\mathfrak m^2=0\\) (항상)",
      "\\(R\\)의 모든 아이디얼이 극대이다",
      "\\(\\dim_k(\\mathfrak m/\\mathfrak m^2)=\\dim R\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ga01d.rotman-ama-s10-regular-local.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 \\(k\\) 위 다항식환 \\(k[x_1,\\ldots,x_d]\\)의 극대 아이디얼 \\(\\mathfrak m=(x_1,\\ldots,x_d)\\)에서 국소화한 환의 성질은?",
    "why": "이 국소환의 크룰 차원과 극대 아이디얼의 최소 생성원 수가 모두 \\(d\\)이다.",
    "choices": [
      "\\(d>0\\)이면 정칙이 아니다",
      "차원 \\(d\\)의 정칙 국소환이다",
      "항상 차원 0인 체이다"
    ],
    "answerIndex": 1
  },
  {
    "id": "ga01d.rotman-ama-s10-regular-local.q03",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(R=(k[x,y]/(x^2,y^2))_{(x,y)}\\)에서 \\(\\mathfrak m\\)을 극대 아이디얼이라 할 때 \\(\\dim_k(\\mathfrak m/\\mathfrak m^2)-\\dim R\\)을 구하라.",
    "why": "\\(x,y\\)의 잉여류가 \\(\\mathfrak m/\\mathfrak m^2\\)의 기저이며 모든 소 아이디얼은 \\(x,y\\)를 포함하므로 크룰 차원은 0이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("rotman-ama",10,[
  "ga01d.rotman-ama-s10-localization",
  "ga01d.rotman-ama-s10-dedekind-integrality",
  "ga01d.rotman-ama-s10-regular-local"
]);
MA.challenge.registerKinds({
  "ga01c.fraleigh-s56-radicals.q01": "definition",
  "ga01c.fraleigh-s56-radicals.q02": "theorem",
  "ga01c.fraleigh-s56-radicals.q03": "counterexample",
  "ga01c.fraleigh-s56-solvable-groups.q01": "definition",
  "ga01c.fraleigh-s56-solvable-groups.q02": "calculation",
  "ga01c.fraleigh-s56-solvable-groups.q03": "theorem",
  "ga01c.fraleigh-s56-quintic-obstruction.q01": "definition",
  "ga01c.fraleigh-s56-quintic-obstruction.q02": "calculation",
  "ga01c.fraleigh-s56-quintic-obstruction.q03": "theorem",
  "ga01c.grillet-s2-sylow.q01": "definition",
  "ga01c.grillet-s2-sylow.q02": "calculation",
  "ga01c.grillet-s2-sylow.q03": "theorem",
  "ga01c.grillet-s2-series.q01": "definition",
  "ga01c.grillet-s2-series.q02": "theorem",
  "ga01c.grillet-s2-series.q03": "counterexample",
  "ga01c.grillet-s2-products.q01": "definition",
  "ga01c.grillet-s2-products.q02": "calculation",
  "ga01c.grillet-s2-products.q03": "theorem",
  "ga01c.grillet-s6-ordered-fields.q01": "definition",
  "ga01c.grillet-s6-ordered-fields.q02": "theorem",
  "ga01c.grillet-s6-ordered-fields.q03": "counterexample",
  "ga01c.grillet-s6-valuations.q01": "definition",
  "ga01c.grillet-s6-valuations.q02": "calculation",
  "ga01c.grillet-s6-valuations.q03": "theorem",
  "ga01c.grillet-s6-real-closure.q01": "definition",
  "ga01c.grillet-s6-real-closure.q02": "calculation",
  "ga01c.grillet-s6-real-closure.q03": "theorem",
  "ga01c.grillet-s7-localization.q01": "definition",
  "ga01c.grillet-s7-localization.q02": "theorem",
  "ga01c.grillet-s7-localization.q03": "calculation",
  "ga01c.grillet-s7-integrality.q01": "definition",
  "ga01c.grillet-s7-integrality.q02": "theorem",
  "ga01c.grillet-s7-integrality.q03": "counterexample",
  "ga01c.grillet-s7-noetherian.q01": "definition",
  "ga01c.grillet-s7-noetherian.q02": "calculation",
  "ga01c.grillet-s7-noetherian.q03": "theorem",
  "ga01c.grillet-s11-direct-limits.q01": "definition",
  "ga01c.grillet-s11-direct-limits.q02": "theorem",
  "ga01c.grillet-s11-direct-limits.q03": "calculation",
  "ga01c.grillet-s11-tensor.q01": "definition",
  "ga01c.grillet-s11-tensor.q02": "calculation",
  "ga01c.grillet-s11-tensor.q03": "counterexample",
  "ga01c.grillet-s11-hom.q01": "definition",
  "ga01c.grillet-s11-hom.q02": "theorem",
  "ga01c.grillet-s11-hom.q03": "theorem",
  "ga01c.grillet-s13-algebra-structure.q01": "definition",
  "ga01c.grillet-s13-algebra-structure.q02": "theorem",
  "ga01c.grillet-s13-algebra-structure.q03": "counterexample",
  "ga01c.grillet-s13-tensor-algebra.q01": "definition",
  "ga01c.grillet-s13-tensor-algebra.q02": "calculation",
  "ga01c.grillet-s13-tensor-algebra.q03": "theorem",
  "ga01c.grillet-s13-algebra-products.q01": "definition",
  "ga01c.grillet-s13-algebra-products.q02": "calculation",
  "ga01c.grillet-s13-algebra-products.q03": "theorem",
  "ga01c.grillet-s14-order.q01": "definition",
  "ga01c.grillet-s14-order.q02": "calculation",
  "ga01c.grillet-s14-order.q03": "counterexample",
  "ga01c.grillet-s14-distributivity.q01": "definition",
  "ga01c.grillet-s14-distributivity.q02": "theorem",
  "ga01c.grillet-s14-distributivity.q03": "theorem",
  "ga01c.grillet-s14-boolean.q01": "definition",
  "ga01c.grillet-s14-boolean.q02": "calculation",
  "ga01c.grillet-s14-boolean.q03": "theorem",
  "ga01c.grillet-s15-signature.q01": "definition",
  "ga01c.grillet-s15-signature.q02": "calculation",
  "ga01c.grillet-s15-signature.q03": "counterexample",
  "ga01c.grillet-s15-congruences.q01": "definition",
  "ga01c.grillet-s15-congruences.q02": "theorem",
  "ga01c.grillet-s15-congruences.q03": "calculation",
  "ga01c.grillet-s15-varieties.q01": "definition",
  "ga01c.grillet-s15-varieties.q02": "theorem",
  "ga01c.grillet-s15-varieties.q03": "theorem",
  "ga01c.hunger-s2-abelian-structure.q01": "definition",
  "ga01c.hunger-s2-abelian-structure.q02": "calculation",
  "ga01c.hunger-s2-abelian-structure.q03": "theorem",
  "ga01c.hunger-s2-group-actions.q01": "definition",
  "ga01c.hunger-s2-group-actions.q02": "calculation",
  "ga01c.hunger-s2-group-actions.q03": "theorem",
  "ga01c.hunger-s2-nilpotence-series.q01": "definition",
  "ga01c.hunger-s2-nilpotence-series.q02": "counterexample",
  "ga01c.hunger-s2-nilpotence-series.q03": "theorem",
  "ga01c.hunger-s8-chain-conditions.q01": "definition",
  "ga01c.hunger-s8-chain-conditions.q02": "theorem",
  "ga01c.hunger-s8-chain-conditions.q03": "calculation",
  "ga01c.hunger-s8-primary.q01": "definition",
  "ga01c.hunger-s8-primary.q02": "theorem",
  "ga01c.hunger-s8-primary.q03": "counterexample",
  "ga01c.hunger-s8-dedekind.q01": "definition",
  "ga01c.hunger-s8-dedekind.q02": "calculation",
  "ga01c.hunger-s8-dedekind.q03": "theorem",
  "ga01c.hunger-s9-simple-rings.q01": "definition",
  "ga01c.hunger-s9-simple-rings.q02": "theorem",
  "ga01c.hunger-s9-simple-rings.q03": "counterexample",
  "ga01c.hunger-s9-radical.q01": "definition",
  "ga01c.hunger-s9-radical.q02": "calculation",
  "ga01c.hunger-s9-radical.q03": "theorem",
  "ga01c.hunger-s9-semisimple.q01": "definition",
  "ga01c.hunger-s9-semisimple.q02": "calculation",
  "ga01c.hunger-s9-semisimple.q03": "theorem",
  "ga01c.lang-s7-integral-extensions.q01": "definition",
  "ga01c.lang-s7-integral-extensions.q02": "theorem",
  "ga01c.lang-s7-integral-extensions.q03": "counterexample",
  "ga01c.lang-s7-prime-extensions.q01": "definition",
  "ga01c.lang-s7-prime-extensions.q02": "calculation",
  "ga01c.lang-s7-prime-extensions.q03": "theorem",
  "ga01c.lang-s7-integral-galois.q01": "definition",
  "ga01c.lang-s7-integral-galois.q02": "calculation",
  "ga01c.lang-s7-integral-galois.q03": "theorem",
  "ga01c.lang-s8-transcendence.q01": "definition",
  "ga01c.lang-s8-transcendence.q02": "calculation",
  "ga01c.lang-s8-transcendence.q03": "counterexample",
  "ga01c.lang-s8-normalization.q01": "definition",
  "ga01c.lang-s8-normalization.q02": "theorem",
  "ga01c.lang-s8-normalization.q03": "theorem",
  "ga01c.lang-s8-derivations.q01": "definition",
  "ga01c.lang-s8-derivations.q02": "calculation",
  "ga01c.lang-s8-derivations.q03": "theorem",
  "ga01c.lang-s9-nullstellensatz.q01": "definition",
  "ga01c.lang-s9-nullstellensatz.q02": "theorem",
  "ga01c.lang-s9-nullstellensatz.q03": "counterexample",
  "ga01c.lang-s9-affine-spaces.q01": "definition",
  "ga01c.lang-s9-affine-spaces.q02": "calculation",
  "ga01c.lang-s9-affine-spaces.q03": "theorem",
  "ga01c.lang-s9-spec.q01": "definition",
  "ga01c.lang-s9-spec.q02": "calculation",
  "ga01c.lang-s9-spec.q03": "theorem",
  "ga01d.lang-s10-chain-conditions.q01": "definition",
  "ga01d.lang-s10-chain-conditions.q02": "theorem",
  "ga01d.lang-s10-chain-conditions.q03": "calculation",
  "ga01d.lang-s10-associated-primary.q01": "definition",
  "ga01d.lang-s10-associated-primary.q02": "application",
  "ga01d.lang-s10-associated-primary.q03": "calculation",
  "ga01d.lang-s10-nakayama.q01": "definition",
  "ga01d.lang-s10-nakayama.q02": "application",
  "ga01d.lang-s10-nakayama.q03": "counterexample",
  "ga01d.lang-s11-ordered-fields.q01": "definition",
  "ga01d.lang-s11-ordered-fields.q02": "application",
  "ga01d.lang-s11-ordered-fields.q03": "calculation",
  "ga01d.lang-s11-formal-reality.q01": "definition",
  "ga01d.lang-s11-formal-reality.q02": "theorem",
  "ga01d.lang-s11-formal-reality.q03": "counterexample",
  "ga01d.lang-s11-real-closed.q01": "definition",
  "ga01d.lang-s11-real-closed.q02": "theorem",
  "ga01d.lang-s11-real-closed.q03": "calculation",
  "ga01d.lang-s12-absolute-value-axioms.q01": "definition",
  "ga01d.lang-s12-absolute-value-axioms.q02": "theorem",
  "ga01d.lang-s12-absolute-value-axioms.q03": "calculation",
  "ga01d.lang-s12-valuations.q01": "definition",
  "ga01d.lang-s12-valuations.q02": "application",
  "ga01d.lang-s12-valuations.q03": "calculation",
  "ga01d.lang-s12-completion.q01": "definition",
  "ga01d.lang-s12-completion.q02": "theorem",
  "ga01d.lang-s12-completion.q03": "counterexample",
  "ga01d.lang-s14-polynomial-action.q01": "calculation",
  "ga01d.lang-s14-polynomial-action.q02": "application",
  "ga01d.lang-s14-polynomial-action.q03": "calculation",
  "ga01d.lang-s14-primary-decomposition.q01": "definition",
  "ga01d.lang-s14-primary-decomposition.q02": "theorem",
  "ga01d.lang-s14-primary-decomposition.q03": "calculation",
  "ga01d.lang-s14-characteristic-polynomial.q01": "definition",
  "ga01d.lang-s14-characteristic-polynomial.q02": "theorem",
  "ga01d.lang-s14-characteristic-polynomial.q03": "counterexample",
  "ga01d.lang-s15-orthogonal-sums.q01": "calculation",
  "ga01d.lang-s15-orthogonal-sums.q02": "theorem",
  "ga01d.lang-s15-orthogonal-sums.q03": "calculation",
  "ga01d.lang-s15-ordered-forms.q01": "definition",
  "ga01d.lang-s15-ordered-forms.q02": "application",
  "ga01d.lang-s15-ordered-forms.q03": "counterexample",
  "ga01d.lang-s15-alternating-pfaffian.q01": "definition",
  "ga01d.lang-s15-alternating-pfaffian.q02": "theorem",
  "ga01d.lang-s15-alternating-pfaffian.q03": "calculation",
  "ga01d.lang-s19-exterior-algebra.q01": "definition",
  "ga01d.lang-s19-exterior-algebra.q02": "theorem",
  "ga01d.lang-s19-exterior-algebra.q03": "calculation",
  "ga01d.lang-s19-fitting-ideals.q01": "definition",
  "ga01d.lang-s19-fitting-ideals.q02": "application",
  "ga01d.lang-s19-fitting-ideals.q03": "calculation",
  "ga01d.lang-s19-differentials.q01": "definition",
  "ga01d.lang-s19-differentials.q02": "theorem",
  "ga01d.lang-s19-differentials.q03": "theorem",
  "ga01d.lang-s21-free-resolutions.q01": "definition",
  "ga01d.lang-s21-free-resolutions.q02": "application",
  "ga01d.lang-s21-free-resolutions.q03": "calculation",
  "ga01d.lang-s21-unimodular-vectors.q01": "definition",
  "ga01d.lang-s21-unimodular-vectors.q02": "application",
  "ga01d.lang-s21-unimodular-vectors.q03": "counterexample",
  "ga01d.lang-s21-koszul-complex.q01": "definition",
  "ga01d.lang-s21-koszul-complex.q02": "theorem",
  "ga01d.lang-s21-koszul-complex.q03": "calculation",
  "ga01d.rotman-ama-s1-permutations.q01": "definition",
  "ga01d.rotman-ama-s1-permutations.q02": "application",
  "ga01d.rotman-ama-s1-permutations.q03": "calculation",
  "ga01d.rotman-ama-s1-quotients.q01": "definition",
  "ga01d.rotman-ama-s1-quotients.q02": "theorem",
  "ga01d.rotman-ama-s1-quotients.q03": "counterexample",
  "ga01d.rotman-ama-s1-group-actions.q01": "definition",
  "ga01d.rotman-ama-s1-group-actions.q02": "theorem",
  "ga01d.rotman-ama-s1-group-actions.q03": "calculation",
  "ga01d.rotman-ama-s2-polynomials-division.q01": "calculation",
  "ga01d.rotman-ama-s2-polynomials-division.q02": "theorem",
  "ga01d.rotman-ama-s2-polynomials-division.q03": "calculation",
  "ga01d.rotman-ama-s2-euclidean-pid.q01": "definition",
  "ga01d.rotman-ama-s2-euclidean-pid.q02": "application",
  "ga01d.rotman-ama-s2-euclidean-pid.q03": "counterexample",
  "ga01d.rotman-ama-s2-finite-quotients.q01": "definition",
  "ga01d.rotman-ama-s2-finite-quotients.q02": "theorem",
  "ga01d.rotman-ama-s2-finite-quotients.q03": "calculation",
  "ga01d.rotman-ama-s4-abelian-decomposition.q01": "calculation",
  "ga01d.rotman-ama-s4-abelian-decomposition.q02": "application",
  "ga01d.rotman-ama-s4-abelian-decomposition.q03": "calculation",
  "ga01d.rotman-ama-s4-sylow-solvability.q01": "definition",
  "ga01d.rotman-ama-s4-sylow-solvability.q02": "theorem",
  "ga01d.rotman-ama-s4-sylow-solvability.q03": "calculation",
  "ga01d.rotman-ama-s4-free-presentations.q01": "definition",
  "ga01d.rotman-ama-s4-free-presentations.q02": "theorem",
  "ga01d.rotman-ama-s4-free-presentations.q03": "counterexample",
  "ga01d.rotman-ama-s5-prime-ideals.q01": "definition",
  "ga01d.rotman-ama-s5-prime-ideals.q02": "application",
  "ga01d.rotman-ama-s5-prime-ideals.q03": "calculation",
  "ga01d.rotman-ama-s5-varieties.q01": "definition",
  "ga01d.rotman-ama-s5-varieties.q02": "theorem",
  "ga01d.rotman-ama-s5-varieties.q03": "counterexample",
  "ga01d.rotman-ama-s5-groebner.q01": "definition",
  "ga01d.rotman-ama-s5-groebner.q02": "application",
  "ga01d.rotman-ama-s5-groebner.q03": "calculation",
  "ga01d.rotman-ama-s6-projective-injective.q01": "definition",
  "ga01d.rotman-ama-s6-projective-injective.q02": "theorem",
  "ga01d.rotman-ama-s6-projective-injective.q03": "counterexample",
  "ga01d.rotman-ama-s6-tensor-flatness.q01": "definition",
  "ga01d.rotman-ama-s6-tensor-flatness.q02": "theorem",
  "ga01d.rotman-ama-s6-tensor-flatness.q03": "calculation",
  "ga01d.rotman-ama-s6-categories-functors.q01": "definition",
  "ga01d.rotman-ama-s6-categories-functors.q02": "theorem",
  "ga01d.rotman-ama-s6-categories-functors.q03": "calculation",
  "ga01d.rotman-ama-s9-simplicial-chains.q01": "definition",
  "ga01d.rotman-ama-s9-simplicial-chains.q02": "theorem",
  "ga01d.rotman-ama-s9-simplicial-chains.q03": "calculation",
  "ga01d.rotman-ama-s9-derived-functors.q01": "definition",
  "ga01d.rotman-ama-s9-derived-functors.q02": "theorem",
  "ga01d.rotman-ama-s9-derived-functors.q03": "calculation",
  "ga01d.rotman-ama-s9-extensions-cohomology.q01": "definition",
  "ga01d.rotman-ama-s9-extensions-cohomology.q02": "application",
  "ga01d.rotman-ama-s9-extensions-cohomology.q03": "counterexample",
  "ga01d.rotman-ama-s10-localization.q01": "definition",
  "ga01d.rotman-ama-s10-localization.q02": "theorem",
  "ga01d.rotman-ama-s10-localization.q03": "calculation",
  "ga01d.rotman-ama-s10-dedekind-integrality.q01": "definition",
  "ga01d.rotman-ama-s10-dedekind-integrality.q02": "theorem",
  "ga01d.rotman-ama-s10-dedekind-integrality.q03": "counterexample",
  "ga01d.rotman-ama-s10-regular-local.q01": "definition",
  "ga01d.rotman-ama-s10-regular-local.q02": "theorem",
  "ga01d.rotman-ama-s10-regular-local.q03": "calculation"
});

// The coastal pass ran while these stages were unassigned. Apply only its
// existing anchors for the stages just created, without changing other banks.
const coastal = MA.coast?.fields.get("general-algebra");
if (coastal) {
  for (const key of ["fraleigh/56", "grillet/2", "grillet/6", "grillet/7", "grillet/11", "grillet/13", "grillet/14", "grillet/15", "hunger/2", "hunger/8", "hunger/9", "lang/7", "lang/8", "lang/9", "lang/10", "lang/11", "lang/12", "lang/14", "lang/15", "lang/19", "lang/21", "rotman-ama/1", "rotman-ama/2", "rotman-ama/4", "rotman-ama/5", "rotman-ama/6", "rotman-ama/9", "rotman-ama/10"]) {
    const [book, stage] = key.split('/');
    const n = Number(stage);
    const current = new Set(MA.challenge.chapterTopics(book,n));
    const topics = [...coastal.anchors].filter(([topic, stages]) => stages.includes(key) && !current.has(topic)).map(([topic]) => topic);
    if (topics.length) MA.challenge.supplement(book,n,topics);
  }
}
})();
