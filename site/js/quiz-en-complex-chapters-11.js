// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "c11.cartan.ch05.q01": {
    "source": [
      "정칙함수열 \\(f_n\\)이 단위원판에서 \\(|f_n(z)|\\le 3\\)을 만족한다. 모든 \\(f_n\\)에 대해 반드시 성립하는 것은?",
      "반지름 \\(r<1\\)인 원에서 Cauchy 추정으로 \\(|f_n^\\prime(0)|\\le 3/r\\)이다. \\(r\\to1^-\\)로 보내면 된다. \\(f_n(z)=3z\\)인 경우 등호가 성립한다.",
      "\\(|f_n^\\prime(0)|>3\\)",
      "\\(|f_n^\\prime(0)|\\le 3\\)",
      "\\(|f_n^\\prime(0)|\\le 1\\)",
      "\\(f_n^\\prime(0)=0\\)"
    ],
    "en": [
      "Holomorphic functions \\(f_n\\) on the unit disk satisfy \\(|f_n(z)|\\le 3\\). Which statement must hold for every \\(f_n\\)?",
      "Cauchy’s estimate on the circle of radius \\(r<1\\) gives \\(|f_n^\\prime(0)|\\le 3/r\\). Let \\(r\\to1^-\\). The functions \\(f_n(z)=3z\\) give equality.",
      "\\(|f_n^\\prime(0)|>3\\)",
      "\\(|f_n^\\prime(0)|\\le 3\\)",
      "\\(|f_n^\\prime(0)|\\le 1\\)",
      "\\(f_n^\\prime(0)=0\\)"
    ]
  },
  "c11.cartan.ch05.q02": {
    "source": [
      "복소평면에서 \\(f_n(z)=e^{z/n}\\)의 극한은?",
      "콤팩트 집합에서 \\(z/n\\)은 균등하게 0으로 수렴한다.",
      "\\(0\\)",
      "\\(z\\)",
      "\\(1\\)",
      "\\(e^z\\)"
    ],
    "en": [
      "What is the limit of \\(f_n(z)=e^{z/n}\\) on the complex plane?",
      "On compact sets, \\(z/n\\) converges uniformly to zero.",
      "\\(0\\)",
      "\\(z\\)",
      "\\(1\\)",
      "\\(e^z\\)"
    ]
  },
  "c11.cartan.ch05.q03": {
    "source": [
      "\\(S_n(z)=\\sum_{k=0}^{n}z^k\\)라 하자. \\(\\lim_{n\\to\\infty}S_n(1/2)\\)의 값을 정수로 입력하라.",
      "\\(S_n(1/2)=2(1-2^{-(n+1)})\\)이므로 극한은 2이다."
    ],
    "en": [
      "Let \\(S_n(z)=\\sum_{k=0}^{n}z^k\\). Enter \\(\\lim_{n\\to\\infty} S_n(1/2)\\) as an integer.",
      "The geometric sum is \\(S_n(1/2)=2(1-2^{-(n+1)})\\), which tends to 2."
    ]
  },
  "c11.cartan.ch05.q04": {
    "source": [
      "단위원판에서 무한곱 \\(\\prod_{n=1}^\\infty(1+z/2^n)\\)에 대해 옳은 것은?",
      "편차의 절댓값 합이 콤팩트 집합에서 균등수렴하고 모든 인자가 영이 아니므로 극한은 정칙이며 영점이 없다.",
      "정칙이며 영점이 없는 극한으로 국소 균등수렴한다.",
      "항등적으로 0으로 수렴한다.",
      "원점에서 발산한다.",
      "원판 내부에 극점이 생긴다."
    ],
    "en": [
      "Which statement holds for \\(\\prod_{n=1}^\\infty(1+z/2^n)\\) on the unit disk?",
      "The absolute deviations are locally uniformly summable and every factor is nonzero, so the limit is holomorphic and zero-free.",
      "Converges locally uniformly to a zero-free holomorphic limit.",
      "Converges identically to zero.",
      "Diverges at zero.",
      "Develops a pole inside the disk."
    ]
  },
  "c11.cartan.ch05.q05": {
    "source": [
      "단위원판에서 \\(f_n(z)=1/n\\)은 모두 영점이 없지만 극한은 항등적으로 0이다. 이는 Hurwitz 정리와 모순되지 않는다.",
      "Hurwitz 정리는 항등적으로 0인 극한을 허용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "On the unit disk, every \\(f_n(z)=1/n\\) is zero-free, but the limit is identically zero. This does not contradict Hurwitz’s theorem.",
      "Hurwitz’s theorem allows the identically zero limit.",
      "True",
      "False"
    ]
  },
  "c11.cartan.ch05.q06": {
    "source": [
      "연결 열린집합 \\(\\Omega\\) 위에서 정칙함수열 \\(f_n\\)이 정칙함수 \\(f\\)로 국소 균등수렴한다. 각 \\(f_n\\)은 값 \\(1/n\\)을 취하지 않는다. \\(f\\)가 \\(\\Omega\\)의 한 점에서 0이면 무엇을 결론낼 수 있는가?",
      "\\(g_n=f_n-1/n\\)은 영점이 없고 \\(f\\)로 국소 균등수렴한다. Hurwitz 정리에 의해 \\(f\\)가 영점을 가지려면 \\(f\\equiv 0\\)이어야 한다.",
      "그 영점은 단순해야 한다.",
      "그 영점은 고립된 중복 영점이어야 한다.",
      "\\(f\\)는 반드시 값 1을 취한다.",
      "\\(f\\equiv0\\)이다."
    ],
    "en": [
      "Holomorphic \\(f_n\\) converge locally uniformly to \\(f\\) on a connected open set \\(\\Omega\\). Each \\(f_n\\) omits the value \\(1/n\\). If \\(f\\) equals zero at one point of \\(\\Omega\\), what follows?",
      "The functions \\(g_n=f_n-1/n\\) have no zeros and converge locally uniformly to \\(f\\). By Hurwitz’s theorem, a zero of \\(f\\) forces \\(f\\equiv0\\).",
      "The zero must be simple.",
      "The zero must be isolated and multiple.",
      "\\(f\\) must take the value 1.",
      "\\(f\\equiv0\\)."
    ]
  },
  "c11.cartan.ch05.q07": {
    "source": [
      "단위원판에서 \\(P(z)=\\prod_{n=1}^\\infty(1-z^{n}/2^n)^n\\)이라 하자. \\(8P''(0)\\)을 구하라. 답은 정수로 입력하라.",
      "로그 급수는 원점 근방에서 국소 균등수렴한다. 이차항까지는 첫 두 인자만 기여하여 \\((1-z/2)(1-z^2/4)^2=1-z/2-z^2/2+O(z^3)\\)이다. 따라서 값은 -8이다."
    ],
    "en": [
      "Let \\(P(z)=\\prod_{n=1}^\\infty(1-z^{n}/2^n)^n\\) on the unit disk. Find \\(8P''(0)\\). Enter an integer.",
      "The logarithmic series converges locally uniformly near zero. Only the first two factors contribute through degree two: \\((1-z/2)(1-z^2/4)^2=1-z/2-z^2/2+O(z^3)\\). Hence the answer is -8."
    ]
  },
  "c11.cartan.ch05.q08": {
    "source": [
      "단위원판의 정칙함수족 \\(\\{nz:n\\ge1\\}\\)에 대한 설명으로 옳은 것은? 구면거리에서의 정규성도 고려하라.",
      "수열 \\(nz\\)의 모든 부분수열은 원점에서 0이고 나머지 점에서 무한대로 수렴한다. 이 불연속 극한은 구면거리 국소 균등극한일 수 없다.",
      "유클리드 거리에서 정규이다.",
      "구면거리에서만 정규이다.",
      "두 거리 모두에서 정규가 아니다.",
      "원점을 포함하는 모든 작은 원판에서 유클리드 정규이다."
    ],
    "en": [
      "Which statement holds for the family \\(\\{nz:n\\ge1\\}\\) on the unit disk, including normality in the spherical metric?",
      "Every subsequence of \\(nz\\) tends to zero at the origin and infinity elsewhere. This discontinuous limit cannot be a locally uniform spherical limit.",
      "Normal in the Euclidean metric.",
      "Normal only in the spherical metric.",
      "Normal in neither metric.",
      "Euclidean-normal on every small disk centered at zero."
    ]
  },
  "c11.cartan.ch05.q09": {
    "source": [
      "정칙함수열 \\(f_n\\)이 단위원판 전체에서 \\(|f_n|\\le 1\\)을 만족하고 \\(f_n(0)\\to1\\)이다. \\(\\lim_{n\\to\\infty}f_n^{\\prime\\prime}(1/2)\\)를 정수로 입력하라.",
      "임의의 부분수열에서 Montel 정리로 국소 균등수렴하는 부분수열을 뽑을 수 있다. 그 극한 \\(g\\)는 \\(|g|\\le1\\)이고 \\(g(0)=1\\)이므로 최대절댓값 원리에 의해 \\(g\\equiv1\\)이다. 따라서 전체 수열이 1로 국소 균등수렴하고 Cauchy 적분공식으로 이계도함수는 0으로 수렴한다."
    ],
    "en": [
      "Holomorphic functions \\(f_n\\) satisfy \\(|f_n|\\le1\\) throughout the unit disk and \\(f_n(0)\\to1\\). Enter \\(\\lim_{n\\to\\infty}f_n^{\\prime\\prime}(1/2)\\) as an integer.",
      "By Montel’s theorem every subsequence has a locally uniformly convergent subsequence. Its limit \\(g\\) satisfies \\(|g|\\le1\\) and \\(g(0)=1\\), so the maximum modulus principle forces \\(g\\equiv1\\). Thus the full sequence converges locally uniformly to 1, and Cauchy’s integral formula gives convergence of the second derivatives to 0."
    ]
  },
  "c11.cartan.ch06.q01": {
    "source": [
      "\\(F:\\mathbb C^2\\to\\mathbb C^2\\)가 \\(F(z,w)=(z+w,z-w)\\)일 때, \\(F^{-1}(u,v)\\)는 무엇인가?",
      "두 선형 방정식을 더하고 빼면 역함수를 얻는다.",
      "\\((u+v,u-v)\\)",
      "\\(((u+v)/2,(u-v)/2)\\)",
      "\\(((u-v)/2,(u+v)/2)\\)",
      "\\((u/2,v/2)\\)"
    ],
    "en": [
      "For \\(F:\\mathbb C^2\\to\\mathbb C^2\\) given by \\(F(z,w)=(z+w,z-w)\\), what is \\(F^{-1}(u,v)\\)?",
      "Adding and subtracting the two linear equations gives the inverse.",
      "\\((u+v,u-v)\\)",
      "\\(((u+v)/2,(u-v)/2)\\)",
      "\\(((u-v)/2,(u+v)/2)\\)",
      "\\((u/2,v/2)\\)"
    ]
  },
  "c11.cartan.ch06.q02": {
    "source": [
      "복소 야코비안 행렬식 \\(\\det DF(1,2)\\)를 구하라. 단 \\(F(z,w)=(z^2+w,zw)\\). 답은 정수로 입력하라.",
      "행렬의 두 행은 \\((2z,1)\\)과 \\((w,z)\\)이므로 행렬식은 \\(2z^2-w\\)이며 지정점에서 0이다."
    ],
    "en": [
      "Find the complex Jacobian determinant \\(\\det DF(1,2)\\) for \\(F(z,w)=(z^2+w,zw)\\). Enter an integer.",
      "The rows are \\((2z,1)\\) and \\((w,z)\\), giving determinant \\(2z^2-w\\), which is zero at the specified point."
    ]
  },
  "c11.cartan.ch06.q03": {
    "source": [
      "\\(\\mathbb C^2\\) 위의 사상 \\(F(z,w)=(e^z,w)\\)에 대한 설명으로 옳은 것은?",
      "야코비안 행렬식은 \\(e^z\\)로 영이 아니지만 첫 좌표는 \\(2\\pi i\\) 주기를 가진다.",
      "모든 점에서 국소 정칙 역함수가 있지만 전역 단사이지 않다.",
      "어느 점에서도 국소 정칙 역함수가 없다.",
      "전역 단사이며 전사이다.",
      "원점에서만 국소 정칙 역함수가 없다."
    ],
    "en": [
      "Which statement holds for \\(F(z,w)=(e^z,w)\\) on \\(\\mathbb C^2\\)?",
      "The Jacobian determinant is the nonzero function \\(e^z\\), but the first coordinate has period \\(2\\pi i\\).",
      "Has a local holomorphic inverse everywhere but is not globally injective.",
      "Has no local holomorphic inverse anywhere.",
      "Is globally injective and surjective.",
      "Fails to have a local holomorphic inverse only at the origin."
    ]
  },
  "c11.cartan.ch06.q04": {
    "source": [
      "복소 선형 사상 \\(F(z,w)=(2z,3w)\\)를 실수 4차원 선형 사상으로 볼 때 실수 행렬식을 구하라. 답은 정수로 입력하라.",
      "실수 좌표에서 배율은 2, 2, 3, 3이므로 행렬식은 36이다."
    ],
    "en": [
      "Find the real determinant of the complex linear map \\(F(z,w)=(2z,3w)\\) viewed as a real four-dimensional linear map. Enter an integer.",
      "The real coordinate scaling factors are 2, 2, 3, 3, so the determinant is 36."
    ]
  },
  "c11.cartan.ch06.q05": {
    "source": [
      "정칙 사상 \\(F(z,w)=(z,w^3)\\)은 원점에서 국소 정칙 역함수를 가진다.",
      "원점에서 복소 야코비안 행렬식이 0이므로 연쇄법칙에 의해 정칙 역함수가 존재할 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "The holomorphic map \\(F(z,w)=(z,w^3)\\) has a local holomorphic inverse at the origin.",
      "The complex Jacobian determinant vanishes at the origin, so the chain rule rules out a holomorphic inverse.",
      "True",
      "False"
    ]
  },
  "c11.cartan.ch06.q06": {
    "source": [
      "원점 근방에서 \\(g(z,w)=z^2+w+zw\\)를 첫 좌표로 하는 정칙 좌표계를 만들려 한다. 두 번째 좌표로 가능한 것은?",
      "원점에서 \\(dg=dw\\)이다. 두 번째 미분이 \\(dz\\)이면 독립이지만 나머지는 0 또는 \\(dw\\)이다. 역함수 정리를 적용한다.",
      "\\(w\\)",
      "\\(z^2\\)",
      "\\(z+w^2\\)",
      "\\(zw\\)"
    ],
    "en": [
      "Near the origin, we seek holomorphic coordinates with first coordinate \\(g(z,w)=z^2+w+zw\\). Which second coordinate works?",
      "At the origin, \\(dg=dw\\). Only a second differential of \\(dz\\) is independent; the others are zero or \\(dw\\). Apply the inverse function theorem.",
      "\\(w\\)",
      "\\(z^2\\)",
      "\\(z+w^2\\)",
      "\\(zw\\)"
    ]
  },
  "c11.cartan.ch06.q07": {
    "source": [
      "사상 \\(F(z,w)=(z,zw)\\)의 원점 근방에서의 상에 대한 설명으로 옳은 것은?",
      "첫 좌표가 0이면 둘째도 0이다. 따라서 \\((0,v)\\)에서 \\(v\\ne0\\)인 점은 상에 없고 상은 원점의 근방을 포함하지 않는다.",
      "항상 원점의 근방을 포함한다.",
      "첫 좌표가 0인 모든 점을 포함한다.",
      "\\(F^{-1}(0,0)\\)에서 원점은 고립점이다.",
      "원점의 근방을 포함하지 않는다."
    ],
    "en": [
      "Which statement describes the image of a neighborhood of the origin under \\(F(z,w)=(z,zw)\\)?",
      "If the first coordinate is zero, so is the second. Thus points \\((0,v)\\) with \\(v\\ne0\\) are missing, and the image contains no neighborhood of the origin.",
      "Always contains a neighborhood of the origin.",
      "Contains every point with first coordinate zero.",
      "The origin is isolated in the fiber \\(F^{-1}(0,0)\\).",
      "Contains no neighborhood of the origin."
    ]
  },
  "c11.cartan.ch06.q08": {
    "source": [
      "사상 \\(F(z,w)=(z+w,zw)\\)의 역상 \\(F^{-1}(3,2)\\)에서 국소 정칙 역함수가 존재하는 서로 다른 점의 개수를 구하라. 답은 정수로 입력하라.",
      "두 좌표는 \\(t^2-3t+2=0\\)의 근이므로 역상은 \\((1,2),(2,1)\\)이다. 행렬식 \\(z-w\\)는 두 점에서 모두 영이 아니다."
    ],
    "en": [
      "Count the distinct points of \\(F^{-1}(3,2)\\) at which \\(F(z,w)=(z+w,zw)\\) has a local holomorphic inverse. Enter an integer.",
      "The coordinates are roots of \\(t^2-3t+2=0\\), giving \\((1,2),(2,1)\\). The determinant \\(z-w\\) is nonzero at both points."
    ]
  },
  "c11.cartan.ch06.q09": {
    "source": [
      "원점에서 \\(F(z,w)=(z+w^2,w)\\)로 좌표를 바꾼다. 곡선 \\(z+w^2=0\\) 위에서 함수 \\(h(z,w)=z^2+w^3\\)의 원점 영점 차수는 새 좌표에서 얼마인가?",
      "새 좌표를 \\((u,v)\\)라 하면 역변환은 \\((u-v^2,v)\\)이다. \\(u=0\\)에서 제한은 \\(v^4+v^3\\)이므로 차수는 3이다.",
      "2",
      "3",
      "4",
      "5"
    ],
    "en": [
      "Use coordinates \\(F(z,w)=(z+w^2,w)\\) near the origin. What is the vanishing order at the origin of \\(h(z,w)=z^2+w^3\\) restricted to the curve \\(z+w^2=0\\) in the new coordinates?",
      "Writing the new coordinates as \\((u,v)\\), the inverse is \\((u-v^2,v)\\). On \\(u=0\\) the restriction is \\(v^4+v^3\\), of order 3.",
      "2",
      "3",
      "4",
      "5"
    ]
  }
});
