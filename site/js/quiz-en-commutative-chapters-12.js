// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ca12.bosch.ch08.q01": {
    "source": [
      "\\(k\\)가 표수 3인 체일 때 \\(\\operatorname{Spec} k[x]/(x^3-1)\\to\\operatorname{Spec} k\\)의 성질은?",
      "\\(x^3-1=(x-1)^3\\)이므로 유한 자유이지만 비축약 섬유를 가지며 매끄럽지 않다.",
      "에탈",
      "매끄럽지만 에탈 아님",
      "유한 평탄이지만 매끄럽지 않음",
      "평탄하지 않음"
    ],
    "en": [
      "Over a field \\(k\\) of characteristic 3, which describes \\(\\operatorname{Spec} k[x]/(x^3-1)\\to\\operatorname{Spec} k\\)?",
      "Since \\(x^3-1=(x-1)^3\\), the map is finite free but has a nonreduced fiber and is not smooth.",
      "Étale",
      "Smooth but not étale",
      "Finite flat but not smooth",
      "Not flat"
    ]
  },
  "ca12.bosch.ch08.q02": {
    "source": [
      "\\(k\\)가 체일 때 사영 \\(\\mathbb A_k^4\\to\\mathbb A_k^1\\), \\((a,b,c,d)\\mapsto a\\)의 성질은?",
      "상대 아핀 3차원 공간이므로 매끄럽고 상대 차원은 3이다.",
      "에탈",
      "상대 차원 3인 매끄러운 사상",
      "유한 사상",
      "닫힌 몰입"
    ],
    "en": [
      "For a field \\(k\\), which describes the projection \\(\\mathbb A_k^4\\to\\mathbb A_k^1\\), \\((a,b,c,d)\\mapsto a\\)?",
      "It is relative affine 3-space, hence smooth of relative dimension 3.",
      "Étale",
      "Smooth of relative dimension 3",
      "Finite",
      "Closed immersion"
    ]
  },
  "ca12.bosch.ch08.q03": {
    "source": [
      "\\(\\mathbb C\\) 위 초곡면 \\(x_1x_2+x_3x_4+x_5=0\\)의 원점에서 접공간 차원은? 답은 정수로 입력하라.",
      "선형화는 \\(dx_5=0\\) 하나이므로 차원은 4이다."
    ],
    "en": [
      "What is the tangent-space dimension at the origin of the hypersurface \\(x_1x_2+x_3x_4+x_5=0\\) over \\(\\mathbb C\\)? Enter an integer.",
      "The linearization is the single equation \\(dx_5=0\\), giving dimension 4."
    ]
  },
  "ca12.bosch.ch08.q04": {
    "source": [
      "\\(A=\\mathbb Q[t]\\), \\(B=A[x]/(x^2-t)\\)이다. 밑공간의 어느 열린집합 위에서 제한 사상이 에탈인가? 가장 큰 것을 고르시오.",
      "판별식은 \\(4t\\)이다. \\(t\\ne0\\)에서는 도함수가 가역이고 원점 섬유는 비축약이다.",
      "\\(\\operatorname{Spec} A\\)",
      "\\(D(t-1)\\)",
      "공집합",
      "\\(D(t)\\)"
    ],
    "en": [
      "Let \\(A=\\mathbb Q[t]\\), \\(B=A[x]/(x^2-t)\\). What is the largest open subset of the base over which the restricted morphism is étale?",
      "The discriminant is \\(4t\\). The derivative is invertible for \\(t\\ne0\\), while the fiber at zero is nonreduced.",
      "\\(\\operatorname{Spec} A\\)",
      "\\(D(t-1)\\)",
      "Empty set",
      "\\(D(t)\\)"
    ]
  },
  "ca12.bosch.ch08.q05": {
    "source": [
      "열린 몰입 \\(D(x)\\hookrightarrow\\mathbb A^1_{\\mathbb Q}\\)은 에탈이지만 유한하지 않다.",
      "열린 몰입은 에탈이다. 유한 사상의 상은 닫혀야 하지만 이 상은 닫혀 있지 않다.",
      "참",
      "거짓"
    ],
    "en": [
      "The open immersion \\(D(x)\\hookrightarrow\\mathbb A^1_{\\mathbb Q}\\) is étale but not finite.",
      "Open immersions are étale. A finite morphism has closed image, whereas this image is not closed.",
      "True",
      "False"
    ]
  },
  "ca12.bosch.ch08.q06": {
    "source": [
      "\\(X=\\operatorname{Spec}\\mathbb Q[t,x,y]/(xy-t^2+2)\\)를 \\(t\\)축 위의 스킴으로 본다. \\(X\\) 안에서 매끄럽지 않은 점들의 집합에 관한 설명으로 옳은 것은?",
      "상대 야코비안 \\((y,x)\\)가 소멸하는 곳은 \\(x=y=0\\)이고, 그곳의 좌표환은 \\(\\mathbb Q[t]/(t^2-2)\\)이다. 따라서 유리수체 위 닫힌 점 하나에 해당하고, 대수적 폐포로 바꾸면 두 점이다.",
      "잔여체가 \\(\\mathbb Q(\\sqrt{2})\\)인 닫힌 점 하나",
      "유리 닫힌 점 두 개",
      "\\(t=0\\)인 섬유 전체",
      "공집합"
    ],
    "en": [
      "View \\(X=\\operatorname{Spec}\\mathbb Q[t,x,y]/(xy-t^2+2)\\) as a scheme over the \\(t\\)-line. Which describes its nonsmooth locus in \\(X\\)?",
      "The relative Jacobian \\((y,x)\\) vanishes where \\(x=y=0\\), whose coordinate ring is \\(\\mathbb Q[t]/(t^2-2)\\). This gives one closed point over the rationals, which splits into two points after passing to an algebraic closure.",
      "One closed point with residue field \\(\\mathbb Q(\\sqrt{2})\\)",
      "Two rational closed points",
      "The entire fiber over \\(t=0\\)",
      "The empty set"
    ]
  },
  "ca12.bosch.ch08.q07": {
    "source": [
      "\\(\\mathbb C[t,x]/(x^4-4x-t)\\)가 정의하는 유한 사상이 에탈이 아닌 복소수 밑점은 몇 개인가? 답은 정수로 입력하라.",
      "중근 조건은 \\(x^3=1\\)이고 대응하는 값은 \\(t=-3x\\)이다. 서로 다른 세 값이다."
    ],
    "en": [
      "How many complex base points fail to have an étale fiber for the finite morphism defined by \\(\\mathbb C[t,x]/(x^4-4x-t)\\)? Enter an integer.",
      "A repeated root requires \\(x^3=1\\), giving \\(t=-3x\\). These are three distinct values."
    ]
  },
  "ca12.bosch.ch08.q08": {
    "source": [
      "\\(k=\\mathbb F_2(s)\\), \\(L=k[u]/(u^2-s)\\)이다. \\(\\dim_L\\Omega_{L/k}\\)와 \\([L:k]\\)의 곱은 얼마인가? 답은 정수로 입력하라.",
      "\\(s\\)는 제곱이 아니므로 차수는 2이다. 관계식의 미분은 0이므로 미분 가군은 차원 1이다. 곱은 2이다."
    ],
    "en": [
      "Let \\(k=\\mathbb F_2(s)\\), \\(L=k[u]/(u^2-s)\\). What is the product of \\(\\dim_L\\Omega_{L/k}\\) and \\([L:k]\\)? Enter an integer.",
      "Since \\(s\\) is not a square, the degree is 2. The derivative of the relation vanishes, so the differential module has dimension 1. The product is 2."
    ]
  },
  "ca12.bosch.ch08.q09": {
    "source": [
      "\\(R=\\mathbb Q[[t]]\\) 위 \\(X=\\operatorname{Spec}R[x]/(tx)\\)에 대해 옳은 것은?",
      "일반 섬유는 점이고 특수 섬유는 아핀 직선이다. 둘 다 매끄럽지만 \\(x\\)는 영이 아닌 \\(t\\)-torsion이므로 평탄하지 않다.",
      "모든 섬유가 매끄럽지 않다",
      "사상은 에탈이다",
      "모든 섬유가 매끄럽지만 사상은 매끄럽지 않다",
      "사상은 평탄하다"
    ],
    "en": [
      "Which statement holds for \\(X=\\operatorname{Spec}R[x]/(tx)\\) over \\(R=\\mathbb Q[[t]]\\)?",
      "The generic fiber is a point and the special fiber is an affine line. Both are smooth, but the nonzero element \\(x\\) is killed by \\(t\\), so the morphism is not flat.",
      "No fiber is smooth",
      "The morphism is étale",
      "All fibers are smooth but the morphism is not smooth",
      "The morphism is flat"
    ]
  },
  "ca12.bosch.ch09.q01": {
    "source": [
      "\\(\\mathbb A^1_k\\)를 표준 열린집합으로 포함하는 사영 완비화는?",
      "사영 직선의 한 표준 아핀 차트가 아핀 직선이다.",
      "\\(\\mathbb G_{m,k}\\)",
      "\\(\\mathbb P^1_k\\)",
      "\\(\\operatorname{Spec}k\\)",
      "\\(\\mathbb A^2_k\\)"
    ],
    "en": [
      "Which is a projective completion of \\(\\mathbb A^1_k\\) containing it as a standard open subset?",
      "A standard affine chart of the projective line is the affine line.",
      "\\(\\mathbb G_{m,k}\\)",
      "\\(\\mathbb P^1_k\\)",
      "\\(\\operatorname{Spec}k\\)",
      "\\(\\mathbb A^2_k\\)"
    ]
  },
  "ca12.bosch.ch09.q02": {
    "source": [
      "\\(\\mathbb P^2_{\\mathbb F_2}\\)의 유리점 수는? 답은 정수로 입력하라.",
      "영이 아닌 벡터는 \\(2^3-1=7\\)개이고 가역 스칼라는 1뿐이다."
    ],
    "en": [
      "How many rational points does \\(\\mathbb P^2_{\\mathbb F_2}\\) have? Enter an integer.",
      "There are \\(2^3-1=7\\) nonzero vectors and the only invertible scalar is 1."
    ]
  },
  "ca12.bosch.ch09.q03": {
    "source": [
      "체 \\(k\\) 위 닫힌 부분스킴 \\(Z\\subset\\mathbb P^3_k\\)의 구조 사상에 대해 반드시 옳은 것은?",
      "닫힌 몰입과 사영 공간의 구조 사상의 합성은 사영이며 따라서 고유하다.",
      "고유하다",
      "유한하다",
      "에탈이다",
      "매끄럽다"
    ],
    "en": [
      "What must hold for the structure morphism of a closed subscheme \\(Z\\subset\\mathbb P^3_k\\) over a field \\(k\\)?",
      "The composite of the closed immersion and the projective-space structure morphism is projective, hence proper.",
      "Proper",
      "Finite",
      "Étale",
      "Smooth"
    ]
  },
  "ca12.bosch.ch09.q04": {
    "source": [
      "\\(R=k[[t]]\\)의 분수체 위 점 \\([t^5:t^2:t^4]\\in\\mathbb P^2\\)를 \\(R\\) 위로 연장한다. 특수점에서 0인 동차좌표는 몇 개인가? 답은 정수로 입력하라.",
      "\\(t^2\\)로 나누면 \\([t^3:1:t^2]\\)이고 특수점은 \\([0:1:0]\\)이다."
    ],
    "en": [
      "Extend the point \\([t^5:t^2:t^4]\\in\\mathbb P^2\\) over the fraction field of \\(R=k[[t]]\\) to \\(R\\). How many homogeneous coordinates vanish at the special point? Enter an integer.",
      "Dividing by \\(t^2\\) gives \\([t^3:1:t^2]\\), with special point \\([0:1:0]\\)."
    ]
  },
  "ca12.bosch.ch09.q05": {
    "source": [
      "분리된 유한형 사상 \\(\\mathbb A^1_k\\to\\operatorname{Spec}k\\)은 고유하다.",
      "\\(k((t))\\) 위 점 \\(x=t^{-1}\\)은 \\(k[[t]]\\) 위로 연장되지 않으므로 고유성의 값매김 판정법에 위배된다.",
      "참",
      "거짓"
    ],
    "en": [
      "The separated finite-type morphism \\(\\mathbb A^1_k\\to\\operatorname{Spec}k\\) is proper.",
      "The point \\(x=t^{-1}\\) over \\(k((t))\\) does not extend over \\(k[[t]]\\), violating the valuative criterion for properness.",
      "True",
      "False"
    ]
  },
  "ca12.bosch.ch09.q06": {
    "source": [
      "\\(\\mathbb A^1_k\\) 두 복사본을 원점 밖에서 항등사상으로 붙인 스킴의 구조 사상은?",
      "\\(R=k[[t]]\\)의 분수체에서 \\(x=t\\)로 주어지는 점은 두 아핀 차트 각각에서 \\(R\\)-점으로 연장되고, 닫힌 점의 상은 서로 다른 두 원점이다. 이는 분리성의 값매김 판정법에서 유일성을 위반한다.",
      "고유함",
      "유한함",
      "분리되지만 고유하지 않음",
      "분리되지 않음"
    ],
    "en": [
      "Which describes the structure morphism of the scheme obtained by gluing two copies of \\(\\mathbb A^1_k\\) by the identity away from the origins?",
      "The fraction-field point given by \\(x=t\\) for \\(R=k[[t]]\\) extends over \\(R\\) in each affine chart, with the closed point mapping to different origins. This violates uniqueness in the valuative criterion for separatedness.",
      "Proper",
      "Finite",
      "Separated but not proper",
      "Not separated"
    ]
  },
  "ca12.bosch.ch09.q07": {
    "source": [
      "\\(R=k[[t]]\\) 위 \\(\\mathbb P^2_R\\)에서 분수체 위 곡선 \\(tX^3+Y^3=0\\)의 스킴론적 폐포를 취한다. 특수 섬유의 직선 \\(Y=0\\)의 중복도는? 답은 정수로 입력하라.",
      "정의 다항식은 \\(t\\)로 나누어지지 않아 주 아이디얼은 \\(t\\)-포화이다. 따라서 폐포의 특수 섬유는 \\(Y^3=0\\)이고 일반점에서 길이는 3이다."
    ],
    "en": [
      "Take the scheme-theoretic closure in \\(\\mathbb P^2_R\\), for \\(R=k[[t]]\\), of the fraction-field curve \\(tX^3+Y^3=0\\). What is the multiplicity of the line \\(Y=0\\) in the special fiber? Enter an integer.",
      "The defining polynomial is not divisible by \\(t\\), so its principal ideal is \\(t\\)-saturated. The special fiber is therefore \\(Y^3=0\\), of length 3 at its generic point."
    ]
  },
  "ca12.bosch.ch09.q08": {
    "source": [
      "고유 사상 \\(f:X\\to Y\\)가 열린 몰입이기도 하다. 반드시 옳은 것은?",
      "고유 사상은 닫힌 상을 가지므로 열린 몰입의 상은 열린 동시에 닫힌 부분집합이다. 따라서 닫힌 몰입이기도 하다.",
      "항상 전사",
      "항상 동형",
      "닫힌 몰입이기도 함",
      "항상 상이 연결됨"
    ],
    "en": [
      "A proper morphism \\(f:X\\to Y\\) is also an open immersion. What must hold?",
      "Proper morphisms have closed image, so the image of the open immersion is both open and closed. It is consequently also a closed immersion.",
      "Always surjective",
      "Always an isomorphism",
      "Also a closed immersion",
      "Always has connected image"
    ]
  },
  "ca12.bosch.ch09.q09": {
    "source": [
      "\\(R=k[[t]]\\) 위 \\(X=\\mathbb P^1_R\\setminus\\{[1:0]\\text{인 특수 섬유의 점}\\}\\)이다. 어느 설명이 옳은가?",
      "열린 부분스킴이므로 분리되고 유한형이다. 일반 섬유는 사영 직선이지만 특수 섬유는 아핀 직선이므로 고유성의 기저변환 안정성에 의해 고유하지 않다.",
      "고유하다",
      "분리되지만 고유하지 않다",
      "분리되지 않는다",
      "일반 섬유가 아핀 직선이다"
    ],
    "en": [
      "Over \\(R=k[[t]]\\), let \\(X\\) be \\(\\mathbb P^1_R\\) with the special-fiber point \\([1:0]\\) removed. Which statement holds?",
      "As an open subscheme it is separated and of finite type. Its generic fiber is a projective line but its special fiber is an affine line, so stability of properness under base change rules out properness.",
      "Proper",
      "Separated but not proper",
      "Not separated",
      "Its generic fiber is an affine line"
    ]
  }
});
