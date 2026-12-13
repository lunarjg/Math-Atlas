// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "cx24.lang.ch09.q01": {
    "source": [
      "상반원판에서 정칙이고 지름까지 연속인 함수 \\(f\\)가 지름에서 실수값을 갖는다. 하반원판에서 반사 연장은?",
      "실축 반사 원리에 따라 입력과 출력 모두 켤레를 취한다.",
      "\\(f(\\bar z)\\)",
      "\\(\\overline{f(\\bar z)}\\)",
      "\\(-\\overline{f(\\bar z)}\\)",
      "\\(\\overline{f(z)}\\)"
    ],
    "en": [
      "A function \\(f\\) is holomorphic on the upper half-disk, continuous up to the diameter, and real on the diameter. What is its reflected extension on the lower half-disk?",
      "The real-axis reflection principle conjugates both input and output.",
      "\\(f(\\bar z)\\)",
      "\\(\\overline{f(\\bar z)}\\)",
      "\\(-\\overline{f(\\bar z)}\\)",
      "\\(\\overline{f(z)}\\)"
    ]
  },
  "cx24.lang.ch09.q02": {
    "source": [
      "상반원판의 정칙함수가 지름까지 연속이고 지름에서 순허수값을 갖는다. 올바른 반사 공식은?",
      "\\(-if\\)에 실축 반사를 적용한 뒤 다시 \\(i\\)를 곱한다.",
      "\\(\\overline{f(\\bar z)}\\)",
      "\\(f(\\bar z)\\)",
      "\\(-\\overline{f(\\bar z)}\\)",
      "\\(-f(\\bar z)\\)"
    ],
    "en": [
      "A holomorphic function on an upper half-disk is continuous up to its diameter and purely imaginary there. Which reflection formula is correct?",
      "Apply real-axis reflection to \\(-if\\), then multiply by \\(i\\).",
      "\\(\\overline{f(\\bar z)}\\)",
      "\\(f(\\bar z)\\)",
      "\\(-\\overline{f(\\bar z)}\\)",
      "\\(-f(\\bar z)\\)"
    ]
  },
  "cx24.lang.ch09.q03": {
    "source": [
      "상반원판에서 \\(f(z)=z^3+2z\\)이다. 실축 반사 연장을 \\(F\\)라 할 때 \\(F(-2i)/i\\)를 구하라. 반원판 반지름은 3이다. 정수로 입력하라.",
      "실계수 다항식이 그대로 연장되므로 \\(F(-2i)=8i-4i=4i\\)이다."
    ],
    "en": [
      "On the upper half-disk of radius 3, \\(f(z)=z^3+2z\\). For its real-axis reflected extension \\(F\\), find \\(F(-2i)/i\\). Enter an integer.",
      "The real-coefficient polynomial extends unchanged, giving \\(F(-2i)=8i-4i=4i\\)."
    ]
  },
  "cx24.lang.ch09.q04": {
    "source": [
      "상반원판에서 \\(f(z)=1/z\\)이다. 지름의 원점에서 실축 반사 원리로 정칙 연장을 얻지 못하는 이유는?",
      "원점에서 극을 가지므로 유한한 연속 경계값이 없다.",
      "원점까지 연속이지 않다.",
      "다른 지름점에서 실수값이 아니다.",
      "상반원판 내부에서 정칙이 아니다.",
      "지름이 곡선이다."
    ],
    "en": [
      "On an upper half-disk, \\(f(z)=1/z\\). Why does real-axis reflection not give a holomorphic extension at the origin of the diameter?",
      "There is a pole at the origin, so no finite continuous boundary value exists.",
      "It is not continuous up to the origin.",
      "Its values at other diameter points are not real.",
      "It is not holomorphic inside the upper half-disk.",
      "The diameter is curved."
    ]
  },
  "cx24.lang.ch09.q05": {
    "source": [
      "상반원판에서 정칙이고 지름까지 연속인 함수가 지름 전체에서 0이면 상반원판 전체에서 0이다.",
      "반사 후 지름은 내부의 영점 집합이 되므로 항등정리를 적용한다.",
      "참",
      "거짓"
    ],
    "en": [
      "A holomorphic function on an upper half-disk, continuous up to its diameter and zero on the entire diameter, must vanish throughout the upper half-disk.",
      "After reflection the diameter is an interior set of zeros, so the identity theorem applies.",
      "True",
      "False"
    ]
  },
  "cx24.lang.ch09.q06": {
    "source": [
      "\\(f(z)=z^2(z-1/2)/(1-z/2)\\)를 단위원판에서 출발하여 단위원에 대해 반사 연장한다. 유한한 바깥쪽 영역 \\(|z|>1\\)에서 그 연장의 첫 반사 공식과 극에 관한 설명으로 옳은 것은?",
      "단위원 위에서는 \\(|z-1/2|=|1-z/2|\\)이므로 \\(|f|=1\\)이다. 따라서 경계값과 일치하는 반사 공식은 \\(1/\\overline{f(1/\\bar z)}\\)이다. 내부의 단순 영점 \\(1/2\\)는 \\(z=2\\)에서 단순극을 주고, 영점 0은 유한한 바깥쪽 점에 대응하지 않는다.",
      "\\(\\overline{f(1/\\bar z)}\\)이며 극이 없다",
      "\\(1/f(1/\\bar z)\\)이며 \\(z=2\\)에서 단순극을 갖는다",
      "\\(1/\\overline{f(1/\\bar z)}\\)이며 \\(z=2\\)에서 이중극을 갖는다",
      "\\(1/\\overline{f(1/\\bar z)}\\)이며 \\(z=2\\)에서 단순극을 갖는다"
    ],
    "en": [
      "Reflect \\(f(z)=z^2(z-1/2)/(1-z/2)\\) from the unit disk across the unit circle. Which describes the reflection formula and the poles in the finite exterior region \\(|z|>1\\)?",
      "On the unit circle \\(|z-1/2|=|1-z/2|\\), so \\(|f|=1\\). Reciprocal conjugation \\(1/\\overline{f(1/\\bar z)}\\) therefore matches the boundary values. The simple interior zero at \\(1/2\\) gives a simple pole at \\(z=2\\), while the zero at 0 corresponds to no finite exterior point.",
      "\\(\\overline{f(1/\\bar z)}\\), with no poles",
      "\\(1/f(1/\\bar z)\\), with a simple pole at \\(z=2\\)",
      "\\(1/\\overline{f(1/\\bar z)}\\), with a double pole at \\(z=2\\)",
      "\\(1/\\overline{f(1/\\bar z)}\\), with a simple pole at \\(z=2\\)"
    ]
  },
  "cx24.lang.ch09.q07": {
    "source": [
      "상반원판의 정칙함수 \\(f\\)가 지름까지 연속이고 \\(\\operatorname{Im} f(x)=3x^2\\)이다. 반사 연장 \\(F\\)에 대해 \\(\\operatorname{Im}F^{\\prime\\prime}(0)\\)을 구하라. 정수로 입력하라.",
      "\\(f(z)-3iz^2\\)는 실경계값을 가지므로 반사 연장 후 원점의 테일러 계수가 실수이다. 따라서 허수부는 \\(6\\)이다."
    ],
    "en": [
      "A holomorphic function \\(f\\) on an upper half-disk is continuous up to the diameter and satisfies \\(\\operatorname{Im}f(x)=3x^2\\). Find \\(\\operatorname{Im}F^{\\prime\\prime}(0)\\) for its holomorphic extension \\(F\\). Enter an integer.",
      "Reflect \\(f(z)-3iz^2\\), whose boundary values are real. Its Taylor coefficients at zero are real, so the requested imaginary part is \\(6\\)."
    ]
  },
  "cx24.lang.ch09.q08": {
    "source": [
      "상반원판에서 정칙이고 지름까지 연속인 비상수 함수 \\(f\\)가 지름에서 실수값을 갖고 내부에서 \\(\\operatorname{Im}f>0\\)이다. 반사 연장 \\(F\\)의 지름 내부점 \\(a\\)에서 반드시 성립하는 것은?",
      "첫 비상수 테일러 항은 실계수 \\(c(z-a)^m\\)이다. \\(m\\ge2\\)이면 상반평면 각도에서 허수부 부호가 바뀐다. 따라서 \\(m=1\\), \\(c>0\\)이다.",
      "\\(F^{\\prime}(a)=0\\)",
      "\\(F^{\\prime}(a)>0\\)",
      "\\(F^{\\prime}(a)<0\\)",
      "\\(F(a)>0\\)"
    ],
    "en": [
      "A nonconstant holomorphic function \\(f\\) on an upper half-disk is continuous and real on the diameter, with \\(\\operatorname{Im}f>0\\) inside. What must hold at an interior diameter point \\(a\\) for its reflected extension \\(F\\)?",
      "The first nonconstant Taylor term is \\(c(z-a)^m\\) with real coefficient. If \\(m\\ge2\\), its imaginary part changes sign among upper-half-plane directions. Hence \\(m=1\\) and \\(c>0\\).",
      "\\(F^{\\prime}(a)=0\\)",
      "\\(F^{\\prime}(a)>0\\)",
      "\\(F^{\\prime}(a)<0\\)",
      "\\(F(a)>0\\)"
    ]
  },
  "cx24.lang.ch09.q09": {
    "source": [
      "띠 \\(0<\\operatorname{Im}z<1\\)에서 정칙인 \\(f\\)가 두 경계까지 연속이고 아래 경계에서 실수값, 위 경계에서 허수부 5를 갖는다. 두 경계를 반복 반사하여 얻은 전해석함수 \\(F\\)에 대해 \\((F(6i)-F(0))/i\\)를 구하라. 정수로 입력하라.",
      "아래 반사는 \\(F(\\bar z)=\\overline{F(z)}\\), 위 반사는 \\(F(\\bar z+2i)=\\overline{F(z)}+10i\\)이다. 합성하면 \\(F(z+2i)=F(z)+10i\\)이고 세 번 적용하면 30이다."
    ],
    "en": [
      "A holomorphic function \\(f\\) on the strip \\(0<\\operatorname{Im}z<1\\) is continuous up to both boundaries, real on the lower boundary and has imaginary part 5 on the upper boundary. For the entire function \\(F\\) obtained by repeated reflection, find \\((F(6i)-F(0))/i\\). Enter an integer.",
      "Lower reflection gives \\(F(\\bar z)=\\overline{F(z)}\\); upper reflection gives \\(F(\\bar z+2i)=\\overline{F(z)}+10i\\). Their composition yields \\(F(z+2i)=F(z)+10i\\). Three iterations give 30."
    ]
  },
  "cx24.lang.ch11.q01": {
    "source": [
      "\\(z=1\\)에서 값이 1인 \\(\\sqrt z\\)의 함수싹을 양의 방향 단위원을 따라 한 바퀴 연속한다. 끝점의 값은?",
      "경로 \\(z=e^{it}\\)에서 선택된 값은 \\(e^{it/2}\\)이므로 끝에서 -1이다.",
      "0",
      "1",
      "-1",
      "\\(i\\)"
    ],
    "en": [
      "Continue the germ of \\(\\sqrt z\\) with value 1 at \\(z=1\\) once counterclockwise around the unit circle. What is its final value?",
      "The selected value along \\(z=e^{it}\\) is \\(e^{it/2}\\), ending at -1.",
      "0",
      "1",
      "-1",
      "\\(i\\)"
    ]
  },
  "cx24.lang.ch11.q02": {
    "source": [
      "\\(1\\)에서 시작하는 \\(1/(z-2)\\)의 함수싹을 실선분 \\([1,3]\\)을 따라 연속할 수 있는가?",
      "경로가 극 2를 통과하므로 그 점에서 정칙 함수싹이 존재하지 않는다.",
      "가능하며 끝값은 1이다.",
      "불가능하며 2에서 극을 만난다.",
      "불가능하며 3에서 분기점을 만난다.",
      "가능하지만 끝값은 경로 속도에 의존한다."
    ],
    "en": [
      "Can the germ of \\(1/(z-2)\\) at 1 be continued along the real segment \\([1,3]\\)?",
      "The path passes through the pole at 2, where no holomorphic germ exists.",
      "Yes, with final value 1.",
      "No, because of a pole at 2.",
      "No, because of a branch point at 3.",
      "Yes, but the final value depends on path speed."
    ]
  },
  "cx24.lang.ch11.q03": {
    "source": [
      "\\(z=8\\)에서 값이 2인 \\(z^{1/3}\\)의 함수싹을 양의 방향 원 \\(|z|=8\\)을 따라 반복 연속한다. 처음 함수싹으로 돌아오는 최소 양의 회전 횟수는? 정수로 입력하라.",
      "한 회전마다 \\(e^{2\\pi i/3}\\)이 곱해지며 이 인자의 위수는 3이다."
    ],
    "en": [
      "Repeatedly continue the germ of \\(z^{1/3}\\) with value 2 at \\(z=8\\) counterclockwise around \\(|z|=8\\). What is the least positive number of turns restoring the initial germ? Enter an integer.",
      "Each turn multiplies the germ by \\(e^{2\\pi i/3}\\), which has order 3."
    ]
  },
  "cx24.lang.ch11.q04": {
    "source": [
      "\\(0\\)에서 시작하는 \\(\\sqrt{1-z}\\)의 값이 1인 함수싹을 실선분을 따라 \\(-3\\)까지 연속한다. 끝값은?",
      "경로에서 \\(1-z\\)는 양수이고 선택된 제곱근은 연속적으로 양수이다.",
      "2",
      "-2",
      "4",
      "-4"
    ],
    "en": [
      "Continue the germ of \\(\\sqrt{1-z}\\) with value 1 at zero along the real segment to \\(-3\\). What is its final value?",
      "Along the path \\(1-z\\) is positive, and the chosen square root stays positive.",
      "2",
      "-2",
      "4",
      "-4"
    ]
  },
  "cx24.lang.ch11.q05": {
    "source": [
      "어떤 경로를 따라 정칙 함수싹의 해석적 연속이 존재한다면, 끝 함수싹을 역경로로 연속하여 처음 함수싹을 복원할 수 있다.",
      "연속을 이루는 국소 함수싹의 사슬을 역순으로 사용하면 되며 항등정리가 유일성을 보장한다.",
      "참",
      "거짓"
    ],
    "en": [
      "If analytic continuation of a holomorphic germ exists along a path, continuing the terminal germ along the reversed path restores the initial germ.",
      "Reverse the chain of local germs; the identity theorem ensures uniqueness.",
      "True",
      "False"
    ]
  },
  "cx24.lang.ch11.q06": {
    "source": [
      "\\(z=0\\)에서 값이 1인 \\(\\sqrt{1-z^2}\\)의 함수싹을 \\(\\mathbb C\\setminus\\{-1,1\\}\\)에서 연속한다. 먼저 1만 양의 방향으로 한 번 감는 루프, 다음으로 -1만 양의 방향으로 한 번 감는 루프를 합성하면 끝값은?",
      "각 단순 영점 주위의 감김은 제곱근의 부호를 한 번 바꾼다. 두 부호 변화가 상쇄된다.",
      "-1",
      "\\(i\\)",
      "\\(-i\\)",
      "1"
    ],
    "en": [
      "Continue the germ of \\(\\sqrt{1-z^2}\\) with value 1 at zero in \\(\\mathbb C\\setminus\\{-1,1\\}\\). Concatenate a loop winding once positively around 1 only with a loop winding once positively around -1 only. What is the final value?",
      "Winding around each simple zero changes the sign once. The two sign changes cancel.",
      "-1",
      "\\(i\\)",
      "\\(-i\\)",
      "1"
    ]
  },
  "cx24.lang.ch11.q07": {
    "source": [
      "\\(z=0\\)에서 값이 0인 역함수싹 \\(w=\\arcsin z\\)를 생각하자. \\(0<\\epsilon<1/2\\)에 대해 실선분을 따라 \\(1-\\epsilon\\)에 도달한 뒤, 1을 중심으로 하는 반지름 \\(\\epsilon\\)인 원을 한 바퀴 돌고 같은 선분을 거꾸로 따라 0에 돌아온다. 끝 함수싹의 값 \\(w(0)/\\pi\\)를 정수로 구하라.",
      "\\(w=\\pi/2\\)에서 사인 함수는 이차 분기를 갖는다. 한 회전은 두 국소 역함수 \\(w\\)와 \\(\\pi-w\\)를 교환하므로 끝값은 \\(\\pi\\)이다."
    ],
    "en": [
      "Consider the inverse germ \\(w=\\arcsin z\\) with value zero at zero. For \\(0<\\epsilon<1/2\\), go along the real segment to \\(1-\\epsilon\\), traverse the circle of radius \\(\\epsilon\\) centered at 1 once, and return to zero along the reversed segment. Find the terminal value \\(w(0)/\\pi\\) as an integer.",
      "Sine has quadratic branching at \\(w=\\pi/2\\). One turn exchanges the local inverse branches \\(w\\) and \\(\\pi-w\\), so the terminal value is \\(\\pi\\)."
    ]
  },
  "cx24.lang.ch11.q08": {
    "source": [
      "\\(z=1\\)에서 값이 1인 \\(\\sqrt{z^2}\\)의 함수싹을 실선분을 따라 -1까지 연속한다. 올바른 설명은?",
      "초기 함수싹은 \\(z\\)와 일치한다. 이 전해석함수는 원점도 통과하며 끝값은 -1이다. 피제곱근의 짝수 차수 영점은 이 경우 분기 장벽이 아니다.",
      "원점에서 반드시 연속이 막힌다.",
      "끝값은 절댓값이므로 1이다.",
      "원점을 통과할 수 있고 끝값은 -1이다.",
      "원점 이후에는 임의의 부호를 선택할 수 있다."
    ],
    "en": [
      "Continue the germ of \\(\\sqrt{z^2}\\) with value 1 at \\(z=1\\) along the real segment to -1. Which statement is correct?",
      "The initial germ agrees with \\(z\\), which is entire and passes through zero with final value -1. The even-order zero is not a branch barrier here.",
      "Continuation must stop at zero.",
      "The final value is 1 because it is an absolute value.",
      "Continuation passes through zero and ends at -1.",
      "Either sign may be chosen after zero."
    ]
  },
  "cx24.lang.ch11.q09": {
    "source": [
      "\\(z=2\\)의 함수싹 \\(f(z)=\\sqrt z+(z-1)^{1/3}\\)에서 처음 두 근을 모두 양수로 택한다. 먼저 0만 양의 방향으로 한 번 감는 루프를 따른다. 이어서 0과 1을 각각 양의 방향으로 한 번 감는 루프를 \\(n\\)번 따른다. 처음 함수싹이 복원되는 최소 양의 정수 \\(n\\)은?",
      "최종 값은 \\(\\sqrt2(-1)^{n+1}+e^{2\\pi i n/3}\\)이다. 실수부가 초기 값 \\(\\sqrt2+1\\)과 같으려면 두 항의 실수부가 각각 최댓값이어야 하므로 \\(n\\)은 홀수이고 \\(3\\mid n\\)이다. 이때 두 근의 함수싹도 복원되므로 최소값은 3이다."
    ],
    "en": [
      "At \\(z=2\\), take the germ \\(f(z)=\\sqrt z+(z-1)^{1/3}\\) with both roots positive. First follow a loop winding once positively around 0 but not around 1. Then make \\(n\\) traversals of a loop winding once positively around each of 0 and 1. What is the least positive integer \\(n\\) that restores the initial germ?",
      "The terminal value is \\(\\sqrt2(-1)^{n+1}+e^{2\\pi i n/3}\\). Its real part equals the initial value \\(\\sqrt2+1\\) only if both terms attain their maximal real parts, requiring \\(n\\) odd and \\(3\\mid n\\). These conditions restore both root germs, and the least such \\(n\\) is 3."
    ]
  }
});
