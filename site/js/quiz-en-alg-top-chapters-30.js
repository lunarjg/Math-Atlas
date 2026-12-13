// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "at30.lee.ch02.q01": {
    "source": [
      "\\(X=\\{a,b,c\\}\\)의 위상이 \\(\\{\\varnothing,\\{a\\},\\{a,b\\},X\\}\\)일 때 닫힌 집합은?",
      "\\(\\{a,b\\}\\)의 여집합은 \\(\\{c\\}\\)이다.",
      "\\(\\{a\\}\\)",
      "\\(\\{b\\}\\)",
      "\\(\\{c\\}\\)",
      "\\(\\{a,c\\}\\)"
    ],
    "en": [
      "Which set is closed in \\(X=\\{a,b,c\\}\\) with topology \\(\\{\\varnothing,\\{a\\},\\{a,b\\},X\\}\\)?",
      "The complement of the open set \\(\\{a,b\\}\\) is \\(\\{c\\}\\).",
      "\\(\\{a\\}\\)",
      "\\(\\{b\\}\\)",
      "\\(\\{c\\}\\)",
      "\\(\\{a,c\\}\\)"
    ]
  },
  "at30.lee.ch02.q02": {
    "source": [
      "표준 실수 위상에서 \\(A=(0,1]\\cup\\{3\\}\\)의 경계는?",
      "폐포는 \\([0,1]\\cup\\{3\\}\\), 내부는 \\((0,1)\\)이다. 차집합을 취한다.",
      "\\(\\{1,3\\}\\)",
      "\\(\\{0,1,3\\}\\)",
      "\\([0,1]\\)",
      "\\(\\{0,3\\}\\)"
    ],
    "en": [
      "What is the boundary of \\(A=(0,1]\\cup\\{3\\}\\) in the usual real topology?",
      "The closure is \\([0,1]\\cup\\{3\\}\\) and the interior is \\((0,1)\\). Take their difference.",
      "\\(\\{1,3\\}\\)",
      "\\(\\{0,1,3\\}\\)",
      "\\([0,1]\\)",
      "\\(\\{0,3\\}\\)"
    ]
  },
  "at30.lee.ch02.q03": {
    "source": [
      "네 점 집합의 이산 위상에서 열린 집합은 몇 개인가? 답은 정수로 입력하라.",
      "모든 부분집합이 열려 있으므로 \\(2^4=16\\)이다."
    ],
    "en": [
      "How many open sets does a four-point discrete space have? Enter an integer.",
      "Every subset is open, so there are \\(2^4=16\\)."
    ]
  },
  "at30.lee.ch02.q04": {
    "source": [
      "\\(X=\\{1,2,3,4,5\\}\\)에서 공집합과 \\(1\\)을 포함하는 모든 집합을 열린 집합으로 둔다. 내부가 비어 있는 비공집합 닫힌 집합은 몇 개인가? 답은 정수로 입력하라.",
      "진부분집합인 닫힌 집합은 정확히 \\(1\\)을 포함하지 않는 부분집합이다. 이 집합들은 비어 있지 않은 열린 집합을 포함하지 않으므로 가능한 수는 \\(2^4-1=15\\)이다."
    ],
    "en": [
      "On \\(X=\\{1,2,3,4,5\\}\\), declare the empty set and every set containing \\(1\\) open. How many nonempty closed sets have empty interior? Enter an integer.",
      "The proper closed sets are precisely the subsets omitting \\(1\\), and they contain no nonempty open set. Excluding the empty set leaves \\(2^4-1=15\\)."
    ]
  },
  "at30.lee.ch02.q05": {
    "source": [
      "표준 실수 위상에서 모든 유리수의 집합은 조밀하다.",
      "모든 비어 있지 않은 열린 구간은 유리수를 포함한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The set of rational numbers is dense in the usual real topology.",
      "Every nonempty open interval contains a rational number.",
      "True",
      "False"
    ]
  },
  "at30.lee.ch02.q06": {
    "source": [
      "무한 집합 \\(X\\)의 여유한 위상에서 수열 \\((x_n)\\)이 정확히 한 점으로 수렴하는 조건은?",
      "점 \\(x\\)로 수렴할 필요충분조건은 \\(x\\) 이외의 각 값이 유한 번만 나타나는 것이다. 필요성은 그 한 점을 제외한 열린 근방에서, 충분성은 유한 집합을 유한 개의 값으로 분해하면 따른다. 따라서 한 값만 무한히 반복될 때에만 극한이 유일하다.",
      "어떤 값도 무한히 반복되지 않을 때",
      "정확히 한 값만 무한히 반복될 때",
      "정확히 두 값이 무한히 반복될 때",
      "상이 유한하기만 하면"
    ],
    "en": [
      "In the cofinite topology on an infinite set \\(X\\), when does a sequence \\((x_n)\\) converge to exactly one point?",
      "The sequence converges to \\(x\\) exactly when each value other than \\(x\\) occurs only finitely often. Necessity follows by excluding one point at a time, and sufficiency follows because a finite union of finite sets of indices is finite. Hence the limit is unique exactly when one value occurs infinitely often.",
      "When no value occurs infinitely often",
      "When exactly one value occurs infinitely often",
      "When exactly two values occur infinitely often",
      "Whenever its image is finite"
    ]
  },
  "at30.lee.ch02.q07": {
    "source": [
      "실수 위의 반열린 구간 \\([a,b)\\)들을 기저로 하는 위상에서 항등사상에 관한 옳은 진술은?",
      "표준 열린 구간은 반열린 구간들의 합집합이다. 반면 \\([0,1)\\)은 표준 위상에서 열리지 않는다.",
      "반열린 위상에서 표준 위상으로만 연속이다",
      "표준 위상에서 반열린 위상으로만 연속이다",
      "양방향 연속이다",
      "양방향 불연속이다"
    ],
    "en": [
      "Consider the topology on the real line with basis all half-open intervals \\([a,b)\\). Which statement about the identity maps is correct?",
      "Usual open intervals are unions of half-open intervals, whereas \\([0,1)\\) is not open in the usual topology.",
      "Continuous only from the half-open topology to the usual topology",
      "Continuous only from the usual topology to the half-open topology",
      "Continuous in both directions",
      "Continuous in neither direction"
    ]
  },
  "at30.lee.ch02.q08": {
    "source": [
      "\\(X=\\{a,b,c,d,e\\}\\)에서 \\(U=\\{a,b,c\\}\\), \\(V=\\{b,c,d\\}\\), \\(W=\\{c,e\\}\\)를 모두 열린 집합으로 만드는 가장 작은 위상을 생각하자. \\(\\{a,e\\}\\)의 폐포는?",
      "생성 위상에서 점의 최소 열린 근방은 그 점을 포함하는 생성 집합들의 교집합이다. \\(a,b,c,d,e\\)의 최소 근방은 각각 \\(U,\\{b,c\\},\\{c\\},V,W\\)이고, 이 중 주어진 집합과 만나는 것은 \\(U,W\\)뿐이다.",
      "\\(X\\)",
      "\\(\\{a,b,e\\}\\)",
      "\\(\\{a,c,e\\}\\)",
      "\\(\\{a,e\\}\\)"
    ],
    "en": [
      "On \\(X=\\{a,b,c,d,e\\}\\), use the smallest topology in which \\(U=\\{a,b,c\\}\\), \\(V=\\{b,c,d\\}\\), and \\(W=\\{c,e\\}\\) are open. What is the closure of \\(\\{a,e\\}\\)?",
      "The smallest open neighborhood of each point is the intersection of the generators containing it. For \\(a,b,c,d,e\\), these neighborhoods are \\(U,\\{b,c\\},\\{c\\},V,W\\), respectively. Only \\(U\\) and \\(W\\) meet the given set.",
      "\\(X\\)",
      "\\(\\{a,b,e\\}\\)",
      "\\(\\{a,c,e\\}\\)",
      "\\(\\{a,e\\}\\)"
    ]
  },
  "at30.lee.ch02.q09": {
    "source": [
      "부분순서 \\(b<u<t\\), \\(b<v<t\\)만으로 생성된 다이아몬드 \\(P=\\{b,u,v,t\\}\\)와 순서 사슬 \\(C=\\{0<1<2\\}\\)에 각각 상향 닫힌 집합을 열린 집합으로 하는 위상을 준다. 연속 사상 \\(P\\to C\\)는 몇 개인가? 답은 정수로 입력하라.",
      "연속성은 순서 보존과 동치이다. 역상에 대한 한 방향은 즉시 성립하며, 역방향으로는 \\(x\\le y\\)에서 \\(f(x)\\) 이상의 점들의 열린 집합의 역상을 쓰면 \\(f(x)\\le f(y)\\)이다. 최솟점과 최댓점의 상을 \\(i\\le j\\)로 정하면 중간 두 점은 각각 독립적으로 \\(j-i+1\\)가지 중 고른다. 총수는 \\(3+2\\cdot4+9=20\\)이다."
    ],
    "en": [
      "Give the diamond poset \\(P=\\{b,u,v,t\\}\\) with order generated by \\(b<u<t\\) and \\(b<v<t\\), and the chain \\(C=\\{0<1<2\\}\\), the topologies consisting of their upward-closed sets. How many continuous maps \\(P\\to C\\) are there? Enter an integer.",
      "Continuity is equivalent to preserving order: an order-preserving map pulls upper sets back to upper sets, and for \\(x\\le y\\) the preimage of the upper set generated by \\(f(x)\\) contains \\(y\\), giving \\(f(x)\\le f(y)\\). With bottom and top images \\(i\\le j\\), each middle point has \\(j-i+1\\) independent choices. The total is \\(3+2\\cdot4+9=20\\)."
    ]
  },
  "at30.lee.ch03.q01": {
    "source": [
      "표준 실수의 부분공간 \\(Y=[0,2]\\)에서 열린 집합은?",
      "\\([0,1)=Y\\cap(-1,1)\\)이다. 다른 보기에는 부분공간에서 내부점이 아닌 끝점이 포함된다.",
      "\\([0,1)\\)",
      "\\([0,1]\\)",
      "\\(\\{2\\}\\)",
      "\\((0,1]\\)"
    ],
    "en": [
      "Which set is open in the subspace \\(Y=[0,2]\\) of the usual real line?",
      "We have \\([0,1)=Y\\cap(-1,1)\\). Each other option includes an endpoint that is not interior in the subspace.",
      "\\([0,1)\\)",
      "\\([0,1]\\)",
      "\\(\\{2\\}\\)",
      "\\((0,1]\\)"
    ]
  },
  "at30.lee.ch03.q02": {
    "source": [
      "표준 곱 위상 \\(\\mathbb R^2\\)에서 대각선 \\(D=\\{(x,x):x\\in\\mathbb R\\}\\)의 성질은?",
      "연속함수 \\((x,y)\\mapsto x-y\\)의 영점집합이므로 닫혀 있고 어떤 비어 있지 않은 열린 직사각형도 포함하지 않는다.",
      "열리고 닫혀 있다",
      "열리지만 닫혀 있지 않다",
      "닫혀 있지만 열려 있지 않다",
      "열리지도 닫히지도 않는다"
    ],
    "en": [
      "In the usual product topology on \\(\\mathbb R^2\\), what property does the diagonal \\(D=\\{(x,x):x\\in\\mathbb R\\}\\) have?",
      "It is the zero set of the continuous function \\((x,y)\\mapsto x-y\\), hence closed, and contains no nonempty open rectangle.",
      "Both open and closed",
      "Open but not closed",
      "Closed but not open",
      "Neither open nor closed"
    ]
  },
  "at30.lee.ch03.q03": {
    "source": [
      "이산 공간 \\(X=\\{a,b,c,d,e\\}\\)에서 \\(a\\sim b\\), \\(c\\sim d\\)만 추가로 생성하는 동치관계로 몫을 취한다. 몫공간의 점은 몇 개인가? 답은 정수로 입력하라.",
      "동치류는 \\(\\{a,b\\},\\{c,d\\},\\{e\\}\\)이다."
    ],
    "en": [
      "In the discrete space \\(X=\\{a,b,c,d,e\\}\\), take the quotient by the equivalence relation generated by \\(a\\sim b\\) and \\(c\\sim d\\). How many points does the quotient have? Enter an integer.",
      "The equivalence classes are \\(\\{a,b\\},\\{c,d\\},\\{e\\}\\)."
    ]
  },
  "at30.lee.ch03.q04": {
    "source": [
      "세 점 이산 공간 \\(X\\)와 \\(Y=\\{0,1\\}\\)을 곱한다. \\(Y\\)의 열린 집합은 \\(\\varnothing,\\{1\\},Y\\)이다. 곱공간의 열린 집합은 몇 개인가? 답은 정수로 입력하라.",
      "곱은 세 개의 열린 복사본 \\(\\{x\\}\\times Y\\)의 분리합이다. 각 복사본에서 열린 부분집합을 세 가지 중 독립적으로 고르므로 \\(3^3=27\\)이다."
    ],
    "en": [
      "Let \\(X\\) be a three-point discrete space and let \\(Y=\\{0,1\\}\\) have open sets \\(\\varnothing,\\{1\\},Y\\). How many open sets does \\(X\\times Y\\) have? Enter an integer.",
      "The product is the disjoint union of three open copies \\(\\{x\\}\\times Y\\). An open subset independently chooses one of three open sets in each copy, giving \\(3^3=27\\)."
    ]
  },
  "at30.lee.ch03.q05": {
    "source": [
      "표준 실수에서 정수 집합을 한 점으로 붕괴시키는 몫사상에 대해 \\((-1/2,1/2)\\)는 포화집합이다.",
      "이 구간은 0을 포함하지만 같은 동치류의 1을 포함하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "For the quotient map collapsing all integers in the usual real line to one point, \\((-1/2,1/2)\\) is saturated.",
      "The interval contains 0 but not 1, which belongs to the same equivalence class.",
      "True",
      "False"
    ]
  },
  "at30.lee.ch03.q06": {
    "source": [
      "표준 실수에서 \\((0,1)\\) 전체를 한 점으로 붕괴시키고 나머지 점은 서로 다르게 두는 몫사상을 \\(p\\)라 하자. 다음 중 참은?",
      "열린 집합의 포화는 그 집합 자체이거나 거기에 열린 구간 \\((0,1)\\)을 합친 집합이므로 \\(p\\)는 열린 사상이다. 반면 붕괴점의 역상 \\((0,1)\\)은 닫혀 있지 않으므로 그 몫점은 닫힌 한 점 집합이 아니다.",
      "\\(p\\)는 열린 사상이고 몫은 하우스도르프이다",
      "\\(p\\)는 열린 사상이 아니고 몫은 \\(T_1\\)이다",
      "\\(p\\)는 열린 사상이 아니고 몫은 \\(T_1\\)이 아니다",
      "\\(p\\)는 열린 사상이고 몫은 \\(T_1\\)이 아니다"
    ],
    "en": [
      "Let \\(p\\) be the quotient map from the usual real line collapsing \\((0,1)\\) to one point and leaving all other points distinct. Which statement is true?",
      "The saturation of an open set is either itself or its union with the open interval \\((0,1)\\), so \\(p\\) is open. The inverse image of the collapsed singleton is \\((0,1)\\), which is not closed, so the quotient is not \\(T_1\\).",
      "\\(p\\) is open and the quotient is Hausdorff",
      "\\(p\\) is not open and the quotient is \\(T_1\\)",
      "\\(p\\) is not open and the quotient is not \\(T_1\\)",
      "\\(p\\) is open and the quotient is not \\(T_1\\)"
    ]
  },
  "at30.lee.ch03.q07": {
    "source": [
      "두 실수 직선의 위상적 분리합에서 같은 좌표의 비영점끼리만 붙인다. 서로 다른 두 원점에 대한 옳은 진술은?",
      "각 원점의 열린 근방의 역상은 해당 직선에서 원점 주변 구간을 포함한다. 두 구간의 공통 비영점은 붙여지므로 근방들이 교차한다.",
      "두 원점은 동일한 점이다",
      "서로소 열린 근방으로 분리할 수 없다",
      "각 원점은 고립점이다",
      "한 원점의 한 점 집합은 닫혀 있지 않다"
    ],
    "en": [
      "In the topological disjoint union of two real lines, identify only nonzero points with equal coordinates. Which statement about the two distinct origins is correct?",
      "The preimage of any open neighborhood of an origin contains an interval around that origin in its copy. Common nonzero coordinates are identified, so the neighborhoods intersect.",
      "The origins are the same point",
      "They cannot be separated by disjoint open neighborhoods",
      "Each origin is isolated",
      "A singleton origin is not closed"
    ]
  },
  "at30.lee.ch03.q08": {
    "source": [
      "\\([0,1]\\)의 양 끝점을 붙인 몫공간에서 \\(t\\mapsto e^{2\\pi it}\\)가 유도하는 원으로의 사상이 위상동형임을 보이는 충분한 근거는?",
      "몫의 보편성으로 연속이고 정확히 끝점만 중복되어 전단사이다. 정의역은 콤팩트 공간의 연속상이고 원은 하우스도르프이다.",
      "연속 전사이면 항상 위상동형이다",
      "정의역이 연결이면 충분하다",
      "콤팩트 공간에서 하우스도르프 공간으로의 연속 전단사이다",
      "공역이 거리공간이면 모든 연속 사상이 열린 사상이다"
    ],
    "en": [
      "Which argument suffices to show that the map to the circle induced by \\(t\\mapsto e^{2\\pi it}\\) on the quotient of \\([0,1]\\) identifying its endpoints is a homeomorphism?",
      "The quotient property gives continuity, and only the endpoints share an image, giving bijectivity. The domain is a continuous image of a compact space and the circle is Hausdorff.",
      "Every continuous surjection is a homeomorphism",
      "Connectedness of the domain suffices",
      "It is a continuous bijection from a compact space to a Hausdorff space",
      "Every continuous map into a metric space is open"
    ]
  },
  "at30.lee.ch03.q09": {
    "source": [
      "이산 공간 \\(X=\\{a,b,c\\}\\)와 비이산 공간 \\(Y=\\{0,1\\}\\)의 곱에서 \\((a,0)\\sim(b,1)\\)만 추가로 생성하는 동치관계로 몫을 취한다. 몫의 열린 집합 수는? 답은 정수로 입력하라.",
      "곱의 열린 집합은 \\(S\\times Y\\) 꼴이다. 포화 조건은 \\(a\\in S\\)와 \\(b\\in S\\)가 동치라는 것이다. 두 점을 함께 선택할지와 c를 선택할지를 독립적으로 정하므로 4개이다."
    ],
    "en": [
      "Take the product of the discrete space \\(X=\\{a,b,c\\}\\) and the indiscrete space \\(Y=\\{0,1\\}\\). Quotient by the equivalence relation generated by \\((a,0)\\sim(b,1)\\). How many open sets does the quotient have? Enter an integer.",
      "Product-open sets have the form \\(S\\times Y\\). Saturation requires \\(a\\in S\\) if and only if \\(b\\in S\\). Choosing the pair together and choosing c are independent, giving four sets."
    ]
  }
});
