// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "la04.horn.ch05.q01": {
    "source": [
      "\\(A=\\begin{pmatrix}2&-3\\\\1&4\\end{pmatrix}\\)의 유도 1-노름은?",
      "절댓값 열합은 3, 7이므로 최댓값은 7이다.",
      "3",
      "5",
      "7",
      "10"
    ],
    "en": [
      "What is the induced 1-norm of \\(A=\\begin{pmatrix}2&-3\\\\1&4\\end{pmatrix}\\)?",
      "The absolute column sums are 3 and 7, so their maximum is 7.",
      "3",
      "5",
      "7",
      "10"
    ]
  },
  "la04.horn.ch05.q02": {
    "source": [
      "\\(A=\\begin{pmatrix}1&-2&3\\\\0&4&-1\\end{pmatrix}\\)의 유도 무한대 노름을 구하라. 답은 정수로 입력하라.",
      "절댓값 행합은 6, 5이다."
    ],
    "en": [
      "Find the induced infinity norm of \\(A=\\begin{pmatrix}1&-2&3\\\\0&4&-1\\end{pmatrix}\\). Enter an integer.",
      "The absolute row sums are 6 and 5."
    ]
  },
  "la04.horn.ch05.q03": {
    "source": [
      "\\(A=\\begin{pmatrix}0&3\\\\-2&0\\end{pmatrix}\\)의 스펙트럴 노름은?",
      "\\(A^*A=\\operatorname{diag}(4,9)\\)이므로 최대 특잇값은 3이다.",
      "2",
      "3",
      "5",
      "9"
    ],
    "en": [
      "What is the spectral norm of \\(A=\\begin{pmatrix}0&3\\\\-2&0\\end{pmatrix}\\)?",
      "Since \\(A^*A=\\operatorname{diag}(4,9)\\), the largest singular value is 3.",
      "2",
      "3",
      "5",
      "9"
    ]
  },
  "la04.horn.ch05.q04": {
    "source": [
      "\\(u=(3,4)^T,\\ v=(0,2)^T\\)일 때 \\(uv^T\\)의 스펙트럴 노름을 구하라. 답은 정수로 입력하라.",
      "계수 1 행렬의 유일한 양의 특잇값은 \\(\\|u\\|_2\\|v\\|_2=5\\cdot2\\)이다."
    ],
    "en": [
      "Find the spectral norm of \\(uv^T\\) for \\(u=(3,4)^T,\\ v=(0,2)^T\\). Enter an integer.",
      "The only positive singular value of this rank-one matrix is \\(\\|u\\|_2\\|v\\|_2=5\\cdot2\\)."
    ]
  },
  "la04.horn.ch05.q05": {
    "source": [
      "\\(A=\\operatorname{diag}(2,-5)\\)에 대해 \\(\\|Ax\\|_2=\\|A\\|_2\\|x\\|_2\\)를 만족하는 벡터는?",
      "최대 특잇값 5에 대응하는 오른쪽 특이벡터는 두 번째 좌표축에 있다.",
      "\\((1,0)^T\\)",
      "\\((1,1)^T\\)",
      "\\((2,-1)^T\\)",
      "\\((0,3)^T\\)"
    ],
    "en": [
      "For \\(A=\\operatorname{diag}(2,-5)\\), which vector satisfies \\(\\|Ax\\|_2=\\|A\\|_2\\|x\\|_2\\)?",
      "Right singular vectors for the largest singular value 5 lie on the second coordinate axis.",
      "\\((1,0)^T\\)",
      "\\((1,1)^T\\)",
      "\\((2,-1)^T\\)",
      "\\((0,3)^T\\)"
    ]
  },
  "la04.horn.ch05.q06": {
    "source": [
      "\\(A=\\begin{pmatrix}1&4\\\\0&1\\end{pmatrix}\\), \\(D=\\operatorname{diag}(t,1)\\), \\(t>0\\)이다. \\(\\|D^{-1}AD\\|_\\infty\\le2\\)의 필요충분조건은?",
      "변환 후 비대각 성분은 \\(4/t\\)이고 최대 행합은 \\(1+4/t\\)이다.",
      "\\(t\\ge4\\)",
      "\\(t\\le4\\)",
      "\\(t\\ge2\\)",
      "\\(t=1\\)"
    ],
    "en": [
      "Let \\(A=\\begin{pmatrix}1&4\\\\0&1\\end{pmatrix}\\), \\(D=\\operatorname{diag}(t,1)\\), \\(t>0\\). What is necessary and sufficient for \\(\\|D^{-1}AD\\|_\\infty\\le2\\)?",
      "The transformed off-diagonal entry is \\(4/t\\), and the maximum row sum is \\(1+4/t\\).",
      "\\(t\\ge4\\)",
      "\\(t\\le4\\)",
      "\\(t\\ge2\\)",
      "\\(t=1\\)"
    ]
  },
  "la04.horn.ch05.q07": {
    "source": [
      "\\(A\\)는 실수 3차 정사각행렬이고 \\(\\|A\\|_2\\le4\\), \\(|\\det A|=64\\)이다. \\(\\|A\\|_F^2\\)를 구하라. 답은 정수로 입력하라.",
      "세 특잇값은 각각 4 이하이고 곱은 64이므로 모두 4이다. 제곱합은 \\(3\\cdot16=48\\)이다."
    ],
    "en": [
      "Let \\(A\\) be a real 3-by-3 matrix with \\(\\|A\\|_2\\le4\\) and \\(|\\det A|=64\\). Find \\(\\|A\\|_F^2\\). Enter an integer.",
      "All three singular values are at most 4 and their product is 64, so each equals 4. Their squared sum is \\(3\\cdot16=48\\)."
    ]
  },
  "la04.horn.ch05.q08": {
    "source": [
      "\\(A\\in\\mathbb C^{3\\times3}\\)가 영행렬이 아닐 때 \\(\\|AB\\|_F=\\|A\\|_F\\|B\\|_F\\)를 만족하는 영이 아닌 \\(B\\in\\mathbb C^{3\\times3}\\)가 존재할 필요충분조건은?",
      "\\(B\\)의 각 열에 부등식을 적용하여 합하면 \\(\\|AB\\|_F\\le\\|A\\|_2\\|B\\|_F\\)이다. 따라서 등호를 얻으려면 \\(\\|A\\|_2=\\|A\\|_F\\)여야 하고, 이는 영이 아닌 특잇값이 정확히 하나라는 뜻이다. 역으로 그 특잇값의 단위 오른쪽 특이벡터를 \\(B\\)의 유일한 비영 열로 잡으면 된다.",
      "\\(A\\)가 정규행렬이다",
      "\\(A\\)의 계수가 \\(1\\)이다",
      "\\(A\\)가 가역이다",
      "모든 영이 아닌 \\(A\\)에 대해 성립한다"
    ],
    "en": [
      "Let \\(A\\in\\mathbb C^{3\\times3}\\) be nonzero. When does there exist a nonzero \\(B\\in\\mathbb C^{3\\times3}\\) with \\(\\|AB\\|_F=\\|A\\|_F\\|B\\|_F\\)?",
      "Summing over the columns of \\(B\\) gives \\(\\|AB\\|_F\\le\\|A\\|_2\\|B\\|_F\\). Thus equality in the question forces \\(\\|A\\|_2=\\|A\\|_F\\), which for nonzero \\(A\\) says that it has exactly one nonzero singular value. Conversely, choose \\(B\\) with one nonzero column equal to a unit right singular vector for that value.",
      "Exactly when \\(A\\) is normal",
      "Exactly when \\(A\\) has rank one",
      "Exactly when \\(A\\) is invertible",
      "For every nonzero \\(A\\)"
    ]
  },
  "la04.horn.ch05.q09": {
    "source": [
      "모든 복소 정사각행렬 \\(A\\)에 대해 \\(\\|A^2\\|_2=\\|A\\|_2^2\\)이면 \\(A\\)는 정규행렬이다.",
      "반례는 \\(A=\\operatorname{diag}(3,B)\\), \\(B=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\)이다. 두 노름은 각각 3과 9이지만 B가 비정규이므로 A도 비정규이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For every complex square matrix \\(A\\), if \\(\\|A^2\\|_2=\\|A\\|_2^2\\), then \\(A\\) is normal.",
      "A counterexample is \\(A=\\operatorname{diag}(3,B)\\), where \\(B=\\begin{pmatrix}0&1\\\\0&0\\end{pmatrix}\\). The norms of A and its square are 3 and 9, but B and hence A are nonnormal.",
      "True",
      "False"
    ]
  },
  "la04.horn.ch06.q01": {
    "source": [
      "\\(A=\\begin{pmatrix}2&1\\\\-2&8\\end{pmatrix}\\)의 행 Gershgorin 원판의 합집합은?",
      "중심은 대각 성분이고 반지름은 비대각 성분의 절댓값 합이다.",
      "\\(|z-2|\\le1\\) 또는 \\(|z-8|\\le2\\)",
      "\\(|z-2|\\le2\\) 또는 \\(|z-8|\\le1\\)",
      "\\(|z-2|\\le3\\) 또는 \\(|z-8|\\le3\\)",
      "\\(|z|\\le8\\)"
    ],
    "en": [
      "What is the union of the row Gershgorin disks of \\(A=\\begin{pmatrix}2&1\\\\-2&8\\end{pmatrix}\\)?",
      "The centers are diagonal entries and the radii are absolute off-diagonal row sums.",
      "\\(|z-2|\\le1\\) or \\(|z-8|\\le2\\)",
      "\\(|z-2|\\le2\\) or \\(|z-8|\\le1\\)",
      "\\(|z-2|\\le3\\) or \\(|z-8|\\le3\\)",
      "\\(|z|\\le8\\)"
    ]
  },
  "la04.horn.ch06.q02": {
    "source": [
      "행렬 \\(A=\\begin{pmatrix}0&1&0\\\\1&1&1\\\\0&1&10\\end{pmatrix}\\)의 고윳값 중 \\(|z-10|\\le1\\)에 속하는 개수를 대수적 중복도를 포함하여 구하라. 답은 정수로 입력하라.",
      "마지막 원판은 나머지 두 원판과 분리되어 있으므로 정확히 하나의 고윳값을 포함한다."
    ],
    "en": [
      "Count the eigenvalues of \\(A=\\begin{pmatrix}0&1&0\\\\1&1&1\\\\0&1&10\\end{pmatrix}\\) in \\(|z-10|\\le1\\), with algebraic multiplicity. Enter an integer.",
      "The last disk is disjoint from the other two, so it contains exactly one eigenvalue."
    ]
  },
  "la04.horn.ch06.q03": {
    "source": [
      "\\(A=\\operatorname{diag}(1,7)\\)이고 \\(\\|E\\|_2\\le1\\)이다. \\(A+E\\)의 고윳값으로 불가능한 것은?",
      "정규행렬 섭동 정리에 의해 원래 스펙트럼까지 거리는 1 이하이다. 4만 이 조건을 위반한다. 나머지는 대각 섭동으로 실현된다.",
      "0",
      "2",
      "4",
      "8"
    ],
    "en": [
      "Let \\(A=\\operatorname{diag}(1,7)\\) and \\(\\|E\\|_2\\le1\\). Which cannot be an eigenvalue of \\(A+E\\)?",
      "Normal-matrix perturbation bounds the distance to the original spectrum by 1. Only 4 violates this; the others are realized by diagonal perturbations.",
      "0",
      "2",
      "4",
      "8"
    ]
  },
  "la04.horn.ch06.q04": {
    "source": [
      "\\(A=\\begin{pmatrix}0&9\\\\0&0\\end{pmatrix}\\), \\(E=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}\\)이다. \\(A+E\\)의 양의 고윳값을 구하라. 답은 정수로 입력하라.",
      "특성다항식은 \\(z^2-9\\)이다."
    ],
    "en": [
      "Find the positive eigenvalue of \\(A+E\\) for \\(A=\\begin{pmatrix}0&9\\\\0&0\\end{pmatrix}\\), \\(E=\\begin{pmatrix}0&0\\\\1&0\\end{pmatrix}\\). Enter an integer.",
      "The characteristic polynomial is \\(z^2-9\\)."
    ]
  },
  "la04.horn.ch06.q05": {
    "source": [
      "\\(H=H^*\\)의 최대 고윳값이 5이고 \\(F=F^*\\), \\(\\|F\\|_2\\le2\\)이다. \\(H+F\\)의 최대 고윳값에 대한 가장 좁은 보편적 구간은?",
      "Weyl 부등식으로 변화량은 절댓값 2 이하이며 \\(F=\\pm2I\\)에서 양 끝점이 실현된다.",
      "\\([0,7]\\)",
      "\\([5,7]\\)",
      "\\([3,5]\\)",
      "\\([3,7]\\)"
    ],
    "en": [
      "Let \\(H=H^*\\) have largest eigenvalue 5, and let \\(F=F^*\\) with \\(\\|F\\|_2\\le2\\). What is the narrowest universal interval for the largest eigenvalue of \\(H+F\\)?",
      "Weyl’s inequality bounds the absolute change by 2, and \\(F=\\pm2I\\) attains the endpoints.",
      "\\([0,7]\\)",
      "\\([5,7]\\)",
      "\\([3,5]\\)",
      "\\([3,7]\\)"
    ]
  },
  "la04.horn.ch06.q06": {
    "source": [
      "\\(A=\\begin{pmatrix}2&8\\\\1&6\\end{pmatrix}\\)이다. 양의 대각행렬 \\(D=\\operatorname{diag}(t,1)\\)로 변환한 \\(D^{-1}AD\\)의 두 행 Gershgorin 반지름의 합에 대한 옳은 설명은?",
      "합은 \\(8/t+t\\ge2\\sqrt8>4\\)이다. 중심 간 거리가 4이므로 어떤 양의 t에서도 분리되지 않는다.",
      "합을 4 미만으로 만들 수 있다.",
      "두 원판은 항상 겹친다.",
      "합의 최솟값은 4이다.",
      "합은 t와 무관하다."
    ],
    "en": [
      "Let \\(A=\\begin{pmatrix}2&8\\\\1&6\\end{pmatrix}\\). Which statement about the sum of the two row Gershgorin radii of \\(D^{-1}AD\\), where \\(D=\\operatorname{diag}(t,1)\\) and \\(t>0\\), is correct?",
      "The sum is \\(8/t+t\\ge2\\sqrt8>4\\). The centers are 4 apart, so no positive t separates the disks.",
      "The sum can be made less than 4.",
      "The two disks always overlap.",
      "The minimum sum is 4.",
      "The sum is independent of t."
    ]
  },
  "la04.horn.ch06.q07": {
    "source": [
      "\\(A=\\operatorname{diag}(-8,-2,5,12)\\), \\(\\|E\\|_2\\le2\\)이다. \\(A+E\\)의 고윳값 중 실수부가 엄밀히 양수인 개수를 대수적 중복도를 포함하여 구하라. 답은 정수로 입력하라.",
      "경로 \\(A+sE\\), \\(0\\le s\\le1\\)의 스펙트럼은 원래 고윳값 중심의 반지름 2 원판 안에 있다. 네 원판은 서로 분리되어 연속성에 의해 각각 하나를 포함한다. 양의 중심 두 원판만 열린 오른쪽 반평면에 있다."
    ],
    "en": [
      "Let \\(A=\\operatorname{diag}(-8,-2,5,12)\\) and \\(\\|E\\|_2\\le2\\). Count the eigenvalues of \\(A+E\\) with strictly positive real part, with algebraic multiplicity. Enter an integer.",
      "Along \\(A+sE\\), \\(0\\le s\\le1\\), the spectrum stays in radius-2 disks about the original eigenvalues. The four disks are disjoint, so continuity preserves one eigenvalue in each. Only the two positive-center disks meet the open right half-plane."
    ]
  },
  "la04.horn.ch06.q08": {
    "source": [
      "\\(A=V\\operatorname{diag}(0,10)V^{-1}\\), \\(\\|V\\|_2\\|V^{-1}\\|_2=3\\)이다. \\(\\|E\\|_2<2\\)일 때 반드시 성립하는 것은?",
      "Bauer–Fike 정리에 의해 각 섭동 고윳값은 0 또는 10까지 거리가 6 미만이다. 반지름 6 원판은 겹치므로 이 경계만으로 개별 개수를 주장할 수 없다. 실제로 A의 비정규성 때문에 반지름 2 경계도 일반적으로 성립하지 않는다. 실제 중근의 예로 \\(V=\\begin{pmatrix}1&4/5\\\\0&3/5\\end{pmatrix}\\)를 잡으면 Gram 행렬의 고윳값은 \\(9/5,1/5\\)이다. 이때 \\(A\\)의 우상단 성분은 \\(40/3\\)이고 좌하단에 \\(-15/8\\)만 더하면 특성다항식이 \\((z-5)^2\\)가 된다.",
      "모든 고윳값은 실수이다.",
      "두 고윳값은 반드시 서로 다르다.",
      "모든 고윳값은 \\(|z|<6\\) 또는 \\(|z-10|<6\\)을 만족한다.",
      "고윳값의 합은 항상 10이다."
    ],
    "en": [
      "Let \\(A=V\\operatorname{diag}(0,10)V^{-1}\\) with \\(\\|V\\|_2\\|V^{-1}\\|_2=3\\). If \\(\\|E\\|_2<2\\), which must hold?",
      "By Bauer–Fike, each perturbed eigenvalue is less than 6 from 0 or 10. The radius-6 disks overlap, so this bound alone does not give individual counts. Nonnormality also prevents a general radius-2 bound. To see that a repeated eigenvalue really can occur, take \\(V=\\begin{pmatrix}1&4/5\\\\0&3/5\\end{pmatrix}\\), whose Gram matrix has eigenvalues \\(9/5,1/5\\). Then \\(A\\) has upper-right entry \\(40/3\\); adding just the lower-left entry \\(-15/8\\) gives characteristic polynomial \\((z-5)^2\\).",
      "All eigenvalues are real.",
      "The two eigenvalues must be distinct.",
      "Every eigenvalue satisfies \\(|z|<6\\) or \\(|z-10|<6\\).",
      "The sum of the eigenvalues is always 10."
    ]
  },
  "la04.horn.ch06.q09": {
    "source": [
      "임의의 복소 정규행렬 \\(A\\)와 복소수 \\(z\\notin\\sigma(A)\\)에 대해 \\(\\|(zI-A)^{-1}\\|_2=1/\\min_{\\lambda\\in\\sigma(A)}|z-\\lambda|\\)이다.",
      "유니터리 대각화 후 역행렬의 스펙트럴 노름은 대각 성분 절댓값의 최댓값이다.",
      "참",
      "거짓"
    ],
    "en": [
      "For every complex normal matrix \\(A\\) and \\(z\\notin\\sigma(A)\\), \\(\\|(zI-A)^{-1}\\|_2=1/\\min_{\\lambda\\in\\sigma(A)}|z-\\lambda|\\).",
      "After unitary diagonalization, the spectral norm of the inverse is the largest absolute diagonal entry.",
      "True",
      "False"
    ]
  }
});
