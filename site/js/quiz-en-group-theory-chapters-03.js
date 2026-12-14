// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "gp03.loh.ch05.q01": {
    "source": [
      "표준 거리의 \\(\\mathbb Z\\)에서 \\(f(n)=3n\\)의 상에 대한 최소 조밀성 반경은?",
      "모든 정수는 3의 배수에서 거리 1 이내이고 1은 상에 없다.",
      "0",
      "1",
      "2",
      "3"
    ],
    "en": [
      "For \\(f(n)=3n\\) on \\(\\mathbb Z\\) with its standard metric, what is the smallest coarse density radius of its image?",
      "Every integer is within distance 1 of a multiple of 3, and 1 is not in the image.",
      "0",
      "1",
      "2",
      "3"
    ]
  },
  "gp03.loh.ch05.q02": {
    "source": [
      "거리공간 \\(X\\)에서 \\(d(x,f(x))\\le 4\\)인 자기 사상에 항상 성립하는 것은?",
      "삼각부등식과 역삼각부등식으로 거리 차이는 최대 8이다.",
      "\\(f\\)는 단사",
      "\\(f\\)는 전사",
      "\\(|d(f(x),f(y))-d(x,y)|\\le8\\)",
      "\\(f\\)는 등거리"
    ],
    "en": [
      "Which holds for every self-map of a metric space \\(X\\) satisfying \\(d(x,f(x))\\le 4\\)?",
      "The triangle inequality in both directions bounds the distance error by 8.",
      "\\(f\\) is injective",
      "\\(f\\) is surjective",
      "\\(|d(f(x),f(y))-d(x,y)|\\le8\\)",
      "\\(f\\) is an isometry"
    ]
  },
  "gp03.loh.ch05.q03": {
    "source": [
      "유한 생성군의 유한 지표 부분군에 대한 옳은 명제는?",
      "Schreier 생성원과 유한 잉여류 대표를 사용하면 포함 사상은 단어 거리에서 준등거리이다.",
      "포함 사상은 준등거리이다.",
      "부분군은 반드시 정규이다.",
      "부분군은 반드시 유한이다.",
      "포함 사상은 항상 등거리이다."
    ],
    "en": [
      "Which statement about a finite-index subgroup of a finitely generated group is correct?",
      "Schreier generators and finitely many coset representatives show that inclusion is a quasi-isometry for word metrics.",
      "Inclusion is a quasi-isometry.",
      "The subgroup must be normal.",
      "The subgroup must be finite.",
      "Inclusion is always an isometry."
    ]
  },
  "gp03.loh.ch05.q04": {
    "source": [
      "\\(\\mathbb Z\\)의 생성집합 \\(\\{\\pm1,\\pm4\\}\\)에 대한 \\(-19\\)의 단어 길이는? 답은 정수로 입력하라.",
      "\\(-19=-4-4-4-4-4+1\\). 네 항 이하는 절댓값 최대 16이고, 다섯 항은 모두 크기 4이면 4의 배수, 아니면 절댓값 최대 17이다."
    ],
    "en": [
      "What is the word length of \\(-19\\) in \\(\\mathbb Z\\) with generating set \\(\\{\\pm1,\\pm4\\}\\)? Enter an integer.",
      "\\(-19=-4-4-4-4-4+1\\). At most four terms have magnitude at most 16. Five terms either all have magnitude 4, giving a multiple of 4, or have total magnitude at most 17."
    ]
  },
  "gp03.loh.ch05.q05": {
    "source": [
      "모든 유한 거리공간 중 공집합이 아닌 두 공간은 서로 준등거리이다.",
      "상수 사상을 택하고 두 공간의 지름 이상인 가법 상수를 사용하면 된다.",
      "참",
      "거짓"
    ],
    "en": [
      "Any two nonempty finite metric spaces are quasi-isometric.",
      "Use a constant map and an additive constant at least as large as both diameters.",
      "True",
      "False"
    ]
  },
  "gp03.loh.ch05.q06": {
    "source": [
      "\\(H=\\langle a\\rangle\\)를 \\(G=\\langle a,t\\mid tat^{-1}=a^2\\rangle\\)의 부분군으로 보자. 포함 사상에 대한 판정은?",
      "실수 아핀 변환 \\(a(x)=x+1,t(x)=2x\\)으로 a의 무한 차수를 확인한다. \\(a^{2^n}=t^nat^{-n}\\)이므로 내부 길이는 지수적으로 증가하지만 외부 길이는 최대 \\(2n+1\\)이다.",
      "등거리",
      "준등거리",
      "준등거리 매장이지만 상이 조밀하지 않음",
      "준등거리 매장이 아님"
    ],
    "en": [
      "Let \\(H=\\langle a\\rangle\\) in \\(G=\\langle a,t\\mid tat^{-1}=a^2\\rangle\\). How should the inclusion be classified?",
      "The affine action \\(a(x)=x+1,t(x)=2x\\) shows that a has infinite order. Since \\(a^{2^n}=t^nat^{-n}\\), intrinsic length grows exponentially while ambient length is at most \\(2n+1\\).",
      "Isometry",
      "Quasi-isometry",
      "Quasi-isometric embedding with non-coarsely-dense image",
      "Not a quasi-isometric embedding"
    ]
  },
  "gp03.loh.ch05.q07": {
    "source": [
      "\\(f:X\\to Y\\)가 \\((2,3)\\) 준등거리 매장이고 상이 5-조밀하다. 각 \\(y\\)에 대해 \\(d(y,f(g(y)))\\le5\\)인 g를 택한다. 항상 보장되는 상계는?",
      "하한 부등식을 역으로 풀면 \\(d_X\\le2(d_Y(fg(y),fg(z))+3)\\le2d_Y(y,z)+26\\)이다.",
      "\\(d_X(g(y),g(z))\\le d_Y(y,z)/2+3\\)",
      "\\(d_X(g(y),g(z))\\le2d_Y(y,z)+26\\)",
      "\\(d_X(g(y),g(z))\\le2d_Y(y,z)\\)",
      "\\(d_X(g(y),g(z))\\le13\\)"
    ],
    "en": [
      "Let \\(f:X\\to Y\\) be a \\((2,3)\\) quasi-isometric embedding with 5-dense image. Choose g with \\(d(y,f(g(y)))\\le5\\). Which upper bound is guaranteed?",
      "Rearranging the lower inequality gives \\(d_X\\le2(d_Y(fg(y),fg(z))+3)\\le2d_Y(y,z)+26\\).",
      "\\(d_X(g(y),g(z))\\le d_Y(y,z)/2+3\\)",
      "\\(d_X(g(y),g(z))\\le2d_Y(y,z)+26\\)",
      "\\(d_X(g(y),g(z))\\le2d_Y(y,z)\\)",
      "\\(d_X(g(y),g(z))\\le13\\)"
    ]
  },
  "gp03.loh.ch05.q08": {
    "source": [
      "표준 단어 거리의 \\(\\mathbb Z^2\\)에서 \\(H=\\langle(3,1),(1,3)\\rangle\\)이다. H의 지표를 구하라. 답은 정수로 입력하라.",
      "두 생성원을 열로 하는 정수 행렬의 행렬식 절댓값은 \\(|9-1|=8\\)이다. 따라서 몫의 원소 수는 8이고 포함은 준등거리이다."
    ],
    "en": [
      "In \\(\\mathbb Z^2\\) with its standard word metric, let \\(H=\\langle(3,1),(1,3)\\rangle\\). Find its index. Enter an integer.",
      "The absolute determinant of the integer matrix with these generators as columns is \\(|9-1|=8\\). Thus the quotient has eight elements and inclusion is a quasi-isometry."
    ]
  },
  "gp03.loh.ch05.q09": {
    "source": [
      "\\(X=\\mathbb Z\\times\\{0,1,2\\}\\)에 l1 곱거리를 주고 \\(f(n,i)=2n+i\\)로 둔다. 모든 쌍에 대해 \\(d_X/2-C\\le d_Y\\le2d_X+C\\)를 만족하는 최소 정수 C는?",
      "\\(p=|n-m|,q=|i-j|\\le2\\)라 하면 상계는 \\(2p+q\\le2d_X\\). 하계는 \\(|2p-q|\\) 이상이다. \\(p=0\\)이면 손실은 0 이하, \\(p=1\\)이면 최대 \\(3/2\\), \\(p\\ge2\\)이면 손실 \\((p+q)/2-(2p-q)\\le0\\). 충돌 쌍 (0,2),(1,0)이 최소 정수 2를 강제한다."
    ],
    "en": [
      "Equip \\(X=\\mathbb Z\\times\\{0,1,2\\}\\) with the l1 product metric and set \\(f(n,i)=2n+i\\). Find the smallest integer C such that \\(d_X/2-C\\le d_Y\\le2d_X+C\\) for every pair.",
      "Put \\(p=|n-m|,q=|i-j|\\le2\\). The upper bound follows from \\(2p+q\\le2d_X\\). The lower bound is at least \\(|2p-q|\\). The deficit is nonpositive for \\(p=0\\), at most \\(3/2\\) for \\(p=1\\), and nonpositive for \\(p\\ge2\\). The collision (0,2),(1,0) forces the smallest integer to be 2."
    ]
  },
  "gp03.loh.ch06.q01": {
    "source": [
      "표준 생성집합의 \\(\\mathbb Z^2\\)에서 성장 함수의 차수는?",
      "반경 n의 공은 격자 마름모이며 크기는 \\(1+2n(n+1)\\)이다.",
      "0",
      "1",
      "2",
      "3"
    ],
    "en": [
      "What is the polynomial growth degree of \\(\\mathbb Z^2\\) with its standard generators?",
      "The radius-n ball is a lattice diamond of size \\(1+2n(n+1)\\).",
      "0",
      "1",
      "2",
      "3"
    ]
  },
  "gp03.loh.ch06.q02": {
    "source": [
      "유한 생성집합을 다른 유한 생성집합으로 바꿀 때 반드시 보존되는 것은?",
      "각 생성원의 새 단어 길이는 유한하고 최대값으로 반경을 선형 비교할 수 있다.",
      "성장의 다항식 차수(다항 성장인 경우)",
      "모든 반경에서 공의 크기",
      "반경 1의 공의 크기",
      "모든 원소의 단어 길이"
    ],
    "en": [
      "What must be preserved when one finite generating set is replaced by another?",
      "Each generator has finite length in the other generating set; their maximum lengths give linear comparisons of radii.",
      "Polynomial growth degree, when growth is polynomial",
      "Ball size at every radius",
      "Ball size at radius one",
      "Word length of every element"
    ]
  },
  "gp03.loh.ch06.q03": {
    "source": [
      "자유군 \\(F_3\\)의 표준 대칭 생성집합에서 길이 n인 축약 단어 수의 식은? (\\(n\\ge1\\))",
      "첫 글자는 6가지이고 이후에는 직전 글자의 역원만 제외한다.",
      "\\(3^n\\)",
      "\\(6^n\\)",
      "\\(5^n\\)",
      "\\(6\\cdot5^{n-1}\\)"
    ],
    "en": [
      "For the standard symmetric generating set of \\(F_3\\), how many reduced words have length n, where \\(n\\ge1\\)?",
      "There are six choices for the first letter and five thereafter, excluding the inverse of the preceding letter.",
      "\\(3^n\\)",
      "\\(6^n\\)",
      "\\(5^n\\)",
      "\\(6\\cdot5^{n-1}\\)"
    ]
  },
  "gp03.loh.ch06.q04": {
    "source": [
      "\\(\\mathbb Z\\times C_5\\)에서 각 인자의 표준 생성원과 역원을 사용한다. 반경 3의 공의 크기는? 답은 정수로 입력하라.",
      "순환 인자의 거리 0,1,2에 해당하는 원소 수는 각각 1,2,2이다. 따라서 \\(7+2\\cdot5+2\\cdot3=23\\)이다."
    ],
    "en": [
      "In \\(\\mathbb Z\\times C_5\\), use the standard generator of each factor and its inverse. What is the size of the radius-3 ball? Enter an integer.",
      "The cyclic factor has 1, 2, and 2 elements at distances 0, 1, and 2. Hence the count is \\(7+2\\cdot5+2\\cdot3=23\\)."
    ]
  },
  "gp03.loh.ch06.q05": {
    "source": [
      "모든 무한 유한 생성군은 적어도 선형 성장한다.",
      "임의로 먼 원소로 가는 최단 경로의 초기 구간은 반경 n의 공에 서로 다른 n+1개 원소를 제공한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every infinite finitely generated group has at least linear growth.",
      "An initial segment of a geodesic to a sufficiently distant element supplies n+1 distinct elements in the radius-n ball.",
      "True",
      "False"
    ]
  },
  "gp03.loh.ch06.q06": {
    "source": [
      "두 유한 생성군 G,H에 대해 \\(G\\times H\\)에 인자별 생성집합의 합집합을 사용한다. G의 성장이 차수 4의 다항 성장이고 H가 지수 성장이라면?",
      "H의 공이 곱의 공에 포함되어 지수 하한을 준다. 유한 생성집합은 지수 상한을 주므로 곱도 지수 성장한다.",
      "차수 4의 다항 성장",
      "지수 성장",
      "중간 성장",
      "유한 성장"
    ],
    "en": [
      "Use the union of the factor generating sets on \\(G\\times H\\). If G has polynomial growth of degree 4 and H has exponential growth, what follows?",
      "Balls in H embed in product balls, giving an exponential lower bound. Finite generation supplies an exponential upper bound.",
      "Polynomial growth of degree 4",
      "Exponential growth",
      "Intermediate growth",
      "Bounded growth"
    ]
  },
  "gp03.loh.ch06.q07": {
    "source": [
      "\\(F_2\\)의 표준 대칭 생성계 \\(S\\)에서 길이 \\(1\\) 또는 \\(2\\)인 모든 원소를 새 생성계 \\(S'\\)로 삼는다. 반지름 \\(n\\)인 닫힌 단어 거리 공의 크기를 \\(b_{S'}(n)\\)이라 할 때 \\(\\lim_{n\\to\\infty}b_{S'}(n)^{1/n}\\)의 값은?",
      "새 생성원마다 원래 길이는 최대 \\(2\\)이고, 반대로 길이 \\(2n\\) 이하인 축약 단어를 길이 \\(2\\) 이하의 연속 블록 최대 \\(n\\)개로 나눌 수 있다. 따라서 새 공은 원래 반지름 \\(2n\\)인 공이고, 원래 공의 크기는 \\(2\\cdot3^{2n}-1\\)이므로 극한은 \\(9\\)이다.",
      "\\(3\\)",
      "\\(6\\)",
      "\\(9\\)",
      "\\(12\\)"
    ],
    "en": [
      "Let \\(S'\\) consist of every element of word length \\(1\\) or \\(2\\) in the standard symmetric generating set \\(S\\) of \\(F_2\\). If \\(b_{S'}(n)\\) is the size of the radius-\\(n\\) closed word ball, what is \\(\\lim_{n\\to\\infty} b_{S'}(n)^{1/n}\\)?",
      "Each new generator has original length at most \\(2\\). Conversely, a reduced word of length at most \\(2n\\) splits into at most \\(n\\) consecutive blocks of length at most \\(2\\). Thus the new ball is the original radius-\\(2n\\) ball, of size \\(2\\cdot3^{2n}-1\\), and the limit is \\(9\\).",
      "\\(3\\)",
      "\\(6\\)",
      "\\(9\\)",
      "\\(12\\)"
    ]
  },
  "gp03.loh.ch06.q08": {
    "source": [
      "정수 Heisenberg 군 \\(H=\\langle x,y,z\\mid [x,y]=z,[x,z]=[y,z]=1\\rangle\\)에서 생성집합은 \\(x^{\\pm1},y^{\\pm1}\\)이다. 반경 n 공의 다항 성장 차수를 구하라.",
      "정규형 \\(x^ay^bz^c\\)에서 a,b는 \\(O(n)\\), c는 \\(O(n^2)\\)이므로 상한은 \\(O(n^4)\\). \\(|c|\\le m^2\\)이면 c를 \\(qm+r\\)로 나누어 두 교환자 \\([x^q,y^m][x^r,y]\\)로 길이 \\(O(m)\\)에 표현한다. \\(|a|,|b|\\le m\\)도 허용하면 반경 \\(O(m)\\)에 \\(\\Omega(m^4)\\)개의 서로 다른 정규형이 있다."
    ],
    "en": [
      "For the integer Heisenberg group \\(H=\\langle x,y,z\\mid [x,y]=z,[x,z]=[y,z]=1\\rangle\\), use generators \\(x^{\\pm1},y^{\\pm1}\\). Find the polynomial growth degree.",
      "In normal form \\(x^ay^bz^c\\), a,b are \\(O(n)\\) and c is \\(O(n^2)\\), giving \\(O(n^4)\\). For \\(|c|\\le m^2\\), divide c as \\(qm+r\\) and use \\([x^q,y^m][x^r,y]\\) with length \\(O(m)\\). Allowing \\(|a|,|b|\\le m\\) gives \\(\\Omega(m^4)\\) distinct normal forms in radius \\(O(m)\\)."
    ]
  },
  "gp03.loh.ch06.q09": {
    "source": [
      "\\(C_2*C_3\\)에서 생성집합 \\(\\{a,b,b^{-1}\\}\\)을 사용한다. 반경 4의 공의 크기를 구하라. 답은 정수로 입력하라.",
      "자유곱 정규형은 두 인자의 비항등 원소가 교대로 나타난다. 길이 0,1,2,3,4의 개수는 각각 1,3,4,6,8이다. 합은 22이다."
    ],
    "en": [
      "In \\(C_2*C_3\\), use generating set \\(\\{a,b,b^{-1}\\}\\). Find the size of the radius-4 ball. Enter an integer.",
      "Free-product normal forms alternate nonidentity elements of the factors. The counts at lengths 0,1,2,3,4 are 1,3,4,6,8. Their sum is 22."
    ]
  }
});
