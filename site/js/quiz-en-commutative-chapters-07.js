// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "ca07.eisenbud.ch14.q01": {
    "source": [
      "사상 \\(\\mathbb A^2\\to\\mathbb A^1\\), \\((x,y)\\mapsto xy\\)의 0 위 섬유는?",
      "방정식 \\(xy=0\\)은 두 좌표축의 합집합을 정의한다.",
      "한 점",
      "두 좌표축의 합집합",
      "아핀 평면",
      "공집합"
    ],
    "en": [
      "What is the fiber over 0 of \\(\\mathbb A^2\\to\\mathbb A^1\\), \\((x,y)\\mapsto xy\\)?",
      "The equation \\(xy=0\\) defines the union of the coordinate axes.",
      "One point",
      "Union of the coordinate axes",
      "Affine plane",
      "Empty set"
    ]
  },
  "ca07.eisenbud.ch14.q02": {
    "source": [
      "대수적으로 닫힌 체 \\(k\\) 위에서 \\(V(x-y^2,y^2-z)\\subset\\mathbb A^3_k\\)를 \\((x,z)\\)-평면에 사영한다. 그 상은?",
      "모든 상의 점은 \\(x=z\\)를 만족한다. 반대로 \\(x=z\\)이면 \\(x\\)의 제곱근을 \\(y\\)로 택하여 원상을 얻는다.",
      "\\(x\\)축",
      "평면 전체",
      "대각선 \\(x=z\\)",
      "원점만"
    ],
    "en": [
      "Over an algebraically closed field \\(k\\), project \\(V(x-y^2,y^2-z)\\subset\\mathbb A^3_k\\) onto the \\((x,z)\\)-plane. What is the image?",
      "Every image point satisfies \\(x=z\\). Conversely, when \\(x=z\\), choosing a square root of \\(x\\) for \\(y\\) gives a preimage.",
      "The \\(x\\)-axis",
      "The whole plane",
      "The diagonal \\(x=z\\)",
      "Only the origin"
    ]
  },
  "ca07.eisenbud.ch14.q03": {
    "source": [
      "\\(A=k[t]\\), \\(M=A/(t)\\)이다. 다음 중 제한된 가군이 자유인 열린집합은?",
      "\\(D(t)\\)에서는 \\(t\\)가 가역이어서 가군이 0, 즉 계수 0인 자유 가군이다. 나머지 열린집합은 모두 \\((t)\\)를 포함하고 그 점의 국소화에서는 0이 아닌 가군이 \\(t\\)에 의해 소멸한다.",
      "\\(D(t)\\)",
      "\\(D(t-1)\\)",
      "\\(\\operatorname{Spec}A\\)",
      "\\(D(t^2-t+1)\\)"
    ],
    "en": [
      "Let \\(A=k[t]\\) and \\(M=A/(t)\\). On which listed open set is the restriction of \\(M\\) free?",
      "On \\(D(t)\\), inverting \\(t\\) kills the module and makes it free of rank zero. Every other listed open contains \\((t)\\), at which the nonzero stalk is killed by \\(t\\).",
      "\\(D(t)\\)",
      "\\(D(t-1)\\)",
      "\\(\\operatorname{Spec}A\\)",
      "\\(D(t^2-t+1)\\)"
    ]
  },
  "ca07.eisenbud.ch14.q04": {
    "source": [
      "\\(k[t,x,y,z]/(tx,ty)\\)의 \\(k[t]\\) 위 일반점 섬유의 차원은? 답은 정수로 입력하라.",
      "\\(k(t)\\) 위에서 \\(x=y=0\\)이므로 다항식 변수는 z 하나이다."
    ],
    "en": [
      "What is the dimension of the generic fiber of \\(k[t,x,y,z]/(tx,ty)\\) over \\(k[t]\\)? Enter an integer.",
      "Over \\(k(t)\\), \\(x=y=0\\), leaving the single polynomial variable z."
    ]
  },
  "ca07.eisenbud.ch14.q05": {
    "source": [
      "체 \\(k\\)의 표수는 0이다. \\(\\operatorname{Spec}k[x,y]/(y^2-x)\\to\\mathbb A^1_k\\)가 \\(x\\)에 의한 사영일 때, \\(x=0\\) 위 섬유환의 \\(k\\)-벡터공간 차원을 구하라. 답은 정수로 입력하라.",
      "\\(x=0\\)을 대입한 섬유환은 \\(k[y]/(y^2)\\)이며 \\(1,y\\)가 기저다. 따라서 차원은 2다."
    ],
    "en": [
      "Let \\(k\\) have characteristic zero, and let \\(\\operatorname{Spec}k[x,y]/(y^2-x)\\to\\mathbb A^1_k\\) be projection to \\(x\\). Find the dimension of the fiber ring over \\(x=0\\) as a \\(k\\)-vector space. Enter an integer.",
      "Substituting \\(x=0\\) gives \\(k[y]/(y^2)\\), with basis \\(1,y\\). The vector-space dimension is two."
    ]
  },
  "ca07.eisenbud.ch14.q06": {
    "source": [
      "대수적으로 닫힌 체 위에서 \\(I=(x-y^2,yz-1)\\subset k[x,y,z]\\)이다. x축으로의 사영의 Zariski 폐포와 소거 아이디얼은?",
      "y는 임의의 0 아닌 값이고 모든 0 아닌 x는 제곱근을 갖는다. 따라서 상은 조밀하고 \\(I\\cap k[x]=0\\)이다.",
      "원점, \\((x)\\)",
      "원점을 뺀 직선, \\((0)\\)",
      "전체 직선, \\((x)\\)",
      "전체 직선, \\((0)\\)"
    ],
    "en": [
      "Over an algebraically closed field let \\(I=(x-y^2,yz-1)\\subset k[x,y,z]\\). What are the Zariski closure of the projection onto the x-axis and the elimination ideal?",
      "y ranges over nonzero values and every nonzero x has a square root. Thus the image is dense and \\(I\\cap k[x]=0\\).",
      "Origin, \\((x)\\)",
      "Punctured line, \\((0)\\)",
      "Entire line, \\((x)\\)",
      "Entire line, \\((0)\\)"
    ]
  },
  "ca07.eisenbud.ch14.q07": {
    "source": [
      "\\(A=k[t]\\)이고 \\(M=(A e_1\\oplus A e_2)/\\langle te_1+(t-1)e_2,\\ t(t-1)e_2\\rangle\\)이다. 기하적 섬유의 벡터공간 차원이 일반 섬유보다 큰 닫힌점은?",
      "관계행렬의 행렬식은 \\(t^2(t-1)\\)이므로 일반점과 그 영점 밖에서 섬유는 0이다. \\(t=0,1\\)에서 행렬의 계수는 각각 1이므로 두 점 모두 섬유 차원이 1이다.",
      "\\(t=0\\)만",
      "\\(t=0\\)과 \\(t=1\\)",
      "\\(t=1\\)만",
      "그런 점은 없다"
    ],
    "en": [
      "Let \\(A=k[t]\\) and \\(M=(A e_1\\oplus A e_2)/\\langle te_1+(t-1)e_2,\\ t(t-1)e_2\\rangle\\). At which closed points is the vector-space dimension of the geometric fiber larger than at the generic point?",
      "The relation matrix has determinant \\(t^2(t-1)\\), so the fiber is zero at the generic point and wherever that determinant is nonzero. At each of \\(t=0,1\\) the matrix has rank one, leaving a one-dimensional fiber.",
      "Only \\(t=0\\)",
      "Both \\(t=0\\) and \\(t=1\\)",
      "Only \\(t=1\\)",
      "There are no such points"
    ]
  },
  "ca07.eisenbud.ch14.q08": {
    "source": [
      "좌표 t,s,x,y,z,w인 \\(\\mathbb A^6\\)에서 \\(X\\)를 \\(tx+sy=0,\\ tz+sw=0\\)으로 정의한다. 사영 \\(X\\to\\mathbb A^2_{t,s}\\)의 원점 섬유 차원에서 일반 섬유 차원을 뺀 값은? 답은 정수로 입력하라.",
      "일반점에서는 독립인 두 선형식이 네 변수를 제한하여 차원 2이다. 원점에서는 두 식이 사라져 차원 4이다."
    ],
    "en": [
      "Let \\(X\\subset\\mathbb A^6\\), with coordinates t,s,x,y,z,w, be defined by \\(tx+sy=0,\\ tz+sw=0\\). For the projection to \\(\\mathbb A^2_{t,s}\\), subtract the generic fiber dimension from the origin fiber dimension. Enter an integer.",
      "Generically two independent linear equations constrain four variables, giving dimension 2. At the origin both vanish, giving dimension 4."
    ]
  },
  "ca07.eisenbud.ch14.q09": {
    "source": [
      "\\(k[t]\\to k[t,x]/(tx-1)\\)은 단사이고 평탄하므로 모든 닫힌점 위 섬유가 비어 있지 않다.",
      "이 대수는 \\(k[t,t^{-1}]\\)이다. 국소화는 평탄하고 단사이지만 t=0 위 섬유는 영환의 스펙트럼이다. 충실 평탄성이 빠졌다.",
      "참",
      "거짓"
    ],
    "en": [
      "The map \\(k[t]\\to k[t,x]/(tx-1)\\) is injective and flat, so every closed-point fiber is nonempty.",
      "The algebra is \\(k[t,t^{-1}]\\). Localization is flat and injective, but the fiber at t=0 is the spectrum of the zero ring. Faithful flatness is missing.",
      "True",
      "False"
    ]
  },
  "ca07.eisenbud.ch16.q01": {
    "source": [
      "표수 0인 체 k 위 \\(B=k[x]/(x^3)\\)의 Kähler 미분 가군은?",
      "관계식의 미분은 \\(3x^2dx=0\\)이므로 \\(x^2dx=0\\)이다.",
      "\\(0\\)",
      "\\(Bdx\\)",
      "\\((B/(x^2))dx\\)",
      "\\((B/(x))dx\\)"
    ],
    "en": [
      "Over a field k of characteristic zero, what is the module of Kähler differentials of \\(B=k[x]/(x^3)\\)?",
      "Differentiating the relation gives \\(3x^2dx=0\\), hence \\(x^2dx=0\\).",
      "\\(0\\)",
      "\\(Bdx\\)",
      "\\((B/(x^2))dx\\)",
      "\\((B/(x))dx\\)"
    ]
  },
  "ca07.eisenbud.ch16.q02": {
    "source": [
      "\\(A=k[t]\\), \\(B=A[x]\\)에서 \\(\\Omega_{B/A}\\)의 자유 기저는?",
      "A-미분은 t를 죽이고 x의 미분은 자유 생성원이다.",
      "\\(dx\\)",
      "\\(dt\\)",
      "\\(dt,dx\\) (둘 다 자유)",
      "공집합 (영가군)"
    ],
    "en": [
      "For \\(A=k[t]\\) and \\(B=A[x]\\), what is a free basis of \\(\\Omega_{B/A}\\)?",
      "An A-derivation kills t, and the differential of x is a free generator.",
      "\\(dx\\)",
      "\\(dt\\)",
      "\\(dt,dx\\) (both free)",
      "Empty basis (zero module)"
    ]
  },
  "ca07.eisenbud.ch16.q03": {
    "source": [
      "표수 0인 체 k 위 \\(S=k[x,x^{-1}]\\)에서 \\(d(x^{-1})\\)은?",
      "\\(d(xx^{-1})=0\\)을 Leibniz 법칙으로 전개한다.",
      "\\(0\\)",
      "\\(x^{-1}dx\\)",
      "\\(x^{-2}dx\\)",
      "\\(-x^{-2}dx\\)"
    ],
    "en": [
      "Over a field k of characteristic zero, in \\(S=k[x,x^{-1}]\\), what is \\(d(x^{-1})\\)?",
      "Expand \\(d(xx^{-1})=0\\) using the Leibniz rule.",
      "\\(0\\)",
      "\\(x^{-1}dx\\)",
      "\\(x^{-2}dx\\)",
      "\\(-x^{-2}dx\\)"
    ]
  },
  "ca07.eisenbud.ch16.q04": {
    "source": [
      "\\(B=k[x,y,z]/(x+y+z)\\)에서 \\(\\Omega_{B/k}\\)의 자유 계수는? 답은 정수로 입력하라.",
      "z를 제거하면 B는 두 변수 다항식환이다."
    ],
    "en": [
      "What is the free rank of \\(\\Omega_{B/k}\\) for \\(B=k[x,y,z]/(x+y+z)\\)? Enter an integer.",
      "Eliminating z identifies B with a polynomial ring in two variables."
    ]
  },
  "ca07.eisenbud.ch16.q05": {
    "source": [
      "체 \\(k\\)에 대해 \\(B=k[x,y]\\)이다. \\(k\\)-미분 \\(D:B\\to k\\)에서 \\(k\\)의 \\(B\\)-가군 구조를 점 \\((3,0)\\)에서의 값으로 주고 \\(D(x)=2\\), \\(D(y)=1\\)이라 하자. 특성이 0일 때 \\(D(xy+x^2)\\)를 구하라. 답은 정수로 입력하라.",
      "Leibniz 법칙에서 다항식의 계수는 점에서 평가한다. 따라서 \\(D(xy+x^2)=3\\cdot1+0\\cdot2+2\\cdot3\\cdot2=15\\)다."
    ],
    "en": [
      "Let \\(k\\) have characteristic zero and \\(B=k[x,y]\\). Give \\(k\\) its \\(B\\)-module structure by evaluation at \\((3,0)\\), and let the \\(k\\)-derivation \\(D:B\\to k\\) have \\(D(x)=2\\) and \\(D(y)=1\\). Compute \\(D(xy+x^2)\\). Enter an integer.",
      "In the Leibniz rule, evaluate polynomial coefficients at the point. Thus \\(D(xy+x^2)=3\\cdot1+0\\cdot2+2\\cdot3\\cdot2=15\\)."
    ]
  },
  "ca07.eisenbud.ch16.q06": {
    "source": [
      "\\(A=k[x]\\), \\(B=A/(x^2)\\), \\(I=(x^2)\\)이고 k의 표수는 0이다. 여접 정확열의 사상 \\(I/I^2\\to B\\otimes_A\\Omega_{A/k}\\)의 핵은?",
      "\\(I/I^2\\cong B\\)에서 생성원은 \\([x^2]\\)이고 사상은 \\(2x\\)를 곱하는 것과 같다. 핵은 \\(k\\cdot[x^3]\\)이다.",
      "영가군",
      "\\(k\\cdot[x^3]\\)",
      "전체 \\(I/I^2\\)",
      "\\(k\\cdot[x^2]\\)"
    ],
    "en": [
      "Let \\(A=k[x]\\), \\(B=A/(x^2)\\), \\(I=(x^2)\\), with k of characteristic zero. What is the kernel of the conormal map \\(I/I^2\\to B\\otimes_A\\Omega_{A/k}\\)?",
      "Under \\(I/I^2\\cong B\\) with generator \\([x^2]\\), the map is multiplication by \\(2x\\). Its kernel is \\(k\\cdot[x^3]\\).",
      "Zero module",
      "\\(k\\cdot[x^3]\\)",
      "All of \\(I/I^2\\)",
      "\\(k\\cdot[x^2]\\)"
    ]
  },
  "ca07.eisenbud.ch16.q07": {
    "source": [
      "\\(k\\)의 표수가 소수 \\(p\\)이고 \\(A=k[t]\\to B=k[u]\\)가 \\(t\\mapsto u^p\\)로 주어진다. 미분의 추이 정확열에서 \\(B\\otimes_A\\Omega_{A/k}\\to\\Omega_{B/k}\\)와 \\(\\Omega_{B/k}\\to\\Omega_{B/A}\\)는 각각 어떤 사상인가?",
      "\\(dt\\mapsto pu^{p-1}du=0\\)이다. 정확성에 의해 두 번째 사상은 동형이다.",
      "동형, 영사상",
      "둘 다 영사상",
      "영사상, 동형",
      "둘 다 동형"
    ],
    "en": [
      "Let k have prime characteristic p and let \\(A=k[t]\\to B=k[u]\\) send \\(t\\mapsto u^p\\). In the transitivity sequence, what are the maps \\(B\\otimes_A\\Omega_{A/k}\\to\\Omega_{B/k}\\) and \\(\\Omega_{B/k}\\to\\Omega_{B/A}\\), respectively?",
      "We have \\(dt\\mapsto pu^{p-1}du=0\\). Exactness makes the second map an isomorphism.",
      "Isomorphism, zero map",
      "Both zero maps",
      "Zero map, isomorphism",
      "Both isomorphisms"
    ]
  },
  "ca07.eisenbud.ch16.q08": {
    "source": [
      "\\(B=\\mathbb Z[x,y]/(x^2+y^2-1)\\)이다. \\(\\Omega_{B/\\mathbb Z}\\)를 표수 2의 점 \\((1,0)\\)에서 잉여체로 텐서한 차원에서 표수 3의 같은 좌표 점에서의 차원을 빼면? 답은 정수로 입력하라.",
      "관계식은 \\(2x dx+2y dy=0\\)이다. 표수 2에서는 영관계라 차원 2, 표수 3에서는 dx가 사라져 차원 1이다."
    ],
    "en": [
      "Let \\(B=\\mathbb Z[x,y]/(x^2+y^2-1)\\). Subtract the dimension of \\(\\Omega_{B/\\mathbb Z}\\) tensored with the residue field at the characteristic-3 point \\((1,0)\\) from that at the characteristic-2 point with the same coordinates. Enter an integer.",
      "The relation is \\(2x dx+2y dy=0\\). In characteristic 2 it vanishes, giving dimension 2; in characteristic 3 it kills dx, giving dimension 1."
    ]
  },
  "ca07.eisenbud.ch16.q09": {
    "source": [
      "체 k 위 유한 생성 대수 B에서 \\(\\Omega_{B/k}=0\\)이면 B는 반드시 k 위 매끄럽다.",
      "유한 생성 대수는 체 위 유한 표시이고 평탄하다. 미분 가군의 소멸은 비분기성을 주므로 B는 에탈이며 따라서 매끄럽다.",
      "참",
      "거짓"
    ],
    "en": [
      "For a finitely generated algebra B over a field k, if \\(\\Omega_{B/k}=0\\), then B is necessarily smooth over k.",
      "A finitely generated algebra over a field is finitely presented and flat. Vanishing differentials imply unramifiedness, hence B is étale and therefore smooth.",
      "True",
      "False"
    ]
  }
});
