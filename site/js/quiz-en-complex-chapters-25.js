// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx25.simon.ch08.q01": {
    "source": [
      "단위원판에서 \\(f(z)=(z-a)/(1-az)\\), \\(a\\in(-1,1)\\)이다. \\(f(1/2)=0\\)이면 \\(f(0)\\)은?",
      "분자가 영이므로 \\(a=1/2\\)이고 \\(f(0)=-1/2\\)이다.",
      "\\(1/2\\)",
      "\\(-1/2\\)",
      "\\(0\\)",
      "\\(2\\)"
    ],
    "en": [
      "On the unit disk let \\(f(z)=(z-a)/(1-az)\\), \\(a\\in(-1,1)\\). If \\(f(1/2)=0\\), what is \\(f(0)\\)?",
      "The numerator vanishes, so \\(a=1/2\\) and \\(f(0)=-1/2\\).",
      "\\(1/2\\)",
      "\\(-1/2\\)",
      "\\(0\\)",
      "\\(2\\)"
    ]
  },
  "cx25.simon.ch08.q02": {
    "source": [
      "상반평면을 단위원판으로 보내고 \\(i\\)를 0으로 보내는 등각 전단사 중 \\(f(2i)>0\\)인 것은?",
      "\\((z-i)/(z+i)\\)는 요구된 전단사이고 \\(2i\\)에서 값이 \\(1/3\\)이다. 다른 회전은 양의 실수 조건을 만족하지 않는다.",
      "\\((i-z)/(z+i)\\)",
      "\\(i(z-i)/(z+i)\\)",
      "\\((z-i)/(z+i)\\)",
      "\\((z+i)/(z-i)\\)"
    ],
    "en": [
      "Which conformal bijection from the upper half-plane onto the unit disk sends \\(i\\) to zero and satisfies \\(f(2i)>0\\)?",
      "The map \\((z-i)/(z+i)\\) is the required bijection and takes the value \\(1/3\\) at \\(2i\\). No other rotation satisfies the positive-real condition.",
      "\\((i-z)/(z+i)\\)",
      "\\(i(z-i)/(z+i)\\)",
      "\\((z-i)/(z+i)\\)",
      "\\((z+i)/(z-i)\\)"
    ]
  },
  "cx25.simon.ch08.q03": {
    "source": [
      "띠 영역 \\(0<\\operatorname{Im}z<\\pi\\)에서 \\(e^z\\)의 상은?",
      "절댓값은 모든 양수이고 편각은 \\((0,\\pi)\\)를 정확히 한 번 돈다.",
      "상반평면",
      "우반평면",
      "뚫린 평면",
      "단위원판"
    ],
    "en": [
      "What is the image of the strip \\(0<\\operatorname{Im}z<\\pi\\) under \\(e^z\\)?",
      "The modulus ranges over all positive numbers and the argument ranges exactly once over \\((0,\\pi)\\).",
      "Upper half-plane",
      "Right half-plane",
      "Punctured plane",
      "Unit disk"
    ]
  },
  "cx25.simon.ch08.q04": {
    "source": [
      "\\(|z|<4\\)에서 단위원판으로 가는 등각 전단사 \\(f\\)가 \\(f(0)=0, f'(0)>0\\)을 만족한다. \\(1/f'(0)\\)은? 답은 정수로 입력하라.",
      "Schwarz 보조정리를 정방향과 역방향에 적용하면 \\(f(z)=z/4\\)이다."
    ],
    "en": [
      "A conformal bijection \\(f\\) from \\(|z|<4\\) onto the unit disk satisfies \\(f(0)=0, f'(0)>0\\). Find \\(1/f'(0)\\). Enter an integer.",
      "Applying Schwarz’s lemma to the normalized map and its inverse gives \\(f(z)=z/4\\)."
    ]
  },
  "cx25.simon.ch08.q05": {
    "source": [
      "\\(f(z)=z^2\\)는 \\(1<|z|<2\\)의 모든 점에서 도함수가 영이 아니므로 이 영역에서 단사이다.",
      "\\(z\\)와 \\(-z\\)는 서로 다르지만 상이 같다. 국소 단사성과 전역 단사성은 다르다.",
      "참",
      "거짓"
    ],
    "en": [
      "Since \\(f(z)=z^2\\) has nonzero derivative everywhere on \\(1<|z|<2\\), it is injective there.",
      "The distinct points \\(z\\) and \\(-z\\) have the same image. Local and global injectivity differ.",
      "True",
      "False"
    ]
  },
  "cx25.simon.ch08.q06": {
    "source": [
      "단위원판의 자기동형 \\(f\\)가 \\(f(1/3)=0\\), \\(f(0)=i/3\\)을 만족한다. \\(f(1/2)\\)는?",
      "표준 자기동형에 회전을 곱하면 \\(f(z)=-i(z-1/3)/(1-z/3)\\)이다. 대입하면 \\(-i/5\\)이다.",
      "\\(i/5\\)",
      "\\(-i/6\\)",
      "\\(1/5\\)",
      "\\(-i/5\\)"
    ],
    "en": [
      "A disk automorphism \\(f\\) satisfies \\(f(1/3)=0\\) and \\(f(0)=i/3\\). Find \\(f(1/2)\\).",
      "The standard automorphism followed by a rotation gives \\(f(z)=-i(z-1/3)/(1-z/3)\\). Substitution gives \\(-i/5\\).",
      "\\(i/5\\)",
      "\\(-i/6\\)",
      "\\(1/5\\)",
      "\\(-i/5\\)"
    ]
  },
  "cx25.simon.ch08.q07": {
    "source": [
      "단위원판의 정칙 자기 사상 \\(g\\)가 \\(g(0)=0, g(1/2)=1/4\\)를 만족한다. 가능한 것은?",
      "\\(g(z)=z^2\\)는 조건을 만족하고 원점에서 임계점을 갖는다. 자기동형이면 회전이어야 하고, 상수 및 도함수 절댓값 1인 경우도 불가능하다.",
      "자기동형이다",
      "원점에서 임계점을 갖는다",
      "상수이다",
      "\\(|g'(0)|=1\\)"
    ],
    "en": [
      "A holomorphic self-map \\(g\\) of the unit disk satisfies \\(g(0)=0, g(1/2)=1/4\\). Which is possible?",
      "The map \\(g(z)=z^2\\) meets the conditions and has a critical point at zero. An automorphism fixing zero must be a rotation; a constant map or derivative of modulus one is also impossible.",
      "It is an automorphism",
      "It has a critical point at zero",
      "It is constant",
      "\\(|g'(0)|=1\\)"
    ]
  },
  "cx25.simon.ch08.q08": {
    "source": [
      "우반평면을 단위원판으로 보내는 등각 전단사 \\(f\\)가 \\(f(3+2i)=0\\)이고 \\(f(1+2i)\\)가 음의 실수임을 만족한다. \\(f(z)=1/2\\)를 만족하는 유일한 점 \\(z\\)의 실수부를 정수로 구하라.",
      "\\(z\\mapsto z-2i\\)로 먼저 평행이동하면 영점이 3인 표준 사상과 회전으로 \\(f(z)=e^{i\\theta}(z-2i-3)/(z-2i+3)\\)를 얻는다. \\(1+2i\\)에서 분수의 값은 \\(-1/2\\)이므로 회전 인자는 1이고, \\(f(z)=1/2\\)를 풀면 \\(z=9+2i\\)이다."
    ],
    "en": [
      "A conformal bijection \\(f\\) from the right half-plane onto the unit disk satisfies \\(f(3+2i)=0\\) and \\(f(1+2i)\\) is negative real. Find the real part of the unique point \\(z\\) such that \\(f(z)=1/2\\). Enter an integer.",
      "Translating by \\(z\\mapsto z-2i\\) and using the standard map with zero at 3 gives \\(f(z)=e^{i\\theta}(z-2i-3)/(z-2i+3)\\). At \\(1+2i\\), the fractional factor is \\(-1/2\\), so the rotation factor is 1; solving \\(f(z)=1/2\\) gives \\(z=9+2i\\)."
    ]
  },
  "cx25.simon.ch08.q09": {
    "source": [
      "영역 \\(0<\\operatorname{Im}z<\\pi/2\\)에서 단위원판으로 가는 등각 전단사 \\(f\\)가 \\(f(i\\pi/4)=0\\)을 만족한다. \\(|f'(i\\pi/4)|\\)는? 답은 정수로 입력하라.",
      "\\(e^{2z}\\)는 상반평면으로 보내고 지정점을 \\(i\\)로 보낸다. Cayley 사상의 그 점에서 도함수 절댓값은 \\(1/2\\), 지수 사상의 것은 2이다. 회전은 절댓값을 바꾸지 않는다."
    ],
    "en": [
      "A conformal bijection \\(f\\) from \\(0<\\operatorname{Im}z<\\pi/2\\) onto the unit disk satisfies \\(f(i\\pi/4)=0\\). Find \\(|f'(i\\pi/4)|\\). Enter an integer.",
      "The map \\(e^{2z}\\) maps onto the upper half-plane and sends the specified point to \\(i\\). The Cayley map has derivative modulus \\(1/2\\) there, and the exponential map has derivative modulus 2. Rotation does not change the modulus."
    ]
  },
  "cx25.simon.ch09.q01": {
    "source": [
      "\\(f(z)=\\sin z-z\\)의 원점 영점 차수는?",
      "Taylor 전개의 첫 비영항은 \\(-z^3/6\\)이다.",
      "1",
      "2",
      "3",
      "4"
    ],
    "en": [
      "What is the order of the zero of \\(f(z)=\\sin z-z\\) at zero?",
      "The first nonzero Taylor term is \\(-z^3/6\\).",
      "1",
      "2",
      "3",
      "4"
    ]
  },
  "cx25.simon.ch09.q02": {
    "source": [
      "\\(\\prod_{n=1}^{\\infty}(1-z/n^2)\\)에 대한 옳은 설명은?",
      "모든 콤팩트에서 \\(\\sum |z|/n^2\\)가 균등수렴한다. 인수의 영점 이외에서는 곱이 영이 아니고 각 영점은 단순하다.",
      "전해석함수이며 양의 제곱수에서 단순 영점을 갖는다",
      "모든 점에서 영이다",
      "원점에서 극을 갖는다",
      "모든 양의 정수에서 영이다"
    ],
    "en": [
      "Which statement about \\(\\prod_{n=1}^{\\infty}(1-z/n^2)\\) is correct?",
      "The series \\(\\sum |z|/n^2\\) converges uniformly on compact sets. The product is nonzero away from factor zeros, each of which is simple.",
      "It is entire with simple zeros at positive squares",
      "It vanishes everywhere",
      "It has a pole at zero",
      "It vanishes at every positive integer"
    ]
  },
  "cx25.simon.ch09.q03": {
    "source": [
      "전해석함수 \\(f\\)의 영점에 \\(1/n\\)이 모두 포함된다. 반드시 성립하는 것은?",
      "영점이 정의역 내부의 원점에 집적하므로 항등정리에 의해 항등적으로 영이다.",
      "\\(f'(0)\\ne0\\)",
      "원점은 단순 영점이다",
      "원점은 극이다",
      "\\(f\\equiv0\\)"
    ],
    "en": [
      "An entire function \\(f\\) vanishes at every \\(1/n\\) for positive integers \\(n\\). What must hold?",
      "The zeros accumulate at zero inside the domain, so the identity theorem implies that the function is identically zero.",
      "\\(f'(0)\\ne0\\)",
      "Zero is a simple zero",
      "Zero is a pole",
      "\\(f\\equiv0\\)"
    ]
  },
  "cx25.simon.ch09.q04": {
    "source": [
      "\\(f(z)=(e^z-1)^2(z-2)^4\\)의 \\(|z|<3\\) 안의 영점 수를 중복도와 함께 구하라. 답은 정수로 입력하라.",
      "지수 인수의 영점은 \\(2\\pi i k\\)이고 원점만 포함된다. 원점 차수 2와 2에서의 차수 4를 합한다."
    ],
    "en": [
      "Count the zeros of \\(f(z)=(e^z-1)^2(z-2)^4\\) in \\(|z|<3\\), with multiplicity. Enter an integer.",
      "The exponential factor vanishes at \\(2\\pi i k\\), of which only zero lies inside. Add order 2 at zero and order 4 at 2."
    ]
  },
  "cx25.simon.ch09.q05": {
    "source": [
      "두 전해석함수가 같은 영점을 같은 중복도로 가지면 반드시 상수배 관계이다.",
      "\\(z\\)와 \\(ze^z\\)는 같은 단순 영점을 갖지만 비가 상수가 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "Two entire functions with the same zeros and multiplicities must be constant multiples of each other.",
      "The functions \\(z\\) and \\(ze^z\\) have the same simple zero but their quotient is not constant.",
      "True",
      "False"
    ]
  },
  "cx25.simon.ch09.q06": {
    "source": [
      "\\(E_p(w)=(1-w)\\exp(\\sum_{j=1}^p w^j/j)\\)라 하자. \\(\\prod_{n\\ge1}E_p(z/\\sqrt n)\\)가 콤팩트에서 균등수렴하여 원점에서 1인 전해석함수를 만드는 최소 비음 정수 \\(p\\)는?",
      "로그의 첫 항은 \\(-w^{p+1}/(p+1)\\)이다. \\(p=2\\)이면 \\(\\sum n^{-3/2}\\)로 수렴한다. \\(p=0,1\\)은 고정된 작은 양의 실수에서 로그 합이 음의 무한대로 발산하여 곱이 영이 된다. 원점 근방 연속성과 모순이다.",
      "0",
      "1",
      "2",
      "3"
    ],
    "en": [
      "Let \\(E_p(w)=(1-w)\\exp(\\sum_{j=1}^p w^j/j)\\). What is the least nonnegative integer \\(p\\) for which \\(\\prod_{n\\ge1}E_p(z/\\sqrt n)\\) converges locally uniformly to an entire function equal to 1 at zero?",
      "The leading logarithmic term is \\(-w^{p+1}/(p+1)\\). For \\(p=2\\), convergence follows from \\(\\sum n^{-3/2}\\). For \\(p=0,1\\), at every sufficiently small positive real argument the logarithmic sum diverges to negative infinity, giving zero and contradicting continuity at zero.",
      "0",
      "1",
      "2",
      "3"
    ]
  },
  "cx25.simon.ch09.q07": {
    "source": [
      "\\(P(z)=\\prod_{n\\ge1}(1-z^2/n^2)\\)라 하자. \\(P(z+1)/P(z)\\)의 제거가능 특이점을 채웠을 때, 평면에서 영점과 극은 각각 어디에 있는가?",
      "곱은 국소균등수렴하고 \\(\\mathbb Z\\setminus\\{0\\}\\)에서만 단순 영점을 갖는다. 분자의 단순 영점 집합은 \\(\\mathbb Z\\setminus\\{-1\\}\\)이므로 공통 영점은 모두 상쇄된다. 따라서 \\(0\\)에는 단순 영점, \\(-1\\)에는 단순 극만 남는다.",
      "\\(-1\\)에서만 단순 영점, \\(0\\)에서만 단순 극",
      "\\(0\\)에서만 단순 영점, \\(-1\\)에서만 단순 극",
      "\\(-1\\)과 \\(0\\)에서 단순 영점, 극 없음",
      "영점 없음, \\(-1\\)과 \\(0\\)에서 단순 극"
    ],
    "en": [
      "Let \\(P(z)=\\prod_{n\\ge1}(1-z^2/n^2)\\). After filling in the removable singularities of \\(P(z+1)/P(z)\\), where are its zeros and poles in the plane?",
      "The product converges locally uniformly and has simple zeros exactly at \\(\\mathbb Z\\setminus\\{0\\}\\). The numerator has simple zeros at \\(\\mathbb Z\\setminus\\{-1\\}\\), so the common zeros all cancel. Only a simple zero at \\(0\\) and a simple pole at \\(-1\\) remain.",
      "Only a simple zero at \\(-1\\) and a simple pole at \\(0\\)",
      "Only a simple zero at \\(0\\) and a simple pole at \\(-1\\)",
      "Simple zeros at \\(-1\\) and \\(0\\), with no poles",
      "No zeros, and simple poles at \\(-1\\) and \\(0\\)"
    ]
  },
  "cx25.simon.ch09.q08": {
    "source": [
      "\\(P(z)=\\prod_{n\\ge1}(1-z/2^n)\\)라 하자. \\(P(2z)/P(z)\\)를 제거가능 특이점에서 연장한 함수의 \\(z=-7\\)에서의 값은? 답은 정수로 입력하라.",
      "기하급수에 의해 국소균등수렴한다. 인덱스를 옮기면 \\(P(2z)=(1-z)P(z)\\)이므로 연장된 비는 \\(1-z\\)이다."
    ],
    "en": [
      "Let \\(P(z)=\\prod_{n\\ge1}(1-z/2^n)\\). Evaluate the removable extension of \\(P(2z)/P(z)\\) at \\(z=-7\\). Enter an integer.",
      "Geometric summability gives local uniform convergence. Shifting indices yields \\(P(2z)=(1-z)P(z)\\), so the extended quotient is \\(1-z\\)."
    ]
  },
  "cx25.simon.ch09.q09": {
    "source": [
      "\\(F(z)=z^2\\prod_{n\\ge1}(1-z^2/n^4)^n\\)의 \\(|z|<10\\) 안의 영점 수를 중복도와 함께 구하라. 답은 정수로 입력하라.",
      "콤팩트에서 로그 꼬리는 \\(O(n^{-3})\\)이므로 수렴하며 추가 영점은 없다. 원점 차수 2와 \\(\\pm1,\\pm4,\\pm9\\)의 각각 차수 1,2,3을 합하면 14이다."
    ],
    "en": [
      "Count the zeros of \\(F(z)=z^2\\prod_{n\\ge1}(1-z^2/n^4)^n\\) in \\(|z|<10\\), with multiplicity. Enter an integer.",
      "On compact sets the logarithmic tail is \\(O(n^{-3})\\), so it converges without additional zeros. Add order 2 at zero and orders 1, 2, 3 at each of the pairs \\(\\pm1,\\pm4,\\pm9\\), giving 14."
    ]
  }
});
