// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "mt31.royden.ch15.q01": {
    "source": [
      "노름공간 \\(X\\)의 약위상은 무엇을 연속으로 만드는 가장 약한 위상인가?",
      "정의에 따라 연속 선형 범함수 전체이다.",
      "모든 노름연속 함수",
      "모든 유계 선형 범함수",
      "모든 대수적 선형 범함수",
      "노름 함수만"
    ],
    "en": [
      "The weak topology on a normed space \\(X\\) is the coarsest topology making which maps continuous?",
      "By definition, these are all bounded linear functionals.",
      "All norm-continuous functions",
      "All bounded linear functionals",
      "All algebraic linear functionals",
      "Only the norm"
    ]
  },
  "mt31.royden.ch15.q02": {
    "source": [
      "\\(\\ell^2\\)의 표준 단위벡터열 \\((e_n)\\)에 대해 옳은 것은?",
      "모든 \\(y\\in\\ell^2\\)에 대해 좌표 \\(y_n\\to0\\)이지만 노름은 1이다.",
      "노름으로 0에 수렴",
      "약수렴하지 않음",
      "약하게 0에 수렴하지만 노름수렴하지 않음",
      "약하게 첫 단위벡터에 수렴"
    ],
    "en": [
      "Which statement holds for the standard unit vectors \\((e_n)\\) in \\(\\ell^2\\)?",
      "Every \\(y\\in\\ell^2\\) has \\(y_n\\to0\\), whereas the norms are 1.",
      "Converges in norm to zero",
      "Does not converge weakly",
      "Converges weakly but not in norm to zero",
      "Converges weakly to the first unit vector"
    ]
  },
  "mt31.royden.ch15.q03": {
    "source": [
      "반사적 바나흐 공간에서 반드시 약콤팩트인 집합은?",
      "반사성과 Banach–Alaoglu 정리에 의해 닫힌 단위공이 약콤팩트이다.",
      "닫힌 단위공",
      "공간 전체",
      "모든 열린 집합",
      "모든 유계 집합"
    ],
    "en": [
      "Which set must be weakly compact in a reflexive Banach space?",
      "Reflexivity and Banach–Alaoglu imply weak compactness of the closed unit ball.",
      "Closed unit ball",
      "Entire space",
      "Every open set",
      "Every bounded set"
    ]
  },
  "mt31.royden.ch15.q04": {
    "source": [
      "\\(\\mathbb R^3\\)에서 \\(x_n=(2+1/n,-3,4-1/n)\\)의 약극한의 좌표 합은? 답은 정수로 입력하라.",
      "좌표 범함수로 극한은 \\((2,-3,4)\\)이며 합은 3이다."
    ],
    "en": [
      "What is the sum of the coordinates of the weak limit of \\(x_n=(2+1/n,-3,4-1/n)\\) in \\(\\mathbb R^3\\)? Enter an integer.",
      "Coordinate functionals give the limit \\((2,-3,4)\\), whose sum is 3."
    ]
  },
  "mt31.royden.ch15.q05": {
    "source": [
      "실수 \\(\\ell^2\\)에서 \\(g=2e_1-e_2+2e_3\\)라 하자. 약위상으로 닫힌 아핀 초평면 \\(\\{x:\\langle x,g\\rangle=6\\}\\) 위에서 \\(\\|x\\|\\)의 최솟값을 구하라. 답은 정수로 입력하라.",
      "Cauchy–Schwarz 부등식과 \\(\\|g\\|=3\\)에서 \\(\\|x\\|\\ge2\\)이다. \\(x=(2/3)g\\)가 하한을 달성한다."
    ],
    "en": [
      "In real \\(\\ell^2\\), set \\(g=2e_1-e_2+2e_3\\). Find the minimum of \\(\\|x\\|\\) over the weakly closed affine hyperplane \\(\\{x:\\langle x,g\\rangle=6\\}\\). Enter an integer.",
      "By Cauchy–Schwarz, \\(6\\le3\\|x\\|\\). Equality is attained at \\(x=(2/3)g\\)."
    ]
  },
  "mt31.royden.ch15.q06": {
    "source": [
      "무한차원 힐베르트 공간의 단위구면의 약폐포는?",
      "닫힌 단위공은 약닫혀 있다. 공 안의 점에 유한 개의 검사 벡터 및 그 점과 직교하는 벡터를 더해 노름을 1로 만들면 모든 기본 약근방이 구면과 만난다.",
      "단위구면",
      "닫힌 단위공",
      "공간 전체",
      "원점만"
    ],
    "en": [
      "What is the weak closure of the unit sphere in an infinite-dimensional Hilbert space?",
      "The closed ball is weakly closed. For any point in it, add a vector orthogonal to the point and the finitely many test vectors, choosing its length to reach norm one. Every basic weak neighborhood therefore meets the sphere.",
      "Unit sphere",
      "Closed unit ball",
      "Entire space",
      "Only the origin"
    ]
  },
  "mt31.royden.ch15.q07": {
    "source": [
      "\\(\\ell^1\\)에서 \\(K=\\{0,e_1,e_2,\\ldots\\}\\)에 대해 옳은 것은?",
      "좌표 범함수는 각 \\(e_n\\)을 고립시키고, 모든 좌표가 1인 \\(\\ell^\\infty\\) 범함수는 0을 고립시킨다. 따라서 K는 무한 이산공간으로 약콤팩트가 아니다.",
      "노름콤팩트",
      "약콤팩트이나 노름콤팩트가 아님",
      "단위벡터열이 약하게 0으로 수렴",
      "유계이지만 약콤팩트가 아님"
    ],
    "en": [
      "In \\(\\ell^1\\), which statement holds for \\(K=\\{0,e_1,e_2,\\ldots\\}\\)?",
      "Coordinate functionals isolate each \\(e_n\\), and the all-ones functional in \\(\\ell^\\infty\\) isolates zero. Thus K is infinite discrete and not weakly compact.",
      "Norm compact",
      "Weakly but not norm compact",
      "The unit vectors converge weakly to zero",
      "Bounded but not weakly compact"
    ]
  },
  "mt31.royden.ch15.q08": {
    "source": [
      "실수 \\(\\ell^2\\)에서 \\(x_n=3e_1-2e_2+4e_n\\), \\(n\\ge3\\)이다. 약폐포 \\(K\\) 위에서 \\(F(x)=\\|x\\|^2-8\\langle x,e_1\\rangle\\)의 최솟값은? 여기서 K는 이 수열의 값들의 약폐포이다. 답은 정수로 입력하라.",
      "약극한 \\(x=3e_1-2e_2\\)를 추가한 집합은 수렴열과 극한으로 이루어져 약콤팩트이고 Hausdorff 성질로 약닫혀 있다. 극한에서 13−24=−11, 각 수열 값에서 29−24=5이다."
    ],
    "en": [
      "In real \\(\\ell^2\\), let \\(x_n=3e_1-2e_2+4e_n\\), \\(n\\ge3\\). Let K be the weak closure of the set of sequence values. Find the minimum of \\(F(x)=\\|x\\|^2-8\\langle x,e_1\\rangle\\) on K. Enter an integer.",
      "The sequence together with its weak limit \\(x=3e_1-2e_2\\) is weakly compact and hence weakly closed in the Hausdorff weak topology. The values are 13−24=−11 at the limit and 29−24=5 at every sequence term."
    ]
  },
  "mt31.royden.ch15.q09": {
    "source": [
      "노름공간에서 볼록집합의 약폐포는 노름폐포와 같다.",
      "Hahn–Banach 분리정리로 노름폐포 밖의 각 점을 연속 선형범함수의 실수부로 노름폐포와 분리한다. 이 실수부는 약연속이므로 그 점은 약폐포 밖에 있다.",
      "참",
      "거짓"
    ],
    "en": [
      "In a normed space, the weak closure of a convex set equals its norm closure.",
      "Hahn–Banach separates each point outside the norm closure from it by the real part of a continuous linear functional. This real part is weakly continuous, so the point also lies outside the weak closure.",
      "True",
      "False"
    ]
  },
  "mt31.royden.ch16.q01": {
    "source": [
      "힐베르트 공간 사이의 유계 선형 연산자의 수반에 대해 항상 성립하는 것은?",
      "수반의 노름은 원래 연산자의 노름과 같다.",
      "\\(T^*=T\\)",
      "\\(T^*T=I\\)",
      "\\(\\|T^*\\|=\\|T\\|\\)",
      "\\(TT^*=0\\)"
    ],
    "en": [
      "Which identity always holds for the adjoint of a bounded linear operator between Hilbert spaces?",
      "The adjoint has the same operator norm as the original operator.",
      "\\(T^*=T\\)",
      "\\(T^*T=I\\)",
      "\\(\\|T^*\\|=\\|T\\|\\)",
      "\\(TT^*=0\\)"
    ]
  },
  "mt31.royden.ch16.q02": {
    "source": [
      "힐베르트 공간 \\(H\\)의 영공간이 아닌 닫힌 진부분공간 \\(M\\) 위로의 직교사영 \\(P\\)의 핵은?",
      "직교분해에서 M 성분이 0인 벡터는 정확히 \\(M^\\perp\\)이다.",
      "\\(M\\)",
      "\\(M^\\perp\\)",
      "\\(H\\)",
      "\\(\\{0\\}\\)"
    ],
    "en": [
      "Let \\(M\\) be a nonzero proper closed subspace of a Hilbert space \\(H\\). What is the kernel of the orthogonal projection \\(P\\) onto \\(M\\)?",
      "In the orthogonal decomposition, the vectors with zero M component are exactly those in \\(M^\\perp\\).",
      "\\(M\\)",
      "\\(M^\\perp\\)",
      "\\(H\\)",
      "\\(\\{0\\}\\)"
    ]
  },
  "mt31.royden.ch16.q03": {
    "source": [
      "\\(\\ell^2\\)에서 오른쪽 이동 \\(Se_n=e_{n+1}\\)의 수반은?",
      "기저 벡터 사이의 내적을 비교하면 왼쪽 이동이다.",
      "\\(S^*e_1=0,\\ S^*e_{n+1}=e_n\\)",
      "\\(S^*=S\\)",
      "\\(S^*=I\\)",
      "\\(S^*=0\\)"
    ],
    "en": [
      "What is the adjoint of the right shift \\(Se_n=e_{n+1}\\) on \\(\\ell^2\\)?",
      "Comparing inner products of basis vectors gives the left shift.",
      "\\(S^*e_1=0,\\ S^*e_{n+1}=e_n\\)",
      "\\(S^*=S\\)",
      "\\(S^*=I\\)",
      "\\(S^*=0\\)"
    ]
  },
  "mt31.royden.ch16.q04": {
    "source": [
      "유클리드 공간 \\(\\mathbb R^2\\)에서 \\(T(x,y)=(-3x,2y)\\)의 연산자 노름은? 답은 정수로 입력하라.",
      "대각 성분 절댓값의 최댓값이며 첫 기저벡터에서 달성된다."
    ],
    "en": [
      "Find the operator norm of \\(T(x,y)=(-3x,2y)\\) on Euclidean \\(\\mathbb R^2\\). Enter an integer.",
      "It is the largest absolute diagonal entry, attained at the first basis vector."
    ]
  },
  "mt31.royden.ch16.q05": {
    "source": [
      "\\(\\mathbb R^2\\)에서 \\(T(x,y)=(x-2y,3x)\\)이다. \\(T^*(1,-2)\\)의 첫 좌표는? 답은 정수로 입력하라.",
      "전치행렬을 적용하면 \\((1-6,-2)=(-5,-2)\\)이다."
    ],
    "en": [
      "On \\(\\mathbb R^2\\), let \\(T(x,y)=(x-2y,3x)\\). Find the first coordinate of \\(T^*(1,-2)\\). Enter an integer.",
      "Applying the transpose gives \\((1-6,-2)=(-5,-2)\\)."
    ]
  },
  "mt31.royden.ch16.q06": {
    "source": [
      "\\(\\ell^2\\)에서 \\(Te_n=e_n/n\\)에 대해 옳은 것은?",
      "유한계수 절단이 연산자 노름으로 T에 수렴하므로 콤팩트이다. 치역은 유한지지 수열을 포함해 조밀하지만 \\((1/n)_n\\)은 치역에 없다. 따라서 닫혀 있지 않다.",
      "전사이며 콤팩트",
      "치역이 닫혀 있고 핵이 비자명",
      "콤팩트이고 치역은 조밀하지만 닫혀 있지 않음",
      "유계 역연산자가 존재"
    ],
    "en": [
      "Which statement holds for \\(Te_n=e_n/n\\) on \\(\\ell^2\\)?",
      "Finite-rank truncations converge to T in operator norm, so T is compact. Its range contains all finitely supported sequences and is dense, but excludes \\((1/n)_n\\), so it is not closed.",
      "Surjective and compact",
      "Closed range and nontrivial kernel",
      "Compact with dense nonclosed range",
      "Has a bounded inverse"
    ]
  },
  "mt31.royden.ch16.q07": {
    "source": [
      "유계 연산자 \\(T:H\\to H\\)가 \\(T^*T=I\\)를 만족한다. 반드시 성립하는 것은?",
      "T는 등거리이므로 치역은 완비이고 닫혀 있다. 오른쪽 이동은 전사성, 자기수반성, \\(TT^*=I\\)의 반례이다.",
      "전사이다",
      "자기수반이다",
      "\\(TT^*=I\\)",
      "치역이 닫혀 있다"
    ],
    "en": [
      "A bounded operator \\(T:H\\to H\\) satisfies \\(T^*T=I\\). What must hold?",
      "T is an isometry, so its range is complete and closed. The right shift disproves surjectivity, self-adjointness, and \\(TT^*=I\\).",
      "Surjective",
      "Self-adjoint",
      "\\(TT^*=I\\)",
      "Has closed range"
    ]
  },
  "mt31.royden.ch16.q08": {
    "source": [
      "실수 \\(\\mathbb R^3\\)에서 \\(u=(1,2,2)\\), \\(v=(2,-1,2)\\), \\(Tx=\\langle x,u\\rangle v\\)이다. \\(T^*T\\)의 유일한 양의 고윳값에서 \\(T\\)의 유일한 0 아닌 고윳값을 뺀 값은? 답은 정수로 입력하라.",
      "\\(T^*Tx=\\|v\\|^2\\langle x,u\\rangle u\\)이므로 양의 고윳값은 9·9=81이다. T의 비영 고윳값은 \\(\\langle v,u\\rangle=4\\)이므로 77이다."
    ],
    "en": [
      "In real \\(\\mathbb R^3\\), let \\(u=(1,2,2)\\), \\(v=(2,-1,2)\\), and \\(Tx=\\langle x,u\\rangle v\\). Subtract the unique nonzero eigenvalue of T from the unique positive eigenvalue of \\(T^*T\\). Enter an integer.",
      "Since \\(T^*Tx=\\|v\\|^2\\langle x,u\\rangle u\\), its positive eigenvalue is 9·9=81. The nonzero eigenvalue of T is \\(\\langle v,u\\rangle=4\\), giving 77."
    ]
  },
  "mt31.royden.ch16.q09": {
    "source": [
      "유계 자기수반 연산자 \\(T\\)의 치역이 닫혀 있으면, 그 치역으로의 직교사영의 핵은 \\(\\ker T\\)이다.",
      "그 직교사영의 핵은 \\((\\operatorname{ran}T)^\\perp=\\ker T^*\\)이고, 자기수반성으로 \\(\\ker T^*=\\ker T\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a bounded self-adjoint operator \\(T\\) has closed range, the orthogonal projection onto its range has kernel \\(\\ker T\\).",
      "The kernel of that projection is \\((\\operatorname{ran}T)^\\perp=\\ker T^*\\), which equals \\(\\ker T\\) by self-adjointness.",
      "True",
      "False"
    ]
  }
});
