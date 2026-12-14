// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "mg03.heinonen.ch01.q01": {
    "source": [
      "실수선에서 열린 공 \\(B(2,3)\\)은?",
      "중심에서 거리가 3 미만인 점들의 집합이다.",
      "\\((-3,3)\\)",
      "\\((-1,5)\\)",
      "\\([-1,5]\\)",
      "\\((2,5)\\)"
    ],
    "en": [
      "What is the open ball \\(B(2,3)\\) on the real line?",
      "It consists of points at distance strictly less than 3 from the center.",
      "\\((-3,3)\\)",
      "\\((-1,5)\\)",
      "\\([-1,5]\\)",
      "\\((2,5)\\)"
    ]
  },
  "mg03.heinonen.ch01.q02": {
    "source": [
      "거리공간에서 반지름이 \\(2\\)인 열린 공과 반지름이 \\(5\\)인 열린 공 \\(B\\)가 교차한다. 제시된 확대 중 모든 경우에 작은 공을 포함하는 것은?",
      "교점을 거쳐 삼각부등식을 적용하면 작은 공의 각 점에서 \\(B\\)의 중심까지 거리가 \\(5+2+2=9\\) 미만이다. 실수선에서 두 중심의 거리가 \\(6\\)이면 \\(1.5B\\)는 작은 공을 포함하지 못한다.",
      "\\(1B\\)",
      "\\(1.5B\\)",
      "\\(2B\\)",
      "\\(0.5B\\)"
    ],
    "en": [
      "In a metric space, an open ball of radius \\(2\\) intersects an open ball \\(B\\) of radius \\(5\\). Which listed dilation always contains the smaller ball?",
      "The triangle inequality through an intersection point bounds the distance to the center of \\(B\\) by strictly less than \\(5+2+2=9\\). On the real line, centers at distance \\(6\\) give a counterexample to containment in \\(1.5B\\).",
      "\\(1B\\)",
      "\\(1.5B\\)",
      "\\(2B\\)",
      "\\(0.5B\\)"
    ]
  },
  "mg03.heinonen.ch01.q03": {
    "source": [
      "실수선의 열린 공 \\(B(0,4)\\)를 세 배 확대했을 때 구간의 길이를 구하라. 답은 정수로 입력하라.",
      "반지름은 12이고 길이는 24이다."
    ],
    "en": [
      "Find the length of the triple dilation of the open ball \\(B(0,4)\\) on the real line. Enter an integer.",
      "The radius is 12, so the length is 24."
    ]
  },
  "mg03.heinonen.ch01.q04": {
    "source": [
      "르베그 가측집합 \\(E\\)가 각각 길이가 \\(2\\)인 서로소 열린 구간 일곱 개를 포함한다. 일곱 구간의 길이 합으로 얻는 \\(E\\)의 측도의 정수 하한을 구하라.",
      "유한 가법성으로 합은 14이다."
    ],
    "en": [
      "A Lebesgue measurable set \\(E\\) contains seven pairwise disjoint open intervals of length \\(2\\) each. Find the integer lower bound on its measure obtained by summing their lengths.",
      "Finite additivity gives 14."
    ]
  },
  "mg03.heinonen.ch01.q05": {
    "source": [
      "분리 가능한 거리공간에서 서로소인 비어 있지 않은 열린 공의 족은 가산이다.",
      "가산 조밀집합의 각 공에 속하는 첫 원소를 택하면 단사 대응을 얻는다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a separable metric space, every pairwise disjoint family of nonempty open balls is countable.",
      "Choosing the first point of an enumerated countable dense set in each ball gives an injection.",
      "True",
      "False"
    ]
  },
  "mg03.heinonen.ch01.q06": {
    "source": [
      "유한 공 족에서 남은 공 중 최대 반지름 공을 선택하고 교차하는 공을 제거하는 과정을 반복한다. 항상 성립하는 결론은?",
      "제거된 공의 반지름은 선택 공 이하이다. 삼각부등식으로 제거된 공은 선택 공의 3배 확대에 포함된다. 선택 공은 서로소이다.",
      "선택 공이 원래 합집합을 그대로 덮는다.",
      "선택 공의 중심은 모두 같다.",
      "선택 공은 최대 개수의 서로소 부분족이다.",
      "선택 공의 3배 확대가 원래 합집합을 덮는다."
    ],
    "en": [
      "For a finite family of balls, repeatedly select a remaining ball of largest radius and discard all balls intersecting it. Which conclusion always holds?",
      "Every discarded ball has radius at most that of its selected ball. The triangle inequality places it in the triple dilation. Selected balls are pairwise disjoint.",
      "The selected balls themselves cover the original union.",
      "All selected balls have the same center.",
      "The selected family has maximum possible cardinality among disjoint subfamilies.",
      "Triple dilations of selected balls cover the original union."
    ]
  },
  "mg03.heinonen.ch01.q07": {
    "source": [
      "실수선의 열린 공 \\(B(0,1)\\), \\(B(1.9,1)\\), \\(B(3.8,1)\\) 중 가운데 공만 선택했다. 이 선택에 대한 옳은 설명은?",
      "가운데 공은 양쪽과 교차하므로 선택은 극대이다. 양쪽 공은 서로소이므로 최대 개수는 아니다.",
      "극대이지만 최대 개수는 아니다.",
      "최대 개수이다.",
      "극대가 아니다.",
      "세 공은 쌍마다 서로소이다."
    ],
    "en": [
      "Among the real-line open balls \\(B(0,1)\\), \\(B(1.9,1)\\), and \\(B(3.8,1)\\), only the middle ball is selected. Which statement is correct?",
      "The middle ball intersects both others, so the selection is maximal. The two outer balls are disjoint, so it is not maximum in cardinality.",
      "It is maximal but not maximum in cardinality.",
      "It has maximum cardinality.",
      "It is not maximal.",
      "The three balls are pairwise disjoint."
    ]
  },
  "mg03.heinonen.ch01.q08": {
    "source": [
      "실수선에서 열린 공 \\(B(0,1)\\)만 선택하고 \\(B(1.9,1)\\)을 제거했다. 선택한 공을 두 배 확대해도 제거한 공을 덮지 못한다는 것을 보여 주는 점은?",
      "2.5는 제거 공에 속하지만 선택 공 중심에서 거리가 2보다 크다. 나머지 점은 제거 공 밖이거나 2배 공 안이다.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2.5\\)",
      "\\(3\\)"
    ],
    "en": [
      "On the real line the open ball \\(B(0,1)\\) is selected and \\(B(1.9,1)\\) is discarded. Which point shows that doubling the selected ball does not cover the discarded ball?",
      "The point 2.5 belongs to the discarded ball but has distance greater than 2 from the selected center. The other points are outside the discarded ball or inside the double dilation.",
      "\\(0\\)",
      "\\(1\\)",
      "\\(2.5\\)",
      "\\(3\\)"
    ]
  },
  "mg03.heinonen.ch01.q09": {
    "source": [
      "더블링 상수가 \\(3\\)인 측도에서 선택된 서로소 공들의 측도 합은 \\(4\\)이다. 가측집합 \\(E\\)가 그 공들의 다섯 배 확대 합집합에 포함된다. \\(5\\) 이상인 최소의 \\(2\\) 거듭제곱을 이용해 \\(E\\)의 측도 상한을 구하라. 답은 정수로 입력하라.",
      "5는 8 이하이므로 doubling을 세 번 적용하고 부분가법성을 쓰면 27 곱하기 4=108이다."
    ],
    "en": [
      "A measure has doubling constant \\(3\\). Disjoint selected balls have total measure \\(4\\), and a measurable set \\(E\\) lies in the union of their fivefold dilations. Find the upper bound for its measure obtained using the smallest power of \\(2\\) at least \\(5\\). Enter an integer.",
      "Since 5 is at most 8, three doubling steps and subadditivity give 27 times 4=108."
    ]
  },
  "mg03.heinonen.ch02.q01": {
    "source": [
      "르베그 측도에 대한 중심 최대함수에서 상수함수 7의 값은?",
      "모든 공에서 절댓값 평균은 7이다.",
      "0",
      "7",
      "14",
      "무한대"
    ],
    "en": [
      "What is the centered maximal function of the constant function 7 with respect to Lebesgue measure?",
      "The average of the absolute value over every ball is 7.",
      "0",
      "7",
      "14",
      "Infinity"
    ]
  },
  "mg03.heinonen.ch02.q02": {
    "source": [
      "실수선에서 함수 \\(f=6\\mathbf1_{(-1,1)}\\)의 중심 0, 반지름 3인 공에서 절댓값 평균을 구하라. 답은 정수로 입력하라.",
      "적분은 12, 길이는 6이므로 평균은 2이다."
    ],
    "en": [
      "Find the average of the absolute value of \\(f=6\\mathbf1_{(-1,1)}\\) over the real-line ball centered at 0 with radius 3. Enter an integer.",
      "The integral is 12 and the length is 6, giving average 2."
    ]
  },
  "mg03.heinonen.ch02.q03": {
    "source": [
      "실수선에서 국소 적분가능 함수 \\(f,g\\)에 대해 중심 Hardy–Littlewood 최대 연산자 \\(M\\)가 항상 만족하는 관계는?",
      "절댓값의 삼각부등식을 각 공에서 적용하고 상한을 취한다.",
      "\\(M(f+g)\\le Mf+Mg\\)",
      "\\(M(f+g)=Mf+Mg\\)",
      "\\(M(-f)=-Mf\\)",
      "\\(Mf=f\\)"
    ],
    "en": [
      "For locally integrable functions \\(f,g\\) on the real line, which relation always holds for the centered Hardy–Littlewood maximal operator \\(M\\)?",
      "Apply the triangle inequality for absolute values on each ball and take suprema.",
      "\\(M(f+g)\\le Mf+Mg\\)",
      "\\(M(f+g)=Mf+Mg\\)",
      "\\(M(-f)=-Mf\\)",
      "\\(Mf=f\\)"
    ]
  },
  "mg03.heinonen.ch02.q04": {
    "source": [
      "약형 추정 \\(\\mu(\\{Mf>t\\})\\le 5\\|f\\|_1/t\\)에서 노름이 18이고 t=3일 때 우변을 구하라. 답은 정수로 입력하라.",
      "대입하면 5 곱하기 18 나누기 3=30이다."
    ],
    "en": [
      "In the weak estimate \\(\\mu(\\{Mf>t\\})\\le 5\\|f\\|_1/t\\), evaluate the right-hand side when the norm is 18 and t=3. Enter an integer.",
      "Substitution gives 5 times 18 divided by 3=30."
    ]
  },
  "mg03.heinonen.ch02.q05": {
    "source": [
      "모든 공의 측도가 양의 유한값이고 f가 본질적으로 유계이면 모든 점에서 \\(Mf\\le\\|f\\|_\\infty\\)이다.",
      "영집합은 공의 적분에 영향을 주지 않으므로 각 평균이 본질적 상한 이하이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If every ball has positive finite measure and f is essentially bounded, then \\(Mf\\le\\|f\\|_\\infty\\) at every point.",
      "Null sets do not affect ball integrals, so every average is bounded by the essential supremum.",
      "True",
      "False"
    ]
  },
  "mg03.heinonen.ch02.q06": {
    "source": [
      "실수선에서 \\(f=\\mathbf1_{[0,1]}\\)이다. x>1에서 중심 최대함수가 적분가능하지 않음을 증명하는 데 충분한 하한은?",
      "반지름 x인 공은 (0,2x)이므로 평균은 1/(2x)이다. 이 하한의 무한구간 적분은 발산한다.",
      "\\(0\\)",
      "\\(1/(2x^2)\\)",
      "\\(1/(2x)\\)",
      "\\(e^{-x}\\)"
    ],
    "en": [
      "On the real line let \\(f=\\mathbf1_{[0,1]}\\). Which lower bound for x>1 suffices to prove that the centered maximal function is not integrable?",
      "The ball of radius x is (0,2x), with average 1/(2x). The integral of this lower bound over the infinite tail diverges.",
      "\\(0\\)",
      "\\(1/(2x^2)\\)",
      "\\(1/(2x)\\)",
      "\\(e^{-x}\\)"
    ]
  },
  "mg03.heinonen.ch02.q07": {
    "source": [
      "잎이 \\(n\\ge2\\)개인 유한 별 그래프에 길이 \\(1\\)인 간선, 최단경로 거리, 계수측도를 준다. 중심이 \\(o\\)이고 \\(f=\\mathbf1_{\\{o\\}}\\)일 때 열린 공으로 정의한 중심 최대함수의 각 잎에서의 값은?",
      "반지름 1 이하에서는 평균 0, 1 초과 2 이하에서는 잎과 중심만 포함하여 평균 1/2, 2 초과에서는 평균 1/(n+1)이다.",
      "0",
      "\\(1/(n+1)\\)",
      "1",
      "\\(1/2\\)"
    ],
    "en": [
      "Give a finite star with \\(n\\ge2\\) leaves unit edges, the shortest-path metric, and counting measure. If \\(o\\) is the hub and \\(f=\\mathbf1_{\\{o\\}}\\), what is the centered maximal function at each leaf, using open balls?",
      "For radii at most 1 the average is 0; for radii greater than 1 and at most 2 the ball contains just the leaf and hub, giving 1/2; larger radii give 1/(n+1).",
      "0",
      "\\(1/(n+1)\\)",
      "1",
      "\\(1/2\\)"
    ]
  },
  "mg03.heinonen.ch02.q08": {
    "source": [
      "비중심 최대함수와 중심 최대함수를 비교하려 한다. 열린 공 \\(B(y,r)\\)에 \\(x\\)가 속할 때, 모든 거리공간에서 성립하는 포함관계는?",
      "삼각부등식으로 두 포함을 모두 얻는다. 따라서 더블링 측도를 쓸 경우 중심 공의 측도는 원래 공을 네 배 확대했을 때의 측도로 제어된다.",
      "\\(B(x,2r)\\subseteq B(y,r)\\)",
      "\\(B(y,r)\\subseteq B(x,2r)\\subseteq B(y,3r)\\)",
      "\\(B(y,3r)\\subseteq B(x,r)\\)",
      "\\(B(x,r)=B(y,r)\\)"
    ],
    "en": [
      "To compare uncentered and centered maximal functions, suppose \\(x\\) belongs to the open ball \\(B(y,r)\\). Which inclusions hold in every metric space?",
      "The triangle inequality gives both inclusions. For a doubling measure, the fourfold dilation of the original ball therefore provides a measure bound for the centered ball.",
      "\\(B(x,2r)\\subseteq B(y,r)\\)",
      "\\(B(y,r)\\subseteq B(x,2r)\\subseteq B(y,3r)\\)",
      "\\(B(y,3r)\\subseteq B(x,r)\\)",
      "\\(B(x,r)=B(y,r)\\)"
    ]
  },
  "mg03.heinonen.ch02.q09": {
    "source": [
      "두 점 a,b의 거리는 1이고 측도는 각각 2,6이다. f(a)=8, f(b)=-4일 때 \\(Mf(a)-Mf(b)\\)를 구하라. 답은 정수로 입력하라.",
      "전체 공의 절댓값 평균은 (16+24)/8=5이다. 한 점 공과 비교하면 Mf(a)=8, Mf(b)=5이므로 차는 3이다."
    ],
    "en": [
      "Two points a,b have distance 1 and measures 2,6 respectively. If f(a)=8 and f(b)=-4, find \\(Mf(a)-Mf(b)\\). Enter an integer.",
      "The whole-space absolute average is (16+24)/8=5. Comparing with singleton balls gives Mf(a)=8 and Mf(b)=5, so the difference is 3."
    ]
  }
});
