// English presentation for the new chapter battles.
'use strict';
MA.quizEnglish.register({
  "rs06.miranda.ch01.q01": {
    "source": [
      "복소평면 위 두 좌표 \\(u=2z+i\\), \\(v=3z-i\\) 사이의 좌표전환 \\(u\\mapsto v\\)는?",
      "\\(z=(u-i)/2\\)을 \\(v=3z-i\\)에 대입하면 \\(v=(3u-5i)/2\\)이다.",
      "\\((2u+5i)/3\\)",
      "\\((3u-5i)/2\\)",
      "\\((3u+i)/2\\)",
      "\\((u-i)/2\\)"
    ],
    "en": [
      "On the complex plane let \\(u=2z+i\\) and \\(v=3z-i\\) be coordinates. What is the transition map \\(u\\mapsto v\\)?",
      "Substitute \\(z=(u-i)/2\\) into \\(v=3z-i\\) to obtain \\(v=(3u-5i)/2\\).",
      "\\((2u+5i)/3\\)",
      "\\((3u-5i)/2\\)",
      "\\((3u+i)/2\\)",
      "\\((u-i)/2\\)"
    ]
  },
  "rs06.miranda.ch01.q02": {
    "source": [
      "표준 복소구조를 가진 원판에서 어느 함수가 원점 근방의 정칙 차트인가?",
      "세제곱과 제곱은 원점 근방에서 단사가 아니고 켤레는 정칙이 아니다. 지수함수는 원점에서 도함수가 1이다.",
      "\\(z^3\\)",
      "\\(\\bar z\\)",
      "\\(e^z\\)",
      "\\(z^2\\)"
    ],
    "en": [
      "Which function is a holomorphic chart near zero in the disk with its standard complex structure?",
      "The cube and square are not locally injective at zero, and conjugation is not holomorphic. The exponential has derivative 1 at zero.",
      "\\(z^3\\)",
      "\\(\\bar z\\)",
      "\\(e^z\\)",
      "\\(z^2\\)"
    ]
  },
  "rs06.miranda.ch01.q03": {
    "source": [
      "연결 콤팩트 리만곡면에서 복소평면으로 가는 정칙 함수에 대해 반드시 성립하는 것은?",
      "절댓값이 최댓값을 가지므로 최대절댓값 원리에 의해 상수이다.",
      "상수이다.",
      "전사이다.",
      "항상 단사이다.",
      "극점을 가진다."
    ],
    "en": [
      "What must hold for a holomorphic function from a connected compact Riemann surface to the complex plane?",
      "Its modulus attains a maximum, so the maximum modulus principle makes it constant.",
      "It is constant.",
      "It is surjective.",
      "It is always injective.",
      "It has a pole."
    ]
  },
  "rs06.miranda.ch01.q04": {
    "source": [
      "\\(w=z+3\\) 좌표에서 \\(f(z)=z^2\\)를 나타낼 때 \\(w\\)의 일차항 계수는? 답은 정수로 입력하라.",
      "\\((w-3)^2=w^2-6w+9\\)이다."
    ],
    "en": [
      "What is the linear coefficient in the expression of \\(f(z)=z^2\\) in the coordinate \\(w=z+3\\)? Enter an integer.",
      "Expand \\((w-3)^2=w^2-6w+9\\)."
    ]
  },
  "rs06.miranda.ch01.q05": {
    "source": [
      "서로 겹치는 두 차트의 전이가 정칙 쌍정칙이면 그 전이의 도함수는 어디서도 0이 아니다.",
      "역함수와의 합성에 연쇄법칙을 적용하면 도함수의 곱이 1이다.",
      "참",
      "거짓"
    ],
    "en": [
      "A biholomorphic transition between overlapping charts has nowhere vanishing derivative.",
      "The chain rule applied to the inverse composition gives a product of derivatives equal to 1.",
      "True",
      "False"
    ]
  },
  "rs06.miranda.ch01.q06": {
    "source": [
      "두 복소평면을 원점 이외에서 항등사상으로 붙인다. 결과에 대한 옳은 판정은?",
      "전이는 정칙이지만 두 원점의 모든 근방이 만나므로 하우스도르프가 아니다.",
      "비연결이다.",
      "전이가 비정칙이다.",
      "콤팩트 리만곡면이다.",
      "하우스도르프 조건이 실패한다."
    ],
    "en": [
      "Glue two complex planes by the identity away from their origins. Which conclusion is correct?",
      "Transitions are holomorphic, but every pair of neighborhoods of the two origins intersects, violating Hausdorffness.",
      "It is disconnected.",
      "The transition is not holomorphic.",
      "It is a compact Riemann surface.",
      "Hausdorffness fails."
    ]
  },
  "rs06.miranda.ch01.q07": {
    "source": [
      "표준 복소평면에서 \\(u=z+\\bar z/2\\)를 전역 실좌표로 사용한다. 표준 차트와의 관계는?",
      "실좌표로는 \\((x,y)\\mapsto(3x/2,y/2)\\)이므로 방향을 보존하는 미분동형이지만 켤레항 때문에 정칙이 아니다.",
      "방향을 뒤집는 쌍정칙 전이",
      "방향을 보존하지만 정칙이 아닌 전이",
      "표준 구조와 호환되는 정칙 전이",
      "실좌표로도 단사가 아닌 전이"
    ],
    "en": [
      "Use \\(u=z+\\bar z/2\\) as a global real coordinate on the standard complex plane. How does it relate to the standard chart?",
      "In real coordinates it is \\((x,y)\\mapsto(3x/2,y/2)\\), an orientation-preserving diffeomorphism, but the conjugate term prevents holomorphicity.",
      "An orientation-reversing biholomorphic transition",
      "An orientation-preserving but nonholomorphic transition",
      "A holomorphic transition compatible with the standard structure",
      "A transition not even injective as a real coordinate"
    ]
  },
  "rs06.miranda.ch01.q08": {
    "source": [
      "원점 근방에서 \\(f(z)=z^4(1+z)\\), \\(w=z(1+z)^{1/4}\\) (원점에서 근의 값 1)이다. \\(f\\)의 0에서의 국소 차수와 \\(df/dw\\)의 영점 차수의 합은? 답은 정수로 입력하라.",
      "\\(w'(0)=1\\)이고 \\(f=w^4\\)이므로 차수는 각각 4와 3이다."
    ],
    "en": [
      "Near zero let \\(f(z)=z^4(1+z)\\) and \\(w=z(1+z)^{1/4}\\), with the root equal to 1 at zero. Find the sum of the local degree of \\(f\\) at zero and the vanishing order of \\(df/dw\\). Enter an integer.",
      "Since \\(w'(0)=1\\), this is a chart and \\(f=w^4\\); the orders are 4 and 3."
    ]
  },
  "rs06.miranda.ch01.q09": {
    "source": [
      "반지름 2인 두 원판을 \\(w=1/z\\)로 겹치는 부분에서 붙여 얻는 구면에서 \\(f=z^3+z^{-2}\\)의 모든 극점 차수의 합에 음수를 붙인 값은? 답은 정수로 입력하라.",
      "원점에서 2차 극점, 다른 차트의 원점에서 \\(w^{-3}+w^2\\)로 3차 극점이다. 다른 극점은 없다."
    ],
    "en": [
      "On the sphere obtained by gluing two disks (of radius 2) via \\(w=1/z\\) on their overlapping annuli, find the negative of the sum of the pole orders of \\(f=z^3+z^{-2}\\). Enter an integer.",
      "There is a pole of order 2 at zero and a pole of order 3 at the other chart origin, where the expression is \\(w^{-3}+w^2\\). There are no others."
    ]
  },
  "rs06.miranda.ch03.q01": {
    "source": [
      "\\(\\mathbb C/(\\mathbb Z+i\\mathbb Z)\\)에서 \\(z\\)와 같은 점을 나타내는 것은?",
      "차이가 격자에 속하는 것은 정수 실수부와 허수부를 가진 경우뿐이다.",
      "\\(z+1/2\\)",
      "\\(z+i/3\\)",
      "\\(z-2+i\\)",
      "\\(z+(1+i)/2\\)"
    ],
    "en": [
      "Which represents the same point as \\(z\\) in \\(\\mathbb C/(\\mathbb Z+i\\mathbb Z)\\)?",
      "The difference belongs to the lattice exactly when both real and imaginary parts are integers.",
      "\\(z+1/2\\)",
      "\\(z+i/3\\)",
      "\\(z-2+i\\)",
      "\\(z+(1+i)/2\\)"
    ]
  },
  "rs06.miranda.ch03.q02": {
    "source": [
      "곡선 \\(y^2=x+2\\)의 점 \\((-2,0)\\)에서 국소 정칙 좌표는?",
      "\\(x=y^2-2\\)로 표현되므로 y가 좌표이고 나머지는 원점에서 미분이 0이다.",
      "\\(y\\)",
      "\\(x\\)",
      "\\(y^2\\)",
      "\\(y^3\\)"
    ],
    "en": [
      "Which is a local holomorphic coordinate at \\((-2,0)\\) on the curve \\(y^2=x+2\\)?",
      "Since \\(x=y^2-2\\), y is a coordinate; the other functions have zero derivative there.",
      "\\(y\\)",
      "\\(x\\)",
      "\\(y^2\\)",
      "\\(y^3\\)"
    ]
  },
  "rs06.miranda.ch03.q03": {
    "source": [
      "\\(xy=1\\)인 복소 아핀 곡면과 쌍정칙인 공간은?",
      "x로 사영하면 역함수는 \\(x\\mapsto(x,1/x)\\)이다.",
      "복소평면",
      "리만구면",
      "단위원판",
      "원점을 뺀 복소평면"
    ],
    "en": [
      "Which space is biholomorphic to the complex affine curve \\(xy=1\\)?",
      "Projection to x has inverse \\(x\\mapsto(x,1/x)\\).",
      "Complex plane",
      "Riemann sphere",
      "Unit disk",
      "Punctured complex plane"
    ]
  },
  "rs06.miranda.ch03.q04": {
    "source": [
      "\\(y^2=x^5-1\\)에서 \\(y=0\\)인 아핀 점의 개수는? 답은 정수로 입력하라.",
      "5개의 서로 다른 5제곱근이 각각 한 점을 준다."
    ],
    "en": [
      "How many affine points on \\(y^2=x^5-1\\) satisfy \\(y=0\\)? Enter an integer.",
      "The five distinct fifth roots of unity each give one point."
    ]
  },
  "rs06.miranda.ch03.q05": {
    "source": [
      "\\(z\\mapsto 2z\\)는 정사각 격자 토러스에서 단사인 자기 사상을 유도한다.",
      "격자를 보존하지만 0과 1/2의 서로 다른 동치류가 같은 점으로 간다.",
      "참",
      "거짓"
    ],
    "en": [
      "The map \\(z\\mapsto 2z\\) induces an injective self-map of the square lattice torus.",
      "It preserves the lattice, but the distinct classes of 0 and 1/2 have the same image.",
      "True",
      "False"
    ]
  },
  "rs06.miranda.ch03.q06": {
    "source": [
      "아핀 곡선 \\(y^2=x^2(x+1)\\)의 원점에 대한 올바른 설명은?",
      "원점 근방에서 \\(y=\\pm x\\sqrt{1+x}\\)로 두 가지가 만나므로 원래 곡선은 그 점에서 위상적 원판이 아니다.",
      "기울기가 수직인 매끄러운 한 가지이다.",
      "서로 다른 두 정칙 가지가 만난다.",
      "고립점이다.",
      "x 사영이 원점 근방에서 쌍정칙이다."
    ],
    "en": [
      "Which statement correctly describes the origin of the affine curve \\(y^2=x^2(x+1)\\)?",
      "Locally the two branches \\(y=\\pm x\\sqrt{1+x}\\) meet, so the original curve is not locally a topological disk there.",
      "It is one smooth branch with vertical tangent.",
      "Two distinct holomorphic branches meet.",
      "It is an isolated point.",
      "Projection to x is biholomorphic near the origin."
    ]
  },
  "rs06.miranda.ch03.q07": {
    "source": [
      "\\(X=\\mathbb C/(2i\\mathbb Z)\\) 위에서 식 \\([z]\\mapsto e^{az}\\)가 잘 정의된 정칙함수를 주는 \\(a\\)의 필요충분조건은?",
      "대표원을 \\(2i\\)만큼 바꿨을 때 함수값의 비가 \\(e^{2ia}\\)이다. 이것이 \\(1\\)일 필요충분조건은 \\(2ia\\in2\\pi i\\mathbb Z\\), 즉 \\(a\\in\\pi\\mathbb Z\\)이다.",
      "\\(a\\in\\mathbb Z\\)",
      "\\(a\\in i\\pi\\mathbb Z\\)",
      "\\(a\\in\\pi\\mathbb Z\\)",
      "\\(a\\in(\\pi/2)\\mathbb Z\\)"
    ],
    "en": [
      "On \\(X=\\mathbb C/(2i\\mathbb Z)\\), what is the necessary and sufficient condition on \\(a\\) for \\([z]\\mapsto e^{az}\\) to define a holomorphic function?",
      "Shifting the representative by \\(2i\\) multiplies the value by \\(e^{2ia}\\). This factor is \\(1\\) exactly when \\(2ia\\in2\\pi i\\mathbb Z\\), or \\(a\\in\\pi\\mathbb Z\\).",
      "\\(a\\in\\mathbb Z\\)",
      "\\(a\\in i\\pi\\mathbb Z\\)",
      "\\(a\\in\\pi\\mathbb Z\\)",
      "\\(a\\in(\\pi/2)\\mathbb Z\\)"
    ]
  },
  "rs06.miranda.ch03.q08": {
    "source": [
      "정사각 격자 토러스에서 \\(z\\mapsto(3+2i)z\\)가 유도하는 사상의 한 점 위 원상 개수는? 답은 정수로 입력하라.",
      "격자 위 행렬은 \\(\\begin{pmatrix}3&-2\\\\2&3\\end{pmatrix}\\)이고 지표는 행렬식의 절댓값 13이다. 비영 도함수로 분기하지 않는다."
    ],
    "en": [
      "How many preimages does any point have under the square lattice torus map induced by \\(z\\mapsto(3+2i)z\\)? Enter an integer.",
      "The lattice matrix is \\(\\begin{pmatrix}3&-2\\\\2&3\\end{pmatrix}\\); its index is the absolute determinant 13. The nonzero derivative rules out branching."
    ]
  },
  "rs06.miranda.ch03.q09": {
    "source": [
      "곡선 \\(y^3=x^4(1+x)\\)의 원점 근방 정규화에서 함수 \\(y^3-x^4+x^2y^2\\)의 소멸 차수는? 답은 정수로 입력하라.",
      "정규화 매개변수로 \\(x=t^3\\), \\(y=t^4(1+t^3)^{1/3}\\)를 쓰고, 세제곱근은 \\(t=0\\)에서 \\(1\\)인 가지를 택한다. 곡선 방정식으로 앞 두 항의 차는 \\(x^5=t^{15}\\)이다. 나머지 항은 \\(t^{14}(1+t^3)^{2/3}\\)이며 괄호의 인자는 단원이므로 전체 소멸 차수는 \\(14\\)이다."
    ],
    "en": [
      "On the normalization near the origin of \\(y^3=x^4(1+x)\\), what is the vanishing order of \\(y^3-x^4+x^2y^2\\)? Enter an integer.",
      "A normalization parameter gives \\(x=t^3\\) and \\(y=t^4(1+t^3)^{1/3}\\), choosing the root equal to \\(1\\) at zero. The curve equation makes the first two terms equal to \\(x^5=t^{15}\\) after subtraction. The remaining term is \\(t^{14}(1+t^3)^{2/3}\\), with a unit factor, so the order is \\(14\\)."
    ]
  }
});
