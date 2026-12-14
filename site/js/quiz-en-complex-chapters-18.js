// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx18.simon.ch04.q01": {
    "source": [
      "양의 방향 원 \\(|z|=3\\)을 두 번, 음의 방향 원 \\(|z|=1\\)을 한 번 도는 사슬의 \\(0\\)에서의 감김수는?",
      "감김수의 가법성으로 \\(2-1=1\\)이다.",
      "0",
      "1",
      "2",
      "3"
    ],
    "en": [
      "A chain traverses \\(|z|=3\\) twice counterclockwise and \\(|z|=1\\) once clockwise. What is its winding number about \\(0\\)?",
      "By additivity of winding numbers, \\(2-1=1\\).",
      "0",
      "1",
      "2",
      "3"
    ]
  },
  "cx18.simon.ch04.q02": {
    "source": [
      "양의 방향 원 \\(|z-2|=1\\)을 세 번 도는 사슬을 \\(\\gamma\\)라 하자. \\(\\frac1{2\\pi i}\\int_\\gamma \\frac{z}{z-2}\\,dz\\)를 구하라. 답은 정수로 입력하라.",
      "적분함수는 \\(1+2/(z-2)\\)이므로 정규화 적분은 6이다."
    ],
    "en": [
      "Let \\(\\gamma\\) traverse \\(|z-2|=1\\) three times counterclockwise. Find \\(\\frac1{2\\pi i}\\int_\\gamma \\frac{z}{z-2}\\,dz\\). Enter an integer.",
      "The integrand is \\(1+2/(z-2)\\), so the normalized integral is 6."
    ]
  },
  "cx18.simon.ch04.q03": {
    "source": [
      "\\(\\Omega=\\mathbb C\\setminus\\{0,4\\}\\)에서 닫힌 사슬이 영호몰로지일 필요충분조건은?",
      "평면 영역에서 닫힌 사슬이 영호몰로지일 필요충분조건은 영역 밖의 모든 점에서 감김수가 \\(0\\)인 것이다. 이 경우 영역 밖의 점은 \\(0\\)과 \\(4\\)뿐이다.",
      "0에서만 감김수 0",
      "두 감김수의 합이 0",
      "두 점에서 각각 감김수 0",
      "사슬의 길이가 0"
    ],
    "en": [
      "In \\(\\Omega=\\mathbb C\\setminus\\{0,4\\}\\), which condition is necessary and sufficient for a closed chain to be null-homologous?",
      "A closed chain in a planar domain is null-homologous exactly when its winding number vanishes at every point outside the domain. Here those points are precisely \\(0\\) and \\(4\\).",
      "Zero winding only at 0",
      "The sum of the two winding numbers is zero",
      "Zero winding at each puncture",
      "The chain has zero length"
    ]
  },
  "cx18.simon.ch04.q04": {
    "source": [
      "\\(\\mathbb C\\setminus\\{0\\}\\)에서 양의 방향 단위원과 양의 방향 중심 0, 반지름 2인 원의 차는 영호몰로지이다.",
      "유일한 빠진 점에서 두 감김수가 같아 차가 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In \\(\\mathbb C\\setminus\\{0\\}\\), the difference of the counterclockwise unit circle and the counterclockwise circle of radius 2 centered at 0 is null-homologous.",
      "The two winding numbers agree at the only omitted point, so their difference is zero.",
      "True",
      "False"
    ]
  },
  "cx18.simon.ch04.q05": {
    "source": [
      "경로 \\(\\alpha:0\\to1\\), \\(\\beta:1\\to i\\), \\(\\eta:0\\to i\\)가 선분일 때 닫힌 사슬은?",
      "\\(\\partial(\\alpha+\\beta-\\eta)=0\\)이며 나머지 경계는 0이 아니다.",
      "\\(\\alpha+\\beta-\\eta\\)",
      "\\(\\alpha+\\beta+\\eta\\)",
      "\\(\\alpha-\\beta-\\eta\\)",
      "\\(\\alpha-\\beta+\\eta\\)"
    ],
    "en": [
      "For line segments \\(\\alpha:0\\to1\\), \\(\\beta:1\\to i\\), and \\(\\eta:0\\to i\\), which chain is closed?",
      "\\(\\partial(\\alpha+\\beta-\\eta)=0\\), whereas the other boundaries are nonzero.",
      "\\(\\alpha+\\beta-\\eta\\)",
      "\\(\\alpha+\\beta+\\eta\\)",
      "\\(\\alpha-\\beta-\\eta\\)",
      "\\(\\alpha-\\beta+\\eta\\)"
    ]
  },
  "cx18.simon.ch04.q06": {
    "source": [
      "닫힌 사슬 \\(\\gamma\\)가 두 선분 \\([-1,1]\\)과 \\([3,5]\\)을 피한다. \\(4\\)에서의 감김수가 \\(-1\\)이고 \\(\\frac{1}{2\\pi i}\\int_\\gamma \\bigl(2/z-1/(z-3)\\bigr)\\,dz=5\\)일 때, \\(1\\)에서의 감김수는?",
      "감김수는 각 선분에서 일정하므로 \\(3\\)과 \\(4\\)에서 모두 \\(-1\\)이고, \\(0\\)과 \\(1\\)에서는 같은 값 \\(u\\)이다. 적분을 감김수로 나타내면 \\(2u+1=5\\)이므로 \\(u=2\\)이다.",
      "−2",
      "0",
      "1",
      "2"
    ],
    "en": [
      "A closed chain \\(\\gamma\\) avoids both segments \\([-1,1]\\) and \\([3,5]\\). Its winding number about \\(4\\) is \\(-1\\), and \\(\\frac{1}{2\\pi i}\\int_\\gamma \\bigl(2/z-1/(z-3)\\bigr)\\,dz=5\\). What is its winding number about \\(1\\)?",
      "The winding number is constant along each segment, so it is \\(-1\\) at both \\(3\\) and \\(4\\), and has a common value \\(u\\) at \\(0\\) and \\(1\\). The integral gives \\(2u+1=5\\), so \\(u=2\\).",
      "−2",
      "0",
      "1",
      "2"
    ]
  },
  "cx18.simon.ch04.q07": {
    "source": [
      "닫힌 사슬 \\(\\gamma\\)는 1과 −2를 피한다. \\(I(f)=\\frac1{2\\pi i}\\int_\\gamma f(z)\\,dz\\)라 할 때 \\(I(1/(z-1)+1/(z+2))=5\\), \\(I(z/(z-1)+z/(z+2))=-1\\)이다. 1에서의 감김수를 구하라. 답은 정수로 입력하라.",
      "두 감김수를 \\(u,v\\)라 하면 부분분수로 \\(u+v=5,\\ u-2v=-1\\)이다. 따라서 \\(u=3\\)이다."
    ],
    "en": [
      "A closed chain \\(\\gamma\\) avoids 1 and −2. Set \\(I(f)=\\frac1{2\\pi i}\\int_\\gamma f(z)\\,dz\\). Given \\(I(1/(z-1)+1/(z+2))=5\\) and \\(I(z/(z-1)+z/(z+2))=-1\\), find the winding number about 1. Enter an integer.",
      "Partial fractions give \\(u+v=5,\\ u-2v=-1\\) for the two winding numbers. Thus \\(u=3\\)."
    ]
  },
  "cx18.simon.ch04.q08": {
    "source": [
      "\\(\\Omega=\\mathbb C\\setminus\\{0\\}\\)에서 닫힌 사슬 \\(\\gamma\\)의 0에서의 감김수가 0이고 2에서의 감김수가 1이다. \\(f\\in H(\\Omega)\\)에 대해 반드시 성립하는 것은?",
      "사슬은 영역에서 영호몰로지이므로 일반 코시 정리와 적분공식이 적용된다. 특히 \\(\\int_\\gamma f(z)/(z-2)\\,dz=2\\pi i f(2)\\)이다.",
      "\\(\\int_\\gamma f(z)\\,dz=2\\pi i f(2)\\)",
      "\\(\\int_\\gamma \\frac{f(z)}{z-2}\\,dz=2\\pi i f(2)\\)",
      "\\(\\int_\\gamma \\frac{f(z)}{z-2}\\,dz=0\\)",
      "\\(f(2)=0\\)"
    ],
    "en": [
      "A closed chain \\(\\gamma\\) in \\(\\Omega=\\mathbb C\\setminus\\{0\\}\\) has winding number 0 about 0 and 1 about 2. Which holds for every \\(f\\in H(\\Omega)\\)?",
      "The chain is null-homologous in the domain, so the general Cauchy theorem and formula apply. In particular, \\(\\int_\\gamma f(z)/(z-2)\\,dz=2\\pi i f(2)\\).",
      "\\(\\int_\\gamma f(z)\\,dz=2\\pi i f(2)\\)",
      "\\(\\int_\\gamma \\frac{f(z)}{z-2}\\,dz=2\\pi i f(2)\\)",
      "\\(\\int_\\gamma \\frac{f(z)}{z-2}\\,dz=0\\)",
      "\\(f(2)=0\\)"
    ]
  },
  "cx18.simon.ch04.q09": {
    "source": [
      "\\(\\gamma\\)는 0과 1을 피하는 닫힌 사슬이고 각각의 감김수는 −2와 3이다. \\(\\frac1{2\\pi i}\\int_\\gamma \\frac{1}{z^2(z-1)^2}\\,dz\\)를 구하라. 답은 정수로 입력하라.",
      "\\(0\\)과 \\(1\\)에서의 유수는 각각 \\(2\\)와 \\(-2\\)이다. 감김수로 가중한 합은 \\((-2)\\cdot2+3\\cdot(-2)=-10\\)이다."
    ],
    "en": [
      "A closed chain \\(\\gamma\\) avoids 0 and 1 and has winding numbers −2 and 3 about them, respectively. Find \\(\\frac1{2\\pi i}\\int_\\gamma \\frac{1}{z^2(z-1)^2}\\,dz\\). Enter an integer.",
      "The residues at \\(0\\) and \\(1\\) are \\(2\\) and \\(-2\\), respectively. The winding-number-weighted sum is \\((-2)\\cdot2+3\\cdot(-2)=-10\\)."
    ]
  },
  "cx18.simon.ch06.q01": {
    "source": [
      "열린 단위원판에서 \\(f_n(z)=z^n\\)의 국소균등극한은?",
      "모든 \\(r<1\\)인 닫힌 원판에서 상한은 \\(r^n\\to0\\)이다.",
      "0",
      "1",
      "\\(z\\)",
      "존재하지 않음"
    ],
    "en": [
      "What is the locally uniform limit of \\(f_n(z)=z^n\\) on the open unit disk?",
      "On every closed disk of radius \\(r<1\\), the supremum is \\(r^n\\to0\\).",
      "0",
      "1",
      "\\(z\\)",
      "Does not exist"
    ]
  },
  "cx18.simon.ch06.q02": {
    "source": [
      "\\(H(\\mathbb C)\\)에서 반노름 \\(p(f)=\\max_{|z|\\le2}|f(z)|\\)를 정의한다. \\(p(3z^2)\\)를 구하라. 답은 정수로 입력하라.",
      "최댓값은 \\(|z|=2\\)에서 얻어지며 \\(3\\cdot 2^2=12\\)이다."
    ],
    "en": [
      "On \\(H(\\mathbb C)\\), define the seminorm \\(p(f)=\\max_{|z|\\le2}|f(z)|\\). Find \\(p(3z^2)\\). Enter an integer.",
      "The maximum is attained at \\(|z|=2\\) and is \\(3\\cdot2^2=12\\)."
    ]
  },
  "cx18.simon.ch06.q03": {
    "source": [
      "\\(H(\\mathbb D)\\)의 국소균등수렴 위상에서 연속인 선형 범함수는?",
      "코시 추정으로 \\(|f'(0)|\\le2\\max_{|z|\\le1/2}|f(z)|\\)이다. 나머지는 모든 해석함수에서 정의되지 않는다.",
      "\\(f(1)\\)",
      "\\(f(2)\\)",
      "\\(f'(0)\\)",
      "\\(\\lim_{r\\uparrow1}f(r)\\)"
    ],
    "en": [
      "Which linear functional on \\(H(\\mathbb D)\\) is continuous in the topology of locally uniform convergence?",
      "Cauchy’s estimate gives \\(|f'(0)|\\le2\\max_{|z|\\le1/2}|f(z)|\\). The other expressions are not defined for every analytic function.",
      "\\(f(1)\\)",
      "\\(f(2)\\)",
      "\\(f'(0)\\)",
      "\\(\\lim_{r\\uparrow1}f(r)\\)"
    ]
  },
  "cx18.simon.ch06.q04": {
    "source": [
      "\\(H(\\mathbb D)\\)에서 \\(p(f)=|f(0)|\\)는 노름이다.",
      "영함수가 아닌 \\(f(z)=z\\)에도 반노름 값이 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "On \\(H(\\mathbb D)\\), \\(p(f)=|f(0)|\\) is a norm.",
      "The nonzero function \\(f(z)=z\\) has seminorm zero.",
      "True",
      "False"
    ]
  },
  "cx18.simon.ch06.q05": {
    "source": [
      "\\(H(\\mathbb C)\\)에서 \\(p_m(f)=\\max_{|z|\\le m}|f(z)|\\), \\(m\\ge1\\)이라 하자. \\(f_n\\)이 \\(f\\)로 국소균등수렴하기 위한 필요충분조건은?",
      "모든 콤팩트 집합은 충분히 큰 닫힌 원판에 포함되며 각 닫힌 원판 자체도 콤팩트이다.",
      "\\(p_1(f_n-f)\\to0\\)",
      "\\(f_n(0)\\to f(0)\\)",
      "\\(p_m(f_n-f)\\le1\\) 모든 \\(m,n\\)",
      "\\(p_m(f_n-f)\\to0\\) 모든 \\(m\\)"
    ],
    "en": [
      "On \\(H(\\mathbb C)\\), let \\(p_m(f)=\\max_{|z|\\le m}|f(z)|\\) for \\(m\\ge1\\). Which condition is equivalent to locally uniform convergence of \\(f_n\\) to \\(f\\)?",
      "Every compact set lies in a sufficiently large closed disk, and each such disk is itself compact.",
      "\\(p_1(f_n-f)\\to0\\)",
      "\\(f_n(0)\\to f(0)\\)",
      "\\(p_m(f_n-f)\\le1\\) for all \\(m,n\\)",
      "\\(p_m(f_n-f)\\to0\\) for every \\(m\\)"
    ]
  },
  "cx18.simon.ch06.q06": {
    "source": [
      "\\(H(\\mathbb C)\\)에서 \\(U=\\{f:\\max_{|z|\\le2}|f(z)|<1\\}\\)라 하자. 모든 항이 \\(U\\)에 속하고, 원판 \\(|z|\\le3\\)에서 절댓값의 상한이 무한대로 가는 수열은?",
      "\\((z/2)^n/2\\)의 두 원판에서의 상한은 각각 \\(1/2\\)와 \\((3/2)^n/2\\)이다. 다른 선택지는 첫 조건 또는 발산 조건을 만족하지 않는다.",
      "\\((z/3)^n/2\\)",
      "\\((z/2)^n/2\\)",
      "\\(z^n\\)",
      "\\(1/(n+1)\\)"
    ],
    "en": [
      "Let \\(U=\\{f:\\max_{|z|\\le2}|f(z)|<1\\}\\) in \\(H(\\mathbb C)\\). Which sequence has every term in \\(U\\) and has suprema of its absolute values on \\(|z|\\le3\\) tending to infinity?",
      "The suprema of \\((z/2)^n/2\\) on the two disks are \\(1/2\\) and \\((3/2)^n/2\\). Each other option fails one of the two conditions.",
      "\\((z/3)^n/2\\)",
      "\\((z/2)^n/2\\)",
      "\\(z^n\\)",
      "\\(1/(n+1)\\)"
    ]
  },
  "cx18.simon.ch06.q07": {
    "source": [
      "\\(V\\subset H(\\mathbb D)\\)를 \\(f'(0)=f(0)\\), \\(f''(0)=0\\), \\(f(1/2)=0\\)을 만족하는 함수의 닫힌 선형 부분공간이라 하자. 복소 여차원을 구하라. 답은 정수로 입력하라.",
      "세 연속 선형 조건은 \\(z,z^2,z^3\\)에 적용하면 가역인 삼각 행렬을 이루므로 독립이다. 따라서 여차원은 3이다."
    ],
    "en": [
      "Let \\(V\\subset H(\\mathbb D)\\) be the closed linear subspace defined by \\(f'(0)=f(0)\\), \\(f''(0)=0\\), and \\(f(1/2)=0\\). Find its complex codimension. Enter an integer.",
      "The three continuous linear conditions are independent because their values on \\(z,z^2,z^3\\) form an invertible triangular matrix. Hence the codimension is 3."
    ]
  },
  "cx18.simon.ch06.q08": {
    "source": [
      "\\(H(\\mathbb C)\\)의 국소균등 위상에서 \\(T(f)(z)=f(z+1)\\)이다. 옳은 설명은?",
      "\\(p_m(f)=\\max_{|z|\\le m}|f(z)|\\)라 하면 \\(p_m(Tf)\\le p_{m+1}(f)\\)이다. 역함수 \\(T^{-1}(f)(z)=f(z-1)\\)도 같은 추정을 만족하여 \\(T\\)는 선형 위상동형이지만, \\(f(z)=z\\)에 대해서는 \\(p_1(Tf)=2\\ne1=p_1(f)\\)이다.",
      "연속이 아니다",
      "연속이지만 전사가 아니다",
      "연속 선형 위상동형이다",
      "모든 중심 0의 원판 반노름을 보존한다"
    ],
    "en": [
      "On \\(H(\\mathbb C)\\) with the locally uniform topology, let \\(T(f)(z)=f(z+1)\\). Which statement is correct?",
      "For \\(p_m(f)=\\max_{|z|\\le m}|f(z)|\\), we have \\(p_m(Tf)\\le p_{m+1}(f)\\). The inverse \\(T^{-1}(f)(z)=f(z-1)\\) satisfies the same estimate, so \\(T\\) is a linear homeomorphism; it does not preserve disk seminorms, since for \\(f(z)=z\\) we have \\(p_1(Tf)=2\\ne1=p_1(f)\\).",
      "It is discontinuous",
      "It is continuous but not surjective",
      "It is a linear homeomorphism",
      "It preserves every disk seminorm centered at 0"
    ]
  },
  "cx18.simon.ch06.q09": {
    "source": [
      "\\(H(\\mathbb D)\\)에서 \\(W=\\{f:f(0)=f'(0)=0\\}\\)이다. \\(z^2(1-z)^3p(z)\\) 꼴의 모든 다항식의 국소균등 폐포를 \\(L\\)이라 할 때 \\(H(\\mathbb D)/L\\)의 복소 차원을 구하라. 답은 정수로 입력하라.",
      "점값과 도함수 평가의 연속성으로 \\(L\\subset W\\)이다. 임의의 \\(f\\in W\\)에 대해 \\(f/[z^2(1-z)^3]\\)는 원판에서 해석적이므로 그 테일러 다항식으로 근사하면 \\(L=W\\)이다. 두 독립 평가 조건 때문에 차원은 2이다."
    ],
    "en": [
      "In \\(H(\\mathbb D)\\), let \\(W=\\{f:f(0)=f'(0)=0\\}\\). Let \\(L\\) be the locally uniform closure of all polynomials of the form \\(z^2(1-z)^3p(z)\\). Find the complex dimension of \\(H(\\mathbb D)/L\\). Enter an integer.",
      "Continuity of value and derivative evaluations gives \\(L\\subset W\\). For every \\(f\\in W\\), the quotient \\(f/[z^2(1-z)^3]\\) is analytic on the disk, so approximation by its Taylor polynomials gives \\(L=W\\). The two independent evaluation conditions yield dimension 2."
    ]
  }
});
