// Original algebra, geometry, number theory and logic questions.
'use strict';
(()=>{
const banks={
  "ex.action": [
    {
      "id": "ex.action.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "군 G가 집합 X에 작용할 때 x의 stabilizer는?",
      "why": "고정하는 군 원소들의 부분군이다.",
      "choices": [
        "{g:g·x=x}",
        "{g:g·x≠x}",
        "X 전체"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.action.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "위수 60인 군의 작용에서 stabilizer 위수가 5인 점의 orbit 크기는?",
      "why": "orbit-stabilizer로 60/5이다.",
      "written": {
        "type": "integer",
        "expected": "12"
      }
    },
    {
      "id": "ex.action.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "S₄가 네 점에 자연스럽게 작용할 때 한 점 stabilizer의 위수는?",
      "why": "나머지 세 점을 임의로 순열시킨다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "ex.action.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "D₈(위수 8)이 정사각형 꼭짓점에 작용할 때 한 점 stabilizer의 위수는?",
      "why": "transitive orbit 크기는 4이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ex.action.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "유한군의 regular left action에서 각 점 stabilizer는?",
      "why": "gx=x에서 g=e이다.",
      "choices": [
        "자명군",
        "군 전체",
        "중심"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.action.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "유한군 G가 유한 집합 X에 작용할 때 궤도의 수는?",
      "why": "Burnside 보조정리이다.",
      "choices": [
        "(1/|G|)Σ_g |Fix(g)|",
        "Σ_g |Fix(g)|",
        "|X|/|G| 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.action.q07",
      "difficulty": 3,
      "language": "ko",
      "prompt": "C₃가 길이 3의 이진 문자열을 순환 이동시킬 때 orbit 수는?",
      "why": "항등원의 고정점 8개와 두 회전의 고정점 2개씩을 평균한다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ex.action.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "작용이 faithful하다는 것은?",
      "why": "모든 점을 고정하는 원소가 항등원뿐이다.",
      "choices": [
        "작용의 kernel이 자명",
        "모든 orbit가 한 점",
        "작용이 항상 free"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.action.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "conjugation action의 원소 g의 stabilizer는?",
      "why": "g와 교환하는 원소들의 집합이다.",
      "choices": [
        "C_G(g)",
        "Z(G) 항상",
        "⟨g⟩ 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.action.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "transitive G-set X에서 한 점 stabilizer H를 택하면 X는?",
      "why": "coset을 g·x로 보내는 사상을 사용한다.",
      "choices": [
        "G/H와 equivariantly 동형",
        "항상 G와 동형",
        "항상 quotient group과 동형"
      ],
      "answerIndex": 0
    }
  ],
  "ex.sylow": [
    {
      "id": "ex.sylow.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Sylow p-부분군의 위수는 무엇인가?",
      "why": "p-primary part이다.",
      "choices": [
        "|G|를 나누는 최대 p의 거듭제곱",
        "항상 p",
        "|G|/p"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.sylow.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "위수 45인 군의 Sylow 5-부분군 수는?",
      "why": "9의 약수이며 1 mod 5인 수는 1이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.sylow.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "위수 28인 군의 Sylow 7-부분군 수는?",
      "why": "4의 약수이며 1 mod 7이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.sylow.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "위수 21인 군에 대한 Sylow 정리만으로 얻는 Sylow 3-부분군 수의 후보 집합은?",
      "why": "7을 나누고 1 mod 3이다.",
      "choices": [
        "{1,7}",
        "{3,7}",
        "{1,3}"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.sylow.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "유한 p-군의 중심은 비자명한가?",
      "why": "class equation에서 비중심 conjugacy class 크기가 p의 배수이다.",
      "choices": [
        "위수가 p 이상이면 그렇다",
        "항상 자명",
        "가환일 때만 비자명"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.sylow.q06",
      "difficulty": 3,
      "language": "ko",
      "prompt": "위수 35인 군은 항상 cyclic인가?",
      "why": "두 Sylow 부분군이 normal이고 서로 교환하여 C₅×C₇이다.",
      "choices": [
        "그렇다",
        "항상 아니다",
        "Sylow 5-부분군이 세 개일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.sylow.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "위수 12인 군에 대한 Sylow 정리만으로 얻는 Sylow 3-부분군 수의 후보는?",
      "why": "4를 나누며 1 mod 3이다.",
      "choices": [
        "1 또는 4",
        "3 또는 6",
        "2 또는 4"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.sylow.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "두 Sylow p-부분군의 관계는?",
      "why": "Sylow conjugacy theorem이다.",
      "choices": [
        "서로 conjugate",
        "항상 동일",
        "항상 교집합 자명"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.sylow.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "유한군의 Sylow p-부분군이 정규부분군일 필요충분조건은?",
      "why": "같은 소수 p에 대한 Sylow p-부분군들은 모두 서로 켤레이므로 유일할 때, 그리고 그때에만 정규부분군이다.",
      "choices": [
        "그 소수의 Sylow 부분군 수가 1",
        "그 부분군이 cyclic",
        "그 위수가 p"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.sylow.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "위수 p²인 군이 가환인 이유는?",
      "why": "class equation과 cyclic central quotient를 이용한다.",
      "choices": [
        "중심이 비자명하고 중심에 대한 몫이 cyclic이면 가환",
        "모든 원소가 위수 p²",
        "중심이 항상 자명"
      ],
      "answerIndex": 0
    }
  ],
  "ex.free-group": [
    {
      "id": "ex.free-group.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "F(a,b)에서 reduced word aa⁻¹b는?",
      "why": "인접 역원만 약분한다.",
      "choices": [
        "b",
        "a",
        "ab"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.free-group.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "F(a,b)에서 ab a⁻¹ b⁻¹의 reduced word 길이는?",
      "why": "인접 역원 쌍이 없다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ex.free-group.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "rank 2 free group의 abelianization은?",
      "why": "자유생성원에 교환관계만 추가한다.",
      "choices": [
        "Z²",
        "Z/2",
        "자명군"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.free-group.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "F(a,b)에서 a의 위수는?",
      "why": "aⁿ은 n≠0에서 비어 있지 않은 reduced word이다.",
      "choices": [
        "무한",
        "2",
        "3"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.free-group.q05",
      "difficulty": 3,
      "language": "ko",
      "prompt": "rank 3 free group의 index 4 부분군의 rank는?",
      "why": "Nielsen–Schreier 공식 1+4(3−1)이다.",
      "written": {
        "type": "integer",
        "expected": "9"
      }
    },
    {
      "id": "ex.free-group.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "F(a,b)의 [a,b]는 abelianization에서?",
      "why": "commutator는 abelianization에서 소멸한다.",
      "choices": [
        "0",
        "a+b",
        "2a"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.free-group.q07",
      "difficulty": 1,
      "language": "ko",
      "prompt": "free group의 Cayley graph를 자유생성원으로 만들면?",
      "why": "비자명 reduced word가 항등원으로 돌아오지 않는다.",
      "choices": [
        "tree",
        "유한 cycle",
        "complete graph"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.free-group.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "presentation ⟨a,b | b=a²⟩가 정의하는 군은?",
      "why": "b를 제거하는 Tietze 변환이다.",
      "choices": [
        "Z",
        "Z/2",
        "F₂"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.free-group.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Z/2 * Z/3의 abelianization은?",
      "why": "free product의 abelianization은 direct sum이다.",
      "choices": [
        "Z/6",
        "Z",
        "자명군"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.free-group.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "F₂가 Z²와 동형이 아닌 이유는?",
      "why": "reduced commutator가 비자명이다.",
      "choices": [
        "F₂에서는 [a,b]≠e",
        "둘의 abelianization이 다름",
        "둘 중 하나만 무한군"
      ],
      "answerIndex": 0
    }
  ],
  "ex.tree-action": [
    {
      "id": "ex.tree-action.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "tree에서 두 꼭짓점 사이의 단순경로는?",
      "why": "연결이고 cycle이 없다.",
      "choices": [
        "유일",
        "항상 두 개",
        "없을 수도 있음"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.tree-action.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "finite tree가 꼭짓점 17개를 가지면 변은 몇 개인가?",
      "why": "tree에서 E=V−1이다.",
      "written": {
        "type": "integer",
        "expected": "16"
      }
    },
    {
      "id": "ex.tree-action.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "자유군 F₃의 표준 Cayley tree에서 꼭짓점 valence는?",
      "why": "세 생성원과 세 역원이 있다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "ex.tree-action.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "군이 tree에 inversion 없이 free하게 작용하면 군은?",
      "why": "quotient graph의 기본군으로 나타난다.",
      "choices": [
        "free group",
        "반드시 유한군",
        "항상 가환군"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.tree-action.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "연결 그래프의 spanning tree를 축약하면 남는 loop 수는?",
      "why": "각 tree edge를 제거해 rank를 계산한다.",
      "choices": [
        "E−V+1",
        "E+V−1",
        "V−E"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.tree-action.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "유한 연결 그래프가 V=6,E=10이면 기본군 rank는?",
      "why": "E−V+1=5이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "ex.tree-action.q07",
      "difficulty": 1,
      "language": "ko",
      "prompt": "edge inversion은 무엇인가?",
      "why": "방향이 뒤집히는 stabilizing action이다.",
      "choices": [
        "한 변의 두 끝점을 맞바꾸는 작용",
        "모든 꼭짓점 고정",
        "변을 삭제"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.tree-action.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "free product G*H의 Bass–Serre tree에서 edge stabilizer는?",
      "why": "edge group이 자명한 graph of groups이다.",
      "choices": [
        "자명군",
        "G 전체",
        "H 전체"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.tree-action.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "amalgam G*_A H에서 표준 Bass–Serre tree의 edge stabilizer는?",
      "why": "edge coset의 stabilizer이다.",
      "choices": [
        "A의 conjugate",
        "항상 자명군",
        "G*H 전체"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.tree-action.q10",
      "difficulty": 3,
      "language": "ko",
      "prompt": "유한군이 tree에 inversion 없이 작용하면?",
      "why": "유한 orbit의 convex hull인 finite tree의 중심을 이용한다.",
      "choices": [
        "고정 꼭짓점이 존재",
        "항상 자유 작용",
        "모든 orbit 무한"
      ],
      "answerIndex": 0
    }
  ],
  "ex.semisimple": [
    {
      "id": "ex.semisimple.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "semisimple module의 특징은?",
      "why": "완전분해가 정의이다.",
      "choices": [
        "simple module들의 direct sum",
        "항상 cyclic",
        "항상 indecomposable"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.semisimple.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "복소 행렬환 \\(M_3(\\mathbb C)\\)의 단순 왼쪽 모듈은 복소 벡터 공간으로서 차원이 얼마인가?",
      "why": "동형을 제외하면 단순 왼쪽 모듈은 열벡터 공간 \\(\\mathbb C^3\\) 하나뿐이다. 행렬은 열벡터에 왼쪽에서 곱하는 방식으로 작용한다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "ex.semisimple.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "M₂(C)×M₃(C)의 서로 동형이 아닌 simple left module 수는?",
      "why": "각 simple ring factor마다 하나이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ex.semisimple.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "M₄(F)의 중심은?",
      "why": "모든 matrix unit과 교환해야 한다.",
      "choices": [
        "스칼라 행렬",
        "모든 대각행렬",
        "상삼각행렬"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.semisimple.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "M₂(F)의 ring ideal 중 양쪽 ideal은?",
      "why": "matrix ring over field는 simple ring이다.",
      "choices": [
        "0과 전체뿐",
        "모든 1차원 부분공간",
        "상삼각행렬"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.semisimple.q06",
      "difficulty": 3,
      "language": "ko",
      "prompt": "semisimple ring 위에서 모든 short exact sequence of modules는?",
      "why": "모든 부분모듈이 direct summand이다.",
      "choices": [
        "split",
        "항상 nonsplit",
        "한 항이 반드시 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.semisimple.q07",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Wedderburn–Artin 정리에서 semisimple Artinian ring의 형태는?",
      "why": "simple Artinian factors로 분해한다.",
      "choices": [
        "유한 matrix ring over division rings의 곱",
        "항상 field",
        "항상 polynomial ring"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.semisimple.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "C⊕C의 primitive central idempotent 수는?",
      "why": "(1,0),(0,1)이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ex.semisimple.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "M₂(C)의 regular left module은 표준 simple module 몇 개의 direct sum인가?",
      "why": "두 열공간이 left action에서 불변이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ex.semisimple.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "유한차원 복소 semisimple algebra의 차원이 5이면 가능한 matrix block 차원 분해 하나는?",
      "why": "matrix ring의 복소차원은 정수 제곱이다.",
      "choices": [
        "4+1",
        "3+2",
        "5 하나의 matrix block"
      ],
      "answerIndex": 0
    }
  ],
  "ex.radical": [
    {
      "id": "ex.radical.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "unital ring의 Jacobson radical은?",
      "why": "정의이다.",
      "choices": [
        "모든 maximal left ideal의 교집합",
        "모든 원소의 집합",
        "center와 항상 동일"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.radical.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "field F의 Jacobson radical은?",
      "why": "field의 유일한 maximal ideal은 0이다.",
      "choices": [
        "0",
        "F",
        "F의 단위원"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.radical.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "F[x]/(x³)의 Jacobson radical은?",
      "why": "유일한 maximal ideal은 x의 상으로 생성된다.",
      "choices": [
        "(x)",
        "0",
        "전체"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.radical.q04",
      "difficulty": 3,
      "language": "ko",
      "prompt": "체 \\(F\\) 위의 \\(2\\times 2\\) 상삼각행렬 대수의 Jacobson radical은 무엇인가?",
      "why": "대각 성분이 모두 0인 상삼각행렬들은 제곱이 0인 아이디얼을 이룬다. 이 아이디얼로 나눈 몫대수 \\(F\\times F\\)가 반단순이므로 이 아이디얼이 바로 Jacobson radical이다.",
      "choices": [
        "대각 성분이 모두 0인 상삼각행렬 전체",
        "모든 대각행렬",
        "스칼라 행렬"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.radical.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "local commutative ring에서 nonunits의 집합은?",
      "why": "locality와 maximal ideal의 성질이다.",
      "choices": [
        "유일한 maximal ideal",
        "항상 공집합",
        "모든 원소"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.radical.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "finite-dimensional algebra의 Jacobson radical J는?",
      "why": "Artinian radical theorem이다.",
      "choices": [
        "nilpotent ideal",
        "항상 semisimple",
        "항상 전체"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.radical.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "표수가 2가 아닌 체 \\(F\\)에 대해 \\(F[x]/(x^2)\\)에서 \\(1+x\\)의 곱셈 역원은?",
      "why": "몫환에서 \\(x^2=0\\)이므로 \\((1+x)(1-x)=1-x^2=1\\)이다.",
      "choices": [
        "\\(1-x\\)",
        "\\(x-1\\)",
        "\\(1+x^2\\)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.radical.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "F[x]/(x⁴)의 radical J에 대해 J³의 F-차원은?",
      "why": "x³의 span이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.radical.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "체 위의 대수 \\(R\\)의 Jacobson radical을 \\(J\\)라 하자. 유한 생성 왼쪽 \\(R\\)-모듈 \\(M\\)이 \\(JM=M\\)을 만족할 때 나카야마 보조정리에 따르면 무엇을 알 수 있는가?",
      "why": "\\(M/JM=0\\)이므로 공집합이 이 몫모듈을 생성한다. 나카야마 보조정리에 따라 공집합이 \\(M\\)도 생성하므로 \\(M=0\\)이다.",
      "choices": [
        "\\(M=0\\)이다",
        "항상 \\(M=J\\)이다",
        "\\(M\\)은 주어진 체 위에서 무한 차원이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.radical.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "commutative ring R에서 nilpotent 원소는 모든 maximal ideal에 속하는가?",
      "why": "field quotient에서 nilpotent는 0이다.",
      "choices": [
        "그렇다",
        "아니다",
        "field일 때만 그렇다"
      ],
      "answerIndex": 0
    }
  ],
  "ex.galois": [
    {
      "id": "ex.galois.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "finite Galois extension의 정의는?",
      "why": "두 성질이 필요하다.",
      "choices": [
        "normal이고 separable",
        "모든 finite extension",
        "purely inseparable"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.galois.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Q(∛2)/Q가 Galois가 아닌 이유는?",
      "why": "나머지 두 복소근이 실수 extension에 없다.",
      "choices": [
        "normal이 아니다",
        "separable이 아니다",
        "무한차원이다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.galois.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Q(√2,√3)/Q의 extension degree는?",
      "why": "독립 quadratic extensions의 compositum이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ex.galois.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Q(i,√2)/Q의 Galois group은?",
      "why": "두 제곱근의 부호를 독립적으로 바꾼다.",
      "choices": [
        "C₂×C₂",
        "C₄",
        "S₃"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.galois.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "finite Galois extension L/K에서 |Gal(L/K)|는?",
      "why": "모든 K-embedding이 L로 들어간다.",
      "choices": [
        "[L:K]",
        "항상 1",
        "[L:K]²"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.galois.q06",
      "difficulty": 3,
      "language": "ko",
      "prompt": "유한 Galois extension L/K에서 Gal(L/K)≅S₃이고 중간체 E가 [E:K]=2이면 Gal(L/E)의 위수는?",
      "why": "[E:K]=[G:H]=2이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "ex.galois.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "finite Galois correspondence에서 E/K가 Galois일 필요충분조건은?",
      "why": "정규부분군 조건이다.",
      "choices": [
        "Gal(L/E)가 G에서 normal",
        "Gal(L/E)가 cyclic",
        "E=L만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.galois.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Q(ζ₅)/Q의 Galois group 위수는?",
      "why": "Euler φ(5)=4이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ex.galois.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "separable polynomial이란?",
      "why": "근의 중복도를 검사한다.",
      "choices": [
        "대수적 폐포에서 중근이 없는 다항식",
        "항상 irreducible polynomial",
        "근이 없는 다항식"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.galois.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "characteristic p에서 xᵖ−a의 도함수는?",
      "why": "characteristic p인 체에서 정수 p의 상은 0이다.",
      "choices": [
        "0",
        "px^(p−1)≠0",
        "1"
      ],
      "answerIndex": 0
    }
  ],
  "ex.finite-field": [
    {
      "id": "ex.finite-field.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "유한체의 cardinality는?",
      "why": "prime field 위 유한차원 벡터공간이다.",
      "choices": [
        "소수의 거듭제곱",
        "임의 양의 정수",
        "항상 prime"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.finite-field.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "F₈의 multiplicative group 위수는?",
      "why": "0을 제외한 원소 수이다.",
      "written": {
        "type": "integer",
        "expected": "7"
      }
    },
    {
      "id": "ex.finite-field.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "F₁₆/F₂의 extension degree는?",
      "why": "16=2⁴이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ex.finite-field.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "F₂ 위 x²+x+1은 irreducible인가?",
      "why": "0과 1 모두 근이 아니다.",
      "choices": [
        "그렇다",
        "아니다",
        "반복근을 가진다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.finite-field.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "F_{p^n}/F_p의 Galois group 생성원은?",
      "why": "Frobenius의 order가 n이다.",
      "choices": [
        "Frobenius x↦xᵖ",
        "x↦x+1",
        "x↦0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.finite-field.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "F_{2^6} 안의 F₄는 몇 개 존재하는가?",
      "why": "d=2가 6을 나누며 각 subfield 크기에 대해 유일하다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.finite-field.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "F₈ 안에 F₄가 존재하는가?",
      "why": "2가 3을 나누지 않는다.",
      "choices": [
        "아니다",
        "그렇다",
        "원소 0 제외 시 존재"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.finite-field.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "F₉의 multiplicative group의 구조는?",
      "why": "유한체의 multiplicative group은 cyclic이다.",
      "choices": [
        "C₈",
        "C₂×C₄",
        "C₃×C₃"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.finite-field.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "F_q의 모든 원소가 만족하는 방정식은?",
      "why": "Frobenius 또는 multiplicative group 위수를 쓴다.",
      "choices": [
        "x^q=x",
        "x^(q−1)=1 (0 포함)",
        "x²=x 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.finite-field.q10",
      "difficulty": 3,
      "language": "ko",
      "prompt": "F_{p^m},F_{p^n}의 공통 대수적 폐포 안 교집합은?",
      "why": "subfield degree의 약수 관계이다.",
      "choices": [
        "F_{p^gcd(m,n)}",
        "F_{p^(m+n)}",
        "항상 F_p"
      ],
      "answerIndex": 0
    }
  ],
  "ex.alg-group": [
    {
      "id": "ex.alg-group.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "GL_n을 affine algebraic group으로 표현할 때 추가하는 좌표 조건은?",
      "why": "det의 역수를 좌표로 도입한다.",
      "choices": [
        "t det A=1",
        "det A=0",
        "A=I"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.alg-group.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "GL₃(C)의 algebraic variety dimension은?",
      "why": "M₃의 nonempty Zariski-open subset이다.",
      "written": {
        "type": "integer",
        "expected": "9"
      }
    },
    {
      "id": "ex.alg-group.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "SL₂(C)의 dimension은?",
      "why": "네 좌표에 det=1 조건 하나이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "ex.alg-group.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "G_m의 coordinate algebra는?",
      "why": "t가 invertible이다.",
      "choices": [
        "k[t,t⁻¹]",
        "k[t]",
        "k/t"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.alg-group.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "G_a의 군연산은?",
      "why": "affine line에 additive structure를 준다.",
      "choices": [
        "덧셈",
        "곱셈",
        "conjugation"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.alg-group.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "GL_n의 determinant morphism의 kernel은?",
      "why": "det=1인 행렬 집합이다.",
      "choices": [
        "SL_n",
        "G_m",
        "상삼각행렬 전체"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.alg-group.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "GL₂(C)의 diagonal torus의 dimension은?",
      "why": "두 nonzero diagonal entry가 독립이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ex.alg-group.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "SL₂(C)의 diagonal torus의 dimension은?",
      "why": "diag(t,t⁻¹)이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.alg-group.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "algebraic group morphism에 필요한 조건은?",
      "why": "대수기하와 군 구조를 함께 보존한다.",
      "choices": [
        "regular map이고 group homomorphism",
        "연속함수만",
        "항상 isomorphism"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.alg-group.q10",
      "difficulty": 3,
      "language": "ko",
      "prompt": "G_a에서 G_m으로의 algebraic group homomorphism은 대수적으로 닫힌 체에서?",
      "why": "k[t]의 units는 nonzero constants이고 항등원을 보존한다.",
      "choices": [
        "자명",
        "x↦x",
        "항상 surjective"
      ],
      "answerIndex": 0
    }
  ],
  "ex.hopf": [
    {
      "id": "ex.hopf.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Hopf algebra의 comultiplication의 codomain은?",
      "why": "coalgebra 구조이다.",
      "choices": [
        "H⊗H",
        "H의 dual만",
        "base field만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.hopf.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "group algebra kG에서 Δ(g)는?",
      "why": "군 원소는 group-like이다.",
      "choices": [
        "g⊗g",
        "g⊗1+1⊗g",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.hopf.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "group algebra에서 antipode S(g)는?",
      "why": "군 역원을 확장한다.",
      "choices": [
        "g⁻¹",
        "−g",
        "g 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.hopf.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "primitive element x의 coproduct는?",
      "why": "primitive 조건이다.",
      "choices": [
        "x⊗1+1⊗x",
        "x⊗x",
        "1⊗1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.hopf.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "primitive x의 counit ε(x)는?",
      "why": "counit identity를 적용한다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "ex.hopf.q06",
      "difficulty": 3,
      "language": "ko",
      "prompt": "primitive x,y의 commutator [x,y]는?",
      "why": "Δ가 algebra map이고 cross term이 상쇄된다.",
      "choices": [
        "primitive",
        "항상 group-like",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.hopf.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "group-like g의 counit은?",
      "why": "counit identity와 g≠0을 사용한다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.hopf.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "두 group-like 원소 g,h의 곱은?",
      "why": "Δ(gh)=Δ(g)Δ(h)이다.",
      "choices": [
        "group-like",
        "primitive",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.hopf.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "coalgebra의 coassociativity 조건은?",
      "why": "두 세 겹 tensor 분해가 같다.",
      "choices": [
        "(Δ⊗id)Δ=(id⊗Δ)Δ",
        "Δ²=0",
        "Δ=ε"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.hopf.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Hopf algebra에서 antipode는 일반적으로 곱셈에 대해?",
      "why": "antipode는 anti-algebra map이다.",
      "choices": [
        "S(ab)=S(b)S(a)",
        "S(ab)=S(a)S(b) 항상",
        "S(ab)=0"
      ],
      "answerIndex": 0
    }
  ],
  "ex.braided": [
    {
      "id": "ex.braided.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "braiding c_{X,Y}의 방향은?",
      "why": "tensor factors를 교환한다.",
      "choices": [
        "X⊗Y→Y⊗X",
        "X→Y",
        "X⊗Y→X⊗Y 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.braided.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "symmetric monoidal category에서 c_{Y,X}c_{X,Y}는?",
      "why": "symmetry axiom이다.",
      "choices": [
        "id",
        "−id 항상",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.braided.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Vect의 표준 braiding은 pure tensor에서?",
      "why": "flip이다.",
      "choices": [
        "v⊗w↦w⊗v",
        "v⊗w↦v⊗w",
        "v⊗w↦0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.braided.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Artin braid group B₃의 두 표준 생성원 사이 relation은?",
      "why": "braid relation이다.",
      "choices": [
        "σ₁σ₂σ₁=σ₂σ₁σ₂",
        "σ₁²=1",
        "σ₁σ₂=σ₂σ₁"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.braided.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "braiding으로 X⊗X⊗X 위에 얻는 두 인접 교환은 어떤 관계를 만족하는가?",
      "why": "hexagon과 naturality에서 braid relation이 나온다.",
      "choices": [
        "Yang–Baxter braid relation",
        "항상 서로 같음",
        "항상 involution"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.braided.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "braided category가 반드시 symmetric인가?",
      "why": "double braiding이 identity일 필요는 없다.",
      "choices": [
        "아니다",
        "그렇다",
        "unit object가 없으면 그렇다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.braided.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "braid group B_n에서 |i−j|≥2인 생성원의 관계는?",
      "why": "서로 겹치지 않는 strands의 교환이다.",
      "choices": [
        "σ_iσ_j=σ_jσ_i",
        "σ_i=σ_j",
        "σ_iσ_j=1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.braided.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "tensor unit 1은 X⊗1과 어떤 관계인가?",
      "why": "right unitor이다.",
      "choices": [
        "X와 자연동형",
        "항상 zero object",
        "항상 X의 dual"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.braided.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "B₂의 군 구조는?",
      "why": "하나의 생성원이고 braid relation이 없다.",
      "choices": [
        "Z",
        "C₂",
        "자명군"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.braided.q10",
      "difficulty": 3,
      "language": "ko",
      "prompt": "B_n에서 σ_i²=1을 추가한 몫은?",
      "why": "Coxeter presentation을 얻는다.",
      "choices": [
        "S_n",
        "A_n",
        "Z 항상"
      ],
      "answerIndex": 0
    }
  ],
  "ex.arith": [
    {
      "id": "ex.arith.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "multiplicative arithmetic function f의 조건은?",
      "why": "서로소 인자에서 곱셈적이다.",
      "choices": [
        "gcd(m,n)=1이면 f(mn)=f(m)f(n)",
        "항상 f(m+n)=f(m)+f(n)",
        "항상 f(n)=n"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.arith.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "μ(30)의 값은?",
      "why": "30은 서로 다른 소수 세 개의 곱이다.",
      "written": {
        "type": "integer",
        "expected": "-1"
      }
    },
    {
      "id": "ex.arith.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "μ(18)의 값은?",
      "why": "3²이 18을 나눈다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "ex.arith.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "divisor-counting function τ(72)의 값은?",
      "why": "72=2³3²이므로 (3+1)(2+1)이다.",
      "written": {
        "type": "integer",
        "expected": "12"
      }
    },
    {
      "id": "ex.arith.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "σ₁(12)의 값은?",
      "why": "1+2+3+4+6+12이다.",
      "written": {
        "type": "integer",
        "expected": "28"
      }
    },
    {
      "id": "ex.arith.q06",
      "difficulty": 3,
      "language": "ko",
      "prompt": "Dirichlet convolution에서 상수함수 1의 inverse는?",
      "why": "Σ_{d|n} μ(d)는 n=1에서만 1이다.",
      "choices": [
        "Möbius μ",
        "identity function n↦n",
        "항상 1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.arith.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "φ(36)의 값은?",
      "why": "36(1−1/2)(1−1/3)이다.",
      "written": {
        "type": "integer",
        "expected": "12"
      }
    },
    {
      "id": "ex.arith.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Σ_{d|20} φ(d)의 값은?",
      "why": "Σ_{d|n}φ(d)=n이다.",
      "written": {
        "type": "integer",
        "expected": "20"
      }
    },
    {
      "id": "ex.arith.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Λ(27)의 값은?",
      "why": "von Mangoldt function은 prime power pᵏ에서 log p이다.",
      "choices": [
        "log 3",
        "log 27",
        "0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.arith.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "id(n)=n일 때 id*μ는?",
      "why": "Möbius inversion으로 φ=id*μ이다.",
      "choices": [
        "φ",
        "τ",
        "σ₁"
      ],
      "answerIndex": 0
    }
  ],
  "ex.dirichlet": [
    {
      "id": "ex.dirichlet.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Dirichlet character mod q는 비가역 residue에서?",
      "why": "unit group character를 0으로 확장한다.",
      "choices": [
        "0",
        "1",
        "항상 −1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.dirichlet.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "mod 5의 서로 다른 Dirichlet character 수는?",
      "why": "unit group 위수 φ(5)이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ex.dirichlet.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "mod 4의 비자명 character χ에서 χ(3)은?",
      "why": "3은 유일한 비자명 unit이다.",
      "written": {
        "type": "integer",
        "expected": "-1"
      }
    },
    {
      "id": "ex.dirichlet.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "principal character mod 6의 χ(2)는?",
      "why": "gcd(2,6)>1이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "ex.dirichlet.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "비principal character의 완전 residue sum은?",
      "why": "유한군 character orthogonality이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "ex.dirichlet.q06",
      "difficulty": 3,
      "language": "ko",
      "prompt": "양의 정수 q에 대해 a∈(Z/q)×이고 χ가 모든 Dirichlet characters mod q를 돌 때 Σχ χ(a)는?",
      "why": "dual group orthogonality이다.",
      "choices": [
        "a=1이면 φ(q), 아니면 0",
        "항상 φ(q)",
        "항상 1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.dirichlet.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Dirichlet theorem에서 산술급수 a+nq에 무한히 많은 소수를 보장하는 조건은?",
      "why": "primitive residue class이다.",
      "choices": [
        "gcd(a,q)=1",
        "a=q",
        "q가 반드시 소수"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.dirichlet.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "χ mod 7에서 χ(2)≠0이면 |χ(2)|는?",
      "why": "유한군 character의 값은 root of unity이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.dirichlet.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "character의 complex conjugate는 unit group에서?",
      "why": "값이 unit circle 위에 있다.",
      "choices": [
        "역 character",
        "항상 원래 character와 같음",
        "zero character"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.dirichlet.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "nonprincipal χ의 L(s,χ) Euler product에서 p|q인 소수의 local factor는?",
      "why": "χ(p)=0이다.",
      "choices": [
        "1",
        "(1−p⁻ˢ)⁻¹",
        "0"
      ],
      "answerIndex": 0
    }
  ],
  "ex.zeta": [
    {
      "id": "ex.zeta.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "ζ(s)의 Dirichlet series가 절대수렴하는 영역은?",
      "why": "Σn^(−Re s)로 판정한다.",
      "choices": [
        "Re s>1",
        "Re s>0",
        "모든 s"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.zeta.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "ζ(2)의 값은?",
      "why": "Basel identity이다.",
      "choices": [
        "π²/6",
        "π/2",
        "π²/3"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.zeta.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "ζ(s)의 meromorphic continuation의 s=1에서 residue는?",
      "why": "단순극의 principal part는 1/(s−1)이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.zeta.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "ζ(s)의 trivial zeros는?",
      "why": "functional equation의 sin factor에서 나온다.",
      "choices": [
        "−2,−4,−6,…",
        "0,−1,−2,…",
        "2,4,6,…"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.zeta.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Re s>1에서 ζ의 Euler product는?",
      "why": "소인수분해의 유일성이다.",
      "choices": [
        "∏_p(1−p⁻ˢ)⁻¹",
        "∏_p(1+p⁻ˢ)",
        "∏_n n⁻ˢ"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.zeta.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Re s>1에서 1/ζ(s)의 Dirichlet coefficient는?",
      "why": "Euler product를 역으로 전개한다.",
      "choices": [
        "μ(n)",
        "φ(n)",
        "τ(n)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.zeta.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "nontrivial zero의 critical strip은?",
      "why": "표준 영점 위치 정리이다.",
      "choices": [
        "0<Re s<1",
        "Re s>2",
        "Re s<−2"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.zeta.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Riemann hypothesis가 주장하는 것은?",
      "why": "critical line에 관한 명제이다.",
      "choices": [
        "모든 nontrivial zero의 실수부가 1/2",
        "모든 zero가 실수",
        "ζ가 entire"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.zeta.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Re s>1에서 ζ(s)²의 n번째 Dirichlet coefficient는?",
      "why": "Σ_{ab=n}1이다.",
      "choices": [
        "τ(n)",
        "μ(n)",
        "n"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.zeta.q10",
      "difficulty": 3,
      "language": "ko",
      "prompt": "Re s>1에서 −ζ'(s)/ζ(s)의 Dirichlet coefficient는?",
      "why": "Euler product를 logarithmic differentiation한다.",
      "choices": [
        "Λ(n)",
        "φ(n)",
        "1 항상"
      ],
      "answerIndex": 0
    }
  ],
  "ex.modular": [
    {
      "id": "ex.modular.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "weight k modular form의 SL₂(Z) 변환법칙은?",
      "why": "automorphy factor이다.",
      "choices": [
        "f((az+b)/(cz+d))=(cz+d)^k f(z)",
        "f(γz)=f(z) 모든 k",
        "f(γz)=k f(z)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.modular.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "SL₂(Z)에서 translation z↦z+1에 대해 modular form은?",
      "why": "c=0,d=1이다.",
      "choices": [
        "1-periodic",
        "2-periodic만",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.modular.q03",
      "difficulty": 3,
      "language": "ko",
      "prompt": "SL₂(Z)의 trivial character를 가진 홀수 weight modular form은?",
      "why": "−I의 automorphy factor가 −1이다.",
      "choices": [
        "0",
        "항상 nonzero",
        "상수 1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.modular.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "q=e^(2πiz)일 때 Im z→∞에서 q는?",
      "why": "|q|=e^(−2π Im z)이다.",
      "choices": [
        "0으로 수렴",
        "1로 수렴",
        "무한대로 발산"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.modular.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "cusp form의 infinity에서 Fourier constant term은?",
      "why": "cusp에서 사라진다는 조건이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "ex.modular.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "weight 4,6의 modular forms f,g의 곱은 어느 weight인가?",
      "why": "automorphy factor가 곱해져 지수가 더해진다.",
      "written": {
        "type": "integer",
        "expected": "10"
      }
    },
    {
      "id": "ex.modular.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "E₄의 표준 constant term은?",
      "why": "normalized Eisenstein series의 정규화이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.modular.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Δ(q)=q∏_{n≥1}(1−qⁿ)^24의 첫 nonzero coefficient는?",
      "why": "product의 constant term이 1이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.modular.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "upper half-plane의 점 z 조건은?",
      "why": "modular group의 자연스러운 작용 공간이다.",
      "choices": [
        "Im z>0",
        "Re z>0",
        "Im z=0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.modular.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "weight 0인 holomorphic modular form이 compactified modular curve 전체에서 holomorphic이면?",
      "why": "compact connected Riemann surface의 최대원리이다.",
      "choices": [
        "상수",
        "반드시 cusp form",
        "모든 rational function"
      ],
      "answerIndex": 0
    }
  ],
  "ex.length": [
    {
      "id": "ex.length.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "곡선의 metric length는?",
      "why": "모든 partition을 고려한다.",
      "choices": [
        "partition에 따른 거리 합의 supremum",
        "두 끝점 거리만 항상",
        "매개변수 길이"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.length.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "R에서 경로 0→3→1의 piecewise linear length는?",
      "why": "3+2이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "ex.length.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "length space에서 거리 d(x,y)는?",
      "why": "intrinsic metric 정의이다.",
      "choices": [
        "x에서 y로 가는 곡선 길이들의 infimum",
        "모든 길이의 최대값",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.length.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "geodesic segment γ:[0,L]→X가 arclength parameter를 갖고 minimizing이면 d(γ(s),γ(t))는?",
      "why": "부분경로도 최소이다.",
      "choices": [
        "|s−t|",
        "s+t",
        "항상 L"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.length.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Euclidean R²에서 (0,0)과 (3,4)의 minimizing geodesic length는?",
      "why": "직선 거리이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "ex.length.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "단위원 S¹의 intrinsic metric에서 antipodal points 사이 거리는?",
      "why": "반원 길이가 최소이다.",
      "choices": [
        "π",
        "2",
        "2π"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.length.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "1-Lipschitz map은 곡선 길이를 어떻게 바꾸는가?",
      "why": "각 partition 거리 합에 적용한다.",
      "choices": [
        "늘리지 않는다",
        "항상 두 배",
        "항상 보존"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.length.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "R²에 l¹ metric을 쓰면 (0,0)에서 (2,3)의 거리는?",
      "why": "좌표 차이 절댓값의 합이다.",
      "written": {
        "type": "integer",
        "expected": "5"
      }
    },
    {
      "id": "ex.length.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "length space가 반드시 geodesic space인가?",
      "why": "최소 길이를 달성하지 않는 예가 있다.",
      "choices": [
        "아니다",
        "그렇다",
        "유한공간에서만 아니다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.length.q10",
      "difficulty": 3,
      "language": "ko",
      "prompt": "완비 locally compact length space의 Hopf–Rinow 결론은?",
      "why": "닫힌 유계집합의 compactness와 minimizing geodesic이다.",
      "choices": [
        "proper geodesic space",
        "항상 compact",
        "항상 Euclidean"
      ],
      "answerIndex": 0
    }
  ],
  "ex.cat0": [
    {
      "id": "ex.cat0.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "CAT(0) 비교삼각형의 기준공간은?",
      "why": "curvature upper bound 0이다.",
      "choices": [
        "Euclidean plane",
        "구면",
        "hyperbolic plane만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cat0.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Euclidean Rⁿ은 CAT(0)인가?",
      "why": "비교거리에서 등호가 성립한다.",
      "choices": [
        "그렇다",
        "아니다",
        "n=1만 그렇다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cat0.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "metric tree는 geodesic metric일 때 CAT(0)인가?",
      "why": "삼각형이 tripod로 퇴화한다.",
      "choices": [
        "그렇다",
        "아니다",
        "유한할 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cat0.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "CAT(0) 공간에서 두 점을 잇는 geodesic은?",
      "why": "거리의 convexity로 두 geodesic이 일치한다.",
      "choices": [
        "유일",
        "항상 두 개",
        "항상 무한히 많음"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cat0.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "complete CAT(0) 공간의 nonempty closed convex subset에 대한 nearest-point projection은?",
      "why": "CAT(0) projection theorem이다.",
      "choices": [
        "잘 정의되고 1-Lipschitz",
        "항상 다가함수",
        "모든 점을 0으로 보냄"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cat0.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "CAT(0) space에서 geodesic midpoint m에 대해 d(z,m)²의 상계는?",
      "why": "CN inequality이다.",
      "choices": [
        "(d(z,x)²+d(z,y)²)/2−d(x,y)²/4",
        "d(z,x)²+d(z,y)²",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cat0.q07",
      "difficulty": 3,
      "language": "ko",
      "prompt": "unit circle with intrinsic metric은 CAT(0)인가?",
      "why": "antipodal pair의 geodesic이 유일하지 않다.",
      "choices": [
        "아니다",
        "그렇다",
        "반지름이 작으면 그렇다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cat0.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "CAT(0) 공간은 일반적으로 contractible인가?",
      "why": "한 점으로 geodesic contraction한다.",
      "choices": [
        "그렇다",
        "아니다",
        "compact인 경우만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cat0.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "complete CAT(0) 공간에서 bounded orbit을 가진 isometry group은?",
      "why": "circumcenter를 사용한다.",
      "choices": [
        "global fixed point를 가진다",
        "항상 free action",
        "항상 finite group"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cat0.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "완비 연결 locally CAT(0) length space의 universal cover는 lifted length metric에서?",
      "why": "Cartan–Hadamard 정리이다.",
      "choices": [
        "CAT(0)",
        "항상 구면",
        "반드시 compact"
      ],
      "answerIndex": 0
    }
  ],
  "ex.metric-map": [
    {
      "id": "ex.metric-map.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "L-Lipschitz map f의 거리 조건은?",
      "why": "L이 거리 팽창을 제한한다.",
      "choices": [
        "d(fx,fy)≤L d(x,y)",
        "d(fx,fy)=L 항상",
        "d(fx,fy)≥L d(x,y)만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.metric-map.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "R에서 f(x)=−3x+1의 최소 Lipschitz 상수는?",
      "why": "거리 차이는 세 배이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "ex.metric-map.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "L=2인 f와 M=5인 g의 합성 g∘f의 Lipschitz 상계는?",
      "why": "두 거리 상계를 곱한다.",
      "written": {
        "type": "integer",
        "expected": "10"
      }
    },
    {
      "id": "ex.metric-map.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "R에서 f(x)=x²는 전체 R에서 Lipschitz인가?",
      "why": "difference quotient가 무계이다.",
      "choices": [
        "아니다",
        "그렇다",
        "상수 2로 가능"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.metric-map.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(x)=x²를 [−1,1]에 제한한 최소 Lipschitz 상수는?",
      "why": "평균값 정리와 끝점 부근 derivative로 얻는다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ex.metric-map.q06",
      "difficulty": 3,
      "language": "ko",
      "prompt": "bi-Lipschitz map은 어떤 성질을 보존하는가?",
      "why": "양방향 Lipschitz로 dimension 부등식이 양쪽 성립한다.",
      "choices": [
        "Hausdorff dimension",
        "모든 거리 정확히",
        "항상 곡률"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.metric-map.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "metric space에서 x↦d(x,a)의 Lipschitz 상계는?",
      "why": "역삼각부등식이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.metric-map.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "거리 보존 map은 반드시 injective인가?",
      "why": "서로 같은 상이면 원래 거리도 0이다.",
      "choices": [
        "그렇다",
        "아니다",
        "compact에서만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.metric-map.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "quasisymmetric homeomorphism은 어떤 양을 제어하는가?",
      "why": "distortion function이 상대거리 비율을 제한한다.",
      "choices": [
        "세 점의 상대거리 비율",
        "모든 점의 정확한 거리",
        "곡선의 미분만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.metric-map.q10",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Lipschitz f:A→R은 metric space X의 subset A에서 정의될 때 동일 L로 확장 가능한가?",
      "why": "McShane extension formula를 쓴다.",
      "choices": [
        "그렇다",
        "항상 불가능",
        "Euclidean interval에서만"
      ],
      "answerIndex": 0
    }
  ],
  "ex.symplectic": [
    {
      "id": "ex.symplectic.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "symplectic form의 두 조건은?",
      "why": "dω=0 및 ω의 kernel=0이다.",
      "choices": [
        "closed이고 nondegenerate인 2-form",
        "exact이고 positive scalar",
        "모든 1-form"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.symplectic.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "symplectic vector space의 dimension이 홀수일 수 있는가?",
      "why": "nondegenerate skew matrix의 차원은 짝수이다.",
      "choices": [
        "아니다",
        "그렇다",
        "3차원에서만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.symplectic.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "R⁴의 표준 symplectic form ω=dx₁∧dy₁+dx₂∧dy₂에서 ω²의 coefficient는? (dx₁∧dy₁∧dx₂∧dy₂ 기준)",
      "why": "각 항 제곱은 0이고 cross term 두 개가 같다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ex.symplectic.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "2차원에서 nowhere-zero 2-form은 symplectic인가?",
      "why": "top-degree form은 자동 closed이다.",
      "choices": [
        "그렇다",
        "항상 아니다",
        "exact일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.symplectic.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "symplectic 2n-manifold의 Lagrangian submanifold dimension은?",
      "why": "maximal isotropic subspace이다.",
      "choices": [
        "n",
        "2n",
        "n−1 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.symplectic.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "symplectic manifold의 ωⁿ은 어떤 form인가?",
      "why": "nondegeneracy에서 volume form을 얻는다.",
      "choices": [
        "nowhere-zero top form",
        "항상 0",
        "1-form"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.symplectic.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "symplectic linear transformation의 determinant는?",
      "why": "ωⁿ을 보존한다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.symplectic.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "symplectic diffeomorphism의 정의는?",
      "why": "symplectic form의 pullback을 보존한다.",
      "choices": [
        "φ*ω=ω",
        "φ*ω=0",
        "φ가 metric을 항상 보존"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.symplectic.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Darboux theorem은 무엇을 말하는가?",
      "why": "local normal form이다.",
      "choices": [
        "모든 symplectic form은 국소 표준형을 가진다",
        "모든 symplectic manifold가 전역 R²ⁿ",
        "모든 ω가 전역 exact"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.symplectic.q10",
      "difficulty": 3,
      "language": "ko",
      "prompt": "compact boundaryless symplectic manifold에서 ω가 exact일 수 있는가?",
      "why": "ωⁿ의 적분이 양수이나 exact면 Stokes로 0이다.",
      "choices": [
        "아니다 (양의 차원)",
        "항상 그렇다",
        "dimension 2에서만 가능"
      ],
      "answerIndex": 0
    }
  ],
  "ex.capacity": [
    {
      "id": "ex.capacity.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "symplectic capacity의 monotonicity는?",
      "why": "capacity의 기본 공리이다.",
      "choices": [
        "symplectic embedding U→V이면 c(U)≤c(V)",
        "항상 반대",
        "항상 같다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.capacity.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "표준 정규화에서 radius r인 ball의 Gromov width는?",
      "why": "ball embedding의 supremum을 면적 단위로 잰다.",
      "choices": [
        "πr²",
        "2πr",
        "rⁿ"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.capacity.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "radius 3인 ball의 Gromov width는?",
      "why": "πr²이다.",
      "choices": [
        "9π",
        "6π",
        "27π"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.capacity.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "ball B^{2n}(R)이 cylinder Z^{2n}(r)에 symplectically embed되기 위한 필요조건은?",
      "why": "Gromov nonsqueezing theorem이다.",
      "choices": [
        "R≤r",
        "R≥r",
        "아무 조건 없음"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.capacity.q05",
      "difficulty": 3,
      "language": "ko",
      "prompt": "R⁴에서 볼륨을 보존하는 linear map diag(2,2,1/2,1/2)는 표준 pair 순서 (x₁,y₁,x₂,y₂)에서 symplectic인가?",
      "why": "첫 pair 면적 4배, 둘째 1/4배이다.",
      "choices": [
        "아니다",
        "그렇다",
        "모든 determinant 1 map은 그렇다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.capacity.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "symplectic capacity c에서 Euclidean dilation λ>0의 conformality는?",
      "why": "symplectic form은 dilation에서 λ²배 된다.",
      "choices": [
        "c(λU)=λ²c(U)",
        "λc(U)",
        "c(U) 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.capacity.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "radius 2인 ball에서 radius 1인 표준 cylinder로 symplectic embedding 가능한가?",
      "why": "nonsqueezing으로 막힌다.",
      "choices": [
        "아니다",
        "그렇다",
        "n≥2에서 항상 가능"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.capacity.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Gromov width는 어떤 invariant인가?",
      "why": "symplectic embedding으로 정의한다.",
      "choices": [
        "symplectic invariant",
        "임의 volume-preserving invariant",
        "topological invariant만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.capacity.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "같은 차원 ball B(r)⊂B(R)에서 r≤R이면 width 관계는?",
      "why": "monotonicity이다.",
      "choices": [
        "c(B(r))≤c(B(R))",
        "반대",
        "항상 같다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.capacity.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "symplectic embedding이 같은 차원 영역 사이에서 보존하는 volume form은?",
      "why": "pullback이 ω와 wedge powers를 보존한다.",
      "choices": [
        "ωⁿ/n!",
        "임의 metric volume 항상",
        "1-form"
      ],
      "answerIndex": 0
    }
  ],
  "ex.moment": [
    {
      "id": "ex.moment.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Hamiltonian G-action의 moment map codomain은?",
      "why": "각 infinitesimal generator에 Hamiltonian을 대응한다.",
      "choices": [
        "Lie algebra의 dual",
        "G 자체",
        "M 자체"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.moment.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "moment map μ:M→g*에서 ξ∈g에 대응하는 Hamiltonian은?",
      "why": "pairing으로 scalar function을 얻는다.",
      "choices": [
        "⟨μ,ξ⟩",
        "det μ",
        "μ⁻¹(ξ)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.moment.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "moment map이 constant만큼 이동했을 때 Hamiltonian vector field는?",
      "why": "상수의 differential은 0이다.",
      "choices": [
        "변하지 않는다",
        "부호가 바뀐다",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.moment.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Hamiltonian vector field X_H의 flow는 ω를 보존하는가?",
      "why": "Cartan formula로 L_Xω=0이다.",
      "choices": [
        "그렇다",
        "아니다",
        "H가 0일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.moment.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Hamiltonian H의 자기 Poisson bracket {H,H}는?",
      "why": "반대칭성이다.",
      "written": {
        "type": "integer",
        "expected": "0"
      }
    },
    {
      "id": "ex.moment.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "2n-dimensional M에서 d-dimensional compact G가 0이 regular value인 equivariant moment map의 zero level에 free하게 작용한다. symplectic reduction의 dimension은?",
      "why": "level 조건 d개와 orbit 차원 d를 제거한다.",
      "choices": [
        "2n−2d",
        "2n−d",
        "2n+d"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.moment.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "2n=10, d=2이고 moment map의 0이 regular value이며 compact G가 zero level에서 free하게 작용한다. symplectic reduction dimension은?",
      "why": "10−2·2=6이다.",
      "written": {
        "type": "integer",
        "expected": "6"
      }
    },
    {
      "id": "ex.moment.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Hamiltonian action에서 moment map의 ξ component가 다른 Hamiltonian K와 Poisson commute하면?",
      "why": "Poisson bracket이 시간미분을 준다.",
      "choices": [
        "K 흐름을 따라 보존",
        "항상 증가",
        "항상 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.moment.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "moment map은 모든 symplectic action에 항상 존재하는가?",
      "why": "infinitesimal contraction의 exactness가 필요하다.",
      "choices": [
        "아니다",
        "그렇다",
        "finite group에서만 없다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.moment.q10",
      "difficulty": 3,
      "language": "ko",
      "prompt": "symplectic vector field X에서 i_Xω가 closed인 이유는?",
      "why": "L_Xω=d(i_Xω)이다.",
      "choices": [
        "L_Xω=0이고 dω=0인 Cartan 공식",
        "ω가 0이라서",
        "X가 반드시 0"
      ],
      "answerIndex": 0
    }
  ],
  "ex.knot": [
    {
      "id": "ex.knot.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "knot의 정의에서 embedding되는 표준 domain은?",
      "why": "3-manifold 안의 embedded circle이다.",
      "choices": [
        "S¹",
        "S²",
        "D²"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.knot.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "oriented knot diagram에서 Reidemeister I이 writhe에 미치는 영향은?",
      "why": "crossing 하나를 추가하거나 없앤다.",
      "choices": [
        "±1 변화",
        "항상 보존",
        "±2 변화"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.knot.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Reidemeister II에서 두 crossing의 sign은?",
      "why": "writhe 변화가 0이다.",
      "choices": [
        "서로 반대",
        "항상 둘 다 양수",
        "항상 둘 다 음수"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.knot.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "connected Seifert surface에 boundary component 하나와 genus g가 있을 때 χ는?",
      "why": "surface Euler characteristic이다.",
      "choices": [
        "1−2g",
        "2−2g",
        "−g"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.knot.q05",
      "difficulty": 3,
      "language": "ko",
      "prompt": "oriented knot diagram에서 c=7 crossing, s=4 Seifert circles이면 Seifert algorithm surface genus는?",
      "why": "g=(1+c−s)/2이다.",
      "written": {
        "type": "integer",
        "expected": "2"
      }
    },
    {
      "id": "ex.knot.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "nontrivial knot이 genus 0 Seifert surface를 가질 수 있는가?",
      "why": "genus 0 한 경계 surface는 disk로 unknot을 bound한다.",
      "choices": [
        "아니다",
        "그렇다",
        "alternating knot에서만 가능"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.knot.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "두 knot K,J의 connected sum에서 Seifert genus는?",
      "why": "Seifert genus additivity theorem이다.",
      "choices": [
        "g(K)+g(J)",
        "max(g(K),g(J))",
        "곱"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.knot.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "unknot complement의 fundamental group은?",
      "why": "unknot exterior는 solid torus이다.",
      "choices": [
        "Z",
        "자명군",
        "Z²"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.knot.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "knot diagram의 crossing number c(D)는?",
      "why": "knot crossing number는 모든 diagram에서의 최소이다.",
      "choices": [
        "diagram의 crossing 수",
        "항상 knot invariant 자체",
        "Seifert circle 수"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.knot.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "nontrivial knot의 exterior boundary는 어떤 surface인가?",
      "why": "tubular neighborhood는 solid torus이다.",
      "choices": [
        "torus",
        "sphere",
        "disk"
      ],
      "answerIndex": 0
    }
  ],
  "ex.surgery": [
    {
      "id": "ex.surgery.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "knot exterior의 boundary torus에서 meridian μ는?",
      "why": "표준 peripheral curve이다.",
      "choices": [
        "tubular neighborhood 안 meridian disk의 경계",
        "knot을 따라 한 바퀴 도는 longitude만",
        "boundary sphere"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.surgery.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Dehn filling에서 solid torus의 meridian을 어떤 데이터에 맞추는가?",
      "why": "primitive unoriented homology class이다.",
      "choices": [
        "boundary torus의 slope",
        "exterior의 임의 점",
        "항상 longitude"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.surgery.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "S³의 unknot에 정수 p≠0 surgery를 한 manifold의 H₁ 위수는?",
      "why": "surgery relation pμ=0이다.",
      "choices": [
        "|p|",
        "p²",
        "항상 1"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.surgery.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "S³ 안의 자명한 매듭(unknot)에 0-수술을 하면 어떤 다양체를 얻는가?",
      "why": "자명한 매듭의 표준 longitude는 매듭 외부를 이루는 solid torus에서 원판의 경계이다. 두 solid torus의 meridian끼리 붙이면 S¹×S²를 얻는다.",
      "choices": [
        "S¹×S²",
        "S³",
        "RP³"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.surgery.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "S³ 안에서 각 성분에 방향을 준 두 성분 링크의 정수 수술 행렬에서 비대각 성분은 무엇인가?",
      "why": "1차 호몰로지군의 표시 행렬에서 대각 성분은 각 성분의 프레이밍이고 비대각 성분은 두 성분의 연결수이다.",
      "choices": [
        "linking number",
        "항상 0",
        "두 프레이밍의 곱"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.surgery.q06",
      "difficulty": 3,
      "language": "ko",
      "prompt": "S³ 안의 프레임 링크를 따라 수술한다. 연결 행렬이 [[2,1],[1,2]]일 때 수술로 얻은 다양체의 1차 정수 호몰로지군의 위수는?",
      "why": "연결 행렬은 1차 정수 호몰로지군의 표시 행렬이다. 행렬식이 2×2−1×1=3으로 0이 아니므로 그 절댓값인 3이 군의 위수이다.",
      "written": {
        "type": "integer",
        "expected": "3"
      }
    },
    {
      "id": "ex.surgery.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "S³ 안의 매듭에 프레이밍 +5로 수술했을 때 1차 정수 호몰로지군은?",
      "why": "자오선이 나타내는 생성원 μ에 수술 관계식 5μ=0을 추가하므로 ℤ/5ℤ를 얻는다.",
      "choices": [
        "Z/5",
        "Z²",
        "자명군"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.surgery.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "S³ 안의 프레임 링크를 이용한 Kirby 계산법의 두 가지 기본 변형은?",
      "why": "핸들 슬라이드와 다른 성분에서 분리된 ±1 프레이밍의 자명한 매듭을 추가하거나 제거하는 변형은 수술로 얻는 유향 3차원 다양체를 미분동형까지 보존한다.",
      "choices": [
        "handle slide와 ±1 framed unknot stabilization",
        "라이데마이스터 변형 I과 II만",
        "연결합과 방향 뒤집기만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.surgery.q09",
      "difficulty": 2,
      "language": "ko",
      "prompt": "S³ 안의 프레임 링크의 연결 행렬이 유니모듈러일 때 수술로 얻은 다양체의 1차 정수 호몰로지군은?",
      "why": "유니모듈러 행렬은 정수 위에서 가역이므로 그 여핵인 1차 정수 호몰로지군은 자명하다.",
      "choices": [
        "0",
        "ℤ",
        "무한 꼬임군"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.surgery.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "S³ 안의 프레임 링크를 따라 정수 수술을 할 때 핸들 슬라이드는 연결 행렬 A를 어떻게 바꾸는가?",
      "why": "핸들의 기저가 바뀌므로 어떤 정수 유니모듈러 행렬 P에 대해 연결 행렬이 PᵀAP로 바뀐다.",
      "choices": [
        "integral unimodular congruence",
        "행렬식을 항상 0으로 만든다.",
        "모든 성분에 1을 더한다."
      ],
      "answerIndex": 0
    }
  ],
  "ex.cardinal": [
    {
      "id": "ex.cardinal.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "countably infinite set은 무엇과 bijective인가?",
      "why": "cardinality ℵ₀이다.",
      "choices": [
        "N",
        "R",
        "공집합"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cardinal.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Z×Z의 cardinality는?",
      "why": "격자점을 대각선으로 열거한다.",
      "choices": [
        "ℵ₀",
        "2^ℵ₀",
        "유한"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cardinal.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Q의 cardinality는?",
      "why": "정수 쌍의 부분집합에서 surjection을 얻는다.",
      "choices": [
        "ℵ₀",
        "2^ℵ₀",
        "ℵ₁ 항상"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cardinal.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "가산무한 집합 X의 power set의 cardinality는?",
      "why": "X와 N이 bijective이므로 P(X)의 크기는 2^ℵ₀이다.",
      "choices": [
        "2^ℵ₀",
        "ℵ₀",
        "유한"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cardinal.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Cantor–Schröder–Bernstein 정리의 가정은?",
      "why": "두 injection에서 bijection을 얻는다.",
      "choices": [
        "A→B와 B→A의 injection",
        "양방향 surjection만 반드시",
        "A⊂B 하나만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cardinal.q06",
      "difficulty": 3,
      "language": "ko",
      "prompt": "모든 집합 A에 대해 A→P(A)의 surjection이 존재할 수 있는가?",
      "why": "diagonal set {a:a∉f(a)}가 image에 없다.",
      "choices": [
        "아니다",
        "그렇다",
        "A가 유한이면 그렇다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cardinal.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "N의 모든 finite subset들의 집합은?",
      "why": "각 n-element subset의 집합이 countable이다.",
      "choices": [
        "countable",
        "uncountable",
        "유한"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cardinal.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "R×R의 cardinality는?",
      "why": "continuum의 square는 continuum이다.",
      "choices": [
        "|R|",
        "2|R|보다 엄격히 큼",
        "ℵ₀"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cardinal.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "cardinal exponentiation κ^λ의 집합적 의미는?",
      "why": "function set이다.",
      "choices": [
        "λ 원소 집합에서 κ 원소 집합으로 가는 함수들의 수",
        "두 집합의 union 크기",
        "곱집합 크기"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.cardinal.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "continuum hypothesis의 표준 명제는?",
      "why": "중간 cardinal이 없다는 명제이다.",
      "choices": [
        "2^ℵ₀=ℵ₁",
        "2^ℵ₀=ℵ₀",
        "모든 infinite cardinal이 continuum"
      ],
      "answerIndex": 0
    }
  ],
  "ex.ordinal": [
    {
      "id": "ex.ordinal.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "von Neumann ordinal의 predecessor 집합은?",
      "why": "ordinal은 이전 ordinal들의 집합이다.",
      "choices": [
        "그 ordinal 자체",
        "항상 공집합",
        "그 ordinal의 power set"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ordinal.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "ordinal 3의 von Neumann 표현은?",
      "why": "이전 ordinal을 원소로 갖는다.",
      "choices": [
        "{0,1,2}",
        "{1,2,3}",
        "{3}"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ordinal.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "ordinal arithmetic에서 1+ω는?",
      "why": "무한 well-order의 앞에 한 점을 붙여도 order type은 ω이다.",
      "choices": [
        "ω",
        "ω+1",
        "ω²"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ordinal.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "ω+1과 ω의 ordinal 관계는?",
      "why": "ω 뒤에 마지막 점이 생긴다.",
      "choices": [
        "ω+1>ω",
        "같다",
        "ω+1<ω"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ordinal.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "ω·2의 order type은?",
      "why": "ordinal product에서 오른쪽 인자가 block 수이다.",
      "choices": [
        "ω 두 개를 순서대로 연결",
        "ω 앞에 점 하나",
        "ω²"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ordinal.q06",
      "difficulty": 2,
      "language": "ko",
      "prompt": "ordinal addition의 commutativity는 일반적으로 성립하는가?",
      "why": "1+ω=ω≠ω+1이다.",
      "choices": [
        "아니다",
        "그렇다",
        "finite ordinals에서도 아니다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ordinal.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "ω는 어떤 ordinal인가?",
      "why": "바로 직전 ordinal이 없다.",
      "choices": [
        "nonzero limit ordinal",
        "successor ordinal",
        "최대 ordinal"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ordinal.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "sup{0,1,2,…}의 ordinal 값은?",
      "why": "union이 첫 infinite ordinal이다.",
      "choices": [
        "ω",
        "ω+1",
        "2ω"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ordinal.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "transfinite induction의 핵심은?",
      "why": "well-order의 최소 반례 원리이다.",
      "choices": [
        "모든 작은 ordinal에 대해 성립한다고 가정해 다음을 증명",
        "유한 induction만",
        "최대 ordinal을 선택"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.ordinal.q10",
      "difficulty": 3,
      "language": "ko",
      "prompt": "ordinals 전체가 set이 될 수 없는 이유는?",
      "why": "Burali–Forti paradox이다.",
      "choices": [
        "그 집합의 union/successor로 더 큰 ordinal이 생김",
        "모든 ordinal이 finite라서",
        "공집합을 포함하지 않아서"
      ],
      "answerIndex": 0
    }
  ],
  "ex.model": [
    {
      "id": "ex.model.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "first-order structure는 language symbol에 무엇을 부여하는가?",
      "why": "semantics의 기본 데이터이다.",
      "choices": [
        "domain 위의 관계·함수·상수 해석",
        "모든 sentence의 proof만",
        "항상 arithmetic interpretation"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.model.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "sentence ∀x∃y R(x,y)의 부정은?",
      "why": "quantifier를 뒤집고 matrix를 부정한다.",
      "choices": [
        "∃x∀y ¬R(x,y)",
        "∀x∀y ¬R(x,y)",
        "∃y∀x R(x,y)"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.model.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "∃x∀y(x=y)가 참인 nonempty structure의 domain cardinality는?",
      "why": "한 원소가 모든 원소와 같다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.model.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "first-order compactness theorem에 따르면 theory T가 satisfiable일 필요충분조건은?",
      "why": "compactness이다.",
      "choices": [
        "모든 finite subset이 satisfiable",
        "한 sentence만 satisfiable",
        "T가 finite"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.model.q05",
      "difficulty": 3,
      "language": "ko",
      "prompt": "모든 n에 대해 적어도 n개의 서로 다른 원소가 존재한다는 sentence들을 넣은 theory의 model은?",
      "why": "모든 유한 cardinality를 배제한다.",
      "choices": [
        "infinite",
        "항상 finite",
        "반드시 countable"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.model.q06",
      "difficulty": 1,
      "language": "ko",
      "prompt": "elementary equivalence의 의미는?",
      "why": "theory가 같다.",
      "choices": [
        "동일 first-order sentences를 만족",
        "항상 isomorphic",
        "같은 domain을 가짐"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.model.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "isomorphic structures는 elementary equivalent인가?",
      "why": "isomorphism invariance이다.",
      "choices": [
        "그렇다",
        "아니다",
        "finite인 경우만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.model.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "first-order formula에서 free variable이 하나도 없으면?",
      "why": "모든 변수가 bound이다.",
      "choices": [
        "sentence",
        "term",
        "relation symbol 자체"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.model.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "soundness theorem에서 T⊢φ이면?",
      "why": "formal proof는 모든 model에서 참이다.",
      "choices": [
        "T⊨φ",
        "항상 T⊨¬φ",
        "T가 inconsistent"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.model.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "completeness theorem의 T⊨φ⇒T⊢φ가 의미하는 것은?",
      "why": "Gödel completeness theorem이다.",
      "choices": [
        "semantic consequence가 syntactic derivability를 함의",
        "모든 sentence가 참",
        "모든 theory가 decidable"
      ],
      "answerIndex": 0
    }
  ],
  "ex.computability": [
    {
      "id": "ex.computability.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "decidable set의 characteristic function은?",
      "why": "membership을 알고리즘이 항상 종료해 판정한다.",
      "choices": [
        "total computable",
        "항상 partial undefined",
        "반드시 constant"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.computability.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "computably enumerable set A와 그 complement가 모두 c.e.이면 A는?",
      "why": "두 enumeration을 병렬로 실행한다.",
      "choices": [
        "decidable",
        "항상 finite",
        "항상 empty"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.computability.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "halting problem은 일반적으로?",
      "why": "diagonal argument로 증명한다.",
      "choices": [
        "undecidable",
        "decidable",
        "항상 halt"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.computability.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "finite subset of N은 decidable인가?",
      "why": "원소 목록과 비교하면 된다.",
      "choices": [
        "그렇다",
        "아니다",
        "크기가 1일 때만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.computability.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "두 decidable set의 intersection은?",
      "why": "두 characteristic function의 conjunction이다.",
      "choices": [
        "decidable",
        "항상 undecidable",
        "항상 empty"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.computability.q06",
      "difficulty": 3,
      "language": "ko",
      "prompt": "computable functions 전체를 효과적으로 total functions만 열거할 수 없는 이유는?",
      "why": "f(n)=f_n(n)+1을 구성한다.",
      "choices": [
        "diagonal total computable function이 목록 밖에 생김",
        "함수 수가 uncountable",
        "모든 함수가 partial"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.computability.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "c.e. set은 항상 decidable인가?",
      "why": "halting set이 c.e.이면서 undecidable이다.",
      "choices": [
        "아니다",
        "그렇다",
        "infinite set에서만 그렇다"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.computability.q08",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Turing reducibility A≤_T B의 의미는?",
      "why": "oracle computation의 상대적 계산가능성이다.",
      "choices": [
        "B oracle로 A를 판정 가능",
        "A⊂B",
        "A와 B가 항상 동일"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.computability.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "total computable function의 특징은?",
      "why": "totality이다.",
      "choices": [
        "모든 입력에서 종료",
        "항상 같은 값 출력",
        "유한 정의역만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.computability.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "A≤_T B, B≤_T C이면 A와 C의 관계는?",
      "why": "oracle computation을 합성한다.",
      "choices": [
        "A≤_T C",
        "C≤_T A 항상",
        "A=C 항상"
      ],
      "answerIndex": 0
    }
  ],
  "ex.scv": [
    {
      "id": "ex.scv.q01",
      "difficulty": 1,
      "language": "ko",
      "prompt": "Cⁿ의 holomorphic function은 국소적으로 어떤 전개를 갖는가?",
      "why": "다변수 holomorphicity이다.",
      "choices": [
        "복소 다변수 convergent power series",
        "실수 Taylor series만",
        "항상 polynomial"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.scv.q02",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(z,w)=z²w+3w에서 ∂f/∂z를 (2,1)에서 평가하면?",
      "why": "∂f/∂z=2zw이다.",
      "written": {
        "type": "integer",
        "expected": "4"
      }
    },
    {
      "id": "ex.scv.q03",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(z,w)=z+conj(w)는 C²에서 holomorphic인가?",
      "why": "w 방향 Cauchy–Riemann 조건이 실패한다.",
      "choices": [
        "아니다",
        "그렇다",
        "z가 0일 때만 전체 holomorphic"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.scv.q04",
      "difficulty": 2,
      "language": "ko",
      "prompt": "holomorphic f:C²→C, f(z,w)=zw의 zero set은?",
      "why": "곱이 0이면 한 좌표가 0이다.",
      "choices": [
        "두 coordinate complex lines의 합집합",
        "원점뿐",
        "전체 C²"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.scv.q05",
      "difficulty": 2,
      "language": "ko",
      "prompt": "f(z,w)=z²+w²의 complex zero set은?",
      "why": "복소수에서 두 linear factors로 분해된다.",
      "choices": [
        "w=iz 또는 w=−iz",
        "원점만",
        "z=w만"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.scv.q06",
      "difficulty": 3,
      "language": "ko",
      "prompt": "Hartogs phenomenon의 예로 n≥2에서 punctured ball의 holomorphic function은?",
      "why": "고립된 빠진 점은 removable이다.",
      "choices": [
        "ball 전체로 유일하게 연장",
        "항상 pole을 가짐",
        "연장 불가능"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.scv.q07",
      "difficulty": 2,
      "language": "ko",
      "prompt": "Cⁿ의 connected domain에서 holomorphic function이 nonempty open subset에서 0이면?",
      "why": "identity theorem이다.",
      "choices": [
        "전체에서 0",
        "항상 그 subset에서만 0",
        "n=1에서만 전체 0"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.scv.q08",
      "difficulty": 2,
      "language": "ko",
      "prompt": "C²에서 f(z,w)=z가 vanishing하는 analytic set의 complex dimension은?",
      "why": "w가 자유로운 complex line이다.",
      "written": {
        "type": "integer",
        "expected": "1"
      }
    },
    {
      "id": "ex.scv.q09",
      "difficulty": 1,
      "language": "ko",
      "prompt": "separately holomorphic function의 공동 holomorphicity에 대한 Hartogs theorem 결론은?",
      "why": "separate holomorphicity가 충분하다.",
      "choices": [
        "jointly holomorphic",
        "jointly continuous일 수 없음",
        "항상 constant"
      ],
      "answerIndex": 0
    },
    {
      "id": "ex.scv.q10",
      "difficulty": 2,
      "language": "ko",
      "prompt": "C²에서 holomorphic nonzero function의 영점이 domain 내부에 있으면 그 영점이 isolated일 수 있는가?",
      "why": "zero hypersurface와 Weierstrass preparation 성질이다.",
      "choices": [
        "아니다",
        "그렇다",
        "linear function에서만 가능"
      ],
      "answerIndex": 0
    }
  ]
};
for(const [topic,rows] of Object.entries(banks)) MA.challenge.registerTopic(topic,rows);
const mappings={
  "dixon-mortimer/3": [
    "ex.action"
  ],
  "aschbacher/2": [
    "ex.action"
  ],
  "aschbacher/5": [
    "ex.action"
  ],
  "kurzweil/3": [
    "ex.action"
  ],
  "kurzweil/4": [
    "ex.action"
  ],
  "isaacs-fgt/8": [
    "ex.action"
  ],
  "rotman-gt/3": [
    "ex.action"
  ],
  "loh/4": [
    "ex.action"
  ],
  "isaacs-fgt/1": [
    "ex.sylow"
  ],
  "rotman-gt/4": [
    "ex.sylow"
  ],
  "kurzweil/5": [
    "ex.sylow"
  ],
  "aschbacher/8": [
    "ex.sylow"
  ],
  "lyndon/1": [
    "ex.free-group"
  ],
  "lyndon/2": [
    "ex.free-group"
  ],
  "robinson/2": [
    "ex.free-group"
  ],
  "robinson/6": [
    "ex.free-group"
  ],
  "clay-margalit/4": [
    "ex.free-group"
  ],
  "rotman-gt/11": [
    "ex.free-group"
  ],
  "loh/2": [
    "ex.free-group"
  ],
  "loh/3": [
    "ex.free-group"
  ],
  "serre-trees/1": [
    "ex.tree-action"
  ],
  "clay-margalit/3": [
    "ex.tree-action"
  ],
  "lam1/1": [
    "ex.semisimple"
  ],
  "af/4": [
    "ex.semisimple"
  ],
  "farb-dennis/1": [
    "ex.semisimple"
  ],
  "herstein-ncr/2": [
    "ex.semisimple"
  ],
  "pierce/3": [
    "ex.semisimple"
  ],
  "lam1/2": [
    "ex.radical"
  ],
  "farb-dennis/2": [
    "ex.radical"
  ],
  "herstein-ncr/1": [
    "ex.radical"
  ],
  "pierce/4": [
    "ex.radical"
  ],
  "roman-ft/6": [
    "ex.galois"
  ],
  "roman-ft/7": [
    "ex.galois"
  ],
  "milne-ft/2": [
    "ex.galois"
  ],
  "milne-ft/3": [
    "ex.galois"
  ],
  "milne-ft/4": [
    "ex.galois"
  ],
  "morandi/1": [
    "ex.galois"
  ],
  "morandi/2": [
    "ex.galois"
  ],
  "roman-ft/9": [
    "ex.finite-field"
  ],
  "roman-ft/10": [
    "ex.finite-field"
  ],
  "springer-lag/2": [
    "ex.alg-group"
  ],
  "borel/1": [
    "ex.alg-group"
  ],
  "humph-lag/2": [
    "ex.alg-group"
  ],
  "milne-ag/2": [
    "ex.alg-group"
  ],
  "kassel-qg/3": [
    "ex.hopf"
  ],
  "klimyk-schmudgen/1": [
    "ex.hopf"
  ],
  "majid-qg/1": [
    "ex.hopf"
  ],
  "egno-tensor/5": [
    "ex.hopf"
  ],
  "bakalov-kirillov/1": [
    "ex.braided"
  ],
  "chari-pressley/5": [
    "ex.braided"
  ],
  "egno-tensor/8": [
    "ex.braided"
  ],
  "kassel-qg/8": [
    "ex.braided"
  ],
  "kassel-qg/13": [
    "ex.braided"
  ],
  "iwaniec-kowalski/1": [
    "ex.arith"
  ],
  "montgomery-vaughan/2": [
    "ex.arith"
  ],
  "murty-pant/1": [
    "ex.arith"
  ],
  "tenenbaum-ianp/3": [
    "ex.arith"
  ],
  "davenport-mnt/5": [
    "ex.dirichlet"
  ],
  "iwaniec-kowalski/3": [
    "ex.dirichlet"
  ],
  "montgomery-vaughan/4": [
    "ex.dirichlet"
  ],
  "montgomery-vaughan/9": [
    "ex.dirichlet"
  ],
  "murty-pant/2": [
    "ex.dirichlet"
  ],
  "tenenbaum-ianp/17": [
    "ex.dirichlet"
  ],
  "wstein/4": [
    "ex.dirichlet"
  ],
  "titchmarsh-zeta/1": [
    "ex.zeta"
  ],
  "titchmarsh-zeta/2": [
    "ex.zeta"
  ],
  "davenport-mnt/8": [
    "ex.zeta"
  ],
  "montgomery-vaughan/1": [
    "ex.zeta"
  ],
  "montgomery-vaughan/10": [
    "ex.zeta"
  ],
  "tenenbaum-ianp/10": [
    "ex.zeta"
  ],
  "tenenbaum-ianp/12": [
    "ex.zeta"
  ],
  "iwaniec-kowalski/5": [
    "ex.zeta"
  ],
  "ds/1": [
    "ex.modular"
  ],
  "wstein/1": [
    "ex.modular"
  ],
  "wstein/2": [
    "ex.modular"
  ],
  "koblitz/3": [
    "ex.modular"
  ],
  "iwaniec-kowalski/14": [
    "ex.modular"
  ],
  "bbi-metric/2": [
    "ex.length"
  ],
  "bridson-haefliger/3": [
    "ex.length"
  ],
  "gromov-metric/1": [
    "ex.length"
  ],
  "papadopoulos-metric/1": [
    "ex.length"
  ],
  "papadopoulos-metric/2": [
    "ex.length"
  ],
  "bridson-haefliger/9": [
    "ex.cat0"
  ],
  "bridson-haefliger/10": [
    "ex.cat0"
  ],
  "bridson-haefliger/12": [
    "ex.cat0"
  ],
  "bbi-metric/9": [
    "ex.cat0"
  ],
  "heinonen-metric/6": [
    "ex.metric-map"
  ],
  "heinonen-metric/10": [
    "ex.metric-map"
  ],
  "cannas-lsg/1": [
    "ex.symplectic"
  ],
  "cannas-lsg/2": [
    "ex.symplectic"
  ],
  "mcduff-salamon/2": [
    "ex.symplectic"
  ],
  "mcduff-salamon/3": [
    "ex.symplectic"
  ],
  "libermann-marle/1": [
    "ex.symplectic"
  ],
  "audin-damian/5": [
    "ex.symplectic"
  ],
  "hofer-zehnder/2": [
    "ex.capacity"
  ],
  "hofer-zehnder/5": [
    "ex.capacity"
  ],
  "mcduff-salamon/12": [
    "ex.capacity"
  ],
  "guillemin-sternberg-stp/2": [
    "ex.moment"
  ],
  "mcduff-salamon/5": [
    "ex.moment"
  ],
  "cannas-lsg/22": [
    "ex.moment"
  ],
  "libermann-marle/4": [
    "ex.moment"
  ],
  "lickorish-kt/1": [
    "ex.knot"
  ],
  "lickorish-kt/2": [
    "ex.knot"
  ],
  "rolfsen-kl/1": [
    "ex.knot"
  ],
  "rolfsen-kl/5": [
    "ex.knot"
  ],
  "lickorish-kt/12": [
    "ex.surgery"
  ],
  "rolfsen-kl/9": [
    "ex.surgery"
  ],
  "gompf-stipsicz/4": [
    "ex.surgery"
  ],
  "hr/4": [
    "ex.cardinal"
  ],
  "hr/5": [
    "ex.cardinal"
  ],
  "hr/9": [
    "ex.cardinal"
  ],
  "jech/3": [
    "ex.cardinal"
  ],
  "jech/5": [
    "ex.cardinal"
  ],
  "pinter/7": [
    "ex.cardinal"
  ],
  "pinter/8": [
    "ex.cardinal"
  ],
  "enderton/6": [
    "ex.cardinal"
  ],
  "halmos-nst/23": [
    "ex.cardinal"
  ],
  "halmos-nst/24": [
    "ex.cardinal"
  ],
  "halmos-nst/25": [
    "ex.cardinal"
  ],
  "devlin-joy/3": [
    "ex.cardinal"
  ],
  "hr/6": [
    "ex.ordinal"
  ],
  "jech/2": [
    "ex.ordinal"
  ],
  "enderton/7": [
    "ex.ordinal"
  ],
  "enderton/8": [
    "ex.ordinal"
  ],
  "halmos-nst/19": [
    "ex.ordinal"
  ],
  "halmos-nst/20": [
    "ex.ordinal"
  ],
  "halmos-nst/21": [
    "ex.ordinal"
  ],
  "pinter/9": [
    "ex.ordinal"
  ],
  "pinter/10": [
    "ex.ordinal"
  ],
  "marker-mt/1": [
    "ex.model"
  ],
  "marker-mt/2": [
    "ex.model"
  ],
  "chang-keisler/1": [
    "ex.model"
  ],
  "chang-keisler/2": [
    "ex.model"
  ],
  "chang-keisler/3": [
    "ex.model"
  ],
  "shoenfield/5": [
    "ex.model"
  ],
  "mendelson-logic/2": [
    "ex.model"
  ],
  "ebbinghaus-flum-thomas/3": [
    "ex.model"
  ],
  "vandalen-ls/2": [
    "ex.model"
  ],
  "vandalen-ls/3": [
    "ex.model"
  ],
  "soare-res/1": [
    "ex.computability"
  ],
  "soare-res/2": [
    "ex.computability"
  ],
  "boolos-burgess-jeffrey/1": [
    "ex.computability"
  ],
  "boolos-burgess-jeffrey/2": [
    "ex.computability"
  ],
  "boolos-burgess-jeffrey/3": [
    "ex.computability"
  ],
  "boolos-burgess-jeffrey/4": [
    "ex.computability"
  ],
  "boolos-burgess-jeffrey/6": [
    "ex.computability"
  ],
  "boolos-burgess-jeffrey/7": [
    "ex.computability"
  ],
  "mendelson-logic/5": [
    "ex.computability"
  ],
  "shoenfield/7": [
    "ex.computability"
  ],
  "gunning/1": [
    "ex.scv"
  ],
  "ebeling/2": [
    "ex.scv"
  ],
  "range/1": [
    "ex.scv"
  ],
  "krantz/0": [
    "ex.scv"
  ]
};
for(const [key,topics] of Object.entries(mappings)){const [book,n]=key.split('/');MA.challenge.assignTopics(book,Number(n),topics);}
})();
