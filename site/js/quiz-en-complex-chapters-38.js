// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx38.remmert.ch08.q01": {
    "source": [
      "연결 열린집합에서 정칙함수의 영점이 내부에 집적되면 어떤 결론이 성립하는가?",
      "항등정리에 의해 항등적으로 0이다.",
      "상수 1이다.",
      "영점은 유한하다.",
      "항등적으로 0이다.",
      "극점이 존재한다."
    ],
    "en": [
      "What follows if the zeros of a holomorphic function on a connected open set accumulate inside that set?",
      "The identity theorem forces the function to vanish identically.",
      "It is constantly 1.",
      "It has finitely many zeros.",
      "It vanishes identically.",
      "It has a pole."
    ]
  },
  "cx38.remmert.ch08.q02": {
    "source": [
      "정칙함수 \\(f\\)가 닫힌 단위원판의 근방에서 정의되고 경계에서 \\(|f|\\le 4\\)이다. 내부에서 보장되는 것은?",
      "최대절댓값 원리를 적용한다.",
      "\\(|f|\\le 4\\)",
      "\\(|f|=4\\)",
      "\\(f=0\\)",
      "\\(|f|\\ge 4\\)"
    ],
    "en": [
      "Let \\(f\\) be holomorphic on a neighborhood of the closed unit disk, with \\(|f|\\le 4\\) on its boundary. What is guaranteed inside?",
      "Apply the maximum modulus principle.",
      "\\(|f|\\le 4\\)",
      "\\(|f|=4\\)",
      "\\(f=0\\)",
      "\\(|f|\\ge 4\\)"
    ]
  },
  "cx38.remmert.ch08.q03": {
    "source": [
      "\\(f(z)=2-3z^2+z^5\\)일 때 \\(f^{\\prime\\prime}(0)\\)을 구하라. 답은 정수로 입력하라.",
      "테일러 계수에 \\(2!\\)을 곱하면 \\(-6\\)이다."
    ],
    "en": [
      "For \\(f(z)=2-3z^2+z^5\\), find \\(f^{\\prime\\prime}(0)\\). Enter an integer.",
      "Multiply the Taylor coefficient by \\(2!\\) to obtain \\(-6\\)."
    ]
  },
  "cx38.remmert.ch08.q04": {
    "source": [
      "양의 방향 원 \\(|z|=2\\)에서 \\(\\frac{1}{2\\pi i}\\int \\frac{3+z^4}{z}\\,dz\\)를 구하라. 답은 정수로 입력하라.",
      "코시 적분공식으로 분자의 원점 값인 \\(3\\)이다."
    ],
    "en": [
      "Evaluate \\(\\frac{1}{2\\pi i}\\int \\frac{3+z^4}{z}\\,dz\\) on the positively oriented circle \\(|z|=2\\). Enter an integer.",
      "By Cauchy’s integral formula, the result is the numerator at zero, namely \\(3\\)."
    ]
  },
  "cx38.remmert.ch08.q05": {
    "source": [
      "모든 유계 정칙함수는 정의역이 단위원판이어도 상수이다.",
      "\\(f(z)=z\\)가 반례이다. 리우빌 정리는 전해석함수를 요구한다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every bounded holomorphic function is constant even if its domain is the unit disk.",
      "\\(f(z)=z\\) is a counterexample. Liouville’s theorem requires an entire function.",
      "True",
      "False"
    ]
  },
  "cx38.remmert.ch08.q06": {
    "source": [
      "전해석함수 \\(f\\)가 모든 \\(z\\)에서 \\(|f(z)|\\le 7(1+|z|^{3/2})\\)를 만족하고 \\(f(0)=f(1)=0\\)이다. 무엇이 성립하는가?",
      "코시 추정에서 반지름을 무한대로 보내면 2차 이상 계수가 사라진다. 일차 이하 다항식에 서로 다른 두 영점이 있으므로 영함수이다.",
      "정확히 2차이다.",
      "항등적으로 0이다.",
      "비상수 일차함수이다.",
      "초월 전해석함수이다."
    ],
    "en": [
      "An entire function \\(f\\) satisfies \\(|f(z)|\\le 7(1+|z|^{3/2})\\) everywhere and \\(f(0)=f(1)=0\\). What follows?",
      "Cauchy estimates as the radius tends to infinity eliminate all coefficients of degree at least two. A polynomial of degree at most one with two distinct zeros is zero.",
      "It has degree exactly two.",
      "It vanishes identically.",
      "It is a nonconstant linear polynomial.",
      "It is transcendental entire."
    ]
  },
  "cx38.remmert.ch08.q07": {
    "source": [
      "연결 영역 \\(D\\)에서 정칙함수 \\(f\\)의 실수부가 내부점에서 국소 최댓값을 갖는다. 반드시 성립하는 것은?",
      "\\(|e^f|=e^{\\operatorname{Re}f}\\)에 최대절댓값 원리를 적용하면 \\(e^f\\)가 상수이다. 미분하면 \\(f^{\\prime}=0\\)이다.",
      "허수부가 0이다.",
      "실수부만 상수이고 허수부는 비상수일 수 있다.",
      "영점이 존재한다.",
      "함수 전체가 상수이다."
    ],
    "en": [
      "On a connected domain \\(D\\), the real part of a holomorphic function \\(f\\) has a local maximum at an interior point. What must hold?",
      "Apply the maximum modulus principle to \\(|e^f|=e^{\\operatorname{Re}f}\\). Then \\(e^f\\) is constant, and differentiation gives \\(f^{\\prime}=0\\).",
      "Its imaginary part is zero.",
      "Only its real part is constant; its imaginary part may vary.",
      "It has a zero.",
      "The function is constant."
    ]
  },
  "cx38.remmert.ch08.q08": {
    "source": [
      "\\(D=\\{1<|z|<3\\}\\)에서 정칙인 \\(f\\)가 모든 \\(r\\in(1,3)\\)에 대해 \\(\\int_{|z|=r}f(z)\\,dz=0\\)을 만족한다(양의 방향). 무엇이 반드시 성립하는가?",
      "로랑 계수 중 \\(z^{-1}\\)의 계수가 0이므로 나머지 항을 항별 적분하여 원시함수를 얻는다. \\(z^{-2}\\)는 원판 확장이 불가능한 반례이다. 또한 \\(f(z)=1/(3-z)\\)는 \\(|z|<3\\)에서 원시함수 \\(-\\log(3-z)\\)를 갖지만 \\(3\\)에 가까워질 때 절댓값이 무한히 커지므로 유계일 필요도 없다.",
      "원판 전체로 정칙 확장된다.",
      "상수이다.",
      "영역에서 원시함수를 갖는다.",
      "영역에서 유계이다."
    ],
    "en": [
      "Let \\(f\\) be holomorphic on \\(D=\\{1<|z|<3\\}\\), with \\(\\int_{|z|=r}f(z)\\,dz=0\\) for every \\(r\\in(1,3)\\), oriented positively. What must hold?",
      "The Laurent coefficient of \\(z^{-1}\\) vanishes, so termwise integration of the remaining series gives a primitive. The function \\(z^{-2}\\) rules out mandatory extension to the disk. Boundedness is not forced either, as \\(f(z)=1/(3-z)\\) has the primitive \\(-\\log(3-z)\\) on \\(|z|<3\\) and grows without bound near \\(3\\).",
      "It extends holomorphically to the whole disk.",
      "It is constant.",
      "It has a primitive on the domain.",
      "It is bounded on the domain."
    ]
  },
  "cx38.remmert.ch08.q09": {
    "source": [
      "단위원판에서 정칙인 \\(f\\)가 \\(|f(z)|\\le 1\\), \\(f(0)=f^\\prime(0)=0\\), \\(f(1/2)=-1/4\\)를 만족한다. \\(f^{\\prime\\prime}(0)\\)을 구하라. 답은 정수로 입력하라.",
      "몫 \\(h(z)=f(z)/z^2\\)는 원점까지 정칙으로 연장된다. 각 원 \\(|z|=r<1\\)에서 절댓값이 \\(r^{-2}\\) 이하이므로 최대절댓값 원리를 적용하고 \\(r\\to1\\)로 보내면 원판에서 \\(|h|\\le1\\)이다. 내부점에서 \\(h(1/2)=-1\\)이므로 \\(h\\equiv-1\\)이고, 따라서 \\(f^{\\prime\\prime}(0)=-2\\)이다."
    ],
    "en": [
      "Let \\(f\\) be holomorphic on the unit disk and satisfy \\(|f(z)|\\le 1\\), \\(f(0)=f^\\prime(0)=0\\), and \\(f(1/2)=-1/4\\). Find \\(f^{\\prime\\prime}(0)\\). Enter an integer.",
      "The quotient \\(h(z)=f(z)/z^2\\) extends holomorphically across \\(0\\). On each circle \\(|z|=r<1\\) it has modulus at most \\(r^{-2}\\); the maximum modulus principle and \\(r\\to1\\) give \\(|h|\\le1\\) on the disk. Since \\(h(1/2)=-1\\), the interior equality case makes \\(h\\equiv-1\\), hence \\(f^{\\prime\\prime}(0)=-2\\)."
    ]
  },
  "cx38.remmert.ch09.q01": {
    "source": [
      "원판 \\(|z-1|<3\\)에서 \\(g_n(z)=\\sum_{k=0}^{n}((z-1)/3)^k\\)의 국소 균등 극한은 무엇인가?",
      "각 콤팩트 부분집합에서 \\(|(z-1)/3|\\)의 상한은 \\(1\\)보다 작으므로 기하급수의 꼬리가 균등하게 \\(0\\)으로 간다. 급수의 합은 \\(1/(1-(z-1)/3)=3/(4-z)\\)이다.",
      "\\(3/(4-z)\\)",
      "\\(1/(4-z)\\)",
      "\\(3/(z+2)\\)",
      "\\(0\\)"
    ],
    "en": [
      "On the disk \\(|z-1|<3\\), what is the locally uniform limit of \\(g_n(z)=\\sum_{k=0}^{n}((z-1)/3)^k\\)?",
      "On each compact subset, \\(|(z-1)/3|\\) is bounded above by a constant less than \\(1\\), so the geometric tails tend uniformly to \\(0\\). The series sums to \\(1/(1-(z-1)/3)=3/(4-z)\\).",
      "\\(3/(4-z)\\)",
      "\\(1/(4-z)\\)",
      "\\(3/(z+2)\\)",
      "\\(0\\)"
    ]
  },
  "cx38.remmert.ch09.q02": {
    "source": [
      "영역에서 정칙함수열이 콤팩트 집합마다 균등수렴한다. 극한에 대해 보장되는 것은?",
      "바이어슈트라스 수렴정리에 의해 극한은 정칙이다.",
      "단사이다.",
      "영점이 없다.",
      "정칙이다.",
      "유계이다."
    ],
    "en": [
      "A sequence of holomorphic functions on a domain converges uniformly on every compact subset. What is guaranteed about its limit?",
      "The Weierstrass convergence theorem guarantees a holomorphic limit.",
      "It is injective.",
      "It has no zeros.",
      "It is holomorphic.",
      "It is bounded."
    ]
  },
  "cx38.remmert.ch09.q03": {
    "source": [
      "\\(f_n(z)=-4z+z^2/n\\)이다. \\(\\lim_{n\\to\\infty} f_n^{\\prime}(0)\\)을 구하라. 답은 정수로 입력하라.",
      "각 도함수의 원점 값은 \\(-4\\)이다."
    ],
    "en": [
      "Let \\(f_n(z)=-4z+z^2/n\\). Find \\(\\lim_{n\\to\\infty} f_n^{\\prime}(0)\\). Enter an integer.",
      "Every derivative has value \\(-4\\) at zero."
    ]
  },
  "cx38.remmert.ch09.q04": {
    "source": [
      "\\(f_n(z)=(z-1)^2+1/n\\)의 극한함수가 \\(z=1\\)에서 갖는 영점의 차수를 구하라. 답은 정수로 입력하라.",
      "극한은 \\((z-1)^2\\)이므로 차수는 2이다."
    ],
    "en": [
      "Find the order of the zero at \\(z=1\\) of the limit of \\(f_n(z)=(z-1)^2+1/n\\). Enter an integer.",
      "The limit is \\((z-1)^2\\), so the order is two."
    ]
  },
  "cx38.remmert.ch09.q05": {
    "source": [
      "영역에서 국소 유계인 정칙함수족의 모든 수열은 유한한 정칙함수로 콤팩트 집합마다 균등수렴하는 부분수열을 갖는다.",
      "몽텔 정리의 국소 유계 형태이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every sequence in a locally bounded family of holomorphic functions on a domain has a subsequence converging uniformly on compact subsets to a finite holomorphic function.",
      "This is the locally bounded form of Montel’s theorem.",
      "True",
      "False"
    ]
  },
  "cx38.remmert.ch09.q06": {
    "source": [
      "단위원판에서 영점이 없는 정칙함수열 \\(f_n\\)이 콤팩트 집합마다 균등수렴하여 \\(f\\)가 된다. \\(f(0)=0\\)이고 \\(f(1/2)=1\\)이라는 조건은?",
      "후르비츠 정리에 의해 극한은 영점이 없거나 항등적으로 0이다. 두 조건은 두 가능성을 모두 배제한다.",
      "항상 가능하다.",
      "불가능하다.",
      "극한이 다항식일 때만 가능하다.",
      "균등수렴 속도에 따라 달라진다."
    ],
    "en": [
      "Zero-free holomorphic functions \\(f_n\\) on the unit disk converge locally uniformly to \\(f\\). Can \\(f(0)=0\\) and \\(f(1/2)=1\\) both hold?",
      "Hurwitz’s theorem makes the limit either zero-free or identically zero. The two conditions exclude both possibilities.",
      "Always possible.",
      "Impossible.",
      "Possible only for polynomial limits.",
      "Depends on the rate of convergence."
    ]
  },
  "cx38.remmert.ch09.q07": {
    "source": [
      "전해석함수열 \\(f_n(z)=e^{nz}\\)에 대해 유한한 정칙함수로의 콤팩트 집합 위 균등수렴 부분수열이 존재하는 영역은?",
      "왼쪽 반평면의 콤팩트 집합에서는 실수부가 음의 상수 이하이므로 0으로 균등수렴한다. 나머지 영역은 양의 실수부인 점을 포함하여 그 점에서 발산한다.",
      "\\(\\mathbb C\\)",
      "\\(\\{|z|<1\\}\\)",
      "\\(\\{\\operatorname{Re}z>0\\}\\)",
      "\\(\\{\\operatorname{Re}z<0\\}\\)"
    ],
    "en": [
      "For the entire functions \\(f_n(z)=e^{nz}\\), on which domain does a subsequence converge locally uniformly to a finite holomorphic function?",
      "On compact subsets of the left half-plane the real part is bounded above by a negative constant, giving uniform convergence to zero. Each other domain contains a point with positive real part, where the sequence diverges.",
      "\\(\\mathbb C\\)",
      "\\(\\{|z|<1\\}\\)",
      "\\(\\{\\operatorname{Re}z>0\\}\\)",
      "\\(\\{\\operatorname{Re}z<0\\}\\)"
    ]
  },
  "cx38.remmert.ch09.q08": {
    "source": [
      "단위원판에서 정칙함수열 \\(f_n\\)의 도함수 \\(f_n^\\prime\\)이 \\(g\\)로 국소 균등수렴한다. \\(f_n\\)이 유한한 정칙함수로 국소 균등수렴할 필요충분조건은 무엇인가?",
      "필요성은 원점에서의 수렴으로부터 따른다. 충분성을 보이려면 직선분을 따라 \\(f_n(z)=f_n(0)+\\int_0^z f_n^\\prime(w)\\,dw\\)로 쓴다. \\(|z|\\le r<1\\)에서 \\(g\\)로 바꾸어 적분했을 때 오차는 \\(r\\sup_{|w|\\le r}|f_n^\\prime(w)-g(w)|\\) 이하로 \\(0\\)에 수렴한다. 국소 균등극한은 정칙이다.",
      "\\(f_n(0)\\)이 \\(\\mathbb C\\)에서 수렴한다.",
      "\\(f_n(0)\\)이 유계이다.",
      "모든 \\(n\\)에 대해 \\(f_n(0)=0\\)이다.",
      "\\(g(0)=0\\)이다."
    ],
    "en": [
      "On the unit disk, suppose the holomorphic functions \\(f_n\\) have derivatives \\(f_n^\\prime\\) converging locally uniformly to \\(g\\). Which additional condition is necessary and sufficient for \\(f_n\\) to converge locally uniformly to a finite holomorphic function?",
      "Necessity follows by evaluating the limit at \\(0\\). For sufficiency, \\(f_n(z)=f_n(0)+\\int_0^z f_n^\\prime(w)\\,dw\\) along the straight segment. On \\(|z|\\le r<1\\), the error in replacing the integral by that of \\(g\\) is at most \\(r\\sup_{|w|\\le r}|f_n^\\prime(w)-g(w)|\\), which tends to zero. The locally uniform limit is holomorphic.",
      "\\(f_n(0)\\) converges in \\(\\mathbb C\\).",
      "\\(f_n(0)\\) is bounded.",
      "\\(f_n(0)=0\\) for every \\(n\\).",
      "\\(g(0)=0\\)."
    ]
  },
  "cx38.remmert.ch09.q09": {
    "source": [
      "\\(f_n(z)=z^2(z-1)+e^z/n\\)이라 하자. 충분히 큰 양의 정수 \\(n\\)에 대해 \\(|z|<1/2\\)에서 \\(f_n\\)의 영점 개수를 중복도를 포함하여 구하라.",
      "\\(|z|=1/2\\)에서 \\(|z^2(z-1)|\\ge 1/8\\)이고 \\(|e^z/n|\\le e^{1/2}/n\\)이다. \\(n>8e^{1/2}\\)이면 루셰 정리에 따라 \\(z^2(z-1)\\)과 영점 개수가 같다. \\(0\\)은 이중 영점으로 \\(2\\)를 기여하고, \\(1\\)은 원판 밖에 있다."
    ],
    "en": [
      "Let \\(f_n(z)=z^2(z-1)+e^z/n\\). For sufficiently large positive integers \\(n\\), count the zeros of \\(f_n\\) in \\(|z|<1/2\\), with multiplicity.",
      "On \\(|z|=1/2\\), we have \\(|z^2(z-1)|\\ge 1/8\\) and \\(|e^z/n|\\le e^{1/2}/n\\). For \\(n>8e^{1/2}\\), Rouché’s theorem gives the same count as \\(z^2(z-1)\\): the double zero at \\(0\\) contributes \\(2\\), and \\(1\\) lies outside."
    ]
  }
});
