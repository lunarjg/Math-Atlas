// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "at33.dieck.ch01.q01": {
    "source": [
      "\\(X=\\{a,b,c\\}\\)의 위상이 \\(\\{\\varnothing,\\{a\\},\\{a,b\\},X\\}\\)일 때 \\(\\overline{\\{b\\}}\\)는?",
      "\\(b\\)를 포함하는 최소 닫힌집합은 \\(\\{b,c\\}\\)이다.",
      "\\(\\{b\\}\\)",
      "\\(\\{a,b\\}\\)",
      "\\(\\{b,c\\}\\)",
      "\\(X\\)"
    ],
    "en": [
      "For the topology \\(\\{\\varnothing,\\{a\\},\\{a,b\\},X\\}\\) on \\(X=\\{a,b,c\\}\\), what is \\(\\overline{\\{b\\}}\\)?",
      "The smallest closed set containing \\(b\\) is \\(\\{b,c\\}\\).",
      "\\(\\{b\\}\\)",
      "\\(\\{a,b\\}\\)",
      "\\(\\{b,c\\}\\)",
      "\\(X\\)"
    ]
  },
  "at33.dieck.ch01.q02": {
    "source": [
      "\\([0,1]\\)의 두 끝점을 동일시한 몫공간은 무엇과 위상동형인가?",
      "\\(t\\mapsto e^{2\\pi it}\\)가 유도하는 연속 전단사는 콤팩트 공간에서 하우스도르프 공간으로 가므로 위상동형이다.",
      "닫힌 원판",
      "원",
      "실직선",
      "두 점 이산공간"
    ],
    "en": [
      "Which space is homeomorphic to the quotient of \\([0,1]\\) obtained by identifying its endpoints?",
      "The continuous bijection induced by \\(t\\mapsto e^{2\\pi it}\\) is a homeomorphism by compactness and Hausdorffness.",
      "Closed disk",
      "Circle",
      "Real line",
      "Discrete two-point space"
    ]
  },
  "at33.dieck.ch01.q03": {
    "source": [
      "6점 이산공간을 크기 2, 1, 3인 세 동치류로 나눈 몫공간의 열린집합 수는? 답은 정수로 입력하라.",
      "몫은 3점 이산공간이므로 \\(2^3=8\\)이다."
    ],
    "en": [
      "How many open sets does the quotient of a discrete six-point space by three equivalence classes of sizes 2, 1, and 3 have? Enter an integer.",
      "The quotient is discrete with three points, so there are \\(2^3=8\\) open sets."
    ]
  },
  "at33.dieck.ch01.q04": {
    "source": [
      "\\(Y=[0,2]\\subset\\mathbb R\\)의 부분공간 위상에서 열린집합은?",
      "\\([0,1)=Y\\cap(-1,1)\\)이다. 나머지는 내부점 1에서 열린 근방을 포함하지 않는다.",
      "\\([0,1)\\)",
      "\\([0,1]\\)",
      "\\(\\{1\\}\\)",
      "\\([1,2]\\)"
    ],
    "en": [
      "Which set is open in the subspace topology on \\(Y=[0,2]\\subset\\mathbb R\\)?",
      "\\([0,1)=Y\\cap(-1,1)\\). Each other set contains 1 but no relative neighborhood of 1.",
      "\\([0,1)\\)",
      "\\([0,1]\\)",
      "\\(\\{1\\}\\)",
      "\\([1,2]\\)"
    ]
  },
  "at33.dieck.ch01.q05": {
    "source": [
      "\\(q:\\mathbb R\\to[0,\\infty),\\ q(x)=x^2\\)는 표준 위상에 대해 몫사상이다.",
      "연속 전사이고 연속 단면 \\(s(t)=\\sqrt t\\)가 있으므로 몫사상이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The map \\(q:\\mathbb R\\to[0,\\infty),\\ q(x)=x^2\\) is a quotient map for the usual topologies.",
      "It is a continuous surjection with a continuous section \\(s(t)=\\sqrt t\\), hence a quotient map.",
      "True",
      "False"
    ]
  },
  "at33.dieck.ch01.q06": {
    "source": [
      "실직선의 모든 정수를 하나의 점으로 동일시한 몫을 \\(Y\\)라 하자. 다음 중 참인 것은?",
      "정수 전체는 닫혀 있다. 정수가 아닌 두 점은 정수를 피하는 서로소 구간으로, 정수류와 다른 점은 그 점 주변의 작은 닫힌 구간의 내부와 그 닫힌 구간의 여집합을 이용해 분리할 수 있다. 따라서 하우스도르프이다. 몫은 비콤팩트이다: \\(x\\mapsto |x|\\sin^2(\\pi x)\\)가 유도하는 연속 실함수는 유계가 아니다.",
      "이산공간이다",
      "콤팩트이다",
      "하우스도르프가 아니다",
      "하우스도르프이지만 콤팩트가 아니다"
    ],
    "en": [
      "Let \\(Y\\) be the quotient of the real line obtained by identifying all integers to one point. Which statement is true?",
      "The integers form a closed set. Two noninteger points can be separated by disjoint intervals avoiding integers; the integer class and a noninteger point can be separated using a small closed interval around that point to take its interior and complement. Thus the quotient is Hausdorff. It is not compact: the function induced by \\(x\\mapsto |x|\\sin^2(\\pi x)\\) is unbounded.",
      "It is discrete",
      "It is compact",
      "It is not Hausdorff",
      "It is Hausdorff but not compact"
    ]
  },
  "at33.dieck.ch01.q07": {
    "source": [
      "\\(X=\\{a,b,c,d\\}\\)에서 열린집합은 \\(a\\in U\\Rightarrow b\\in U\\), \\(c\\in U\\Rightarrow d\\in U\\)를 만족하는 집합이다. \\(b\\)와 \\(c\\)만 동일시한 몫의 열린집합 수는? 답은 정수로 입력하라.",
      "몫에서 열린집합은 \\(a\\Rightarrow [b]=[c]\\Rightarrow d\\)를 만족한다. 가능한 집합은 공집합, 마지막 한 점, 마지막 두 점, 전체의 네 개이다."
    ],
    "en": [
      "On \\(X=\\{a,b,c,d\\}\\), open sets are precisely those satisfying \\(a\\in U\\Rightarrow b\\in U\\) and \\(c\\in U\\Rightarrow d\\in U\\). How many open sets are in the quotient identifying only \\(b\\) and \\(c\\)? Enter an integer.",
      "Open sets in the quotient satisfy \\(a\\Rightarrow [b]=[c]\\Rightarrow d\\). They are the empty set, the final singleton, the final two points, and the whole space."
    ]
  },
  "at33.dieck.ch01.q08": {
    "source": [
      "\\(X=\\mathbb R\\times\\{0,1\\}\\)에서 두 번째 인자는 이산공간이다. \\(x\\ne0\\)인 경우에만 \\((x,0)\\sim(x,1)\\)로 동일시한다. 몫에 대한 옳은 설명은?",
      "각 동치류는 닫혀 있으므로 몫은 \\(T_1\\)이다. 두 원점의 모든 열린 근방은 충분히 작은 0 아닌 좌표의 동치류를 공통으로 포함하므로 하우스도르프가 아니다.",
      "하우스도르프이다",
      "\\(T_1\\)이지만 하우스도르프가 아니다",
      "\\(T_1\\)이 아니다",
      "이산공간이다"
    ],
    "en": [
      "Let \\(X=\\mathbb R\\times\\{0,1\\}\\), with the second factor discrete. Identify \\((x,0)\\sim(x,1)\\) only for \\(x\\ne0\\). Which statement about the quotient is correct?",
      "Every equivalence class is closed, so the quotient is \\(T_1\\). Any neighborhoods of the two origins share classes with sufficiently small nonzero coordinates, so it is not Hausdorff.",
      "It is Hausdorff",
      "It is \\(T_1\\) but not Hausdorff",
      "It is not \\(T_1\\)",
      "It is discrete"
    ]
  },
  "at33.dieck.ch01.q09": {
    "source": [
      "서로소인 길이가 양수인 세 닫힌 구간의 합에서 각 구간의 왼쪽 끝점들을 하나로 동일시하고, 첫째와 둘째 구간의 오른쪽 끝점도 서로 동일시한다. 그 몫에서 공통 왼쪽 끝점의 동치류를 제거하면 연결성분은 몇 개인가? 답은 정수로 입력하라.",
      "첫째와 둘째의 남은 반열린 구간은 공통 오른쪽 끝점에서 만나 연결된다. 셋째는 이들과 분리된 연결 열린닫힌 부분공간이다. 따라서 2개이다."
    ],
    "en": [
      "Take the disjoint union of three closed intervals of positive length. Identify all left endpoints, and also identify the right endpoints of the first two intervals. How many connected components remain after removing the common left-endpoint class? Enter an integer.",
      "The first two remaining half-open intervals meet at their common right endpoint and form a connected set. The third is a separate connected clopen subspace. Thus there are two components."
    ]
  },
  "at33.dieck.ch04.q01": {
    "source": [
      "\\(f,g:S^1\\to\\mathbb R^2\\)가 임의의 연속사상일 때 항상 \\(f\\)에서 \\(g\\)로 가는 호모토피를 주는 식은?",
      "선형 보간은 연속이고 시간 0과 1에서 각각 원하는 사상이다.",
      "\\(tf(x)\\)",
      "\\(f(x)+tg(x)\\)",
      "\\((1-t)f(x)+tg(x)\\)",
      "\\((1-t)g(x)+tf(x)\\)"
    ],
    "en": [
      "For arbitrary continuous maps \\(f,g:S^1\\to\\mathbb R^2\\), which formula always gives a homotopy from \\(f\\) to \\(g\\)?",
      "Linear interpolation is continuous and has the required endpoint maps at times 0 and 1.",
      "\\(tf(x)\\)",
      "\\(f(x)+tg(x)\\)",
      "\\((1-t)f(x)+tg(x)\\)",
      "\\((1-t)g(x)+tf(x)\\)"
    ]
  },
  "at33.dieck.ch04.q02": {
    "source": [
      "\\(X=\\mathbb R^2\\setminus\\{0\\}\\)에서 단위원으로의 강한 변형수축을 주는 호모토피는?",
      "양의 스칼라 배율이므로 원점을 지나지 않고, 단위원 위에서는 항상 항등이다.",
      "\\(H(x,t)=((1-t)+t/\\|x\\|)x\\)",
      "\\(H(x,t)=(1-t)x\\)",
      "\\(H(x,t)=tx/\\|x\\|\\)",
      "\\(H(x,t)=x/\\|x\\|\\)"
    ],
    "en": [
      "Which homotopy gives a strong deformation retraction of \\(X=\\mathbb R^2\\setminus\\{0\\}\\) onto the unit circle?",
      "The scalar factor is positive, so the origin is avoided, and every point of the unit circle stays fixed.",
      "\\(H(x,t)=((1-t)+t/\\|x\\|)x\\)",
      "\\(H(x,t)=(1-t)x\\)",
      "\\(H(x,t)=tx/\\|x\\|\\)",
      "\\(H(x,t)=x/\\|x\\|\\)"
    ]
  },
  "at33.dieck.ch04.q03": {
    "source": [
      "\\(X\\)가 서로소인 네 닫힌 원판의 위상적 합일 때, \\(X\\)와 호모토피 동치인 유한 이산공간의 점 개수는? 답은 정수로 입력하라.",
      "각 원판을 중심으로 수축할 수 있고 호모토피 동치는 경로성분의 전단사를 유도한다. 따라서 4이다."
    ],
    "en": [
      "If \\(X\\) is the topological disjoint union of four closed disks, how many points are in a finite discrete space homotopy equivalent to \\(X\\)? Enter an integer.",
      "Each disk contracts to its center, and homotopy equivalences induce bijections on path components. Hence the answer is 4."
    ]
  },
  "at33.dieck.ch04.q04": {
    "source": [
      "기점이 0인 \\(\\mathbb R\\)에서 \\(f(x)=x\\), \\(g(x)=2x\\) 사이의 기점 고정 호모토피는?",
      "\\((1+t)x\\)는 두 끝 사상을 연결하며 모든 시간에 0을 고정한다. 나머지는 기점 또는 끝 조건을 위반한다.",
      "\\((1+t)x+t(1-t)\\)",
      "\\((1+t)x\\)",
      "\\((2-t)x\\)",
      "\\(x+t\\)"
    ],
    "en": [
      "Which is a basepoint-preserving homotopy from \\(f(x)=x\\) to \\(g(x)=2x\\) on \\(\\mathbb R\\) based at 0?",
      "The formula \\((1+t)x\\) connects the endpoint maps and fixes 0 at every time. The other formulas violate the basepoint or endpoint condition.",
      "\\((1+t)x+t(1-t)\\)",
      "\\((1+t)x\\)",
      "\\((2-t)x\\)",
      "\\(x+t\\)"
    ]
  },
  "at33.dieck.ch04.q05": {
    "source": [
      "원 \\(S^1\\)의 서로 다른 두 점을 값으로 갖는 상수사상 \\(S^1\\to S^1\\)은 기점을 고정할 필요가 없다면 서로 호모토픽이다.",
      "두 값을 잇는 경로를 \\(\\gamma\\)라 하면 \\(H(x,t)=\\gamma(t)\\)가 호모토피이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Two constant maps \\(S^1\\to S^1\\) with distinct values are homotopic if no basepoint condition is imposed.",
      "If \\(\\gamma\\) is a path joining the two values, then \\(H(x,t)=\\gamma(t)\\) is a homotopy.",
      "True",
      "False"
    ]
  },
  "at33.dieck.ch04.q06": {
    "source": [
      "\\(A\\subset X\\)이고 \\(H:X\\times I\\to Y\\)가 호모토피이다. \\(I=[0,1]\\)이다. \\(H\\)가 \\((X/A)\\times I\\) 위의 호모토피로 내려가기 위한 필요충분조건은?",
      "각 시간에 \\(A\\) 위에서 상수여야 몫의 동치류에 대해 잘 정의된다. \\(I\\)가 국소콤팩트 하우스도르프이므로 몫사상과 \\(I\\)의 항등사상의 곱은 몫사상이며, 따라서 내려간 사상은 연속이다.",
      "처음과 마지막 시간에만 A 위에서 상수이다",
      "모든 시간에 X 전체에서 상수이다",
      "A가 닫혀 있다",
      "각 시간에 A 위에서 상수이다"
    ],
    "en": [
      "Let \\(A\\subset X\\) and let \\(H:X\\times I\\to Y\\) be a homotopy, where \\(I=[0,1]\\). What is necessary and sufficient for it to descend to a homotopy on \\((X/A)\\times I\\)?",
      "Constancy on A at each time is exactly the condition for well-definedness on quotient classes. Since I is locally compact Hausdorff, the product of the quotient map with the identity of I is a quotient map, giving continuity of the descended map.",
      "It is constant on A only at the initial and final times",
      "It is constant on all of X at every time",
      "A is closed",
      "It is constant on A at each time"
    ]
  },
  "at33.dieck.ch04.q07": {
    "source": [
      "구별되는 세 원의 위상적 합을 \\(X\\), \\(S^1\\sqcup\\{p\\}\\)를 \\(Y\\)라 하자. 정확히 원 하나를 \\(\\{p\\}\\)로 보내고, 나머지 두 원에서 \\(S^1\\)로 가는 사상의 차수가 각각 \\(\\{-1,0,1\\}\\)에 속하는 사상 \\(X\\to Y\\)의 비기점 호모토피류는 몇 개인가? 답은 정수로 입력하라.",
      "호모토피 동안 각 원은 처음 택한 공역 성분 안에 머문다. 원 성분으로 가는 사상은 차수로 호모토피류를 분류한다. \\(p\\)로 갈 원을 세 가지 방법으로 택하고, 나머지 두 원의 차수를 독립적으로 세 가지씩 택하므로 \\(3\\cdot3^2=27\\)개이다."
    ],
    "en": [
      "Let \\(X\\) be the disjoint union of three labeled circles and \\(Y=S^1\\sqcup\\{p\\}\\). How many unbased homotopy classes of maps \\(X\\to Y\\) send exactly one circle into \\(\\{p\\}\\), with each of the other two maps to \\(S^1\\) of degree in \\(\\{-1,0,1\\}\\)? Enter an integer.",
      "Each circle stays in its chosen target component throughout a homotopy. Within the circle component, maps are classified up to homotopy by their degree. There are three choices of the circle sent to \\(p\\) and independently three degree choices for each of the other two circles, so there are \\(3\\cdot3^2=27\\) classes."
    ]
  },
  "at33.dieck.ch04.q08": {
    "source": [
      "\\(D^2\\)의 항등사상에서 상수사상으로 가는 호모토피가 모든 시간에 \\(S^1=\\partial D^2\\)를 자기 자신 안으로 보낼 수 있는가?",
      "경계에 제한하면 차수 \\(1\\)인 \\(S^1\\)의 항등사상과 차수 \\(0\\)인 \\(S^1\\)로의 상수사상 사이의 호모토피를 얻게 된다. 차수는 호모토피 불변량이므로 불가능하다.",
      "불가능하다. 경계에서 사상의 차수가 바뀌어야 한다.",
      "가능하다. 경계 위의 모든 사상은 경계 안에서 수축한다.",
      "가능하다. 원판의 수축은 항상 경계를 보존한다.",
      "불가능하다. 원판 자체가 수축 가능하지 않다."
    ],
    "en": [
      "Can a homotopy from the identity of \\(D^2\\) to a constant map take \\(S^1=\\partial D^2\\) into itself at every time?",
      "Restriction to the boundary would homotope the identity of \\(S^1\\), of degree \\(1\\), to a constant map to \\(S^1\\), of degree \\(0\\). Degree is homotopy invariant.",
      "No: the boundary degree would have to change.",
      "Yes: every map on the boundary always contracts within the boundary.",
      "Yes: a contraction of the disk always preserves its boundary.",
      "No: the disk itself is not contractible."
    ]
  },
  "at33.dieck.ch04.q09": {
    "source": [
      "\\(X\\)는 서로소인 두 닫힌 원판의 합이고 \\(Y\\)는 서로소인 세 닫힌 구간의 합이다. X의 첫째 원판 중심과 Y의 첫째 구간 왼쪽 끝점을 기점으로 삼는다. 기점 보존 사상의 기점 고정 호모토피류는 몇 개인가? 답은 정수로 입력하라.",
      "첫째 원판은 첫째 구간으로 가야 한다. 둘째 원판은 세 구간 중 하나로 간다. 같은 성분 선택을 갖는 두 사상은 각 구간에서 선형 보간으로 기점을 고정하며 연결된다. 다른 선택은 시간 경로로 연결될 수 없다. 따라서 3이다."
    ],
    "en": [
      "Let X be the disjoint union of two closed disks and Y the disjoint union of three closed intervals. Base X at the center of its first disk and Y at the left endpoint of its first interval. How many based homotopy classes of basepoint-preserving maps are there? Enter an integer.",
      "The first disk must map into the first interval. The second disk can map into any of the three intervals. Maps with the same component choices are joined by linear interpolation in each interval, fixing the basepoint. Different choices cannot be joined by time paths. Hence there are 3 classes."
    ]
  }
});
