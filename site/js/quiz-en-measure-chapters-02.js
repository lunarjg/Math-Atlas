// English presentation for the Bartle chapter battles.
'use strict';
MA.quizEnglish.register({
  "measure-bartle-02.ch11.q01": {
    "source": [
      "셀 \\(C=[-2,1)\\times[1,5)\\times[-1,1)\\)의 부피는 얼마인가?",
      "셀의 부피는 각 좌표 방향의 변 길이의 곱이다. 따라서 \\(v(C)=3\\cdot4\\cdot2=24\\)이다. 나머지 보기 12, 18, 30은 이 곱과 일치하지 않는다.",
      "12",
      "24",
      "18",
      "30"
    ],
    "en": [
      "What is the volume of the cell \\(C=[-2,1)\\times[1,5)\\times[-1,1)\\)?",
      "The volume of a cell is the product of its side lengths in the coordinate directions. Thus \\(v(C)=3\\cdot4\\cdot2=24\\). The other choices, 12, 18, and 30, do not equal this product.",
      "12",
      "24",
      "18",
      "30"
    ]
  },
  "measure-bartle-02.ch11.q02": {
    "source": [
      "두 셀 \\(A=[0,3)\\times[0,2)\\)와 \\(B=[2,5)\\times[1,4)\\)가 있다. 합집합의 넓이는 얼마인가?",
      "각 넓이는 \\(v(A)=6\\), \\(v(B)=9\\)이다. 교집합은 \\([2,3)\\times[1,2)\\)이므로 넓이가 1이다. 포함배제에 의해 합집합의 넓이는 \\(6+9-1=14\\)이다. 15는 중복을 제거하지 않은 값이고, 13과 16도 올바른 포함배제 결과가 아니다.",
      "15",
      "13",
      "16",
      "14"
    ],
    "en": [
      "Consider the cells \\(A=[0,3)\\times[0,2)\\) and \\(B=[2,5)\\times[1,4)\\). What is the area of their union?",
      "Their areas are \\(v(A)=6\\) and \\(v(B)=9\\). Their intersection is \\([2,3)\\times[1,2)\\), which has area 1. Inclusion-exclusion gives \\(6+9-1=14\\). The value 15 counts the overlap twice, while 13 and 16 are also inconsistent with inclusion-exclusion.",
      "15",
      "13",
      "16",
      "14"
    ]
  },
  "measure-bartle-02.ch11.q03": {
    "source": [
      "셀 \\(C=[0,6)\\times[0,5)\\)를 직선 \\(x=1\\), \\(x=4\\), \\(y=2\\)로 분할한다. 분할된 반열린 셀 중 넓이가 가장 큰 셀의 넓이를 정수로 입력하시오.",
      "가로 방향의 변 길이는 1, 3, 2이고 세로 방향의 변 길이는 2, 3이다. 모든 조합이 분할 셀로 나타나므로 최대 넓이는 \\(3\\cdot3=9\\)이다."
    ],
    "en": [
      "Partition the cell \\(C=[0,6)\\times[0,5)\\) along the lines \\(x=1\\), \\(x=4\\), and \\(y=2\\). Enter the area of the largest resulting half-open cell as an integer.",
      "The horizontal side lengths are 1, 3, and 2, while the vertical side lengths are 2 and 3. Every combination occurs in the partition, so the maximum area is \\(3\\cdot3=9\\)."
    ]
  },
  "measure-bartle-02.ch11.q04": {
    "source": [
      "임의의 유계 닫힌 직사각형 \\(R=[a,b]\\times[c,d]\\)에 대하여, 내부 \\(\\operatorname{int}(R)\\)의 르베그 측도는 \\(R\\)의 르베그 측도와 같다.",
      "직사각형의 경계는 유한 개의 유계 선분에 포함된다. 각 선분은 넓이가 임의로 작은 직사각형으로 덮을 수 있으므로 이차원 르베그 측도가 0이다. 따라서 경계를 제거해도 측도는 변하지 않는다. 퇴화한 직사각형의 경우에도 양쪽 측도는 모두 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For every bounded closed rectangle \\(R=[a,b]\\times[c,d]\\), the Lebesgue measure of its interior \\(\\operatorname{int}(R)\\) equals the Lebesgue measure of \\(R\\).",
      "The boundary is contained in finitely many bounded line segments. Each segment can be covered by rectangles of arbitrarily small area and therefore has two-dimensional Lebesgue measure zero. Removing the boundary does not change the measure. For a degenerate rectangle, both measures are zero.",
      "True",
      "False"
    ]
  },
  "measure-bartle-02.ch11.q05": {
    "source": [
      "양의 변 길이를 갖는 반열린 셀 \\(C\\subset\\mathbb R^2\\)에 변환 \\(T(x,y)=(3x+2,y/2-1)\\)을 적용한다. \\(v(T(C))/v(C)\\)의 값은 무엇인가?",
      "평행이동은 변 길이를 바꾸지 않는다. 첫 번째 좌표 방향의 길이는 3배, 두 번째 방향의 길이는 \\(1/2\\)배가 되므로 부피의 비는 \\(3/2\\)이다. 3과 \\(1/2\\)는 각각 한 방향의 배율만 반영하며, 1은 전체 배율이 아니다.",
      "\\(3\\)",
      "\\(1/2\\)",
      "\\(3/2\\)",
      "\\(1\\)"
    ],
    "en": [
      "Apply the transformation \\(T(x,y)=(3x+2,y/2-1)\\) to a half-open cell \\(C\\subset\\mathbb R^2\\) with positive side lengths. What is the ratio \\(v(T(C))/v(C)\\)?",
      "Translations do not change side lengths. The first coordinate length is multiplied by 3 and the second by \\(1/2\\), giving a volume ratio of \\(3/2\\). The choices 3 and \\(1/2\\) account for only one direction, while 1 is not the total scaling factor.",
      "\\(3\\)",
      "\\(1/2\\)",
      "\\(3/2\\)",
      "\\(1\\)"
    ]
  },
  "measure-bartle-02.ch11.q06": {
    "source": [
      "단위 정사각형 \\([0,1)^2\\) 안의 띠 \\(S=\\{(x,y)\\in[0,1)^2:|x-y|<1/2\\}\\)를 생각하자. \\(S\\)의 넓이의 4배를 정수로 구하라.",
      "정사각형에서 \\(S\\)를 제외하면 좌상단과 우하단에 각각 두 직각변의 길이가 \\(1/2\\)인 삼각형이 남는다. 경계는 넓이가 0이고 두 삼각형의 넓이는 각각 \\(1/8\\)이므로 \\(S\\)의 넓이는 \\(3/4\\), 그 4배는 3이다."
    ],
    "en": [
      "Consider the band \\(S=\\{(x,y)\\in[0,1)^2:|x-y|<1/2\\}\\) in the unit square. Enter four times the area of \\(S\\) as an integer.",
      "The complement of \\(S\\) in the square consists, up to boundary segments of area zero, of two right triangles with legs \\(1/2\\), each of area \\(1/8\\). Thus \\(S\\) has area \\(3/4\\), and four times its area is 3."
    ]
  },
  "measure-bartle-02.ch11.q07": {
    "source": [
      "모든 유계 반열린 셀 \\(C=[a,b)\\times[c,d)\\)에 대해 \\(w(C)=(b-a)^2(d-c)\\)로 정의한다. 이 함수의 성질을 올바르게 설명한 것은 무엇인가?",
      "평행이동은 변 길이를 바꾸지 않으므로 평행이동 불변이다. 그러나 \\([0,2)\\times[0,1)\\)의 값은 4이고, 이를 \\(x=1\\)에서 분할한 두 셀의 값의 합은 2이다. 따라서 유한가법적이지 않다. 반면 수평 방향 분할에서는 두 번째 변 길이에 대한 선형성으로 가법성이 성립한다. 단위 정사각형의 값은 1이므로 나머지 주장들도 틀리다.",
      "평행이동 불변이 아니지만 유한가법적이다.",
      "평행이동 불변이지만 유한가법적이지 않다.",
      "평행이동 불변이며 모든 유한 셀 분할에 대해 가법적이다.",
      "단위 정사각형에서 값이 0이다."
    ],
    "en": [
      "For every bounded half-open cell \\(C=[a,b)\\times[c,d)\\), define \\(w(C)=(b-a)^2(d-c)\\). Which statement correctly describes this function?",
      "Translations preserve side lengths, so the function is translation invariant. However, its value on \\([0,2)\\times[0,1)\\) is 4, whereas splitting this cell at \\(x=1\\) produces two cells whose values sum to 2. Hence it is not finitely additive. Additivity does hold for horizontal cuts because the function is linear in the second side length. Its value on the unit square is 1, ruling out the remaining claims.",
      "It is not translation invariant but is finitely additive.",
      "It is translation invariant but is not finitely additive.",
      "It is translation invariant and additive under every finite cell partition.",
      "Its value on the unit square is zero."
    ]
  },
  "measure-bartle-02.ch11.q08": {
    "source": [
      "유계 반열린 직사각형들의 대수 위에 비음수 유한가법적 함수 \\(\\nu\\)가 정의되어 있고, 모든 평행이동에 대해 불변이며 \\(\\nu([0,1)^2)=1\\)이라고 하자. 여기서 대수는 유계 반열린 직사각형들의 유한 합집합으로 이루어진 집합족을 뜻한다. \\(12\\nu([0,3/2)\\times[0,4/3))\\)의 값을 정수로 입력하시오.",
      "단위 정사각형을 가로 2등분, 세로 3등분하면 합동인 6개의 셀이 생긴다. 평행이동 불변성과 유한가법성에 의해 각 셀의 값은 \\(1/6\\)이다. 주어진 직사각형은 이러한 셀 12개로 분할되므로 그 값은 \\(12/6=2\\)이다. 따라서 요구된 값은 \\(12\\cdot2=24\\)이다. 가산가법성은 필요하지 않다."
    ],
    "en": [
      "Suppose \\(\\nu\\) is a nonnegative, finitely additive function on the ring of finite unions of bounded half-open rectangles. Assume that it is invariant under every translation and that \\(\\nu([0,1)^2)=1\\). Enter the value of \\(12\\nu([0,3/2)\\times[0,4/3))\\) as an integer.",
      "Partition the unit square into two equal parts horizontally and three equal parts vertically, obtaining six congruent cells. Translation invariance and finite additivity imply that each has value \\(1/6\\). The specified rectangle can be partitioned into twelve such cells, so its value is \\(12/6=2\\). The requested value is therefore \\(12\\cdot2=24\\). Countable additivity is not required."
    ]
  },
  "measure-bartle-02.ch11.q09": {
    "source": [
      "유계 반열린 구간들의 유한 합집합으로 이루어진 환 위에 비음수 유한가법적 함수 \\(\\nu\\)가 정의되어 있다. 모든 유리수 평행이동에 대해 불변이고 \\(\\nu([0,1))=1\\)이라고 하자. 임의의 실수 \\(a<b\\)에 대해 반드시 성립하는 결론은 무엇인가?",
      "유리수 끝점을 갖는 구간은 단위구간의 균등분할과 유리수 평행이동을 이용하여 값이 구간 길이와 같음을 보일 수 있다. 비음수성과 유한가법성은 단조성을 보장한다. 따라서 임의의 실수 끝점을 갖는 구간을 내부와 외부에서 유리수 끝점 구간으로 근사하면 조임에 의해 \\(\\nu([a,b))=b-a\\)이다. 특히 모든 실수 평행이동에 대한 불변성도 따라온다. 무리수 끝점에서 임의의 값을 지정하거나 구간의 위치에 따라 값을 바꿀 수 없다.",
      "끝점 중 하나라도 무리수이면 값을 임의로 지정할 수 있다.",
      "구간 길이가 1보다 작으면 값은 반드시 0이다.",
      "같은 길이의 구간이라도 무리수만큼 평행이동하면 값이 달라질 수 있다.",
      "\\(\\nu([a,b))=b-a\\)이다."
    ],
    "en": [
      "Let \\(\\nu\\) be a nonnegative, finitely additive function on the ring of finite unions of bounded half-open intervals. Suppose it is invariant under every rational translation and satisfies \\(\\nu([0,1))=1\\). Which conclusion must hold for arbitrary real numbers \\(a<b\\)?",
      "Equal subdivisions of the unit interval and rational translations show that intervals with rational endpoints have values equal to their lengths. Nonnegativity and finite additivity imply monotonicity. Approximating an arbitrary interval from inside and outside by intervals with rational endpoints therefore gives \\(\\nu([a,b))=b-a\\) by squeezing. In particular, invariance under all real translations follows. Values at irrational endpoints cannot be assigned freely or depend on the interval's position.",
      "Its value can be assigned arbitrarily whenever at least one endpoint is irrational.",
      "Its value must be zero whenever its length is less than 1.",
      "Translating an interval by an irrational number may change its value.",
      "\\(\\nu([a,b))=b-a\\)."
    ]
  },
  "measure-bartle-02.ch14.q01": {
    "source": [
      "집합 \\(E=[0,1]\\setminus\\mathbb Q\\)에 관한 설명 중 옳은 것은 무엇인가? 여기서 \\(m\\)은 일차원 르베그 측도이다.",
      "유리수 집합은 가산집합이므로 보렐 집합이며 측도가 0이다. 따라서 \\(E\\)는 보렐 집합이고 \\(m(E)=1\\)이다. 모든 열린 구간에는 유리수가 존재하므로 \\(E\\)의 내부는 공집합이다. 따라서 양의 측도를 갖는 집합이 반드시 비어 있지 않은 내부를 갖는 것은 아니다.",
      "\\(E\\)는 보렐 집합이고 측도가 1이며 내부가 공집합이다.",
      "\\(E\\)는 보렐 집합이고 측도가 0이다.",
      "\\(E\\)는 르베그 가측이지만 보렐 집합은 아니다.",
      "\\(E\\)는 측도가 1이고 비어 있지 않은 내부를 갖는다."
    ],
    "en": [
      "Which statement about \\(E=[0,1]\\setminus\\mathbb Q\\) is correct? Here \\(m\\) denotes one-dimensional Lebesgue measure.",
      "The rationals form a countable Borel set of measure zero. Hence \\(E\\) is Borel and \\(m(E)=1\\). Every nonempty open interval contains a rational number, so the interior of \\(E\\) is empty. Positive measure therefore does not imply nonempty interior.",
      "\\(E\\) is Borel, has measure 1, and has empty interior.",
      "\\(E\\) is Borel and has measure zero.",
      "\\(E\\) is Lebesgue measurable but is not Borel.",
      "\\(E\\) has measure 1 and nonempty interior."
    ]
  },
  "measure-bartle-02.ch14.q02": {
    "source": [
      "\\(E=\\bigcup_{n=1}^{\\infty}[n,n+2^{-n})\\)이라 하자. 일차원 르베그 측도를 \\(m\\)이라 할 때 \\(8m(E)\\)의 값을 정수로 입력하시오.",
      "각 구간은 서로소인 보렐 집합이다. 가산가법성에 의해 \\(m(E)=\\sum_{n=1}^{\\infty}2^{-n}=1\\)이다. 따라서 \\(8m(E)=8\\)이다. 집합이 유계가 아니어도 유한한 측도를 가질 수 있다."
    ],
    "en": [
      "Let \\(E=\\bigcup_{n=1}^{\\infty}[n,n+2^{-n})\\). Writing \\(m\\) for one-dimensional Lebesgue measure, enter the value of \\(8m(E)\\) as an integer.",
      "The intervals are pairwise disjoint Borel sets. Countable additivity gives \\(m(E)=\\sum_{n=1}^{\\infty}2^{-n}=1\\). Thus \\(8m(E)=8\\). An unbounded set can have finite measure."
    ]
  },
  "measure-bartle-02.ch14.q03": {
    "source": [
      "실수에서 콤팩트 영집합들의 가산 합집합은 반드시 닫힌집합이다.",
      "\\(\\{1/n\\}\\)은 각각 콤팩트 영집합이지만, \\(n\\ge1\\)에 대한 합집합에는 극한점 \\(0\\)이 포함되지 않아 닫혀 있지 않다. 합집합 자체는 여전히 가측 영집합이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In the real line, a countable union of compact null sets must be closed.",
      "Each singleton \\(\\{1/n\\}\\) is compact and null, but their union over \\(n\\ge1\\) omits the limit point \\(0\\), so it is not closed. The union is still a measurable null set.",
      "True",
      "False"
    ]
  },
  "measure-bartle-02.ch14.q04": {
    "source": [
      "평면 집합 \\(G=\\{(x,x^2):0\\le x\\le1\\}\\)에 관한 설명 중 옳은 것은 무엇인가?",
      "연속함수의 콤팩트 구간 위 그래프이므로 \\(G\\)는 콤팩트하다. 구간을 길이 \\(1/n\\)인 부분구간으로 분할하면 각 부분구간에서 함수값의 진폭은 최대 \\(2/n\\)이다. 따라서 그래프를 총넓이가 최대 \\(2/n\\)인 닫힌 직사각형들로 덮을 수 있다. 그러므로 이차원 르베그 측도는 0이다. 첫 번째 좌표로의 사영은 \\([0,1]\\)이므로 비가산집합이다. 비어 있지 않은 열린집합은 양의 측도를 가지므로 내부는 공집합이다.",
      "가산집합이다.",
      "이차원 르베그 측도가 1이다.",
      "콤팩트한 비가산 영집합이다.",
      "비어 있지 않은 내부를 갖는다."
    ],
    "en": [
      "Which statement about the planar set \\(G=\\{(x,x^2):0\\le x\\le1\\}\\) is correct?",
      "The graph of a continuous function on a compact interval is compact. Partition the interval into subintervals of length \\(1/n\\). On each subinterval the oscillation is at most \\(2/n\\), so the graph can be covered by closed rectangles of total area at most \\(2/n\\). Its two-dimensional Lebesgue measure is therefore zero. Its projection onto the first coordinate is \\([0,1]\\), so it is uncountable. Its interior is empty because every nonempty open set has positive measure.",
      "It is countable.",
      "Its two-dimensional Lebesgue measure is 1.",
      "It is a compact, uncountable null set.",
      "It has nonempty interior."
    ]
  },
  "measure-bartle-02.ch14.q05": {
    "source": [
      "표준 삼등분 칸토어 집합의 구성에서 \\(C_0=[0,1]\\)이고, \\(C_n\\)은 \\(C_{n-1}\\)의 각 성분에서 가운데 열린 삼분의 일 구간을 제거하여 얻는다. \\(C_4\\)의 르베그 측도를 \\(m(C_4)\\)라 할 때 \\(81m(C_4)\\)를 정수로 입력하시오.",
      "각 단계에서 이전 단계의 전체 길이 중 \\(2/3\\)가 남는다. 따라서 \\(m(C_4)=(2/3)^4=16/81\\)이다. 요구된 값은 16이다."
    ],
    "en": [
      "In the standard middle-thirds Cantor set construction, let \\(C_0=[0,1]\\), and obtain \\(C_n\\) by removing the open middle third of each component of \\(C_{n-1}\\). Enter \\(81m(C_4)\\) as an integer, where \\(m\\) is Lebesgue measure.",
      "At each stage, two-thirds of the preceding total length remains. Hence \\(m(C_4)=(2/3)^4=16/81\\). The requested value is 16."
    ]
  },
  "measure-bartle-02.ch14.q06": {
    "source": [
      "\\([0,1]\\)에서 시작하여 단계 \\(n\\ge1\\)마다 남아 있는 \\(2^{n-1}\\)개의 닫힌 구간 각각의 가운데에서 길이 \\(4^{-n}\\)인 열린 구간을 제거한다. 모든 단계에서 남은 집합의 교집합을 \\(F\\)라 하자. \\(F\\)의 성질을 올바르게 설명한 것은 무엇인가?",
      "단계 \\(n\\)에서 제거되는 총길이는 \\(2^{n-1}4^{-n}=2^{-n-1}\\)이다. 전체 제거 길이는 \\(\\sum_{n=1}^{\\infty}2^{-n-1}=1/2\\)이다. 각 단계의 성분들은 같은 길이를 가지며, 단계 \\(n\\) 이후 각 성분의 길이는 \\(2^{-n-1}+2^{-2n-1}\\)이다. 따라서 다음 단계의 제거가 가능하고 성분 길이는 0으로 수렴한다. 교집합은 닫힌 유계 집합이며 측도가 \\(1/2\\)이다. 성분 길이가 0으로 수렴하므로 어떤 양의 길이의 구간도 포함하지 않는다. 따라서 내부가 공집합인 콤팩트 집합이다.",
      "측도가 0인 콤팩트 집합이다.",
      "측도가 \\(1/2\\)이고 내부가 비어 있지 않은 콤팩트 집합이다.",
      "측도가 1이고 내부가 공집합인 콤팩트 집합이다.",
      "측도가 \\(1/2\\)이고 내부가 공집합인 콤팩트 집합이다."
    ],
    "en": [
      "Start with \\([0,1]\\). At stage \\(n\\ge1\\), remove an open middle interval of length \\(4^{-n}\\) from each of the \\(2^{n-1}\\) remaining closed intervals. Let \\(F\\) be the intersection of the sets remaining at all stages. Which statement correctly describes \\(F\\)?",
      "The total length removed at stage \\(n\\) is \\(2^{n-1}4^{-n}=2^{-n-1}\\). The total removed length is \\(\\sum_{n=1}^{\\infty}2^{-n-1}=1/2\\). The components at each stage have equal lengths, and after stage \\(n\\) each has length \\(2^{-n-1}+2^{-2n-1}\\). Thus the next removal is possible, and the component lengths tend to zero. The intersection is closed and bounded and has measure \\(1/2\\). Since the component lengths tend to zero, it contains no interval of positive length. It is therefore compact with empty interior.",
      "It is a compact set of measure zero.",
      "It is a compact set of measure \\(1/2\\) with nonempty interior.",
      "It is a compact set of measure 1 with empty interior.",
      "It is a compact set of measure \\(1/2\\) with empty interior."
    ]
  },
  "measure-bartle-02.ch14.q07": {
    "source": [
      "표준 칸토어 집합을 \\(K\\subset[0,1]\\)이라 하자. 선택공리를 가정할 때, 르베그 가측이지만 보렐 집합이 아닌 집합의 존재를 올바르게 설명하는 논증은 무엇인가?",
      "칸토어 집합은 측도가 0이고 기수가 연속체의 기수 \\(\\mathfrak c\\)와 같다. 르베그 측도의 완비성에 의해 그 모든 부분집합은 르베그 가측이다. 그러나 부분집합의 개수는 \\(2^{\\mathfrak c}\\)이고 실수 직선의 보렐 집합 전체의 개수는 \\(\\mathfrak c\\)이다. 칸토어 정리에 의해 \\(2^{\\mathfrak c}>\\mathfrak c\\)이므로 보렐 집합이 아닌 부분집합이 존재한다. 영집합의 부분집합이 모두 보렐이라는 주장과 비가산집합이 반드시 양의 측도를 갖는다는 주장은 틀리다. 또한 가산집합은 모두 보렐 집합이다.",
      "칸토어 집합은 닫혀 있으므로 그 모든 부분집합이 보렐 집합이다.",
      "칸토어 집합의 모든 부분집합은 르베그 가측이지만, 그 개수는 전체 보렐 집합의 개수보다 많다.",
      "칸토어 집합은 비가산집합이므로 모든 비가산 부분집합의 측도가 양수이다.",
      "실수의 가산 부분집합 중 보렐 집합이 아닌 것이 반드시 존재한다."
    ],
    "en": [
      "Let \\(K\\subset[0,1]\\) be the standard Cantor set. Assuming the axiom of choice, which argument correctly establishes the existence of a Lebesgue measurable set that is not Borel?",
      "The Cantor set has measure zero and cardinality equal to the continuum \\(\\mathfrak c\\). By completeness of Lebesgue measure, all its subsets are Lebesgue measurable. However, it has \\(2^{\\mathfrak c}\\) subsets, whereas the collection of all Borel subsets of the real line has cardinality \\(\\mathfrak c\\). Cantor's theorem gives \\(2^{\\mathfrak c}>\\mathfrak c\\), so some subsets are not Borel. Neither the claim that every subset of a null set is Borel nor the claim that every uncountable set has positive measure is valid. Every countable subset of the real line is Borel.",
      "Since the Cantor set is closed, all its subsets are Borel.",
      "Every subset of the Cantor set is Lebesgue measurable, but there are more such subsets than there are Borel sets.",
      "Since the Cantor set is uncountable, every uncountable subset of it has positive measure.",
      "There must exist a countable subset of the real line that is not Borel."
    ]
  },
  "measure-bartle-02.ch14.q08": {
    "source": [
      "양의 정수 \\(n\\)에 대해 \\(E_n=[0,1/n]\\cup[2-1/n,3+1/n]\\cup[5,5+1/n]\\)으로 정의한다. \\(E=\\bigcap_{n=1}^{\\infty}E_n\\)의 일차원 르베그 측도를 정수로 입력하시오.",
      "세 구간족은 각각 감소한다. 유한 개의 감소하는 집합족에 대해서는 교집합과 유한 합집합을 교환할 수 있다. 각 구간족의 교집합은 차례로 \\(\\{0\\}\\), \\([2,3]\\), \\(\\{5\\}\\)이다. 따라서 \\(E=\\{0\\}\\cup[2,3]\\cup\\{5\\}\\)이다. 두 한원소 집합의 측도는 0이므로 \\(m(E)=1\\)이다."
    ],
    "en": [
      "For each positive integer \\(n\\), define \\(E_n=[0,1/n]\\cup[2-1/n,3+1/n]\\cup[5,5+1/n]\\). Enter the one-dimensional Lebesgue measure of \\(E=\\bigcap_{n=1}^{\\infty}E_n\\) as an integer.",
      "Each of the three interval families is decreasing. For finitely many decreasing families, the intersection over the stages commutes with the finite union. The intersections of the individual families are respectively \\(\\{0\\}\\), \\([2,3]\\), and \\(\\{5\\}\\). Hence \\(E=\\{0\\}\\cup[2,3]\\cup\\{5\\}\\). Both singleton sets have measure zero, so \\(m(E)=1\\)."
    ]
  },
  "measure-bartle-02.ch14.q09": {
    "source": [
      "선택공리를 가정한다. \\([0,1)\\)에서 \\(x\\sim y\\)를 \\(x-y\\in\\mathbb Q\\)로 정의하고, 각 동치류에서 정확히 한 원소를 선택한 집합을 \\(V\\)라 하자. \\(V\\)에 대해 반드시 성립하는 것은 무엇인가?",
      "\\(q\\in\\mathbb Q\\cap(-1,1)\\)에 대한 평행이동 집합 \\(V+q\\)들은 서로소이다. 실제로 두 평행이동 집합의 교점이 존재하면 두 대표원의 차이가 유리수이므로 대표원이 같고 평행이동량도 같다. 이들의 합집합은 \\([0,1)\\)을 포함하고 \\((-1,2)\\)에 포함된다. 만약 \\(V\\)가 르베그 가측이고 측도가 0이면 합집합의 측도가 0이 되어 모순이다. 측도가 양수이면 가산가법성과 평행이동 불변성에 의해 합집합의 측도가 무한대가 되어 역시 모순이다. 따라서 \\(V\\)는 르베그 가측이 아니다. 보렐 집합과 가산집합은 모두 르베그 가측이므로 나머지 보기들도 틀리다.",
      "르베그 가측이며 측도가 0이다.",
      "르베그 가측이며 측도가 양수이다.",
      "르베그 가측이 아니다.",
      "가산 보렐 집합이다."
    ],
    "en": [
      "Assume the axiom of choice. Define an equivalence relation on \\([0,1)\\) by \\(x\\sim y\\) if \\(x-y\\in\\mathbb Q\\). Let \\(V\\) contain exactly one representative from each equivalence class. Which statement must hold?",
      "The translates \\(V+q\\), for \\(q\\in\\mathbb Q\\cap(-1,1)\\), are pairwise disjoint. Indeed, an intersection would imply that two representatives differ by a rational number, forcing the representatives and then the translation parameters to coincide. Their union contains \\([0,1)\\) and is contained in \\((-1,2)\\). If \\(V\\) were measurable with measure zero, the union would have measure zero, a contradiction. If its measure were positive, countable additivity and translation invariance would give the union infinite measure, also a contradiction. Hence \\(V\\) is not Lebesgue measurable. Since all Borel sets and all countable sets are Lebesgue measurable, the remaining choices are false.",
      "It is Lebesgue measurable and has measure zero.",
      "It is Lebesgue measurable and has positive measure.",
      "It is not Lebesgue measurable.",
      "It is a countable Borel set."
    ]
  }
});
