// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "mt30.rudin.ch14.q01": {
    "source": [
      "\\(f(z)=z^2\\)가 국소적으로 등각이 아닌 점은?",
      "\\(f^{\\prime}(z)=2z\\)는 원점에서만 0이다.",
      "0",
      "1",
      "-1",
      "\\(i\\)"
    ],
    "en": [
      "At which point is \\(f(z)=z^2\\) not locally conformal?",
      "\\(f^{\\prime}(z)=2z\\) vanishes only at the origin.",
      "0",
      "1",
      "-1",
      "\\(i\\)"
    ]
  },
  "mt30.rudin.ch14.q02": {
    "source": [
      "우반평면의 등각 자기동형 중 \\(1/3\\)과 \\(3\\)을 서로 바꾸는 사상은?",
      "역수 사상은 실수부가 \\(x>0\\)인 점을 실수부 \\(x/(x^2+y^2)>0\\)인 점으로 보내고 자기 자신이 역이다. 두 점을 서로 바꾸며, 나머지 보기는 \\(3\\)을 \\(1/3\\)으로 보내지 않는다.",
      "\\(9z\\)",
      "\\(1/z\\)",
      "\\(z+8/3\\)",
      "\\(-1/z\\)"
    ],
    "en": [
      "Which map is a conformal bijection of the right half-plane onto itself and interchanges \\(1/3\\) and \\(3\\)?",
      "Inversion sends \\(x+iy\\) to a point with real part \\(x/(x^2+y^2)>0\\), is its own inverse, and swaps the two points. The other choices do not send \\(3\\) to \\(1/3\\).",
      "\\(9z\\)",
      "\\(1/z\\)",
      "\\(z+8/3\\)",
      "\\(-1/z\\)"
    ]
  },
  "mt30.rudin.ch14.q03": {
    "source": [
      "단위원판의 자기동형 \\(f\\)가 \\(f(0)=0\\)을 만족한다. 가능한 형태는?",
      "Schwarz 보조정리를 사상과 역함수에 적용하면 회전이다.",
      "\\(z^2\\)",
      "\\(z/2\\)",
      "\\(e^{i\\theta}z\\), \\(\\theta\\in\\mathbb R\\)",
      "\\(z+1\\)"
    ],
    "en": [
      "An automorphism \\(f\\) of the unit disk fixes 0. What form can it have?",
      "Applying Schwarz’s lemma to the map and its inverse gives a rotation.",
      "\\(z^2\\)",
      "\\(z/2\\)",
      "\\(e^{i\\theta}z\\), \\(\\theta\\in\\mathbb R\\)",
      "\\(z+1\\)"
    ]
  },
  "mt30.rudin.ch14.q04": {
    "source": [
      "\\(f(z)=3z+2i\\)의 실수 Jacobian 행렬식은? 답은 정수로 입력하라.",
      "정칙함수의 Jacobian은 \\(|f^{\\prime}|^2=9\\)이다."
    ],
    "en": [
      "What is the real Jacobian determinant of \\(f(z)=3z+2i\\)? Enter an integer.",
      "The Jacobian of a holomorphic map is \\(|f^{\\prime}|^2=9\\)."
    ]
  },
  "mt30.rudin.ch14.q05": {
    "source": [
      "부채꼴 \\(0<\\arg z<\\pi/5\\)를 상반평면으로 등각 전단사시키는 양의 정수 거듭제곱 \\(z^n\\)의 지수는?",
      "각도 범위가 \\((0,n\\pi/5)\\)이므로 전단사 조건은 \\(n=5\\)이다."
    ],
    "en": [
      "Find the positive integer exponent \\(n\\) for which \\(z^n\\) maps the sector \\(0<\\arg z<\\pi/5\\) conformally onto the upper half-plane.",
      "The argument range is \\((0,n\\pi/5)\\), so bijectivity requires \\(n=5\\)."
    ]
  },
  "mt30.rudin.ch14.q06": {
    "source": [
      "단위원판에서 \\(f(0)=1/2\\)인 정칙 자기 사상 중 \\(|f^{\\prime}(0)|\\)의 최댓값은?",
      "\\(g=(f-1/2)/(1-f/2)\\)에 Schwarz 보조정리를 적용하면 \\(|f^{\\prime}(0)|\\le3/4\\)이다. 역 원판 자기동형으로 등호를 달성한다.",
      "\\(1/4\\)",
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(3/4\\)"
    ],
    "en": [
      "Among holomorphic self-maps of the unit disk with \\(f(0)=1/2\\), what is the maximum of \\(|f^{\\prime}(0)|\\)?",
      "Apply Schwarz’s lemma to \\(g=(f-1/2)/(1-f/2)\\) to obtain \\(|f^{\\prime}(0)|\\le3/4\\). The inverse disk automorphism attains equality.",
      "\\(1/4\\)",
      "\\(1/2\\)",
      "\\(1\\)",
      "\\(3/4\\)"
    ]
  },
  "mt30.rudin.ch14.q07": {
    "source": [
      "천공 원판 \\(0<|z|<1\\)과 단위원판 사이에 등각 전단사가 없는 이유로 옳은 것은?",
      "그러한 사상은 유계이므로 원점에서 제거 가능하다. 연장값은 최대절댓값 원리에 의해 원판 내부에 있고, 전사성 때문에 다른 점에서도 같은 값을 갖는다. 이는 국소 개방성과 천공 원판에서의 단사성에 모순이다.",
      "두 영역 모두 유계이기 때문이다.",
      "제거 가능 특이점과 개방사상 정리가 단사성에 모순을 준다.",
      "천공 원판에는 정칙함수가 없다.",
      "단위원판은 연결되지 않는다."
    ],
    "en": [
      "Which argument correctly rules out a conformal bijection between the punctured disk and the unit disk?",
      "A bounded map extends across 0. Its extended value lies inside the disk by the maximum modulus principle and is attained elsewhere by surjectivity. Local openness then contradicts injectivity on the punctured disk.",
      "Both domains are bounded.",
      "Removability and the open mapping theorem contradict injectivity.",
      "The punctured disk admits no holomorphic functions.",
      "The unit disk is disconnected."
    ]
  },
  "mt30.rudin.ch14.q08": {
    "source": [
      "\\(f\\)가 단위원판에서 \\(\\operatorname{Re}w>0\\)으로의 등각 전단사이고 \\(f(0)=2\\), \\(f^{\\prime}(0)>0\\)이다. \\(f^{\\prime\\prime}(0)\\)은? 답은 정수로 입력하라.",
      "\\((f-2)/(f+2)\\)는 원점을 고정하는 원판 자기동형이며 도함수가 양수이므로 항등이다. 따라서 \\(f=2(1+z)/(1-z)=2+4z+4z^2+\\cdots\\)이다."
    ],
    "en": [
      "Let \\(f\\) be a conformal bijection from the unit disk onto \\(\\operatorname{Re}w>0\\), with \\(f(0)=2\\) and \\(f^{\\prime}(0)>0\\). Find \\(f^{\\prime\\prime}(0)\\). Enter an integer.",
      "The disk automorphism \\((f-2)/(f+2)\\) fixes 0 and has positive derivative, so it is the identity. Thus \\(f=2(1+z)/(1-z)=2+4z+4z^2+\\cdots\\)."
    ]
  },
  "mt30.rudin.ch14.q09": {
    "source": [
      "단순연결 영역에서 도함수가 어디서나 0이 아닌 정칙함수는 반드시 단사이다.",
      "\\(e^z\\)는 복소평면에서 도함수가 0이 아니지만 \\(2\\pi i\\) 주기를 갖는다.",
      "참",
      "거짓"
    ],
    "en": [
      "A holomorphic function on a simply connected domain whose derivative never vanishes must be injective.",
      "\\(e^z\\) has nonvanishing derivative on the complex plane but is \\(2\\pi i\\)-periodic.",
      "True",
      "False"
    ]
  },
  "mt30.rudin.ch15.q01": {
    "source": [
      "\\(z^3\\sin z\\)의 원점 영점 차수는?",
      "\\(\\sin z=z+O(z^3)\\)이므로 차수는 4이다.",
      "2",
      "3",
      "4",
      "5"
    ],
    "en": [
      "What is the order of the zero of \\(z^3\\sin z\\) at 0?",
      "Since \\(\\sin z=z+O(z^3)\\), the order is 4.",
      "2",
      "3",
      "4",
      "5"
    ]
  },
  "mt30.rudin.ch15.q02": {
    "source": [
      "항등적으로 0이 아닌 정칙함수의 영점이 정의역 내부에 집적될 수 없는 정리는?",
      "항등정리에 따르면 내부 집적점이 있으면 함수는 항등적으로 0이다.",
      "항등정리",
      "Liouville 정리",
      "Schwarz 보조정리",
      "Riemann 사상 정리"
    ],
    "en": [
      "Which theorem rules out an interior accumulation point of zeros of a nonzero holomorphic function on a domain?",
      "The identity theorem forces the function to vanish identically if its zeros accumulate inside the domain.",
      "Identity theorem",
      "Liouville’s theorem",
      "Schwarz’s lemma",
      "Riemann mapping theorem"
    ]
  },
  "mt30.rudin.ch15.q03": {
    "source": [
      "\\(|z^3|<8\\)이라는 부등식만으로 \\(z^3-8\\)이 영이 아님을 보장할 수 있는 원은?",
      "보기 중 \\(|z|=3/2\\)에서만 \\(|z|^3<8\\)이므로 역삼각부등식이 적용된다.",
      "\\(|z|=2\\)",
      "\\(|z|=3\\)",
      "\\(|z|=4\\)",
      "\\(|z|=3/2\\)"
    ],
    "en": [
      "On which circle is \\(z^3-8\\) guaranteed nonvanishing solely from \\(|z^3|<8\\)?",
      "On the listed circles only \\(|z|=3/2\\) gives \\(|z|^3<8\\), so the reverse triangle inequality applies there.",
      "\\(|z|=2\\)",
      "\\(|z|=3\\)",
      "\\(|z|=4\\)",
      "\\(|z|=3/2\\)"
    ]
  },
  "mt30.rudin.ch15.q04": {
    "source": [
      "\\(f(z)=(z-1)^3(z+2)^2\\)에 대해 양의 방향 원 \\(|z|=3/2\\)에서 \\((2\\pi i)^{-1}\\int f^{\\prime}/f\\,dz\\)의 값은? 답은 정수로 입력하라.",
      "편각 원리에 의해 내부 영점 1의 중복도 3을 센다."
    ],
    "en": [
      "For \\(f(z)=(z-1)^3(z+2)^2\\), evaluate \\((2\\pi i)^{-1}\\int f^{\\prime}/f\\,dz\\) around the positively oriented circle \\(|z|=3/2\\). Enter an integer.",
      "By the argument principle, only the zero at 1 contributes, with multiplicity 3."
    ]
  },
  "mt30.rudin.ch15.q05": {
    "source": [
      "\\(f(z)=z^2(z+2)\\)의 영점 중 열린 좌반평면에 속하는 영점만 중복도를 포함하여 모두 더하라. 답은 정수로 입력하라.",
      "이중영점 \\(0\\)은 경계에 있으므로 단순영점 \\(-2\\)만 기여한다."
    ],
    "en": [
      "Let \\(f(z)=z^2(z+2)\\). What is the sum of its zeros, counted with multiplicity and including only the zeros in the open left half-plane? Enter an integer.",
      "The double zero at \\(0\\) lies on the boundary, so only the simple zero at \\(-2\\) contributes."
    ]
  },
  "mt30.rudin.ch15.q06": {
    "source": [
      "유계이고 항등적으로 0이 아닌 단위원판 정칙함수의 영점열이 될 수 있는 것은? \\(n\\ge2\\)이고 각 영점은 단순하다.",
      "Blaschke 조건 \\(\\sum_n(1-|a_n|)<\\infty\\)이 필요충분하다. 두 번째 열만 원판 내부의 서로 다른 점들로 이루어지고 이 급수가 수렴한다.",
      "\\(1-1/n\\)",
      "\\(1-1/n^2\\)",
      "\\(1/n\\)",
      "\\(e^{i/n}\\)"
    ],
    "en": [
      "Which sequence can be the full zero sequence of a bounded, nonzero holomorphic function on the unit disk? Here \\(n\\ge2\\) and all zeros are simple.",
      "The Blaschke condition \\(\\sum_n(1-|a_n|)<\\infty\\) is necessary and sufficient. Only the second sequence consists of distinct interior points and satisfies it.",
      "\\(1-1/n\\)",
      "\\(1-1/n^2\\)",
      "\\(1/n\\)",
      "\\(e^{i/n}\\)"
    ]
  },
  "mt30.rudin.ch15.q07": {
    "source": [
      "전해석함수 \\(f\\)가 영점이 없고 \\(|f(z)|\\le e^{2|z|+1}\\)을 만족한다. 반드시 성립하는 것은?",
      "Hadamard 인수분해 정리에 의해 성장 차수가 1 이하이고 영점이 없으므로 \\(f=e^{az+b}\\)이다. 상수함수도 포함된다.",
      "\\(f\\equiv1\\)",
      "\\(f(z)=az+b\\), \\(a\\ne0\\)",
      "\\(f(z)=e^{az+b}\\)",
      "\\(f(z)=e^{z^2}\\)"
    ],
    "en": [
      "An entire function \\(f\\) has no zeros and satisfies \\(|f(z)|\\le e^{2|z|+1}\\). What must hold?",
      "By Hadamard factorization, the order is at most one and the zero set is empty, so \\(f=e^{az+b}\\), including the constant case.",
      "\\(f\\equiv1\\)",
      "\\(f(z)=az+b\\), \\(a\\ne0\\)",
      "\\(f(z)=e^{az+b}\\)",
      "\\(f(z)=e^{z^2}\\)"
    ]
  },
  "mt30.rudin.ch15.q08": {
    "source": [
      "\\(f(z)=e^z-1-z\\)의 원점 Taylor 전개에서 영이 아닌 첫 항을 \\(P(z)\\)라 하자. \\(|z|<1/2\\)에서 \\(f(z)+1/100\\)의 영점 개수를 중복도를 포함하여 구하라. 답은 정수로 입력하라.",
      "\\(P(z)=z^2/2\\)의 경계 절댓값은 \\(1/8\\)이다. \\(n\\ge3\\)이면 \\(n!\\ge6\\)이므로 나머지 항의 절댓값 합은 \\(\\frac16\\sum_{n\\ge3}2^{-n}=1/24\\) 이하이다. 여기에 \\(1/100\\)을 더해도 \\(1/8\\)보다 작으므로 루셰 정리에 의해 영점은 두 개이다."
    ],
    "en": [
      "For \\(f(z)=e^z-1-z\\), let \\(P(z)\\) be its first nonzero Taylor term at \\(0\\). Find the number of zeros of \\(f(z)+1/100\\) in \\(|z|<1/2\\), counted with multiplicity. Enter an integer.",
      "\\(P(z)=z^2/2\\) has modulus \\(1/8\\) on the circle. For \\(n\\ge3\\), \\(n!\\ge6\\), so the sum of the remaining terms is at most \\(\\frac16\\sum_{n\\ge3}2^{-n}=1/24\\). Adding \\(1/100\\) still gives a bound less than \\(1/8\\); Rouché’s theorem gives two zeros."
    ]
  },
  "mt30.rudin.ch15.q09": {
    "source": [
      "단위원판에서 정칙함수열 \\(f_n\\)이 콤팩트 집합마다 균등하게 항등적으로 0이 아닌 함수 \\(f\\)로 수렴한다. 모든 \\(f_n\\)이 영점이 없으면 \\(f\\)도 영점이 없다.",
      "Hurwitz 정리이다. 만약 극한에 영점이 있으면 작은 원에서 Rouché 정리를 적용하여 충분히 큰 \\(n\\)에 대해 영점이 존재함을 얻는다.",
      "참",
      "거짓"
    ],
    "en": [
      "Holomorphic functions \\(f_n\\) on the unit disk converge locally uniformly to a function \\(f\\) that is not identically zero. If every \\(f_n\\) is zero-free, then so is \\(f\\).",
      "This is Hurwitz’s theorem. If the limit had a zero, Rouché’s theorem on a small circle would force zeros of \\(f_n\\) for sufficiently large \\(n\\).",
      "True",
      "False"
    ]
  }
});
