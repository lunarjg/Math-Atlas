// Original bilingual short-answer banks for the northern coast.
// Rows hold the exact answer, Korean and English prompts and a shared worked calculation.
'use strict';
MA.frontierEnglish = (() => {
  const translations={}, C=MA.challenge;
  function bank(name, chapters, rows) {
    const topic='north.'+name;
    C.registerTopic(topic,rows.map(([expected,prompt,en,why],i)=>{
      const id=topic+'.q'+(i+1);
      translations[id]={source:[prompt,why],en:[en,why]};
      return {id,language:'ko',prompt,why,difficulty:i<2?1:2,
        written:{type:expected.includes('/')?'rational':'integer',expected}};
    }));
    assign([topic],chapters);
  }
  function assign(topics,chapters) {
    for (const key of chapters.split(' ')) {
      const [book,n]=key.split('/');
      C.assignTopics(book,Number(n),topics);
    }
  }
  bank('metric','lee-riem/3 spivak/9 pressley/5',[
    ["12", "계량이 diag(4,9)일 때 벡터 (3,0)의 길이의 두 배는?", "In the metric diag(4,9), find twice the length of (3,0).", "2√(4·3²)=12"],
    ["6", "제1기본형의 계수가 E=4, F=0, G=9이다. 면적 요소의 계수는?", "For E=4, F=0, G=9 in the first fundamental form, find the area density.", "√(EG−F²)=6"],
    ["7", "계량행렬의 행이 (2,1),(1,3)이면 (1,1)의 길이의 제곱은?", "A metric has rows (2,1) and (1,3). Find the squared length of (1,1).", "2+2·1+3=7"],
    ["1/4", "계량행렬 diag(4,9)의 역행렬에서 첫 대각성분은?", "Find the first diagonal entry of the inverse metric for diag(4,9).", "4x=1"],
    ["5", "곡면 X(u,v)=(u,v,uv)에서 v=2일 때 E는?", "For X(u,v)=(u,v,uv), find E at v=2.", "Xᵤ=(1,0,2), E=1+4"],
  ]);
  bank('curvature','lee-riem/1 lee-riem/7 kn1/5 pressley/10 tu/1',[
    ["1/9", "반지름 3인 표준 구면의 가우스 곡률은?", "Find the Gaussian curvature of a round sphere of radius 3.", "K=1/3²"],
    ["-6", "주곡률이 2와 −3인 점의 가우스 곡률은?", "At a point with principal curvatures 2 and −3, find the Gaussian curvature.", "K=2·(−3)"],
    ["0", "평면 조각을 늘이지 않고 원기둥에 감았다. 원기둥의 가우스 곡률은?", "A flat sheet wraps isometrically onto a cylinder. What is its Gaussian curvature?", "K=K(flat)=0"],
    ["12", "단면곡률이 1인 4차원 공간형의 스칼라 곡률은? 구면의 곡률은 양수로 둔다.", "Find the scalar curvature of a 4D space form of sectional curvature 1, using positive curvature for spheres.", "Scal=n(n−1)K=4·3·1"],
    ["-2", "단면곡률 −1인 3차원 공간형에서 단위벡터 v에 대한 Ric(v,v)는?", "For a unit vector v in a 3D space form of sectional curvature −1, compute Ric(v,v).", "Ric(v,v)=(3−1)(−1)"],
  ]);
  bank('connection','lee-riem/4 kn1/3 kn1/4',[
    ["6", "실수 직선의 표준 연결에서 t=3일 때 ∇_{∂t}(t²∂t)의 ∂t 성분은?", "With the flat connection on the line, find the component of ∇_{∂t}(t²∂t) at t=3.", "2t=6"],
    ["8", "유클리드 평면에서 X=(2,1), Y=(x²,y)일 때 (2,0)에서 ∇_X Y의 첫 성분은?", "In the Euclidean plane X=(2,1), Y=(x²,y). Find the first component of ∇_X Y at (2,0).", "2·2x=8"],
    ["0", "좌표장 ∂₁,∂₂와 비틀림 없는 연결에 대해 Γ¹₁₂−Γ¹₂₁은?", "For coordinate fields and a torsion-free connection, find Γ¹₁₂−Γ¹₂₁.", "T¹₁₂=0"],
    ["-2", "평면 극좌표에서 r=2일 때 ∇_{∂θ}∂θ의 반지름 성분은?", "In Euclidean polar coordinates find the radial component of ∇_{∂θ}∂θ at r=2.", "−(1/2)∂ᵣ(r²)=−r"],
    ["1/3", "양의 반직선에서 계량이 x² dx²이다. x=3에서 크리스토펠 기호는?", "On the positive half-line with metric x² dx², find the Christoffel symbol at x=3.", "Γ=(1/2)(1/x²)2x=1/x"],
  ]);
  bank('geodesic','pressley/8 lee-riem/5 lee-riem/6 tu/3',[
    ["5", "유클리드 평면의 (0,0)에서 (3,4)까지 최단 측지선 길이는?", "Find the shortest geodesic distance from (0,0) to (3,4) in the Euclidean plane.", "√(3²+4²)=5"],
    ["2", "반지름 4인 구면에서 두 점의 중심각이 1/2 라디안이다. 최단 거리는?", "Two points on a sphere of radius 4 subtend 1/2 radian. Find their spherical distance.", "rθ=4/2"],
    ["7", "일정한 속력 2로 7/2 시간 동안 움직인 측지선의 길이는?", "A geodesic of constant speed 2 is followed for 7/2 time units. Find the arc length.", "2·7/2=7"],
    ["0", "아핀 매개변수의 측지선에서 속도장의 공변가속도 노름은?", "What is the norm of covariant acceleration along an affinely parametrized geodesic?", "∇_{γ′}γ′=0"],
    ["18", "속력 3인 측지선의 [0,4] 위 에너지는? 적분 앞의 계수는 1/2이다.", "Compute the energy of a speed-3 geodesic on [0,4] with the 1/2 convention.", "E=4·3²/2"],
  ]);
  bank('surface','pressley/4 docarmo-cs/2 lee-riem/8 kn2/7',[
    ["2", "정칙 매개곡면의 미분의 계수는?", "What is the rank of the differential of a regular surface patch?", "rank(dX)=dim(TₚS)=2"],
    ["6", "접벡터 (2,0,0), (0,3,0)이 만드는 평행사변형의 넓이는?", "Find the area spanned by tangent vectors (2,0,0) and (0,3,0).", "‖(0,0,6)‖=6"],
    ["3", "곡면 z=x²+y²의 (1,1,2)에서 법선 (−2,−2,1)의 길이는?", "For z=x²+y² at (1,1,2), find the length of the normal (−2,−2,1).", "√(4+4+1)=3"],
    ["-2", "단위구의 북극에서 (0,0,2)를 안쪽 단위법선과 내적한 값은?", "At the north pole of the unit sphere, dot (0,0,2) with the inward unit normal.", "(0,0,2)·(0,0,−1)=−2"],
    ["4", "z=xy의 (2,1,2)에서 접평면 위 점 (2,2,z)의 z는?", "Find z if (2,2,z) lies on the tangent plane to z=xy at (2,1,2).", "z=2+(2−2)+2(2−1)=4"],
  ]);
  bank('real','wade/1 pma/1 apostol/1 abbott/1 tao-a1/5 bartle-sherbert/2',[
    ["1", "자연수 n≥1에 대해 n/(n+1)의 상한은?", "Find the supremum of n/(n+1) for integers n≥1.", "n/(n+1)=1−1/(n+1)↗1"],
    ["-2", "열린구간 (−2,4)의 하한은?", "Find the infimum of the open interval (−2,4).", "−2+1/n↘−2"],
    ["7", "1/n<1/6을 만족하는 가장 작은 양의 정수 n은?", "Find the smallest positive integer n such that 1/n<1/6.", "n>6"],
    ["3", "집합 {x∈ℚ : x²<9}의 실수 상한은?", "Find the real supremum of the rationals x satisfying x²<9.", "3−1/n↗3"],
    ["1/3", "무한소수 0.333…의 값을 기약분수로 써라.", "Express 0.333… as a reduced fraction.", "10x−x=3"],
  ]);
  bank('stieltjes','pma/6 kim/5 apostol/7',[
    ["2", "[0,1]에서 f(x)=1, α(x)=2x인 리만–스틸체스 적분값은?", "Find the Riemann–Stieltjes integral of 1 against α(x)=2x on [0,1].", "α(1)−α(0)=2"],
    ["2/3", "[0,1]에서 f(x)=x, α(x)=x²일 때 ∫f dα는?", "Integrate x against α(x)=x² on [0,1].", "∫₀¹ 2x² dx=2/3"],
    ["9", "[0,5]에서 α는 3에서 1만큼 뛰고 나머지는 상수이다. ∫x² dα는?", "On [0,5], α is constant except for a unit jump at 3. Integrate x² against α.", "3²·1=9"],
    ["0", "[−1,1]에서 α(x)=7일 때 ∫exp(x) dα는?", "For α(x)=7, integrate exp(x) against α on [−1,1].", "Δα=0"],
    ["6", "[0,2]에서 α(x)=3x+1이면 ∫x dα는?", "For α(x)=3x+1, integrate x against α on [0,2].", "∫₀² 3x dx=6"],
  ]);
  bank('multivar','wade/11 pma/9 apostol/12 spivak-com/2 zorich2/10 oneill/1',[
    ["6", "f=x²y의 (1,3)에서 x 편미분은?", "Find the x partial derivative of x²y at (1,3).", "2xy=6"],
    ["-7", "F(x,y)=(2x+y,x−3y)의 야코비 행렬식은?", "Find the Jacobian determinant of F(x,y)=(2x+y,x−3y).", "2·(−3)−1·1=−7"],
    ["10", "f=x²+y²의 (3,4)에서 기울기의 노름은?", "Find the gradient norm of x²+y² at (3,4).", "‖(6,8)‖=10"],
    ["3", "f(x,y)=xy의 (3,4)에서 단위벡터 (0,1) 방향의 방향미분은?", "Find the directional derivative of xy at (3,4) along (0,1).", "(4,3)·(0,1)=3"],
    ["24", "f=x²y²의 (2,3)에서 x와 y로 한 번씩 미분한 값은?", "Evaluate the mixed second partial of x²y² at (2,3).", "4xy=24"],
  ]);
  bank('multiple','wade/12 apostol/14 spivak-com/3 zorich2/11',[
    ["1/2", "단위 정사각형에서 x의 이중적분은?", "Integrate x over the unit square [0,1]².", "(1/2)·1=1/2"],
    ["6", "[0,2]×[0,3]에서 상수함수 1의 이중적분은?", "Integrate 1 over [0,2]×[0,3].", "2·3=6"],
    ["1/4", "[0,1]²에서 xy의 이중적분은?", "Compute the double integral of xy on [0,1]².", "(1/2)²=1/4"],
    ["1/6", "0≤y≤x≤1인 삼각형에서 y의 이중적분은?", "Integrate y over the triangle 0≤y≤x≤1.", "∫₀¹ x²/2 dx=1/6"],
    ["8", "단위 정육면체를 세 축 방향으로 각각 두 배 늘리면 부피는?", "Find the volume after doubling a unit cube along each coordinate axis.", "det(2I₃)=2³"],
  ]);
  bank('fourier','wade/14 kim/9 apostol/11 zorich2/18',[
    ["3", "f(x)=2+3cos(x)의 첫 코사인 계수는?", "Find the first cosine coefficient of f(x)=2+3cos(x).", "a₁=3"],
    ["0", "짝함수의 대칭구간 푸리에 급수에서 두 번째 사인 계수는?", "Find the second sine coefficient of an even function on a symmetric interval.", "f(x)sin(2x)=−f(−x)sin(−2x)"],
    ["1/2", "cos²x의 한 주기 평균값은?", "Find the mean of cos²x over one period.", "cos²x=(1+cos(2x))/2"],
    ["4", "조각별 매끄러운 함수의 좌극한이 2, 우극한이 6인 점에서 푸리에 급수의 합은?", "A piecewise smooth periodic function has one-sided limits 2 and 6. What is its Fourier sum there?", "(2+6)/2=4"],
    ["-1/2", "sin²x의 푸리에 급수에서 cos(2x)의 계수는?", "Find the coefficient of cos(2x) in the Fourier series of sin²x.", "sin²x=(1−cos(2x))/2"],
  ]);
  bank('sets','munkres/1 fraleigh/0 apostol/2 tao-a1/3 mendelson/1 kelley/0 bartle-sherbert/1',[
    ["16", "네 원소 집합의 부분집합은 몇 개인가?", "Count the subsets of a four-element set.", "2⁴=16"],
    ["11", "두 유한집합의 크기가 7과 9이고 교집합의 크기가 5이다. 합집합의 크기는?", "Two sets of sizes 7 and 9 intersect in 5 elements. Find the size of their union.", "7+9−5=11"],
    ["8", "세 원소 집합에서 두 원소 집합으로 가는 함수의 수는?", "Count all functions from a three-element set to a two-element set.", "2³=8"],
    ["6", "세 원소 집합에서 두 원소 집합으로 가는 전사함수의 수는?", "Count surjections from a three-element set onto a two-element set.", "2³−2=6"],
    ["12", "세 원소 집합 A와 네 원소 집합 B에 대해 A×B의 원소 수는?", "For sets A and B of sizes 3 and 4, find the size of A×B.", "3·4=12"],
  ]);
  bank('euler','munkres/12 armstrong/7 armstrong/6 crossley/7 hy/5 oneill/8',[
    ["2", "정사면체 경계의 오일러 지표는?", "Find the Euler characteristic of the boundary of a tetrahedron.", "4−6+4=2"],
    ["-4", "종수가 3인 닫힌 연결 가향곡면의 오일러 지표는?", "Find the Euler characteristic of a closed connected orientable surface of genus 3.", "2−2·3=−4"],
    ["12", "구면의 삼각분할에서 꼭짓점이 8개라면 삼각형 수는?", "A triangulated sphere has 8 vertices. How many triangular faces does it have?", "3F=2E, 8−E+F=2"],
    ["3", "종수가 2인 닫힌 연결 가향곡면에 손잡이를 하나 더 붙인다. 새 종수는?", "Add one handle to a closed connected orientable surface of genus 2. Find the new genus.", "χ=−2−2=−4=2−2g"],
    ["14", "원환면의 삼각분할에서 면이 28개다. 꼭짓점 수는?", "A triangulation of the torus has 28 faces. Find the vertex count.", "E=3·28/2=42, V=E−28"],
  ]);
  bank('planes','munkres/10',[
    ["2", "단순 닫힌 곡선 하나의 평면 여집합의 연결성분 수는?", "How many components are in the plane minus a simple closed curve?", "Jordan: 1+1=2"],
    ["3", "서로 만나지 않는 두 동심원을 평면에서 제거한다. 남은 연결성분 수는?", "Remove two concentric circles of different radii from the plane. Count the remaining components.", "r<a, a<r<b, b<r"],
    ["4", "서로 다른 두 점에서 횡단하는 두 원을 평면에서 뺀다. 성분 수는?", "Two circles cross transversely at two points. Count the components of their planar complement.", "V=2, E=4, F=2−V+E"],
    ["1", "평면에서 닫힌 선분 하나를 빼면 경로성분은 몇 개인가?", "Count path components of the plane minus one closed line segment.", "ℝ²∖[−1,1] ≃ S¹"],
    ["0", "평면의 단순 닫힌 곡선 바깥의 비유계 성분에 있는 점에 대한 감김수는?", "Find the winding number of a simple planar loop about a point in the unbounded complementary component.", "ind(γ,z)=ind(γ,∞)=0"],
  ]);
  bank('perm','fraleigh/8 fraleigh/9',[
    ["6", "순열 (1 2 3)(4 5)의 위수는?", "What is the order of (1 2 3)(4 5)?", "lcm(3,2)=6"],
    ["-1", "길이 6인 순환의 부호는?", "What is the sign of a 6-cycle?", "(−1)⁵=−1"],
    ["12", "교대군 A₄의 위수는?", "Find the order of A₄.", "4!/2=12"],
    ["20", "S₅에 길이가 3인 순환은 몇 개인가?", "How many 3-cycles are in S₅?", "C(5,3)·2=20"],
    ["3", "길이 9인 순환 σ에 대해 σ³의 궤도 수는? 작용 집합은 이 아홉 점이다.", "For a 9-cycle σ, how many orbits does σ³ have on these nine points?", "gcd(9,3)=3"],
  ]);
  bank('gaussian','fraleigh/47',[
    ["25", "가우스 정수 3−4i의 노름은?", "Find the Gaussian integer norm of 3−4i.", "3²+4²=25"],
    ["10", "가우스 정수 (1+i)(1+2i)의 노름은?", "Compute the norm of the Gaussian integer (1+i)(1+2i).", "2·5=10"],
    ["4", "가우스 정수환의 단원은 몇 개인가?", "Count the units in the Gaussian integers.", "{1,−1,i,−i}"],
    ["2", "가우스 정수 (3+i)/(1+i)의 실수부는?", "Find the real part of the Gaussian integer (3+i)/(1+i).", "(3+i)(1−i)/2=2−i"],
    ["13", "ℤ[i]에서 주아이디얼 (2+3i)의 덧셈군 지수는?", "Find the additive index of the ideal (2+3i) in ℤ[i].", "det((2,−3),(3,2))=4+9"],
  ]);
  return translations;
})();
