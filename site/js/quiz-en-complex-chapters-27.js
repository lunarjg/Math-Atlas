// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx27.remmert.ch03.q01": {
    "source": [
      "열린 단위원판에서 \\(f_n(z)=z^n\\)의 수렴은?",
      "반지름 \\(r<1\\)인 닫힌 원판에서는 상한이 \\(r^n\\)이고 전체 원판에서는 상한이 1이다.",
      "균등 수렴",
      "국소 균등 수렴하지만 균등 수렴하지 않음",
      "점별 수렴하지 않음",
      "점별 수렴하지만 국소 균등 수렴하지 않음"
    ],
    "en": [
      "How does \\(f_n(z)=z^n\\) converge on the open unit disk?",
      "On each closed disk of radius \\(r<1\\), the supremum is \\(r^n\\); on the whole disk it is 1.",
      "Uniformly",
      "Locally uniformly but not uniformly",
      "Not pointwise",
      "Pointwise but not locally uniformly"
    ]
  },
  "cx27.remmert.ch03.q02": {
    "source": [
      "복소평면에서 \\(f_n(z)=n+z\\)의 구면 국소 균등 극한은?",
      "콤팩트 집합에서 \\(|z|\\le M\\)이면 \\(|n+z|\\ge n-M\\)이다.",
      "\\(0\\)",
      "\\(z\\)",
      "\\(\\infty\\)",
      "존재하지 않음"
    ],
    "en": [
      "What is the locally uniform spherical limit of \\(f_n(z)=n+z\\) on the plane?",
      "On a compact set with \\(|z|\\le M\\), we have \\(|n+z|\\ge n-M\\).",
      "\\(0\\)",
      "\\(z\\)",
      "\\(\\infty\\)",
      "Does not exist"
    ]
  },
  "cx27.remmert.ch03.q03": {
    "source": [
      "\\(f_n(z)=1/(z+n)\\)은 어느 집합에서 유클리드 거리로 균등하게 0에 수렴하는가? \\(n\\ge1\\).",
      "오른쪽 반평면에서는 분모의 절댓값이 적어도 n이다. 나머지 집합에는 극점이 있다.",
      "\\(\\operatorname{Re}z>0\\)",
      "\\(\\mathbb C\\)",
      "\\(\\operatorname{Re}z<0\\)",
      "\\(\\mathbb R\\)"
    ],
    "en": [
      "On which set does \\(f_n(z)=1/(z+n)\\) converge uniformly to zero in Euclidean distance? Take \\(n\\ge1\\).",
      "On the right half-plane the denominator has modulus at least n. Each other set contains poles.",
      "\\(\\operatorname{Re}z>0\\)",
      "\\(\\mathbb C\\)",
      "\\(\\operatorname{Re}z<0\\)",
      "\\(\\mathbb R\\)"
    ]
  },
  "cx27.remmert.ch03.q04": {
    "source": [
      "\\(f_n(z)=3z^2+z^n/n\\), \\(n\\ge3\\). 단위원판에서 극한 함수의 0에서의 이계도함수 값은? 답은 정수로 입력하라.",
      "나머지 항은 균등하게 0으로 가므로 극한은 \\(3z^2\\)이다."
    ],
    "en": [
      "Let \\(f_n(z)=3z^2+z^n/n\\), \\(n\\ge3\\). What is the second derivative at zero of the limit on the unit disk? Enter an integer.",
      "The remainder tends uniformly to zero, so the limit is \\(3z^2\\)."
    ]
  },
  "cx27.remmert.ch03.q05": {
    "source": [
      "\\(\\sum_{k=0}^n (z/2)^k\\)의 국소 균등 극한을 \\(|z|<2\\)에서 f라 하자. \\(f(3/2)\\)는? 답은 정수로 입력하라.",
      "기하급수의 합은 \\(1/(1-z/2)\\)이다."
    ],
    "en": [
      "Let f be the locally uniform limit of \\(\\sum_{k=0}^n (z/2)^k\\) on \\(|z|<2\\). Find \\(f(3/2)\\). Enter an integer.",
      "The geometric series sums to \\(1/(1-z/2)\\)."
    ]
  },
  "cx27.remmert.ch03.q06": {
    "source": [
      "단위원판에서 \\(f_n(z)=nz/(1+nz)\\)라 하고 극점에서는 값을 \\(\\infty\\)로 둔다. 구면 거리에 대한 수렴을 옳게 설명한 것은?",
      "0이 아닌 점에서 \\(f_n(z)-1=-1/(1+nz)\\)는 0을 피하는 콤팩트 집합마다 균등하게 0으로 수렴한다. 0에서는 극한이 0이므로 극한 함수의 불연속성 때문에 원판 전체에서 국소 균등 수렴할 수 없다.",
      "0에서 점별 극한이 존재하지 않는다.",
      "원판 전체에서 국소 균등 수렴한다.",
      "0이 아닌 어떤 점의 근방에서도 균등 수렴하지 않는다.",
      "원판에서 점별 수렴하며, 정확히 0을 제외한 곳에서 국소 균등 수렴한다."
    ],
    "en": [
      "On the unit disk, set \\(f_n(z)=nz/(1+nz)\\), with value \\(\\infty\\) at its pole. Which statement describes convergence in the spherical metric?",
      "For fixed nonzero \\(z\\), \\(f_n(z)-1=-1/(1+nz)\\) tends to zero uniformly on compact sets away from zero. At zero the limit is zero, so its discontinuity rules out locally uniform convergence on the disk.",
      "There is no pointwise limit at zero.",
      "The limit is locally uniform on the whole disk.",
      "The limit is not locally uniform at any nonzero point.",
      "The convergence is pointwise on the disk and locally uniform precisely away from zero."
    ]
  },
  "cx27.remmert.ch03.q07": {
    "source": [
      "단위원판의 정칙함수열 \\(g_n\\)이 모든 콤팩트 집합에서 균등 유계이고 \\(g_n(1/k)\\to0\\)이다(모든 정수 \\(k\\ge2\\)). 반드시 성립하는 것은?",
      "국소 유계성으로 모든 부분열에서 국소 균등 수렴 부분열을 얻는다. 항등정리에 의해 그 극한은 0이다. 따라서 전체 열이 국소 균등하게 0으로 수렴한다.",
      "전체 원판에서 균등 수렴",
      "0으로 국소 균등 수렴",
      "각 함수가 항등적으로 0",
      "모든 도함수가 전체 원판에서 균등 수렴"
    ],
    "en": [
      "A sequence of holomorphic functions \\(g_n\\) on the unit disk is uniformly bounded on each compact set and satisfies \\(g_n(1/k)\\to0\\) for every integer \\(k\\ge2\\). What must hold?",
      "Local boundedness gives a locally uniformly convergent subsubsequence of every subsequence. The identity theorem forces its limit to be zero. Hence the whole sequence converges locally uniformly to zero.",
      "Uniform convergence on the whole disk",
      "Locally uniform convergence to zero",
      "Every function is identically zero",
      "Uniform convergence of all derivatives on the whole disk"
    ]
  },
  "cx27.remmert.ch03.q08": {
    "source": [
      "\\(f_n(z)=(z^2-1)^3+z/n\\)이라 하자. 충분히 큰 n에 대해 \\(|z-1|<1/2\\) 안의 영점 수를 중복도 포함하여 구하라. 답은 정수로 입력하라.",
      "경계에서 극한 다항식은 영점이 없고 섭동은 균등하게 0으로 간다. 루셰 정리에 의해 1의 중복도인 3을 얻는다."
    ],
    "en": [
      "Let \\(f_n(z)=(z^2-1)^3+z/n\\). For sufficiently large n, count its zeros in \\(|z-1|<1/2\\), with multiplicity. Enter an integer.",
      "The limiting polynomial is nonzero on the boundary and the perturbation tends uniformly to zero there. Rouché’s theorem gives the multiplicity 3 at 1."
    ]
  },
  "cx27.remmert.ch03.q09": {
    "source": [
      "정칙함수열이 영역에서 유한값 함수로 국소 균등 구면 수렴하면 그 극한은 정칙이다.",
      "구면 극한은 연속이고 콤팩트 집합에서 유한값으로 유계이다. 따라서 그 집합에서 유클리드 균등 수렴도 성립하여 정칙성이 보존된다.",
      "참",
      "거짓"
    ],
    "en": [
      "If holomorphic functions converge locally uniformly in spherical distance on a domain to a finite-valued function, the limit is holomorphic.",
      "The spherical limit is continuous and bounded on compact sets because it is finite-valued. Spherical convergence then implies Euclidean uniform convergence there, preserving holomorphy.",
      "True",
      "False"
    ]
  },
  "cx27.remmert.ch05.q01": {
    "source": [
      "주로그 \\(\\operatorname{Log}\\)의 정의역을 \\(\\mathbb C\\setminus(-\\infty,0]\\)로 잡는다. \\(\\operatorname{Log}(-i)\\)는?",
      "절댓값은 1이고 주편각은 \\(-\\pi/2\\)이다.",
      "\\(i\\pi/2\\)",
      "\\(3i\\pi/2\\)",
      "\\(-i\\pi/2\\)",
      "\\(0\\)"
    ],
    "en": [
      "Take the principal logarithm on \\(\\mathbb C\\setminus(-\\infty,0]\\). What is \\(\\operatorname{Log}(-i)\\)?",
      "The modulus is 1 and the principal argument is \\(-\\pi/2\\).",
      "\\(i\\pi/2\\)",
      "\\(3i\\pi/2\\)",
      "\\(-i\\pi/2\\)",
      "\\(0\\)"
    ]
  },
  "cx27.remmert.ch05.q02": {
    "source": [
      "복소함수 \\(\\sin z\\)의 영점 집합은?",
      "지수 표현에서 \\(e^{2iz}=1\\)이므로 \\(z=k\\pi\\)이다.",
      "\\(\\pi\\mathbb Z\\)",
      "\\(i\\pi\\mathbb Z\\)",
      "\\(2\\pi\\mathbb Z\\)",
      "\\(\\pi/2+\\pi\\mathbb Z\\)"
    ],
    "en": [
      "What is the zero set of the complex sine \\(\\sin z\\)?",
      "The exponential representation gives \\(e^{2iz}=1\\), hence \\(z=k\\pi\\).",
      "\\(\\pi\\mathbb Z\\)",
      "\\(i\\pi\\mathbb Z\\)",
      "\\(2\\pi\\mathbb Z\\)",
      "\\(\\pi/2+\\pi\\mathbb Z\\)"
    ]
  },
  "cx27.remmert.ch05.q03": {
    "source": [
      "\\(e^z\\)가 단사인 영역은?",
      "같은 지수값을 갖는 두 점의 차는 \\(2\\pi i\\)의 정수배이다. 첫 영역의 허수부 폭은 \\(2\\pi\\)이며 경계는 제외된다.",
      "\\(|\\operatorname{Im}z|<\\pi\\)",
      "\\(|\\operatorname{Im}z|<2\\pi\\)",
      "\\(\\operatorname{Re}z>0\\)",
      "\\(\\mathbb C\\)"
    ],
    "en": [
      "On which domain is \\(e^z\\) injective?",
      "Two points with equal exponential values differ by an integer multiple of \\(2\\pi i\\). The first strip has width \\(2\\pi\\) and excludes its boundary.",
      "\\(|\\operatorname{Im}z|<\\pi\\)",
      "\\(|\\operatorname{Im}z|<2\\pi\\)",
      "\\(\\operatorname{Re}z>0\\)",
      "\\(\\mathbb C\\)"
    ]
  },
  "cx27.remmert.ch05.q04": {
    "source": [
      "\\(e^z=2\\)의 해 중 \\(-3\\pi<\\operatorname{Im}z<5\\pi\\)인 해의 개수는? 답은 정수로 입력하라.",
      "해는 \\(\\log 2+2k\\pi i\\)이며 가능한 k는 -1, 0, 1, 2이다."
    ],
    "en": [
      "How many solutions of \\(e^z=2\\) satisfy \\(-3\\pi<\\operatorname{Im}z<5\\pi\\)? Enter an integer.",
      "The solutions are \\(\\log 2+2k\\pi i\\), with k equal to -1, 0, 1, or 2."
    ]
  },
  "cx27.remmert.ch05.q05": {
    "source": [
      "\\(\\cosh z-1\\)의 0에서의 영점 차수는? 답은 정수로 입력하라.",
      "테일러 전개의 첫 비영항은 \\(z^2/2\\)이다."
    ],
    "en": [
      "What is the order of the zero of \\(\\cosh z-1\\) at zero? Enter an integer.",
      "The first nonzero Taylor term is \\(z^2/2\\)."
    ]
  },
  "cx27.remmert.ch05.q06": {
    "source": [
      "환형 영역 \\(1<|z|<2\\)에서 정칙 제곱근을 갖는 함수는?",
      "중심을 도는 원에서 제곱의 감김수는 짝수여야 한다. 각 후보의 감김수는 1, -1, 3, -2이며 마지막 함수의 제곱근은 \\(1/z\\)이다.",
      "\\(z\\)",
      "\\(1/z\\)",
      "\\(z^3\\)",
      "\\(1/z^2\\)"
    ],
    "en": [
      "Which function admits a holomorphic square root on the annulus \\(1<|z|<2\\)?",
      "A square must have even winding number on a circle around the origin. The respective winding numbers are 1, -1, 3, and -2; the last function has square root \\(1/z\\).",
      "\\(z\\)",
      "\\(1/z\\)",
      "\\(z^3\\)",
      "\\(1/z^2\\)"
    ]
  },
  "cx27.remmert.ch05.q07": {
    "source": [
      "주로그의 정의역을 \\(D=\\mathbb C\\setminus(-\\infty,0]\\)라 하자. \\(z\\in D\\), \\(z^2\\in D\\)이고 \\(\\operatorname{Log}(z^2)=2\\operatorname{Log}z-2\\pi i\\)인 점들의 집합은? 선택지에서 \\(\\arg z\\)는 주편각을 뜻한다.",
      "주편각을 \\(\\theta\\in(-\\pi,\\pi)\\)라 하면 두 배 편각이 \\(\\pi\\)를 초과할 때 정확히 \\(2\\pi\\)를 뺀다. 경계는 절단선 때문에 제외된다.",
      "\\(-\\pi<\\arg z<-\\pi/2\\)",
      "\\(0<\\arg z<\\pi/2\\)",
      "\\(\\pi/2<\\arg z<\\pi\\)",
      "\\(|\\arg z|<\\pi/2\\)"
    ],
    "en": [
      "Let \\(D=\\mathbb C\\setminus(-\\infty,0]\\) be the principal logarithm domain. Which set consists of points \\(z\\in D\\) with \\(z^2\\in D\\) and \\(\\operatorname{Log}(z^2)=2\\operatorname{Log}z-2\\pi i\\)? In the choices, \\(\\arg z\\) denotes the principal argument.",
      "For principal argument \\(\\theta\\in(-\\pi,\\pi)\\), doubling requires subtracting \\(2\\pi\\) exactly when the doubled angle exceeds \\(\\pi\\). The cut excludes the endpoints.",
      "\\(-\\pi<\\arg z<-\\pi/2\\)",
      "\\(0<\\arg z<\\pi/2\\)",
      "\\(\\pi/2<\\arg z<\\pi\\)",
      "\\(|\\arg z|<\\pi/2\\)"
    ]
  },
  "cx27.remmert.ch05.q08": {
    "source": [
      "\\(\\tan(2z)-\\frac12\\tan z\\)의 극점 중 \\(|z|<2\\pi\\)에 있는 극점의 수를 중복도 포함하여 구하라. 답은 정수로 입력하라.",
      "정수 \\(k\\)에 대한 두 극점 집합 \\(z=(2k+1)\\pi/4\\)와 \\(z=(2k+1)\\pi/2\\)는 겹치지 않는다. 홀수는 다른 홀수의 두 배가 될 수 없기 때문이다. 모두 단순 극점이며 원판에는 첫 집합에서 8개, 둘째 집합에서 4개가 들어간다."
    ],
    "en": [
      "How many poles, counted with multiplicity, does \\(\\tan(2z)-\\frac12\\tan z\\) have in \\(|z|<2\\pi\\)? Enter an integer.",
      "The two pole sets \\(z=(2k+1)\\pi/4\\) and \\(z=(2k+1)\\pi/2\\), for integer \\(k\\), are disjoint: an odd number cannot equal twice another odd number. All poles are simple; the disk contains eight from the first set and four from the second."
    ]
  },
  "cx27.remmert.ch05.q09": {
    "source": [
      "복소평면의 연결 영역에서 영점이 없는 정칙함수가 정칙 세제곱근과 정칙 다섯제곱근을 모두 가지면 정칙 로그도 갖는다.",
      "\\(\\mathbb C\\setminus\\{0\\}\\)에서 \\(f(z)=z^{15}\\)는 세제곱근 \\(z^5\\)와 다섯제곱근 \\(z^3\\)을 갖는다. 그러나 단위원을 따라 0에 대한 감김수가 15이며, 정칙 로그가 존재한다면 감김수는 0이어야 한다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a zero-free holomorphic function on a connected plane domain admits a holomorphic cube root and a holomorphic fifth root, then it admits a holomorphic logarithm.",
      "On \\(\\mathbb C\\setminus\\{0\\}\\), the function \\(f(z)=z^{15}\\) has the roots \\(z^5\\) and \\(z^3\\). But it winds 15 times around zero on the unit circle, whereas a holomorphic logarithm would force winding number zero.",
      "True",
      "False"
    ]
  }
});
