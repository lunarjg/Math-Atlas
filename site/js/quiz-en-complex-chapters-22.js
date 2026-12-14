// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx22.conway.ch01.q01": {
    "source": [
      "\\(z=2-i\\)의 역원은?",
      "켤레를 곱하면 \\(1/z=(2+i)/5\\)이다.",
      "\\((2-i)/5\\)",
      "\\((2+i)/5\\)",
      "\\(2+i\\)",
      "\\((-2+i)/5\\)"
    ],
    "en": [
      "What is the reciprocal of \\(z=2-i\\)?",
      "Multiplying by the conjugate gives \\(1/z=(2+i)/5\\).",
      "\\((2-i)/5\\)",
      "\\((2+i)/5\\)",
      "\\(2+i\\)",
      "\\((-2+i)/5\\)"
    ]
  },
  "cx22.conway.ch01.q02": {
    "source": [
      "단위원 전체에서 역원 사상 \\(z\\mapsto 1/z\\)와 일치하는 기하적 변환은?",
      "\\(|z|=1\\)이면 \\(z\\bar z=1\\)이어서 \\(1/z=\\bar z\\)이다. 켤레를 취하는 것은 실수축에 대한 반사이다.",
      "원점 대칭",
      "허수축 대칭",
      "실수축 대칭",
      "반시계 방향 90도 회전"
    ],
    "en": [
      "Which geometric transformation agrees with the reciprocal map \\(z\\mapsto 1/z\\) on the entire unit circle?",
      "On \\(|z|=1\\), the equality \\(z\\bar z=1\\) gives \\(1/z=\\bar z\\). Conjugation is reflection across the real axis.",
      "Reflection through the origin",
      "Reflection across the imaginary axis",
      "Reflection across the real axis",
      "Counterclockwise rotation by 90 degrees"
    ]
  },
  "cx22.conway.ch01.q03": {
    "source": [
      "\\(z^6=1\\)의 해 중 실수부가 음수인 해의 개수는? 답은 정수로 입력하라.",
      "편각은 \\(k\\pi/3\\)이며 \\(k=2,3,4\\)에서만 실수부가 음수이다."
    ],
    "en": [
      "How many solutions of \\(z^6=1\\) have negative real part? Enter an integer.",
      "The arguments are \\(k\\pi/3\\); only \\(k=2,3,4\\) give negative real parts."
    ]
  },
  "cx22.conway.ch01.q04": {
    "source": [
      "\\(|z-1|=|z+3|\\)의 자취는?",
      "두 점의 수직이등분선이므로 \\(\\operatorname{Re}z=-1\\)이다.",
      "\\(\\operatorname{Re}z=-1\\)",
      "\\(\\operatorname{Re}z=1\\)",
      "\\(\\operatorname{Im}z=-1\\)",
      "\\(|z|=2\\)"
    ],
    "en": [
      "What is the locus \\(|z-1|=|z+3|\\)?",
      "The perpendicular bisector of the two points is \\(\\operatorname{Re}z=-1\\).",
      "\\(\\operatorname{Re}z=-1\\)",
      "\\(\\operatorname{Re}z=1\\)",
      "\\(\\operatorname{Im}z=-1\\)",
      "\\(|z|=2\\)"
    ]
  },
  "cx22.conway.ch01.q05": {
    "source": [
      "\\(z=1+i\\)일 때 \\(|z^8|\\)을 구하라. 답은 정수로 입력하라.",
      "절댓값의 곱셈성으로 \\((\\sqrt2)^8=16\\)이다."
    ],
    "en": [
      "Find \\(|z^8|\\) for \\(z=1+i\\). Enter an integer.",
      "Multiplicativity of the modulus gives \\((\\sqrt2)^8=16\\)."
    ]
  },
  "cx22.conway.ch01.q06": {
    "source": [
      "\\(w=1/z\\)에서 직선 \\(\\operatorname{Re}z=2\\)의 상은?",
      "\\(w=u+iv\\)라 하면 \\(u/(u^2+v^2)=2\\)이므로 \\((u-1/4)^2+v^2=1/16\\)이다. 역원은 0이 될 수 없으며 나머지 점은 모두 역변환된다.",
      "\\(|w-1/2|=1/2\\)",
      "\\(|w-1/4|=1/4\\)",
      "\\(\\operatorname{Re}w=1/2\\)",
      "\\(|w-1/4|=1/4,\\ w\\ne0\\)"
    ],
    "en": [
      "Under \\(w=1/z\\), what is the image of the line \\(\\operatorname{Re}z=2\\)?",
      "Writing \\(w=u+iv\\) gives \\(u/(u^2+v^2)=2\\), hence \\((u-1/4)^2+v^2=1/16\\). Zero is excluded, and every other point has a preimage.",
      "\\(|w-1/2|=1/2\\)",
      "\\(|w-1/4|=1/4\\)",
      "\\(\\operatorname{Re}w=1/2\\)",
      "\\(|w-1/4|=1/4,\\ w\\ne0\\)"
    ]
  },
  "cx22.conway.ch01.q07": {
    "source": [
      "\\(z^{30}=1\\)이고 \\(z^4\\)의 곱셈 위수가 정확히 5인 복소수 \\(z\\)의 개수는? 답은 정수로 입력하라.",
      "\\(d=\\operatorname{ord}(z)\\)는 30의 약수이고 \\(d/\\gcd(d,4)=5\\)이다. 가능한 위수는 5, 10뿐이다. 각각 원시근이 4개이므로 합은 8이다."
    ],
    "en": [
      "How many complex numbers \\(z\\) satisfy \\(z^{30}=1\\) and have \\(z^4\\) of multiplicative order exactly 5? Enter an integer.",
      "Let \\(d=\\operatorname{ord}(z)\\). Then \\(d\\mid30\\) and \\(d/\\gcd(d,4)=5\\). Only 5 and 10 qualify, each with four primitive roots, giving 8."
    ]
  },
  "cx22.conway.ch01.q08": {
    "source": [
      "0 아닌 복소수 \\(a,b\\)가 \\(|a+b|=|a-b|\\)와 \\(|a+ib|=3|a-ib|\\)를 만족한다. \\(a/b\\)의 가능한 값 전체는?",
      "첫 번째 등식을 제곱하고 빼면 \\(\\operatorname{Re}(a\\bar b)=0\\)이므로 \\(a/b=it\\)인 실수 \\(t\\)가 있다. 두 번째 등식은 \\(|t+1|=3|t-1|\\)이고, 이를 제곱하면 \\((2t-1)(t-2)=0\\)이 된다. 두 근은 모두 원래 등식을 만족한다.",
      "\\(\\{-2i,-i/2\\}\\)",
      "\\(\\{i/2,2i\\}\\)",
      "\\(\\{-i/2,i/2\\}\\)",
      "\\(\\{1/2,2\\}\\)"
    ],
    "en": [
      "Let nonzero complex numbers \\(a,b\\) satisfy \\(|a+b|=|a-b|\\) and \\(|a+ib|=3|a-ib|\\). What is the set of all possible values of \\(a/b\\)?",
      "Squaring and subtracting in the first equality gives \\(\\operatorname{Re}(a\\bar b)=0\\), so \\(a/b=it\\) for real \\(t\\). The second equality reduces to \\(|t+1|=3|t-1|\\), whose square gives \\((2t-1)(t-2)=0\\). Both roots satisfy the original conditions.",
      "\\(\\{-2i,-i/2\\}\\)",
      "\\(\\{i/2,2i\\}\\)",
      "\\(\\{-i/2,i/2\\}\\)",
      "\\(\\{1/2,2\\}\\)"
    ]
  },
  "cx22.conway.ch01.q09": {
    "source": [
      "서로 다른 세 복소수가 한 직선 위에 있고 모두 0이 아니면, 그 역원들도 반드시 한 직선 위에 있다.",
      "반례로 \\(1,1+i,1-i\\)를 택하면 역원은 \\(1,(1-i)/2,(1+i)/2\\)로 일직선 위에 있지 않다.",
      "참",
      "거짓"
    ],
    "en": [
      "If three distinct nonzero complex numbers are collinear, their reciprocals must also be collinear.",
      "Take \\(1,1+i,1-i\\). Their reciprocals \\(1,(1-i)/2,(1+i)/2\\) are not collinear.",
      "True",
      "False"
    ]
  },
  "cx22.conway.ch12.q01": {
    "source": [
      "\\(f(z)=z^2\\)를 열린 단위원판에 제한한 상은?",
      "절댓값은 제곱되며 원판의 모든 점은 원판 안에 제곱근을 갖는다.",
      "열린 단위원판",
      "닫힌 단위원판",
      "원점을 뺀 열린 단위원판",
      "오른쪽 반원판"
    ],
    "en": [
      "What is the image of the open unit disk under \\(f(z)=z^2\\)?",
      "Moduli are squared, and every point of the disk has a square root in the disk.",
      "Open unit disk",
      "Closed unit disk",
      "Punctured open unit disk",
      "Right half of the unit disk"
    ]
  },
  "cx22.conway.ch12.q02": {
    "source": [
      "전해석함수 \\(e^z+2\\)의 상은?",
      "지수함수는 모든 0 아닌 복소수를 취하고 0은 취하지 않는다.",
      "\\(\\mathbb C\\)",
      "\\(\\mathbb C\\setminus\\{0\\}\\)",
      "\\(\\mathbb C\\setminus\\{2\\}\\)",
      "\\(\\{w:\\operatorname{Re}w>2\\}\\)"
    ],
    "en": [
      "What is the range of the entire function \\(e^z+2\\)?",
      "The exponential takes every nonzero complex value but never zero.",
      "\\(\\mathbb C\\)",
      "\\(\\mathbb C\\setminus\\{0\\}\\)",
      "\\(\\mathbb C\\setminus\\{2\\}\\)",
      "\\(\\{w:\\operatorname{Re}w>2\\}\\)"
    ]
  },
  "cx22.conway.ch12.q03": {
    "source": [
      "\\(f(z)=z^4(z-2)\\)에 대해 원점의 충분히 작은 고정 근방에서 충분히 작은 0 아닌 값 \\(w\\)의 서로 다른 원상 개수는? 답은 정수로 입력하라.",
      "원점의 영점 차수는 4이다. 국소 표준형 \\(f=h^4\\)에서 \\(h\\)는 원점 근방의 쌍정칙 좌표이므로 작은 0 아닌 값마다 서로 다른 원상이 4개이다."
    ],
    "en": [
      "For \\(f(z)=z^4(z-2)\\), how many distinct preimages of a sufficiently small nonzero value \\(w\\) lie in a fixed sufficiently small neighborhood of zero? Enter an integer.",
      "The zero has order four. In the local normal form \\(f=h^4\\), the coordinate \\(h\\) is biholomorphic near zero, giving four distinct preimages of each sufficiently small nonzero value."
    ]
  },
  "cx22.conway.ch12.q04": {
    "source": [
      "\\(f(z)=z+1/z\\)를 \\(\\mathbb C\\setminus\\{0\\}\\)에 정의한다. 상은?",
      "임의의 \\(w\\)에 대해 \\(z^2-wz+1=0\\)은 근을 가지며 상수항이 1이므로 근은 0이 아니다.",
      "\\(\\mathbb C\\setminus\\{0\\}\\)",
      "\\(\\mathbb C\\setminus\\{-2,2\\}\\)",
      "\\(\\mathbb C\\setminus[-2,2]\\)",
      "\\(\\mathbb C\\)"
    ],
    "en": [
      "What is the range of \\(f(z)=z+1/z\\) on \\(\\mathbb C\\setminus\\{0\\}\\)?",
      "For every \\(w\\), the equation \\(z^2-wz+1=0\\) has a root, and its constant term ensures no root is zero.",
      "\\(\\mathbb C\\setminus\\{0\\}\\)",
      "\\(\\mathbb C\\setminus\\{-2,2\\}\\)",
      "\\(\\mathbb C\\setminus[-2,2]\\)",
      "\\(\\mathbb C\\)"
    ]
  },
  "cx22.conway.ch12.q05": {
    "source": [
      "\\(f(z)=\\sin z\\)에서 \\(f(z)=0\\)인 점 중 \\(|z|<10\\)인 서로 다른 점의 개수는? 답은 정수로 입력하라.",
      "영점은 \\(k\\pi\\)이며 \\(k=-3,-2,-1,0,1,2,3\\)만 조건을 만족한다."
    ],
    "en": [
      "How many distinct zeros of \\(f(z)=\\sin z\\) satisfy \\(|z|<10\\)? Enter an integer.",
      "The zeros are \\(k\\pi\\), and precisely the integers from -3 through 3 qualify."
    ]
  },
  "cx22.conway.ch12.q06": {
    "source": [
      "\\(D\\)가 0을 포함하는 연결 열린집합이고, 비상수 정칙함수 \\(f:D\\to\\mathbb C\\)가 \\(f(0)=0\\)과 \\(\\operatorname{Re}(e^{f(z)})\\ge0\\)을 만족한다. 반드시 성립하는 것은?",
      "\\(e^f\\)는 도함수가 \\(e^f f^{\\\\prime}\\)이므로 비상수이다. 열린사상 정리에 의해 그 상은 닫힌 오른쪽 반평면의 경계와 만나지 않으므로 \\(\\cos(\\operatorname{Im} f)>0\\)이다. \\(0\\)을 포함하는 연결집합 \\(\\operatorname{Im}f(D)\\)는 양의 코사인의 한 성분인 \\((-\\pi/2,\\pi/2)\\) 안에 있다.",
      "모든 \\(z\\in D\\)에서 \\(\\operatorname{Im} f(z)\\ge0\\)이다.",
      "모든 \\(z\\in D\\)에서 \\(|\\operatorname{Im} f(z)|<\\pi/2\\)이다.",
      "\\(f(D)\\)는 수평 띠 \\(\\{w:|\\operatorname{Im} w|<\\pi/2\\}\\) 전체이다.",
      "모든 \\(z\\in D\\)에서 \\(\\operatorname{Re} f(z)=0\\)이다."
    ],
    "en": [
      "Let \\(D\\) be a connected open set containing 0, and let a nonconstant holomorphic function \\(f:D\\to\\mathbb C\\) satisfy \\(f(0)=0\\) and \\(\\operatorname{Re}(e^{f(z)})\\ge0\\). Which statement must hold?",
      "The derivative \\(e^f f^{\\\\prime}\\) shows that \\(e^f\\) is nonconstant. Its image is open and avoids the boundary of the closed right half-plane, so \\(\\cos(\\operatorname{Im} f)>0\\). The connected set \\(\\operatorname{Im} f(D)\\) contains 0 and hence stays in the component \\((-\\pi/2,\\pi/2)\\) of the set where cosine is positive.",
      "\\(\\operatorname{Im} f(z)\\ge0\\) for all \\(z\\in D\\).",
      "\\(|\\operatorname{Im} f(z)|<\\pi/2\\) for all \\(z\\in D\\).",
      "\\(f(D)\\) is the whole horizontal strip \\(\\{w:|\\operatorname{Im} w|<\\pi/2\\}\\).",
      "\\(\\operatorname{Re} f(z)=0\\) for all \\(z\\in D\\)."
    ]
  },
  "cx22.conway.ch12.q07": {
    "source": [
      "전해석함수 \\(f\\)가 \\(e^{f(z)}=e^{3z}\\), \\(f(0)=4\\pi i\\)를 만족한다. \\(f(1)=3+2\\pi i k\\)에서 정수 \\(k\\)를 구하라.",
      "\\(f(z)-3z\\)의 상은 이산집합 \\(2\\pi i\\mathbb Z\\)에 포함된다. 연결성 또는 열린사상 정리로 상수이고 초기값으로 \\(4\\pi i\\)이다."
    ],
    "en": [
      "An entire function satisfies \\(e^{f(z)}=e^{3z}\\) and \\(f(0)=4\\pi i\\). Find the integer \\(k\\) in \\(f(1)=3+2\\pi i k\\).",
      "The image of \\(f(z)-3z\\) lies in the discrete set \\(2\\pi i\\mathbb Z\\). Connectedness or the open mapping theorem forces it to be constant, equal to \\(4\\pi i\\)."
    ]
  },
  "cx22.conway.ch12.q08": {
    "source": [
      "전해석함수 \\(f\\)에 대해 \\(G(z)=f(z)+1/f(z)\\)가 모든 복소수에서 정칙이며 값 2를 취하지 않는다고 하자. \\(f\\)에 대해 반드시 성립하는 것은?",
      "\\(f\\)의 영점에서는 \\(1/f\\)의 극을 \\(f\\)가 상쇄하지 못하므로 \\(f\\)는 0을 취하지 않는다. 또한 \\(G-2=(f-1)^2/f\\)이므로 \\(f\\)는 1도 취하지 않는다. 소 피카르 정리에 따라 \\(f\\)는 상수이다.",
      "\\(f\\)는 \\(0\\)을 적어도 한 번 취한다.",
      "\\(f\\)는 차수 1의 다항식이다.",
      "\\(f\\)는 상수이다.",
      "\\(f\\)는 \\(1\\)을 적어도 한 번 취한다."
    ],
    "en": [
      "Let \\(f\\) be entire. Suppose \\(G(z)=f(z)+1/f(z)\\) is holomorphic on the whole plane and omits the value 2. What must hold for \\(f\\)?",
      "At any zero of \\(f\\), its reciprocal would have a pole that \\(f\\) cannot cancel, so \\(f\\) omits 0. As \\(G-2=(f-1)^2/f\\), the function \\(f\\) also omits 1. Little Picard’s theorem forces \\(f\\) to be constant.",
      "\\(f\\) takes \\(0\\) at least once.",
      "\\(f\\) is a polynomial of degree one.",
      "\\(f\\) is constant.",
      "\\(f\\) takes \\(1\\) at least once."
    ]
  },
  "cx22.conway.ch12.q09": {
    "source": [
      "연결성을 가정하지 않은 열린집합 위에서도, 전체적으로 비상수인 해석함수는 반드시 열린사상이다.",
      "서로소인 두 열린 원판에서 각각 \\(f=0\\)과 \\(f=1\\)로 정의하면 해석적이고 전체적으로 비상수이지만 각 원판의 상은 한 점이다.",
      "참",
      "거짓"
    ],
    "en": [
      "On an open set not assumed connected, a globally nonconstant holomorphic function must be an open map.",
      "Define \\(f=0\\) and \\(f=1\\) on two disjoint open disks, respectively. The function is holomorphic and globally nonconstant, but each disk has a singleton image.",
      "True",
      "False"
    ]
  }
});
