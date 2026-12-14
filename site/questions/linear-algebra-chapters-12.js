// Original bilingual chapter battles for roman-ala.
'use strict';
MA.challenge.registerTopic("la12.roman.ch05",[
  {
    "id": "la12.roman.ch05.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z^3\\)의 표준기저에서 첫 두 벡터의 생성 가군을 나눈 몫은?",
    "why": "세 번째 좌표 사상의 핵이 해당 가군이다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "la12.roman.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "Noether 가군 \\(M\\)의 부분가군 \\(N\\)에 대해 반드시 성립하는 것은?",
    "why": "부분가군과 몫가군 모두 오름 사슬 조건을 상속한다.",
    "choices": [
      "N은 자유이다.",
      "몫은 자유이다.",
      "N과 몫 모두 Noether이다.",
      "N은 직합인자이다."
    ],
    "answerIndex": 2
  },
  {
    "id": "la12.roman.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=\\mathbb Z/4\\mathbb Z\\)에서 자유 가군 \\(R\\)의 부분가군 \\(2R\\)에 대한 설명은?",
    "why": "원소가 두 개이므로 자유 가군의 가능한 크기인 4의 거듭제곱이 아니다.",
    "choices": [
      "순환이지만 자유가 아니다.",
      "자유 계수 1이다.",
      "영가군이다.",
      "유한생성되지 않는다."
    ],
    "answerIndex": 0
  },
  {
    "id": "la12.roman.ch05.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위의 \\(R=k[x,y]\\)에서 이상 \\(I=(x,y)\\)에 대한 옳은 설명은?",
    "why": "Hilbert 기저 정리에 의해 Noether이다. 분수체 위 계수는 1이지만, x와 y의 공약수는 단원뿐이고 I는 진이상이므로 주이상이 아니다. 따라서 자유가 아니다.",
    "choices": [
      "자유 계수 2이다.",
      "Noether가 아니다.",
      "자유 계수 1이다.",
      "Noether이고 계수 1이지만 자유가 아니다."
    ],
    "answerIndex": 3
  },
  {
    "id": "la12.roman.ch05.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정확열 \\(0\\to A\\to B\\to C\\to0\\)에서 A는 Noether이고 C는 유한 계수 자유 가군이다. 환에 추가 가정이 없을 때 반드시 성립하는 것은?",
    "why": "자유 가군의 기저를 들어 올려 분할한다. 그러나 환 자체가 Noether일 필요는 없어 B의 Noether성은 보장되지 않는다. 예를 들어 A=0, C=R인 비Noether 환을 택한다.",
    "choices": [
      "B는 반드시 Noether이다.",
      "정확열은 분할된다.",
      "A는 반드시 자유이다.",
      "B는 반드시 자유이다."
    ],
    "answerIndex": 1
  },
  {
    "id": "la12.roman.ch05.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z^4\\)에서 \\(e_1+e_2,e_3\\)가 생성하는 부분가군의 자유 계수를 구하라. 답은 정수로 입력하라.",
    "why": "두 벡터는 정수 선형독립이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "la12.roman.ch05.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb F_2\\) 위에서 \\(\\mathbb F_2^3\\)의 모든 부분가군 중 차원 1인 것의 수를 구하라. 답은 정수로 입력하라.",
    "why": "각 비영벡터가 서로 다른 직선을 생성하므로 8-1=7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  },
  {
    "id": "la12.roman.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\)에 대해 \\(R=k[x,y]\\), \\(M=R/(x,y)^4\\)이다. M의 엄격한 부분가군 사슬에서 가능한 최대 엄격 포함 횟수를 구하라. 답은 정수로 입력하라.",
    "why": "차수 0부터 3까지 단항식 수는 1+2+3+4=10이다. 모든 부분가군은 k-부분공간이므로 상한은 10이다. 높은 차수부터 단항식을 하나씩 추가하면 x,y 곱에 닫힌 사슬을 얻어 상한을 달성한다.",
    "written": {
      "type": "integer",
      "expected": "10"
    }
  },
  {
    "id": "la12.roman.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "가환 단위원 환 \\(R\\)에서 모든 유한생성 가군이 Noether라고 하자. 자유 가군 \\(F\\)의 모든 순환 부분가군이 Noether이면 F도 Noether이다.",
    "why": "거짓. 체 위 가산 무한 계수 자유 가군의 순환 부분가군은 차원 0 또는 1이지만, 처음 n개 기저벡터의 생성 가군들은 안정되지 않는 오름 사슬을 이룬다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("roman-ala",5,["la12.roman.ch05"]);
MA.challenge.registerTopic("la12.roman.ch06",[
  {
    "id": "la12.roman.ch06.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "\\(\\mathbb Z/12\\mathbb Z\\)의 4로 소멸하는 원소들의 부분가군은 어느 것과 동형인가?",
    "why": "3의 배수인 네 원소로 구성된 순환군이다.",
    "choices": [
      "\\(\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Z/3\\mathbb Z\\)",
      "\\(\\mathbb Z/4\\mathbb Z\\)",
      "\\(\\mathbb Z/12\\mathbb Z\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "la12.roman.ch06.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Z/4\\mathbb Z\\oplus\\mathbb Z/9\\mathbb Z\\)의 불변인자 분해는?",
    "why": "4와 9가 서로소이므로 중국인의 나머지 정리를 적용한다.",
    "choices": [
      "\\(\\mathbb Z/36\\mathbb Z\\)",
      "\\(\\mathbb Z/6\\mathbb Z\\oplus\\mathbb Z/6\\mathbb Z\\)",
      "\\(\\mathbb Z/18\\mathbb Z\\oplus\\mathbb Z/2\\mathbb Z\\)",
      "\\(\\mathbb Z/13\\mathbb Z\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "la12.roman.ch06.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(R=k[t]\\)에서 \\(M=R/(t(t-1)^2)\\)라 하자. \\(t\\)의 어떤 양의 거듭제곱에 의해 소멸되는 부분가군의 동형 유형은?",
    "why": "중국인의 나머지 정리로 \\(M\\cong R/(t)\\oplus R/((t-1)^2)\\)이다. 둘째 인자에서 \\(t\\)는 가역이므로 첫째 인자만 해당한다.",
    "choices": [
      "\\(R/((t-1)^2)\\)",
      "\\(R/(t)\\)",
      "\\(R/(t^2)\\)",
      "\\(M\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "la12.roman.ch06.q04",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=\\mathbb Z/8\\mathbb Z\\oplus\\mathbb Z/12\\mathbb Z\\oplus\\mathbb Z/18\\mathbb Z\\)의 비자명한 불변인자들은?",
    "why": "2-일차 인자는 2,4,8이고 3-일차 인자는 3,9이다. 오른쪽 정렬하여 곱하면 2,12,72이다.",
    "choices": [
      "4,6,72",
      "2,24,36",
      "6,12,24",
      "2,12,72"
    ],
    "answerIndex": 3
  },
  {
    "id": "la12.roman.ch06.q05",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=\\mathbb Z\\oplus\\mathbb Z/12\\mathbb Z\\)에서 \\((6,\\overline4)\\)가 생성하는 부분가군을 나눈 몫의 불변인자는?",
    "why": "관계행렬의 열은 (6,4), (0,12)이다. 원소 최대공약수는 2, 행렬식 절댓값은 72이므로 불변인자는 2,36이다.",
    "choices": [
      "2,36",
      "6,12",
      "72",
      "4,18"
    ],
    "answerIndex": 0
  },
  {
    "id": "la12.roman.ch06.q06",
    "language": "ko",
    "difficulty": 1,
    "prompt": "아벨군 \\(\\mathbb Z/6\\oplus\\mathbb Z/10\\oplus\\mathbb Z/15\\)의 최소 생성원 수는? 답은 정수로 입력하라.",
    "why": "2, 3, 5-일차 성분이 각각 같은 소수 위수의 순환군 두 개로 이루어진다. 서로소인 인자들을 합치면 불변인자가 \\(30,30\\)이므로 생성원 두 개가 필요하다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "la12.roman.ch06.q07",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(\\mathbb Q[t]\\)-가군 \\(\\mathbb Q[t]/(t^3(t-1)^2)\\)의 유리수 벡터공간 차원을 구하라. 답은 정수로 입력하라.",
    "why": "나눗셈 알고리즘에 의해 차수 5 미만의 나머지가 유일하다.",
    "written": {
      "type": "integer",
      "expected": "5"
    }
  },
  {
    "id": "la12.roman.ch06.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(M=\\mathbb Z/4\\mathbb Z\\oplus\\mathbb Z/8\\mathbb Z\\)에서 위수가 정확히 4인 순환 부분가군의 수를 구하라. 답은 정수로 입력하라.",
    "why": "4로 소멸하는 원소는 16개, 2로 소멸하는 원소는 4개이다. 차이 12를 각 위수 4 순환군의 생성원 수 2로 나누면 6이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "la12.roman.ch06.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "PID 위 유한생성 자유 가군 \\(F\\)의 부분가군 \\(N\\)에 대해 \\(N\\)과 \\(F/N\\)의 자유 계수(분수체 위 차원)의 합이 F의 계수와 같으면 N은 직합인자이다.",
    "why": "거짓. \\(2\\mathbb Z\\subset\\mathbb Z\\)의 몫은 비영 꼬임 가군이다. 분할되면 이 몫이 무꼬임 가군의 부분가군이어야 하므로 모순이다. 이 반례에서 계수는 각각 1, 0, 1이므로 계수 조건도 만족한다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  }
]);
MA.challenge.assignTopics("roman-ala",6,["la12.roman.ch06"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "la12.roman.ch05.q01",
  "la12.roman.ch05.q02",
  "la12.roman.ch05.q03",
  "la12.roman.ch05.q04",
  "la12.roman.ch05.q05",
  "la12.roman.ch05.q06",
  "la12.roman.ch05.q07",
  "la12.roman.ch05.q08",
  "la12.roman.ch05.q09",
  "la12.roman.ch06.q01",
  "la12.roman.ch06.q02",
  "la12.roman.ch06.q03",
  "la12.roman.ch06.q04",
  "la12.roman.ch06.q05",
  "la12.roman.ch06.q06",
  "la12.roman.ch06.q07",
  "la12.roman.ch06.q08",
  "la12.roman.ch06.q09"
] });
