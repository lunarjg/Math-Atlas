// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "fg11.dixon.ch06.q01": {
    "source": [
      "Steiner 계 \\(S(3,4,10)\\)의 정의에서 각 3점 부분집합을 포함하는 블록 수는?",
      "정의에 의해 정확히 하나이다.",
      "1",
      "2",
      "3",
      "4"
    ],
    "en": [
      "In a Steiner system \\(S(3,4,10)\\), how many blocks contain each 3-subset?",
      "By definition, exactly one block contains each such subset.",
      "1",
      "2",
      "3",
      "4"
    ]
  },
  "fg11.dixon.ch06.q02": {
    "source": [
      "Witt 계 \\(S(5,8,24)\\)에서 고정된 4점을 포함하는 블록 수는?",
      "남은 20점을 각 블록이 4개씩 분할하므로 5이다.",
      "4",
      "6",
      "5",
      "8"
    ],
    "en": [
      "In the Witt design \\(S(5,8,24)\\), how many blocks contain a fixed 4-subset?",
      "The blocks partition the remaining 20 points into sets of four, giving 5.",
      "4",
      "6",
      "5",
      "8"
    ]
  },
  "fg11.dixon.ch06.q03": {
    "source": [
      "표준 12점 작용에서 \\(M_{12}\\)의 추이성은?",
      "이 작용은 예리한 5중 추이 작용이다.",
      "2",
      "3",
      "4",
      "5"
    ],
    "en": [
      "What is the degree of transitivity of \\(M_{12}\\) in its standard action on 12 points?",
      "This action is sharply 5-transitive.",
      "2",
      "3",
      "4",
      "5"
    ]
  },
  "fg11.dixon.ch06.q04": {
    "source": [
      "Steiner 계 \\(S(2,3,15)\\)의 블록 수를 구하라. 답은 정수로 입력하라.",
      "점 쌍 105개를 블록당 3개씩 세면 35이다."
    ],
    "en": [
      "Find the number of blocks in a Steiner system \\(S(2,3,15)\\). Enter an integer.",
      "Count the 105 pairs, three per block, to obtain 35."
    ]
  },
  "fg11.dixon.ch06.q05": {
    "source": [
      "Steiner 계 \\(S(4,7,23)\\)에서 서로 다른 두 블록이 4점을 공유할 수 있다.",
      "공유한 4점은 유일한 블록에 속해야 하므로 불가능하다.",
      "참",
      "거짓"
    ],
    "en": [
      "Two distinct blocks of a Steiner system \\(S(4,7,23)\\) can share four points.",
      "A shared 4-subset would belong to two blocks, contradicting uniqueness.",
      "True",
      "False"
    ]
  },
  "fg11.dixon.ch06.q06": {
    "source": [
      "가상의 Steiner 계 \\(S(3,5,17)\\)에 대한 정수 조건 검토로 옳은 것은?",
      "고정된 한 점을 포함하는 블록 수는 \\(\\binom{16}{2}/\\binom{4}{2}=20\\)이지만 전체 블록 수는 \\(680/10=68\\)이다. 고정된 두 점을 포함하는 블록 수는 15/3=5이다. 따라서 이 수들은 모순을 주지 않는다.",
      "점당 블록 수가 정수가 아니다.",
      "쌍당 블록 수가 정수가 아니다.",
      "전체 블록 수가 정수가 아니다.",
      "제시된 세 정수 조건으로는 비존재를 결론낼 수 없다."
    ],
    "en": [
      "Which statement correctly assesses the integrality conditions for a hypothetical Steiner system \\(S(3,5,17)\\)?",
      "The necessary counts are 20 through a point, 5 through a pair, and 68 in total; these counts alone give no contradiction.",
      "The replication number is nonintegral.",
      "The number through a pair is nonintegral.",
      "The total number is nonintegral.",
      "None of these three integrality conditions proves nonexistence."
    ]
  },
  "fg11.dixon.ch06.q07": {
    "source": [
      "Witt 설계 \\(S(5,8,24)\\)에서 두 점을 고정한다. 두 점을 모두 포함하는 블록에서 두 점을 삭제하여 남은 22점 위에 얻는 설계는?",
      "남은 임의의 세 점을 고정한 두 점과 합치면 다섯 점이 된다. 그 다섯 점을 포함하는 원래 블록은 유일하므로 삭제한 뒤 각 세 점은 유일한 크기 6의 블록에 속한다.",
      "\\(S(2,6,22)\\)",
      "\\(S(3,6,22)\\)",
      "\\(S(3,7,22)\\)",
      "\\(S(4,6,22)\\)"
    ],
    "en": [
      "In the Witt design \\(S(5,8,24)\\), fix two points. Keep the blocks containing both points and delete them from those blocks. Which design on the other 22 points results?",
      "Adding the fixed pair to any triple of remaining points gives a 5-set in a unique original block. After deletion each triple is therefore in a unique block of size 6.",
      "\\(S(2,6,22)\\)",
      "\\(S(3,6,22)\\)",
      "\\(S(3,7,22)\\)",
      "\\(S(4,6,22)\\)"
    ]
  },
  "fg11.dixon.ch06.q08": {
    "source": [
      "Witt 계 \\(S(5,6,12)\\)에서 고정된 블록과 정확히 4점을 공유하는 다른 블록 수는? 답은 정수로 입력하라.",
      "각 4점 집합은 8/2=4개 블록에 속한다. 고정 블록을 빼면 3개이고 다른 블록은 5점을 공유할 수 없으므로 \\(15\\cdot3=45\\)이다."
    ],
    "en": [
      "In the Witt design \\(S(5,6,12)\\), how many other blocks meet a fixed block in exactly four points? Enter an integer.",
      "Each 4-subset lies in 8/2=4 blocks. Exclude the fixed block; no other block meets it in five points, so the count is \\(15\\cdot3=45\\)."
    ]
  },
  "fg11.dixon.ch06.q09": {
    "source": [
      "표준 24점 작용의 \\(M_{24}\\)에서 순서 있는 5점 튜플의 안정자 차수에서 순서 있는 4점 튜플의 안정자 차수를 빼라. 군의 차수는 244823040이다. 답은 정수로 입력하라.",
      "5중 추이성에 의해 안정자 차수는 각각 48과 960이므로 차이는 -912이다."
    ],
    "en": [
      "In the standard 24-point action of \\(M_{24}\\), subtract the order of an ordered 4-tuple stabilizer from that of an ordered 5-tuple stabilizer. The group has order 244823040. Enter an integer.",
      "By 5-transitivity the stabilizer orders are 48 and 960, respectively, giving -912."
    ]
  },
  "fg11.dixon.ch07.q01": {
    "source": [
      "3중 추이 군에서 한 점의 안정자는 나머지 점들 위에서 어떤 작용을 하는가?",
      "첫 점을 고정한 순서 있는 3점 튜플에 추이성을 적용하면 2중 추이성이 나온다.",
      "정칙 작용",
      "2중 추이 작용",
      "자명한 작용",
      "반드시 예리한 2중 추이 작용"
    ],
    "en": [
      "In a 3-transitive group, how does a point stabilizer act on the remaining points?",
      "Apply transitivity to ordered triples with the first point fixed to obtain 2-transitivity.",
      "Regularly",
      "2-transitively",
      "Trivially",
      "Necessarily sharply 2-transitively"
    ]
  },
  "fg11.dixon.ch07.q02": {
    "source": [
      "차수 9의 예리한 2중 추이 순열군의 군 차수는?",
      "서로 다른 순서 있는 점 쌍마다 군 원소가 하나씩 대응하므로 72이다.",
      "36",
      "81",
      "72",
      "90"
    ],
    "en": [
      "What is the order of a sharply 2-transitive permutation group of degree 9?",
      "There is one group element for each ordered pair of distinct points, giving 72.",
      "36",
      "81",
      "72",
      "90"
    ]
  },
  "fg11.dixon.ch07.q03": {
    "source": [
      "유한체 \\(\\mathbb F_7\\) 위의 아핀 군 \\(x\\mapsto ax+b\\), \\(a\\ne0\\)에서 서로 다른 두 점을 모두 고정하는 원소는?",
      "두 고정점 방정식을 빼면 a=1이고 이어 b=0이다.",
      "항등원",
      "모든 비항등 평행이동",
      "모든 확대",
      "항등원이 아닌 대합"
    ],
    "en": [
      "In the affine group \\(x\\mapsto ax+b\\), \\(a\\ne0\\), over \\(\\mathbb F_7\\), which element fixes two distinct points?",
      "Subtracting the two fixed-point equations gives a=1, then b=0.",
      "The identity",
      "Every nonidentity translation",
      "Every dilation",
      "A nonidentity involution"
    ]
  },
  "fg11.dixon.ch07.q04": {
    "source": [
      "\\(S_8\\)에서 서로 다른 다섯 점을 각각 고정하는 홀순열은 몇 개인가? 답은 정수로 입력하라.",
      "남은 세 점을 순열화하는 군은 \\(S_3\\)이다. 그 가운데 홀순열은 세 전치뿐이다."
    ],
    "en": [
      "How many odd permutations in \\(S_8\\) fix five specified distinct points individually? Enter an integer.",
      "The other three points may be permuted as \\(S_3\\), whose only odd elements are its three transpositions."
    ]
  },
  "fg11.dixon.ch07.q05": {
    "source": [
      "모든 2중 추이 순열군은 원시적이다.",
      "한 점을 포함하는 블록이 다른 점도 포함하면 점 안정자의 추이성에 의해 모든 점을 포함한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every 2-transitive permutation group is primitive.",
      "If a block containing a point contains another point, transitivity of the point stabilizer forces it to contain every point.",
      "True",
      "False"
    ]
  },
  "fg11.dixon.ch07.q06": {
    "source": [
      "\\(\\operatorname{AGL}(1,11)\\)의 3점 집합 \\(\\{0,1,3\\}\\)을 집합으로 보존하는 원소 수는?",
      "0과 1의 상을 순서대로 정하면 6개 후보가 생긴다. 3의 상은 \\(3v-2u\\)이다. 후보 (0,1),(0,3),(1,0),(1,3),(3,0),(3,1)에서 각각 3,9,9,7,5,8이므로 항등원만 가능하다.",
      "1",
      "2",
      "3",
      "6"
    ],
    "en": [
      "How many elements of \\(\\operatorname{AGL}(1,11)\\) preserve the set \\(\\{0,1,3\\}\\) setwise?",
      "For images u,v of 0,1, the image of 3 is \\(3v-2u\\). The six ordered pairs (0,1),(0,3),(1,0),(1,3),(3,0),(3,1) give 3,9,9,7,5,8 modulo 11. Only the identity works.",
      "1",
      "2",
      "3",
      "6"
    ]
  },
  "fg11.dixon.ch07.q07": {
    "source": [
      "자연스러운 6점 작용의 \\(A_6\\)에서 순서 있는 4점 튜플의 안정자와 순서 있는 5점 튜플의 궤도 수의 쌍은? (안정자 차수, 궤도 수)",
      "4점을 고정하면 남은 두 점의 교환은 홀순열이므로 안정자는 자명하다. 5점 튜플은 720개이고 안정자는 자명하므로 궤도는 720/360=2개이다.",
      "(2,1)",
      "(1,1)",
      "(1,2)",
      "(2,2)"
    ],
    "en": [
      "For the natural action of \\(A_6\\), find the pair (order of an ordered 4-tuple stabilizer, number of orbits on ordered 5-tuples).",
      "Fixing four points leaves only a possible odd transposition, so the stabilizer is trivial. There are 720 ordered 5-tuples, each with trivial stabilizer, giving 720/360=2 orbits.",
      "(2,1)",
      "(1,1)",
      "(1,2)",
      "(2,2)"
    ]
  },
  "fg11.dixon.ch07.q08": {
    "source": [
      "\\(\\operatorname{PGL}(2,7)\\)의 사영직선 작용에서 순서 있는 서로 다른 4점 튜플의 궤도 수를 구하라. 답은 정수로 입력하라.",
      "예리한 3중 추이성으로 처음 세 점을 무한대, 0, 1로 유일하게 보낼 수 있다. 네 번째 점은 남은 5점 중 하나이므로 궤도는 5개이다."
    ],
    "en": [
      "Find the number of orbits of \\(\\operatorname{PGL}(2,7)\\) on ordered quadruples of distinct projective-line points. Enter an integer.",
      "Sharp 3-transitivity uniquely sends the first three points to infinity, 0 and 1. The fourth point has five possible remaining values, giving five orbits."
    ]
  },
  "fg11.dixon.ch07.q09": {
    "source": [
      "\\(\\operatorname{AGL}(2,3)\\)의 9점 작용에서 순서 있는 비공선 3점 튜플의 궤도 크기에서 순서 있는 공선 3점 튜플의 궤도 크기를 빼라. 모든 튜플의 점은 서로 다르다. 답은 정수로 입력하라.",
      "첫 두 점은 9·8가지이다. 세 번째 점은 비공선이면 6가지, 공선이면 1가지이다. 아핀 기저의 이동과 직선 위 세 점의 유일한 관계에 의해 각각 한 궤도이다. 차이는 432-72=360이다."
    ],
    "en": [
      "In the 9-point action of \\(\\operatorname{AGL}(2,3)\\), subtract the orbit size of an ordered collinear triple from that of an ordered noncollinear triple. All entries are distinct. Enter an integer.",
      "There are 9·8 choices for the first two points, then six noncollinear or one collinear choice. Affine basis changes give transitivity on noncollinear triples; transitivity on pairs gives it on collinear triples because the third point is forced. The difference is 432-72=360."
    ]
  }
});
