// English presentation for the Lee chapter battles.
'use strict';
MA.quizEnglish.register({
  "alg-top-lee-01.ch06.q01": {
    "source": [
      "연결된 닫힌 가향 곡면 \\(S\\)의 오일러 지표가 \\(-4\\)이다. \\(S\\)와 위상동형인 곡면은 무엇인가?",
      "닫힌 가향 곡면은 종수 \\(g\\)에 대해 \\(\\chi(S)=2-2g\\)를 만족한다. 따라서 \\(g=3\\)이다. 구면, 토러스, 종수 2인 가향 곡면의 오일러 지표는 각각 2, 0, -2이므로 모두 제외된다.",
      "구면",
      "토러스",
      "종수 3인 가향 곡면",
      "종수 2인 가향 곡면"
    ],
    "en": [
      "Let \\(S\\) be a connected closed orientable surface with Euler characteristic \\(-4\\). Which surface is homeomorphic to \\(S\\)?",
      "A closed orientable surface of genus \\(g\\) satisfies \\(\\chi(S)=2-2g\\). Hence \\(g=3\\). The sphere, torus, and orientable surface of genus 2 have Euler characteristics 2, 0, and -2, respectively, so all three are excluded.",
      "The sphere",
      "The torus",
      "The orientable surface of genus 3",
      "The orientable surface of genus 2"
    ]
  },
  "alg-top-lee-01.ch06.q02": {
    "source": [
      "정사각형의 경계를 순서대로 \\(aba^{-1}b\\)로 표시하고, 같은 문자가 붙은 변을 화살표 방향에 따라 식별한다. 얻어지는 닫힌 곡면은 무엇인가?",
      "경계 단어 \\(aba^{-1}b\\)는 클라인 병의 표준 다각형 표현이다. 두 번 나타나는 \\(b\\)의 방향이 같으므로 비가향이다. 오일러 지표는 0이므로 오일러 지표가 1인 실사영평면과 2인 구면은 제외된다. 토러스는 가향이므로 제외된다.",
      "토러스",
      "클라인 병",
      "실사영평면",
      "구면"
    ],
    "en": [
      "Label the boundary of a square cyclically by \\(aba^{-1}b\\), and identify equally labeled edges according to their arrows. Which closed surface is obtained?",
      "The boundary word \\(aba^{-1}b\\) is a standard polygonal presentation of the Klein bottle. The two occurrences of \\(b\\) have the same orientation, so the surface is nonorientable. Its Euler characteristic is 0, excluding the real projective plane and the sphere, whose Euler characteristics are 1 and 2. The torus is excluded because it is orientable.",
      "The torus",
      "The Klein bottle",
      "The real projective plane",
      "The sphere"
    ]
  },
  "alg-top-lee-01.ch06.q03": {
    "source": [
      "연결된 닫힌 가향 곡면 \\(S\\)와 연결된 닫힌 비가향 곡면 \\(N\\)의 연결합 \\(S\\#N\\)에 대해 반드시 성립하는 것은 무엇인가?",
      "비가향 곡면에서 원판 하나를 제거해도 비가향성은 유지된다. 따라서 연결합에도 비가향 부분곡면이 남는다. 연결합은 닫힌 곡면이므로 경계가 생기지 않으며, 연결합의 가향성이 두 곡면의 오일러 지표에 의존하지도 않는다.",
      "항상 가향이다.",
      "두 곡면의 오일러 지표가 같을 때만 가향이다.",
      "항상 경계 성분이 하나 생긴다.",
      "항상 비가향이다."
    ],
    "en": [
      "Let \\(S\\) be a connected closed orientable surface and \\(N\\) a connected closed nonorientable surface. Which statement must hold for their connected sum \\(S\\#N\\)?",
      "Removing an open disk from a nonorientable surface preserves nonorientability. Thus the connected sum contains a nonorientable subsurface. The connected sum is closed, so it has no boundary components, and its orientability does not depend on the Euler characteristics of the summands.",
      "It is always orientable.",
      "It is orientable if and only if the summands have equal Euler characteristics.",
      "It always has exactly one boundary component.",
      "It is always nonorientable."
    ]
  },
  "alg-top-lee-01.ch06.q04": {
    "source": [
      "종수 3인 연결된 닫힌 가향 곡면에서 서로소인 닫힌 원판 4개의 내부를 제거한다. 얻어지는 콤팩트 곡면의 오일러 지표를 정수로 입력하라.",
      "원래 곡면의 오일러 지표는 \\(2-2\\cdot3=-4\\)이다. 원판의 내부를 하나 제거할 때마다 오일러 지표가 1씩 감소하므로 결과는 \\(-4-4=-8\\)이다."
    ],
    "en": [
      "Remove the interiors of four pairwise disjoint closed disks from a connected closed orientable surface of genus 3. Enter the Euler characteristic of the resulting compact surface as an integer.",
      "The original surface has Euler characteristic \\(2-2\\cdot3=-4\\). Removing the interior of each disk decreases the Euler characteristic by 1, giving \\(-4-4=-8\\)."
    ]
  },
  "alg-top-lee-01.ch06.q05": {
    "source": [
      "닫힌 원판 두 개의 경계를 임의의 위상동형으로 붙이면 항상 구면을 얻는다.",
      "원의 모든 위상동형은 반지름 방향으로 닫힌 원판 전체에 연장된다. 이 연장으로 붙이는 사상을 항등사상으로 바꿀 수 있고, 항등사상으로 붙인 두 원판은 구면의 두 반구가 된다.",
      "참",
      "거짓"
    ],
    "en": [
      "Gluing the boundaries of two closed disks by any homeomorphism always gives a sphere.",
      "Every homeomorphism of the circle extends radially to a homeomorphism of the closed disk. This extension changes the gluing map to the identity, and the two disks glued by the identity are the two hemispheres of a sphere.",
      "True",
      "False"
    ]
  },
  "alg-top-lee-01.ch06.q06": {
    "source": [
      "종수 2인 닫힌 가향 곡면 \\(\\Sigma_2\\)와 클라인 병 \\(K\\)의 연결합을 생각하자. \\(N_k\\)를 실사영평면 \\(k\\)개의 연결합이라 할 때, \\(\\Sigma_2\\#K\\)와 위상동형인 곡면은 무엇인가?",
      "연결합의 오일러 지표는 \\(\\chi(\\Sigma_2)+\\chi(K)-2=-2+0-2=-4\\)이다. 클라인 병이 비가향이므로 연결합도 비가향이다. \\(\\chi(N_k)=2-k\\)를 적용하면 \\(k=6\\)이다. \\(N_4,N_5\\)의 오일러 지표는 각각 -2,-3이며, 종수 3인 가향 곡면은 오일러 지표는 같지만 가향성이 다르다.",
      "\\(N_4\\)",
      "\\(N_5\\)",
      "\\(N_6\\)",
      "종수 3인 닫힌 가향 곡면"
    ],
    "en": [
      "Consider the connected sum of the closed orientable surface \\(\\Sigma_2\\) of genus 2 and the Klein bottle \\(K\\). Let \\(N_k\\) denote the connected sum of \\(k\\) real projective planes. Which surface is homeomorphic to \\(\\Sigma_2\\#K\\)?",
      "The Euler characteristic of the connected sum is \\(\\chi(\\Sigma_2)+\\chi(K)-2=-2+0-2=-4\\). Since the Klein bottle is nonorientable, so is the connected sum. Using \\(\\chi(N_k)=2-k\\) gives \\(k=6\\). The Euler characteristics of \\(N_4,N_5\\) are -2 and -3, respectively. The orientable surface of genus 3 has the correct Euler characteristic but the wrong orientability.",
      "\\(N_4\\)",
      "\\(N_5\\)",
      "\\(N_6\\)",
      "The closed orientable surface of genus 3"
    ]
  },
  "alg-top-lee-01.ch06.q07": {
    "source": [
      "연결된 닫힌 가향 곡면 \\(S\\)에 분리 단순 폐곡선 \\(C\\)가 있다. \\(C\\)를 따라 절단하면 두 연결 성분이 생기고, 각 성분의 유일한 경계 원에 원판을 붙이면 각각 토러스와 종수 2인 닫힌 가향 곡면이 된다. 원래 곡면과 곡선에 대한 올바른 결론은 무엇인가?",
      "원래 곡면은 경계에 원판을 붙여 얻은 두 닫힌 곡면의 연결합이므로 종수는 \\(1+2=3\\)이다. 또한 절단한 두 성분은 각각 종수 1과 2를 가지므로 어느 쪽도 원판이 아니다. 닫힌 곡면에서 영호모토픽인 단순 폐곡선은 원판의 경계를 이루므로 \\(C\\)는 영호모토픽이 아니다. 분리 곡선이라는 사실만으로 영호모토픽임을 결론지을 수 없다.",
      "\\(S\\)의 종수는 3이고 \\(C\\)는 영호모토픽이 아니다.",
      "\\(S\\)의 종수는 2이고 \\(C\\)는 영호모토픽이 아니다.",
      "\\(S\\)의 종수는 3이고 \\(C\\)는 영호모토픽이다.",
      "\\(S\\)의 종수는 4이고 \\(C\\)는 영호모토픽이다."
    ],
    "en": [
      "Let \\(C\\) be a separating simple closed curve in a connected closed orientable surface \\(S\\). Cutting along \\(C\\) produces two connected components. Capping the unique boundary circle of each component with a disk produces a torus and a closed orientable surface of genus 2, respectively. Which conclusion about the original surface and curve is correct?",
      "The original surface is the connected sum of the two capped surfaces, so its genus is \\(1+2=3\\). The cut components have genera 1 and 2, respectively, so neither is a disk. A null-homotopic simple closed curve in a closed surface bounds a disk. Therefore \\(C\\) is not null-homotopic. Being separating alone does not imply null-homotopy.",
      "\\(S\\) has genus 3 and \\(C\\) is not null-homotopic.",
      "\\(S\\) has genus 2 and \\(C\\) is not null-homotopic.",
      "\\(S\\) has genus 3 and \\(C\\) is null-homotopic.",
      "\\(S\\) has genus 4 and \\(C\\) is null-homotopic."
    ]
  },
  "alg-top-lee-01.ch06.q08": {
    "source": [
      "연결된 닫힌 비가향 곡면 \\(N\\)에서 서로소인 닫힌 원판 3개의 내부를 제거한 곡면을 \\(M\\)이라 하자. \\(\\chi(M)=-7\\)이다. \\(N\\)의 가향 이중 피복의 종수를 정수로 입력하라.",
      "제거한 원판을 다시 붙이면 \\(\\chi(N)=-7+3=-4\\)이다. 유한 피복에서 오일러 지표는 피복 차수에 비례하므로 가향 이중 피복의 오일러 지표는 \\(-8\\)이다. 따라서 \\(2-2g=-8\\)에서 \\(g=5\\)이다. 비가향 연결 곡면의 가향 이중 피복은 연결되어 있다."
    ],
    "en": [
      "Let \\(M\\) be obtained from a connected closed nonorientable surface \\(N\\) by removing the interiors of three pairwise disjoint closed disks. Suppose \\(\\chi(M)=-7\\). Enter the genus of the connected closed orientable surface that is the orientation double cover of \\(N\\).",
      "Restoring the three disks gives \\(\\chi(N)=-7+3=-4\\). Euler characteristic is multiplicative under finite-sheeted coverings, so the orientation double cover has Euler characteristic \\(-8\\). Solving \\(2-2g=-8\\) gives \\(g=5\\). The orientation double cover of a connected nonorientable surface is connected."
    ]
  },
  "alg-top-lee-01.ch06.q09": {
    "source": [
      "오일러 지표가 \\(-3\\)인 연결된 콤팩트 곡면 중 경계 성분이 적어도 하나 존재하는 곡면을 생각하자. 가향성과 경계 성분의 개수를 모두 고려할 때, 가능한 위상동형류의 총개수를 정수로 입력하라.",
      "가향인 경우 \\(2-2g-b=-3\\)이므로 \\(2g+b=5\\)이다. \\(g\\geq0,b\\geq1\\)에서 가능한 쌍은 \\((0,5),(1,3),(2,1)\\)로 3개이다. 비가향인 경우 \\(2-k-b=-3\\)이므로 \\(k+b=5\\)이다. \\(k,b\\geq1\\)에서 가능한 쌍은 \\((1,4),(2,3),(3,2),(4,1)\\)로 4개이다. 곡면 분류 정리에 의해 이들은 모두 존재하며 서로 위상동형이 아니다. 따라서 총 7개이다."
    ],
    "en": [
      "Consider connected compact surfaces with Euler characteristic \\(-3\\) and at least one boundary component. Taking both orientability and the number of boundary components into account, enter the total number of possible homeomorphism classes.",
      "In the orientable case, \\(2-2g-b=-3\\), so \\(2g+b=5\\). With \\(g\\geq0,b\\geq1\\), the possible pairs are \\((0,5),(1,3),(2,1)\\), giving three classes. In the nonorientable case, \\(2-k-b=-3\\), so \\(k+b=5\\). With \\(k,b\\geq1\\), the possible pairs are \\((1,4),(2,3),(3,2),(4,1)\\), giving four classes. By the classification theorem for compact surfaces, all seven classes exist and are pairwise nonhomeomorphic."
    ]
  },
  "alg-top-lee-01.ch07.q01": {
    "source": [
      "경로 연결 공간 \\(X\\)에서 경로 \\(\\alpha\\)는 \\(x_0\\)에서 \\(x_1\\)로 가고 \\(x_0\\ne x_1\\)이다. \\(\\beta\\)는 \\(x_1\\)을 기점으로 하는 루프이다. 경로의 곱은 왼쪽 경로부터 진행한다고 약속한다. \\(\\alpha\\)가 정하는 기점 변경 동형사상 \\(\\pi_1(X,x_1)\\to\\pi_1(X,x_0)\\)에서 \\([\\beta]\\)의 상은 무엇인가?",
      "\\(\\alpha\\)를 따라 \\(x_1\\)에 도착한 뒤 \\(\\beta\\)를 돌고 역경로 \\(\\overline\\alpha\\)로 돌아와야 한다. 따라서 상은 \\([\\alpha*\\beta*\\overline\\alpha]\\)이다. 나머지 보기들은 기점이 잘못되었거나, 일반적으로 경로의 연결 조건을 만족하지 않거나, 루프가 아니다.",
      "\\([\\beta]\\)",
      "\\([\\overline\\alpha*\\beta*\\alpha]\\)",
      "\\([\\alpha*\\beta*\\overline\\alpha]\\)",
      "\\([\\alpha*\\beta]\\)"
    ],
    "en": [
      "Let \\(X\\) be path-connected, let \\(\\alpha\\) be a path from \\(x_0\\) to \\(x_1\\), where \\(x_0\\neq x_1\\), and let \\(\\beta\\) be a loop based at \\(x_1\\). Path concatenation is performed from left to right. What is the image of \\([\\beta]\\) under the change-of-basepoint isomorphism \\(\\pi_1(X,x_1)\\to\\pi_1(X,x_0)\\) determined by \\(\\alpha\\)?",
      "First follow \\(\\alpha\\) to \\(x_1\\), then traverse \\(\\beta\\), and finally return along the reverse path \\(\\overline\\alpha\\). Thus the image is \\([\\alpha*\\beta*\\overline\\alpha]\\). The other choices have the wrong basepoint, fail the endpoint matching condition, or do not represent loops.",
      "\\([\\beta]\\)",
      "\\([\\overline\\alpha*\\beta*\\alpha]\\)",
      "\\([\\alpha*\\beta*\\overline\\alpha]\\)",
      "\\([\\alpha*\\beta]\\)"
    ]
  },
  "alg-top-lee-01.ch07.q02": {
    "source": [
      "경로 연결 공간 \\(X\\)의 항등사상이 어떤 상수사상과 호모토픽이다. 반드시 성립하는 것은 무엇인가?",
      "항등사상이 상수사상과 호모토픽이라는 것은 \\(X\\)가 축약 가능하다는 뜻이다. 따라서 기본군은 자명하다. 축약 가능하더라도 공간이 한 점일 필요는 없고, 콤팩트하거나 유클리드 공간과 위상동형일 필요도 없다. 예를 들어 닫힌 구간은 한 점이나 유클리드 공간과 위상동형이 아니며, 실직선은 콤팩트하지 않다.",
      "\\(X\\)는 정확히 한 점으로 이루어진다.",
      "\\(\\pi_1(X)\\)는 자명군이다.",
      "\\(X\\)는 반드시 콤팩트하다.",
      "\\(X\\)는 어떤 유클리드 공간과 위상동형이다."
    ],
    "en": [
      "Suppose the identity map of a path-connected space \\(X\\) is homotopic to a constant map. Which statement must hold?",
      "The hypothesis means that \\(X\\) is contractible, so its fundamental group is trivial. A contractible space need not be a singleton, compact, or homeomorphic to a Euclidean space. For example, a closed interval is neither a singleton nor homeomorphic to a Euclidean space, while the real line is not compact.",
      "\\(X\\) consists of exactly one point.",
      "\\(\\pi_1(X)\\) is trivial.",
      "\\(X\\) must be compact.",
      "\\(X\\) is homeomorphic to some Euclidean space."
    ]
  },
  "alg-top-lee-01.ch07.q03": {
    "source": [
      "같은 시작점과 끝점을 갖는 두 경로 \\(\\alpha,\\beta\\)가 있다. \\(\\overline\\beta\\)를 \\(\\beta\\)의 역경로라 할 때, 두 경로가 끝점을 고정한 채 호모토픽일 필요충분조건은 무엇인가?",
      "경로의 호모토피류는 기본 준군에서 사상을 이루며, 역경로는 역원을 나타낸다. 따라서 \\([\\alpha]=[\\beta]\\)일 필요충분조건은 \\([\\alpha*\\overline\\beta]\\)가 시작점에서의 항등원이라는 것이다. 같은 상을 갖는다는 조건은 필요하지도 충분하지도 않으며, 같은 길이도 충분하지 않다. 공간 전체가 단일 연결일 필요는 없다.",
      "두 경로의 상이 같은 집합이다.",
      "두 경로의 길이가 정의되어 있고 서로 같다.",
      "주어진 공간 전체가 단일 연결이다.",
      "\\(\\alpha*\\overline\\beta\\)가 기점을 고정한 채 상수 루프와 호모토픽이다."
    ],
    "en": [
      "Let \\(\\alpha,\\beta\\) be two paths with the same initial and terminal points. Write \\(\\overline\\beta\\) for the reverse of \\(\\beta\\). Which condition is necessary and sufficient for the two paths to be homotopic relative to their endpoints?",
      "Path homotopy classes are morphisms in the fundamental groupoid, and reversing a path gives its inverse. Thus \\([\\alpha]=[\\beta]\\) if and only if \\([\\alpha*\\overline\\beta]\\) is the identity at their initial point. Equality of images is neither necessary nor sufficient, and equality of lengths is not sufficient. Simple connectivity of the entire space is not necessary.",
      "The two paths have the same image as a set.",
      "Both paths have defined lengths, and their lengths are equal.",
      "The entire ambient space is simply connected.",
      "\\(\\alpha*\\overline\\beta\\) is homotopic to the constant loop relative to its basepoint."
    ]
  },
  "alg-top-lee-01.ch07.q04": {
    "source": [
      "원 \\(S^1\\)에서 기점 1을 갖는 루프 \\(\\alpha(t)=e^{6\\pi it}\\), \\(\\beta(t)=e^{10\\pi it}\\), \\(0\\leq t\\leq1\\)을 생각하자. 루프 \\(\\alpha*\\overline\\beta*\\alpha\\)의 감김수를 정수로 입력하라.",
      "\\(\\alpha\\)의 감김수는 3이고 \\(\\beta\\)의 감김수는 5이다. 경로 연결은 감김수의 덧셈에 대응하고 역경로는 부호를 바꾼다. 따라서 감김수는 \\(3-5+3=1\\)이다."
    ],
    "en": [
      "Consider the loops \\(\\alpha(t)=e^{6\\pi it}\\) and \\(\\beta(t)=e^{10\\pi it}\\), \\(0\\leq t\\leq1\\), based at 1 in \\(S^1\\). Enter the winding number of the loop \\(\\alpha*\\overline\\beta*\\alpha\\).",
      "The winding numbers of \\(\\alpha\\) and \\(\\beta\\) are 3 and 5, respectively. Concatenation adds winding numbers, and path reversal changes their sign. Hence the winding number is \\(3-5+3=1\\)."
    ]
  },
  "alg-top-lee-01.ch07.q05": {
    "source": [
      "단일 연결 공간에서 점 하나를 빼면 단일 연결성이 사라질 수 있다.",
      "평면 \\(\\mathbb R^2\\)는 축약 가능해서 단일 연결이다. 원점을 빼면 단위원으로 변형 수축할 수 있고, 단위원의 기본군은 \\(\\mathbb Z\\)이므로 남은 공간은 단일 연결이 아니다.",
      "참",
      "거짓"
    ],
    "en": [
      "Deleting one point from a simply connected space can destroy simple connectivity.",
      "The plane \\(\\mathbb R^2\\) is contractible and thus simply connected. Deleting the origin leaves a space that deformation retracts onto the unit circle, whose fundamental group is \\(\\mathbb Z\\).",
      "True",
      "False"
    ]
  },
  "alg-top-lee-01.ch07.q06": {
    "source": [
      "경로 연결 공간 \\(X\\)의 부분공간 \\(A\\)도 경로 연결이고 \\(a_0\\in A\\)라 하자. 포함사상 \\(i:A\\to X\\)와 연속사상 \\(r:X\\to A\\)가 \\(r\\circ i=\\operatorname{id}_A\\)를 만족한다. \\(\\pi_1(A,a_0)\\cong\\mathbb Z\\)일 때 반드시 성립하는 것은 무엇인가?",
      "기본군의 함자성에 의해 \\(r_*\\circ i_*=\\operatorname{id}\\)이다. 따라서 \\(i_*\\)는 단사이고 \\(r_*\\)는 전사이다. 그러므로 \\(\\pi_1(X,a_0)\\)에는 무한 순환 부분군이 존재한다. \\(A=S^1\\), \\(X=S^1\\vee S^1\\)로 두면 기본군은 생성원 2개인 자유군이므로 순환군이나 아벨군일 필요가 없다. 무한 순환 부분군이 존재하므로 유한군일 수도 없다.",
      "\\(\\pi_1(X,a_0)\\)는 반드시 무한 순환군이다.",
      "\\(\\pi_1(X,a_0)\\)는 반드시 아벨군이다.",
      "\\(\\pi_1(X,a_0)\\)는 무한 순환 부분군을 포함한다.",
      "\\(\\pi_1(X,a_0)\\)는 유한군일 수 있다."
    ],
    "en": [
      "Let \\(A\\) be a path-connected subspace of a path-connected space \\(X\\), and let \\(a_0\\in A\\). Suppose the inclusion \\(i:A\\to X\\) and a continuous map \\(r:X\\to A\\) satisfy \\(r\\circ i=\\operatorname{id}_A\\). If \\(\\pi_1(A,a_0)\\cong\\mathbb Z\\), which statement must hold?",
      "Functoriality gives \\(r_*\\circ i_*=\\operatorname{id}\\). Hence \\(i_*\\) is injective and \\(r_*\\) is surjective. Therefore \\(\\pi_1(X,a_0)\\) contains an infinite cyclic subgroup. Taking \\(A=S^1\\) and \\(X=S^1\\vee S^1\\) gives a free group of rank 2, showing that the ambient fundamental group need not be cyclic or abelian. The existence of an infinite cyclic subgroup also rules out finiteness.",
      "\\(\\pi_1(X,a_0)\\) must be infinite cyclic.",
      "\\(\\pi_1(X,a_0)\\) must be abelian.",
      "\\(\\pi_1(X,a_0)\\) contains an infinite cyclic subgroup.",
      "\\(\\pi_1(X,a_0)\\) can be finite."
    ]
  },
  "alg-top-lee-01.ch07.q07": {
    "source": [
      "경로 연결 공간 \\(X\\)에서 기점 \\(x_0\\)을 갖는 루프 \\(\\alpha,\\beta\\)가 있다. 이들의 기본군 원소가 각각 \\(a,b\\)이며 \\(ab\\neq ba\\)라고 가정하자. 루프 \\(\\alpha*\\beta\\)와 \\(\\beta*\\alpha\\) 사이의 관계로 옳은 것은 무엇인가? 자유 호모토피에서는 호모토피 도중 기점이 움직이는 것을 허용한다.",
      "두 루프가 기점을 고정한 채 호모토픽이면 \\(ab=ba\\)여야 하므로 가정에 모순이다. 그러나 \\(a^{-1}(ab)a=ba\\)이므로 두 기본군 원소는 켤레 관계이다. 경로 연결 공간에서 자유 호모토피류는 기본군의 켤레류에 대응하므로 두 루프는 자유 호모토픽이다. 기점 고정 호모토피는 자유 호모토피의 특수한 경우이므로 반대 방향의 조합은 불가능하다.",
      "자유 호모토픽이지만 기점을 고정한 채 호모토픽이지는 않다.",
      "기점을 고정한 채 호모토픽이지만 자유 호모토픽이지는 않다.",
      "두 종류의 호모토피가 모두 존재한다.",
      "어느 종류의 호모토피도 존재하지 않는다."
    ],
    "en": [
      "Let \\(\\alpha,\\beta\\) be loops based at \\(x_0\\) in a path-connected space \\(X\\). Suppose their fundamental group elements are \\(a,b\\), respectively, with \\(ab\\neq ba\\). Which statement correctly describes the relationship between \\(\\alpha*\\beta\\) and \\(\\beta*\\alpha\\)? A free homotopy is allowed to move the basepoint.",
      "A based homotopy would imply \\(ab=ba\\), contradicting the hypothesis. However, \\(a^{-1}(ab)a=ba\\), so the two fundamental group elements are conjugate. Free homotopy classes of loops in a path-connected space correspond to conjugacy classes in its fundamental group. Thus the loops are freely homotopic but not based homotopic. A based homotopy is a special case of a free homotopy, so the reverse combination is impossible.",
      "They are freely homotopic but not homotopic relative to the basepoint.",
      "They are homotopic relative to the basepoint but not freely homotopic.",
      "Both types of homotopy exist.",
      "Neither type of homotopy exists."
    ]
  },
  "alg-top-lee-01.ch07.q08": {
    "source": [
      "기점을 보존하는 연속사상 \\(f:S^1\\times S^1\\to S^1\\)이 기본군의 표준 생성원 \\((1,0),(0,1)\\)을 각각 \\(12,18\\)로 보낸다. 유도 준동형 \\(f_*:\\mathbb Z^2\\to\\mathbb Z\\)의 핵에 속하는 \\((m,n)\\) 중 \\(m>0\\)인 가장 작은 \\(m\\)을 정수로 입력하라.",
      "핵의 조건 \\(12m+18n=0\\)을 약분하면 \\(2m=-3n\\)이다. \\(2\\)와 \\(3\\)이 서로소이므로 \\(m\\)은 \\(3\\)의 배수여야 하고, \\((3,-2)\\)가 실제로 핵에 속한다."
    ],
    "en": [
      "A basepoint-preserving continuous map \\(f:S^1\\times S^1\\to S^1\\) sends the standard fundamental group generators \\((1,0),(0,1)\\) to \\(12,18\\), respectively. Among pairs \\((m,n)\\) in the kernel of \\(f_*:\\mathbb Z^2\\to\\mathbb Z\\) with \\(m>0\\), enter the smallest possible integer \\(m\\).",
      "The kernel condition \\(12m+18n=0\\) reduces to \\(2m=-3n\\). Since \\(2\\) and \\(3\\) are coprime, \\(m\\) must be divisible by \\(3\\), and \\((3,-2)\\) is indeed in the kernel."
    ]
  },
  "alg-top-lee-01.ch07.q09": {
    "source": [
      "기점을 보존하는 연속사상 \\(f:T^2\\to T^2\\)가 있다. 기본군을 표준적으로 \\(\\mathbb Z^2\\)와 동일시했을 때, \\(f_*\\)는 \\((1,0)\\)을 \\((2,1)\\)로, \\((0,1)\\)을 \\((1,3)\\)으로 보낸다. 표적 기본군을 \\(\\operatorname{im}(f_*)\\)로 나눈 몫군에서 항등원이 아닌 원소의 개수를 정수로 입력하라.",
      "유도 준동형의 행렬은 \\(A=\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}\\)이다. 행렬식은 \\(6-1=5\\)로 0이 아니다. 정수 격자의 지수 공식에 의해 \\([\\mathbb Z^2:A\\mathbb Z^2]=|\\det A|=5\\)이다. 몫군에는 정확히 5개의 원소가 있으므로 항등원이 아닌 원소는 4개이다."
    ],
    "en": [
      "Let \\(f:T^2\\to T^2\\) be a basepoint-preserving continuous map. Under the standard identification of the fundamental group with \\(\\mathbb Z^2\\), suppose \\(f_*\\) sends \\((1,0)\\) to \\((2,1)\\) and \\((0,1)\\) to \\((1,3)\\). Enter the number of nonidentity elements in the quotient of the target fundamental group by \\(\\operatorname{im}(f_*)\\).",
      "The matrix of the induced homomorphism is \\(A=\\begin{pmatrix}2&1\\\\1&3\\end{pmatrix}\\). Its determinant is \\(6-1=5\\), which is nonzero. By the lattice index formula, \\([\\mathbb Z^2:A\\mathbb Z^2]=|\\det A|=5\\). The quotient group therefore has exactly five elements, four of which are nonidentity elements."
    ]
  }
});
