// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "sp01.davies.ch04.q01": {
    "source": [
      "자기수반 행렬 \\(A=\\mathrm{diag}(2,7)\\)에서 벡터 \\((1,2)\\)의 Rayleigh 몫은?",
      "\\( (2+28)/5=6\\)이다.",
      "\\(2\\)",
      "\\(5\\)",
      "\\(6\\)",
      "\\(7\\)"
    ],
    "en": [
      "What is the Rayleigh quotient of \\((1,2)\\) for the self-adjoint matrix \\(A=\\mathrm{diag}(2,7)\\)?",
      "It is \\((2+28)/5=6\\).",
      "\\(2\\)",
      "\\(5\\)",
      "\\(6\\)",
      "\\(7\\)"
    ]
  },
  "sp01.davies.ch04.q02": {
    "source": [
      "차원이 적어도 \\(2\\)인 힐베르트 공간에서 하반유계 자기수반 연산자의 resolvent가 콤팩트하다. \\(R\\)은 Rayleigh 몫이고 \\(L\\)은 형식 정의역의 부분공간이다. 중복도를 포함한 두 번째 고유값은 어느 식으로 주어지는가?",
      "min–max 원리에서 2차원 형식 정의역 부분공간을 사용한다.",
      "\\(\\inf_{\\dim L=1}\\sup_{u\\in L\\setminus\\{0\\}}R(u)\\)",
      "\\(\\inf_{\\dim L=2}\\sup_{u\\in L\\setminus\\{0\\}}R(u)\\)",
      "\\(\\sup_{\\dim L=2}\\sup_{u\\in L\\setminus\\{0\\}}R(u)\\)",
      "\\(\\inf_{\\dim L=2}\\inf_{u\\in L\\setminus\\{0\\}}R(u)\\)"
    ],
    "en": [
      "Let a lower-semibounded self-adjoint operator with compact resolvent act on a Hilbert space of dimension at least \\(2\\). Write \\(R\\) for the Rayleigh quotient and let \\(L\\) range over subspaces of the form domain. Which expression gives the second eigenvalue, counting multiplicity?",
      "The min–max principle uses two-dimensional subspaces of the form domain.",
      "\\(\\inf_{\\dim L=1}\\sup_{u\\in L\\setminus\\{0\\}}R(u)\\)",
      "\\(\\inf_{\\dim L=2}\\sup_{u\\in L\\setminus\\{0\\}}R(u)\\)",
      "\\(\\sup_{\\dim L=2}\\sup_{u\\in L\\setminus\\{0\\}}R(u)\\)",
      "\\(\\inf_{\\dim L=2}\\inf_{u\\in L\\setminus\\{0\\}}R(u)\\)"
    ]
  },
  "sp01.davies.ch04.q03": {
    "source": [
      "행렬 \\(\\mathrm{diag}(-2,3,3,9)\\)의 세 번째 고유값은? 오름차순으로 중복도를 센다. 답은 정수로 입력하라.",
      "두 번째와 세 번째 고유값은 모두 3이다."
    ],
    "en": [
      "What is the third eigenvalue of \\(\\mathrm{diag}(-2,3,3,9)\\) in increasing order, counting multiplicity? Enter an integer.",
      "Both the second and third eigenvalues are 3."
    ]
  },
  "sp01.davies.ch04.q04": {
    "source": [
      "실대칭 행렬 \\(A=\\begin{pmatrix}5&2\\\\2&5\\end{pmatrix}\\)의 Rayleigh 몫 최솟값은? 답은 정수로 입력하라.",
      "고유값은 3과 7이며 작은 값이 최솟값이다."
    ],
    "en": [
      "What is the minimum Rayleigh quotient of the real symmetric matrix \\(A=\\begin{pmatrix}5&2\\\\2&5\\end{pmatrix}\\)? Enter an integer.",
      "The eigenvalues are 3 and 7; the smaller is the minimum."
    ]
  },
  "sp01.davies.ch04.q05": {
    "source": [
      "하반유계 자기수반 연산자의 형식 정의역에 속하는 모든 영이 아닌 벡터의 Rayleigh 몫은 그 연산자의 스펙트럼 하한 이상이다.",
      "스펙트럼 정리에 따른 형식 하한이다.",
      "참",
      "거짓"
    ],
    "en": [
      "Every nonzero trial vector in the form domain of a lower-semibounded self-adjoint operator has Rayleigh quotient at least the bottom of its spectrum.",
      "This is the form lower bound given by the spectral theorem.",
      "True",
      "False"
    ]
  },
  "sp01.davies.ch04.q06": {
    "source": [
      "\\(A\\)가 \\(n\\)차원 공간의 자기수반 행렬이고 \\(P\\)가 랭크 \\(1\\)인 직교사영이라 하자. \\(B=A+2I+P\\)의 고유값을 오름차순으로 셀 때, \\(1\\le k<n\\)에서 반드시 성립하는 것은?",
      "\\(P\\ge0\\)이므로 min–max 원리로 하한을 얻는다. \\(A\\)의 처음 \\(k+1\\)개 고유벡터가 생성하는 공간과 \\(\\ker P\\)의 교집합에는 \\(k\\)차원 부분공간이 있다. 거기서 \\(B\\)의 Rayleigh 몫은 \\(\\lambda_{k+1}(A)+2\\) 이하이므로 원하는 상한을 얻는다.",
      "\\(\\lambda_k(B)=\\lambda_k(A)+2\\)",
      "\\(\\lambda_{k+1}(A)+2\\le\\lambda_k(B)\\)",
      "\\(\\lambda_k(B)\\le\\lambda_k(A)+2\\)",
      "\\(\\lambda_k(A)+2\\le\\lambda_k(B)\\le\\lambda_{k+1}(A)+2\\)"
    ],
    "en": [
      "Let \\(A\\) be self-adjoint on an \\(n\\)-dimensional space, let \\(P\\) be a rank-one orthogonal projection, and set \\(B=A+2I+P\\). List eigenvalues in increasing order. Which inequality necessarily holds for \\(1\\le k<n\\)?",
      "The lower bound follows from \\(P\\ge0\\) and min–max. The span of the first \\(k+1\\) eigenvectors of \\(A\\) intersects \\(\\ker P\\) in dimension at least \\(k\\). Use a \\(k\\)-dimensional trial subspace in that intersection to bound the Rayleigh quotient of \\(B\\) by \\(\\lambda_{k+1}(A)+2\\).",
      "\\(\\lambda_k(B)=\\lambda_k(A)+2\\)",
      "\\(\\lambda_{k+1}(A)+2\\le\\lambda_k(B)\\)",
      "\\(\\lambda_k(B)\\le\\lambda_k(A)+2\\)",
      "\\(\\lambda_k(A)+2\\le\\lambda_k(B)\\le\\lambda_{k+1}(A)+2\\)"
    ]
  },
  "sp01.davies.ch04.q07": {
    "source": [
      "\\(L^2(0,1)\\)에서 곱셈 연산자 \\(Af(x)=xf(x)\\)의 Rayleigh 몫 하한에 대한 옳은 설명은?",
      "원점 근처에 지지된 함수로 0에 접근하지만, 비영 함수에 대해 적분은 양수이다.",
      "하한은 0이며 달성되지 않는다.",
      "하한은 0이며 달성된다.",
      "하한은 1이다.",
      "하한은 양수이지만 1보다 작다."
    ],
    "en": [
      "Which statement about the infimum of the Rayleigh quotient of the multiplication operator \\(Af(x)=xf(x)\\) on \\(L^2(0,1)\\) is correct?",
      "Functions supported near zero approach 0, but the integral is positive for every nonzero function.",
      "The infimum is 0 and is not attained.",
      "The infimum is 0 and is attained.",
      "The infimum is 1.",
      "The infimum is positive but less than 1."
    ]
  },
  "sp01.davies.ch04.q08": {
    "source": [
      "자기수반 행렬의 고유값이 \\(1,4,8,12\\)이다. 임의의 3차원 부분공간으로 압축한 행렬의 두 번째 고유값이 가질 수 있는 범위는?",
      "교차 정리로 4 이상 8 이하이다. 첫째와 넷째 고유벡터 및 가운데 두 고유벡터의 선형결합으로 모든 중간값을 얻는다.",
      "\\([1,4]\\)",
      "\\([8,12]\\)",
      "\\([4,8]\\)",
      "\\([1,12]\\)"
    ],
    "en": [
      "A self-adjoint matrix has eigenvalues \\(1,4,8,12\\). What is the range of possible second eigenvalues of its compression to a three-dimensional subspace?",
      "Interlacing gives bounds 4 and 8. The first and fourth eigenvectors together with a linear combination of the middle two realize every intermediate value.",
      "\\([1,4]\\)",
      "\\([8,12]\\)",
      "\\([4,8]\\)",
      "\\([1,12]\\)"
    ]
  },
  "sp01.davies.ch04.q09": {
    "source": [
      "자기수반 행렬 \\(A\\)의 스펙트럼에는 구간 \\((-4,4)\\)에서 고윳값 \\(0\\)만 있고, \\(P\\)는 그 고유공간 위의 직교사영이다. 단위벡터 \\(u\\)가 \\(\\|Au\\|=2\\)를 만족한다. 가능한 모든 \\(A,u\\)에 대해 \\(4\\|Pu\\|^2\\)의 최솟값은? 답은 정수로 입력하라.",
      "스펙트럼 분해로 \\(4=\\|Au\\|^2\\ge16\\|(I-P)u\\|^2\\)이므로 \\(4\\|Pu\\|^2\\ge3\\)이다. \\(A=\\operatorname{diag}(0,4)\\), \\(u=(\\sqrt3/2,1/2)\\)에서 달성된다."
    ],
    "en": [
      "A self-adjoint matrix \\(A\\) has no spectral value in \\((-4,4)\\) other than the eigenvalue \\(0\\). Let \\(P\\) be the orthogonal projection onto its zero eigenspace. A unit vector \\(u\\) satisfies \\(\\|Au\\|=2\\). What is the minimum of \\(4\\|Pu\\|^2\\) over all such \\(A,u\\)? Enter an integer.",
      "The spectral decomposition gives \\(4=\\|Au\\|^2\\ge16\\|(I-P)u\\|^2\\), so \\(4\\|Pu\\|^2\\ge3\\). Equality is achieved by \\(A=\\operatorname{diag}(0,4)\\) and \\(u=(\\sqrt3/2,1/2)\\)."
    ]
  },
  "sp01.davies.ch06.q01": {
    "source": [
      "구간 \\((0,L)\\)의 Dirichlet Laplacian \\(-d^2/dx^2\\)의 첫 고유값은?",
      "양 끝에서 0인 첫 사인 모드의 고유값이다.",
      "\\(0\\)",
      "\\(\\pi^2/L^2\\)",
      "\\(\\pi/L\\)",
      "\\(4\\pi^2/L^2\\)"
    ],
    "en": [
      "What is the first eigenvalue of the Dirichlet Laplacian \\(-d^2/dx^2\\) on \\((0,L)\\)?",
      "It is the eigenvalue of the first sine mode vanishing at both endpoints.",
      "\\(0\\)",
      "\\(\\pi^2/L^2\\)",
      "\\(\\pi/L\\)",
      "\\(4\\pi^2/L^2\\)"
    ]
  },
  "sp01.davies.ch06.q02": {
    "source": [
      "유계 열린집합 \\(\\Omega_1\\subset\\Omega_2\\subset\\mathbb R^n\\)의 Dirichlet Laplacian 고유값을 중복도 포함하여 정렬한다. 옳은 부등식은?",
      "영연장으로 작은 영역의 형식 정의역을 큰 영역에 포함시키고 min–max를 적용한다.",
      "\\(\\lambda_k(\\Omega_1)\\ge\\lambda_k(\\Omega_2)\\)",
      "\\(\\lambda_k(\\Omega_1)\\le\\lambda_k(\\Omega_2)\\)",
      "항상 같다.",
      "일반적인 순서가 없다."
    ],
    "en": [
      "Order the Dirichlet Laplacian eigenvalues of bounded open sets \\(\\Omega_1\\subset\\Omega_2\\subset\\mathbb R^n\\), counting multiplicity. Which inequality is correct?",
      "Extend by zero to embed the smaller form domain into the larger one and apply min–max.",
      "\\(\\lambda_k(\\Omega_1)\\ge\\lambda_k(\\Omega_2)\\)",
      "\\(\\lambda_k(\\Omega_1)\\le\\lambda_k(\\Omega_2)\\)",
      "They are always equal.",
      "There is no general ordering."
    ]
  },
  "sp01.davies.ch06.q03": {
    "source": [
      "구간 \\((0,\\pi)\\)의 Dirichlet Laplacian의 네 번째 고유값은? 답은 정수로 입력하라.",
      "고유값은 \\(n^2\\)이다."
    ],
    "en": [
      "What is the fourth eigenvalue of the Dirichlet Laplacian on \\((0,\\pi)\\)? Enter an integer.",
      "The eigenvalues are \\(n^2\\)."
    ]
  },
  "sp01.davies.ch06.q04": {
    "source": [
      "정사각형 \\((0,\\pi)^2\\)의 Dirichlet Laplacian에서 고유값 5의 중복도는? 답은 정수로 입력하라.",
      "양의 정수쌍 \\((1,2),(2,1)\\)만 제곱합 5를 준다."
    ],
    "en": [
      "What is the multiplicity of eigenvalue 5 of the Dirichlet Laplacian on \\((0,\\pi)^2\\)? Enter an integer.",
      "Only the positive integer pairs \\((1,2),(2,1)\\) have sum of squares 5."
    ]
  },
  "sp01.davies.ch06.q05": {
    "source": [
      "유계 Lipschitz 영역에서 Dirichlet Laplacian의 형식 정의역은 \\(H_0^1(\\Omega)\\)이며 모든 원소가 고전적 의미의 이계 미분을 가질 필요는 없다.",
      "형식은 일계 약미분으로 정의된다.",
      "참",
      "거짓"
    ],
    "en": [
      "On a bounded Lipschitz domain the form domain of the Dirichlet Laplacian is \\(H_0^1(\\Omega)\\), and its elements need not have classical second derivatives.",
      "The form is defined using first weak derivatives.",
      "True",
      "False"
    ]
  },
  "sp01.davies.ch06.q06": {
    "source": [
      "구간 \\((0,3\\pi)\\)의 양 끝과 내부점 \\(\\pi\\)에 Dirichlet 조건을 부과한다. 두 번째 고유값은?",
      "두 구간의 스펙트럼은 \\(n^2\\)와 \\(n^2/4\\)이다. 합쳐 정렬하면 \\(1/4,1,1\\)로 시작한다.",
      "\\(1/4\\)",
      "\\(4/9\\)",
      "\\(1\\)",
      "\\(9/4\\)"
    ],
    "en": [
      "Impose Dirichlet conditions at both endpoints of \\((0,3\\pi)\\) and at the interior point \\(\\pi\\). What is the second eigenvalue?",
      "The two interval spectra are \\(n^2\\) and \\(n^2/4\\). Their merged ordering starts with \\(1/4,1,1\\).",
      "\\(1/4\\)",
      "\\(4/9\\)",
      "\\(1\\)",
      "\\(9/4\\)"
    ]
  },
  "sp01.davies.ch06.q07": {
    "source": [
      "단위 정사각형 \\((0,1)^2\\)에서 두 수직 변에는 Dirichlet 조건을, 두 수평 변에는 Neumann 조건을 부과한다. 고윳값을 오름차순으로 중복도까지 셀 때 세 번째 고윳값은?",
      "변수를 분리하면 고윳값은 \\(\\pi^2(m^2+n^2)\\)이며 \\(m\\ge1\\), \\(n\\ge0\\)인 정수쌍으로 지표화된다. 쌍 \\((1,0),(1,1),(2,0)\\)이 차례로 처음 세 값을 준다.",
      "\\(2\\pi^2\\)",
      "\\(3\\pi^2\\)",
      "\\(4\\pi^2\\)",
      "\\(5\\pi^2\\)"
    ],
    "en": [
      "On the unit square \\((0,1)^2\\), impose Dirichlet conditions on the two vertical sides and Neumann conditions on the two horizontal sides. What is the third eigenvalue in increasing order, counting multiplicity?",
      "Separation of variables gives \\(\\pi^2(m^2+n^2)\\), indexed by integers \\(m\\ge1\\), \\(n\\ge0\\). The first three come, in order, from \\((1,0),(1,1),(2,0)\\).",
      "\\(2\\pi^2\\)",
      "\\(3\\pi^2\\)",
      "\\(4\\pi^2\\)",
      "\\(5\\pi^2\\)"
    ]
  },
  "sp01.davies.ch06.q08": {
    "source": [
      "직각삼각형 \\(\\Omega=\\{(x,y):0<y<x<\\pi\\}\\)에서 모든 변에 Dirichlet 조건을 부과한다. 가장 작은 고윳값과 그 중복도는?",
      "대각선에 관해 홀반사하면 정사각형의 교환 \\(x\\leftrightarrow y\\)에 대한 반대칭 Dirichlet 모드들이 된다. 따라서 \\(m=n\\) 모드는 사라지고 서로 다른 양의 정수쌍의 각 순서 없는 쌍이 한 모드를 준다. 최소는 \\(\\{1,2\\}\\)만 주는 \\(5\\)로 단순하다.",
      "\\(2\\), 중복도 \\(1\\)",
      "\\(5\\), 중복도 \\(2\\)",
      "\\(5\\), 중복도 \\(1\\)",
      "\\(8\\), 중복도 \\(1\\)"
    ],
    "en": [
      "Impose Dirichlet conditions on all three sides of the right triangle \\(\\Omega=\\{(x,y):0<y<x<\\pi\\}\\). What is the lowest eigenvalue and its multiplicity?",
      "Odd reflection across the diagonal identifies the triangle modes with the antisymmetric Dirichlet modes of the square under \\(x\\leftrightarrow y\\). Thus diagonal pairs \\(m=n\\) disappear, and each unordered pair of distinct positive integers gives one mode. The minimum is \\(5\\), attained only by \\(\\{1,2\\}\\), so it is simple.",
      "\\(2\\) with multiplicity \\(1\\)",
      "\\(5\\) with multiplicity \\(2\\)",
      "\\(5\\) with multiplicity \\(1\\)",
      "\\(8\\) with multiplicity \\(1\\)"
    ]
  },
  "sp01.davies.ch06.q09": {
    "source": [
      "직사각형 \\((0,2\\pi)\\times(0,\\pi)\\)의 Dirichlet Laplacian에서 5 미만인 고유값의 개수를 중복도 포함하여 구하라. 답은 정수로 입력하라.",
      "고유값은 \\(m^2/4+n^2\\)이다. \\(n=1\\)이면 \\(m=1,2,3\\), \\(n=2\\)이면 \\(m=1\\)만 가능하다. \\(n\\ge3\\)은 불가능하다."
    ],
    "en": [
      "Count the Dirichlet Laplacian eigenvalues strictly below 5 on \\((0,2\\pi)\\times(0,\\pi)\\), including multiplicity. Enter an integer.",
      "Eigenvalues are \\(m^2/4+n^2\\). For \\(n=1\\), \\(m=1,2,3\\) work; for \\(n=2\\), only \\(m=1\\) works. No \\(n\\ge3\\) works."
    ]
  }
});
