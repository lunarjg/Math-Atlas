// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "me21.bressoud.ch02.q01": {
    "source": [
      "\\(f(x)=x^2\\)의 \\([0,2]\\)에서 분할 \\(P=(0,1,2)\\)에 대한 하합은?",
      "각 구간의 최솟값은 0, 1이고 폭은 1이다.",
      "0",
      "1",
      "4",
      "5"
    ],
    "en": [
      "What is the lower sum of \\(f(x)=x^2\\) on \\([0,2]\\) for \\(P=(0,1,2)\\)?",
      "The minima are 0 and 1, and both widths are 1.",
      "0",
      "1",
      "4",
      "5"
    ]
  },
  "me21.bressoud.ch02.q02": {
    "source": [
      "\\(f(x)=3-x\\)의 \\([0,3]\\)에서 분할 \\((0,1,3)\\)에 대한 상합을 구하라. 답은 정수로 입력하라.",
      "감소함수이므로 상합은 \\(3+2\\cdot2=7\\)이다."
    ],
    "en": [
      "Find the upper sum of \\(f(x)=3-x\\) on \\([0,3]\\) for the partition \\((0,1,3)\\). Enter an integer.",
      "Since the function decreases, the upper sum is \\(3+2\\cdot2=7\\)."
    ]
  },
  "me21.bressoud.ch02.q03": {
    "source": [
      "\\([0,1]\\)에서 유리수에서는 2, 무리수에서는 0인 함수의 상적분과 하적분은 각각?",
      "모든 양의 길이의 부분구간에 두 종류의 점이 모두 존재한다.",
      "\\((0,0)\\)",
      "\\((1,1)\\)",
      "\\((2,0)\\)",
      "\\((2,2)\\)"
    ],
    "en": [
      "On \\([0,1]\\), a function equals 2 at rational points and 0 at irrational points. What are its upper and lower integrals, respectively?",
      "Every subinterval of positive length contains both kinds of points.",
      "\\((0,0)\\)",
      "\\((1,1)\\)",
      "\\((2,0)\\)",
      "\\((2,2)\\)"
    ]
  },
  "me21.bressoud.ch02.q04": {
    "source": [
      "\\([0,4]\\)에서 \\(f(2)=100\\)이고 나머지 점에서 \\(f(x)=1\\)이다. 적분값은? 답은 정수로 입력하라.",
      "한 점을 포함하는 구간들의 총 길이를 임의로 작게 할 수 있으므로 한 점의 변경은 적분값을 바꾸지 않는다."
    ],
    "en": [
      "On \\([0,4]\\), let \\(f(2)=100\\) and \\(f(x)=1\\) elsewhere. Find the integral. Enter an integer.",
      "The total length of intervals containing the exceptional point can be made arbitrarily small, so changing one value does not change the integral."
    ]
  },
  "me21.bressoud.ch02.q05": {
    "source": [
      "분할 \\(Q\\)가 \\(P\\)의 세분일 때 항상 성립하는 관계는?",
      "세분하면 부분구간의 하한은 감소하지 않고 상한은 증가하지 않는다.",
      "\\(L(P)\\le L(Q)\\le U(Q)\\le U(P)\\)",
      "\\(L(Q)\\le L(P)\\) 및 \\(U(P)\\le U(Q)\\)",
      "\\(U(Q)<L(Q)\\)",
      "\\(L(P)=U(P)\\)"
    ],
    "en": [
      "If \\(Q\\) refines \\(P\\), which relation always holds?",
      "Refinement cannot decrease the local infima or increase the local suprema.",
      "\\(L(P)\\le L(Q)\\le U(Q)\\le U(P)\\)",
      "\\(L(Q)\\le L(P)\\) and \\(U(P)\\le U(Q)\\)",
      "\\(U(Q)<L(Q)\\)",
      "\\(L(P)=U(P)\\)"
    ]
  },
  "me21.bressoud.ch02.q06": {
    "source": [
      "\\([0,1]\\)에서 \\(f(1/n)=1\\) (\\(n\\ge1\\)인 정수), 그 밖에서는 0이다. 옳은 것은?",
      "꼬리의 점들은 짧은 원점 근방에 넣고 나머지 유한 개의 점은 총 길이가 작은 구간으로 덮는다. 하합은 항상 0이다.",
      "유계가 아니다.",
      "모든 상합이 1이다.",
      "적분값은 1이다.",
      "리만 적분 가능하고 적분값은 0이다."
    ],
    "en": [
      "On \\([0,1]\\), let \\(f(1/n)=1\\) for integers \\(n\\ge1\\), and let it be 0 elsewhere. Which statement is correct?",
      "Cover the tail by a short interval near zero and the finitely many remaining points by intervals of arbitrarily small total length. Every lower sum is zero.",
      "It is unbounded.",
      "Every upper sum is 1.",
      "Its integral is 1.",
      "It is Riemann integrable with integral 0."
    ]
  },
  "me21.bressoud.ch02.q07": {
    "source": [
      "\\(f\\)가 \\([0,1]\\)에서 단조 비감소하고 \\(f(0)=-2\\), \\(f(1/2)=0\\), \\(f(1)=3\\)이라 하자. 분할 \\(P\\)는 왼쪽 절반을 네 등분하고 오른쪽 절반을 여섯 등분한다. \\(24(U(P)-L(P))\\)를 구하라. 답은 정수로 입력하라.",
      "각 절반에서 진동의 합은 망원합이 되며 부분구간 폭은 각각 \\(1/8\\), \\(1/12\\)이다. 상합과 하합의 차는 \\(2/8+3/12=1/2\\)이므로 \\(24\\)를 곱하면 \\(12\\)이다."
    ],
    "en": [
      "Let \\(f\\) be nondecreasing on \\([0,1]\\), with \\(f(0)=-2\\), \\(f(1/2)=0\\), and \\(f(1)=3\\). Let \\(P\\) split the first half into four equal pieces and the second half into six equal pieces. Find \\(24(U(P)-L(P))\\). Enter an integer.",
      "The oscillations telescope separately on the two halves, whose widths are \\(1/8\\) and \\(1/12\\). The gap is therefore \\(2/8+3/12=1/2\\), which gives \\(12\\) after scaling."
    ]
  },
  "me21.bressoud.ch02.q08": {
    "source": [
      "\\(f\\)가 \\([0,1]\\)에서 유계이고 \\(f^2\\)가 리만 적분 가능하다. \\(f\\)가 적분 가능하지 않을 수 있음을 보이는 예는?",
      "유리수와 무리수에서 각각 1과 -1이면 제곱은 상수지만 모든 부분구간의 진동은 2이다.",
      "\\(f(x)=x\\)",
      "유리수에서 1, 무리수에서 -1",
      "\\(f(x)=|x-1/2|\\)",
      "\\(f(x)=0\\)"
    ],
    "en": [
      "Suppose \\(f\\) is bounded on \\([0,1]\\) and \\(f^2\\) is Riemann integrable. Which example shows that \\(f\\) need not be integrable?",
      "With values 1 and -1 on rational and irrational points, the square is constant but the oscillation on every subinterval is 2.",
      "\\(f(x)=x\\)",
      "1 on rational points and -1 on irrational points",
      "\\(f(x)=|x-1/2|\\)",
      "\\(f(x)=0\\)"
    ]
  },
  "me21.bressoud.ch02.q09": {
    "source": [
      "유계 함수에 대해 망의 크기가 0으로 가는 분할열에서 한 가지 태그 선택의 리만 합이 수렴하면 그 함수는 리만 적분 가능하다.",
      "유리수 지시함수에서 모든 태그를 유리수로 고르면 합은 1이지만 하적분은 0이다.",
      "참",
      "거짓"
    ],
    "en": [
      "If a bounded function has convergent Riemann sums for one choice of tags along a sequence of partitions whose mesh tends to zero, then it is Riemann integrable.",
      "For the indicator of the rationals on \\([0,1]\\), rational tags give sums equal to 1, but the lower integral is 0.",
      "True",
      "False"
    ]
  },
  "me21.bressoud.ch07.q01": {
    "source": [
      "\\(F(x)=\\int_0^x |t-1|\\,dt\\)일 때 \\(F'(1)\\)은?",
      "피적분함수가 1에서 연속이므로 기본정리에 의해 도함수는 0이다.",
      "-1",
      "1",
      "0",
      "존재하지 않는다."
    ],
    "en": [
      "If \\(F(x)=\\int_0^x |t-1|\\,dt\\), what is \\(F'(1)\\)?",
      "The integrand is continuous at 1, so the fundamental theorem gives derivative 0.",
      "-1",
      "1",
      "0",
      "Does not exist."
    ]
  },
  "me21.bressoud.ch07.q02": {
    "source": [
      "\\(F(x)=\\int_1^{x^2} 3t\\,dt\\)일 때 \\(F'(\\sqrt{2})/\\sqrt{2}\\)를 구하라. 답은 정수로 입력하라.",
      "기본정리와 연쇄법칙으로 \\(F'(x)=6x^3\\)이므로 답은 12이다."
    ],
    "en": [
      "If \\(F(x)=\\int_1^{x^2} 3t\\,dt\\), find \\(F'(\\sqrt{2})/\\sqrt{2}\\). Enter an integer.",
      "The fundamental theorem and chain rule give \\(F'(x)=6x^3\\), so the answer is 12."
    ]
  },
  "me21.bressoud.ch07.q03": {
    "source": [
      "\\(f\\)가 \\([0,2]\\)에서 유계이고 리만 적분 가능하며 \\(|f|\\le3\\)이다. \\(F(x)=\\int_0^x f(t)\\,dt\\)에 대해 반드시 성립하는 것은?",
      "적분의 절댓값을 구간 길이의 3배로 제한할 수 있다.",
      "\\(|F(x)-F(y)|\\le3|x-y|\\)",
      "\\(F\\)는 모든 내부점에서 미분 가능하다.",
      "\\(F\\)는 증가한다.",
      "\\(F(2)=6\\)"
    ],
    "en": [
      "Let \\(f\\) be bounded and Riemann integrable on \\([0,2]\\), with \\(|f|\\le3\\). What must hold for \\(F(x)=\\int_0^x f(t)\\,dt\\)?",
      "The absolute value of the integral over any subinterval is at most three times its length.",
      "\\(|F(x)-F(y)|\\le3|x-y|\\)",
      "\\(F\\) is differentiable at every interior point.",
      "\\(F\\) is increasing.",
      "\\(F(2)=6\\)"
    ]
  },
  "me21.bressoud.ch07.q04": {
    "source": [
      "\\(G\\)가 \\([1,4]\\)에서 연속이고 내부에서 미분 가능하며 \\(G'\\)가 리만 적분 가능하다. \\(G(1)=-2\\), \\(G(4)=7\\)이면 \\(\\int_1^4 G'(t)\\,dt\\)는? 답은 정수로 입력하라.",
      "뉴턴–라이프니츠 공식으로 \\(7-(-2)=9\\)이다. 끝점의 도함수 값은 임의로 유한하게 정해도 된다."
    ],
    "en": [
      "Let \\(G\\) be continuous on \\([1,4]\\), differentiable in the interior, with Riemann integrable derivative. If \\(G(1)=-2\\) and \\(G(4)=7\\), find \\(\\int_1^4 G'(t)\\,dt\\). Enter an integer.",
      "The Newton–Leibniz formula gives \\(7-(-2)=9\\). Any finite endpoint values assigned to the derivative are immaterial."
    ]
  },
  "me21.bressoud.ch07.q05": {
    "source": [
      "\\(f(t)=0\\) (\\(t<0\\)), \\(f(t)=2\\) (\\(t\\ge0\\))이고 \\(F(x)=\\int_0^x f(t)\\,dt\\)이다. 원점에서 옳은 것은?",
      "좌측 차분몫은 0, 우측 차분몫은 2이다.",
      "\\(F'(0)=0\\)",
      "\\(F'(0)=2\\)",
      "\\(F\\)는 불연속이다.",
      "\\(F\\)는 연속이지만 미분 불가능하다."
    ],
    "en": [
      "Let \\(f(t)=0\\) for \\(t<0\\) and \\(f(t)=2\\) for \\(t\\ge0\\), and set \\(F(x)=\\int_0^x f(t)\\,dt\\). What holds at zero?",
      "The left difference quotient is 0 and the right difference quotient is 2.",
      "\\(F'(0)=0\\)",
      "\\(F'(0)=2\\)",
      "\\(F\\) is discontinuous.",
      "\\(F\\) is continuous but not differentiable."
    ]
  },
  "me21.bressoud.ch07.q06": {
    "source": [
      "\\(G(x)=x^2\\sin(1/x^2)\\) (\\(x\\ne0\\)), \\(G(0)=0\\)이다. \\([0,1]\\)에서 \\(G'\\)에 대한 옳은 설명은?",
      "원점 차분몫은 0으로 수렴한다. 양의 \\(x\\)에서 도함수는 \\(2x\\sin(1/x^2)-2\\cos(1/x^2)/x\\)이며 \\(x=(2\\pi n)^{-1/2}\\)에서 비유계이다.",
      "원점에서 도함수가 없다.",
      "도함수는 존재하지만 유계가 아니므로 리만 적분 불가능하다.",
      "도함수는 연속이다.",
      "도함수는 유계이고 리만 적분 가능하다."
    ],
    "en": [
      "Let \\(G(x)=x^2\\sin(1/x^2)\\) for \\(x\\ne0\\) and \\(G(0)=0\\). Which statement about \\(G'\\) on \\([0,1]\\) is correct?",
      "The difference quotient at zero tends to 0. For positive \\(x\\), the derivative is \\(2x\\sin(1/x^2)-2\\cos(1/x^2)/x\\), unbounded along \\(x=(2\\pi n)^{-1/2}\\).",
      "The derivative does not exist at zero.",
      "The derivative exists but is unbounded and hence not Riemann integrable.",
      "The derivative is continuous.",
      "The derivative is bounded and Riemann integrable."
    ]
  },
  "me21.bressoud.ch07.q07": {
    "source": [
      "\\(0<|t|\\le1\\)에서 \\(f(t)=4+t\\sin(1/t)+\\mathbf1_{\\{1/n:n\\ge1\\}}(t)\\)라 하되 \\(n\\)은 양의 정수이고, \\(f(0)=9\\)로 둔다. \\(F(x)=\\int_0^x f(t)\\,dt\\)이면 \\(F^{\\prime}(0)\\)을 구하라.",
      "원점 근방의 짧은 구간이 지시함수의 꼬리에 해당하는 점들을 덮고, 그 밖의 유한 개의 점은 총길이가 작은 구간들로 덮을 수 있다. 따라서 지시함수의 리만 적분은 모든 부분구간에서 \\(0\\)이며 원점에서의 값도 영향을 주지 않는다. 적분에는 원점까지 연속으로 확장한 \\(4+t\\sin(1/t)\\)만 남으므로 \\(F^{\\prime}(0)=4\\)이다."
    ],
    "en": [
      "For \\(0<|t|\\le1\\), put \\(f(t)=4+t\\sin(1/t)+\\mathbf1_{\\{1/n:n\\ge1\\}}(t)\\), where \\(n\\) ranges over positive integers, and put \\(f(0)=9\\). If \\(F(x)=\\int_0^x f(t)\\,dt\\), find \\(F^{\\prime}(0)\\).",
      "The indicator has Riemann integral zero on every subinterval: cover the tail near zero by a short interval and the remaining finitely many points by short intervals. Its value at zero also does not matter. What remains in the integral is \\(4+t\\sin(1/t)\\), with its continuous extension at zero, so the derivative of the integral there is \\(4\\)."
    ]
  },
  "me21.bressoud.ch07.q08": {
    "source": [
      "\\(f\\)는 \\([0,1]\\)에서 리만 적분 가능하고 모든 \\(x\\)에 대해 \\(\\int_0^x f(t)\\,dt=0\\)이다. 반드시 참인 결론은?",
      "연속인 내부점에서는 기본정리로 \\(f(x)=0\\)이다. 내부점 한 곳에서만 \\(1\\)이고 나머지에서 \\(0\\)인 함수는 나머지 강한 결론들의 반례이다.",
      "모든 점에서 \\(f=0\\)이다.",
      "\\(f\\)는 연속이다.",
      "모든 내부 연속점에서 \\(f=0\\)이다.",
      "\\(f\\)의 상합은 모든 분할에서 0이다."
    ],
    "en": [
      "Let \\(f\\) be Riemann integrable on \\([0,1]\\) and satisfy \\(\\int_0^x f(t)\\,dt=0\\) for every \\(x\\). Which conclusion must hold?",
      "At each interior continuity point, the fundamental theorem gives \\(f(x)=0\\). A function equal to \\(1\\) at exactly one interior point and zero elsewhere disproves the other, stronger conclusions.",
      "\\(f=0\\) everywhere.",
      "\\(f\\) is continuous.",
      "\\(f=0\\) at every interior continuity point.",
      "Every upper sum of \\(f\\) is zero."
    ]
  },
  "me21.bressoud.ch07.q09": {
    "source": [
      "\\(G\\)가 \\([a,b]\\)에서 연속이고 내부에서 미분 가능하며 도함수가 유계이고 리만 적분 가능하면, 도함수가 불연속인 점이 있더라도 \\(\\int_a^b G'(x)\\,dx=G(b)-G(a)\\)이다.",
      "각 부분구간에 평균값정리를 적용하면 함수값 차이의 합은 도함수의 태그 리만 합이다. 망을 0으로 보내면 적분값을 얻는다.",
      "참",
      "거짓"
    ],
    "en": [
      "If \\(G\\) is continuous on \\([a,b]\\), differentiable in the interior, and its derivative is bounded and Riemann integrable, then \\(\\int_a^b G'(x)\\,dx=G(b)-G(a)\\) even if the derivative has discontinuities.",
      "Apply the mean value theorem on each subinterval. The telescoping sum of increments is a tagged Riemann sum of the derivative, which converges to the integral as the mesh tends to zero.",
      "True",
      "False"
    ]
  }
});
