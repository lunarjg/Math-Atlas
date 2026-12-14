// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fg04.dixon.ch01.q01": {
    "source": [
      "순열 \\((1\\,4\\,2)(3\\,5)\\)의 위수는?",
      "서로소 순환의 길이 3과 2의 최소공배수는 6이다.",
      "2",
      "3",
      "6",
      "5"
    ],
    "en": [
      "What is the order of \\((1\\,4\\,2)(3\\,5)\\)?",
      "The least common multiple of the disjoint cycle lengths 3 and 2 is 6.",
      "2",
      "3",
      "6",
      "5"
    ]
  },
  "fg04.dixon.ch01.q02": {
    "source": [
      "\\(S_5\\)가 2원소 부분집합에 자연스럽게 작용할 때 한 점의 안정자 위수는?",
      "부분집합과 여집합 내부를 독립적으로 순열하므로 \\(2!3!=12\\)이다.",
      "6",
      "12",
      "20",
      "24"
    ],
    "en": [
      "What is the order of a point stabilizer in the natural action of \\(S_5\\) on two-element subsets?",
      "The subset and its complement can be permuted independently, giving \\(2!3!=12\\).",
      "6",
      "12",
      "20",
      "24"
    ]
  },
  "fg04.dixon.ch01.q03": {
    "source": [
      "군 \\(G\\)의 작용에서 점 \\(x\\)의 안정자가 \\(H\\)이다. 점 \\(gx\\)의 안정자는?",
      "\\(a(gx)=gx\\)는 \\(g^{-1}ag\\in H\\)와 동치이다.",
      "\\(H\\)",
      "\\(gH\\)",
      "\\(g^{-1}Hg\\)",
      "\\(gHg^{-1}\\)"
    ],
    "en": [
      "In a group action, the stabilizer of \\(x\\) is \\(H\\). What is the stabilizer of \\(gx\\)?",
      "The equality \\(a(gx)=gx\\) is equivalent to \\(g^{-1}ag\\in H\\).",
      "\\(H\\)",
      "\\(gH\\)",
      "\\(g^{-1}Hg\\)",
      "\\(gHg^{-1}\\)"
    ]
  },
  "fg04.dixon.ch01.q04": {
    "source": [
      "\\(C_{12}\\)가 자기 자신에 왼쪽 평행이동으로 작용한다. 항등원이 아닌 원소 하나가 고정하는 점의 수는? 답은 정수로 입력하라.",
      "왼쪽 소거가 아니라 오른쪽 소거를 적용하면 고정점이 존재할 경우 작용 원소가 항등원이어야 한다."
    ],
    "en": [
      "Let \\(C_{12}\\) act on itself by left translation. How many points does a nonidentity element fix? Enter an integer.",
      "Right cancellation shows that an element with a fixed point must be the identity."
    ]
  },
  "fg04.dixon.ch01.q05": {
    "source": [
      "충실한 추이적 작용의 모든 점 안정자는 자명하다.",
      "\\(S_3\\)의 세 점에 대한 자연 작용은 충실하고 추이적이지만 안정자의 위수는 2이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every point stabilizer in a faithful transitive action is trivial.",
      "The natural action of \\(S_3\\) on three points is faithful and transitive, but its point stabilizers have order 2.",
      "True",
      "False"
    ]
  },
  "fg04.dixon.ch01.q06": {
    "source": [
      "\\(S_4\\)가 네 점의 세 가지 비순서 2+2 분할에 작용한다. 작용의 핵은?",
      "세 이중 전치와 항등원은 모든 분할을 고정한다. 전치와 3-순환의 유도 작용이 각각 전치와 3-순환이므로 상은 \\(S_3\\)이고 핵의 위수는 4이다.",
      "\\(A_4\\)",
      "\\(\\{1\\}\\)",
      "\\(\\{1,(12)(34),(13)(24),(14)(23)\\}\\)",
      "\\(S_4\\)"
    ],
    "en": [
      "Let \\(S_4\\) act on the three unordered partitions of four points into two pairs. What is the kernel?",
      "The identity and three double transpositions fix every partition. A transposition and a 3-cycle induce a transposition and a 3-cycle, so the image is \\(S_3\\) and the kernel has order 4.",
      "\\(A_4\\)",
      "\\(\\{1\\}\\)",
      "\\(\\{1,(12)(34),(13)(24),(14)(23)\\}\\)",
      "\\(S_4\\)"
    ]
  },
  "fg04.dixon.ch01.q07": {
    "source": [
      "유한군 \\(G\\)가 7점에 추이적으로 작용하며 \\(|G|=21\\)이다. 반드시 성립하는 것은?",
      "Sylow 7-부분군은 유일하다. 안정자 위수는 3이므로 이 부분군의 비항등원은 어떤 점도 고정하지 않으며, 위수 7이므로 정칙적으로 작용한다.",
      "작용의 핵은 위수 3이다.",
      "Sylow 7-부분군은 정칙적으로 작용한다.",
      "모든 점 안정자는 서로 다르다.",
      "군은 반드시 비가환이다."
    ],
    "en": [
      "A finite group \\(G\\) of order 21 acts transitively on seven points. Which statement must hold?",
      "The Sylow 7-subgroup is unique. Point stabilizers have order 3, so no nonidentity element of that subgroup fixes a point; its order 7 makes its action regular.",
      "The kernel has order 3.",
      "The Sylow 7-subgroup acts regularly.",
      "All point stabilizers are distinct.",
      "The group must be nonabelian."
    ]
  },
  "fg04.dixon.ch01.q08": {
    "source": [
      "\\(S_5\\)가 서로 다른 두 점의 순서쌍에 작용한다. 점 \\((1,2)\\)의 안정자가 이 전체 순서쌍 집합에 갖는 궤도 수는? 답은 정수로 입력하라.",
      "1,2만 쓰는 순서쌍 2개는 각각 고정된다. 나머지 세 점 중 하나를 쓰는 경우 고정된 점과 위치의 선택으로 4개 궤도가 생긴다. 두 점 모두 나머지에서 고르면 1개 궤도이다. 합은 7이다."
    ],
    "en": [
      "Let \\(S_5\\) act on ordered pairs of distinct points. How many orbits does the stabilizer of \\((1,2)\\) have on the entire set of ordered pairs? Enter an integer.",
      "The two pairs using only 1 and 2 are fixed individually. Pairs using exactly one of the other three points give four orbits, determined by the fixed point and its position. Pairs using two of the other points form one orbit. The total is 7."
    ]
  },
  "fg04.dixon.ch01.q09": {
    "source": [
      "\\(D_8=\\langle r,s\\mid r^4=s^2=1,srs=r^{-1}\\rangle\\)이 \\(H=\\langle s\\rangle\\)의 왼쪽 잉여류에 작용한다. 정확히 두 점을 고정하는 군 원소의 수는? 답은 정수로 입력하라.",
      "잉여류는 \\(r^iH\\)이다. 비자명한 회전은 고정점이 없다. 반사 \\(r^js\\)의 고정점 조건은 \\(2i\\equiv j\\pmod4\\)이므로 짝수 \\(j\\) 두 개만 각각 두 점을 고정한다."
    ],
    "en": [
      "Let \\(D_8=\\langle r,s\\mid r^4=s^2=1,srs=r^{-1}\\rangle\\) act on the left cosets of \\(H=\\langle s\\rangle\\). How many group elements fix exactly two points? Enter an integer.",
      "The cosets are \\(r^iH\\). Nonidentity rotations have no fixed points. A reflection \\(r^js\\) fixes a coset exactly when \\(2i\\equiv j\\pmod4\\), so precisely the two even values of \\(j\\) give two fixed points."
    ]
  },
  "fg04.dixon.ch02.q01": {
    "source": [
      "\\(C_3\\times C_4\\)가 각각의 정칙 작용의 곱으로 작용하는 집합의 크기는?",
      "곱집합의 크기는 \\(3\\cdot4=12\\)이다.",
      "3",
      "4",
      "7",
      "12"
    ],
    "en": [
      "What is the degree of the product of the regular actions of \\(C_3\\) and \\(C_4\\)?",
      "The Cartesian product has size \\(3\\cdot4=12\\).",
      "3",
      "4",
      "7",
      "12"
    ]
  },
  "fg04.dixon.ch02.q02": {
    "source": [
      "\\(\\mathbb F_5\\) 위 아핀 순열 \\(x\\mapsto 2x+1\\)의 고정점은?",
      "\\(x=2x+1\\)에서 \\(x=-1=4\\)이다.",
      "0",
      "1",
      "4",
      "3"
    ],
    "en": [
      "What is the fixed point of the affine permutation \\(x\\mapsto 2x+1\\) on \\(\\mathbb F_5\\)?",
      "Solving \\(x=2x+1\\) gives \\(x=-1=4\\).",
      "0",
      "1",
      "4",
      "3"
    ]
  },
  "fg04.dixon.ch02.q03": {
    "source": [
      "\\(S_3\\wr S_2\\)가 두 개의 크기 \\(3\\)인 블록 위에서 자연스럽게 작용한다. 두 블록의 집합 위에 유도되는 작용의 핵의 위수는?",
      "두 블록을 각각 보존하는 원소는 내부의 두 \\(S_3\\) 성분을 독립적으로 택한 것이므로 위수는 \\(6^2=36\\)이다.",
      "6",
      "9",
      "12",
      "36"
    ],
    "en": [
      "Let \\(S_3\\wr S_2\\) act in its natural imprimitive action on two blocks of size \\(3\\). What is the order of the kernel of the induced action on the set of two blocks?",
      "An element in the kernel preserves each block setwise and has an independent \\(S_3\\) component inside each block, giving order \\(6^2=36\\).",
      "6",
      "9",
      "12",
      "36"
    ]
  },
  "fg04.dixon.ch02.q04": {
    "source": [
      "\\(GL_3(\\mathbb F_2)\\)가 0이 아닌 벡터에 자연스럽게 작용한다. 궤도의 크기는? 답은 정수로 입력하라.",
      "모든 비영벡터는 기저로 확장되므로 추이적이다. 크기는 \\(2^3-1=7\\)이다."
    ],
    "en": [
      "What is the orbit size of a nonzero vector under the natural action of \\(GL_3(\\mathbb F_2)\\)? Enter an integer.",
      "Every nonzero vector extends to a basis, so the action is transitive and the orbit has size \\(2^3-1=7\\)."
    ]
  },
  "fg04.dixon.ch02.q05": {
    "source": [
      "두 비자명한 유한 집합 위의 추이적 순열군의 직접곱은 곱집합에 성분별로 작용할 때 원시적이다.",
      "첫 번째 좌표가 같은 점들의 집합이 비자명한 블록계를 이룬다.",
      "참",
      "거짓"
    ],
    "en": [
      "The direct product of transitive permutation groups on two finite sets of size greater than one is primitive in its coordinatewise action on the Cartesian product.",
      "The fibers of the first coordinate form a nontrivial system of blocks.",
      "True",
      "False"
    ]
  },
  "fg04.dixon.ch02.q06": {
    "source": [
      "\\(\\mathbb F_7\\) 위에서 평행이동과 \\(x\\mapsto 2x\\)로 생성된 군의 서로 다른 점의 순서쌍에 대한 궤도 수는?",
      "평행이동으로 첫 좌표를 0으로 만들 수 있다. 차이는 \\(\\langle2\\rangle=\\{1,2,4\\}\\)의 곱셈 작용을 받으므로 비영 차이 6개가 두 궤도로 나뉜다.",
      "1",
      "2",
      "3",
      "6"
    ],
    "en": [
      "On \\(\\mathbb F_7\\), let the group be generated by all translations and \\(x\\mapsto 2x\\). How many orbits does it have on ordered pairs of distinct points?",
      "Translation normalizes the first coordinate to zero. Differences are acted on by multiplication by \\(\\langle2\\rangle=\\{1,2,4\\}\\), splitting the six nonzero differences into two orbits.",
      "1",
      "2",
      "3",
      "6"
    ]
  },
  "fg04.dixon.ch02.q07": {
    "source": [
      "\\(S_3\\)가 \\(\\{1,2,3\\}^2\\)에 대각으로 작용한다. 좌표 교환 \\(\\tau\\)를 추가하고 \\((12)_\\Delta\\)를 \\((12)\\)의 대각 작용이라 하자. 점 \\((1,2)\\)의 안정자군은?",
      "좌표를 교환하지 않으면 두 점을 각각 고정하는 항등 순열만 가능하다. 좌표를 교환한다면 \\((2,1)\\)을 \\((1,2)\\)로 보내도록 대각으로 \\((12)\\)를 적용하는 방법만 가능하다.",
      "\\(\\{1\\}\\)",
      "\\(\\langle\\tau\\rangle\\)",
      "\\(\\langle(12)_\\Delta\\tau\\rangle\\)",
      "\\(\\langle(12)_\\Delta\\rangle\\)"
    ],
    "en": [
      "Let \\(S_3\\) act diagonally on \\(\\{1,2,3\\}^2\\). Adjoin the coordinate swap \\(\\tau\\), and let \\((12)_\\Delta\\) denote the diagonal action of \\((12)\\). What is the stabilizer of \\((1,2)\\)?",
      "Without a coordinate swap, only the identity permutation fixes both points. With a swap, only applying \\((12)\\) diagonally returns \\((2,1)\\) to \\((1,2)\\).",
      "\\(\\{1\\}\\)",
      "\\(\\langle\\tau\\rangle\\)",
      "\\(\\langle(12)_\\Delta\\tau\\rangle\\)",
      "\\(\\langle(12)_\\Delta\\rangle\\)"
    ]
  },
  "fg04.dixon.ch02.q08": {
    "source": [
      "\\(C_2\\wr C_3\\)의 6점 비원시 작용에서 정확히 네 점을 고정하는 원소의 수는? 답은 정수로 입력하라.",
      "블록을 비자명하게 순환시키면 고정점이 없다. 블록을 모두 보존하는 원소는 세 블록 중 정확히 하나에서 전치해야 하므로 3개이다."
    ],
    "en": [
      "In the six-point imprimitive action of \\(C_2\\wr C_3\\), how many elements fix exactly four points? Enter an integer.",
      "A nontrivial rotation of the blocks fixes no points. An element preserving every block must swap the points in exactly one of the three blocks, giving three elements."
    ]
  },
  "fg04.dixon.ch02.q09": {
    "source": [
      "\\(GL_2(\\mathbb F_3)\\)가 1차원 부분공간들의 집합에 작용한다. 유도된 순열군의 위수는? 답은 정수로 입력하라.",
      "군의 위수는 \\((9-1)(9-3)=48\\)이다. 모든 직선을 보존하는 행렬은 두 기저 직선 때문에 대각행렬이고 두 기저벡터의 합이 생성하는 직선 때문에 스칼라행렬이다. 핵의 위수는 2이므로 상의 위수는 24이다."
    ],
    "en": [
      "What is the order of the permutation group induced by \\(GL_2(\\mathbb F_3)\\) on the set of one-dimensional subspaces? Enter an integer.",
      "The group has order \\((9-1)(9-3)=48\\). A matrix fixing every line is diagonal in a chosen basis and must be scalar because it fixes the line spanned by the sum of the basis vectors. The kernel has order 2, so the image has order 24."
    ]
  }
});
