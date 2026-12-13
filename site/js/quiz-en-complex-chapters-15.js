// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx15.remmert.ch11.q01": {
    "source": [
      "\\(\\sum_{n=1}^\\infty (z-n)^{-2}\\)의 수렴에 관한 옳은 설명은?",
      "\\(|z|\\le R\\)인 콤팩트 집합에서 \\(n>2R\\)이면 항의 절댓값은 \\(4/n^2\\) 이하이다. 각 양의 정수에서는 극점을 갖는 항이 하나뿐이므로 이중극이 남는다.",
      "복소평면 전체에서 정칙",
      "양의 정수를 제외한 영역에서 국소 균등수렴",
      "모든 비정수에서 발산",
      "각 극점이 제거 가능"
    ],
    "en": [
      "Which statement about the convergence of \\(\\sum_{n=1}^\\infty (z-n)^{-2}\\) is correct?",
      "On a compact set where \\(|z|\\le R\\), the terms with \\(n>2R\\) have modulus at most \\(4/n^2\\). Only one term has a pole at each positive integer, so the double pole remains there.",
      "Entire",
      "Locally uniformly convergent off the positive integers",
      "Divergent at every noninteger",
      "Every pole is removable"
    ]
  },
  "cx15.remmert.ch11.q02": {
    "source": [
      "급수 \\(\\sum_{n\\ge1}1/(z+n)\\)가 음의 정수를 제외한 영역에서 국소 균등수렴하도록 각 항에 더할 보정항은?",
      "\\(1/n\\)을 빼면 \\(1/(z+n)-1/n=-z/[n(z+n)]\\)이 되어 콤팩트 집합에서 \\(O(n^{-2})\\)이다. 다른 보정항은 조화급수의 발산을 제거하지 못한다.",
      "\\(+1/n\\)",
      "\\(-1/n^2\\)",
      "\\(-1/n\\)",
      "\\(+1/n^2\\)"
    ],
    "en": [
      "Which correction should be added to each summand of \\(\\sum_{n\\ge1}1/(z+n)\\) to make the series converge locally uniformly away from the negative integers?",
      "Subtracting \\(1/n\\) gives \\(1/(z+n)-1/n=-z/[n(z+n)]\\), which is \\(O(n^{-2})\\) on compact sets. The other corrections do not cancel the harmonic divergence.",
      "\\(+1/n\\)",
      "\\(-1/n^2\\)",
      "\\(-1/n\\)",
      "\\(+1/n^2\\)"
    ]
  },
  "cx15.remmert.ch11.q03": {
    "source": [
      "\\(F(z)=\\sum_{n\\ge1}2^{-n}\\bigl((-1)^n z^{-3}+z^{-1}\\bigr)\\)의 원점에서 극점 차수를 정수로 답하라.",
      "최고차 주부분의 계수는 \\(\\sum_{n\\ge1}(-1/2)^n=-1/3\\ne0\\)이므로 \\(3\\)차 극점이다."
    ],
    "en": [
      "Enter the order of the pole at zero of \\(F(z)=\\sum_{n\\ge1}2^{-n}\\bigl((-1)^n z^{-3}+z^{-1}\\bigr)\\) as an integer.",
      "The coefficient of the highest negative power is \\(\\sum_{n\\ge1}(-1/2)^n=-1/3\\ne0\\), so the pole has order \\(3\\)."
    ]
  },
  "cx15.remmert.ch11.q04": {
    "source": [
      "\\(G(z)=\\sum_{n\\ge1}2^{-n}/(z-n)\\)과 \\(H(z)=G(z)-1/[2(z-1)]\\)을 생각하자. \\(H\\)는 \\(z=1\\)에서 어떤 특이점을 갖는가?",
      "빼는 항은 \\(n=1\\) 항이다. 다른 항들은 \\(1\\) 근방에서 정칙이고 국소 균등수렴하므로 \\(H\\)를 \\(1\\)에서도 정칙하게 연장할 수 있다.",
      "단순극",
      "이중극",
      "제거 가능",
      "본질적 특이점"
    ],
    "en": [
      "Let \\(G(z)=\\sum_{n\\ge1}2^{-n}/(z-n)\\) and \\(H(z)=G(z)-1/[2(z-1)]\\). What kind of singularity does \\(H\\) have at \\(z=1\\)?",
      "The subtracted term is the \\(n=1\\) summand. All remaining terms are holomorphic near \\(1\\), and the remaining series converges locally uniformly there, so \\(H\\) extends holomorphically across \\(1\\).",
      "Simple pole",
      "Double pole",
      "Removable",
      "Essential"
    ]
  },
  "cx15.remmert.ch11.q05": {
    "source": [
      "\\(F(z)=\\sum_{n\\ge1}z^n/[n(n+1)]\\)을 \\(|z|<1\\)에서 생각하자. \\(F^{(3)}(0)\\)의 역수를 정수로 답하라.",
      "이 멱급수는 \\(|z|<1\\)에서 항별 미분할 수 있다. \\(z^3\\)의 계수는 \\(1/12\\)이므로 \\(F^{(3)}(0)=3!/12=1/2\\)이다."
    ],
    "en": [
      "For \\(F(z)=\\sum_{n\\ge1}z^n/[n(n+1)]\\) on \\(|z|<1\\), enter the reciprocal of \\(F^{(3)}(0)\\) as an integer.",
      "The power series can be differentiated termwise on \\(|z|<1\\). Its \\(z^3\\) coefficient is \\(1/12\\), so \\(F^{(3)}(0)=3!/12=1/2\\)."
    ]
  },
  "cx15.remmert.ch11.q06": {
    "source": [
      "함수 \\(\\sum_{n\\ge1}(1/(z-n)-1/(z+n)+2/n)\\)의 극점 집합은?",
      "일반항은 \\(2z^2/[n(z^2-n^2)]\\)이므로 콤팩트 집합에서 충분히 큰 \\(n\\)에 대해 \\(O(n^{-3})\\)이다. 원점이 아닌 각 정수에서는 단 하나의 항만 극점을 갖고 그 유수가 \\(0\\)이 아니다.",
      "양의 정수",
      "원점만",
      "공집합",
      "0이 아닌 모든 정수"
    ],
    "en": [
      "What is the pole set of \\(\\sum_{n\\ge1}(1/(z-n)-1/(z+n)+2/n)\\)?",
      "The summand is \\(2z^2/[n(z^2-n^2)]\\), so for large \\(n\\) it is \\(O(n^{-3})\\) uniformly on compact sets. Exactly one term has a pole at each nonzero integer, and its residue is nonzero.",
      "Positive integers",
      "Only zero",
      "Empty set",
      "All nonzero integers"
    ]
  },
  "cx15.remmert.ch11.q07": {
    "source": [
      "정수가 아닌 점에서 \\(F(z)=\\sum_{n\\ge1}(1/(z-n)-1/(z-n-1))\\)라 하자. \\(F\\)를 유리형으로 연장했을 때 양의 정수 중 제거가능 특이점이 아닌 점들의 합을 정수로 답하라.",
      "처음 \\(N\\)항은 \\(1/(z-1)-1/(z-N-1)\\)이다. 극한 \\(1/(z-1)\\)은 \\(1\\)에서만 극점을 가지므로 그 합은 \\(1\\)이다."
    ],
    "en": [
      "For noninteger \\(z\\), set \\(F(z)=\\sum_{n\\ge1}(1/(z-n)-1/(z-n-1))\\). After meromorphic continuation, enter the sum of the positive integer points at which the original singularity was not removable.",
      "The first \\(N\\) terms sum to \\(1/(z-1)-1/(z-N-1)\\). The resulting function \\(1/(z-1)\\) has only the pole at \\(1\\), so the sum is \\(1\\)."
    ]
  },
  "cx15.remmert.ch11.q08": {
    "source": [
      "뚫린 단위원판에서 국소 균등수렴하는 다음 급수 중 합이 원점에서 본질적 특이점을 갖는 것은?",
      "\\(e^{1/z}-1\\)의 Laurent 전개에는 무한히 많은 음의 차수 항이 있다. 다른 급수의 주부분은 유한하다.",
      "\\(\\sum_{n\\ge1}2^{-n}z^{-2}\\)",
      "\\(\\sum_{n\\ge1}z^{-n}/n!\\)",
      "\\(\\sum_{n\\ge1}2^{-n}z^n\\)",
      "\\(\\sum_{n\\ge1}2^{-n}(z^{-1}+1)\\)"
    ],
    "en": [
      "Which series converges locally uniformly on the punctured unit disk to a function with an essential singularity at zero?",
      "The Laurent series of \\(e^{1/z}-1\\) has infinitely many negative powers. Each other series has a finite principal part.",
      "\\(\\sum_{n\\ge1}2^{-n}z^{-2}\\)",
      "\\(\\sum_{n\\ge1}z^{-n}/n!\\)",
      "\\(\\sum_{n\\ge1}2^{-n}z^n\\)",
      "\\(\\sum_{n\\ge1}2^{-n}(z^{-1}+1)\\)"
    ]
  },
  "cx15.remmert.ch11.q09": {
    "source": [
      "뚫린 원판에서 정칙함수 급수가 국소 균등수렴하고 모든 항의 원점 유수가 0이면 합의 원점 유수도 0이다.",
      "원점 중심의 작은 원에서 균등수렴하므로 항별 경로 적분이 가능하다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a series of holomorphic functions converges locally uniformly on a punctured disk and every summand has residue zero at the center, then the sum also has residue zero there.",
      "Uniform convergence on a small circle centered at zero permits termwise contour integration.",
      "True",
      "False"
    ]
  },
  "cx15.remmert.ch14.q01": {
    "source": [
      "\\(\\cosh z=(e^z+e^{-z})/2\\)라 하자. \\(1/\\cosh z\\)를 꼭짓점 \\(-R,R,R+i\\pi,-R+i\\pi\\)인 직사각형 경계 위에서 양의 방향으로 적분한다. 위쪽 변의 적분과 아래쪽 변의 적분은 어떤 관계인가?",
      "\\(\\cosh(x+i\\pi)=-\\cosh x\\)이고 위쪽 변의 방향은 아래쪽 변과 반대이다. 이 두 부호 변화가 상쇄되어 두 적분은 같다.",
      "위쪽 변의 적분은 아래쪽 변의 적분에 음의 부호를 붙인 것이다.",
      "위쪽 변의 적분은 아래쪽 변의 적분의 두 배이다.",
      "두 적분은 같다.",
      "위쪽 변의 적분만 항상 0이다."
    ],
    "en": [
      "Let \\(\\cosh z=(e^z+e^{-z})/2\\). Integrate \\(1/\\cosh z\\) counterclockwise around the rectangle with vertices \\(-R,R,R+i\\pi,-R+i\\pi\\). How does the integral along the top edge compare with that along the bottom edge?",
      "Since \\(\\cosh(x+i\\pi)=-\\cosh x\\) and the top edge is traversed in the reverse direction, the two sign changes cancel and the integrals agree.",
      "The top integral is the negative of the bottom integral.",
      "The top integral is twice the bottom integral.",
      "The two integrals are equal.",
      "Only the top integral is always zero."
    ]
  },
  "cx15.remmert.ch14.q02": {
    "source": [
      "정수 \\(\\frac1\\pi\\int_{-\\infty}^{\\infty}\\frac{6}{x^2+9}\\,dx\\)를 구하라.",
      "\\(z=3i\\)에서 유수는 \\(1/i\\)이고 큰 상반원 적분은 \\(0\\)으로 간다. 실수축 적분은 \\(2\\pi i(1/i)=2\\pi\\)이다."
    ],
    "en": [
      "Find the integer \\(\\frac1\\pi\\int_{-\\infty}^{\\infty}\\frac{6}{x^2+9}\\,dx\\).",
      "The residue at \\(z=3i\\) is \\(1/i\\) and the large upper arc contribution tends to zero. Thus the integral on the real axis is \\(2\\pi i(1/i)=2\\pi\\)."
    ]
  },
  "cx15.remmert.ch14.q03": {
    "source": [
      "양의 방향 단위원 경로로 \\(\\int_0^{2\\pi}(5+4\\cos t)^{-1}dt\\)를 변환할 때 내부 극점은?",
      "\\(z=e^{it}\\)로 바꾸면 적분함수는 \\(1/[i(2z^2+5z+2)]\\)이다. 근 \\(-2,-1/2\\) 중 단위원 안의 점은 \\(-1/2\\)이다.",
      "\\(-2\\)",
      "\\(-1/2\\)",
      "\\(0\\)",
      "\\(1/2\\)"
    ],
    "en": [
      "When transforming \\(\\int_0^{2\\pi}(5+4\\cos t)^{-1}dt\\) to the positively oriented unit circle, which pole lies inside?",
      "With \\(z=e^{it}\\) the contour integrand becomes \\(1/[i(2z^2+5z+2)]\\). Of the roots \\(-2,-1/2\\), only \\(-1/2\\) lies inside the unit circle.",
      "\\(-2\\)",
      "\\(-1/2\\)",
      "\\(0\\)",
      "\\(1/2\\)"
    ]
  },
  "cx15.remmert.ch14.q04": {
    "source": [
      "적분 \\(\\int_{-\\infty}^{\\infty}x/(1+x^4)\\,dx\\)에 대한 옳은 설명은?",
      "절댓값은 무한대에서 \\(O(|x|^{-3})\\)이고 실수축의 극점은 없다. 홀함수이므로 적분은 \\(0\\)이다.",
      "절대수렴하고 값은 0",
      "주값만 존재",
      "양의 값으로 수렴",
      "발산"
    ],
    "en": [
      "Which statement about \\(\\int_{-\\infty}^{\\infty}x/(1+x^4)\\,dx\\) is correct?",
      "The absolute value is \\(O(|x|^{-3})\\) at infinity and there are no real poles. Oddness gives integral \\(0\\).",
      "Absolutely convergent with value zero",
      "Only a principal value exists",
      "Converges to a positive value",
      "Diverges"
    ]
  },
  "cx15.remmert.ch14.q05": {
    "source": [
      "양의 방향 원 \\(|z|=3\\)에 대해 \\(\\frac{1}{2\\pi i}\\oint\\frac{4z^2+7}{z(z-1)(z-2)}\\,dz\\)를 구하라. 정수로 답하라.",
      "모든 유한 극점이 내부에 있고 무한대 Laurent 전개의 \\(1/z\\) 계수는 4이다."
    ],
    "en": [
      "For the positively oriented circle \\(|z|=3\\), find \\(\\frac{1}{2\\pi i}\\oint\\frac{4z^2+7}{z(z-1)(z-2)}\\,dz\\). Enter an integer.",
      "All finite poles are inside, and the coefficient of \\(1/z\\) in the Laurent expansion at infinity is 4."
    ]
  },
  "cx15.remmert.ch14.q06": {
    "source": [
      "주값을 \\(\\lim_{R\\to\\infty}\\lim_{\\epsilon\\downarrow0}(\\int_{-R}^{-\\epsilon}+\\int_{\\epsilon}^{R})\\)로 정의한다. \\(\\operatorname{PV}\\int_{\\mathbb R}e^{ix}/x\\,dx\\)의 값은?",
      "상반평면 큰 원호는 Jordan 보조정리로 사라지고 원점 위의 시계방향 작은 반원은 \\(-i\\pi\\)에 수렴한다. 내부 극점은 없다.",
      "\\(0\\)",
      "\\(-i\\pi\\)",
      "\\(2i\\pi\\)",
      "\\(i\\pi\\)"
    ],
    "en": [
      "Define the principal value by \\(\\lim_{R\\to\\infty}\\lim_{\\epsilon\\downarrow0}(\\int_{-R}^{-\\epsilon}+\\int_{\\epsilon}^{R})\\). What is \\(\\operatorname{PV}\\int_{\\mathbb R}e^{ix}/x\\,dx\\)?",
      "The large upper arc vanishes by Jordan’s lemma. The clockwise small upper semicircle tends to \\(-i\\pi\\). No poles are enclosed.",
      "\\(0\\)",
      "\\(-i\\pi\\)",
      "\\(2i\\pi\\)",
      "\\(i\\pi\\)"
    ]
  },
  "cx15.remmert.ch14.q07": {
    "source": [
      "유수정리를 사용하여 \\((2/\\pi)\\int_{-\\infty}^\\infty x^2/(x^4+4)\\,dx\\)를 정수로 답하라.",
      "상반평면의 두 단순극은 \\(1+i,-1+i\\)이고 각 극점 \\(z_0\\)에서 유수는 \\(1/(4z_0)\\)이다. 유수 합은 \\(-i/4\\)이고 큰 원호의 기여는 \\(0\\)으로 가므로 실수축 적분은 \\(\\pi/2\\)이다."
    ],
    "en": [
      "Use residues to evaluate \\((2/\\pi)\\int_{-\\infty}^\\infty x^2/(x^4+4)\\,dx\\), and enter an integer.",
      "The two simple poles above the axis are \\(1+i,-1+i\\), with residue \\(1/(4z_0)\\) at each pole \\(z_0\\). The residues sum to \\(-i/4\\) and the large arc vanishes, giving the real integral \\(\\pi/2\\)."
    ]
  },
  "cx15.remmert.ch14.q08": {
    "source": [
      "적분 \\(\\int_0^\\infty x^{-1/2}/(1+x)\\,dx\\)에 양의 실수축을 절단선으로 하는 양의 방향 열쇠구멍 경로를 사용한다. \\(0<\\arg z<2\\pi\\)일 때 두 직선 구간의 합이 원래 적분의 몇 배로 수렴하는가?",
      "아래쪽 경계의 \\(z^{-1/2}\\)는 위쪽 값의 \\(-1\\)배이고 경로 방향도 반대이므로 두 기여가 더해진다. 잘라낸 길이를 \\(0\\)과 무한대로 보내면 직선 부분의 합은 원래 적분의 \\(2\\)배이다.",
      "0",
      "1",
      "2",
      "-2"
    ],
    "en": [
      "Use a positively oriented keyhole contour cut along the positive real axis for \\(\\int_0^\\infty x^{-1/2}/(1+x)\\,dx\\). With \\(0<\\arg z<2\\pi\\), what multiple of the original integral is the limit of the sum along the two straight segments?",
      "On the lower bank, \\(z^{-1/2}\\) is \\(-1\\) times its upper-bank value and the orientation is reversed. The contributions add, and the sum tends to twice the original integral as the endpoints tend to zero and infinity.",
      "0",
      "1",
      "2",
      "-2"
    ]
  },
  "cx15.remmert.ch14.q09": {
    "source": [
      "실수축에 극점이 없는 유리함수 R에서 무한대의 성장 조건 \\(R(z)=O(1/z)\\)만으로 상반평면 큰 반원 적분이 항상 0으로 수렴한다.",
      "반례는 \\(R(z)=1/(z+i)\\)이다. 반지름 \\(r\\)인 위쪽 원호에서 \\(R(z)-1/z=O(r^{-2})\\)이므로 차의 적분은 \\(0\\)으로 가지만 \\(1/z\\)의 적분은 \\(i\\pi\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a rational function R with no real poles, the growth condition \\(R(z)=O(1/z)\\) alone guarantees that its integral over a large upper semicircle tends to zero.",
      "Take \\(R(z)=1/(z+i)\\). On the upper arc of radius \\(r\\), \\(R(z)-1/z=O(r^{-2})\\), so the difference contributes zero in the limit, whereas the integral of \\(1/z\\) is \\(i\\pi\\).",
      "True",
      "False"
    ]
  }
});
