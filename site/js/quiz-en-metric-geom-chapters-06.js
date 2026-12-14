// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "mg06.papadopoulos.ch03.q01": {
    "source": [
      "거리공간 \\((X,d)\\)의 공집합이 아닌 부분집합 \\(A\\)에 대해 \\(f(x)=\\inf_{a\\in A}d(x,a)\\)라 하자. \\(A\\)가 닫혀 있다는 가정 없이 반드시 성립하는 것은?",
      "각 \\(a\\in A\\)에 대해 \\(d(x,a)\\le d(x,y)+d(y,a)\\)이다. 하한을 취하고 \\(x,y\\)를 바꾸어 적용하면 \\(|f(x)-f(y)|\\le d(x,y)\\)를 얻는다.",
      "함수 \\(f\\)는 항상 일대일이다.",
      "함수 \\(f\\)는 항상 상수이다.",
      "함수 \\(f\\)는 \\(1\\)-Lipschitz이다.",
      "함수 \\(f\\)의 영점 집합은 반드시 \\(A\\)와 같다."
    ],
    "en": [
      "For a nonempty subset \\(A\\) of a metric space \\((X,d)\\), let \\(f(x)=\\inf_{a\\in A}d(x,a)\\). What must hold, without assuming \\(A\\) is closed?",
      "For every \\(a\\in A\\), \\(d(x,a)\\le d(x,y)+d(y,a)\\). Taking infima and interchanging \\(x,y\\) yields \\(|f(x)-f(y)|\\le d(x,y)\\).",
      "The function \\(f\\) is always injective.",
      "The function \\(f\\) is always constant.",
      "The function \\(f\\) is \\(1\\)-Lipschitz.",
      "The zero set of \\(f\\) must equal \\(A\\)."
    ]
  },
  "mg06.papadopoulos.ch03.q02": {
    "source": [
      "유클리드 거리에서 \\(f(x,y)=x+2y\\)의 최소 Lipschitz 상수는?",
      "Cauchy–Schwarz 부등식에서 상계가 나오며 방향 \\((1,2)\\)에서 등호가 성립한다.",
      "\\(2\\)",
      "\\(\\sqrt5\\)",
      "\\(3\\)",
      "\\(5\\)"
    ],
    "en": [
      "What is the optimal Lipschitz constant of \\(f(x,y)=x+2y\\) for Euclidean metrics?",
      "Cauchy–Schwarz gives the upper bound, attained in direction \\((1,2)\\).",
      "\\(2\\)",
      "\\(\\sqrt5\\)",
      "\\(3\\)",
      "\\(5\\)"
    ]
  },
  "mg06.papadopoulos.ch03.q03": {
    "source": [
      "정수 집합에 보통 거리를 주고 \\(f(n)=(-1)^n\\)으로 둔다. 최소 Lipschitz 상수는?",
      "출력 거리는 최대 2이고 입력 거리는 최소 1이다. 인접 정수에서 등호가 성립한다.",
      "0",
      "1",
      "\\(\\sqrt2\\)",
      "2"
    ],
    "en": [
      "Equip the integers with the usual metric. What is the optimal Lipschitz constant of \\(f(n)=(-1)^n\\)?",
      "Output distances are at most 2 and nonzero input distances are at least 1. Adjacent integers attain equality.",
      "0",
      "1",
      "\\(\\sqrt2\\)",
      "2"
    ]
  },
  "mg06.papadopoulos.ch03.q04": {
    "source": [
      "실직선 위에서 \\(f(x)=\\max\\{2x,0\\}\\), \\(g(t)=\\min\\{t,0\\}\\)이다. 합성 \\(g\\circ f\\)의 최적 Lipschitz 상수를 구하라. 답은 정수로 입력하라.",
      "\\(f(x)\\ge0\\)인 모든 \\(x\\)에 대해 \\(g(f(x))=0\\)이므로 합성은 상수이고, 최적 상수는 \\(0\\)이다."
    ],
    "en": [
      "On the real line let \\(f(x)=\\max\\{2x,0\\}\\) and \\(g(t)=\\min\\{t,0\\}\\). Find the optimal Lipschitz constant of \\(g\\circ f\\). Enter an integer.",
      "For all \\(x\\), we have \\(f(x)\\ge0\\), so \\(g(f(x))=0\\). The composite is constant and its optimal Lipschitz constant is \\(0\\)."
    ]
  },
  "mg06.papadopoulos.ch03.q05": {
    "source": [
      "보통 거리를 갖는 \\(X=\\{0,1,4\\}\\)에서 \\(f(0)=0,f(1)=4,f(4)=6\\)이다. 상에 정의된 역함수의 최적 Lipschitz 상수의 두 배를 구하라. 답은 정수로 입력하라.",
      "서로 다른 두 점을 비교하는 역함수의 거리 비율은 \\(1/4,4/6,3/2\\)이다. 최댓값이 \\(3/2\\)이므로 그 두 배는 \\(3\\)이다."
    ],
    "en": [
      "On \\(X=\\{0,1,4\\}\\) with the usual metric let \\(f(0)=0,f(1)=4,f(4)=6\\). Find twice the optimal Lipschitz constant of the inverse defined on the image. Enter an integer.",
      "The three inverse distance ratios for distinct pairs are \\(1/4,4/6,3/2\\). The maximum is \\(3/2\\), so twice that is \\(3\\)."
    ]
  },
  "mg06.papadopoulos.ch03.q06": {
    "source": [
      "보통 거리의 \\([0,1]\\)에서 \\(f(x)=x^2\\)이다. \\(f^{-1}\\)가 Hölder 연속인 최대 지수는?",
      "제곱근 차이는 입력 차이의 제곱근 이하이다. 0과 t를 비교하면 더 큰 지수에서는 비가 발산한다.",
      "\\(1/2\\)",
      "\\(2/3\\)",
      "\\(1\\)",
      "\\(2\\)"
    ],
    "en": [
      "For \\(f(x)=x^2\\) on \\([0,1]\\) with the usual metric, what is the largest Hölder exponent of \\(f^{-1}\\)?",
      "The difference of square roots is bounded by the square root of the input difference. Comparing 0 and t rules out every larger exponent.",
      "\\(1/2\\)",
      "\\(2/3\\)",
      "\\(1\\)",
      "\\(2\\)"
    ]
  },
  "mg06.papadopoulos.ch03.q07": {
    "source": [
      "완비 거리공간에서 1/2-축소사상 f가 \\(d(x,f(x))=6\\)을 만족한다. 고정점 p까지 거리의 보편적 최적 상계는?",
      "삼각부등식으로 \\(d(x,p)\\le6+d(x,p)/2\\)이다. 실수선의 \\(f(t)=t/2,x=12\\)에서 달성된다.",
      "6",
      "9",
      "12",
      "18"
    ],
    "en": [
      "A 1/2-contraction f on a nonempty complete metric space satisfies \\(d(x,f(x))=6\\). What is the sharp universal upper bound on the distance to its fixed point p?",
      "The triangle inequality gives \\(d(x,p)\\le6+d(x,p)/2\\). Equality holds for \\(f(t)=t/2,x=12\\) on the real line.",
      "6",
      "9",
      "12",
      "18"
    ]
  },
  "mg06.papadopoulos.ch03.q08": {
    "source": [
      "보통 거리의 실수선에서 \\(f(x)=2x+|x|\\)이다. \\(\\operatorname{Lip}(f)\\operatorname{Lip}(f^{-1})\\)를 구하라. 답은 정수로 입력하라.",
      "두 반직선의 기울기는 1과 3이며 0을 가로지르는 할선 기울기는 그 가중평균이다. 따라서 두 최적 상수는 3과 1이다."
    ],
    "en": [
      "On the real line with its usual metric let \\(f(x)=2x+|x|\\). Find \\(\\operatorname{Lip}(f)\\operatorname{Lip}(f^{-1})\\). Enter an integer.",
      "The slopes are 1 and 3, and secant slopes crossing zero are weighted averages of them. Thus the optimal constants are 3 and 1."
    ]
  },
  "mg06.papadopoulos.ch03.q09": {
    "source": [
      "공집합이 아닌 완비 거리공간에서 서로 다른 두 점 사이의 거리를 항상 엄격히 줄이는 모든 자기 사상은 고정점을 갖는다.",
      "반례: \\(X=[1,\\infty),f(x)=x+1/x\\). 서로 다른 x,y의 거리 비는 \\(1-1/(xy)\\)로 1 미만이고 고정점은 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every self-map of a nonempty complete metric space that strictly decreases the distance between every distinct pair has a fixed point.",
      "Counterexample: \\(X=[1,\\infty),f(x)=x+1/x\\). For distinct x,y the distance ratio is \\(1-1/(xy)\\), strictly below 1, but there is no fixed point.",
      "True",
      "False"
    ]
  },
  "mg06.papadopoulos.ch04.q01": {
    "source": [
      "평면의 맨해튼 거리에서 \\((1,-2),(4,2)\\) 사이 거리는?",
      "좌표 차이의 절댓값 합은 3+4=7이다.",
      "5",
      "7",
      "4",
      "25"
    ],
    "en": [
      "What is the Manhattan distance between \\((1,-2),(4,2)\\)?",
      "The sum of absolute coordinate differences is 3+4=7.",
      "5",
      "7",
      "4",
      "25"
    ]
  },
  "mg06.papadopoulos.ch04.q02": {
    "source": [
      "길이 \\(10\\)인 구간 \\([0,10]\\)의 두 끝을 하나로 붙이고 길이로 잰 최단경로 거리를 사용한다. 원래 좌표 \\(2\\)와 \\(9\\)에 해당하는 점 사이의 거리는?",
      "두 방향의 호 길이는 \\(9-2=7\\)과 \\(10-7=3\\)이다. 최단경로 거리는 작은 값 \\(3\\)이다.",
      "3",
      "5",
      "7",
      "9"
    ],
    "en": [
      "Identify the endpoints of the interval \\([0,10]\\) and use the shortest-path metric defined by arc length. What is the distance between the points with original coordinates \\(2\\) and \\(9\\)?",
      "The two arc lengths are \\(9-2=7\\) and \\(10-7=3\\). The shortest-path distance is the smaller value, \\(3\\).",
      "3",
      "5",
      "7",
      "9"
    ]
  },
  "mg06.papadopoulos.ch04.q03": {
    "source": [
      "보통 거리 d를 갖는 실수선에서 \\(\\rho=\\min(d,2)\\)이다. \\(\\rho(0,5)+\\rho(5,6)\\)는?",
      "각 항은 2와 1이다.",
      "6",
      "4",
      "2",
      "3"
    ],
    "en": [
      "On the real line with usual distance d, let \\(\\rho=\\min(d,2)\\). What is \\(\\rho(0,5)+\\rho(5,6)\\)?",
      "The two terms are 2 and 1.",
      "6",
      "4",
      "2",
      "3"
    ]
  },
  "mg06.papadopoulos.ch04.q04": {
    "source": [
      "세 점 A,B,C의 거리가 \\(d(A,B)=4,d(B,C)=7,d(A,C)=t\\)이다. 거리공간을 만드는 양의 정수 t의 개수는?",
      "삼각부등식은 \\(3\\le t\\le11\\)과 동치이다."
    ],
    "en": [
      "Three points A,B,C have distances \\(d(A,B)=4,d(B,C)=7,d(A,C)=t\\). How many positive integers t yield a metric?",
      "The triangle inequalities are equivalent to \\(3\\le t\\le11\\)."
    ]
  },
  "mg06.papadopoulos.ch04.q05": {
    "source": [
      "실수선에서 집합 \\(A=\\{0,4\\},B=\\{1,2,7\\}\\)의 Hausdorff 거리를 구하라. 답은 정수로 입력하라.",
      "A에서 B까지 최근접 거리의 최댓값은 2, 반대 방향은 3이다."
    ],
    "en": [
      "Find the Hausdorff distance between \\(A=\\{0,4\\},B=\\{1,2,7\\}\\) on the real line. Enter an integer.",
      "The maximum nearest-point distance from A to B is 2; in the reverse direction it is 3."
    ]
  },
  "mg06.papadopoulos.ch04.q06": {
    "source": [
      "실수선의 \\(d_p(x,y)=|x-y|^p\\)가 거리인 동시에 보통 거리와 전역 bi-Lipschitz 동치가 되는 양의 p는?",
      "p>1은 0,1,2의 삼각부등식을 위반한다. 0<p<1에서는 거리 비 \\(t^{p-1}\\)가 0 근처에서 발산한다. p=1만 가능하다.",
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(2\\)",
      "All positive p"
    ],
    "en": [
      "For which positive p is \\(d_p(x,y)=|x-y|^p\\) both a metric on the real line and globally bi-Lipschitz equivalent to the usual metric?",
      "For p>1 the triangle inequality fails at 0,1,2. For 0<p<1 the ratio \\(t^{p-1}\\) diverges near zero. Only p=1 works.",
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(2\\)",
      "All positive p"
    ]
  },
  "mg06.papadopoulos.ch04.q07": {
    "source": [
      "네 꼭짓점의 단위 정사각형 순환 그래프에 최단경로 거리 d를 준다. 같은 꼭짓점의 유클리드 거리 e에 대해 항등사상의 왜곡 \\(\\operatorname{Lip}(id_{d\\to e})\\operatorname{Lip}(id_{e\\to d})\\)은?",
      "인접점의 두 거리는 1이고 대각점은 각각 2와 제곱근 2이다. 최적 상수는 1과 제곱근 2이다.",
      "1",
      "\\(2\\)",
      "\\(\\sqrt2\\)",
      "\\(2\\sqrt2\\)"
    ],
    "en": [
      "Give the four vertices of a unit square cycle graph its shortest-path metric d. For the Euclidean metric e on the same vertices, what is the identity distortion \\(\\operatorname{Lip}(id_{d\\to e})\\operatorname{Lip}(id_{e\\to d})\\)?",
      "Adjacent distances are both 1; opposite distances are 2 and square root of 2. The optimal constants are 1 and square root of 2.",
      "1",
      "\\(2\\)",
      "\\(\\sqrt2\\)",
      "\\(2\\sqrt2\\)"
    ]
  },
  "mg06.papadopoulos.ch04.q08": {
    "source": [
      "세 점의 서로 다른 거리들이 2,3,4이다. \\(\\rho(x,y)=d(x,y)^2\\)를 간선 가중치로 하는 완전 그래프의 최단경로 거리 δ를 만든다. \\(\\sum_{\\{x,y\\}}(\\rho(x,y)-\\delta(x,y))\\)를 구하라. 합은 서로 다른 비순서 점쌍 전체에 대해 취한다. 답은 정수로 입력하라.",
      "가중치 4,9,16 중 16만 우회 경로 13으로 줄어든다. 차이의 합은 3이다."
    ],
    "en": [
      "Three points have pairwise distances 2,3,4. Form the shortest-path metric δ on the complete graph with edge weights \\(\\rho(x,y)=d(x,y)^2\\). Find \\(\\sum_{\\{x,y\\}}(\\rho(x,y)-\\delta(x,y))\\), summed over all unordered distinct pairs. Enter an integer.",
      "Of the weights 4,9,16, only 16 decreases, to 13 via the third vertex. The sum of reductions is 3."
    ]
  },
  "mg06.papadopoulos.ch04.q09": {
    "source": [
      "같은 집합 위의 두 완비 거리함수가 같은 위상을 유도하면 항등사상은 반드시 양방향 Lipschitz이다.",
      "\\(\\mathbb R\\)에서 \\(d(x,y)=|x-y|\\)와 \\(\\rho(x,y)=|x^3-y^3|\\)를 잡는다. 세제곱 함수는 실직선의 자기 위상동형이며 \\((\\mathbb R,\\rho)\\)를 보통의 완비 실직선으로 보내는 등거리 동형이다. 따라서 두 거리는 완비이고 위상은 같지만, \\(y=0\\)일 때 비율 \\(\\rho(x,0)/d(x,0)=x^2\\)는 위로 유계가 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "If two complete metrics on the same set induce the same topology, the identity is necessarily bi-Lipschitz.",
      "On \\(\\mathbb R\\) take \\(d(x,y)=|x-y|\\) and \\(\\rho(x,y)=|x^3-y^3|\\). Cubing is a homeomorphism of the line and an isometry from \\((\\mathbb R,\\rho)\\) to the usual complete real line. Thus the metrics are complete and induce the same topology, but \\(\\rho(x,0)/d(x,0)=x^2\\) is unbounded.",
      "True",
      "False"
    ]
  }
});
