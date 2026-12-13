// English presentation for the Marshall chapter battles.
'use strict';
MA.quizEnglish.register({
  "complex-marshall-02.ch10.q01": {
    "source": [
      "단위원판 \\(D\\)에서 다음 중 국소 유계인 정칙함수족은 어느 것인가? 모든 경우에 \\(n\\geq1\\)이다.",
      "단위원판에서는 \\(|2-z|\\ge 2-|z|>1\\)이므로 \\(|1/(2-z)^n|<1\\)이다. 첫 번째와 세 번째 함수족은 \\(z=1/2\\)에서, 네 번째 함수족은 \\(z=0\\)에서 유계가 아니다.",
      "\\(\\{nz\\}\\)",
      "\\(\\{1/(2-z)^n\\}\\)",
      "\\(\\{e^{nz}\\}\\)",
      "\\(\\{n/(2-z)\\}\\)"
    ],
    "en": [
      "Which of the following families of holomorphic functions is locally bounded on the unit disk \\(D\\)? In each case, \\(n\\geq1\\).",
      "On the disk, \\(|2-z|\\ge 2-|z|>1\\), so \\(|1/(2-z)^n|<1\\) for every \\(n\\). The first and third families are unbounded at \\(z=1/2\\), while the fourth is unbounded at \\(z=0\\).",
      "\\(\\{nz\\}\\)",
      "\\(\\{1/(2-z)^n\\}\\)",
      "\\(\\{e^{nz}\\}\\)",
      "\\(\\{n/(2-z)\\}\\)"
    ]
  },
  "complex-marshall-02.ch10.q02": {
    "source": [
      "단위원판 \\(D\\)에서 \\(f_n(z)=z^n\\)이라 하자. 이 수열의 수렴에 관한 올바른 설명은?",
      "임의의 콤팩트 집합은 어떤 \\(r<1\\)에 대해 \\(|z|\\leq r\\)에 포함되므로 \\(|z^n|\\leq r^n\\to0\\)이다. 그러나 \\(\\sup_D|z^n|=1\\)이므로 전체 영역에서는 균등수렴하지 않는다.",
      "\\(D\\) 전체에서 0으로 균등수렴한다.",
      "어떤 부분수열도 국소 균등수렴하지 않는다.",
      "0으로 국소 균등수렴하지만 \\(D\\) 전체에서는 균등수렴하지 않는다.",
      "1로 국소 균등수렴한다."
    ],
    "en": [
      "Let \\(f_n(z)=z^n\\) on the unit disk \\(D\\). Which statement correctly describes its convergence?",
      "Every compact subset lies in \\(|z|\\leq r\\) for some \\(r<1\\), so \\(|z^n|\\leq r^n\\to0\\). However, \\(\\sup_D|z^n|=1\\), which rules out uniform convergence on the entire domain.",
      "It converges uniformly to zero on all of \\(D\\).",
      "No subsequence converges locally uniformly.",
      "It converges locally uniformly to zero, but not uniformly on all of \\(D\\).",
      "It converges locally uniformly to one."
    ]
  },
  "complex-marshall-02.ch10.q03": {
    "source": [
      "영역 \\(\\Omega\\)에서 정칙함수열 \\(f_n\\)이 유한값 함수 \\(f\\)로 국소 균등수렴한다. 반드시 성립하는 것은?",
      "정칙함수의 국소 균등극한은 정칙이다. 콤팩트 집합 주변에서 Cauchy 적분공식을 적용하면 도함수열의 국소 균등수렴도 얻는다. 나머지 명제는 \\(f_n(z)=z\\)를 \\(\\mathbb C\\)에서 고려하면 모두 반박된다.",
      "\\(f\\)는 정칙이고 \\(f_n'\\to f'\\)도 국소 균등수렴한다.",
      "\\(f\\)는 반드시 상수이다.",
      "모든 \\(f_n\\)이 유계함수이다.",
      "\\(f_n'\\)은 반드시 0으로 수렴한다."
    ],
    "en": [
      "Suppose a sequence of holomorphic functions \\(f_n\\) on a domain \\(\\Omega\\) converges locally uniformly to a finite-valued function \\(f\\). Which statement must hold?",
      "A locally uniform limit of holomorphic functions is holomorphic. Applying Cauchy's integral formula around compact subsets also gives locally uniform convergence of the derivatives. The remaining statements are all disproved by \\(f_n(z)=z\\) on \\(\\mathbb C\\).",
      "\\(f\\) is holomorphic, and \\(f_n'\\to f'\\) locally uniformly.",
      "\\(f\\) must be constant.",
      "Every \\(f_n\\) is bounded.",
      "\\(f_n'\\) must converge to zero."
    ]
  },
  "complex-marshall-02.ch10.q04": {
    "source": [
      "단위원판에서 \\(f_n(z)=z^2+3z^3+z^n\\)이라 하자. \\(\\lim_{n\\to\\infty}f_n^{(3)}(0)\\)을 구하여라. 답은 정수로 입력하라.",
      "\\(z^n\\to0\\)이 국소 균등하게 성립하므로 극한함수는 \\(f(z)=z^2+3z^3\\)이다. 도함수의 국소 균등수렴에 의해 구하는 값은 \\(f^{(3)}(0)=3\\cdot3!=18\\)이다."
    ],
    "en": [
      "Let \\(f_n(z)=z^2+3z^3+z^n\\) on the unit disk. Compute \\(\\lim_{n\\to\\infty}f_n^{(3)}(0)\\). Enter an integer.",
      "Since \\(z^n\\to0\\) locally uniformly, the limit is \\(f(z)=z^2+3z^3\\). Locally uniform convergence of derivatives gives \\(f^{(3)}(0)=3\\cdot3!=18\\)."
    ]
  },
  "complex-marshall-02.ch10.q05": {
    "source": [
      "영역 \\(\\Omega\\)에서 영점을 갖지 않는 정칙함수열이 국소 균등수렴하면, 그 유한값 극한함수는 영점을 갖지 않거나 항등적으로 0이다.",
      "Hurwitz 정리에 의해 성립한다. 극한함수가 항등적으로 0이 아니면서 영점을 가진다면, 충분히 큰 지표의 함수들도 그 영점 근방에 영점을 가져야 하므로 모순이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a sequence of zero-free holomorphic functions on a domain \\(\\Omega\\) converges locally uniformly, its finite-valued limit is either zero-free or identically zero.",
      "This follows from Hurwitz's theorem. If the limit were not identically zero but had a zero, sufficiently late terms would also have zeros near that zero, a contradiction.",
      "True",
      "False"
    ]
  },
  "complex-marshall-02.ch10.q06": {
    "source": [
      "단위원판 \\(D\\)에서 정칙함수열 \\(f_n\\)이 국소 유계라고 하자. 모든 정수 \\(k\\geq2\\)에 대해 \\(f_n(1/k)\\to1/k\\)이다. 반드시 성립하는 결론은?",
      "Montel 정리에 의해 모든 부분수열은 유한값 정칙함수로 국소 균등수렴하는 부분수열을 갖는다. 모든 그러한 극한 \\(g\\)는 \\(g(1/k)=1/k\\)를 만족한다. 이 점들의 집적점 0이 영역 내부에 있으므로 항등정리에 의해 \\(g(z)=z\\)이다. 모든 부분수열이 동일한 극한으로 수렴하는 부분수열을 가지므로 전체 수열이 국소 균등수렴한다. \\(f_n(z)=z+z^n\\)은 전체 영역에서의 균등수렴이 보장되지 않음을 보여준다.",
      "전체 수열이 \\(D\\)에서 0으로 국소 균등수렴한다.",
      "어떤 부분수열은 무한대로 국소 균등수렴한다.",
      "전체 수열이 \\(D\\)에서 항등함수로 균등수렴한다.",
      "전체 수열이 \\(D\\)에서 항등함수로 국소 균등수렴한다."
    ],
    "en": [
      "Let \\(f_n\\) be a locally bounded sequence of holomorphic functions on the unit disk \\(D\\). Suppose \\(f_n(1/k)\\to1/k\\) for every integer \\(k\\geq2\\). Which conclusion must hold?",
      "By Montel's theorem, every subsequence has a further subsequence converging locally uniformly to a finite-valued holomorphic function. Every such limit \\(g\\) satisfies \\(g(1/k)=1/k\\). Since these points accumulate at zero inside the domain, the identity theorem gives \\(g(z)=z\\). Every subsequence therefore has a further subsequence converging to the same limit, which implies locally uniform convergence of the entire sequence. The example \\(f_n(z)=z+z^n\\) shows that uniform convergence on the whole domain is not guaranteed.",
      "The entire sequence converges locally uniformly to zero on \\(D\\).",
      "Some subsequence converges locally uniformly to infinity.",
      "The entire sequence converges uniformly to the identity function on \\(D\\).",
      "The entire sequence converges locally uniformly to the identity function on \\(D\\)."
    ]
  },
  "complex-marshall-02.ch10.q07": {
    "source": [
      "연결된 영역에서 단사 정칙함수열이 유한값 함수 \\(f\\)로 국소 균등수렴한다. 가능한 극한의 종류를 정확히 분류한 것은?",
      "극한은 정칙이다. \\(a\\)를 영역의 한 점이라 하면 \\(f_n(z)-f_n(a)\\)는 \\(a\\)를 제외한 영역에서 영점을 갖지 않는다. Hurwitz 정리에 의해 극한 \\(f(z)-f(a)\\)는 그 영역에서 영점을 갖지 않거나 항등적으로 0이다. 따라서 비상수 극한은 단사이다. 단사 극한은 \\(f_n(z)=z\\), 상수 극한은 \\(f_n(z)=z/n\\)으로 실현된다.",
      "단사 정칙함수 또는 상수함수",
      "단사 정칙함수만 가능",
      "상수함수만 가능",
      "비상수 다대일 정칙함수만 가능"
    ],
    "en": [
      "A sequence of injective holomorphic functions on a connected domain converges locally uniformly to a finite-valued function \\(f\\). Which option exactly classifies the possible limits?",
      "The limit is holomorphic. Fix a point \\(a\\) in the domain. The functions \\(f_n(z)-f_n(a)\\) are zero-free on the domain with \\(a\\) removed. By Hurwitz's theorem, the limit \\(f(z)-f(a)\\) is either zero-free there or identically zero. Thus a nonconstant limit is injective. Injective and constant limits are realized by \\(f_n(z)=z\\) and \\(f_n(z)=z/n\\), respectively.",
      "Injective holomorphic functions or constant functions",
      "Only injective holomorphic functions",
      "Only constant functions",
      "Only nonconstant many-to-one holomorphic functions"
    ]
  },
  "complex-marshall-02.ch10.q08": {
    "source": [
      "단위원판에서 정칙함수열 \\(f_n\\)이 \\(f(z)=z^2(z-1/3)(z-2/3)^3\\)으로 국소 균등수렴한다. 충분히 큰 \\(n\\)에 대해 \\(|z|<1/2\\) 안에 있는 \\(f_n\\)의 영점 개수를 중복도를 포함하여 정수로 입력하라.",
      "반지름 \\(1/2\\)인 원에서 \\(f\\)의 절댓값은 양의 최솟값을 갖는다. 충분히 큰 \\(n\\)에서는 국소 균등수렴에 의해 그 원 위에서 \\(|f_n-f|<|f|\\)이므로 Rouché 정리로 두 함수의 내부 영점 개수가 같다. \\(f\\)는 원점의 이중 영점과 \\(1/3\\)의 단순 영점을 가지므로 답은 3이다."
    ],
    "en": [
      "Holomorphic functions \\(f_n\\) on the unit disk converge locally uniformly to \\(f(z)=z^2(z-1/3)(z-2/3)^3\\). For all sufficiently large \\(n\\), enter the number of zeros of \\(f_n\\) inside \\(|z|<1/2\\), counted with multiplicity.",
      "On the circle of radius \\(1/2\\), \\(|f|\\) has a positive minimum. Local uniform convergence gives \\(|f_n-f|<|f|\\) there for large \\(n\\), so Rouché’s theorem gives the same number of interior zeros as for \\(f\\). The double zero at zero and simple zero at \\(1/3\\) contribute three in total."
    ]
  },
  "complex-marshall-02.ch10.q09": {
    "source": [
      "연결된 영역 \\(\\Omega\\)가 0을 포함한다고 하자. 정칙함수족 \\(\\mathcal F\\)의 모든 원소는 \\(f(0)=1\\)을 만족하며, 각 콤팩트 집합에서 구면거리 기준으로 정규족을 이룬다. 다음 세 종류 중 \\(\\mathcal F\\)의 수열에서 국소 균등 구면극한으로 나타날 수 있는 종류의 개수를 구하여라: (i) 유한값 비상수 정칙함수, (ii) 유한값 상수함수, (iii) 항등적으로 무한대인 함수. 가능한 모든 이러한 함수족을 통틀어 판단한다. 답은 정수로 입력하라.",
      "구면수렴도 0에서의 함수값 1을 보존하므로 항등적으로 무한대인 극한은 불가능하다. 반면 \\(f_n(z)=1+z\\)는 비상수 정칙극한을, \\(f_n(z)=1+z/n\\)은 상수극한을 실현한다. 두 예시는 각각 국소 유계이므로 정규족 조건을 만족한다. 따라서 가능한 종류는 2개이다."
    ],
    "en": [
      "Let \\(\\Omega\\) be a connected domain containing zero. Every member of a holomorphic family \\(\\mathcal F\\) satisfies \\(f(0)=1\\), and the family is normal with respect to locally uniform convergence in the spherical metric. How many of the following three types can occur as locally uniform spherical limits of sequences from such families: (i) finite-valued nonconstant holomorphic functions, (ii) finite-valued constant functions, and (iii) the identically infinite function? Consider all families satisfying the assumptions. Enter an integer.",
      "Spherical convergence preserves the value one at zero, so the identically infinite limit is impossible. On the other hand, \\(f_n(z)=1+z\\) realizes a nonconstant holomorphic limit, while \\(f_n(z)=1+z/n\\) realizes a constant limit. Both examples are locally bounded and hence satisfy the normality condition. Exactly two types are possible."
    ]
  },
  "complex-marshall-02.ch13.q01": {
    "source": [
      "단위원판의 경계에서 \\(\\varphi(e^{i\\theta})=2+3\\cos(2\\theta)\\)가 주어져 있다. 이 경계 자료에 대한 연속적인 조화해는?",
      "\\(r^2\\cos(2\\theta)=\\operatorname{Re}(z^2)\\)이므로 두 번째 함수는 조화함수이고 주어진 경계값을 만족한다. 첫 번째와 네 번째 함수는 조화함수가 아니며 세 번째 함수는 경계값이 다르다. Dirichlet 문제의 유일성에 의해 두 번째 함수가 유일한 해이다.",
      "\\(u(r,\\theta)=2+3r\\cos(2\\theta)\\)",
      "\\(u(r,\\theta)=2+3r^2\\cos(2\\theta)\\)",
      "\\(u(r,\\theta)=2+3r^2\\sin(2\\theta)\\)",
      "\\(u(r,\\theta)=2+3r^3\\cos(2\\theta)\\)"
    ],
    "en": [
      "The boundary data on the unit circle are \\(\\varphi(e^{i\\theta})=2+3\\cos(2\\theta)\\). Which function is the harmonic solution continuous up to the boundary?",
      "Since \\(r^2\\cos(2\\theta)=\\operatorname{Re}(z^2)\\), the second function is harmonic and has the prescribed boundary values. The first and fourth functions are not harmonic, and the third has different boundary values. Uniqueness for the Dirichlet problem identifies the second function as the unique solution.",
      "\\(u(r,\\theta)=2+3r\\cos(2\\theta)\\)",
      "\\(u(r,\\theta)=2+3r^2\\cos(2\\theta)\\)",
      "\\(u(r,\\theta)=2+3r^2\\sin(2\\theta)\\)",
      "\\(u(r,\\theta)=2+3r^3\\cos(2\\theta)\\)"
    ]
  },
  "complex-marshall-02.ch13.q02": {
    "source": [
      "단위원판의 경계 자료가 양 끝점을 제외한 위쪽 반원에서는 1이고, 양 끝점을 제외한 아래쪽 반원에서는 0이다. 두 반원의 끝점에서 값을 어떻게 정하더라도 성립하는 것은?",
      "두 반원의 접점에서 양쪽 경계 극한이 서로 다르므로 경계 자료를 연속함수로 만들 수 없다. 닫힌 원판에서 연속인 함수의 경계 제한은 연속이어야 한다. 다만 불연속인 유계 경계 자료도 Poisson 적분을 통해 원판 내부의 유계 조화함수를 정의한다.",
      "경계 전체에서 연속인 조화해가 존재한다.",
      "원판 내부에 유계 조화함수가 존재할 수 없다.",
      "닫힌 원판에서 연속이고 주어진 경계 자료를 갖는 조화해는 존재하지 않는다.",
      "Poisson 적분은 원판 내부에서 정의되지 않는다."
    ],
    "en": [
      "Boundary data on the unit circle equal one on the open upper semicircle and zero on the open lower semicircle. Regardless of how the values at the two endpoints are assigned, which statement holds?",
      "The one-sided boundary limits disagree at the endpoints, so the boundary data cannot be made continuous. The boundary restriction of a continuous function on the closed disk must be continuous. Nevertheless, the Poisson integral of bounded discontinuous boundary data defines a bounded harmonic function inside the disk.",
      "A harmonic solution continuous on the entire closed disk exists.",
      "No bounded harmonic function can exist inside the disk.",
      "No harmonic solution continuous on the closed disk can have the prescribed boundary data.",
      "The Poisson integral is undefined inside the disk."
    ]
  },
  "complex-marshall-02.ch13.q03": {
    "source": [
      "유계 영역 \\(\\Omega\\)에서 \\(u,v\\)가 조화함수이고 \\(\\overline\\Omega\\)까지 연속이다. 경계에서 \\(|u-v|\\leq\\varepsilon\\)이면 반드시 성립하는 것은?",
      "\\(u-v\\)와 \\(v-u\\)는 모두 조화함수이다. 각각에 최대원리를 적용하면 영역 전체에서 \\(-\\varepsilon\\leq u-v\\leq\\varepsilon\\)이다. 이는 경계 자료의 균등 오차가 조화해에서 증폭되지 않는다는 안정성 성질이다.",
      "영역 전체에서 \\(|u-v|\\leq\\varepsilon\\)이다.",
      "영역 전체에서 \\(u=v\\)이다.",
      "영역 내부에서 오차가 반드시 두 배 이상 증가한다.",
      "영역 전체에서 \\(u-v\\)는 상수이다."
    ],
    "en": [
      "Let \\(u,v\\) be harmonic on a bounded domain \\(\\Omega\\) and continuous on \\(\\overline\\Omega\\). If \\(|u-v|\\leq\\varepsilon\\) on the boundary, which statement must hold?",
      "Both \\(u-v\\) and \\(v-u\\) are harmonic. Applying the maximum principle to each gives \\(-\\varepsilon\\leq u-v\\leq\\varepsilon\\) throughout the domain. This expresses stability: uniform errors in boundary data are not amplified by harmonic extension.",
      "\\(|u-v|\\leq\\varepsilon\\) throughout the domain.",
      "\\(u=v\\) throughout the domain.",
      "The error necessarily increases by a factor of at least two inside the domain.",
      "\\(u-v\\) is constant throughout the domain."
    ]
  },
  "complex-marshall-02.ch13.q04": {
    "source": [
      "단위원판의 경계 자료가 \\(\\varphi(e^{i\\theta})=4+8\\cos\\theta+16\\cos(2\\theta)\\)이다. 연속적인 조화해 \\(u\\)에 대해 \\(u(1/2)\\)를 구하여라. 답은 정수로 입력하라.",
      "각 Fourier 모드의 조화확장은 \\(u(r,\\theta)=4+8r\\cos\\theta+16r^2\\cos(2\\theta)\\)이다. \\(r=1/2\\), \\(\\theta=0\\)을 대입하면 \\(4+4+4=12\\)이다."
    ],
    "en": [
      "The boundary data on the unit circle are \\(\\varphi(e^{i\\theta})=4+8\\cos\\theta+16\\cos(2\\theta)\\). For the harmonic solution \\(u\\) continuous up to the boundary, compute \\(u(1/2)\\). Enter an integer.",
      "Harmonically extending each Fourier mode gives \\(u(r,\\theta)=4+8r\\cos\\theta+16r^2\\cos(2\\theta)\\). Substituting \\(r=1/2\\) and \\(\\theta=0\\) yields \\(4+4+4=12\\)."
    ]
  },
  "complex-marshall-02.ch13.q05": {
    "source": [
      "조화함수 \\(u\\)가 위쪽 반평면 \\(\\operatorname{Im}z>0\\)에서 정의되고 폐포까지 연속이며 실수축에서 0이면, 반평면 안에서도 항등적으로 0이다.",
      "\\(u(z)=\\operatorname{Im}z\\)는 위쪽 반평면에서 조화이고 실수축 위에서 0이지만 내부에서는 양수이다. 추가 성장 조건 없이 유계 영역의 Dirichlet 유일성을 이 비유계 영역으로 옮길 수 없다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a harmonic function \\(u\\) on the upper half-plane \\(\\operatorname{Im}z>0\\) is continuous up to its boundary and vanishes on the real axis, then it is identically zero on the half-plane.",
      "The function \\(u(z)=\\operatorname{Im}z\\) is harmonic in the upper half-plane and vanishes on the real axis, but it is positive in the interior. Dirichlet uniqueness for bounded domains does not extend to this unbounded domain without additional growth assumptions.",
      "True",
      "False"
    ]
  },
  "complex-marshall-02.ch13.q06": {
    "source": [
      "원환 영역 \\(A=\\{1<|z|<4\\}\\)에서 안쪽 경계값은 0, 바깥쪽 경계값은 1이다. 닫힌 원환 영역까지 연속인 조화해와 그 전역 조화켤레함수의 존재 여부를 올바르게 설명한 것은?",
      "회전대칭 조화함수는 \\(a\\log r+b\\) 형태이고 경계 조건으로부터 \\(u=\\log r/\\log4\\)를 얻는다. 유일성에 의해 이것이 해이다. 조화켤레함수의 미분형식은 \\(dv=(-y\\,dx+x\\,dy)/((x^2+y^2)\\log4)\\)이다. 원점을 한 번 반시계 방향으로 도는 원을 따라 적분하면 \\(2\\pi/\\log4\\neq0\\)이므로 단일값 전역 조화켤레함수는 존재하지 않는다.",
      "\\(u(z)=(|z|-1)/3\\)이며 전역 조화켤레함수가 존재한다.",
      "\\(u(z)=\\log|z|/\\log4\\)이며 전역 조화켤레함수가 존재한다.",
      "원환 영역이 단순연결이 아니므로 조화해 자체가 존재하지 않는다.",
      "\\(u(z)=\\log|z|/\\log4\\)이며 전역 조화켤레함수는 존재하지 않는다."
    ],
    "en": [
      "On the annulus \\(A=\\{1<|z|<4\\}\\), prescribe boundary value zero on the inner circle and one on the outer circle. Which statement correctly identifies the harmonic solution continuous on the closed annulus and determines whether it has a global harmonic conjugate?",
      "A rotationally symmetric harmonic function has the form \\(a\\log r+b\\). The boundary conditions give \\(u=\\log r/\\log4\\), and uniqueness identifies it as the solution. The differential of a harmonic conjugate is \\(dv=(-y\\,dx+x\\,dy)/((x^2+y^2)\\log4)\\). Its integral around a circle winding once counterclockwise around zero is \\(2\\pi/\\log4\\neq0\\), so no single-valued global harmonic conjugate exists.",
      "\\(u(z)=(|z|-1)/3\\), and a global harmonic conjugate exists.",
      "\\(u(z)=\\log|z|/\\log4\\), and a global harmonic conjugate exists.",
      "No harmonic solution exists because the annulus is not simply connected.",
      "\\(u(z)=\\log|z|/\\log4\\), and no global harmonic conjugate exists."
    ]
  },
  "complex-marshall-02.ch13.q07": {
    "source": [
      "뚫린 단위원판 \\(D^*=\\{0<|z|<1\\}\\)에서 경계 자료 \\(\\varphi\\)가 단위원 위에서 연속이고 원점에서는 \\(\\varphi(0)=c\\)이다. 닫힌 단위원판까지 연속인 조화해가 존재할 필요충분조건은?",
      "해가 존재하면 원점 근방에서 유계이므로 제거가능 특이점 정리에 의해 원판 전체로 조화확장된다. 평균값 성질에 의해 원점의 값은 단위원 경계 자료의 평균이어야 한다. 역으로 이 조건이 성립하면 단위원 경계 자료의 Poisson 적분이 원점에서도 정확히 \\(c\\)를 가지므로 원하는 해를 제공한다.",
      "\\(c=\\frac{1}{2\\pi}\\int_0^{2\\pi}\\varphi(e^{it})\\,dt\\)",
      "\\(c=\\max_{|z|=1}\\varphi(z)\\)",
      "\\(c=0\\)",
      "\\(c=\\varphi(1)\\)"
    ],
    "en": [
      "On the punctured unit disk \\(D^*=\\{0<|z|<1\\}\\), let the boundary data \\(\\varphi\\) be continuous on the unit circle and satisfy \\(\\varphi(0)=c\\). What is the necessary and sufficient condition for a harmonic solution continuous on the closed unit disk to exist?",
      "If a solution exists, it is bounded near zero and therefore extends harmonically across the puncture by the removable singularity theorem. The mean value property forces its value at zero to equal the average of the boundary data on the unit circle. Conversely, if this condition holds, the Poisson integral of the circle data has exactly the required value \\(c\\) at zero and provides the desired solution.",
      "\\(c=\\frac{1}{2\\pi}\\int_0^{2\\pi}\\varphi(e^{it})\\,dt\\)",
      "\\(c=\\max_{|z|=1}\\varphi(z)\\)",
      "\\(c=0\\)",
      "\\(c=\\varphi(1)\\)"
    ]
  },
  "complex-marshall-02.ch13.q08": {
    "source": [
      "원환 영역 \\(1<|z|<4\\)의 안쪽 경계에서 \\(u(e^{i\\theta})=5\\cos\\theta\\), 바깥쪽 경계에서 \\(u(4e^{i\\theta})=5\\cos\\theta\\)가 주어져 있다. 경계까지 연속인 조화해에 대해 \\(u(2)\\)를 구하여라. 답은 정수로 입력하라.",
      "첫 번째 Fourier 모드에 대한 원환 영역의 조화해를 \\(u(r,\\theta)=(ar+b/r)\\cos\\theta\\)로 구성한다. 경계 조건은 \\(a+b=5\\), \\(4a+b/4=5\\)이다. 이를 풀면 \\(a=1\\), \\(b=4\\)이다. 이 함수는 두 경계 조건을 만족하므로 유일한 해이며 \\(u(2)=2+4/2=4\\)이다."
    ],
    "en": [
      "On the annulus \\(1<|z|<4\\), prescribe \\(u(e^{i\\theta})=5\\cos\\theta\\) on the inner circle and \\(u(4e^{i\\theta})=5\\cos\\theta\\) on the outer circle. For the harmonic solution continuous up to the boundary, compute \\(u(2)\\). Enter an integer.",
      "Construct the harmonic extension of the first Fourier mode in the form \\(u(r,\\theta)=(ar+b/r)\\cos\\theta\\). The boundary conditions give \\(a+b=5\\) and \\(4a+b/4=5\\). Solving yields \\(a=1\\) and \\(b=4\\). This function satisfies both boundary conditions and hence is the unique solution. Therefore \\(u(2)=2+4/2=4\\)."
    ]
  },
  "complex-marshall-02.ch13.q09": {
    "source": [
      "단위원에서 경계값 \\(\\varphi(\\zeta)=\\operatorname{Re}\\frac{12}{2-\\zeta}\\)을 갖는 단위원판의 조화해 \\(u\\)를 생각하자. 원 \\(|z-1/2|=1/4\\)에서 \\(u\\)의 호길이 평균을 정수로 입력하라.",
      "함수 \\(12/(2-z)\\)는 닫힌 단위원판의 근방에서 정칙이다. 그 실수부가 주어진 경계값을 가지므로 Dirichlet 유일성으로 \\(u(z)=\\operatorname{Re}(12/(2-z))\\)이다. 평균값 성질에 의해 요청한 평균은 중심에서의 값 \\(u(1/2)=8\\)이다."
    ],
    "en": [
      "Let \\(u\\) be the harmonic solution on the unit disk with boundary values \\(\\varphi(\\zeta)=\\operatorname{Re}\\frac{12}{2-\\zeta}\\). Enter the arc-length average of \\(u\\) over the circle \\(|z-1/2|=1/4\\) as an integer.",
      "The function \\(12/(2-z)\\) is holomorphic in a neighborhood of the closed unit disk. Its real part has the prescribed boundary values, so Dirichlet uniqueness gives \\(u(z)=\\operatorname{Re}(12/(2-z))\\). The mean value property gives the requested average as the value at the center, \\(u(1/2)=8\\)."
    ]
  }
});
