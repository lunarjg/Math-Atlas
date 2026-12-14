// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "dy03.devaney.ch07.q01": {
    "source": [
      "위상 켤레를 정의하는 조건은?",
      "위상동형사상은 동역학의 합성 순서를 보존해야 한다.",
      "연속 전사만 존재",
      "위상동형사상 \\(h\\)가 \\(hf=gh\\)를 만족",
      "임의의 전단사 존재",
      "두 공간의 차원이 같음"
    ],
    "en": [
      "Which condition defines a topological conjugacy?",
      "A homeomorphism must intertwine the dynamics.",
      "A continuous surjection alone exists",
      "A homeomorphism \\(h\\) satisfies \\(hf=gh\\)",
      "An arbitrary bijection exists",
      "The spaces have equal dimension"
    ]
  },
  "dy03.devaney.ch07.q02": {
    "source": [
      "실수에서 \\(f(x)=2x+3\\)을 \\(g(y)=2y\\)로 켤레시키는 평행이동은?",
      "\\(h(x)=x+3\\)이면 \\(h(f(x))=2x+6=g(h(x))\\)이다.",
      "\\(x-3\\)",
      "\\(x+1\\)",
      "\\(x+3\\)",
      "\\(x-1\\)"
    ],
    "en": [
      "Which translation conjugates \\(f(x)=2x+3\\) to \\(g(y)=2y\\) on the real line?",
      "For \\(h(x)=x+3\\), we have \\(h(f(x))=2x+6=g(h(x))\\).",
      "\\(x-3\\)",
      "\\(x+1\\)",
      "\\(x+3\\)",
      "\\(x-1\\)"
    ]
  },
  "dy03.devaney.ch07.q03": {
    "source": [
      "실수 위에서 \\(f(x)=x^2\\)이고 위상동형 \\(h(x)=x-3\\)에 대해 \\(g=hfh^{-1}\\)라 하자. \\(g\\)로 \\(-2\\)에 가는 원소는 몇 개인가? 답은 정수로 입력하라.",
      "\\(h^{-1}(-2)=1\\)의 \\(f\\)에 의한 원상은 \\(-1,1\\)이다. 여기에 일대일 대응인 \\(h\\)를 적용하면 원상 두 개를 얻는다."
    ],
    "en": [
      "Let \\(f(x)=x^2\\) on \\(\\mathbb R\\), and let \\(g=hfh^{-1}\\) for the homeomorphism \\(h(x)=x-3\\). How many preimages under \\(g\\) does \\(-2\\) have? Enter an integer.",
      "Target \\(-2\\) corresponds to \\(h^{-1}(-2)=1\\), whose \\(f\\)-preimages are \\(-1,1\\). Applying \\(h\\) bijectively gives two preimages."
    ]
  },
  "dy03.devaney.ch07.q04": {
    "source": [
      "\\(h(x)=-x+4\\), \\(f(x)=x+7\\)이고 \\(g=hfh^{-1}\\)이다. \\(g(0)\\)은? 답은 정수로 입력하라.",
      "\\(h^{-1}(0)=4\\), \\(f(4)=11\\), \\(h(11)=-7\\)이다."
    ],
    "en": [
      "Let \\(h(x)=-x+4\\), \\(f(x)=x+7\\), and \\(g=hfh^{-1}\\). Find \\(g(0)\\). Enter an integer.",
      "\\(h^{-1}(0)=4\\), \\(f(4)=11\\), and \\(h(11)=-7\\)."
    ]
  },
  "dy03.devaney.ch07.q05": {
    "source": [
      "반켤레를 연속 전사 \\(h\\)와 관계식 \\(hf=gh\\)로 정의하면, 모든 위상 켤레는 반켤레이다.",
      "위상동형사상은 연속 전사이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a semiconjugacy is a continuous surjection \\(h\\) satisfying \\(hf=gh\\), every topological conjugacy is a semiconjugacy.",
      "Every homeomorphism is a continuous surjection.",
      "True",
      "False"
    ]
  },
  "dy03.devaney.ch07.q06": {
    "source": [
      "원 위의 \\(f(z)=z^2\\), \\(g(z)=z^3\\)에 대해 \\(hf=gh\\)인 위상동형사상이 존재할 수 없는 이유는?",
      "고정점은 각각 \\(z=1\\)과 \\(z=\\pm1\\)이다. 켤레는 고정점 수를 보존한다.",
      "둘 다 전사이기 때문",
      "둘 다 비단사이기 때문",
      "원이 콤팩트하기 때문",
      "고정점 수가 다르기 때문"
    ],
    "en": [
      "Why can no homeomorphism satisfy \\(hf=gh\\) for the circle maps \\(f(z)=z^2\\) and \\(g(z)=z^3\\)?",
      "Their fixed points are respectively \\(z=1\\) and \\(z=\\pm1\\). Conjugacy preserves fixed-point counts.",
      "Both are surjective",
      "Both are noninjective",
      "The circle is compact",
      "Their fixed-point counts differ"
    ]
  },
  "dy03.devaney.ch07.q07": {
    "source": [
      "유한 이산 공간에서 \\(f\\)는 길이 6인 한 순환이고 \\(g\\)는 길이 4인 한 순환이다. \\(f\\)에서 \\(g\\)로의 반켤레에 대한 판정은?",
      "\\(f^6(x)=x\\)이면 \\(g^6(h(x))=h(x)\\)이어야 하지만 최소주기 4는 6을 나누지 않는다.",
      "존재하지 않는다",
      "정확히 4개 존재한다",
      "정확히 6개 존재한다",
      "모든 전사가 반켤레이다"
    ],
    "en": [
      "On finite discrete spaces, \\(f\\) is a single 6-cycle and \\(g\\) a single 4-cycle. Which statement about a semiconjugacy from \\(f\\) to \\(g\\) is correct?",
      "Since \\(f^6(x)=x\\), we would have \\(g^6(h(x))=h(x)\\), but the least period 4 does not divide 6.",
      "None exists",
      "Exactly four exist",
      "Exactly six exist",
      "Every surjection is a semiconjugacy"
    ]
  },
  "dy03.devaney.ch07.q08": {
    "source": [
      "\\(X=\\{0,1\\}^{\\mathbb N}\\)에서 왼쪽 이동 \\(\\sigma\\)와 첫 기호를 지우는 사상 \\(h=\\sigma\\)를 생각하자. 옳은 것은?",
      "\\(h\\)는 연속 전사이고 이동과 가환하지만, 첫 기호만 다른 두 점을 동일시한다.",
      "켤레이지만 반켤레가 아니다",
      "반켤레이지만 켤레가 아니다",
      "전사가 아니다",
      "이동과 가환하지 않는다"
    ],
    "en": [
      "On \\(X=\\{0,1\\}^{\\mathbb N}\\), let \\(\\sigma\\) be the left shift and \\(h=\\sigma\\) delete the first symbol. Which is correct?",
      "The map \\(h\\) is a continuous surjection commuting with the shift, but identifies sequences differing only in their first symbol.",
      "A conjugacy but not a semiconjugacy",
      "A semiconjugacy but not a conjugacy",
      "Not surjective",
      "Does not commute with the shift"
    ]
  },
  "dy03.devaney.ch07.q09": {
    "source": [
      "유한 순열 \\(f\\)는 길이 2, 3, 6인 순환을 각각 하나씩 가진다. \\(f^6\\)의 고정점 수에서 \\(f^2\\)와 \\(f^3\\)의 고정점 집합의 합집합 크기를 빼면? 답은 정수로 입력하라.",
      "\\(f^6\\)은 11점을 고정하고 합집합은 길이 2, 3인 순환의 5점이다. 차는 6이다."
    ],
    "en": [
      "A finite permutation \\(f\\) has one cycle of each length 2, 3, and 6. Subtract the size of the union of the fixed-point sets of \\(f^2\\) and \\(f^3\\) from the number of fixed points of \\(f^6\\). Enter an integer.",
      "\\(f^6\\) fixes 11 points, and the union consists of the five points on the 2- and 3-cycles. The difference is 6."
    ]
  },
  "dy03.devaney.ch08.q01": {
    "source": [
      "위상적 전이성의 열린집합 정의는?",
      "임의의 비어 있지 않은 열린집합 쌍 사이에 양의 반복으로 이동하는 점이 있어야 한다.",
      "모든 점이 고정된다",
      "모든 궤도가 주기적이다",
      "임의의 비어 있지 않은 열린집합 \\(U,V\\)에 대해 어떤 \\(n\\ge1\\)에서 \\(f^n(U)\\cap V\\ne\\varnothing\\)",
      "모든 열린집합이 불변이다"
    ],
    "en": [
      "What is the open-set definition of topological transitivity?",
      "For every pair of nonempty open sets, some point of the first must enter the second under a positive iterate.",
      "Every point is fixed",
      "Every orbit is periodic",
      "For any nonempty open sets \\(U,V\\), some \\(n\\ge1\\) satisfies \\(f^n(U)\\cap V\\ne\\varnothing\\)",
      "Every open set is invariant"
    ]
  },
  "dy03.devaney.ch08.q02": {
    "source": [
      "한쪽 이진 전이동 공간에서 유한 단어로 시작하는 원통집합마다 주기점이 존재하는 이유는?",
      "지정된 단어를 무한 반복하면 그 원통에 속하는 주기점이 된다.",
      "지정 단어를 무한 반복할 수 있다",
      "모든 수열이 주기적이다",
      "모든 원통은 한 점이다",
      "이동은 항등사상이다"
    ],
    "en": [
      "Why does every cylinder specified by a finite word in the one-sided full binary shift contain a periodic point?",
      "Repeating the specified word indefinitely produces a periodic point in the cylinder.",
      "The specified word can be repeated indefinitely",
      "Every sequence is periodic",
      "Every cylinder is a singleton",
      "The shift is the identity"
    ]
  },
  "dy03.devaney.ch08.q03": {
    "source": [
      "\\(X\\)가 서로소인 원 \\(C_1,C_2\\)의 합집합이고 한 사상이 두 원을 교환하지 않고 각각 무리각 회전시킨다. \\(C_1\\)에서 출발한 순방향 궤도는 몇 개의 연결 성분을 방문할 수 있는가? 답은 정수로 입력하라.",
      "궤도는 불변인 \\(C_1\\)을 벗어나지 않으므로 한 연결 성분만 방문한다. 각 원에 조밀한 궤도가 있어도 합집합 위에서 전이적일 필요는 없다."
    ],
    "en": [
      "Let \\(X\\) be two disjoint circles \\(C_1,C_2\\), and let a map rotate each \\(C_i\\) by an irrational angle without exchanging the circles. How many components can a forward orbit starting on \\(C_1\\) visit? Enter an integer.",
      "The orbit remains in the invariant component \\(C_1\\), so it visits only one component. Each circle can have dense orbits without the union being transitive."
    ]
  },
  "dy03.devaney.ch08.q04": {
    "source": [
      "이진 수열의 거리 \\(d(x,y)=2^{-k}\\)에서 \\(k\\)는 처음 다른 기호의 인덱스(0부터)이다. 처음 다른 인덱스가 9인 두 수열이 이동 후 처음 거리 1에 도달하는 반복 횟수는? 답은 정수로 입력하라.",
      "9번 이동하면 처음 다른 기호가 인덱스 0에 온다."
    ],
    "en": [
      "For binary sequences use \\(d(x,y)=2^{-k}\\), where \\(k\\) is the first differing index, starting at zero. If two sequences first differ at index 9, after how many shifts does their distance first reach 1? Enter an integer.",
      "After nine shifts the first differing symbol reaches index zero."
    ]
  },
  "dy03.devaney.ch08.q05": {
    "source": [
      "유한 이산 공간의 한 순환 순열은 위상적으로 전이적이지만 초기조건에 민감하지 않다.",
      "모든 점은 서로의 궤도에 속하지만 한 점만 포함하는 열린 근방에서는 다른 초기조건을 선택할 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "A single cyclic permutation of a finite discrete space is topologically transitive but not sensitive to initial conditions.",
      "Every point lies on the orbit of every other point, but a singleton neighborhood contains no distinct initial condition.",
      "True",
      "False"
    ]
  },
  "dy03.devaney.ch08.q06": {
    "source": [
      "원 위의 무리수 회전은 전이적이다. Devaney 혼돈이 아닌 이유를 가장 정확히 설명한 것은?",
      "무리수 회전에는 주기점이 없고 표준 원 거리에서 등거리사상이므로 민감성도 없다.",
      "전이성이 없기 때문",
      "연속성이 없기 때문",
      "주기점은 조밀하지만 민감성이 없기 때문",
      "주기점이 없고 민감성도 없기 때문"
    ],
    "en": [
      "An irrational rotation of the circle is transitive. Which best explains why it is not Devaney chaotic?",
      "An irrational rotation has no periodic points and is an isometry in the standard circle metric, so it is not sensitive either.",
      "It lacks transitivity",
      "It is discontinuous",
      "Periodic points are dense but sensitivity fails",
      "It has no periodic points and lacks sensitivity"
    ]
  },
  "dy03.devaney.ch08.q07": {
    "source": [
      "연속 사상 \\(f\\)가 콤팩트 거리공간 \\(X\\)에서 전이적이고 주기점이 조밀하다. 연속 전사 반켤레 \\(h:X\\to Y\\)의 상 \\(Y\\)는 무한 거리공간이다. 유도된 연속 사상 \\(g\\)에 대해 옳은 것은?",
      "열린집합의 역상으로 전이성이 내려가고 주기점의 상은 주기점이므로 조밀하다. 무한 거리공간에서 두 조건은 민감성을 함의한다.",
      "전이성만 보장된다",
      "전이성, 조밀한 주기점, 민감성이 모두 성립한다",
      "주기점이 반드시 사라진다",
      "민감성은 반드시 실패한다"
    ],
    "en": [
      "A continuous map \\(f\\) on a compact metric space \\(X\\) is transitive and has dense periodic points. A continuous surjective semiconjugacy \\(h:X\\to Y\\) has an infinite metric space as its image. What holds for the induced continuous map \\(g\\)?",
      "Transitivity descends via preimages of open sets, and images of periodic points are periodic and dense. On an infinite metric space these two conditions imply sensitivity.",
      "Only transitivity is guaranteed",
      "Transitivity, dense periodic points, and sensitivity all hold",
      "Periodic points necessarily disappear",
      "Sensitivity necessarily fails"
    ]
  },
  "dy03.devaney.ch08.q08": {
    "source": [
      "연속된 두 개의 1을 금지한 단방향 이진 부분 시프트에서, \\(101\\)로 시작하는 원통을 시프트해 \\(1001\\)로 시작하는 원통과 만나게 하는 최소 양의 횟수 \\(n\\)은?",
      "\\(n=1\\)에서는 \\(101\\)의 두 번째 기호가 0이어서 겹치는 부분이 맞지 않는다. \\(n=2\\)에서는 공통 기호가 1이고 이어 붙인 \\(101001\\)은 허용된다. 뒤에 0을 계속 붙이면 원하는 점을 얻는다.",
      "\\(n=1\\)",
      "\\(n=3\\)",
      "\\(n=2\\)",
      "그런 반복은 없다."
    ],
    "en": [
      "In the one-sided binary subshift forbidding adjacent ones, what is the least positive \\(n\\) for which the \\(n\\)-th shift of the cylinder beginning with \\(101\\) meets the cylinder beginning with \\(1001\\)?",
      "At \\(n=1\\) the overlapping symbols disagree because the second symbol of \\(101\\) is zero. At \\(n=2\\), the common symbol is one and the concatenated overlap \\(101001\\) is admissible; append zeros to get a point.",
      "\\(n=1\\)",
      "\\(n=3\\)",
      "\\(n=2\\)",
      "There is no such iterate."
    ]
  },
  "dy03.devaney.ch08.q09": {
    "source": [
      "인접한 두 1을 금지하는 한쪽 이진 부분이동에서 최소주기 4인 점의 수는? 답은 정수로 입력하라.",
      "순환 경계까지 검사하면 길이 4 단어는 0000, 1000, 0100, 0010, 0001, 1010, 0101이다. 주기 1 또는 2인 세 단어를 제외하면 4개이다."
    ],
    "en": [
      "How many points of least period 4 are in the one-sided binary subshift forbidding adjacent ones? Enter an integer.",
      "Checking the cyclic boundary gives the words 0000, 1000, 0100, 0010, 0001, 1010, 0101. Removing the three words of period 1 or 2 leaves four."
    ]
  }
});
