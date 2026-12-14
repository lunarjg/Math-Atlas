// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "gt16.lickorish.ch13.q01": {
    "source": [
      "수술 링크의 linking matrix가 \\(\\begin{pmatrix}2&1\\\\1&0\\end{pmatrix}\\)이다. 양의 고윳값과 음의 고윳값의 개수는?",
      "행렬식이 \\(-1\\)이므로 두 고윳값의 부호가 반대이다.",
      "(2,0)",
      "(1,1)",
      "(0,2)",
      "(1,0)"
    ],
    "en": [
      "A surgery link has linking matrix \\(\\begin{pmatrix}2&1\\\\1&0\\end{pmatrix}\\). What are the numbers of positive and negative eigenvalues?",
      "The determinant is \\(-1\\), so the eigenvalues have opposite signs.",
      "(2,0)",
      "(1,1)",
      "(0,2)",
      "(1,0)"
    ]
  },
  "gt16.lickorish.ch13.q02": {
    "source": [
      "Kirby 색의 수술 평가를 \\(F(L)\\), 양·음의 1-framed unknot 평가를 각각 \\(u,v\\ne0\\)라 하자. 양·음의 관성지수가 \\(p,n\\)일 때 두 종류의 blow-up에 불변인 정규화는? 영이 아닌 임의의 두 인자에 대해 성립하는 공식을 고르라.",
      "각 blow-up은 평가에 해당 unknot 인자를 곱하고 해당 관성지수를 1 증가시킨다.",
      "\\(F u^p v^n\\)",
      "\\(F/(u^n v^p)\\)",
      "\\(F/(u^p v^n)\\)",
      "\\(F/(uv)\\)"
    ],
    "en": [
      "Let \\(F(L)\\) be the Kirby-colored surgery evaluation and \\(u,v\\ne0\\) the evaluations of the positive and negative 1-framed unknots. For inertia indices \\(p,n\\), which normalization is invariant under both blow-ups? Choose the formula that works for arbitrary nonzero factors.",
      "Each blow-up multiplies the evaluation by the corresponding unknot factor and increases its inertia index by one.",
      "\\(F u^p v^n\\)",
      "\\(F/(u^n v^p)\\)",
      "\\(F/(u^p v^n)\\)",
      "\\(F/(uv)\\)"
    ]
  },
  "gt16.lickorish.ch13.q03": {
    "source": [
      "정수 수술 행렬이 \\(\\operatorname{diag}(2,6)\\)일 때 첫 정수 호몰로지군은?",
      "수술 행렬의 cokernel을 취하면 된다.",
      "\\(\\mathbb Z/2\\oplus\\mathbb Z/6\\)",
      "\\(\\mathbb Z/12\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(0\\)"
    ],
    "en": [
      "For an integral surgery matrix \\(\\operatorname{diag}(2,6)\\), what is the first integral homology group?",
      "Take the cokernel of the surgery matrix.",
      "\\(\\mathbb Z/2\\oplus\\mathbb Z/6\\)",
      "\\(\\mathbb Z/12\\)",
      "\\(\\mathbb Z^2\\)",
      "\\(0\\)"
    ]
  },
  "gt16.lickorish.ch13.q04": {
    "source": [
      "정수 수술 행렬이 \\(B=\\begin{pmatrix}2&1&0\\\\1&4&1\\\\0&1&2\\end{pmatrix}\\)이다. 결과 \\(3\\)-다양체의 \\(\\mathbb F_2\\) 계수 첫째 Betti 수를 구하라.",
      "\\(\\mathbb F_2\\) 위에서 첫째 호몰로지는 \\(B\\)를 법 \\(2\\)로 줄인 행렬의 여핵이다. 그 행렬의 첫째 행과 셋째 행은 같고 둘째 행은 이들과 독립이므로 랭크는 \\(2\\)이다. 여핵의 차원은 \\(3-2=1\\)이다."
    ],
    "en": [
      "An integral surgery matrix is \\(B=\\begin{pmatrix}2&1&0\\\\1&4&1\\\\0&1&2\\end{pmatrix}\\). Find the first Betti number over \\(\\mathbb F_2\\) of the resulting \\(3\\)-manifold. Enter an integer.",
      "First homology over \\(\\mathbb F_2\\) is the cokernel of the reduction of \\(B\\) modulo \\(2\\). In that matrix, the first and third rows agree and the second is independent of them, so the rank is \\(2\\). Its cokernel has dimension \\(3-2=1\\)."
    ]
  },
  "gt16.lickorish.ch13.q05": {
    "source": [
      "수술 링크의 한 성분의 프레이밍 부호는 그 성분을 다른 성분 위로 핸들 슬라이드해도 항상 그대로이다.",
      "연결수가 \\(0\\)인 분리된 두 성분의 프레이밍을 \\(1,-2\\)로 잡는다. 첫 성분을 둘째 성분 위로 슬라이드하면 새 대각성분은 \\(1+(-2)+2\\cdot0=-1\\)이어서 부호가 바뀐다.",
      "참",
      "거짓"
    ],
    "en": [
      "The sign of the framing on a surgery-link component always stays the same when that component is slid over another.",
      "Take two split components framed \\(1,-2\\), with linking number \\(0\\). Sliding the first over the second changes its diagonal entry to \\(1+(-2)+2\\cdot0=-1\\), reversing the sign.",
      "True",
      "False"
    ]
  },
  "gt16.lickorish.ch13.q06": {
    "source": [
      "\\(F\\)가 handle slide에 불변이고 split ±1 unknot 추가 시 각각 \\(u,v\\ne0\\)를 곱한다고 하자. \\(uv\\ne1\\)이다. \\(F\\ne0\\)인 링크에 양·음 blow-up을 하나씩 하면 \\(F/u^{\\sigma}\\)는 어떻게 변하는가?",
      "서명은 그대로지만 평가는 \\(uv\\)배가 된다. 서명만으로는 이 정규화가 충분하지 않다.",
      "불변",
      "u배",
      "v배",
      "uv배"
    ],
    "en": [
      "Suppose \\(F\\) is handle-slide invariant and adding a split ±1-framed unknot multiplies it by \\(u,v\\ne0\\), respectively, with \\(uv\\ne1\\). For a link with \\(F\\ne0\\), how does \\(F/u^{\\sigma}\\) change after one blow-up of each sign?",
      "The signature is unchanged but the evaluation is multiplied by \\(uv\\). Signature alone does not suffice for this normalization.",
      "Unchanged",
      "Multiplied by u",
      "Multiplied by v",
      "Multiplied by uv"
    ]
  },
  "gt16.lickorish.ch13.q07": {
    "source": [
      "수술 행렬 \\(B=\\begin{pmatrix}0&2\\\\2&0\\end{pmatrix}\\)에 handle slide를 적용하고 split +1 unknot을 추가한다. 반드시 유지되는 것은?",
      "정수 unimodular 합동과 단위 블록 추가는 cokernel을 보존한다. 서명과 크기, 양의 관성지수는 증가한다.",
      "서명",
      "첫 정수 호몰로지군",
      "행렬 크기",
      "양의 관성지수"
    ],
    "en": [
      "Apply a handle slide to surgery matrix \\(B=\\begin{pmatrix}0&2\\\\2&0\\end{pmatrix}\\) and add a split +1-framed unknot. What must remain unchanged?",
      "Integral unimodular congruence and adjoining a unit block preserve the cokernel. Signature, size and positive inertia index increase.",
      "Signature",
      "First integral homology group",
      "Matrix size",
      "Positive inertia index"
    ]
  },
  "gt16.lickorish.ch13.q08": {
    "source": [
      "수술 행렬 \\(B=\\begin{pmatrix}2&1&0\\\\1&2&1\\\\0&1&-1\\end{pmatrix}\\)의 서명에서 첫 정수 호몰로지군의 위수를 빼라.",
      "선도 주행렬식은 \\(2,3,-5\\)이다. LDL 피벗 부호는 +,+,-이므로 서명 1, 호몰로지 위수 5, 차는 -4이다."
    ],
    "en": [
      "Subtract the order of the first integral homology group from the signature of surgery matrix \\(B=\\begin{pmatrix}2&1&0\\\\1&2&1\\\\0&1&-1\\end{pmatrix}\\). Enter an integer.",
      "The leading principal minors are \\(2,3,-5\\). The LDL pivot signs are +,+,-, giving signature 1 and homology order 5, hence -4."
    ]
  },
  "gt16.lickorish.ch13.q09": {
    "source": [
      "수술 행렬 \\(B=\\begin{pmatrix}4&1\\\\1&3\\end{pmatrix}\\)에 대해 연결형식의 부호 관례를 \\(\\lambda([x],[y])=x^{\\mathsf T}B^{-1}y\\bmod\\mathbb Z\\)로 정한다. 표준기저를 \\(e_1,e_2\\)라 하고, \\(\\lambda([e_1+e_2],[e_2])\\)의 \\([0,1)\\) 안의 대표값을 \\(r\\)이라 할 때 \\(11r\\)을 구하라. 답은 정수로 입력하라.",
      "\\(B^{-1}=\\tfrac1{11}\\begin{pmatrix}3&-1\\\\-1&4\\end{pmatrix}\\)이다. 따라서 \\((e_1+e_2)^{\\mathsf T}B^{-1}e_2=3/11\\)이며 이미 원하는 범위 안에 있다. 답은 \\(3\\)이다."
    ],
    "en": [
      "For the surgery matrix \\(B=\\begin{pmatrix}4&1\\\\1&3\\end{pmatrix}\\), use the linking-form convention \\(\\lambda([x],[y])=x^{\\mathsf T}B^{-1}y\\bmod\\mathbb Z\\). Let \\(e_1,e_2\\) be the standard basis and \\(r\\) the representative of \\(\\lambda([e_1+e_2],[e_2])\\) in \\([0,1)\\). Find \\(11r\\). Enter an integer.",
      "We have \\(B^{-1}=\\tfrac1{11}\\begin{pmatrix}3&-1\\\\-1&4\\end{pmatrix}\\). Thus \\((e_1+e_2)^{\\mathsf T}B^{-1}e_2=3/11\\), already in the required interval. The answer is \\(3\\)."
    ]
  },
  "gt16.lickorish.ch14.q01": {
    "source": [
      "Kauffman bracket의 loop 인자 \\(\\delta=-A^2-A^{-2}\\)를 사용한다. \\(A=1\\), unknot 평가 1일 때 4성분 unlink의 평가는?",
      "\\(\\delta^3=(-2)^3=-8\\)이다.",
      "8",
      "16",
      "-8",
      "-16"
    ],
    "en": [
      "Use the Kauffman bracket loop factor \\(\\delta=-A^2-A^{-2}\\). At \\(A=1\\), with unknot evaluation 1, what is the evaluation of the four-component unlink?",
      "It is \\(\\delta^3=(-2)^3=-8\\).",
      "8",
      "16",
      "-8",
      "-16"
    ]
  },
  "gt16.lickorish.ch14.q02": {
    "source": [
      "양의 curl의 bracket 인자가 \\(-A^3\\)일 때 writhe가 2인 유향 도표의 Jones 정규화 인자는?",
      "\\((-A^3)^{-2}=A^{-6}\\)이다.",
      "\\(A^{-6}\\)",
      "\\(A^6\\)",
      "\\(-A^{-6}\\)",
      "\\(A^{-2}\\)"
    ],
    "en": [
      "If the bracket factor for a positive curl is \\(-A^3\\), what is the Jones normalization factor for an oriented diagram of writhe 2?",
      "It is \\((-A^3)^{-2}=A^{-6}\\).",
      "\\(A^{-6}\\)",
      "\\(A^6\\)",
      "\\(-A^{-6}\\)",
      "\\(A^{-2}\\)"
    ]
  },
  "gt16.lickorish.ch14.q03": {
    "source": [
      "Temperley–Lieb 대수에서 \\(e^2=\\delta e\\), \\(\\delta\\ne0\\)이다. \\(1-ce\\)가 \\(e\\)를 소거하려면 \\(c\\)는?",
      "\\((1-ce)e=(1-c\\delta)e\\)이다. 여기서 표준 생성원은 0이 아니다.",
      "\\(0\\)",
      "\\(2/\\delta\\)",
      "\\(-1/\\delta\\)",
      "\\(1/\\delta\\)"
    ],
    "en": [
      "In the Temperley–Lieb algebra let \\(e^2=\\delta e\\), with \\(\\delta\\ne0\\). Which \\(c\\) makes \\(1-ce\\) annihilate the nonzero generator \\(e\\)?",
      "We have \\((1-ce)e=(1-c\\delta)e\\), and the standard generator is nonzero.",
      "\\(0\\)",
      "\\(2/\\delta\\)",
      "\\(-1/\\delta\\)",
      "\\(1/\\delta\\)"
    ]
  },
  "gt16.lickorish.ch14.q04": {
    "source": [
      "양자차원을 \\(d_0=1,d_1=2,d_{j+1}=2d_j-d_{j-1}\\)로 특수화한다. \\(d_5\\)를 구하라. 답은 정수로 입력하라.",
      "귀납적으로 \\(d_j=j+1\\)이다."
    ],
    "en": [
      "Specialize the quantum dimensions by \\(d_0=1,d_1=2,d_{j+1}=2d_j-d_{j-1}\\). Find \\(d_5\\). Enter an integer.",
      "Induction gives \\(d_j=j+1\\)."
    ]
  },
  "gt16.lickorish.ch14.q05": {
    "source": [
      "\\(\\delta=0\\)인 표준 2-strand Temperley–Lieb 대수에서 \\(1-ce\\) 꼴의 원소는 어떤 복소수 \\(c\\)에 대해서도 \\(e\\)를 소거하지 못한다.",
      "\\(e^2=0\\)이고 \\(e\\ne0\\)이므로 곱은 항상 \\(e\\)이다.",
      "참",
      "거짓"
    ],
    "en": [
      "In the standard two-strand Temperley–Lieb algebra with \\(\\delta=0\\), no element of the form \\(1-ce\\) annihilates \\(e\\) for any complex \\(c\\).",
      "Since \\(e^2=0\\) and \\(e\\ne0\\), the product is always \\(e\\).",
      "True",
      "False"
    ]
  },
  "gt16.lickorish.ch14.q06": {
    "source": [
      "\\(e^2=2e\\), \\(R=2-e\\), \\(T(1)=4,T(e)=2\\)인 닫힘 평가 모형에서 \\(T(R^3)\\)은?",
      "\\(P=e/2\\)는 멱등원이고 \\(R=2(1-P)\\)이다. 따라서 \\(T(R^3)=8(4-1)=24\\)이다.",
      "8",
      "16",
      "24",
      "32"
    ],
    "en": [
      "In a closure evaluation model with \\(e^2=2e\\), \\(R=2-e\\), and \\(T(1)=4,T(e)=2\\), what is \\(T(R^3)\\)?",
      "The element \\(P=e/2\\) is idempotent and \\(R=2(1-P)\\). Hence \\(T(R^3)=8(4-1)=24\\).",
      "8",
      "16",
      "24",
      "32"
    ]
  },
  "gt16.lickorish.ch14.q07": {
    "source": [
      "\\(d_0=1,d_1=\\sqrt2,d_{j+1}=\\sqrt2 d_j-d_{j-1}\\)이다. Jones–Wenzl 재귀에서 \\(f_{n+1}\\)을 만들 때 \\(d_n\\)으로 나눈다고 하자. 처음으로 분모가 0이 되는 projector는?",
      "\\(d_2=1,d_3=0\\)이므로 \\(f_4\\)에서 처음 문제가 생긴다.",
      "\\(f_1\\)",
      "\\(f_2\\)",
      "\\(f_3\\)",
      "\\(f_4\\)"
    ],
    "en": [
      "Let \\(d_0=1,d_1=\\sqrt2,d_{j+1}=\\sqrt2 d_j-d_{j-1}\\). Suppose the Jones–Wenzl recursion divides by \\(d_n\\) when constructing \\(f_{n+1}\\). Which projector first encounters a zero denominator?",
      "We get \\(d_2=1,d_3=0\\), so the first obstruction occurs at \\(f_4\\).",
      "\\(f_1\\)",
      "\\(f_2\\)",
      "\\(f_3\\)",
      "\\(f_4\\)"
    ]
  },
  "gt16.lickorish.ch14.q08": {
    "source": [
      "세 줄 Temperley–Lieb 대수에서 \\(e_i^2=2e_i\\) 및 \\(e_1e_2e_1=e_1,\\ e_2e_1e_2=e_2\\)라 하자. 선형 닫힘 평가 \\(T\\)는 \\(T(e_i)=4\\), \\(T(e_1e_2)=T(e_2e_1)=2\\)를 만족한다. \\(R=e_1e_2-e_2e_1\\)에 대해 \\(T(R^2)\\)를 구하라. 답은 정수로 입력하라.",
      "\\((e_1e_2)^2=e_1e_2\\), \\((e_2e_1)^2=e_2e_1\\)이며 가운데 두 교차항은 각각 \\(2e_1,2e_2\\)이다. 따라서 \\(T(R^2)=2+2-2\\cdot4-2\\cdot4=-12\\)이다."
    ],
    "en": [
      "In the three-strand Temperley–Lieb algebra, use \\(e_i^2=2e_i\\) and \\(e_1e_2e_1=e_1,\\ e_2e_1e_2=e_2\\). Let the linear closure evaluation \\(T\\) satisfy \\(T(e_i)=4\\) and \\(T(e_1e_2)=T(e_2e_1)=2\\). For \\(R=e_1e_2-e_2e_1\\), compute \\(T(R^2)\\). Enter an integer.",
      "We have \\((e_1e_2)^2=e_1e_2\\) and \\((e_2e_1)^2=e_2e_1\\), while the two cross terms are \\(2e_1,2e_2\\), respectively. Thus \\(T(R^2)=2+2-2\\cdot4-2\\cdot4=-12\\)."
    ]
  },
  "gt16.lickorish.ch14.q09": {
    "source": [
      "\\(\\mathrm{SU}(2)\\) 레벨 \\(2\\)에서 세 색의 양자 차원은 \\(1,\\sqrt2,1\\), 비틀림 인자는 \\(1,e^{3\\pi i/8},-1\\)이라고 하자. 프레이밍 \\(m\\)을 가진 자명매듭의 Kirby 색 평가가 \\(F_m=\\sum_j d_j^2\\theta_j^m\\)일 때 \\(|F_4|^2\\)를 구하라. 답은 정수로 입력하라.",
      "두 끝 색의 기여는 각각 \\(1\\)이다. 가운데 색의 양자 차원 제곱은 \\(2\\)이고 비틀림의 네제곱이 \\(e^{3\\pi i/2}=-i\\)이므로 \\(F_4=2-2i\\)이다. 절댓값 제곱은 \\(8\\)이다."
    ],
    "en": [
      "At \\(\\mathrm{SU}(2)\\) level \\(2\\), use quantum dimensions \\(1,\\sqrt2,1\\) and twists \\(1,e^{3\\pi i/8},-1\\). If the Kirby-colored value of the \\(m\\)-framed unknot is \\(F_m=\\sum_j d_j^2\\theta_j^m\\), find \\(|F_4|^2\\). Enter an integer.",
      "The two end colors contribute \\(1\\) each. The middle quantum dimension has square \\(2\\) and its twist has fourth power \\(e^{3\\pi i/2}=-i\\). Hence \\(F_4=2-2i\\) and its squared modulus is \\(8\\)."
    ]
  }
});
