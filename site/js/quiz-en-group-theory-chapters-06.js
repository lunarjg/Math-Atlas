// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "gp06.clay.ch05.q01": {
    "source": [
      "자유군의 왼쪽 곱셈 작용에서 \\(a\\)는 \\(a^{-1}b\\)를 어디로 보내는가?",
      "첫 두 글자가 소거되어 \\(b\\)가 된다.",
      "\\(ab\\)",
      "\\(b\\)",
      "\\(a^2b\\)",
      "\\(ba\\)"
    ],
    "en": [
      "Under the left multiplication action of a free group, where does \\(a\\) send \\(a^{-1}b\\)?",
      "The first two letters cancel, leaving \\(b\\).",
      "\\(ab\\)",
      "\\(b\\)",
      "\\(a^2b\\)",
      "\\(ba\\)"
    ]
  },
  "gp06.clay.ch05.q02": {
    "source": [
      "집합 \\(X\\) 위의 전단사 \\(g\\)와 서로소인 비어 있지 않은 부분집합 \\(P,N\\)이 \\(g(X\\setminus N)\\subset P\\)를 만족한다. 반드시 성립하는 것은?",
      "역상을 취하면 \\(g^{-1}(X\\setminus P)\\subset N\\)이다.",
      "\\(g(N)\\subset P\\)",
      "\\(g(P)=N\\)",
      "\\(g^{-1}(X\\setminus P)\\subset N\\)",
      "\\(g^{-1}(P)\\subset N\\)"
    ],
    "en": [
      "Let \\(g\\) be a bijection of \\(X\\), and let \\(P,N\\) be disjoint nonempty subsets with \\(g(X\\setminus N)\\subset P\\). What must hold?",
      "Taking inverse images gives \\(g^{-1}(X\\setminus P)\\subset N\\).",
      "\\(g(N)\\subset P\\)",
      "\\(g(P)=N\\)",
      "\\(g^{-1}(X\\setminus P)\\subset N\\)",
      "\\(g^{-1}(P)\\subset N\\)"
    ]
  },
  "gp06.clay.ch05.q03": {
    "source": [
      "자유군 \\(F(a,b)\\)의 축약 단어 중 첫 글자가 \\(a\\)인 집합을 \\(P\\)라 하자. \\(a^3P\\)의 모든 단어는 무엇으로 시작하는가?",
      "첫 글자가 \\(a\\)이므로 소거 없이 \\(a^4\\)가 앞에 온다.",
      "\\(b\\)",
      "\\(a^{-1}\\)",
      "\\(a^3b\\)",
      "\\(a^4\\)"
    ],
    "en": [
      "Let \\(P\\) consist of reduced words in \\(F(a,b)\\) beginning with \\(a\\). What prefix does every word in \\(a^3P\\) have?",
      "No cancellation occurs, so the prefix is \\(a^4\\).",
      "\\(b\\)",
      "\\(a^{-1}\\)",
      "\\(a^3b\\)",
      "\\(a^4\\)"
    ]
  },
  "gp06.clay.ch05.q04": {
    "source": [
      "\\(F(a,b)\\)에서 첫 글자가 \\(a\\)인 길이 3의 축약 단어 수는? 답은 정수로 입력하라.",
      "뒤의 두 글자는 각각 직전 글자의 역원을 제외한 3가지이다. \\(3^2=9\\)."
    ],
    "en": [
      "How many reduced words of length 3 in \\(F(a,b)\\) begin with \\(a\\)? Enter an integer.",
      "Each remaining letter has three choices, excluding the inverse of its predecessor. Thus \\(3^2=9\\)."
    ]
  },
  "gp06.clay.ch05.q05": {
    "source": [
      "서로소인 비어 있지 않은 \\(P,N\\)과 전단사 \\(g\\)가 \\(g(X\\setminus N)\\subset P\\)를 만족하면 모든 양의 정수 \\(n\\)에 대해 \\(g^n(P)\\subset P\\)이다.",
      "\\(P\\subset X\\setminus N\\)이므로 귀납적으로 성립한다.",
      "참",
      "거짓"
    ],
    "en": [
      "If disjoint nonempty sets \\(P,N\\) and a bijection \\(g\\) satisfy \\(g(X\\setminus N)\\subset P\\), then \\(g^n(P)\\subset P\\) for every positive integer \\(n\\).",
      "Since \\(P\\subset X\\setminus N\\), induction proves the claim.",
      "True",
      "False"
    ]
  },
  "gp06.clay.ch05.q06": {
    "source": [
      "실수 사영직선에서 \\(A(x)=x+3\\), \\(B(x)=x/(3x+1)\\)이다. \\(P=\\{|x|>1\\}\\cup\\{\\infty\\}\\), \\(N=\\{|x|<1\\}\\)을 사용한다. 어느 결론이 옳은가?",
      "모든 \\(n\\ne0\\)에 대해 \\(A^n(N)\\subset P\\)이고, \\(B^n(x)=1/(3n+1/x)\\)이므로 \\(B^n(P)\\subset N\\)이다. Ping-pong으로 자유군이다.",
      "두 생성자는 자유군의 자유기저이다.",
      "두 생성자는 가환한다.",
      "생성군은 유한하다.",
      "두 생성자는 서로 역원이다."
    ],
    "en": [
      "On the real projective line let \\(A(x)=x+3\\), \\(B(x)=x/(3x+1)\\). Use \\(P=\\{|x|>1\\}\\cup\\{\\infty\\}\\) and \\(N=\\{|x|<1\\}\\). Which conclusion is correct?",
      "For every \\(n\\ne0\\), \\(A^n(N)\\subset P\\) and \\(B^n(x)=1/(3n+1/x)\\) gives \\(B^n(P)\\subset N\\). Ping-pong gives a free group.",
      "The generators freely generate a free group.",
      "The generators commute.",
      "The generated group is finite.",
      "The generators are inverses."
    ]
  },
  "gp06.clay.ch05.q07": {
    "source": [
      "서로소인 비어 있지 않은 \\(P,N\\)에 대해 \\(a(N)\\subset P\\), \\(b(P)\\subset N\\)만 가정한다. 자유군 생성 결론의 반례는?",
      "두 점에서 같은 교환을 택하면 조건을 만족하지만 \\(a^2=1\\)이다. 나머지는 자유군의 왼쪽 곱셈 작용에서 자유기저이다.",
      "자유군의 기저 두 원소의 왼쪽 곱셈",
      "두 점에서 동일한 교환 두 개",
      "자유군 기저의 한 원소를 역원으로 바꾼 왼쪽 곱셈",
      "자유군 기저 순서를 바꾼 왼쪽 곱셈"
    ],
    "en": [
      "Assume only \\(a(N)\\subset P\\) and \\(b(P)\\subset N\\) for disjoint nonempty sets \\(P,N\\). Which is a counterexample to free generation?",
      "The same transposition on two points satisfies the conditions but has \\(a^2=1\\). The other pairs are free bases acting by left multiplication.",
      "Left multiplication by two free basis elements",
      "Two identical transpositions on a two-point set",
      "Left multiplication by a free basis with one element inverted",
      "Left multiplication by a reordered free basis"
    ]
  },
  "gp06.clay.ch05.q08": {
    "source": [
      "\\(F(a,b)\\)의 길이 \\(4\\)인 축약어 중에서 왼쪽에 \\(a^{-2}\\)를 곱한 뒤 축약하면 첫 글자가 \\(b\\) 또는 \\(b^{-1}\\)인 것은 몇 개인가? 답은 정수로 입력하라.",
      "첫 글자가 \\(b\\) 또는 \\(b^{-1}\\)이려면 앞에 붙인 두 개의 \\(a^{-1}\\)이 모두 소거되어야 한다. 따라서 원래 단어의 앞부분은 \\(aa\\)이고 셋째 글자는 \\(b\\) 또는 \\(b^{-1}\\)이다. 각각에 대해 마지막 글자는 세 가지이므로 모두 \\(6\\)개이다."
    ],
    "en": [
      "Among reduced words of length \\(4\\) in \\(F(a,b)\\), how many are sent by left multiplication by \\(a^{-2}\\) into the union of the first-letter domains for \\(b\\) and \\(b^{-1}\\)? Enter an integer.",
      "An image starting with \\(b\\) or \\(b^{-1}\\) requires both prefixed copies of \\(a^{-1}\\) to cancel. The original word therefore starts with \\(aa\\), then has third letter \\(b\\) or \\(b^{-1}\\). The last letter has three choices for each such third letter, yielding \\(6\\)."
    ]
  },
  "gp06.clay.ch05.q09": {
    "source": [
      "\\(F(a,b)\\)에서 \\(a^2ba^{-2}b^{-1}\\)의 \\(7\\)제곱을 축약한 단어의 길이는 얼마인가? 답은 정수로 입력하라.",
      "단어는 길이 6이고 첫 글자와 마지막 글자가 서로 역원이 아니므로 순환 축약되어 있다. 따라서 길이는 \\(7\\cdot6=42\\)이다."
    ],
    "en": [
      "What is the reduced word length of the seventh power of \\(a^2ba^{-2}b^{-1}\\) in \\(F(a,b)\\)? Enter an integer.",
      "The word has length 6 and is cyclically reduced because its first and last letters are not inverses. Hence the length is \\(7\\cdot6=42\\)."
    ]
  },
  "gp06.clay.ch06.q01": {
    "source": [
      "\\(F(a,b)\\)에서 \\(\\phi(a)=ab,\\phi(b)=b\\)일 때 \\(\\phi^{-1}(a)\\)는?",
      "\\(\\phi(ab^{-1})=a\\)이다.",
      "\\(ab^{-1}\\)",
      "\\(ba^{-1}\\)",
      "\\(ab\\)",
      "\\(b^{-1}a\\)"
    ],
    "en": [
      "In \\(F(a,b)\\), let \\(\\phi(a)=ab,\\phi(b)=b\\). What is \\(\\phi^{-1}(a)\\)?",
      "\\(\\phi(ab^{-1})=a\\).",
      "\\(ab^{-1}\\)",
      "\\(ba^{-1}\\)",
      "\\(ab\\)",
      "\\(b^{-1}a\\)"
    ]
  },
  "gp06.clay.ch06.q02": {
    "source": [
      "\\(F(a,b)\\)의 아벨화에서 \\(a\\mapsto b, b\\mapsto a^{-1}\\)의 행렬은? 열벡터 관례를 사용한다.",
      "두 열은 각각 \\((0,1)^T,(-1,0)^T\\)이다.",
      "\\(\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}\\)",
      "\\(I\\)"
    ],
    "en": [
      "What is the matrix induced on the abelianization of \\(F(a,b)\\) by \\(a\\mapsto b, b\\mapsto a^{-1}\\)? Use column vectors.",
      "The columns are \\((0,1)^T,(-1,0)^T\\).",
      "\\(\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}\\)",
      "\\(\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}\\)",
      "\\(I\\)"
    ]
  },
  "gp06.clay.ch06.q03": {
    "source": [
      "내부 자기동형 \\(w\\mapsto awa^{-1}\\)이 반드시 고정하는 것은?",
      "켤레는 아벨화에서 사라진다. 나머지는 일반적으로 고정되지 않는다.",
      "모든 축약 단어의 길이",
      "아벨화의 모든 원소",
      "모든 단어의 첫 글자",
      "생성자 b"
    ],
    "en": [
      "What must the inner automorphism \\(w\\mapsto awa^{-1}\\) fix?",
      "Conjugation disappears in the abelianization. The other objects are not fixed in general.",
      "The length of every reduced word",
      "Every element of the abelianization",
      "The first letter of every word",
      "The generator b"
    ]
  },
  "gp06.clay.ch06.q04": {
    "source": [
      "\\(\\phi(a)=ab,\\phi(b)=b\\)일 때 \\(\\phi^5(a^{-2})\\)에서 \\(b\\)의 지수합은? 답은 정수로 입력하라.",
      "\\(\\phi^5(a)=ab^5\\)이므로 역제곱의 지수합은 \\(-10\\)이다."
    ],
    "en": [
      "If \\(\\phi(a)=ab,\\phi(b)=b\\), what is the exponent sum of \\(b\\) in \\(\\phi^5(a^{-2})\\)? Enter an integer.",
      "Since \\(\\phi^5(a)=ab^5\\), the inverse square has exponent sum \\(-10\\)."
    ]
  },
  "gp06.clay.ch06.q05": {
    "source": [
      "자유군의 자기동형은 원시 원소(어떤 자유기저에 속하는 원소)를 원시 원소로 보낸다.",
      "자기동형은 자유기저를 자유기저로 보낸다.",
      "참",
      "거짓"
    ],
    "en": [
      "An automorphism of a free group sends primitive elements (elements belonging to some free basis) to primitive elements.",
      "An automorphism sends a free basis to a free basis.",
      "True",
      "False"
    ]
  },
  "gp06.clay.ch06.q06": {
    "source": [
      "\\(F(a,b)\\)의 자기동형이 \\(a\\)를 \\(a^2b^2\\)로 보낼 수 없는 이유는?",
      "아벨화 행렬의 첫 열이 \\((2,2)^T\\)이면 행렬식은 짝수이므로 \\(\\pm1\\)이 될 수 없다.",
      "단어 길이가 보존되기 때문이다.",
      "모든 자기동형은 내부 자기동형이기 때문이다.",
      "모든 자기동형은 생성자를 고정하기 때문이다.",
      "아벨화에서 원시 벡터가 아니기 때문이다."
    ],
    "en": [
      "Why can no automorphism of \\(F(a,b)\\) send \\(a\\) to \\(a^2b^2\\)?",
      "If the first column of the abelianization matrix is \\((2,2)^T\\), its determinant is even and cannot be \\(\\pm1\\).",
      "Word length is preserved.",
      "Every automorphism is inner.",
      "Every automorphism fixes the generators.",
      "Its abelianization is not a primitive vector."
    ]
  },
  "gp06.clay.ch06.q07": {
    "source": [
      "\\(F(a,b,c)\\)에서 \\(\\phi(a)=a[b,c],\\phi(b)=b,\\phi(c)=c\\), \\([b,c]=bcb^{-1}c^{-1}\\)이다. 어느 설명이 옳은가?",
      "역함수는 \\(a\\mapsto a[b,c]^{-1}\\)이고 나머지를 고정한다. 아벨화에서는 항등이지만, 내부 자기동형이라면 켤레 원소가 \\(b,c\\) 모두와 가환해야 하므로 항등원이다. 실제로 \\(a\\)는 변한다.",
      "자기동형이 아니다.",
      "아벨화에서 비항등이다.",
      "아벨화에서 항등인 비내부 자기동형이다.",
      "항등 자기동형이다."
    ],
    "en": [
      "In \\(F(a,b,c)\\), let \\(\\phi(a)=a[b,c],\\phi(b)=b,\\phi(c)=c\\), where \\([b,c]=bcb^{-1}c^{-1}\\). Which statement is correct?",
      "The inverse sends \\(a\\) to \\(a[b,c]^{-1}\\) and fixes the others. Abelianization is trivial, but an inner automorphism fixing both \\(b,c\\) must have a conjugator in their trivial common centralizer. Yet \\(a\\) changes.",
      "It is not an automorphism.",
      "It acts nontrivially on abelianization.",
      "It is a non-inner automorphism acting trivially on abelianization.",
      "It is the identity automorphism."
    ]
  },
  "gp06.clay.ch06.q08": {
    "source": [
      "\\(\\phi(a)=ab,\\phi(b)=a\\)인 자기동형에서 \\(\\phi^4(a)\\)의 축약 길이에서 \\(\\phi^4(b)\\)의 축약 길이를 빼면? 답은 정수로 입력하라.",
      "양의 단어라 소거가 없고 길이 쌍은 \\((1,1),(2,1),(3,2),(5,3),(8,5)\\)이다. 차는 3이다."
    ],
    "en": [
      "For the automorphism \\(\\phi(a)=ab,\\phi(b)=a\\), subtract the reduced length of \\(\\phi^4(b)\\) from that of \\(\\phi^4(a)\\). Enter an integer.",
      "All words are positive, so no cancellation occurs. The length pairs are \\((1,1),(2,1),(3,2),(5,3),(8,5)\\). The difference is 3."
    ]
  },
  "gp06.clay.ch06.q09": {
    "source": [
      "\\(F(a,b)\\)의 자기동형 \\(\\psi(a)=ab^2,\\psi(b)=ab^3\\)에 대해 아벨화에서 유도된 행렬을 \\(M\\)이라 하자. \\(\\det(M-I)\\)는? 답은 정수로 입력하라.",
      "두 상의 몫 \\(\\psi(a)^{-1}\\psi(b)=b\\)로부터 \\(a\\)도 복원된다. \\(M=\\begin{pmatrix}1&1\\\\2&3\\end{pmatrix}\\)이므로 \\(\\det(M-I)=-2\\)이다."
    ],
    "en": [
      "For the automorphism \\(\\psi(a)=ab^2,\\psi(b)=ab^3\\) of \\(F(a,b)\\), let \\(M\\) be its induced matrix on abelianization. What is \\(\\det(M-I)\\)? Enter an integer.",
      "The quotient \\(\\psi(a)^{-1}\\psi(b)=b\\) recovers \\(b\\), then \\(a\\). Since \\(M=\\begin{pmatrix}1&1\\\\2&3\\end{pmatrix}\\), we obtain \\(\\det(M-I)=-2\\)."
    ]
  }
});
