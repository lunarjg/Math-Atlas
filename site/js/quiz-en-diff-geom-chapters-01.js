// Bilingual display content for the differential geometry chapter questions.
'use strict';
MA.quizEnglish.register({
  "dg01a.carmo-rg-s10-normal-jacobi.q01": {
    "source": [
      "단위속력 측지선을 따라 정의된 수직 야코비 장이 \\(J(0)=0\\)이면 초기 미분 \\(J'(0)\\)도 반드시 영벡터인가?",
      "아니다. 초기 미분은 임의의 수직 벡터일 수 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "Must a normal Jacobi field along a unit-speed geodesic with \\(J(0)=0\\) also have \\(J'(0)=0\\)?",
      "No. The initial derivative may be any normal vector.",
      "True",
      "False"
    ]
  },
  "dg01a.carmo-rg-s10-normal-jacobi.q02": {
    "source": [
      "단면곡률 \\(K=4\\)인 공간에서 단위속력 측지선을 따라 \\(J(0)=0,\\|J'(0)\\|=1\\)인 수직 야코비 장의 \\(t=\\pi/4\\)에서 길이는?",
      "스칼라 해는 \\(\\sin(2t)/2\\)이므로 길이는 \\(1/2\\)이다."
    ],
    "en": [
      "In a space of sectional curvature \\(K=4\\), find the length at \\(t=\\pi/4\\) of a normal Jacobi field along a unit-speed geodesic with \\(J(0)=0,\\|J'(0)\\|=1\\).",
      "The scalar solution is \\(\\sin(2t)/2\\), giving length \\(1/2\\)."
    ]
  },
  "dg01a.carmo-rg-s10-normal-jacobi.q03": {
    "source": [
      "단면곡률 \\(K=-9\\)인 공간에서 단위속력 측지선의 수직 평행 단위벡터장 \\(E\\)에 대해 \\(J(0)=0,J'(0)=2E(0)\\)이다. \\(J(t)\\)는?",
      "방정식 \\(f''-9f=0\\)과 초기조건 \\(f(0)=0,f'(0)=2\\)를 만족하는 해는 \\(2\\sinh(3t)/3\\)이다.",
      "\\(2\\sin(3t)E(t)/3\\)",
      "\\(2\\sinh(3t)E(t)\\)",
      "\\(2\\sinh(3t)E(t)/3\\)",
      "\\(2tE(t)\\)"
    ],
    "en": [
      "In sectional curvature \\(K=-9\\), let \\(E\\) be a parallel unit normal field along a unit-speed geodesic. If \\(J(0)=0,J'(0)=2E(0)\\), find \\(J(t)\\).",
      "The scalar equation \\(f''-9f=0\\) with \\(f(0)=0,f'(0)=2\\) has solution \\(2\\sinh(3t)/3\\).",
      "\\(2\\sin(3t)E(t)/3\\)",
      "\\(2\\sinh(3t)E(t)\\)",
      "\\(2\\sinh(3t)E(t)/3\\)",
      "\\(2tE(t)\\)"
    ]
  },
  "dg01a.carmo-rg-s10-rauch-order.q01": {
    "source": [
      "라우흐 비교에서 같은 크기의 초기 미분과 영 초기값을 갖는 수직 야코비 장은 더 높은 단면곡률 쪽에서 더 빨리 수축하는 방향으로 비교되는가? 비교 구간은 두 장에 공액점이 없는 구간이다.",
      "높은 곡률 쪽의 길이가 낮은 곡률 쪽의 길이 이하이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In Rauch comparison, do normal Jacobi fields with zero initial value and equal initial derivative norms have smaller or equal length on the higher-curvature side, before conjugate points on either side?",
      "Yes. The higher-curvature field has length no greater than the lower-curvature field.",
      "True",
      "False"
    ]
  },
  "dg01a.carmo-rg-s10-rauch-order.q02": {
    "source": [
      "단면곡률 \\(K\\le 0\\)인 완비 다양체에서 단위속력 측지선의 수직 야코비 장이 \\(J(0)=0,\\|J'(0)\\|=3\\)을 만족한다. \\(t=2\\)에서 라우흐 비교로 얻는 가장 큰 보기의 하한은?",
      "유클리드 모형과 비교하면 \\(\\|J(t)\\|\\ge 3t\\)이다.",
      "\\(3\\)",
      "\\(6\\)",
      "\\(9\\)",
      "\\(12\\)"
    ],
    "en": [
      "On a complete manifold with sectional curvature \\(K\\le 0\\), a normal Jacobi field along a unit-speed geodesic satisfies \\(J(0)=0,\\|J'(0)\\|=3\\). Which is the largest listed lower bound guaranteed by Rauch comparison at \\(t=2\\)?",
      "Comparison with the Euclidean model gives \\(\\|J(t)\\|\\ge 3t\\).",
      "\\(3\\)",
      "\\(6\\)",
      "\\(9\\)",
      "\\(12\\)"
    ]
  },
  "dg01a.carmo-rg-s10-rauch-order.q03": {
    "source": [
      "단면곡률 상한이 \\(1\\)이라는 사실만으로 영 초기값을 가진 모든 영이 아닌 수직 야코비 장의 첫 양의 영점이 \\(\\pi\\) 이하라고 결론 내릴 수 있는가?",
      "상한은 공액점까지의 거리 하한을 준다. 평탄 공간에서는 이러한 영점이 아예 없을 수 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does a sectional curvature upper bound of \\(1\\) imply that every nonzero normal Jacobi field vanishing at zero has its first positive zero at most \\(\\pi\\)?",
      "An upper curvature bound gives a lower bound on conjugate distance. In flat space there need not be a positive zero.",
      "True",
      "False"
    ]
  },
  "dg01a.carmo-rg-s10-exponential-comparison.q01": {
    "source": [
      "단면곡률 \\(K\\le 0\\)인 완비 단일연결 리만 다양체에서 지수사상의 미분은 영이 아닌 접벡터를 영벡터로 보낼 수 없는가?",
      "공액점이 없으므로 지수사상의 미분은 모든 점에서 가역이다.",
      "참",
      "거짓"
    ],
    "en": [
      "On a complete simply connected Riemannian manifold with sectional curvature \\(K\\le 0\\), is the differential of the exponential map unable to send a nonzero vector to zero?",
      "There are no conjugate points, so the differential is invertible everywhere.",
      "True",
      "False"
    ]
  },
  "dg01a.carmo-rg-s10-exponential-comparison.q02": {
    "source": [
      "유클리드 공간의 지수사상은 접공간의 유클리드 거리보다 항상 엄밀히 큰 거리를 만드는가?",
      "지수사상은 평행이동이며 거리를 보존한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does the exponential map in Euclidean space always strictly increase distances from those in the Euclidean tangent space?",
      "It is a translation and preserves distances.",
      "True",
      "False"
    ]
  },
  "dg01a.carmo-rg-s10-exponential-comparison.q03": {
    "source": [
      "곡률 \\(K=1\\)인 구면에서 반지름 \\(t=\\pi/6\\)에 있는 측지 극좌표의 각방향 길이 계수는 얼마인가? 각도는 라디안이다.",
      "극좌표 계수는 \\(\\sin t\\)이므로 \\(1/2\\)이다."
    ],
    "en": [
      "On the sphere of curvature \\(K=1\\), what is the angular length coefficient in geodesic polar coordinates at radius \\(t=\\pi/6\\), with angles in radians?",
      "The coefficient is \\(\\sin t=1/2\\)."
    ]
  },
  "dg01a.carmo-rg-s12-closed-geodesics.q01": {
    "source": [
      "닫힌 음의 단면곡률 다양체에서 자명하지 않은 자유 호모토피류마다 닫힌 측지선 대표가 존재하는가?",
      "길이 최소화로 닫힌 측지선을 얻는다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does every nontrivial free homotopy class in a closed negatively curved manifold contain a closed geodesic?",
      "Length minimization gives a closed geodesic.",
      "True",
      "False"
    ]
  },
  "dg01a.carmo-rg-s12-closed-geodesics.q02": {
    "source": [
      "닫힌 음의 단면곡률 다양체에서 같은 자명하지 않은 자유 호모토피류의 닫힌 측지선은 시작점 이동을 제외하면 유일한가? 일정한 속력으로 한 주기를 매개화한다.",
      "엄밀한 음의 곡률은 서로 다른 평행한 축의 존재를 배제한다.",
      "참",
      "거짓"
    ],
    "en": [
      "On a closed negatively curved manifold, is the closed geodesic in a nontrivial free homotopy class unique up to a shift of the starting point when parametrized at constant speed over one period?",
      "Strict negative curvature excludes distinct parallel axes.",
      "True",
      "False"
    ]
  },
  "dg01a.carmo-rg-s12-closed-geodesics.q03": {
    "source": [
      "닫힌 음의 단면곡률 다양체의 원시 닫힌 측지선 길이가 \\(7\\)이다. 같은 방향으로 세 번 순회하는 자유 호모토피류의 최소 길이는?",
      "축의 세제곱 변환은 같은 축에서 이동거리를 세 배로 만든다.",
      "\\(7\\)",
      "\\(14\\)",
      "\\(21\\)",
      "\\(49\\)"
    ],
    "en": [
      "A primitive closed geodesic on a closed negatively curved manifold has length \\(7\\). What is the minimum length in the free homotopy class traversing it three times in the same direction?",
      "The cubed deck transformation translates along the same axis by three times the length.",
      "\\(7\\)",
      "\\(14\\)",
      "\\(21\\)",
      "\\(49\\)"
    ]
  },
  "dg01a.carmo-rg-s12-preissmann.q01": {
    "source": [
      "프라이스만 정리에 따르면 닫힌 음의 단면곡률 다양체의 기본군의 자명하지 않은 아벨 부분군은 무엇과 동형인가?",
      "모든 자명하지 않은 아벨 부분군은 무한 순환군이다.",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Q\\)"
    ],
    "en": [
      "By Preissmann's theorem, what is every nontrivial abelian subgroup of the fundamental group of a closed negatively curved manifold isomorphic to?",
      "Every such subgroup is infinite cyclic.",
      "\\(\\mathbb Z/2\\)",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(\\mathbb Q\\)"
    ]
  },
  "dg01a.carmo-rg-s12-preissmann.q02": {
    "source": [
      "닫힌 음의 단면곡률 다양체의 기본군에 \\(\\mathbb Z^2\\)가 부분군으로 들어갈 수 있는가?",
      "프라이스만 정리에 위배된다.",
      "참",
      "거짓"
    ],
    "en": [
      "Can the fundamental group of a closed negatively curved manifold contain \\(\\mathbb Z^2\\) as a subgroup?",
      "This contradicts Preissmann's theorem.",
      "True",
      "False"
    ]
  },
  "dg01a.carmo-rg-s12-preissmann.q03": {
    "source": [
      "닫힌 음의 단면곡률 다양체의 기본군에서 비자명 원소 \\(a,b\\)가 가환하고 \\(a^2=b^3\\)이다. 두 원소가 생성하는 군의 생성자 \\(c\\)를 적절히 고르면 어떤 표현이 가능한가?",
      "프라이스만 정리에 의해 \\(a=c^u,b=c^v\\)이며 \\(\\gcd(u,v)=1\\)이다. \\(2u=3v\\)이므로 부호를 맞추면 \\(u=3,v=2\\)이다.",
      "\\(a=c^2,b=c^3\\)",
      "\\(a=c,b=c\\)",
      "\\(a=c^3,b=c^2\\)",
      "\\(a=c^6,b=c^4\\)"
    ],
    "en": [
      "Nonidentity elements \\(a,b\\) of the fundamental group of a closed negatively curved manifold commute and satisfy \\(a^2=b^3\\). Which representation is possible for a suitable generator \\(c\\) of their subgroup?",
      "Preissmann gives \\(a=c^u,b=c^v\\) with \\(\\gcd(u,v)=1\\). Since \\(2u=3v\\), choose the sign of \\(c\\) to obtain \\(u=3,v=2\\).",
      "\\(a=c^2,b=c^3\\)",
      "\\(a=c,b=c\\)",
      "\\(a=c^3,b=c^2\\)",
      "\\(a=c^6,b=c^4\\)"
    ]
  },
  "dg01a.carmo-rg-s12-obstructions.q01": {
    "source": [
      "평탄한 이차원 토러스의 기본군은 프라이스만 정리의 결론을 만족하는가?",
      "기본군 자체가 \\(\\mathbb Z^2\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does the fundamental group of a flat two-dimensional torus satisfy the conclusion of Preissmann's theorem?",
      "Its fundamental group is \\(\\mathbb Z^2\\).",
      "True",
      "False"
    ]
  },
  "dg01a.carmo-rg-s12-obstructions.q02": {
    "source": [
      "닫힌 음의 단면곡률 다양체의 기본군은 유한 위수의 비자명 원소를 가질 수 없는가?",
      "그 원소가 생성하는 비자명 유한 순환군은 프라이스만 정리에 모순이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Is the fundamental group of a closed negatively curved manifold free of nonidentity elements of finite order?",
      "Such an element would generate a nontrivial finite cyclic group, contradicting Preissmann's theorem.",
      "True",
      "False"
    ]
  },
  "dg01a.carmo-rg-s12-obstructions.q03": {
    "source": [
      "종수 \\(2\\)인 닫힌 가향 곡면과 원의 곱은 엄밀히 음인 단면곡률 계량을 가질 수 있는가?",
      "곡면 기본군의 무한 위수 원소와 원의 생성자가 \\(\\mathbb Z^2\\) 부분군을 만든다.",
      "참",
      "거짓"
    ],
    "en": [
      "Can the product of a closed orientable genus-two surface and a circle carry a metric of strictly negative sectional curvature?",
      "An infinite-order surface-group element and the circle generator generate a \\(\\mathbb Z^2\\) subgroup.",
      "True",
      "False"
    ]
  },
  "dg01a.carmo-rg-s13-pinching.q01": {
    "source": [
      "완비 단일연결 리만 다양체의 차원이 \\(n\\ge2\\)이고 단면곡률이 \\(1/4<K\\le1\\)이면 위상적으로 \\(S^n\\)인가?",
      "고전적인 구면 정리의 가정이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Is a complete simply connected Riemannian manifold of dimension \\(n\\ge2\\) with sectional curvature \\(1/4<K\\le1\\) homeomorphic to \\(S^n\\)?",
      "These are the hypotheses of the classical sphere theorem.",
      "True",
      "False"
    ]
  },
  "dg01a.carmo-rg-s13-pinching.q02": {
    "source": [
      "완비 단일연결 다양체의 단면곡률이 \\(3\\le K\\le 10\\)이면 구면 정리의 엄밀한 사분의 일 핀칭 조건을 만족하도록 계량을 상수배할 수 있는가?",
      "계량을 \\(10\\)배하면 곡률 범위가 \\([3/10,1]\\)이 된다.",
      "참",
      "거짓"
    ],
    "en": [
      "Can the metric of a complete simply connected manifold with sectional curvature \\(3\\le K\\le10\\) be rescaled to satisfy strict quarter-pinching?",
      "Multiplying the metric by \\(10\\) gives curvature range \\([3/10,1]\\).",
      "True",
      "False"
    ]
  },
  "dg01a.carmo-rg-s13-pinching.q03": {
    "source": [
      "단면곡률 범위가 \\([a,36]\\)인 완비 단일연결 다양체에 고전적인 엄밀한 사분의 일 핀칭 구면 정리를 적용하려 한다. 정수 \\(a\\)의 가능한 최솟값은?",
      "정규화 후 하한은 \\(a/36\\)이므로 \\(a>9\\)가 필요하다."
    ],
    "en": [
      "A complete simply connected manifold has sectional curvature range \\([a,36]\\). What is the smallest integer \\(a\\) for which the classical strict quarter-pinching sphere theorem applies?",
      "The normalized lower bound is \\(a/36\\), so \\(a>9\\) is required."
    ]
  },
  "dg01a.carmo-rg-s13-cut-injectivity.q01": {
    "source": [
      "반지름 \\(3\\)인 표준 구면 \\(S^4\\)의 주입반경을 \\(\\pi\\)의 배수로 나타낼 때 그 정수 계수는?",
      "대척점까지 거리가 \\(3\\pi\\)이다."
    ],
    "en": [
      "What is the integer coefficient of \\(\\pi\\) in the injectivity radius of the round sphere \\(S^4\\) of radius \\(3\\)?",
      "The antipodal distance is \\(3\\pi\\)."
    ]
  },
  "dg01a.carmo-rg-s13-cut-injectivity.q02": {
    "source": [
      "단면곡률 \\(1\\)인 표준 실사영공간 \\(\\mathbb RP^3\\)의 주입반경을 \\(\\pi\\)로 나눈 값은?",
      "대척점 동일시로 절단 거리는 \\(\\pi/2\\)이다."
    ],
    "en": [
      "Find the injectivity radius of standard \\(\\mathbb RP^3\\) of sectional curvature \\(1\\), divided by \\(\\pi\\).",
      "Antipodal identification gives cut distance \\(\\pi/2\\)."
    ]
  },
  "dg01a.carmo-rg-s13-cut-injectivity.q03": {
    "source": [
      "모든 완비 다양체에서 주입반경은 첫 공액점까지의 최소 거리와 반드시 일치하는가?",
      "평탄 토러스에는 공액점이 없지만 주입반경은 유한하다.",
      "참",
      "거짓"
    ],
    "en": [
      "On every complete manifold, must the injectivity radius equal the minimum distance to a first conjugate point?",
      "A flat torus has no conjugate points but has finite injectivity radius.",
      "True",
      "False"
    ]
  },
  "dg01a.carmo-rg-s13-sphere-hypotheses.q01": {
    "source": [
      "고전적인 구면 정리에서 단일연결 가정을 제외해도 다양체 자체가 반드시 구면과 위상동형인가?",
      "표준 실사영공간은 상수 양의 곡률이지만 기본군이 비자명하다.",
      "참",
      "거짓"
    ],
    "en": [
      "If simple connectivity is dropped from the classical sphere theorem, must the manifold itself still be homeomorphic to a sphere?",
      "Standard real projective space has constant positive curvature but nontrivial fundamental group.",
      "True",
      "False"
    ]
  },
  "dg01a.carmo-rg-s13-sphere-hypotheses.q02": {
    "source": [
      "복소사영평면의 표준 푸비니–슈투디 계량을 단면곡률 범위 \\([1/4,1]\\)로 정규화하면 엄밀한 하한 \\(K>1/4\\)은 실패하는가?",
      "최소 단면곡률이 정확히 \\(1/4\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For the standard Fubini–Study metric on the complex projective plane normalized to sectional curvature range \\([1/4,1]\\), does the strict lower bound \\(K>1/4\\) fail?",
      "The minimum sectional curvature is exactly \\(1/4\\).",
      "True",
      "False"
    ]
  },
  "dg01a.carmo-rg-s13-sphere-hypotheses.q03": {
    "source": [
      "구면 정리의 가정을 만족하는 닫힌 단일연결 육차원 다양체의 정수 계수 최고차 호몰로지의 계수는?",
      "\\(S^6\\)와 위상동형이므로 \\(H_6\\cong\\mathbb Z\\)이다."
    ],
    "en": [
      "What is the rank of the top integral homology of a closed simply connected six-dimensional manifold satisfying the classical sphere theorem hypotheses?",
      "It is homeomorphic to \\(S^6\\), so \\(H_6\\cong\\mathbb Z\\)."
    ]
  },
  "dg01a.chavel-s6-plane.q01": {
    "source": [
      "유클리드 평면의 매끄러운 단순 닫힌 곡선이 둘러싼 넓이 \\(A\\)와 길이 \\(L\\)은 \\(L^2\\ge4\\pi A\\)를 만족하는가?",
      "평면 등주부등식이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Do area \\(A\\) and length \\(L\\) of a smooth simple closed plane curve satisfy \\(L^2\\ge4\\pi A\\)?",
      "This is the planar isoperimetric inequality.",
      "True",
      "False"
    ]
  },
  "dg01a.chavel-s6-plane.q02": {
    "source": [
      "유클리드 평면에서 둘레 \\(6\\pi\\)인 영역이 가질 수 있는 최대 넓이를 \\(\\pi\\)로 나누어라.",
      "반지름 \\(3\\)인 원판에서 최대값 \\(9\\pi\\)를 얻는다."
    ],
    "en": [
      "Divide the maximal area of a Euclidean plane domain of perimeter \\(6\\pi\\) by \\(\\pi\\).",
      "A disk of radius \\(3\\) attains \\(9\\pi\\)."
    ]
  },
  "dg01a.chavel-s6-plane.q03": {
    "source": [
      "유클리드 평면에서 서로 겹치지 않는 단위원판 두 개의 합집합에 대해 등주 결손 \\((L^2-4\\pi A)/(8\\pi^2)\\)은?",
      "\\(L=4\\pi,A=2\\pi\\)를 대입하면 \\(1\\)이다."
    ],
    "en": [
      "For two disjoint unit disks in the Euclidean plane, compute the isoperimetric deficit \\((L^2-4\\pi A)/(8\\pi^2)\\).",
      "Substituting \\(L=4\\pi,A=2\\pi\\) gives \\(1\\)."
    ]
  },
  "dg01a.chavel-s6-sphere.q01": {
    "source": [
      "단위 구면의 원판형 영역에 대해 \\(L^2\\ge A(4\\pi-A)\\)인가?",
      "구면 등주부등식이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does a disk-like domain on the unit sphere satisfy \\(L^2\\ge A(4\\pi-A)\\)?",
      "This is the spherical isoperimetric inequality.",
      "True",
      "False"
    ]
  },
  "dg01a.chavel-s6-sphere.q02": {
    "source": [
      "단위 구면에서 넓이 \\(\\pi\\)인 영역의 최소 둘레 제곱을 \\(\\pi^2\\)로 나눈 값은?",
      "구면 모자에서 등호가 성립하여 \\(\\pi(4\\pi-\\pi)=3\\pi^2\\)이다."
    ],
    "en": [
      "On the unit sphere, divide the squared minimum perimeter for area \\(\\pi\\) by \\(\\pi^2\\).",
      "A spherical cap attains equality, giving \\(3\\pi^2\\)."
    ]
  },
  "dg01a.chavel-s6-sphere.q03": {
    "source": [
      "곡률 \\(1\\)인 단위 구면에서 두 개의 서로소 구면 모자가 각각 넓이 \\(\\pi\\)를 갖는다. 두 경계 길이의 합을 \\(L\\)이라 할 때, 같은 총넓이의 단일 구면 모자의 경계 길이 \\(L_0\\)에 대한 비 \\(L^2/L_0^2\\)는?",
      "각 모자의 둘레 제곱은 \\(3\\pi^2\\)이고 넓이 \\(2\\pi\\)인 모자의 둘레 제곱은 \\(4\\pi^2\\)이다. 따라서 비는 \\(12/4=3\\)이다."
    ],
    "en": [
      "On the unit sphere of curvature \\(1\\), two disjoint spherical caps each have area \\(\\pi\\). Let \\(L\\) be the sum of their boundary lengths and \\(L_0\\) the perimeter of a single cap of equal total area. Find \\(L^2/L_0^2\\).",
      "Each cap has squared perimeter \\(3\\pi^2\\), whereas the cap of area \\(2\\pi\\) has squared perimeter \\(4\\pi^2\\). The ratio is \\(12/4=3\\)."
    ]
  },
  "dg01a.chavel-s6-hyperbolic.q01": {
    "source": [
      "곡률 \\(-1\\)인 쌍곡평면에서는 넓이 \\(A\\)에 대해 \\(L^2\\ge4\\pi A+A^2\\)인가?",
      "쌍곡평면 등주부등식이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In the hyperbolic plane of curvature \\(-1\\), does \\(L^2\\ge4\\pi A+A^2\\) hold?",
      "This is the hyperbolic isoperimetric inequality.",
      "True",
      "False"
    ]
  },
  "dg01a.chavel-s6-hyperbolic.q02": {
    "source": [
      "같은 양의 넓이를 가진 쌍곡평면 원판과 유클리드 원판 중 쌍곡 원판의 둘레가 더 짧은가? 쌍곡 곡률은 \\(-1\\)이다.",
      "쌍곡 원판의 둘레 제곱에는 양의 항 \\(A^2\\)가 더해진다.",
      "참",
      "거짓"
    ],
    "en": [
      "For equal positive areas, is a disk in curvature \\(-1\\) shorter in perimeter than a Euclidean disk?",
      "The hyperbolic squared perimeter has the additional positive term \\(A^2\\).",
      "True",
      "False"
    ]
  },
  "dg01a.chavel-s6-hyperbolic.q03": {
    "source": [
      "곡률 \\(-1\\)인 쌍곡평면에서 넓이 \\(2\\pi\\)인 원판의 둘레 제곱을 \\(\\pi^2\\)로 나누어라.",
      "\\(4\\pi(2\\pi)+(2\\pi)^2=12\\pi^2\\)이다."
    ],
    "en": [
      "Divide the squared perimeter of a disk of area \\(2\\pi\\) in curvature \\(-1\\) by \\(\\pi^2\\).",
      "The equality formula gives \\(12\\pi^2\\)."
    ]
  },
  "dg01a.chavel-s7-unit-bundle.q01": {
    "source": [
      "이차원 리만 다양체에서 단위접다발의 각 섬유의 차원은?",
      "섬유는 단위원 \\(S^1\\)이다."
    ],
    "en": [
      "What is the dimension of a fiber of the unit tangent bundle of a Riemannian surface?",
      "The fiber is a unit circle \\(S^1\\)."
    ]
  },
  "dg01a.chavel-s7-unit-bundle.q02": {
    "source": [
      "삼차원 리만 다양체의 단위접다발 차원은?",
      "밑공간 차원 \\(3\\)과 섬유 차원 \\(2\\)를 더한다."
    ],
    "en": [
      "What is the dimension of the unit tangent bundle of a three-dimensional Riemannian manifold?",
      "Add base dimension \\(3\\) and fiber dimension \\(2\\)."
    ]
  },
  "dg01a.chavel-s7-unit-bundle.q03": {
    "source": [
      "부피 \\(5\\)인 닫힌 삼차원 리만 다양체에서 계량을 \\(4g\\)로 바꾸었다. 새 단위접다발의 전체 운동학적 측도를 \\(\\pi\\)로 나눈 값은? 섬유는 새 계량의 단위구면 표준 넓이 측도를 사용한다.",
      "밑공간 부피가 \\(4^{3/2}=8\\)배가 되고 단위 이차원 구면 섬유의 넓이는 \\(4\\pi\\)이므로 \\(5\\cdot8\\cdot4=160\\)이다."
    ],
    "en": [
      "A closed three-dimensional Riemannian manifold of volume \\(5\\) has its metric changed to \\(4g\\). Divide the total kinematic measure of its new unit tangent bundle by \\(\\pi\\), using ordinary area on the new metric unit-sphere fibers.",
      "The base volume is multiplied by \\(4^{3/2}=8\\), while the unit two-sphere fiber has area \\(4\\pi\\). Thus the coefficient is \\(160\\)."
    ]
  },
  "dg01a.chavel-s7-liouville.q01": {
    "source": [
      "닫힌 리만 다양체의 측지 흐름은 표준 리우빌 측도를 보존하는가?",
      "측지 흐름의 불변 측도이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does geodesic flow on a closed Riemannian manifold preserve standard Liouville measure?",
      "It is an invariant measure for geodesic flow.",
      "True",
      "False"
    ]
  },
  "dg01a.chavel-s7-liouville.q02": {
    "source": [
      "각 점에서 단위접벡터를 그 반대 벡터로 보내는 사상은 운동학적 측도를 보존하는가?",
      "각 구면 섬유의 대척사상은 등거리사상이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does reversing each unit tangent vector preserve kinematic measure?",
      "The antipodal map is an isometry on every spherical fiber.",
      "True",
      "False"
    ]
  },
  "dg01a.chavel-s7-liouville.q03": {
    "source": [
      "곡면의 단위접섬유에서 고정 단위벡터와 이루는 각을 \\(\\theta\\)라 할 때 균일 각도 측도에 대한 \\(\\cos^2\\theta\\)의 평균은?",
      "\\(\\cos^2\\theta=(1+\\cos2\\theta)/2\\)를 한 주기 적분한다."
    ],
    "en": [
      "For uniform angular measure on a surface's unit tangent fiber, what is the mean of \\(\\cos^2\\theta\\), where \\(\\theta\\) is the angle from a fixed unit vector?",
      "Integrate \\((1+\\cos2\\theta)/2\\) over a full period."
    ]
  },
  "dg01a.chavel-s7-boundary-flux.q01": {
    "source": [
      "경계를 통과하는 단위벡터의 운동학적 유량 밀도에는 경계 단위법선과의 내적의 절댓값이 나타나는가?",
      "경계에 수직인 속력 성분이 유량을 결정한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does kinematic flux density through a boundary involve the absolute inner product with its unit normal?",
      "The normal component of velocity determines flux.",
      "True",
      "False"
    ]
  },
  "dg01a.chavel-s7-boundary-flux.q02": {
    "source": [
      "안쪽 법선 기준 각도 \\(\\theta\\in[-\\pi/2,\\pi/2]\\)의 유입 밀도 \\(\\cos\\theta\\)를 적분한 값은?",
      "원시함수 \\(\\sin\\theta\\)의 양 끝 차이는 \\(2\\)이다."
    ],
    "en": [
      "Integrate incoming density \\(\\cos\\theta\\) over angles \\(\\theta\\in[-\\pi/2,\\pi/2]\\) from the inward normal.",
      "The endpoint difference of \\(\\sin\\theta\\) is \\(2\\)."
    ]
  },
  "dg01a.chavel-s7-boundary-flux.q03": {
    "source": [
      "길이 \\(5\\)인 곡면 경계에서 표준 각도 유입 밀도 \\(\\cos\\theta\\)를 전체 안쪽 반원에 적분한 총 유량은?",
      "각 점의 적분은 \\(2\\)이므로 총량은 \\(10\\)이다."
    ],
    "en": [
      "Find total incoming flux across a surface boundary of length \\(5\\), using density \\(\\cos\\theta\\) over the inward semicircle.",
      "The angular integral is \\(2\\), giving total \\(10\\)."
    ]
  },
  "dg01a.chavel-s8-curvature-upper.q01": {
    "source": [
      "가우스곡률 \\(K\\le0\\)인 완비 단일연결 곡면의 매끄러운 원판 영역에는 평면 등주부등식이 성립하는가?",
      "비양곡률 곡면의 등주 비교 결과이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does the planar isoperimetric inequality hold for smooth disk domains on a complete simply connected surface with Gaussian curvature \\(K\\le0\\)?",
      "This follows from isoperimetric comparison for nonpositive curvature.",
      "True",
      "False"
    ]
  },
  "dg01a.chavel-s8-curvature-upper.q02": {
    "source": [
      "가우스곡률 \\(K\\le-1\\)인 완비 단일연결 곡면에서 넓이 \\(4\\pi\\)인 원판 영역에 대한 하한 \\((4\\pi A+A^2)/(\\pi^2)\\)을 구하라.",
      "두 항은 각각 \\(16\\)과 \\(16\\)이다."
    ],
    "en": [
      "For a disk domain of area \\(4\\pi\\) on a complete simply connected surface with \\(K\\le-1\\), compute the lower-bound expression \\((4\\pi A+A^2)/\\pi^2\\).",
      "The two terms are \\(16\\) and \\(16\\)."
    ]
  },
  "dg01a.chavel-s8-curvature-upper.q03": {
    "source": [
      "가우스곡률 상한이 \\(0\\)인 모든 닫힌 곡면에서 위상 조건 없이 모든 영역에 평면 등주부등식을 적용할 수 있는가?",
      "평탄 토러스에서 전체 면적에 가까운 영역은 경계 길이가 작을 수 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "On every closed surface of Gaussian curvature at most zero, can one apply the planar inequality to all domains without topological conditions?",
      "On a flat torus, a domain occupying nearly the whole surface can have small boundary length.",
      "True",
      "False"
    ]
  },
  "dg01a.chavel-s8-bol-fiala.q01": {
    "source": [
      "원판 영역의 등주 비교에서 곡률 상한 \\(\\kappa\\)가 등장하는 식은 \\(L^2\\ge4\\pi A-\\kappa A^2\\)인가? 적용 가정은 충족한다고 하자.",
      "상한이 양수이면 제곱 면적 항을 뺀다.",
      "참",
      "거짓"
    ],
    "en": [
      "Under the hypotheses of disk-domain isoperimetric comparison, is the inequality \\(L^2\\ge4\\pi A-\\kappa A^2\\), where \\(\\kappa\\) is an upper curvature bound?",
      "A positive upper bound subtracts the squared-area term.",
      "True",
      "False"
    ]
  },
  "dg01a.chavel-s8-bol-fiala.q02": {
    "source": [
      "가우스곡률 상한 \\(\\kappa=1/2\\), 넓이 \\(A=2\\pi\\)일 때 비교식 \\((4\\pi A-\\kappa A^2)/\\pi^2\\)의 값은?",
      "\\(8-2=6\\)이다."
    ],
    "en": [
      "For upper curvature bound \\(\\kappa=1/2\\) and area \\(A=2\\pi\\), evaluate \\((4\\pi A-\\kappa A^2)/\\pi^2\\).",
      "The value is \\(8-2=6\\)."
    ]
  },
  "dg01a.chavel-s8-bol-fiala.q03": {
    "source": [
      "가우스곡률 \\(K\\le-2\\)인 완비 단일연결 곡면의 매끄러운 원판 영역의 둘레가 \\(6\\pi\\)이다. 등주 비교가 주는 넓이 상한을 \\(\\pi\\)로 나눈 값은?",
      "\\(x=A/\\pi\\ge0\\)이면 \\(36\\ge4x+2x^2\\)이다. 양의 근은 \\(-1+\\sqrt{19}\\)이다.",
      "\\(\\sqrt{19}\\)",
      "\\(\\sqrt{19}-1\\)",
      "\\(\\sqrt{19}+1\\)",
      "\\(6\\)"
    ],
    "en": [
      "A smooth disk domain on a complete simply connected surface with Gaussian curvature \\(K\\le-2\\) has perimeter \\(6\\pi\\). Find the area upper bound from isoperimetric comparison, divided by \\(\\pi\\).",
      "With \\(x=A/\\pi\\ge0\\), the inequality is \\(36\\ge4x+2x^2\\). The positive root is \\(-1+\\sqrt{19}\\).",
      "\\(\\sqrt{19}\\)",
      "\\(\\sqrt{19}-1\\)",
      "\\(\\sqrt{19}+1\\)",
      "\\(6\\)"
    ]
  },
  "dg01a.chavel-s8-variation.q01": {
    "source": [
      "경계가 매끄러운 곡면 영역을 바깥 단위법선 속력 \\(1\\)로 움직이면 초기 넓이 변화율은 경계 길이인가?",
      "넓이의 일차 변분 공식이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a smooth domain on a surface moves with outward unit normal speed \\(1\\), is its initial area derivative the boundary length?",
      "This is the first variation of area.",
      "True",
      "False"
    ]
  },
  "dg01a.chavel-s8-variation.q02": {
    "source": [
      "가우스–보네 정리에서 양의 방향으로 매개화한 매끄러운 원판 경계의 측지곡률 적분은 \\(2\\pi-\\int_D K\\,dA\\)인가? 측지곡률은 안쪽 법선 기준이다.",
      "원판의 오일러 지표는 \\(1\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a smooth disk with positively oriented boundary, is the integral of geodesic curvature \\(2\\pi-\\int_D K\\,dA\\), with curvature measured toward the inward normal?",
      "The disk has Euler characteristic \\(1\\).",
      "True",
      "False"
    ]
  },
  "dg01a.chavel-s8-variation.q03": {
    "source": [
      "가우스곡률 적분이 \\(-\\pi\\)인 매끄러운 원판에서 양의 방향 경계의 측지곡률 적분을 \\(\\pi\\)로 나누어라. 측지곡률은 안쪽 법선 기준이다.",
      "가우스–보네에 의해 \\(2\\pi-(-\\pi)=3\\pi\\)이다."
    ],
    "en": [
      "Divide the positively oriented boundary's integrated geodesic curvature by \\(\\pi\\) for a smooth disk with total Gaussian curvature \\(-\\pi\\), using the inward normal.",
      "Gauss–Bonnet gives \\(3\\pi\\)."
    ]
  },
  "dg01a.chavel-s9-volume-tubes.q01": {
    "source": [
      "유클리드 삼차원 공간에서 직선을 중심으로 한 일정 반지름 관의 수직 단면은 유클리드 원판인가?",
      "직교 분해로 수직 단면의 계량이 유클리드 계량이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In Euclidean three-space, is a normal cross-section of a fixed-radius tube around a straight line a Euclidean disk?",
      "The orthogonal splitting gives a Euclidean metric on the normal section.",
      "True",
      "False"
    ]
  },
  "dg01a.chavel-s9-volume-tubes.q02": {
    "source": [
      "유클리드 삼차원 공간에서 길이 \\(3\\)인 직선 구간 위의 반지름 \\(2\\)인 수직 원판들의 합집합 부피를 \\(\\pi\\)로 나누어라. 끝 반구는 제외한다.",
      "원기둥 부피는 \\(3\\pi\\cdot2^2=12\\pi\\)이다."
    ],
    "en": [
      "Divide the volume of the union of normal disks of radius \\(2\\) over a straight segment of length \\(3\\) in Euclidean three-space by \\(\\pi\\), excluding end caps.",
      "The cylinder volume is \\(12\\pi\\)."
    ]
  },
  "dg01a.chavel-s9-volume-tubes.q03": {
    "source": [
      "유클리드 사차원 공간의 넓이 \\(6\\)인 평면 직사각형 위에서 수직 반지름 \\(1\\) 원판들을 합친 사차원 부피를 \\(\\pi\\)로 나누어라.",
      "직교 곱 영역이므로 \\(6\\pi\\)이다."
    ],
    "en": [
      "Divide the four-dimensional volume of the union of normal unit disks over a planar rectangle of area \\(6\\) in Euclidean four-space by \\(\\pi\\).",
      "The orthogonal product has volume \\(6\\pi\\)."
    ]
  },
  "dg01a.chavel-s9-triangle-comparison.q01": {
    "source": [
      "완비 다양체의 단면곡률이 \\(K\\ge0\\)일 때 두 최소 측지선으로 이루어진 경첩의 맞은편 거리는 같은 두 길이와 끼인각을 가진 유클리드 경첩보다 크지 않은가?",
      "토포노고프 경첩 비교의 방향이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For sectional curvature \\(K\\ge0\\), is the opposite distance of a hinge of minimizing geodesics no greater than that of the Euclidean hinge with the same lengths and included angle?",
      "This is the direction of Toponogov hinge comparison.",
      "True",
      "False"
    ]
  },
  "dg01a.chavel-s9-triangle-comparison.q02": {
    "source": [
      "단면곡률 \\(K\\ge0\\)인 완비 다양체에서 길이 \\(3,4\\)인 최소 측지선이 직각을 이룬다. 맞은편 거리의 유클리드 비교 상한은?",
      "피타고라스 정리로 \\(5\\)이다."
    ],
    "en": [
      "Two minimizing geodesics of lengths \\(3,4\\) meet orthogonally on a complete manifold with \\(K\\ge0\\). What is the Euclidean comparison upper bound on the opposite distance?",
      "The Pythagorean theorem gives \\(5\\)."
    ]
  },
  "dg01a.chavel-s9-triangle-comparison.q03": {
    "source": [
      "단면곡률 \\(K\\ge0\\)인 완비 다양체의 비퇴화 최소 측지 삼각형에서 한 꼭짓점에 인접한 변 길이는 \\(5,8\\), 맞은편 변은 \\(7\\)이다. 그 꼭짓점 비교각의 코사인은?",
      "유클리드 코사인 법칙으로 \\((25+64-49)/(2\\cdot5\\cdot8)=1/2\\)이다. 실제 각은 비교각 이상이다."
    ],
    "en": [
      "A nondegenerate minimizing triangle in a complete manifold with \\(K\\ge0\\) has adjacent sides \\(5,8\\) at one vertex and opposite side \\(7\\). Find the cosine of the comparison angle at that vertex.",
      "The Euclidean cosine rule gives \\((25+64-49)/(2\\cdot5\\cdot8)=1/2\\). The actual angle is at least the comparison angle."
    ]
  },
  "dg01a.chavel-s9-finiteness.q01": {
    "source": [
      "고정 차원 닫힌 다양체에 단면곡률 절댓값 상한, 지름 상한, 부피의 양의 하한을 주면 미분동형 유형이 유한한가?",
      "치거 유한성 정리의 조건이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Are there finitely many diffeomorphism types of closed manifolds of fixed dimension with an absolute sectional curvature bound, diameter upper bound, and positive volume lower bound?",
      "These are the hypotheses of Cheeger's finiteness theorem.",
      "True",
      "False"
    ]
  },
  "dg01a.chavel-s9-finiteness.q02": {
    "source": [
      "치거 유한성 정리는 주어진 경계 아래 가능한 리만 계량 자체가 유한하다고 말하는가?",
      "유한한 것은 미분동형 유형이며 계량은 연속적으로 변할 수 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does Cheeger's finiteness theorem assert that only finitely many Riemannian metrics satisfy the bounds?",
      "It bounds diffeomorphism types, not the continuously varying metrics.",
      "True",
      "False"
    ]
  },
  "dg01a.chavel-s9-finiteness.q03": {
    "source": [
      "단위 정사각형 평탄 토러스의 한 변을 \\(1/m\\)으로 줄여 만든 직사각형 토러스는 \\(m\\to\\infty\\)일 때 부피의 공통 양의 하한을 잃는가?",
      "넓이는 \\(1/m\\)으로 영에 접근한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Do rectangular flat tori with side lengths \\(1\\) and \\(1/m\\) lose a uniform positive volume lower bound as \\(m\\to\\infty\\)?",
      "Their areas tend to zero as \\(1/m\\).",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s2-hinge.q01": {
    "source": [
      "단면곡률 하한 \\(K\\ge-1\\)인 완비 다양체에서 최소 측지선 경첩의 맞은편 길이는 곡률 \\(-1\\) 모형의 같은 경첩보다 크지 않은가?",
      "경첩 비교는 곡률 하한에 대해 이 방향이다.",
      "참",
      "거짓"
    ],
    "en": [
      "On a complete manifold with sectional curvature \\(K\\ge-1\\), is the opposite length of a minimizing hinge at most that of the matching hinge in curvature \\(-1\\)?",
      "This is the hinge comparison direction for a lower curvature bound.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s2-hinge.q02": {
    "source": [
      "단면곡률 \\(K\\ge0\\)인 완비 다양체에서 길이 \\(3,5\\)의 최소 측지선이 \\(120^\\circ\\)를 이룬다. 맞은편 거리의 유클리드 비교 상한은?",
      "코사인 법칙으로 제곱은 \\(9+25+15=49\\)이다."
    ],
    "en": [
      "On a complete manifold with \\(K\\ge0\\), two minimizing geodesics of lengths \\(3,5\\) meet at \\(120^\\circ\\). Find the Euclidean comparison upper bound on the opposite distance.",
      "The cosine rule gives squared length \\(49\\)."
    ]
  },
  "dg01a.cheeger-ebin-s2-hinge.q03": {
    "source": [
      "단면곡률 하한 \\(K\\ge0\\)이 최소 경첩의 맞은편 거리에 유클리드 비교 하한도 보장하는가?",
      "구면의 작은 직각 경첩은 유클리드 비교 길이보다 짧다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does a sectional curvature lower bound \\(K\\ge0\\) also guarantee the Euclidean comparison length as a lower bound for the opposite side of a minimizing hinge?",
      "A small right hinge on a round sphere is shorter than the Euclidean comparison.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s2-angles.q01": {
    "source": [
      "단면곡률 \\(K\\ge0\\)인 완비 다양체의 비퇴화 최소 측지 삼각형의 각은 같은 세 변을 가진 유클리드 삼각형의 대응각 이상인가?",
      "토포노고프 삼각형 비교이다.",
      "참",
      "거짓"
    ],
    "en": [
      "On a complete manifold with \\(K\\ge0\\), are the angles of a nondegenerate minimizing geodesic triangle at least the corresponding Euclidean comparison angles?",
      "This is Toponogov triangle comparison.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s2-angles.q02": {
    "source": [
      "세 변의 길이가 모두 같은 비퇴화 최소 측지 삼각형에서 단면곡률 하한이 \\(0\\)이면 각의 비교 하한은 몇 도인가?",
      "유클리드 정삼각형의 각은 \\(60^\\circ\\)이다."
    ],
    "en": [
      "For a nondegenerate equilateral minimizing geodesic triangle with sectional curvature bounded below by zero, what is the comparison lower bound for each angle in degrees?",
      "A Euclidean equilateral triangle has angles of \\(60^\\circ\\)."
    ]
  },
  "dg01a.cheeger-ebin-s2-angles.q03": {
    "source": [
      "단위 구면에서 서로 직교하는 세 단위 위치벡터를 꼭짓점으로 하고 짧은 대원호로 연결한 삼각형의 각 초과는 몇 도인가?",
      "각이 모두 직각이므로 \\(270-180=90\\)이다."
    ],
    "en": [
      "On the unit sphere, join three mutually orthogonal unit position vectors by shorter great-circle arcs. What is the angle excess in degrees?",
      "All angles are right, so the excess is \\(270-180=90\\)."
    ]
  },
  "dg01a.cheeger-ebin-s2-model-comparison.q01": {
    "source": [
      "유클리드 평면에서는 토포노고프의 곡률 하한 \\(0\\) 경첩 비교에 등호가 성립하는가?",
      "비교 모형 자체이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does equality hold in the curvature-zero Toponogov hinge comparison in the Euclidean plane?",
      "It is the comparison model itself.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s2-model-comparison.q02": {
    "source": [
      "곡률이 \\(-1\\)인 쌍곡평면을 단면곡률 하한 \\(0\\)인 다양체로 간주하여 토포노고프 비교를 적용할 수 있는가?",
      "\\(-1\\ge0\\)이 아니므로 가정이 실패한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Can the hyperbolic plane of curvature \\(-1\\) be treated as satisfying the lower curvature bound zero in Toponogov comparison?",
      "The required inequality fails.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s2-model-comparison.q03": {
    "source": [
      "단위 구면에서 북극에서 출발하여 서로 직각인 길이 \\(\\pi/2\\)의 최소 측지선 두 개의 끝점 사이 거리를 \\(\\pi/4\\)로 나눈 값은?",
      "적도에서 경도 차가 \\(\\pi/2\\)인 두 점 사이 거리는 \\(\\pi/2\\)이다."
    ],
    "en": [
      "On the unit sphere, two minimizing geodesics of length \\(\\pi/2\\) leave the north pole at right angles. Divide the distance between their endpoints by \\(\\pi/4\\).",
      "The equatorial endpoints differ in longitude by \\(\\pi/2\\), which is their distance."
    ]
  },
  "dg01a.cheeger-ebin-s3-quotients.q01": {
    "source": [
      "리 군이 다양체에 추이적으로 작용하면 모든 점이 하나의 궤도에 속하는가?",
      "추이적 작용의 정의이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a Lie group acts transitively on a manifold, do all points belong to a single orbit?",
      "This is the definition of transitivity.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s3-quotients.q02": {
    "source": [
      "동차공간 \\(SO(5)/SO(4)\\)의 실차원은?",
      "차원 차이는 \\(10-6=4\\)이다."
    ],
    "en": [
      "What is the real dimension of \\(SO(5)/SO(4)\\)?",
      "The dimension difference is \\(10-6=4\\)."
    ]
  },
  "dg01a.cheeger-ebin-s3-quotients.q03": {
    "source": [
      "동차공간 \\(SU(4)/S(U(1)\\times U(3))\\)의 실차원은?",
      "분자는 \\(15\\), 분모는 \\(1+9-1=9\\)차원이므로 차이는 \\(6\\)이다."
    ],
    "en": [
      "Find the real dimension of \\(SU(4)/S(U(1)\\times U(3))\\).",
      "The numerator has dimension \\(15\\) and the denominator \\(9\\), giving \\(6\\)."
    ]
  },
  "dg01a.cheeger-ebin-s3-invariant-metrics.q01": {
    "source": [
      "동차 리만 다양체에서 추이적인 등거리사상군의 작용은 스칼라곡률을 모든 점에서 같게 만드는가?",
      "스칼라곡률은 등거리사상 불변량이다.",
      "참",
      "거짓"
    ],
    "en": [
      "On a homogeneous Riemannian manifold, does a transitive isometric action make scalar curvature constant?",
      "Scalar curvature is an isometry invariant.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s3-invariant-metrics.q02": {
    "source": [
      "동차공간 \\(G/H\\)의 원점 접공간에서 등방군 \\(H\\)에 불변인 양의 정부호 내적은 \\(G\\)-불변 리만 계량을 정의하는가?",
      "추이적인 작용으로 내적을 옮기며 등방군 불변성이 잘 정의됨을 보장한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does an \\(H\\)-invariant positive definite inner product at the origin of \\(G/H\\) define a \\(G\\)-invariant Riemannian metric?",
      "Transport by the transitive action is well-defined by isotropy invariance.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s3-invariant-metrics.q03": {
    "source": [
      "동차 리만 다양체는 반드시 모든 단면에서 동일한 단면곡률을 갖는가?",
      "표준 곱 계량을 가진 \\(S^2\\times S^2\\)에는 곡률 \\(1\\)인 접평면과 곡률 \\(0\\)인 혼합평면이 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "Must a homogeneous Riemannian manifold have the same sectional curvature on all planes?",
      "The product of two unit spheres has curvature-one factor planes and flat mixed planes.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s3-bi-invariant.q01": {
    "source": [
      "양쪽 불변 계량을 가진 리 군에서 좌측 불변 벡터장들의 레비치비타 접속은 \\(\\nabla_XY=[X,Y]/2\\)인가?",
      "내적의 수반 불변성을 코줄 공식에 대입한다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a Lie group with a bi-invariant metric, is \\(\\nabla_XY=[X,Y]/2\\) on left-invariant vector fields?",
      "Substitute adjoint invariance into the Koszul formula.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s3-bi-invariant.q02": {
    "source": [
      "양쪽 불변 양의 정부호 계량에서 직교정규 좌측 불변 벡터장 \\(X,Y\\)의 교환자 길이가 \\(3\\)이다. 구면의 곡률을 양으로 정하는 관례에서 단면곡률은?",
      "단면곡률은 교환자 길이 제곱의 사분의 일이다."
    ],
    "en": [
      "With a positive definite bi-invariant metric, orthonormal left-invariant fields \\(X,Y\\) have bracket norm \\(3\\). Find sectional curvature with spheres positive.",
      "Sectional curvature is one quarter of the squared bracket norm."
    ]
  },
  "dg01a.cheeger-ebin-s3-bi-invariant.q03": {
    "source": [
      "아벨 리 군의 양쪽 불변 리만 계량의 단면곡률은 영인가?",
      "리 괄호가 모두 영이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Is a bi-invariant Riemannian metric on an abelian Lie group flat?",
      "All Lie brackets vanish.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s6-rigidity.q01": {
    "source": [
      "완비 단일연결 다양체에서 \\(1/4<K\\le1\\)이면 고전적 구면 정리의 결론은 위상동형인가?",
      "고전 정리는 구면과의 위상동형을 준다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a complete simply connected manifold with \\(1/4<K\\le1\\), is the classical sphere theorem's conclusion a homeomorphism?",
      "The classical theorem gives a homeomorphism with a sphere.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s6-rigidity.q02": {
    "source": [
      "고전적 엄밀 핀칭 정리의 하한을 \\(K\\ge1/4\\)로 완화해도 결론이 항상 성립하는가?",
      "표준 복소사영평면은 경계 핀칭의 반례이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does the classical strict pinching theorem remain true with the lower bound weakened to \\(K\\ge1/4\\)?",
      "The standard complex projective plane is a counterexample at the threshold.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s6-rigidity.q03": {
    "source": [
      "표준 \\(\\mathbb CP^2\\)와 표준 \\(S^4\\)가 위상동형이 아님을 직접 구별하는 불변량은?",
      "\\(H_2(\\mathbb CP^2;\\mathbb Z)\\cong\\mathbb Z\\)인 반면 \\(H_2(S^4;\\mathbb Z)=0\\)이다. 둘 다 단일연결이고 닫힌 가향 사차원 다양체이다.",
      "실차원",
      "기본군",
      "이차 정수 호몰로지",
      "최고차 정수 호몰로지"
    ],
    "en": [
      "Which invariant directly distinguishes standard \\(\\mathbb CP^2\\) from standard \\(S^4\\) up to homeomorphism?",
      "The second integral homology is \\(\\mathbb Z\\) for \\(\\mathbb CP^2\\) and zero for \\(S^4\\). Both are simply connected closed oriented four-manifolds.",
      "Real dimension",
      "Fundamental group",
      "Second integral homology",
      "Top integral homology"
    ]
  },
  "dg01a.cheeger-ebin-s6-rank-one-models.q01": {
    "source": [
      "복소사영공간 \\(\\mathbb CP^2\\)의 실차원은?",
      "복소차원의 두 배이다."
    ],
    "en": [
      "What is the real dimension of \\(\\mathbb CP^2\\)?",
      "Twice its complex dimension."
    ]
  },
  "dg01a.cheeger-ebin-s6-rank-one-models.q02": {
    "source": [
      "표준 복소사영평면의 이차 정수 호몰로지의 계수는?",
      "복소사영평면의 세포는 차원 \\(0,2,4\\)에 하나씩 있다."
    ],
    "en": [
      "What is the rank of the second integral homology of \\(\\mathbb CP^2\\)?",
      "It has one cell in each of dimensions \\(0,2,4\\)."
    ]
  },
  "dg01a.cheeger-ebin-s6-rank-one-models.q03": {
    "source": [
      "표준 복소사영공간의 단면곡률 최댓값을 \\(4\\)로 정규화하면 복소차원 \\(2\\) 이상에서 최솟값은?",
      "푸비니–슈투디 계량의 핀칭 비율은 \\(1/4\\)이다."
    ],
    "en": [
      "Normalize standard complex projective space of complex dimension at least two to maximum sectional curvature \\(4\\). What is its minimum?",
      "The Fubini–Study metric has pinching ratio \\(1/4\\)."
    ]
  },
  "dg01a.cheeger-ebin-s6-covering.q01": {
    "source": [
      "국소 등거리 피복은 단면곡률 범위를 보존하는가?",
      "곡률은 국소 계량에 의해 정해진다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does a Riemannian covering preserve the range of sectional curvatures?",
      "Curvature is determined by the local metric.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s6-covering.q02": {
    "source": [
      "닫힌 연결 다양체의 곡률이 \\(1/4<K\\le1\\)이면 그 보편피복은 고전적 구면 정리에 의해 위상적 구면인가?",
      "피복은 완비이며 같은 곡률 경계를 만족한다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a closed connected manifold has \\(1/4<K\\le1\\), is its universal cover a topological sphere by the classical sphere theorem?",
      "The cover is complete and satisfies the same curvature bounds.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s6-covering.q03": {
    "source": [
      "곡률 \\(1\\)인 표준 \\(\\mathbb RP^5\\)의 보편피복 차수는?",
      "대척사상으로 얻는 이중 피복이다."
    ],
    "en": [
      "What is the degree of the universal covering of standard curvature-one \\(\\mathbb RP^5\\)?",
      "It is the antipodal double covering."
    ]
  },
  "dg01a.cheeger-ebin-s7-strong-pinching.q01": {
    "source": [
      "미분가능 구면 정리의 결론인 표준 구면과의 미분동형은 위상동형도 함의하는가?",
      "미분동형은 특히 위상동형이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does the differentiable sphere theorem's conclusion of diffeomorphism to the standard sphere imply homeomorphism?",
      "A diffeomorphism is in particular a homeomorphism.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s7-strong-pinching.q02": {
    "source": [
      "고전적 미분가능 구면 정리의 한 형태는 차원에 따른 충분히 강한 양의 곡률 핀칭 상수를 사용한다는 설명이 옳은가?",
      "이 장의 정리는 곡률 범위가 상수 양의 곡률에 충분히 가까울 때 표준 매끄러운 구면을 얻는다.",
      "참",
      "거짓"
    ],
    "en": [
      "Is it correct that a classical form of the differentiable sphere theorem uses a sufficiently strong dimension-dependent positive curvature pinching constant?",
      "The chapter obtains the standard smooth sphere for sectional curvatures sufficiently close to a positive constant.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s7-strong-pinching.q03": {
    "source": [
      "고전적 위상 구면 정리의 결론만으로 고차원에서 매끄러운 구조가 표준이라고 자동으로 결론 내릴 수 있는가?",
      "이국적 구면은 위상동형과 미분동형의 차이를 보여 준다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does the conclusion of the classical topological sphere theorem alone automatically determine the standard smooth structure in high dimensions?",
      "Exotic spheres distinguish homeomorphism from diffeomorphism.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s7-metric-rescale.q01": {
    "source": [
      "양의 상수 \\(c\\)에 의한 계량 확대 \\(g\\mapsto cg\\)는 다양체의 매끄러운 구조를 바꾸지 않는가?",
      "계량만 바뀌고 매끄러운 아틀라스는 그대로이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does rescaling a metric by a positive constant leave the underlying smooth structure unchanged?",
      "Only the metric changes; the smooth atlas is unchanged.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s7-metric-rescale.q02": {
    "source": [
      "곡률 범위가 \\([18,20]\\)일 때 최대 곡률을 \\(1\\)로 정규화한 뒤의 최소 곡률은?",
      "계량을 \\(20\\)배하여 최소 곡률을 \\(18/20\\)으로 만든다."
    ],
    "en": [
      "If the curvature range is \\([18,20]\\), what is the minimum after normalizing the maximum to \\(1\\)?",
      "Scaling the metric by \\(20\\) gives minimum \\(18/20\\)."
    ]
  },
  "dg01a.cheeger-ebin-s7-metric-rescale.q03": {
    "source": [
      "완비 단일연결 \\(n\\)-차원 다양체에 대해 정규화 곡률 범위 \\((\\delta_n,1]\\)에서 미분가능 구면 정리가 성립한다고 하자. 어떤 조건이 단면곡률 범위 \\([a,b]\\), \\(0<a\\le b\\)에 대해 이 정리의 가정을 직접 보장하는가?",
      "계량을 \\(b\\)배하면 단면곡률 범위가 \\([a/b,1]\\)이 된다. 엄밀한 하한을 위해 \\(a>b\\delta_n\\)이 필요하다.",
      "\\(a+b>\\delta_n\\)",
      "\\(ab>\\delta_n\\)",
      "\\(b/a<\\delta_n\\)",
      "\\(a>b\\delta_n\\)"
    ],
    "en": [
      "Suppose the differentiable sphere theorem holds for complete simply connected \\(n\\)-manifolds with normalized sectional curvature in \\((\\delta_n,1]\\). Which condition on curvature range \\([a,b]\\), \\(0<a\\le b\\), directly ensures this hypothesis?",
      "Scaling the metric by \\(b\\) gives range \\([a/b,1]\\). The strict lower bound requires \\(a>b\\delta_n\\).",
      "\\(a+b>\\delta_n\\)",
      "\\(ab>\\delta_n\\)",
      "\\(b/a<\\delta_n\\)",
      "\\(a>b\\delta_n\\)"
    ]
  },
  "dg01a.cheeger-ebin-s7-smooth-consequences.q01": {
    "source": [
      "표준 구면과 미분동형인 다양체에는 표준 구면의 둥근 계량을 당겨올 수 있는가?",
      "미분동형을 통한 당김은 매끄러운 리만 계량을 준다.",
      "참",
      "거짓"
    ],
    "en": [
      "Can a manifold diffeomorphic to the standard sphere carry the pullback of its round metric?",
      "Pullback by a diffeomorphism gives a smooth Riemannian metric.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s7-smooth-consequences.q02": {
    "source": [
      "표준 \\(S^8\\)과 미분동형인 다양체의 실수 계수 베티 수들의 합은?",
      "차원 \\(0,8\\)에서만 각각 \\(1\\)이다."
    ],
    "en": [
      "What is the sum of real Betti numbers of a manifold diffeomorphic to standard \\(S^8\\)?",
      "Only degrees \\(0,8\\) contribute, each with rank one."
    ]
  },
  "dg01a.cheeger-ebin-s7-smooth-consequences.q03": {
    "source": [
      "구면과 미분동형이라는 결론은 주어진 리만 계량이 반드시 상수 단면곡률이라는 뜻인가?",
      "둥근 계량의 충분히 작은 비상수 매끄러운 변형도 같은 매끄러운 다양체 위에 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does diffeomorphism to a sphere force the given Riemannian metric to have constant sectional curvature?",
      "Small nonconstant smooth perturbations of a round metric live on the same smooth manifold.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s8-soul.q01": {
    "source": [
      "완비 연결 비콤팩트 비음 단면곡률 다양체의 영혼은 콤팩트한 경계 없는 부분다양체로 잡을 수 있는가?",
      "영혼 정리의 결론이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Can a soul of a complete connected noncompact manifold of nonnegative sectional curvature be chosen as a compact submanifold without boundary?",
      "This is the conclusion of the soul theorem.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s8-soul.q02": {
    "source": [
      "영혼 정리에 따르면 원래 다양체는 영혼의 법다발 전체 공간과 미분동형인가?",
      "법다발이 비콤팩트 다양체의 매끄러운 유형을 기술한다.",
      "참",
      "거짓"
    ],
    "en": [
      "According to the soul theorem, is the original manifold diffeomorphic to the total space of the normal bundle of a soul?",
      "The normal bundle describes its smooth type.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s8-soul.q03": {
    "source": [
      "완비 연결 비콤팩트 비음 단면곡률 사차원 다양체의 영혼이 \\(S^1\\)이면 반드시 성립하는 것은?",
      "법다발 전체 공간은 영단면으로 변형수축한다. 따라서 원과 호모토피 동치이지만 주어진 계량이 표준 곱 계량일 필요는 없다.",
      "단일연결이다.",
      "기본군이 \\(\\mathbb Z\\)이다.",
      "주어진 계량의 단면곡률은 모두 영이다.",
      "사차원 정수 호몰로지가 \\(\\mathbb Z\\)이다."
    ],
    "en": [
      "A complete connected noncompact four-manifold of nonnegative sectional curvature has soul \\(S^1\\). What must hold?",
      "The normal bundle retracts onto its zero section. The manifold is homotopy equivalent to a circle, but its metric need not be the standard product metric.",
      "It is simply connected.",
      "Its fundamental group is \\(\\mathbb Z\\).",
      "Every sectional curvature of the given metric is zero.",
      "Its fourth integral homology is \\(\\mathbb Z\\)."
    ]
  },
  "dg01a.cheeger-ebin-s8-convexity.q01": {
    "source": [
      "완전 볼록 부분집합은 그 안의 두 점을 잇는 모든 측지선 구간을 포함해야 하는가?",
      "완전 볼록성은 최소 측지선뿐 아니라 모든 측지선 구간에 대한 조건이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Must a totally convex subset contain every geodesic segment joining two of its points?",
      "Total convexity concerns all geodesic segments, not just minimizing ones.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s8-convexity.q02": {
    "source": [
      "표준 곱 계량의 \\(S^2\\times\\mathbb R\\)에서 \\(S^2\\times\\{0\\}\\)은 완전 측지 부분다양체인가?",
      "곱 접속에서 실수 성분의 초기 속력이 영이면 계속 영이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In the standard product \\(S^2\\times\\mathbb R\\), is \\(S^2\\times\\{0\\}\\) totally geodesic?",
      "With the product connection, zero initial velocity in the real factor remains zero.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s8-convexity.q03": {
    "source": [
      "표준 곱 계량의 \\(S^2\\times\\mathbb R\\)에서 \\(S^2\\times\\{0\\}\\)은 완전 볼록한가?",
      "측지선의 실수 좌표는 매개변수의 일차식이므로 두 끝이 영이면 항상 영이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In the standard product \\(S^2\\times\\mathbb R\\), is \\(S^2\\times\\{0\\}\\) totally convex?",
      "The real coordinate is affine in the geodesic parameter and vanishes identically if both endpoints are zero.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s8-soul-topology.q01": {
    "source": [
      "표준 곱 \\(S^2\\times\\mathbb R^3\\)의 영혼으로 \\(S^2\\times\\{0\\}\\)을 선택할 때 영혼의 차원은?",
      "영혼은 이차원 구면이다."
    ],
    "en": [
      "For the standard product \\(S^2\\times\\mathbb R^3\\), choose \\(S^2\\times\\{0\\}\\) as soul. What is its dimension?",
      "The soul is a two-dimensional sphere."
    ]
  },
  "dg01a.cheeger-ebin-s8-soul-topology.q02": {
    "source": [
      "오차원 비음 단면곡률 다양체가 이차원 영혼을 갖는다면 그 법다발의 섬유 차원은?",
      "여차원은 \\(5-2=3\\)이다."
    ],
    "en": [
      "If a five-dimensional nonnegatively curved manifold has a two-dimensional soul, what is the normal bundle's fiber dimension?",
      "The codimension is \\(5-2=3\\)."
    ]
  },
  "dg01a.cheeger-ebin-s8-soul-topology.q03": {
    "source": [
      "영혼이 이차원 토러스인 완비 비콤팩트 비음 단면곡률 다양체의 이차 정수 호몰로지의 계수는?",
      "법다발은 영단면으로 변형수축되고 토러스의 최고차 호몰로지 계수는 \\(1\\)이다."
    ],
    "en": [
      "What is the rank of the second integral homology of a complete noncompact nonnegatively curved manifold with a two-torus soul?",
      "The normal bundle deformation retracts onto its zero section, whose top homology has rank one."
    ]
  },
  "dg01a.cheeger-ebin-s9-universal-cover.q01": {
    "source": [
      "닫힌 연결 비양 단면곡률 다양체의 보편피복은 유클리드 공간과 미분동형인가?",
      "카르탕–하다마르 정리에 따른다.",
      "참",
      "거짓"
    ],
    "en": [
      "Is the universal cover of a closed connected nonpositively curved manifold diffeomorphic to Euclidean space?",
      "This follows from Cartan–Hadamard.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s9-universal-cover.q02": {
    "source": [
      "닫힌 연결 비양 단면곡률 다양체의 이차 호모토피군의 계수를 구하라. 자명군의 계수는 영이다.",
      "보편피복이 축약 가능하므로 모든 이차 이상의 호모토피군은 자명하다."
    ],
    "en": [
      "Find the rank of the second homotopy group of a closed connected nonpositively curved manifold, taking the trivial group to have rank zero.",
      "The universal cover is contractible, so all higher homotopy groups vanish."
    ]
  },
  "dg01a.cheeger-ebin-s9-universal-cover.q03": {
    "source": [
      "양의 차원을 가진 닫힌 단일연결 다양체가 비양 단면곡률 계량을 가질 수 있는가?",
      "그 자체가 유클리드 공간과 미분동형이어야 하므로 콤팩트성과 모순이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Can a positive-dimensional closed simply connected manifold carry a nonpositively curved metric?",
      "It would itself be diffeomorphic to Euclidean space, contradicting compactness.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s9-fundamental-group.q01": {
    "source": [
      "닫힌 비양 단면곡률 다양체의 기본군은 비자명 유한 위수 원소를 갖지 않는가?",
      "유한 위수 등거리사상은 하다마르 공간에서 고정점을 가지지만 비자명 피복변환은 고정점이 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "Is the fundamental group of a closed nonpositively curved manifold torsion-free?",
      "A finite-order isometry of a Hadamard manifold has a fixed point, whereas a nonidentity deck transformation acts freely.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s9-fundamental-group.q02": {
    "source": [
      "평탄 토러스의 기본군은 비양 단면곡률 가정 아래 \\(\\mathbb Z^2\\)가 가능하다는 예인가?",
      "이차원 평탄 토러스의 기본군은 정확히 \\(\\mathbb Z^2\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does a flat two-torus show that \\(\\mathbb Z^2\\) is possible as the fundamental group under nonpositive sectional curvature?",
      "Its fundamental group is exactly \\(\\mathbb Z^2\\).",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s9-fundamental-group.q03": {
    "source": [
      "닫힌 비양 단면곡률 다양체의 기본군으로 다음 중 불가능한 것은? 군은 추상군으로 주어진다.",
      "유한 위수의 비자명 원소는 하다마르 보편피복에서 고정점을 가져야 하므로 자유로운 피복변환이 될 수 없다. 나머지는 평탄 토러스의 기본군으로 실현된다.",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^3\\)",
      "\\(\\mathbb Z\\times(\\mathbb Z/2)\\)",
      "\\(\\mathbb Z^4\\)"
    ],
    "en": [
      "Which abstract group is impossible as the fundamental group of a closed nonpositively curved manifold?",
      "A nonidentity finite-order isometry has a fixed point on the Hadamard universal cover, so cannot be a free deck transformation. The remaining groups occur for flat tori.",
      "\\(\\mathbb Z\\)",
      "\\(\\mathbb Z^3\\)",
      "\\(\\mathbb Z\\times(\\mathbb Z/2)\\)",
      "\\(\\mathbb Z^4\\)"
    ]
  },
  "dg01a.cheeger-ebin-s9-flat-strips.q01": {
    "source": [
      "완비 단일연결 비양 단면곡률 다양체에서 유계 거리를 유지하는 서로 다른 두 완전 측지선의 상이 평탄 띠를 경계 짓는가? 같은 방향으로 단위속력 매개화하며 상은 서로 다르다고 하자.",
      "평탄 띠 정리이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a complete simply connected nonpositively curved manifold, do two complete unit-speed geodesics with distinct images that stay a bounded distance apart bound a flat strip, when oriented in the same direction?",
      "This is the flat strip theorem.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s9-flat-strips.q02": {
    "source": [
      "엄밀히 음인 단면곡률 다양체의 보편피복에서 양의 폭을 가진 평탄 띠가 존재할 수 있는가?",
      "평탄 띠의 내부 접평면은 곡률 영이므로 엄밀한 음의 곡률에 모순이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Can a positive-width flat strip exist in the universal cover of a strictly negatively curved manifold?",
      "Interior tangent planes of a flat strip have zero curvature, a contradiction.",
      "True",
      "False"
    ]
  },
  "dg01a.cheeger-ebin-s9-flat-strips.q03": {
    "source": [
      "유클리드 평면에서 평행한 두 직선 사이 거리가 \\(2\\)이고 양쪽 직선 위 대응 구간 길이가 \\(3\\)일 때 수직 끝변으로 닫은 평탄 띠 직사각형의 넓이는?",
      "폭과 길이의 곱은 \\(6\\)이다."
    ],
    "en": [
      "In the Euclidean plane, two parallel lines are distance \\(2\\) apart. Corresponding segments have length \\(3\\). Find the area of the strip rectangle closed by perpendicular ends.",
      "Width times length is \\(6\\)."
    ]
  },
  "dg01a.jost-s7-symmetric.q01": {
    "source": [
      "리만 대칭공간에서 각 점을 중심으로 하는 측지 대칭은 등거리사상인가?",
      "리만 대칭공간의 정의이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a Riemannian symmetric space, is the geodesic symmetry about every point an isometry?",
      "This is the defining property.",
      "True",
      "False"
    ]
  },
  "dg01a.jost-s7-symmetric.q02": {
    "source": [
      "리만 대칭공간에서 곡률 텐서의 공변미분은 영인가?",
      "점대칭의 미분이 음의 항등이므로 홀수 차수의 공변 곡률미분 텐서는 영이어야 한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does the covariant derivative of the curvature tensor vanish on a Riemannian symmetric space?",
      "The differential of point symmetry is minus the identity, forcing the odd-degree covariant curvature derivative tensor to vanish.",
      "True",
      "False"
    ]
  },
  "dg01a.jost-s7-symmetric.q03": {
    "source": [
      "모든 리만 대칭공간은 일정한 단면곡률을 갖는가?",
      "단위 구면 두 개의 리만 곱은 대칭공간이지만 혼합 접평면의 곡률은 영이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Does every Riemannian symmetric space have constant sectional curvature?",
      "A product of two unit spheres is symmetric but its mixed planes have zero curvature.",
      "True",
      "False"
    ]
  },
  "dg01a.jost-s7-kahler.q01": {
    "source": [
      "켈러 다양체의 복소구조 \\(J\\)는 레비치비타 접속에 대해 평행인가?",
      "켈러 조건의 동치 표현은 \\(\\nabla J=0\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Is the complex structure \\(J\\) of a Kähler manifold parallel for the Levi-Civita connection?",
      "An equivalent Kähler condition is \\(\\nabla J=0\\).",
      "True",
      "False"
    ]
  },
  "dg01a.jost-s7-kahler.q02": {
    "source": [
      "복소차원 \\(3\\)인 켈러 다양체의 실차원은?",
      "복소차원의 두 배이다."
    ],
    "en": [
      "What is the real dimension of a Kähler manifold of complex dimension \\(3\\)?",
      "Twice the complex dimension."
    ]
  },
  "dg01a.jost-s7-kahler.q03": {
    "source": [
      "에르미트 계량이 주어진 복소 다양체는 그 기본 이차형식의 닫힘 조건을 확인하지 않아도 항상 켈러인가?",
      "에르미트 조건만으로는 \\(d\\omega=0\\)이 따라오지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "Is a complex manifold with a Hermitian metric always Kähler without checking closedness of the fundamental two-form?",
      "The Hermitian condition alone does not imply \\(d\\omega=0\\).",
      "True",
      "False"
    ]
  },
  "dg01a.jost-s7-kahler-form.q01": {
    "source": [
      "켈러 형식을 \\(\\omega(X,Y)=g(JX,Y)\\)로 정의할 때 단위벡터 \\(X\\)에 대해 \\(\\omega(X,JX)=1\\)인가?",
      "\\(J\\)가 등거리이므로 \\(g(JX,JX)=1\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "With convention \\(\\omega(X,Y)=g(JX,Y)\\), does a unit vector satisfy \\(\\omega(X,JX)=1\\)?",
      "Since \\(J\\) is orthogonal, \\(g(JX,JX)=1\\).",
      "True",
      "False"
    ]
  },
  "dg01a.jost-s7-kahler-form.q02": {
    "source": [
      "표준 \\(\\mathbb C^2\\)에서 \\(\\omega=dx_1\\wedge dy_1+dx_2\\wedge dy_2\\)일 때 \\(\\omega^2\\)의 복소 방향 부피형식 \\(dx_1\\wedge dy_1\\wedge dx_2\\wedge dy_2\\)에 대한 계수는?",
      "두 혼합항이 같은 부호로 더해진다."
    ],
    "en": [
      "On standard \\(\\mathbb C^2\\), let \\(\\omega=dx_1\\wedge dy_1+dx_2\\wedge dy_2\\). Find the coefficient of the complex-oriented volume form in \\(\\omega^2\\).",
      "The two mixed terms add with the same sign."
    ]
  },
  "dg01a.jost-s7-kahler-form.q03": {
    "source": [
      "복소차원 \\(3\\)인 켈러 다양체에서 복소 방향 리만 부피형식에 대한 \\(\\omega^3\\)의 계수는? \\(\\omega(X,Y)=g(JX,Y)\\)로 정한다.",
      "\\(\\omega^3=3!\\,dV_g\\)이므로 \\(6\\)이다."
    ],
    "en": [
      "In complex dimension \\(3\\), find the coefficient of the complex-oriented Riemannian volume form in \\(\\omega^3\\), with \\(\\omega(X,Y)=g(JX,Y)\\).",
      "The identity \\(\\omega^3=3!\\,dV_g\\) gives \\(6\\)."
    ]
  },
  "dg01a.jost-s8-morse-index.q01": {
    "source": [
      "함수 \\(f(x,y)=2x^2-3y^2\\)의 원점에서 모스 지수는?",
      "헤세 행렬에 음의 고윳값이 하나 있다."
    ],
    "en": [
      "Find the Morse index at the origin of \\(f(x,y)=2x^2-3y^2\\).",
      "The Hessian has one negative eigenvalue."
    ]
  },
  "dg01a.jost-s8-morse-index.q02": {
    "source": [
      "함수 \\(f(x,y,z)=2xy-z^2\\)의 원점에서 모스 지수는?",
      "헤세 행렬의 고윳값은 \\(2,-2,-2\\)이다."
    ],
    "en": [
      "Find the Morse index at the origin of \\(f(x,y,z)=2xy-z^2\\).",
      "The Hessian eigenvalues are \\(2,-2,-2\\)."
    ]
  },
  "dg01a.jost-s8-morse-index.q03": {
    "source": [
      "함수 \\(f(x,y,z,w)=x^2+4xy+y^2-2z^2+3w^2\\)의 원점에서 모스 지수는?",
      "헤세 행렬의 첫 블록은 \\(\\begin{pmatrix}2&4\\\\4&2\\end{pmatrix}\\)이며 고윳값은 \\(6,-2\\)이다. 나머지 고윳값은 \\(-4,6\\)이므로 음의 고윳값은 두 개이다."
    ],
    "en": [
      "Find the Morse index at the origin of \\(f(x,y,z,w)=x^2+4xy+y^2-2z^2+3w^2\\).",
      "The first Hessian block is \\(\\begin{pmatrix}2&4\\\\4&2\\end{pmatrix}\\), with eigenvalues \\(6,-2\\). The remaining eigenvalues are \\(-4,6\\), giving two negative eigenvalues."
    ]
  },
  "dg01a.jost-s8-morse-flow.q01": {
    "source": [
      "음의 기울기 흐름 \\(\\dot x=-\\nabla f(x)\\)을 따라 함수값은 증가하지 않는가?",
      "연쇄법칙으로 변화율은 기울기 길이 제곱의 음수이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Along negative gradient flow \\(\\dot x=-\\nabla f(x)\\), is the function value nonincreasing?",
      "The chain rule gives minus the squared gradient norm.",
      "True",
      "False"
    ]
  },
  "dg01a.jost-s8-morse-flow.q02": {
    "source": [
      "유클리드 계량에서 \\(f(x,y,z)=-x^2-y^2+z^2\\)의 원점에 대한 음의 기울기 흐름의 불안정 다양체 차원은?",
      "음의 헤세 방향 두 개가 순방향 흐름에서 팽창한다."
    ],
    "en": [
      "For the Euclidean negative gradient flow of \\(f(x,y,z)=-x^2-y^2+z^2\\), what is the unstable manifold dimension at the origin?",
      "The two negative Hessian directions expand under forward flow."
    ]
  },
  "dg01a.jost-s8-morse-flow.q03": {
    "source": [
      "닫힌 구면 \\(S^2\\) 위의 모스 함수가 지수 \\(0,1,2\\)인 임계점을 각각 \\(2,3,3\\)개 가진다. 이 수들의 교대합은?",
      "\\(2-3+3=2\\)이며 오일러 지표와 일치한다."
    ],
    "en": [
      "A Morse function on the closed sphere \\(S^2\\) has \\(2,3,3\\) critical points of indices \\(0,1,2\\), respectively. Find their alternating sum.",
      "It is \\(2-3+3=2\\), equal to the Euler characteristic."
    ]
  },
  "dg01a.jost-s8-floer-complex.q01": {
    "source": [
      "정수 등급을 가진 호몰로지형 플뢰어 사슬복합체에서 미분이 차수를 하나 낮춘다는 관례를 사용하면 미분의 제곱은 영이어야 하는가?",
      "사슬복합체의 핵심 조건이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In an integer-graded homological Floer chain complex with differential lowering degree by one, must the differential square to zero?",
      "This is the defining chain-complex condition.",
      "True",
      "False"
    ]
  },
  "dg01a.jost-s8-floer-complex.q02": {
    "source": [
      "정칙성과 콤팩트성 등 필요한 조건이 갖춰진 플뢰어 이론에서 미분은 일반적으로 지수 차가 하나인 궤적의 계수와 관련되는가?",
      "평행이동으로 나눈 영차원 궤적 공간의 계수가 미분을 정의한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Under the requisite regularity and compactness hypotheses in Floer theory, is the differential generally defined using counts of trajectories of index difference one?",
      "Counts of zero-dimensional trajectory spaces modulo translation define the differential.",
      "True",
      "False"
    ]
  },
  "dg01a.jost-s8-floer-complex.q03": {
    "source": [
      "계수체 \\(\\mathbb F_2\\) 위에서 \\(C_1\\)의 차원이 \\(3\\), 미분 \\(d_1:C_1\\to C_0\\)의 계수가 \\(1\\), \\(d_2:C_2\\to C_1\\)의 계수가 \\(1\\)이다. \\(d_1d_2=0\\)일 때 \\(H_1\\)의 차원은?",
      "핵의 차원 \\(3-1=2\\)에서 상의 차원 \\(1\\)을 뺀다."
    ],
    "en": [
      "Over \\(\\mathbb F_2\\), suppose \\(C_1\\) has dimension \\(3\\), \\(d_1:C_1\\to C_0\\) and \\(d_2:C_2\\to C_1\\) each have rank \\(1\\), and \\(d_1d_2=0\\). What is the dimension of \\(H_1\\)?",
      "Subtract image dimension \\(1\\) from kernel dimension \\(3-1=2\\)."
    ]
  },
  "dg01b.jost-s11-ginzburg-landau.q01": {
    "source": [
      "복소 스칼라장 \\(u\\)의 퍼텐셜 \\(V(u)=(1-\\lvert u\\rvert^2)^2/4\\)에서 \\(u=1\\)일 때 \\(V\\)의 값은?",
      "\\(\\lvert u\\rvert^2=1\\)이므로 퍼텐셜은 0이다."
    ],
    "en": [
      "For a complex scalar field with potential \\(V(u)=(1-\\lvert u\\rvert^2)^2/4\\), find \\(V(1)\\).",
      "Since \\(\\lvert u\\rvert^2=1\\), the potential vanishes."
    ]
  },
  "dg01b.jost-s11-ginzburg-landau.q02": {
    "source": [
      "실수장 \\(u\\)의 에너지 밀도가 \\((u')^2/2+(1-u^2)^2/4\\)이다. 상수장 \\(u=3\\)의 밀도는?",
      "미분항은 0이고 \\((1-9)^2/4=16\\)이다."
    ],
    "en": [
      "A real field has energy density \\((u')^2/2+(1-u^2)^2/4\\). Find the density of the constant field \\(u=3\\).",
      "The derivative term vanishes and \\((1-9)^2/4=16\\)."
    ]
  },
  "dg01b.jost-s11-ginzburg-landau.q03": {
    "source": [
      "국소 위상 변환 \\(u\\mapsto e^{i\\theta}u\\)는 \\(\\lvert u\\rvert^2\\)를 보존한다.",
      "복소 지수의 절댓값이 1이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A local phase transformation \\(u\\mapsto e^{i\\theta}u\\) preserves \\(\\lvert u\\rvert^2\\).",
      "The complex exponential has modulus one.",
      "True",
      "False"
    ]
  },
  "dg01b.jost-s11-seiberg-witten.q01": {
    "source": [
      "스핀 구조의 일반화인 스핀복소 구조에서 스피너와 함께 등장하는 선다발은?",
      "스핀복소 구조에는 행렬식 복소 선다발이 수반된다.",
      "행렬식 복소 선다발",
      "실수 접선다발",
      "정규 직교 틀다발",
      "밀도 다발"
    ],
    "en": [
      "Which line bundle accompanies spinors in a spin-c structure?",
      "A spin-c structure has an associated complex determinant line bundle.",
      "Complex determinant line bundle",
      "Real tangent bundle",
      "Orthonormal frame bundle",
      "Density bundle"
    ]
  },
  "dg01b.jost-s11-seiberg-witten.q02": {
    "source": [
      "세이버그–위튼 방정식을 \\(D_A\\psi=0, F_A^+=q(\\psi)\\)로 쓰고 \\(q(0)=0\\)이라 하자. \\(\\psi=0\\)인 해에서는 \\(F_A^+=0\\)이다.",
      "두 번째 방정식에 영 스피너를 대입한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Write the Seiberg–Witten equations as \\(D_A\\psi=0, F_A^+=q(\\psi)\\), with \\(q(0)=0\\). A solution with \\(\\psi=0\\) has \\(F_A^+=0\\).",
      "Substitute the zero spinor into the second equation.",
      "True",
      "False"
    ]
  },
  "dg01b.jost-s11-seiberg-witten.q03": {
    "source": [
      "향이 주어진 유클리드 4공간에서 호지 별 연산자 \\(*\\)의 2형식 위 고윳값 \\(+1\\)의 중복도는?",
      "2형식 공간은 차원 6이며 자기쌍대 부분과 반자기쌍대 부분의 차원은 각각 3이다."
    ],
    "en": [
      "In oriented Euclidean four-space, what is the multiplicity of the eigenvalue \\(+1\\) of the Hodge star on two-forms?",
      "The six-dimensional space splits into self-dual and anti-self-dual subspaces of dimension three each."
    ]
  },
  "dg01b.jost-s11-sigma-model.q01": {
    "source": [
      "비선형 시그마 모형의 보손 에너지 \\(E(\\phi)=\\frac12\\int_M\\lvert d\\phi\\rvert^2\\)는 상수 사상에서 0이다.",
      "상수 사상의 미분은 영이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The bosonic energy \\(E(\\phi)=\\frac12\\int_M\\lvert d\\phi\\rvert^2\\) of a nonlinear sigma model vanishes on constant maps.",
      "A constant map has zero differential.",
      "True",
      "False"
    ]
  },
  "dg01b.jost-s11-sigma-model.q02": {
    "source": [
      "표준 계량의 평탄한 단위 정사각형에서 \\(\\phi(x,y)=(2x,3y)\\)의 디리클레 에너지 \\(\\int\\lvert d\\phi\\rvert^2\\)는? 계수 \\(1/2\\)는 넣지 않는다.",
      "미분의 제곱 노름은 \\(4+9=13\\)이며 면적은 1이다."
    ],
    "en": [
      "On the flat unit square, find the Dirichlet energy \\(\\int\\lvert d\\phi\\rvert^2\\) of \\(\\phi(x,y)=(2x,3y)\\), without a factor of \\(1/2\\).",
      "The squared differential norm is \\(4+9=13\\), and the area is one."
    ]
  },
  "dg01b.jost-s11-sigma-model.q03": {
    "source": [
      "2차원 정의역의 계량을 \\(g\\mapsto 9g\\)로 바꾸고 표적 계량과 사상은 고정한다. 디리클레 에너지의 배율은?",
      "미분의 제곱 노름은 \\(1/9\\)배, 면적 요소는 9배가 되어 상쇄된다."
    ],
    "en": [
      "Scale the metric of a two-dimensional domain by \\(g\\mapsto 9g\\), keeping the target metric and map fixed. By what factor does the Dirichlet energy scale?",
      "The squared differential norm scales by \\(1/9\\) and the area element by 9, so the factors cancel."
    ]
  },
  "dg01b.kn1-s2-horizontal-distribution.q01": {
    "source": [
      "주다발 \\(P\\to M\\)의 연결에서 수평 공간은 수직 공간의 직접합 보공간이다.",
      "정의에 의해 \\(T_pP=H_p\\oplus V_p\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a connection on a principal bundle \\(P\\to M\\), the horizontal space is a direct-sum complement of the vertical space.",
      "By definition, \\(T_pP=H_p\\oplus V_p\\).",
      "True",
      "False"
    ]
  },
  "dg01b.kn1-s2-horizontal-distribution.q02": {
    "source": [
      "바탕 다양체의 차원이 7이고 구조군의 차원이 3인 주다발에서 수평 공간의 차원은?",
      "수평 공간은 사영의 미분을 통해 바탕의 접공간과 동형이다."
    ],
    "en": [
      "A principal bundle has a seven-dimensional base and a three-dimensional structure group. Find the horizontal dimension.",
      "Projection identifies the horizontal space with the tangent space of the base."
    ]
  },
  "dg01b.kn1-s2-horizontal-distribution.q03": {
    "source": [
      "주다발 연결의 수평 공간은 언제나 적분가능하다.",
      "곡률이 0이 아닐 수 있으며, 이때 수평 분포는 적분가능하지 않다.",
      "참",
      "거짓"
    ],
    "en": [
      "The horizontal distribution of every principal connection is integrable.",
      "Nonzero curvature obstructs integrability of the horizontal distribution.",
      "True",
      "False"
    ]
  },
  "dg01b.kn1-s2-connection-form.q01": {
    "source": [
      "오른쪽 주군 작용을 쓰고 기본 수직 벡터를 \\(A^*_p=\\frac{d}{dt}\\big\\vert_{t=0}p\\exp(tA)\\)로 정의한다. 연결 형식 \\(\\omega(A^*)\\)는?",
      "연결 형식은 기본 수직 벡터에서 생성원을 재현한다.",
      "\\(-A\\)",
      "\\(0\\)",
      "\\(A\\)",
      "\\(2A\\)"
    ],
    "en": [
      "Use a right principal action and define \\(A^*_p=\\frac{d}{dt}\\big\\vert_{t=0}p\\exp(tA)\\). What is \\(\\omega(A^*)\\)?",
      "A connection form reproduces the generator of a fundamental vertical vector.",
      "\\(-A\\)",
      "\\(0\\)",
      "\\(A\\)",
      "\\(2A\\)"
    ]
  },
  "dg01b.kn1-s2-connection-form.q02": {
    "source": [
      "가환 구조군의 국소 연결 형식이 \\(A=3x\\,dy-2y\\,dx\\)이다. 곡률을 \\(F=dA\\)로 정의할 때 \\(F\\)의 \\(dx\\wedge dy\\) 계수는?",
      "\\(dA=3dx\\wedge dy-2dy\\wedge dx=5dx\\wedge dy\\)이다."
    ],
    "en": [
      "An abelian local connection form is \\(A=3x\\,dy-2y\\,dx\\). With \\(F=dA\\), find the coefficient of \\(dx\\wedge dy\\).",
      "\\(dA=3dx\\wedge dy-2dy\\wedge dx=5dx\\wedge dy\\)."
    ]
  },
  "dg01b.kn1-s2-connection-form.q03": {
    "source": [
      "행렬값 연결 \\(A=Xdx+Ydy\\)에서 \\(X=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}\\), \\(Y=\\begin{pmatrix}0&3\\\\0&0\\end{pmatrix}\\)이다. \\(F=dA+A\\wedge A\\)의 \\(dx\\wedge dy\\) 계수 행렬의 (1,2) 성분은?",
      "상수 행렬이므로 \\(F=[X,Y]dx\\wedge dy\\)이고 해당 성분은 \\(3-(-3)=6\\)이다."
    ],
    "en": [
      "For \\(A=Xdx+Ydy\\), take \\(X=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}\\), \\(Y=\\begin{pmatrix}0&3\\\\0&0\\end{pmatrix}\\). Find the (1,2) entry of the \\(dx\\wedge dy\\) coefficient of \\(F=dA+A\\wedge A\\).",
      "The matrices are constant, so the coefficient is \\([X,Y]\\), whose indicated entry is \\(3-(-3)=6\\)."
    ]
  },
  "dg01b.kn1-s2-holonomy.q01": {
    "source": [
      "한 점에서 시작해 같은 점으로 돌아오는 곡선의 평행이동은 해당 섬유의 자기동형을 준다.",
      "평행이동의 역은 역방향 곡선에 따른 평행이동이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Parallel transport around a based loop gives an automorphism of the corresponding fiber.",
      "Transport along the reversed path gives its inverse.",
      "True",
      "False"
    ]
  },
  "dg01b.kn1-s2-holonomy.q02": {
    "source": [
      "곡률이 0인 연결은 바탕의 기본군과 무관하게 항상 자명한 홀로노미를 갖는다.",
      "원 위 평탄한 선다발 연결은 비자명한 단일값 변환을 가질 수 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "A flat connection always has trivial holonomy, regardless of the fundamental group of the base.",
      "A flat line bundle connection over a circle can have nontrivial monodromy.",
      "True",
      "False"
    ]
  },
  "dg01b.kn1-s2-holonomy.q03": {
    "source": [
      "연결이 평탄하고 바탕이 연결이며 단일연결일 때 전체 홀로노미군은?",
      "평탄한 연결의 평행이동은 끝점을 고정한 호모토피에 불변이고 모든 고리가 수축된다.",
      "무한 순환군",
      "2차 순환군",
      "자명군",
      "구조군 전체가 반드시 된다"
    ],
    "en": [
      "What is the full holonomy group of a flat connection over a connected, simply connected base?",
      "Flat parallel transport is invariant under endpoint-fixed homotopy, and every loop is contractible.",
      "Infinite cyclic group",
      "Cyclic group of order two",
      "Trivial group",
      "Necessarily the full structure group"
    ]
  },
  "dg01b.kn1-s6-affine-transformations.q01": {
    "source": [
      "아핀 연결을 보존하는 미분동형사상은 아핀 매개변수를 갖는 측지선을 측지선으로 보낸다.",
      "연결 보존에 의해 측지선 방정식이 그대로 옮겨진다.",
      "참",
      "거짓"
    ],
    "en": [
      "A diffeomorphism preserving an affine connection maps affinely parametrized geodesics to affinely parametrized geodesics.",
      "Preservation of the connection carries the geodesic equation to itself.",
      "True",
      "False"
    ]
  },
  "dg01b.kn1-s6-affine-transformations.q02": {
    "source": [
      "표준 평탄 연결을 갖는 평면에서 아핀 변환 \\(f(x,y)=(2x+y,3y-1)\\)의 야코비 행렬식은?",
      "선형 부분은 삼각행렬이며 대각성분의 곱은 6이다."
    ],
    "en": [
      "On the plane with its standard flat connection, find the Jacobian determinant of the affine transformation \\(f(x,y)=(2x+y,3y-1)\\).",
      "The linear part is triangular with diagonal product 6."
    ]
  },
  "dg01b.kn1-s6-affine-transformations.q03": {
    "source": [
      "표준 평탄 연결을 보존하는 모든 평면 아핀 변환은 유클리드 등거리변환이다.",
      "균일 확대는 연결을 보존하지만 길이를 보존하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every affine transformation of the plane preserving its standard flat connection is a Euclidean isometry.",
      "A uniform dilation preserves the connection but not lengths.",
      "True",
      "False"
    ]
  },
  "dg01b.kn1-s6-isometries.q01": {
    "source": [
      "리만 등거리변환은 레비치비타 연결을 보존한다.",
      "계량 적합성과 비틀림이 없다는 성질에 의한 유일성을 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "A Riemannian isometry preserves the Levi-Civita connection.",
      "Apply uniqueness of the metric-compatible torsion-free connection.",
      "True",
      "False"
    ]
  },
  "dg01b.kn1-s6-isometries.q02": {
    "source": [
      "유클리드 평면에서 벡터장 \\(X=-3y\\partial_x+3x\\partial_y\\)의 흐름은 회전이다. 반시계 방향을 양으로 할 때 각속도는?",
      "흐름 방정식은 \\(x'=-3y, y'=3x\\)이므로 각속도는 3이다."
    ],
    "en": [
      "The flow of \\(X=-3y\\partial_x+3x\\partial_y\\) on the Euclidean plane is a rotation. Taking counterclockwise as positive, find its angular speed.",
      "The equations \\(x'=-3y, y'=3x\\) give angular speed 3."
    ]
  },
  "dg01b.kn1-s6-isometries.q03": {
    "source": [
      "표준 유클리드 4공간의 킬링 벡터장 공간의 차원은?",
      "평행이동 4개와 반대칭 선형 생성원 \\(4\\cdot3/2=6\\)개가 있다."
    ],
    "en": [
      "Find the dimension of the space of Killing fields on standard Euclidean four-space.",
      "There are four translation generators and \\(4\\cdot3/2=6\\) skew-linear generators."
    ]
  },
  "dg01b.kn1-s6-conformal-transformations.q01": {
    "source": [
      "등각 미분동형사상 \\(f\\)가 \\(f^*g=e^{2u}g\\)를 만족하면 접벡터 사이의 각을 보존한다.",
      "각의 코사인 공식에서 양의 공통 배율이 소거된다.",
      "참",
      "거짓"
    ],
    "en": [
      "A conformal diffeomorphism satisfying \\(f^*g=e^{2u}g\\) preserves angles between tangent vectors.",
      "The positive common scale cancels in the cosine formula.",
      "True",
      "False"
    ]
  },
  "dg01b.kn1-s6-conformal-transformations.q02": {
    "source": [
      "유클리드 3공간에서 \\(f(x)=4x\\)가 계량을 몇 배로 바꾸는가? 즉 \\(f^*g=cg\\)의 \\(c\\)를 구하라.",
      "각 접벡터가 4배가 되므로 내적은 16배이다."
    ],
    "en": [
      "In Euclidean three-space, find \\(c\\) in \\(f^*g=cg\\) for \\(f(x)=4x\\).",
      "Each tangent vector scales by four, so inner products scale by sixteen."
    ]
  },
  "dg01b.kn1-s6-conformal-transformations.q03": {
    "source": [
      "평탄한 3차원 계량을 \\(\\tilde g=25g\\)로 바꾸었다. 같은 영역의 부피 배율은?",
      "길이가 5배이고 3차원 부피는 \\(5^3=125\\)배이다."
    ],
    "en": [
      "Scale a flat three-dimensional metric by \\(\\tilde g=25g\\). By what factor does the volume of the same region change?",
      "Lengths scale by five and three-dimensional volumes by \\(5^3=125\\)."
    ]
  },
  "dg01b.kn2-s8-first-variation.q01": {
    "source": [
      "끝점을 고정한 매끄러운 정칙 곡선의 길이 변분에서 단위속력 측지선은 임계점이다.",
      "제1변분의 경계항과 가속도 항이 모두 사라진다.",
      "참",
      "거짓"
    ],
    "en": [
      "A unit-speed geodesic is a critical point of length under smooth regular variations fixing the endpoints.",
      "Both the boundary and acceleration terms in the first variation vanish.",
      "True",
      "False"
    ]
  },
  "dg01b.kn2-s8-first-variation.q02": {
    "source": [
      "유클리드 평면의 곡선족 \\(\\gamma_s(t)=((2+s)t,0)\\), \\(0\\le t\\le 3\\)에서 \\(s=0\\)의 길이 제1변분은?",
      "0 근방에서 길이는 \\(3(2+s)\\)이다."
    ],
    "en": [
      "Find the length derivative at \\(s=0\\) for \\(\\gamma_s(t)=((2+s)t,0)\\), \\(0\\le t\\le 3\\).",
      "Near zero the length is \\(3(2+s)\\)."
    ]
  },
  "dg01b.kn2-s8-first-variation.q03": {
    "source": [
      "끝점을 고정한 길이 함수의 임계점은 반드시 전역 최소점이다.",
      "구면의 긴 대원 호는 측지선이지만 더 짧은 호가 존재한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every critical point of length with fixed endpoints is a global minimum.",
      "A long great-circle arc is geodesic but a shorter arc exists.",
      "True",
      "False"
    ]
  },
  "dg01b.kn2-s8-second-variation.q01": {
    "source": [
      "단위속력 측지선의 길이 제2변분에서 평행한 방향의 변분과 수직 방향의 변분은 역할이 다르다.",
      "길이의 매개화 불변성 때문에 지표형식은 수직 성분에 적용된다.",
      "참",
      "거짓"
    ],
    "en": [
      "Tangential and normal variations play different roles in the second variation of the length of a unit-speed geodesic.",
      "Reparametrization invariance makes the length index form act on the normal component.",
      "True",
      "False"
    ]
  },
  "dg01b.kn2-s8-second-variation.q02": {
    "source": [
      "평면의 단위속력 직선 구간 \\(0\\le t\\le1\\)에서 수직 변분장 \\(V=t(1-t)E\\), \\(E\\)는 평행 단위벡터이다. 지표형식 \\(I(V,V)=\\int_0^1(1-2t)^2dt\\)의 값은?",
      "적분하면 \\(1-2+4/3=1/3\\)이다."
    ],
    "en": [
      "On a unit-speed straight segment in the plane, take the normal variation field \\(V=t(1-t)E\\), where \\(E\\) is a parallel unit vector. Evaluate \\(I(V,V)=\\int_0^1(1-2t)^2dt\\).",
      "Integration gives \\(1-2+4/3=1/3\\)."
    ]
  },
  "dg01b.kn2-s8-second-variation.q03": {
    "source": [
      "단면곡률 \\(K=4\\)인 곡면의 단위속력 측지선에서 \\(0\\le t\\le\\pi\\), 수직장 \\(V=\\sin(t)E\\)를 택한다. \\(I=\\int_0^\\pi((f')^2-Kf^2)dt\\)의 부호는?",
      "사인과 코사인의 제곱 적분이 같으므로 \\(I=-3\\pi/2\\)이다.",
      "양수",
      "0",
      "정의되지 않음",
      "음수"
    ],
    "en": [
      "Along a unit-speed geodesic on a surface of sectional curvature \\(K=4\\), take \\(V=\\sin(t)E\\), \\(0\\le t\\le\\pi\\), with parallel unit normal \\(E\\). What is the sign of \\(I=\\int_0^\\pi((f')^2-Kf^2)dt\\)?",
      "The integrals of squared sine and cosine agree, giving \\(I=-3\\pi/2\\).",
      "Positive",
      "Zero",
      "Undefined",
      "Negative"
    ]
  },
  "dg01b.kn2-s8-conjugate-points.q01": {
    "source": [
      "측지선 내부에 시작점의 켤레점이 존재하면 그 측지선 전체는 길이 최소가 될 수 없다.",
      "켤레점 이후까지 연장하면 지표형식에 음의 방향이 존재한다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a geodesic contains an interior point conjugate to its initial point, the whole segment cannot minimize length.",
      "Beyond the conjugate point the index form has a negative direction.",
      "True",
      "False"
    ]
  },
  "dg01b.kn2-s8-conjugate-points.q02": {
    "source": [
      "곡률 \\(K=9\\)인 구면의 단위속력 측지선에서 첫 켤레점까지의 거리는?",
      "수직 야코비 방정식 \\(f''+9f=0\\)에서 처음 양의 영점은 \\(\\pi/3\\)이다.",
      "\\(2\\pi/3\\)",
      "\\(3\\pi\\)",
      "\\(\\pi/9\\)",
      "\\(\\pi/3\\)"
    ],
    "en": [
      "Find the distance to the first conjugate point along a unit-speed geodesic on a sphere of curvature \\(K=9\\).",
      "The normal Jacobi equation \\(f''+9f=0\\) has first positive zero \\(\\pi/3\\) for a nontrivial solution vanishing initially.",
      "\\(2\\pi/3\\)",
      "\\(3\\pi\\)",
      "\\(\\pi/9\\)",
      "\\(\\pi/3\\)"
    ]
  },
  "dg01b.kn2-s8-conjugate-points.q03": {
    "source": [
      "단면곡률 1인 5차원 단위구면의 단위속력 측지선에서 거리 \\(\\pi\\)에 있는 켤레점의 중복도는?",
      "시작점에서 영인 수직 야코비 장은 4차원이며 모두 거리 \\(\\pi\\)에서 사라진다."
    ],
    "en": [
      "On the unit five-sphere of sectional curvature one, find the conjugate multiplicity at distance \\(\\pi\\) along a unit-speed geodesic.",
      "The four-dimensional space of normal Jacobi fields vanishing initially also vanishes at distance \\(\\pi\\)."
    ]
  },
  "dg01b.kn2-s9-complex-structures.q01": {
    "source": [
      "복소 차원 4인 복소 다양체의 실수 차원은?",
      "각 복소 좌표가 두 실수 좌표를 준다."
    ],
    "en": [
      "What is the real dimension of a complex manifold of complex dimension four?",
      "Each complex coordinate gives two real coordinates."
    ]
  },
  "dg01b.kn2-s9-complex-structures.q02": {
    "source": [
      "복소 다양체의 정칙 좌표 전이 함수의 미분은 복소 선형이다.",
      "정칙성에 의해 코시–리만 방정식이 성립한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The differential of a holomorphic coordinate transition on a complex manifold is complex linear.",
      "Holomorphicity implies the Cauchy–Riemann equations.",
      "True",
      "False"
    ]
  },
  "dg01b.kn2-s9-complex-structures.q03": {
    "source": [
      "거의 복소 구조 \\(J^2=-\\mathrm{Id}\\)만 주어지면 항상 정칙 좌표계가 존재한다.",
      "적분가능성이 추가로 필요하며 니옌하위스 텐서가 장애가 된다.",
      "참",
      "거짓"
    ],
    "en": [
      "An almost complex structure \\(J^2=-\\mathrm{Id}\\) always admits holomorphic coordinates.",
      "Integrability is additionally required; the Nijenhuis tensor is an obstruction.",
      "True",
      "False"
    ]
  },
  "dg01b.kn2-s9-hermitian-kahler.q01": {
    "source": [
      "켈러 계량의 기본 2형식 \\(\\omega(X,Y)=g(JX,Y)\\)는 닫혀 있다.",
      "이는 켈러 조건의 한 표현이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The fundamental two-form \\(\\omega(X,Y)=g(JX,Y)\\) of a Kähler metric is closed.",
      "This is one formulation of the Kähler condition.",
      "True",
      "False"
    ]
  },
  "dg01b.kn2-s9-hermitian-kahler.q02": {
    "source": [
      "표준 복소평면에서 \\(J\\partial_x=\\partial_y\\), 계량 \\(g=7(dx^2+dy^2)\\)이다. \\(\\omega= g(J\\cdot,\\cdot)\\)의 \\(dx\\wedge dy\\) 계수는?",
      "\\(\\omega(\\partial_x,\\partial_y)=g(\\partial_y,\\partial_y)=7\\)이다."
    ],
    "en": [
      "On the complex plane let \\(J\\partial_x=\\partial_y\\) and \\(g=7(dx^2+dy^2)\\). Find the coefficient of \\(dx\\wedge dy\\) in \\(\\omega=g(J\\cdot,\\cdot)\\).",
      "\\(\\omega(\\partial_x,\\partial_y)=g(\\partial_y,\\partial_y)=7\\)."
    ]
  },
  "dg01b.kn2-s9-hermitian-kahler.q03": {
    "source": [
      "복소 2공간에서 표준 켈러 계량을 임의의 양의 함수 \\(h\\)로 곱해도 항상 켈러 계량이다.",
      "\\(d(h\\omega)=dh\\wedge\\omega\\)이며 예를 들어 \\(h=e^{x_1}\\)이면 영이 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "Multiplying the standard Kähler metric on complex two-space by any positive function \\(h\\) always gives a Kähler metric.",
      "\\(d(h\\omega)=dh\\wedge\\omega\\), which is nonzero for example when \\(h=e^{x_1}\\).",
      "True",
      "False"
    ]
  },
  "dg01b.kn2-s9-complex-forms.q01": {
    "source": [
      "복소 좌표 \\(z=x+iy\\)에서 \\(d\\bar z\\)의 형은?",
      "반정칙 좌표의 미분은 (0,1)형이다.",
      "\\((2,0)\\)",
      "\\((1,1)\\)",
      "\\((1,0)\\)",
      "\\((0,1)\\)"
    ],
    "en": [
      "In the complex coordinate \\(z=x+iy\\), what is the type of \\(d\\bar z\\)?",
      "The differential of an antiholomorphic coordinate has type (0,1).",
      "\\((2,0)\\)",
      "\\((1,1)\\)",
      "\\((1,0)\\)",
      "\\((0,1)\\)"
    ]
  },
  "dg01b.kn2-s9-complex-forms.q02": {
    "source": [
      "복소 3차원 접공간에서 복소수 위 (1,2)형 외형식 공간의 차원은?",
      "\\(\\binom31\\binom32=9\\)이다."
    ],
    "en": [
      "Find the complex dimension of the space of (1,2)-forms on a complex three-dimensional tangent space.",
      "It is \\(\\binom31\\binom32=9\\)."
    ]
  },
  "dg01b.kn2-s9-complex-forms.q03": {
    "source": [
      "복소평면에서 \\(f=z^2\\bar z\\)라 하자. \\(z=2\\)에서 \\(\\bar\\partial f=a\\,d\\bar z\\)의 계수 \\(a\\)는?",
      "\\(z\\)를 고정하고 \\(\\bar z\\)로 미분하면 \\(z^2\\)이다."
    ],
    "en": [
      "On the complex plane let \\(f=z^2\\bar z\\). At \\(z=2\\), find \\(a\\) in \\(\\bar\\partial f=a\\,d\\bar z\\).",
      "Differentiating with respect to \\(\\bar z\\) while holding \\(z\\) fixed gives \\(z^2\\)."
    ]
  },
  "dg01b.kn2-s10-quotients.q01": {
    "source": [
      "닫힌 리 부분군 \\(H\\)에 대해 리 군 \\(G\\)의 몫 \\(G/H\\)는 매끄러운 다양체이다.",
      "닫힌 부분군 정리와 매끄러운 몫 정리를 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a closed Lie subgroup \\(H\\) of a Lie group \\(G\\), the quotient \\(G/H\\) is a smooth manifold.",
      "Apply the closed subgroup theorem and the smooth quotient theorem.",
      "True",
      "False"
    ]
  },
  "dg01b.kn2-s10-quotients.q02": {
    "source": [
      "동차공간 \\(SO(6)/SO(5)\\)의 실수 차원은?",
      "\\(15-10=5\\)이다."
    ],
    "en": [
      "Find the real dimension of \\(SO(6)/SO(5)\\).",
      "It is \\(15-10=5\\)."
    ]
  },
  "dg01b.kn2-s10-quotients.q03": {
    "source": [
      "추이적으로 작용하는 리 군 \\(G\\)에서 점 \\(p\\)의 안정자군을 \\(H\\)라 하자. 궤도 사상의 항등원에서 미분의 핵은?",
      "안정자군의 리 대수는 궤도 사상의 미분에서 사라지는 방향이다.",
      "\\(T_pM\\)",
      "\\(\\mathfrak g\\)",
      "\\(\\mathfrak h\\)",
      "항상 영공간"
    ],
    "en": [
      "Let a Lie group \\(G\\) act transitively, with stabilizer \\(H\\) at \\(p\\). What is the kernel of the differential of the orbit map at the identity?",
      "The Lie algebra of the stabilizer consists of directions killed by the orbit map differential.",
      "\\(T_pM\\)",
      "\\(\\mathfrak g\\)",
      "\\(\\mathfrak h\\)",
      "Always the zero space"
    ]
  },
  "dg01b.kn2-s10-invariant-metrics.q01": {
    "source": [
      "동차공간의 군 불변 계량은 기준점의 내적에 의해 유일하게 결정된다.",
      "추이적 작용으로 기준점 내적을 모든 점에 옮긴다.",
      "참",
      "거짓"
    ],
    "en": [
      "A group-invariant metric on a homogeneous space is uniquely determined by its inner product at the base point.",
      "Transitivity transports the inner product to every point.",
      "True",
      "False"
    ]
  },
  "dg01b.kn2-s10-invariant-metrics.q02": {
    "source": [
      "\\(SO(2)\\)가 표준 회전으로 \\(\\mathbb R^2\\)에 작용할 때 모든 회전에 불변인 양의 정부호 대칭 행렬은?",
      "90도 회전과 가환하는 대칭 행렬은 스칼라 행렬이다.",
      "모든 행렬식 1인 행렬",
      "임의의 양의 대각행렬",
      "\\(cI,\\ c>0\\)",
      "임의의 대칭행렬"
    ],
    "en": [
      "For the standard rotation action of \\(SO(2)\\) on \\(\\mathbb R^2\\), which positive definite symmetric matrices are invariant under all rotations?",
      "A symmetric matrix commuting with a quarter-turn is scalar.",
      "Every matrix of determinant one",
      "Any positive diagonal matrix",
      "\\(cI,\\ c>0\\)",
      "Any symmetric matrix"
    ]
  },
  "dg01b.kn2-s10-invariant-metrics.q03": {
    "source": [
      "표준 회전 표현 \\(\\mathbb R^2\\)와 자명한 실수 표현 \\(\\mathbb R\\)의 직접합 위 \\(SO(2)\\) 불변 대칭 쌍선형 형식 공간의 차원은?",
      "회전 부분에는 스칼라 한 개, 자명 부분에는 한 개, 혼합 항은 0이다."
    ],
    "en": [
      "Find the dimension of the space of \\(SO(2)\\)-invariant symmetric bilinear forms on the direct sum of the standard rotation representation \\(\\mathbb R^2\\) and a trivial real line.",
      "There is one scalar on each summand and no mixed term."
    ]
  },
  "dg01b.kn2-s10-reductive-spaces.q01": {
    "source": [
      "환원적 동차공간의 분해 \\(\\mathfrak g=\\mathfrak h\\oplus\\mathfrak m\\)에서 \\(\\mathfrak m\\)은 \\(\\mathrm{Ad}(H)\\) 불변이다.",
      "이는 환원적 분해의 정의 조건이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a reductive decomposition \\(\\mathfrak g=\\mathfrak h\\oplus\\mathfrak m\\), the complement \\(\\mathfrak m\\) is \\(\\mathrm{Ad}(H)\\)-invariant.",
      "This is the defining condition for a reductive decomposition.",
      "True",
      "False"
    ]
  },
  "dg01b.kn2-s10-reductive-spaces.q02": {
    "source": [
      "콤팩트 부분군 \\(H\\)에 대해서는 하르 평균으로 \\(\\mathfrak g\\) 위 \\(\\mathrm{Ad}(H)\\) 불변 내적을 만들 수 있다.",
      "임의의 양의 내적을 정규화된 하르 측도로 평균한다.",
      "참",
      "거짓"
    ],
    "en": [
      "For compact \\(H\\), Haar averaging produces an \\(\\mathrm{Ad}(H)\\)-invariant inner product on \\(\\mathfrak g\\).",
      "Average any positive inner product using normalized Haar measure.",
      "True",
      "False"
    ]
  },
  "dg01b.kn2-s10-reductive-spaces.q03": {
    "source": [
      "환원적 동차공간의 표준 연결에서 비틀림을 \\(T(X,Y)=-[X,Y]_{\\mathfrak m}\\)로 둔다. \\([\\mathfrak m,\\mathfrak m]\\subseteq\\mathfrak h\\)이면 비틀림은?",
      "모든 괄호의 \\(\\mathfrak m\\) 성분이 0이다.",
      "항상 비영 텐서",
      "영 텐서",
      "항등 사상",
      "계량 텐서"
    ],
    "en": [
      "For the canonical connection of a reductive homogeneous space use \\(T(X,Y)=-[X,Y]_{\\mathfrak m}\\). If \\([\\mathfrak m,\\mathfrak m]\\subseteq\\mathfrak h\\), what is the torsion?",
      "Every bracket has zero \\(\\mathfrak m\\)-component.",
      "Always nonzero",
      "Zero tensor",
      "Identity map",
      "Metric tensor"
    ]
  },
  "dg01b.kn2-s11-geodesic-symmetry.q01": {
    "source": [
      "리만 대칭공간에서 점 \\(p\\)의 측지 대칭은 \\(p\\)를 고정하며 미분은 \\(-\\mathrm{Id}\\)이다.",
      "이는 측지 대칭의 특징이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a Riemannian symmetric space the geodesic symmetry at \\(p\\) fixes \\(p\\) and has differential \\(-\\mathrm{Id}\\).",
      "These are the defining properties of the geodesic symmetry.",
      "True",
      "False"
    ]
  },
  "dg01b.kn2-s11-geodesic-symmetry.q02": {
    "source": [
      "유클리드 직선에서 점 \\(p=5\\)의 측지 대칭이 \\(x=8\\)을 보내는 점은?",
      "대칭은 \\(x\\mapsto 2p-x\\)이므로 2이다."
    ],
    "en": [
      "Where does the geodesic symmetry at \\(p=5\\) send \\(x=8\\) on the Euclidean line?",
      "The symmetry is \\(x\\mapsto 2p-x\\), giving 2."
    ]
  },
  "dg01b.kn2-s11-geodesic-symmetry.q03": {
    "source": [
      "단위구면에서 \\(p\\)의 측지 대칭은 주변 유클리드 공간의 직교변환 \\(x\\mapsto 2\\langle x,p\\rangle p-x\\)의 제한이다.",
      "이 변환은 \\(p\\)를 고정하고 접공간에서 부호를 뒤집는다.",
      "참",
      "거짓"
    ],
    "en": [
      "On a unit sphere the geodesic symmetry at \\(p\\) is the restriction of the ambient orthogonal map \\(x\\mapsto 2\\langle x,p\\rangle p-x\\).",
      "It fixes \\(p\\) and negates its tangent space.",
      "True",
      "False"
    ]
  },
  "dg01b.kn2-s11-symmetric-lie-algebras.q01": {
    "source": [
      "리 대수의 대합 자기동형 \\(\\sigma\\)의 고윳값 \\(+1,-1\\) 공간을 각각 \\(\\mathfrak h,\\mathfrak m\\)이라 한다. \\([\\mathfrak m,\\mathfrak m]\\)은 어디에 포함되는가?",
      "두 음의 고윳값의 곱은 양이므로 괄호는 고정 공간에 속한다.",
      "반드시 \\(\\mathfrak m\\)",
      "어느 쪽에도 포함되지 않음",
      "\\(\\mathfrak h\\)",
      "반드시 영공간"
    ],
    "en": [
      "For an involutive Lie algebra automorphism \\(\\sigma\\), let \\(\\mathfrak h,\\mathfrak m\\) be its \\(+1,-1\\) eigenspaces. Where is \\([\\mathfrak m,\\mathfrak m]\\) contained?",
      "The two negative eigenvalues multiply to positive, so the bracket lies in the fixed space.",
      "Necessarily \\(\\mathfrak m\\)",
      "Contained in neither",
      "\\(\\mathfrak h\\)",
      "Necessarily zero"
    ]
  },
  "dg01b.kn2-s11-symmetric-lie-algebras.q02": {
    "source": [
      "\\(\\mathfrak{so}(5)\\)에서 \\(\\mathrm{diag}(1,1,1,-1,-1)\\)에 의한 켤레작용의 음의 고유공간 차원은?",
      "두 블록 사이의 반대칭 행렬 성분은 \\(3\\cdot2=6\\)개이다."
    ],
    "en": [
      "Find the dimension of the negative eigenspace of conjugation by \\(\\mathrm{diag}(1,1,1,-1,-1)\\) on \\(\\mathfrak{so}(5)\\).",
      "The off-diagonal skew matrix is determined by \\(3\\cdot2=6\\) entries."
    ]
  },
  "dg01b.kn2-s11-symmetric-lie-algebras.q03": {
    "source": [
      "대칭 리 대수 분해에서 \\([\\mathfrak h,\\mathfrak m]\\subseteq\\mathfrak m\\)이다.",
      "자기동형이 괄호를 보존하며 고윳값의 곱은 음이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a symmetric Lie algebra decomposition, \\([\\mathfrak h,\\mathfrak m]\\subseteq\\mathfrak m\\).",
      "The automorphism preserves brackets and the eigenvalue product is negative.",
      "True",
      "False"
    ]
  },
  "dg01b.kn2-s11-parallel-curvature.q01": {
    "source": [
      "리만 대칭공간의 곡률 텐서는 평행하다.",
      "점 대칭의 미분이 음의 항등이므로 홀수 차수 공변 텐서 \\(\\nabla R\\)는 그 점에서 영이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The curvature tensor of a Riemannian symmetric space is parallel.",
      "The point symmetry acts by negative identity, forcing the odd-rank covariant tensor \\(\\nabla R\\) to vanish there.",
      "True",
      "False"
    ]
  },
  "dg01b.kn2-s11-parallel-curvature.q02": {
    "source": [
      "모든 리만 대칭공간은 양의 단면곡률을 갖는다.",
      "유클리드 공간과 쌍곡공간도 대칭공간이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every Riemannian symmetric space has positive sectional curvature.",
      "Euclidean and hyperbolic spaces are also symmetric spaces.",
      "True",
      "False"
    ]
  },
  "dg01b.kn2-s11-parallel-curvature.q03": {
    "source": [
      "단위 2구면 두 개의 곱에서 서로 다른 인자의 단위 접벡터가 생성하는 평면의 단면곡률은? 구면의 곡률을 양으로 정한다.",
      "곱 연결은 인자 사이의 혼합 곡률을 0으로 만든다."
    ],
    "en": [
      "In the product of two unit two-spheres, find the sectional curvature of the plane spanned by unit vectors from different factors, using positive sphere curvature.",
      "The product connection has zero mixed curvature."
    ]
  },
  "dg01b.lee-riem-s10-jacobi-equation.q01": {
    "source": [
      "측지선의 매끄러운 측지선 변분에서 얻은 변분장은 야코비 장이다.",
      "측지선 방정식을 변분 매개변수로 미분하면 야코비 방정식이 된다.",
      "참",
      "거짓"
    ],
    "en": [
      "The variation field of a smooth variation through geodesics is a Jacobi field.",
      "Differentiating the geodesic equation in the variation parameter gives the Jacobi equation.",
      "True",
      "False"
    ]
  },
  "dg01b.lee-riem-s10-jacobi-equation.q02": {
    "source": [
      "평탄한 평면에서 단위속력 측지선을 따라 야코비 장 \\(J=fE\\)가 있고 \\(E\\)는 평행 단위벡터이다. \\(f(0)=2,f'(0)=3\\)이면 \\(f(4)\\)는?",
      "\\(f''=0\\)이므로 \\(f(t)=2+3t\\)이다."
    ],
    "en": [
      "Along a unit-speed geodesic in the flat plane let \\(J=fE\\), with \\(E\\) a parallel unit vector. If \\(f(0)=2,f'(0)=3\\), find \\(f(4)\\).",
      "Since \\(f''=0\\), we have \\(f(t)=2+3t\\)."
    ]
  },
  "dg01b.lee-riem-s10-jacobi-equation.q03": {
    "source": [
      "모든 야코비 장은 측지선의 접벡터에 수직이다.",
      "측지선의 속도장 자체도 야코비 장이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every Jacobi field is perpendicular to the geodesic velocity.",
      "The velocity field itself is a Jacobi field.",
      "True",
      "False"
    ]
  },
  "dg01b.lee-riem-s10-model-fields.q01": {
    "source": [
      "단면곡률 \\(K\\)가 일정한 곡면에서 단위속력 측지선에 수직인 평행 단위장 \\(E\\)에 대해 \\(J=fE\\)의 방정식은? 구면의 곡률을 양으로 둔다.",
      "곡률항은 \\(KJ\\)이므로 스칼라 방정식은 \\(f''+Kf=0\\)이다.",
      "\\(f''+Kf=0\\)",
      "\\(f''-Kf=0\\)",
      "\\(f'+Kf=0\\)",
      "\\(f''+K=0\\)"
    ],
    "en": [
      "On a surface of constant sectional curvature \\(K\\), let \\(E\\) be a parallel unit normal along a unit-speed geodesic. What equation governs \\(J=fE\\), with sphere curvature positive?",
      "The curvature term is \\(KJ\\), giving \\(f''+Kf=0\\).",
      "\\(f''+Kf=0\\)",
      "\\(f''-Kf=0\\)",
      "\\(f'+Kf=0\\)",
      "\\(f''+K=0\\)"
    ]
  },
  "dg01b.lee-riem-s10-model-fields.q02": {
    "source": [
      "단면곡률 \\(-4\\)에서 수직 야코비 장의 스칼라 계수 \\(f\\)가 \\(f(0)=0,f'(0)=1\\)을 만족한다. 단위속력일 때 \\(f(t)\\)는?",
      "\\(f''-4f=0\\)의 초기조건 해는 \\(\\sinh(2t)/2\\)이다.",
      "\\(\\cosh(2t)\\)",
      "\\(2\\sinh(t)\\)",
      "\\(\\sin(2t)/2\\)",
      "\\(\\sinh(2t)/2\\)"
    ],
    "en": [
      "For a normal Jacobi field in sectional curvature \\(-4\\), the scalar coefficient satisfies \\(f(0)=0,f'(0)=1\\). Find \\(f(t)\\) for unit-speed parametrization.",
      "Solving \\(f''-4f=0\\) gives \\(\\sinh(2t)/2\\).",
      "\\(\\cosh(2t)\\)",
      "\\(2\\sinh(t)\\)",
      "\\(\\sin(2t)/2\\)",
      "\\(\\sinh(2t)/2\\)"
    ]
  },
  "dg01b.lee-riem-s10-model-fields.q03": {
    "source": [
      "단면곡률 0인 6차원 다양체의 측지선에서 한 점의 초기값과 공변 초기미분을 자유롭게 택할 때 전체 야코비 장 공간의 차원은?",
      "2계 선형 방정식에서 각각 6차원의 초기자료가 필요하다."
    ],
    "en": [
      "Along a geodesic in a flat six-dimensional manifold, find the dimension of the space of all Jacobi fields with unrestricted initial value and covariant initial derivative.",
      "A second-order linear equation has two independent six-dimensional initial data."
    ]
  },
  "dg01b.lee-riem-s10-exponential-map.q01": {
    "source": [
      "측지선 끝점이 시작점과 켤레라는 것은 양 끝점에서 영인 비영 야코비 장이 존재한다는 뜻이다.",
      "이는 측지선의 켤레점 판정 조건이다.",
      "참",
      "거짓"
    ],
    "en": [
      "An endpoint is conjugate to the starting point along a geodesic exactly when a nonzero Jacobi field vanishes at both endpoints.",
      "This is the Jacobi-field characterization of conjugacy.",
      "True",
      "False"
    ]
  },
  "dg01b.lee-riem-s10-exponential-map.q02": {
    "source": [
      "유클리드 공간에는 양의 거리에서 시작점의 켤레점이 없다.",
      "아핀 함수인 야코비 장이 서로 다른 두 매개변수에서 영이면 항등적으로 영이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Euclidean space has no points conjugate to the start at positive geodesic distance.",
      "An affine Jacobi field vanishing at two distinct parameters is identically zero.",
      "True",
      "False"
    ]
  },
  "dg01b.lee-riem-s10-exponential-map.q03": {
    "source": [
      "곡률 4인 4차원 구면에서 길이 \\(\\pi/2\\)인 단위속력 측지선의 끝점과 시작점에서 모두 영인 야코비 장 공간의 차원은?",
      "수직 방향은 3개이며 모두 첫 켤레거리에서 영이 되고 접선 방향은 제외된다."
    ],
    "en": [
      "On a four-sphere of curvature 4, find the dimension of Jacobi fields vanishing at both ends of a unit-speed geodesic segment of length \\(\\pi/2\\).",
      "All three normal directions vanish at the first conjugate distance, and the tangential direction contributes none."
    ]
  },
  "dg01b.lee-riem-s11-cartan-hadamard.q01": {
    "source": [
      "완비 연결 단일연결 리만 다양체의 단면곡률이 모두 0 이하이면 한 점의 지수사상은 전역 미분동형이다.",
      "카르탕–아다마르 정리를 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "On a complete connected simply connected Riemannian manifold with nonpositive sectional curvature, the exponential map at a point is a global diffeomorphism.",
      "Apply the Cartan–Hadamard theorem.",
      "True",
      "False"
    ]
  },
  "dg01b.lee-riem-s11-cartan-hadamard.q02": {
    "source": [
      "모든 완비 평탄 다양체는 단일연결이다.",
      "평탄 원환면은 완비이지만 기본군이 자명하지 않다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every complete flat manifold is simply connected.",
      "A flat torus is complete but has nontrivial fundamental group.",
      "True",
      "False"
    ]
  },
  "dg01b.lee-riem-s11-cartan-hadamard.q03": {
    "source": [
      "완비 연결 3차원 비양의 단면곡률 다양체의 보편피복은 어떤 다양체와 미분동형인가?",
      "보편피복에 올린 계량은 완비이며 단일연결이므로 카르탕–아다마르 정리를 적용한다.",
      "\\(\\mathbb R^3\\)",
      "\\(S^3\\)",
      "\\(S^2\\times S^1\\)",
      "\\(T^3\\)"
    ],
    "en": [
      "What is the universal cover of a complete connected three-dimensional manifold of nonpositive sectional curvature diffeomorphic to?",
      "The lifted metric is complete and the cover is simply connected, so Cartan–Hadamard applies.",
      "\\(\\mathbb R^3\\)",
      "\\(S^3\\)",
      "\\(S^2\\times S^1\\)",
      "\\(T^3\\)"
    ]
  },
  "dg01b.lee-riem-s11-bonnet-myers.q01": {
    "source": [
      "완비 연결 리만 다양체의 차원이 2 이상이고 리치 곡률에 양의 균일 하한이 있으면 다양체는 콤팩트하다.",
      "보네–마이어스 정리와 호프–리노 정리의 귀결이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A complete connected Riemannian manifold of dimension at least two with a uniform positive Ricci lower bound is compact.",
      "This follows from Bonnet–Myers and Hopf–Rinow.",
      "True",
      "False"
    ]
  },
  "dg01b.lee-riem-s11-bonnet-myers.q02": {
    "source": [
      "완비 연결 5차원 다양체에서 \\(\\mathrm{Ric}\\ge16g\\)이다. 보네–마이어스 정리로 얻는 지름 상한은?",
      "\\(\\mathrm{Ric}\\ge(n-1)kg\\)에서 \\(k=4\\)이므로 상한은 \\(\\pi/2\\)이다.",
      "\\(\\pi/4\\)",
      "\\(\\pi/2\\)",
      "\\(4\\pi\\)",
      "\\(2\\pi\\)"
    ],
    "en": [
      "On a complete connected five-manifold with \\(\\mathrm{Ric}\\ge16g\\), what diameter bound follows from Bonnet–Myers?",
      "In \\(\\mathrm{Ric}\\ge(n-1)kg\\), we have \\(k=4\\), giving \\(\\pi/2\\).",
      "\\(\\pi/4\\)",
      "\\(\\pi/2\\)",
      "\\(4\\pi\\)",
      "\\(2\\pi\\)"
    ]
  },
  "dg01b.lee-riem-s11-bonnet-myers.q03": {
    "source": [
      "완비 연결 4차원 다양체에서 \\(\\mathrm{Ric}\\ge3g\\)이다. 기본군에 대해 반드시 성립하는 것은?",
      "같은 하한을 갖는 보편피복도 콤팩트이므로 피복의 섬유는 유한하다.",
      "항상 자명군이다",
      "항상 비가환군이다",
      "유한군이다",
      "무한 순환군이다"
    ],
    "en": [
      "Let a complete connected four-manifold satisfy \\(\\mathrm{Ric}\\ge3g\\). What must hold for its fundamental group?",
      "The universal cover has the same lower bound and is compact, so the covering fibers are finite.",
      "It is always trivial",
      "It is always nonabelian",
      "It is finite",
      "It is infinite cyclic"
    ]
  },
  "dg01b.lee-riem-s11-space-forms.q01": {
    "source": [
      "완비 연결 단일연결인 일정한 양의 단면곡률 다양체는 같은 차원과 곡률의 표준 구면과 등거리이다.",
      "일정한 단면곡률 공간의 분류 정리이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A complete connected simply connected manifold of constant positive sectional curvature is isometric to the standard sphere of the same dimension and curvature.",
      "This is the classification of constant-curvature spaces.",
      "True",
      "False"
    ]
  },
  "dg01b.lee-riem-s11-space-forms.q02": {
    "source": [
      "단면곡률 25인 완비 단일연결 3차원 공간형의 구면 반지름은?",
      "반지름 \\(r\\)인 구면의 곡률은 \\(1/r^2\\)이다."
    ],
    "en": [
      "Find the sphere radius of a complete simply connected three-dimensional space form of sectional curvature 25.",
      "A sphere of radius \\(r\\) has curvature \\(1/r^2\\)."
    ]
  },
  "dg01b.lee-riem-s11-space-forms.q03": {
    "source": [
      "같은 차원과 같은 일정한 단면곡률을 갖는 완비 연결 다양체는 단일연결 가정 없이도 항상 서로 등거리이다.",
      "단위 3구면과 실사영 3공간은 국소적으로 같은 곡률을 가지나 기본군이 다르다.",
      "참",
      "거짓"
    ],
    "en": [
      "Complete connected manifolds of the same dimension and constant sectional curvature are always isometric without assuming simple connectivity.",
      "The unit three-sphere and real projective three-space have the same local curvature but different fundamental groups.",
      "True",
      "False"
    ]
  },
  "dg01b.oneill-s2-orthonormal-frames.q01": {
    "source": [
      "유클리드 3공간에서 \\(u=(2,1,2)\\)의 노름은?",
      "노름 제곱은 \\(4+1+4=9\\)이다."
    ],
    "en": [
      "Find the Euclidean norm of \\(u=(2,1,2)\\) in three-space.",
      "Its squared norm is \\(4+1+4=9\\)."
    ]
  },
  "dg01b.oneill-s2-orthonormal-frames.q02": {
    "source": [
      "표준 오른손 방향의 3공간에서 \\(u=(1,2,0),v=(0,0,3)\\)의 벡터곱 \\(u\\times v\\)를 정수 벡터로 구하라.",
      "성분별 행렬식을 계산하면 \\((6,-3,0)\\)이다."
    ],
    "en": [
      "In standard right-handed three-space, compute the cross product \\(u\\times v\\) for \\(u=(1,2,0),v=(0,0,3)\\), as an integer vector.",
      "The component determinants give \\((6,-3,0)\\)."
    ]
  },
  "dg01b.oneill-s2-orthonormal-frames.q03": {
    "source": [
      "정규직교 틀의 모든 벡터를 음으로 바꾸어도 3차원에서 방향은 그대로이다.",
      "변환 행렬의 행렬식은 \\((-1)^3=-1\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Negating every vector of an orthonormal frame preserves orientation in three dimensions.",
      "The transformation determinant is \\((-1)^3=-1\\).",
      "True",
      "False"
    ]
  },
  "dg01b.oneill-s2-frenet-frames.q01": {
    "source": [
      "단위속력 곡선의 곡률을 \\(\\kappa=\\lVert T'\\rVert\\)로 정의하면 음수가 될 수 없다.",
      "노름은 항상 음이 아닌 실수이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a unit-speed curve, curvature defined as \\(\\kappa=\\lVert T'\\rVert\\) cannot be negative.",
      "A norm is always nonnegative.",
      "True",
      "False"
    ]
  },
  "dg01b.oneill-s2-frenet-frames.q02": {
    "source": [
      "반지름 6인 유클리드 원의 곡률은? 부호 없는 곡률을 사용한다.",
      "원에서 곡률은 반지름의 역수이다."
    ],
    "en": [
      "Find the unsigned curvature of a Euclidean circle of radius six.",
      "The curvature of a circle is the reciprocal of its radius."
    ]
  },
  "dg01b.oneill-s2-frenet-frames.q03": {
    "source": [
      "곡선 \\(\\gamma(t)=(3\\cos t,3\\sin t,4t)\\)의 부호 없는 곡률은?",
      "속력은 5, 가속도 노름은 3이며 서로 수직이므로 \\(\\kappa=3/25\\)이다."
    ],
    "en": [
      "Find the unsigned curvature of \\(\\gamma(t)=(3\\cos t,3\\sin t,4t)\\).",
      "The speed is five and the acceleration norm is three; they are perpendicular, giving \\(\\kappa=3/25\\)."
    ]
  },
  "dg01b.oneill-s2-connection-forms.q01": {
    "source": [
      "정규직교 틀 \\(E_i\\)에서 연결 계수 \\(\\omega_{ij}(X)=\\langle D_X E_i,E_j\\rangle\\)는 \\(\\omega_{ij}=-\\omega_{ji}\\)를 만족한다.",
      "내적 \\(\\langle E_i,E_j\\rangle\\)가 상수이므로 미분이 영이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For an orthonormal frame \\(E_i\\), the connection forms \\(\\omega_{ij}(X)=\\langle D_X E_i,E_j\\rangle\\) satisfy \\(\\omega_{ij}=-\\omega_{ji}\\).",
      "Differentiate the constant inner products \\(\\langle E_i,E_j\\rangle\\).",
      "True",
      "False"
    ]
  },
  "dg01b.oneill-s2-connection-forms.q02": {
    "source": [
      "3차원 정규직교 틀의 반대칭 연결 형식 행렬에서 독립적인 비대각 성분의 개수는?",
      "상삼각 성분은 \\(3\\cdot2/2=3\\)개이다."
    ],
    "en": [
      "How many independent off-diagonal entries are there in the skew-symmetric connection-form matrix of a three-dimensional orthonormal frame?",
      "There are \\(3\\cdot2/2=3\\) upper-triangular entries."
    ]
  },
  "dg01b.oneill-s2-connection-forms.q03": {
    "source": [
      "유클리드 3공간에서 \\(E_1=(\\cos(4x),\\sin(4x),0),E_2=(-\\sin(4x),\\cos(4x),0)\\)이다. \\(\\omega_{12}(\\partial_x)=\\langle D_{\\partial_x}E_1,E_2\\rangle\\)는?",
      "\\(D_{\\partial_x}E_1=4E_2\\)이다."
    ],
    "en": [
      "In Euclidean three-space take \\(E_1=(\\cos(4x),\\sin(4x),0),E_2=(-\\sin(4x),\\cos(4x),0)\\). Find \\(\\omega_{12}(\\partial_x)=\\langle D_{\\partial_x}E_1,E_2\\rangle\\).",
      "We have \\(D_{\\partial_x}E_1=4E_2\\)."
    ]
  },
  "dg01b.oneill-s3-euclidean-isometries.q01": {
    "source": [
      "유클리드 공간의 평행이동은 두 점 사이의 거리를 보존한다.",
      "두 점의 차벡터가 변하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "A translation of Euclidean space preserves the distance between two points.",
      "Their difference vector is unchanged.",
      "True",
      "False"
    ]
  },
  "dg01b.oneill-s3-euclidean-isometries.q02": {
    "source": [
      "유클리드 평면에서 직선 \\(x=3\\)에 대한 반사가 점 \\((7,-2)\\)를 보내는 점을 구하라.",
      "반사는 \\((x,y)\\mapsto(6-x,y)\\)이다."
    ],
    "en": [
      "Find the image of \\((7,-2)\\) under reflection in the line \\(x=3\\) in the Euclidean plane.",
      "The reflection is \\((x,y)\\mapsto(6-x,y)\\)."
    ]
  },
  "dg01b.oneill-s3-euclidean-isometries.q03": {
    "source": [
      "유클리드 등거리변환은 언제나 원점을 고정한다.",
      "영이 아닌 벡터만큼의 평행이동은 원점을 고정하지 않는다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every Euclidean isometry fixes the origin.",
      "A translation by a nonzero vector does not fix the origin.",
      "True",
      "False"
    ]
  },
  "dg01b.oneill-s3-orientation.q01": {
    "source": [
      "표준 방향의 유클리드 3공간에서 직교변환이 방향을 보존할 필요충분조건은?",
      "직교행렬의 행렬식은 양 또는 음의 1이고 양의 경우에만 방향을 보존한다.",
      "대각합이 0이다",
      "모든 성분이 양수이다",
      "행렬식이 -1이다",
      "행렬식이 1이다"
    ],
    "en": [
      "When does an orthogonal transformation of standard oriented Euclidean three-space preserve orientation?",
      "An orthogonal matrix has determinant plus or minus one, and only the positive case preserves orientation.",
      "Its trace is zero",
      "All entries are positive",
      "Its determinant is -1",
      "Its determinant is 1"
    ]
  },
  "dg01b.oneill-s3-orientation.q02": {
    "source": [
      "\\(f(x,y,z)=(-x,y,-z+2)\\)의 미분 행렬식은?",
      "선형 부분의 행렬식은 \\((-1)\\cdot1\\cdot(-1)=1\\)이다."
    ],
    "en": [
      "Find the determinant of the differential of \\(f(x,y,z)=(-x,y,-z+2)\\).",
      "The determinant of the linear part is \\((-1)\\cdot1\\cdot(-1)=1\\)."
    ]
  },
  "dg01b.oneill-s3-orientation.q03": {
    "source": [
      "평면에서 원점 중심 반시계 90도 회전 후 \\((2,1)\\)만큼 평행이동한다. 점 \\((3,-4)\\)의 최종 좌표는?",
      "회전 결과는 \\((4,3)\\)이며 평행이동 후 \\((6,4)\\)이다."
    ],
    "en": [
      "Rotate counterclockwise by 90 degrees about the origin, then translate by \\((2,1)\\). Find the final coordinates of \\((3,-4)\\).",
      "Rotation gives \\((4,3)\\), then translation gives \\((6,4)\\)."
    ]
  },
  "dg01b.oneill-s3-congruence-curves.q01": {
    "source": [
      "유클리드 등거리변환은 곡선의 호길이를 보존한다.",
      "미분이 각 접벡터의 노름을 보존한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Euclidean isometries preserve arc length of curves.",
      "Their differentials preserve tangent-vector norms.",
      "True",
      "False"
    ]
  },
  "dg01b.oneill-s3-congruence-curves.q02": {
    "source": [
      "길이가 같은 모든 정칙 곡선 구간은 유클리드 등거리변환으로 합동이다.",
      "같은 길이의 직선 구간과 원호는 곡률이 서로 다르다.",
      "참",
      "거짓"
    ],
    "en": [
      "All regular curve segments of equal length are congruent under Euclidean isometries.",
      "A straight segment and a circular arc of equal length have different curvature.",
      "True",
      "False"
    ]
  },
  "dg01b.oneill-s3-congruence-curves.q03": {
    "source": [
      "오른손 프레네 틀로 비틀림을 \\(B'=-\\tau N\\)으로 정의한다. 방향을 뒤집는 유클리드 등거리변환을 적용하면 부호 있는 비틀림은 반대가 된다.",
      "벡터곱으로 정한 종법선은 방향을 뒤집는 직교변환에서 추가 음의 부호를 얻는다.",
      "참",
      "거짓"
    ],
    "en": [
      "Define signed torsion by \\(B'=-\\tau N\\) using a right-handed Frenet frame. Applying an orientation-reversing Euclidean isometry negates signed torsion.",
      "The binormal defined by the cross product acquires an extra minus sign under an orientation-reversing orthogonal map.",
      "True",
      "False"
    ]
  },
  "dg01b.oneill-s4-surface-patches.q01": {
    "source": [
      "정칙 곡면 매개화의 두 편미분 벡터는 각 점에서 선형독립이다.",
      "정칙성은 미분의 계수가 2라는 뜻이다.",
      "참",
      "거짓"
    ],
    "en": [
      "The two partial derivative vectors of a regular surface parametrization are linearly independent at each point.",
      "Regularity means the differential has rank two.",
      "True",
      "False"
    ]
  },
  "dg01b.oneill-s4-surface-patches.q02": {
    "source": [
      "곡면 패치 \\(r(u,v)=(u,v,2u+3v)\\)에서 표준 오른손 벡터곱 \\(r_u\\times r_v\\)를 구하라.",
      "\\(r_u=(1,0,2),r_v=(0,1,3)\\)이므로 벡터곱은 \\((-2,-3,1)\\)이다."
    ],
    "en": [
      "For the surface patch \\(r(u,v)=(u,v,2u+3v)\\), compute the standard right-handed cross product \\(r_u\\times r_v\\).",
      "The tangent vectors are \\((1,0,2)\\) and \\((0,1,3)\\), giving \\((-2,-3,1)\\)."
    ]
  },
  "dg01b.oneill-s4-surface-patches.q03": {
    "source": [
      "매끄러운 사상 \\(r(u,v)=(u^2,v,0)\\)은 모든 \\((u,v)\\)에서 정칙 곡면 패치이다.",
      "\\(u=0\\)에서 \\(r_u=0\\)이므로 계수가 2보다 작다.",
      "참",
      "거짓"
    ],
    "en": [
      "The smooth map \\(r(u,v)=(u^2,v,0)\\) is a regular surface patch at every \\((u,v)\\).",
      "At \\(u=0\\), the vector \\(r_u\\) vanishes, so the rank is less than two.",
      "True",
      "False"
    ]
  },
  "dg01b.oneill-s4-surface-differentials.q01": {
    "source": [
      "곡면 좌표에서 \\(f(u,v)=u^2+2v\\)이다. \\((u,v)=(3,1)\\)에서 \\(df(\\partial_u)\\)의 값은?",
      "\\(\\partial_u f=2u\\)이다."
    ],
    "en": [
      "In surface coordinates let \\(f(u,v)=u^2+2v\\). Find \\(df(\\partial_u)\\) at \\((3,1)\\).",
      "The partial derivative is \\(2u\\)."
    ]
  },
  "dg01b.oneill-s4-surface-differentials.q02": {
    "source": [
      "좌표 1형식 \\(\\alpha=u^2dv+3vdu\\)에 대해 \\((u,v)=(4,2)\\)에서 \\(d\\alpha\\)의 \\(du\\wedge dv\\) 계수는?",
      "\\(d\\alpha=(2u-3)du\\wedge dv\\)이다."
    ],
    "en": [
      "For \\(\\alpha=u^2dv+3vdu\\), find the coefficient of \\(du\\wedge dv\\) in \\(d\\alpha\\) at \\((4,2)\\).",
      "We have \\(d\\alpha=(2u-3)du\\wedge dv\\)."
    ]
  },
  "dg01b.oneill-s4-surface-differentials.q03": {
    "source": [
      "곡면 좌표에서 \\(X=2\\partial_u-\\partial_v\\), \\(Y=\\partial_u+3\\partial_v\\)이다. \\((du\\wedge dv)(X,Y)\\)는?",
      "교대형식의 값은 \\(2\\cdot3-(-1)\\cdot1=7\\)이다."
    ],
    "en": [
      "In surface coordinates let \\(X=2\\partial_u-\\partial_v\\) and \\(Y=\\partial_u+3\\partial_v\\). Evaluate \\((du\\wedge dv)(X,Y)\\).",
      "The alternating form gives \\(2\\cdot3-(-1)\\cdot1=7\\)."
    ]
  },
  "dg01b.oneill-s4-integration.q01": {
    "source": [
      "곡면의 향을 뒤집으면 같은 2형식의 적분 부호가 바뀐다.",
      "향이 있는 적분의 정의에 의해 부호가 반전된다.",
      "참",
      "거짓"
    ],
    "en": [
      "Reversing the orientation of a surface negates the integral of the same two-form.",
      "This follows from the definition of oriented integration.",
      "True",
      "False"
    ]
  },
  "dg01b.oneill-s4-integration.q02": {
    "source": [
      "\\(du\\wedge dv\\) 방향의 직사각형 \\(0\\le u\\le2,0\\le v\\le3\\)에서 \\(2u\\,du\\wedge dv\\)의 적분은?",
      "\\(\\int_0^2 2u\\,du=4\\)이고 \\(v\\) 구간 길이는 3이다."
    ],
    "en": [
      "Integrate \\(2u\\,du\\wedge dv\\) over \\(0\\le u\\le2,0\\le v\\le3\\) with orientation \\(du\\wedge dv\\).",
      "The integral in \\(u\\) is 4 and the interval in \\(v\\) has length 3."
    ]
  },
  "dg01b.oneill-s4-integration.q03": {
    "source": [
      "표준 \\(du\\wedge dv\\) 방향의 단위 정사각형에서 양의 경계 방향으로 \\(\\alpha=3u\\,dv-2v\\,du\\)를 적분한 값은?",
      "스토크스 정리에 의해 \\(d\\alpha=5du\\wedge dv\\)의 면적 적분과 같다."
    ],
    "en": [
      "On the unit square with orientation \\(du\\wedge dv\\), integrate \\(\\alpha=3u\\,dv-2v\\,du\\) along the positively oriented boundary.",
      "By Stokes' theorem this equals the area integral of \\(d\\alpha=5du\\wedge dv\\)."
    ]
  },
  "dg01b.petersen-s4-space-form-curvature.q01": {
    "source": [
      "반지름 4인 표준 구면의 단면곡률은? 단위구면의 곡률을 +1로 둔다.",
      "구면의 단면곡률은 반지름 제곱의 역수이다."
    ],
    "en": [
      "Find the sectional curvature of the standard sphere of radius four, with the unit sphere having curvature +1.",
      "Sphere curvature is the reciprocal of the squared radius."
    ]
  },
  "dg01b.petersen-s4-space-form-curvature.q02": {
    "source": [
      "단면곡률 \\(-2\\)인 5차원 공간형의 스칼라 곡률은?",
      "스칼라 곡률은 \\(n(n-1)K=5\\cdot4\\cdot(-2)\\)이다."
    ],
    "en": [
      "Find the scalar curvature of a five-dimensional space form of sectional curvature \\(-2\\).",
      "Scalar curvature is \\(n(n-1)K=5\\cdot4\\cdot(-2)\\)."
    ]
  },
  "dg01b.petersen-s4-space-form-curvature.q03": {
    "source": [
      "단면곡률 3인 4차원 공간형에서 \\(\\mathrm{Ric}=\\lambda g\\)의 \\(\\lambda\\)는?",
      "\\(\\lambda=(4-1)\\cdot3=9\\)이다."
    ],
    "en": [
      "In a four-dimensional space form of sectional curvature 3, find \\(\\lambda\\) in \\(\\mathrm{Ric}=\\lambda g\\).",
      "We have \\(\\lambda=(4-1)\\cdot3=9\\)."
    ]
  },
  "dg01b.petersen-s4-warped-products.q01": {
    "source": [
      "곱 계량 \\(dt^2+g_N\\)은 뒤틀림 함수가 1인 뒤틀린 곱 계량이다.",
      "일반 형식 \\(dt^2+f(t)^2g_N\\)에 \\(f=1\\)을 대입한다.",
      "참",
      "거짓"
    ],
    "en": [
      "The product metric \\(dt^2+g_N\\) is a warped product metric with warping function one.",
      "Substitute \\(f=1\\) into \\(dt^2+f(t)^2g_N\\).",
      "True",
      "False"
    ]
  },
  "dg01b.petersen-s4-warped-products.q02": {
    "source": [
      "계량 \\(dt^2+e^{6t}dx^2\\)의 가우스 곡률은? 표준 구면의 곡률은 양수로 둔다.",
      "뒤틀림 함수 \\(f=e^{3t}\\)에 대해 \\(K=-f''/f=-9\\)이다."
    ],
    "en": [
      "Find the Gaussian curvature of \\(dt^2+e^{6t}dx^2\\), using positive curvature for the standard sphere.",
      "For the warping function \\(f=e^{3t}\\), we get \\(K=-f''/f=-9\\)."
    ]
  },
  "dg01b.petersen-s4-warped-products.q03": {
    "source": [
      "\\(t>0\\)에서 계량 \\(dt^2+t^2g_{S^2}\\)을 생각하자. 단위구면 계량 \\(g_{S^2}\\) 대신 \\(4g_{S^2}\\)를 쓰면 \\(t=2\\)에서 섬유에 접하는 평면의 단면곡률은? 구면 곡률은 양이다.",
      "섬유 계량의 곡률은 \\(1/4\\)이고 \\(f=t\\)이므로 \\((1/4-(f')^2)/f^2=-3/16\\)이다."
    ],
    "en": [
      "For \\(t>0\\), replace the unit-sphere fiber metric in \\(dt^2+t^2g_{S^2}\\) by \\(4g_{S^2}\\). Find the sectional curvature at \\(t=2\\) of a plane tangent to the fiber, with sphere curvature positive.",
      "The fiber curvature is \\(1/4\\) and \\(f=t\\), giving \\((1/4-(f')^2)/f^2=-3/16\\)."
    ]
  },
  "dg01b.petersen-s4-lie-group-metrics.q01": {
    "source": [
      "가환 리 군의 양쪽 불변 리만 계량은 평탄하다.",
      "리 대수의 괄호가 영이므로 양쪽 불변 계량의 곡률도 영이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A bi-invariant Riemannian metric on an abelian Lie group is flat.",
      "The Lie algebra bracket vanishes, so the bi-invariant metric has zero curvature.",
      "True",
      "False"
    ]
  },
  "dg01b.petersen-s4-lie-group-metrics.q02": {
    "source": [
      "양쪽 불변 리만 계량에서 왼쪽 불변 벡터장에 대한 레비치비타 연결은 \\(\\nabla_XY=[X,Y]/2\\)이다.",
      "코쥘 공식과 내적의 수반 불변성을 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a bi-invariant Riemannian metric and left-invariant vector fields, the Levi-Civita connection is \\(\\nabla_XY=[X,Y]/2\\).",
      "Apply the Koszul formula and adjoint invariance of the inner product.",
      "True",
      "False"
    ]
  },
  "dg01b.petersen-s4-lie-group-metrics.q03": {
    "source": [
      "양쪽 불변 계량을 갖는 리 군에서 정규직교 왼쪽 불변 벡터장 \\(X,Y\\)가 \\(\\lVert[X,Y]\\rVert=6\\)을 만족한다. 단위구면을 양의 곡률로 정할 때 이 평면의 단면곡률은?",
      "양쪽 불변 계량의 단면곡률은 \\(\\lVert[X,Y]\\rVert^2/4\\)이다."
    ],
    "en": [
      "For a bi-invariant metric, orthonormal left-invariant fields \\(X,Y\\) satisfy \\(\\lVert[X,Y]\\rVert=6\\). Find the sectional curvature of their plane, taking unit-sphere curvature as positive.",
      "The sectional curvature is \\(\\lVert[X,Y]\\rVert^2/4\\)."
    ]
  },
  "dg01b.petersen-s6-hessian-comparison.q01": {
    "source": [
      "유클리드 공간에서 원점까지의 거리 \\(r\\)에 대해 \\(r=5\\)인 점의 단위 방사수직 벡터 \\(X\\)에서 \\(\\mathrm{Hess}\\,r(X,X)\\)는?",
      "유클리드 거리의 방사수직 헤시안은 \\(1/r\\)이다."
    ],
    "en": [
      "For Euclidean distance \\(r\\) from the origin, evaluate \\(\\mathrm{Hess}\\,r(X,X)\\) at \\(r=5\\) for a unit vector \\(X\\) perpendicular to the radial direction.",
      "The Euclidean radial-transverse Hessian is \\(1/r\\)."
    ]
  },
  "dg01b.petersen-s6-hessian-comparison.q02": {
    "source": [
      "완비 단일연결 비양의 단면곡률 다양체에서 원점이 아닌 곳의 거리 함수는 방사수직 단위벡터에서 헤시안이 \\(1/r\\) 이상이다.",
      "절단점이 없으며 유클리드 모형에 대한 헤시안 비교를 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "On a complete simply connected manifold of nonpositive sectional curvature, the distance Hessian away from the base point is at least \\(1/r\\) on unit radial-transverse vectors.",
      "There is no cut locus, and Hessian comparison with the Euclidean model applies.",
      "True",
      "False"
    ]
  },
  "dg01b.petersen-s6-hessian-comparison.q03": {
    "source": [
      "단위구면에서 한 점까지의 거리가 \\(\\pi/2\\)인 곳에서 거리 함수의 방사수직 단위벡터에 대한 헤시안은?",
      "구면 모형에서 방사수직 헤시안은 \\(\\cot r\\)이다."
    ],
    "en": [
      "On a unit sphere, evaluate the distance Hessian on a radial-transverse unit vector at distance \\(\\pi/2\\) from the base point.",
      "For the sphere model the transverse Hessian is \\(\\cot r\\)."
    ]
  },
  "dg01b.petersen-s6-jacobi-comparison.q01": {
    "source": [
      "단면곡률 0인 모형에서 초기조건 \\(f(0)=0,f'(0)=1\\)인 수직 야코비 계수는 \\(f(t)=t\\)이다.",
      "평탄 모형의 방정식은 \\(f''=0\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In the zero-curvature model, the normal Jacobi coefficient with \\(f(0)=0,f'(0)=1\\) is \\(f(t)=t\\).",
      "The flat model equation is \\(f''=0\\).",
      "True",
      "False"
    ]
  },
  "dg01b.petersen-s6-jacobi-comparison.q02": {
    "source": [
      "단면곡률 \\(-1\\)인 모형과 0인 모형에서 초기조건이 같은 단위속력 수직 야코비 장의 계수를 각각 \\(\\sinh t,t\\)라 한다. \\(t>0\\)에서 어느 쪽이 더 큰가?",
      "\\(\\cosh t>1\\)이므로 \\(\\sinh t-t\\)는 양수이다.",
      "항상 같다",
      "양쪽 모두 0이다",
      "곡률 0 모형",
      "곡률 -1 모형"
    ],
    "en": [
      "For the curvature \\(-1\\) and zero-curvature models, normal Jacobi coefficients with matching initial conditions are \\(\\sinh t\\) and \\(t\\). Which is larger for \\(t>0\\)?",
      "Since \\(\\cosh t>1\\), the difference \\(\\sinh t-t\\) is positive.",
      "Always equal",
      "Both are zero",
      "Zero-curvature model",
      "Curvature -1 model"
    ]
  },
  "dg01b.petersen-s6-jacobi-comparison.q03": {
    "source": [
      "단면곡률이 0 이하인 완비 단일연결 다양체에서 방사 측지선에 수직인 야코비 장 \\(J\\)가 \\(J(0)=0\\)이면 \\(\\lVert J(t)\\rVert\\ge t\\lVert D_tJ(0)\\rVert\\)이다. 여기서 \\(t\\ge0\\)이고 측지선은 단위속력이다.",
      "라우흐 비교에서 유클리드 모형은 같은 초기미분을 갖고 노름이 선형으로 증가한다.",
      "참",
      "거짓"
    ],
    "en": [
      "On a complete simply connected manifold of nonpositive sectional curvature, a normal Jacobi field \\(J\\) along a unit-speed radial geodesic with \\(J(0)=0\\) satisfies \\(\\lVert J(t)\\rVert\\ge t\\lVert D_tJ(0)\\rVert\\) for \\(t\\ge0\\).",
      "Rauch comparison with the Euclidean model gives this linear lower bound.",
      "True",
      "False"
    ]
  },
  "dg01b.petersen-s6-positive-curvature-topology.q01": {
    "source": [
      "콤팩트 연결 리만 다양체에서 단면곡률이 모든 점과 평면에서 양이면 양의 균일 하한이 존재한다.",
      "단위 2평면 다발의 콤팩트성과 단면곡률의 연속성을 사용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "On a compact connected Riemannian manifold with positive sectional curvature on every two-plane, a uniform positive lower bound exists.",
      "Use compactness of the bundle of unit two-planes and continuity of sectional curvature.",
      "True",
      "False"
    ]
  },
  "dg01b.petersen-s6-positive-curvature-topology.q02": {
    "source": [
      "싱 정리에 의해 콤팩트 연결 방향가능 짝수차원 양의 단면곡률 리만 다양체는 단일연결이다.",
      "짝수차원 방향가능 경우의 싱 정리이다.",
      "참",
      "거짓"
    ],
    "en": [
      "By Synge's theorem a compact connected orientable even-dimensional Riemannian manifold of positive sectional curvature is simply connected.",
      "This is the orientable even-dimensional case of Synge's theorem.",
      "True",
      "False"
    ]
  },
  "dg01b.petersen-s6-positive-curvature-topology.q03": {
    "source": [
      "콤팩트 연결 방향가능 홀수차원 양의 단면곡률 리만 다양체도 항상 단일연결이다.",
      "표준 실사영 3공간은 방향가능하고 양의 곡률을 가지지만 기본군의 차수가 2이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every compact connected orientable odd-dimensional Riemannian manifold of positive sectional curvature is also simply connected.",
      "Standard real projective three-space is orientable and positively curved but has fundamental group of order two.",
      "True",
      "False"
    ]
  },
  "dg01b.petersen-s9-bochner-formula.q01": {
    "source": [
      "함수에 대한 라플라시안을 \\(\\Delta=\\mathrm{div}\\,\\mathrm{grad}\\)로 정의하면 닫힌 리만 다양체에서 \\(\\int_M\\Delta f=0\\)이다.",
      "발산 정리를 적용하며 경계항이 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "With the function Laplacian \\(\\Delta=\\mathrm{div}\\,\\mathrm{grad}\\), a closed Riemannian manifold satisfies \\(\\int_M\\Delta f=0\\).",
      "The divergence theorem gives no boundary term.",
      "True",
      "False"
    ]
  },
  "dg01b.petersen-s9-bochner-formula.q02": {
    "source": [
      "유클리드 평면에서 \\(f(x,y)=x^2+3y^2\\)이다. \\(\\Delta=\\partial_x^2+\\partial_y^2\\)일 때 \\(\\Delta f\\)는?",
      "두 이계미분은 2와 6이다."
    ],
    "en": [
      "For \\(f(x,y)=x^2+3y^2\\) on the Euclidean plane, evaluate \\(\\Delta f\\) with \\(\\Delta=\\partial_x^2+\\partial_y^2\\).",
      "The two second derivatives are 2 and 6."
    ]
  },
  "dg01b.petersen-s9-bochner-formula.q03": {
    "source": [
      "유클리드 평면에서 \\(f(x,y)=2xy\\)이다. 보흐너 공식에 등장하는 헤시안의 제곱 노름 \\(\\lVert\\mathrm{Hess}\\,f\\rVert^2\\)은? 표준 계량을 쓴다.",
      "두 비대각 성분이 각각 2이고 대각 성분은 0이므로 제곱합은 8이다."
    ],
    "en": [
      "For \\(f(x,y)=2xy\\) on the Euclidean plane, find the squared Hessian norm \\(\\lVert\\mathrm{Hess}\\,f\\rVert^2\\) appearing in Bochner's formula, with the standard metric.",
      "Both off-diagonal entries are 2 and the diagonal entries vanish, so the sum of squares is 8."
    ]
  },
  "dg01b.petersen-s9-harmonic-one-forms.q01": {
    "source": [
      "닫힌 리만 다양체에서 조화 1형식은 닫힌 형식이면서 여닫힌 형식이다.",
      "호지 라플라시안의 이차형식은 외미분과 그 수반의 제곱 노름 합이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A harmonic one-form on a closed Riemannian manifold is closed and coclosed.",
      "The Hodge Laplacian quadratic form is the sum of squared norms of the exterior derivative and its adjoint.",
      "True",
      "False"
    ]
  },
  "dg01b.petersen-s9-harmonic-one-forms.q02": {
    "source": [
      "닫힌 리만 다양체에서 리치 곡률이 음이 아니면 모든 조화 1형식은 평행하다.",
      "보흐너 항등식을 적분하면 공변미분의 제곱 노름과 리치 항의 적분 합이 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "On a closed Riemannian manifold with nonnegative Ricci curvature, every harmonic one-form is parallel.",
      "The integrated Bochner identity gives a zero sum of the nonnegative covariant-derivative and Ricci terms.",
      "True",
      "False"
    ]
  },
  "dg01b.petersen-s9-harmonic-one-forms.q03": {
    "source": [
      "닫힌 연결 방향가능 5차원 리만 다양체에서 리치 곡률이 모든 점에서 양의 정부호이다. 첫 실수 베티 수는?",
      "보흐너 소멸 정리로 조화 1형식이 모두 영이고 호지 정리를 적용한다."
    ],
    "en": [
      "A closed connected orientable five-dimensional Riemannian manifold has positive definite Ricci curvature everywhere. Find its first real Betti number.",
      "Bochner vanishing eliminates harmonic one-forms, and Hodge theory identifies their dimension with the Betti number."
    ]
  },
  "dg01b.petersen-s9-parallel-forms.q01": {
    "source": [
      "레비치비타 연결에 대해 평행인 미분형식은 닫혀 있다.",
      "외미분은 비틀림 없는 공변미분의 교대화이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A differential form parallel for the Levi-Civita connection is closed.",
      "The exterior derivative is the alternation of the torsion-free covariant derivative.",
      "True",
      "False"
    ]
  },
  "dg01b.petersen-s9-parallel-forms.q02": {
    "source": [
      "표준 평탄 4차원 원환면에서 평행 2형식 공간의 실수 차원은?",
      "상수 좌표 2형식의 기저는 \\(\\binom42=6\\)개이다."
    ],
    "en": [
      "Find the real dimension of the parallel two-forms on the standard flat four-torus.",
      "Constant coordinate two-forms give a basis of size \\(\\binom42=6\\)."
    ]
  },
  "dg01b.petersen-s9-parallel-forms.q03": {
    "source": [
      "닫힌 연결 리만 다양체에 \\(\\mathrm{Ric}\\ge0\\)이고 어느 한 점에서 리치 텐서가 양의 정부호이다. 조화 1형식에 대해 무엇이 성립하는가?",
      "보흐너 정리로 평행이고 그 점의 양의 리치 항 때문에 그 점에서 영이며 연결성으로 전역에서 영이다.",
      "반드시 비영인 것이 존재한다",
      "모두 일정한 비영 노름을 갖는다",
      "모두 영이다",
      "차원이 반드시 1이다"
    ],
    "en": [
      "A closed connected Riemannian manifold has \\(\\mathrm{Ric}\\ge0\\), with positive definite Ricci tensor at one point. What follows for harmonic one-forms?",
      "Bochner makes them parallel, and positivity forces them to vanish at that point; connectedness then gives global vanishing.",
      "A nonzero one must exist",
      "All have constant nonzero norm",
      "All vanish",
      "Their space necessarily has dimension one"
    ]
  }
});
