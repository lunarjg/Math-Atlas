# 문제가 부족한 장

`node tools/question-counts.cjs`가 만드는 파일이에요. 손으로 고치지 마세요. 문제은행을 병합한 뒤 다시 만들어요.

장 전투는 문제가 5개 이상이어야 열리고, 장마다 9개를 목표로 해요. 아래는 플레이어가 만나는 순서예요: 분야는 열리는 순서대로, 책과 장은 카탈로그 순서대로.

| 단계 | 분야 | 장 | 문제 없음 | 1~4개 (전투 불가) | 5~8개 |
|---|---|--:|--:|--:|--:|
| 1 | 처음부터 열린 분야 (튜토리얼) | 508 | 12 | 0 | 477 |
| 2 | 보스를 잡으면 열리는 분야 | 580 | 30 | 0 | 188 |
| 3 | 그다음에 열리는 분야 | 571 | 82 | 0 | 56 |
| 4 | 준비 중인 분야 (아직 지도에서 열리지 않음) | 3792 | 2698 | 102 | 350 |

## 1. 처음부터 열린 분야 (튜토리얼)

### 미적분학 (`calculus`) — 170장 중 문제 없음 0, 전투 불가 0, 5~8개 170
- `apostol-c1` Calculus, Volume 1: One-Variable Calculus, with an Introduction to Linear Algebra (Tom M. Apostol): 0장 5개, 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개, 13장 5개, 14장 5개, 15장 5개, 16장 5개
- `apostol-c2` Calculus, Volume 2: Multi-Variable Calculus and Linear Algebra with Applications to Differential Equations and Probability (Tom M. Apostol): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개, 13장 5개, 14장 5개, 15장 5개
- `courant-john` Introduction to Calculus and Analysis I (Richard Courant, Fritz John): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개
- `kim-calc1` 미적분학 1+ (김홍종): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개
- `kim-calc2` 미적분학 2+ (김홍종): 10장 5개, 11장 5개, 12장 5개, 13장 5개, 14장 5개, 15장 5개, 16장 5개, 17장 5개, 18장 5개
- `marsden-tromba` Vector Calculus (Jerrold E. Marsden, Anthony Tromba): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개
- `openstax-c1` Calculus Volume 1 (Gilbert Strang, Edwin "Jed" Herman (senior contributing authors)): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개
- `openstax-c2` Calculus Volume 2 (Gilbert Strang, Edwin "Jed" Herman (senior contributing authors)): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개
- `openstax-c3` Calculus Volume 3 (Gilbert Strang, Edwin "Jed" Herman (senior contributing authors)): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개
- `spivak-calc` Calculus (Michael Spivak): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개, 13장 5개, 14장 5개, 15장 5개, 16장 5개, 17장 5개, 18장 5개, 19장 5개, 20장 5개, 21장 5개, 22장 5개, 23장 5개, 24장 5개, 25장 5개, 26장 5개, 27장 5개, 28장 5개, 29장 5개, 30장 5개
- `stewart` Calculus: Early Transcendentals (James Stewart, Daniel Clegg, Saleem Watson): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개, 13장 5개, 14장 5개, 15장 5개, 16장 5개, 17장 5개
- `strang-calc` Calculus (Gilbert Strang): 0장 5개, 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개, 13장 5개, 14장 5개, 15장 5개, 16장 5개
- `thomas` Thomas' Calculus: Early Transcendentals (Joel R. Hass, Christopher E. Heil, Maurice D. Weir, Przemyslaw Bogacki): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개, 13장 5개, 14장 5개, 15장 5개, 16장 5개, 17장 5개, 18장 5개, 19장 5개

### 증명 입문 (`proofs`) — 99장 중 문제 없음 0, 전투 불가 0, 5~8개 99
- `chartrand` Mathematical Proofs: A Transition to Advanced Mathematics (Gary Chartrand, Albert D. Polimeni, Ping Zhang): 0장 5개, 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개, 13장 5개, 14장 5개, 15장 5개, 16장 5개, 17장 5개, 18장 5개, 19장 5개
- `hammack` Book of Proof (Richard Hammack): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개, 13장 5개, 14장 5개
- `houston` How to Think Like a Mathematician: A Companion to Undergraduate Mathematics (Kevin Houston): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개, 13장 5개, 14장 5개, 15장 5개, 16장 5개, 17장 5개, 18장 5개, 19장 5개, 20장 5개, 21장 5개, 22장 5개, 23장 5개, 24장 5개, 25장 5개, 26장 5개, 27장 5개, 28장 5개, 29장 5개, 30장 5개, 31장 5개, 32장 5개, 33장 5개, 34장 5개, 35장 5개
- `polya` How to Solve It: A New Aspect of Mathematical Method (George Pólya): I장 5개, II장 5개, III장 5개, IV장 5개
- `solow` How to Read and Do Proofs: An Introduction to Mathematical Thought Processes (Daniel Solow): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개, 13장 5개, 14장 5개, 15장 5개, 16장 5개, 17장 5개, 18장 5개
- `velleman` How to Prove It: A Structured Approach (Daniel J. Velleman): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개

### 이산수학 (`discrete`) — 76장 중 문제 없음 0, 전투 불가 0, 5~8개 76
- `bona` A Walk Through Combinatorics: An Introduction to Enumeration and Graph Theory (Miklós Bóna): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개, 13장 5개, 14장 5개, 15장 5개, 16장 5개, 17장 5개, 18장 5개, 19장 5개, 20장 5개
- `concrete` Concrete Mathematics: A Foundation for Computer Science (Ronald L. Graham, Donald E. Knuth, Oren Patashnik): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개
- `epp` Discrete Mathematics with Applications (Susanna S. Epp): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개
- `levin` Discrete Mathematics: An Open Introduction (Oscar Levin): 0장 5개, 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개
- `lpv` Discrete Mathematics: Elementary and Beyond (László Lovász, József Pelikán, Katalin Vesztergombi): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개, 13장 5개, 14장 5개, 15장 5개
- `rosen` Discrete Mathematics and Its Applications (Kenneth H. Rosen): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개, 13장 5개

### 상미분방정식 (`ode`) — 61장 중 문제 없음 0, 전투 불가 0, 5~8개 61
- `boyce` Elementary Differential Equations and Boundary Value Problems (William E. Boyce, Richard C. DiPrima): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개
- `hsd` Differential Equations, Dynamical Systems, and an Introduction to Chaos (Morris W. Hirsch, Stephen Smale, Robert L. Devaney): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개, 13장 5개, 14장 5개, 15장 5개, 16장 5개, 17장 5개
- `strogatz` Nonlinear Dynamics and Chaos: With Applications to Physics, Biology, Chemistry, and Engineering (Steven H. Strogatz): 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개, 13장 5개
- `tenenbaum` Ordinary Differential Equations: An Elementary Textbook for Students of Mathematics, Engineering, and the Sciences (Morris Tenenbaum, Harry Pollard): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개
- `zill` A First Course in Differential Equations with Modeling Applications (Dennis G. Zill): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개

### 확률·통계 입문 (`prob-intro`) — 71장 중 문제 없음 0, 전투 불가 0, 5~8개 71
- `blitzstein` Introduction to Probability (Joseph K. Blitzstein, Jessica Hwang): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개, 13장 5개
- `degroot` Probability and Statistics (Morris H. DeGroot, Mark J. Schervish): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개
- `grinstead` Introduction to Probability (Charles M. Grinstead, J. Laurie Snell): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개
- `ross` A First Course in Probability (Sheldon Ross): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개
- `wasserman` All of Statistics: A Concise Course in Statistical Inference (Larry Wasserman): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 10장 5개, 11장 5개, 12장 5개, 13장 5개, 14장 5개, 15장 5개, 16장 5개, 17장 5개, 18장 5개, 19장 5개, 20장 5개, 21장 5개, 22장 5개, 23장 5개, 24장 5개

### 교양 선형대수 (`intro-linear`) — 31장 중 문제 없음 12, 전투 불가 0, 5~8개 0
- `leon` Linear Algebra with Applications (Leon): 1장 0개, 7장 0개
- `anton` Contemporary Linear Algebra (Anton, Busby): 1장 0개, 2장 0개, 3장 0개, 5장 0개, 7장 0개
- `elementary` Elementary Linear Algebra (Spence, Insel, Friedberg): 1장 0개
- `strang-laa` Linear Algebra and Its Applications (Gilbert Strang): 1장 0개, 6장 0개, 7장 0개, 8장 0개

## 2. 보스를 잡으면 열리는 분야

### 기초 해석학 (`basic-analysis`) — 110장 중 문제 없음 30, 전투 불가 0, 5~8개 14
- `wade` An Introduction to Analysis (Wade): 8장 0개, 9장 0개, 13장 0개
- `pma` Principles of Mathematical Analysis (Rudin): 2장 0개, 8장 0개, 10장 0개
- `kim` 해석개론 (김성기, 김도한, 계승혁): 2장 0개, 7장 0개, 8장 0개
- `apostol` Mathematical Analysis (Apostol): 3장 0개, 6장 0개, 13장 0개, 15장 0개, 16장 0개
- `abbott` Understanding Analysis (Stephen Abbott): 3장 0개, 8장 0개
- `pugh` Real Mathematical Analysis (Charles C. Pugh): 1장 5개, 2장 5개, 3장 5개, 5장 5개, 6장 5개
- `spivak-com` Calculus on Manifolds: A Modern Approach to Classical Theorems of Advanced Calculus (Michael Spivak): 1장 0개, 5장 8개
- `tao-a1` Analysis I (Terence Tao): 2장 0개, 4장 0개, 8장 0개
- `bartle-sherbert` Introduction to Real Analysis (Robert G. Bartle, Donald R. Sherbert): 4장 0개, 10장 0개, 11장 0개
- `zorich1` Mathematical Analysis I (Vladimir A. Zorich): 1장 5개, 2장 5개, 3장 5개, 4장 5개, 5장 5개, 6장 5개, 8장 5개
- `zorich2` Mathematical Analysis II (Vladimir A. Zorich): 9장 0개, 12장 8개, 13장 0개, 14장 0개, 15장 0개, 16장 0개, 17장 0개, 19장 0개

### 점집합 위상수학 (`point-set`) — 71장 중 문제 없음 0, 전투 불가 0, 5~8개 13
- `munkres` Topology (Munkres): 1장 5개, 10장 5개, 12장 5개
- `hy` Topology (Hocking, Young): 5장 5개
- `kelley` General Topology (John L. Kelley): 0장 5개
- `armstrong` Basic Topology (M. A. Armstrong): 6장 5개, 7장 5개
- `crossley` Essential Topology (Martin D. Crossley): 6장 8개, 7장 5개, 8장 8개, 9장 6개, 10장 6개
- `mendelson` Introduction to Topology (Bert Mendelson): 1장 5개

### 조합론 (`combinatorics`) — 119장 중 문제 없음 0, 전투 불가 0, 5~8개 81
- `alon-spencer` The Probabilistic Method (Noga Alon, Joel H. Spencer): 3장 5개, 4장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 11장 5개, 12장 5개, 13장 5개, 14장 5개, 15장 5개, 16장 5개, 17장 5개
- `bollobas-mgt` Modern Graph Theory (Béla Bollobás): I장 5개, II장 5개, III장 5개, VI장 5개, IX장 5개, X장 5개
- `bondy-murty` Graph Theory (J. A. Bondy, U. S. R. Murty): 2장 5개, 3장 5개, 5장 5개, 6장 5개, 7장 5개, 8장 5개, 9장 5개, 11장 5개, 12장 5개, 15장 5개, 16장 5개, 17장 5개, 18장 5개, 19장 5개, 20장 5개, 21장 5개
- `diestel-graph` Graph Theory (Reinhard Diestel): 2장 5개, 3장 5개, 6장 5개, 8장 5개, 9장 5개, 10장 5개, 12장 5개
- `flajolet-sedgewick` Analytic Combinatorics (Philippe Flajolet, Robert Sedgewick): II장 5개, III장 5개, IV장 5개, V장 5개, VI장 5개, VII장 5개, VIII장 5개, IX장 5개
- `vanlint-wilson` A Course in Combinatorics (J. H. van Lint, R. M. Wilson): 3장 5개, 5장 5개, 7장 5개, 8장 5개, 9장 5개, 11장 5개, 12장 5개, 15장 5개, 16장 5개, 17장 5개, 18장 5개, 19장 5개, 20장 5개, 21장 5개, 22장 5개, 25장 5개, 26장 5개, 27장 5개, 28장 5개, 29장 5개, 30장 5개, 32장 5개, 34장 5개, 35장 5개, 36장 5개, 38장 5개
- `west-graph` Introduction to Graph Theory (Douglas B. West): 3장 5개, 4장 5개, 7장 5개, 8장 5개

### 미분기하 (`diff-geom`) — 136장 중 문제 없음 0, 전투 불가 0, 5~8개 51
- `pressley` Elementary Differential Geometry (Pressley): 4장 5개, 5장 5개, 10장 5개
- `oneill` Elementary Differential Geometry (O'Neill): 7장 8개
- `carmo` Differential Forms and Applications (do Carmo): 3장 8개, 5장 6개
- `lee-riem` Riemannian Manifolds: An Introduction to Curvature (Lee): 1장 5개, 3장 5개, 6장 5개, 7장 5개, 8장 5개
- `docarmo-cs` Differential Geometry of Curves and Surfaces (do Carmo): 2장 5개, 4장 8개
- `spivak` A Comprehensive Introduction to Differential Geometry, Vol. 1 (Spivak): 1장 8개, 2장 8개, 9장 5개
- `jost` Riemannian Geometry and Geometric Analysis (Jost): 1장 8개, 2장 8개, 3장 6개, 6장 8개
- `carmo-rg` Riemannian Geometry (Manfredo P. do Carmo (trans. Francis Flaherty)): 0장 8개, 1장 8개, 4장 8개, 5장 6개, 6장 6개, 7장 8개, 8장 6개
- `petersen` Riemannian Geometry (Peter Petersen): 1장 8개, 2장 8개, 3장 8개, 5장 8개
- `chavel` Riemannian Geometry: A Modern Introduction (Isaac Chavel): I장 8개, II장 8개, III장 8개, IV장 8개, V장 8개
- `cheeger-ebin` Comparison Theorems in Riemannian Geometry (Jeff Cheeger, David G. Ebin): 1장 8개, 4장 8개, 5장 8개
- `gallot` Riemannian Geometry (Sylvestre Gallot, Dominique Hulin, Jacques Lafontaine): 1장 8개, 2장 8개, 3장 8개, 5장 6개
- `kn1` Foundations of Differential Geometry, Volume I (Shoshichi Kobayashi, Katsumi Nomizu): I장 8개, IV장 5개, V장 5개
- `kn2` Foundations of Differential Geometry, Volume II (Shoshichi Kobayashi, Katsumi Nomizu): VII장 5개
- `morita` Geometry of Differential Forms (Shigeyuki Morita): 1장 8개, 3장 8개, 4장 6개, 6장 6개

### 대수학 일반 (`general-algebra`) — 144장 중 문제 없음 0, 전투 불가 0, 5~8개 29
- `fraleigh` A First Course in Abstract Algebra (Fraleigh): 0장 5개, 11장 6개, 35장 6개, 38장 6개, 39장 6개, 40장 6개, 50장 6개, 51장 6개, 55장 6개
- `df` Abstract Algebra (Dummit, Foote): 0장 6개, 5장 6개, 11장 6개, 16장 6개, 18장 6개, 19장 6개
- `hunger` Algebra (Hungerford): 0장 6개, 7장 6개, 10장 6개
- `lang` Algebra (Lang): 13장 6개, 16장 6개, 17장 6개, 18장 6개
- `rotman-ama` Advanced Modern Algebra (Rotman): 7장 8개, 8장 6개
- `grillet` Abstract Algebra (Grillet): IX장 6개, XVI장 6개
- `aluffi` Algebra: Chapter 0 (Paolo Aluffi): I장 6개, VI장 6개, VIII장 6개

## 3. 그다음에 열리는 분야

### 복소해석 (`complex`) — 153장 중 문제 없음 21, 전투 불가 0, 5~8개 19
- `conway` Functions of One Complex Variable I (Conway): 2장 0개
- `stein-c` Complex Analysis (Stein, Shakarchi): 1장 0개
- `cartan-af` Elementary Theory of Analytic Functions of One or Several Complex Variables (Cartan): VII장 0개
- `lang-ca` Complex Analysis (Serge Lang): 14장 0개, 16장 0개
- `remmert` Theory of Complex Functions (Reinhold Remmert (trans. Robert B. Burckel)): 0장 5개, 1장 8개, 2장 8개, 4장 5개, 6장 8개, 7장 8개, 8장 0개, 9장 0개, 10장 6개, 12장 6개, 13장 6개
- `brown-churchill` Complex Variables and Applications (James Ward Brown, Ruel V. Churchill): 1장 0개, 3장 0개, 10장 0개
- `gamelin` Complex Analysis (Theodore W. Gamelin): I장 0개, VIII장 0개, XII장 0개, XIV장 0개, XVI장 0개
- `marshall` Complex Analysis (Donald E. Marshall): 1장 0개
- `narasimhan` Complex Analysis in One Variable (Raghavan Narasimhan, Yves Nievergelt): 10장 0개, 11장 0개
- `needham` Visual Complex Analysis (Tristan Needham): 1장 5개, 3장 8개, 4장 8개, 7장 8개, 8장 8개, 9장 8개
- `simon-bca` Basic Complex Analysis: A Comprehensive Course in Analysis, Part 2A (Barry Simon): 1장 0개, 2장 8개, 3장 8개, 5장 0개, 7장 8개, 10장 6개, 11장 0개

### 측도론·실해석 (`measure`) — 131장 중 문제 없음 31, 전투 불가 0, 5~8개 0
- `bartle` The Elements of Integration and Lebesgue Measure (Bartle): 1장 0개, 13장 0개
- `folland` Real Analysis: Modern Techniques and Their Applications (Folland): 0장 0개, 4장 0개
- `rca` Real and Complex Analysis (Rudin): 0장 0개, 10장 0개, 11장 0개, 12장 0개, 13장 0개, 14장 0개, 15장 0개, 16장 0개, 17장 0개, 18장 0개, 19장 0개, 20장 0개
- `royden` Real Analysis (Royden, Fitzpatrick): 0장 0개, 11장 0개, 12장 0개, 15장 0개, 16장 0개
- `bress` A Radical Approach to Lebesgue’s Theory of Integration (Bressoud): 1장 0개, 3장 0개, 5장 0개
- `stein-r` Real Analysis (Stein, Shakarchi): 3장 0개
- `axler-mira` Measure, Integration & Real Analysis (Sheldon Axler): 12장 0개
- `tao-mt` An Introduction to Measure Theory (Terence Tao): 1.1장 0개, 1.6장 0개, 2.1장 0개
- `bogachev` Measure Theory (Vols. I–II) (Vladimir I. Bogachev): 6장 0개
- `cohn-measure` Measure Theory (Donald L. Cohn): 6장 0개

### 대수적 위상수학 (`alg-top`) — 171장 중 문제 없음 8, 전투 불가 0, 5~8개 27
- `lee-top` Introduction to Topological Manifolds (Lee): 1장 0개, 9장 0개
- `rotman` An Introduction to Algebraic Topology (Rotman): 0장 0개, 1장 0개
- `massey` A Basic Course in Algebraic Topology (Massey): VI장 0개
- `botttu` Differential Forms in Algebraic Topology (Raoul Bott, Loring W. Tu): I장 8개
- `bredon` Topology and Geometry (Glen E. Bredon): II장 8개
- `dk` Lecture Notes in Algebraic Topology (James F. Davis, Paul Kirk): 1장 6개, 3장 6개, 4장 8개, 6장 8개, 7장 6개, 9장 8개
- `fomenko-fuchs` Homotopical Topology (Anatoly Fomenko, Dmitry Fuchs): 1장 8개, 2장 6개, 3장 8개, 5장 0개, 6장 8개
- `mccleary` A User's Guide to Spectral Sequences (John McCleary): 1장 8개, 2장 8개, 3장 8개, 5장 8개, 6장 8개
- `switzer` Algebraic Topology – Homotopy and Homology (Robert M. Switzer): 0장 0개, 2장 8개, 3장 8개, 4장 8개, 5장 8개, 6장 8개, 11장 8개, 13장 6개, 14장 6개, 15장 8개, 16장 6개, 19장 0개

### 가환대수 (`commutative`) — 116장 중 문제 없음 22, 전투 불가 0, 5~8개 10
- `am` Introduction to Commutative Algebra (Atiyah, Macdonald): 4장 8개, 9장 8개
- `reid` Undergraduate Commutative Algebra (Reid): 0장 0개, 1장 0개, 2장 0개, 7장 8개, 8장 8개, 9장 0개
- `bh` Cohen-Macaulay Rings (Winfried Bruns, Jürgen Herzog): 1장 8개, 2장 8개, 10장 0개
- `eisenbud` Commutative Algebra with a View Toward Algebraic Geometry (David Eisenbud): 0장 0개, 1장 0개
- `matsumura` Commutative Ring Theory (Hideyuki Matsumura (trans. Miles Reid)): 1장 0개, 2장 0개, 10장 0개
- `altman-kleiman` A Term of Commutative Algebra (Allen Altman, Steven Kleiman): 1장 0개, 2장 0개, 3장 0개, 4장 0개, 10장 0개, 18장 8개, 23장 8개, 24장 8개
- `bosch` Algebraic Geometry and Commutative Algebra (Siegfried Bosch): 1장 0개, 7장 0개
- `sharp` Steps in Commutative Algebra (R. Y. Sharp): 1장 0개, 4장 8개, 6장 0개, 9장 0개, 12장 0개, 16장 0개

## 4. 준비 중인 분야 (아직 지도에서 열리지 않음)

### 대수기하 (`alg-geom`) — 147장 중 문제 없음 91, 전투 불가 0, 5~8개 22
- `hartshorne` Algebraic Geometry (Robin Hartshorne): 1/5장 부족
- `reid-uag` Undergraduate Algebraic Geometry (Miles Reid): 7/8장 부족
- `shaf` Basic Algebraic Geometry 1: Varieties in Projective Space (Igor R. Shafarevich (trans. Miles Reid)): 4/4장 부족
- `clo` Ideals, Varieties, and Algorithms (David A. Cox, John Little, Donal O'Shea): 8/10장 부족
- `fulton-curves` Algebraic Curves: An Introduction to Algebraic Geometry (William Fulton): 3/8장 부족
- `gortz-wedhorn` Algebraic Geometry I: Schemes (Ulrich Görtz, Torsten Wedhorn): 12/16장 부족
- `griffiths-harris` Principles of Algebraic Geometry (Phillip Griffiths, Joseph Harris): 7/7장 부족
- `harris-ag` Algebraic Geometry: A First Course (Joe Harris): 18/22장 부족
- `liu` Algebraic Geometry and Arithmetic Curves (Qing Liu (tr. Reinie Erné)): 9/10장 부족
- `mumford-red` The Red Book of Varieties and Schemes (David Mumford): 24/28장 부족
- `vakil` The Rising Sea: Foundations of Algebraic Geometry (Ravi Vakil): 20/29장 부족

### 대수군 (`alg-groups`) — 60장 중 문제 없음 50, 전투 불가 0, 5~8개 6
- `springer-lag` Linear Algebraic Groups (Springer): 16/17장 부족
- `borel` Linear Algebraic Groups (Armand Borel): 5/6장 부족
- `humph-lag` Linear Algebraic Groups (James E. Humphreys): 11/12장 부족
- `milne-ag` Algebraic Groups: The Theory of Group Schemes of Finite Type over a Field (J. S. Milne): 24/25장 부족

### 대수적 정수론 (`alg-nt`) — 130장 중 문제 없음 102, 전투 불가 0, 5~8개 19
- `ash` A Course in Algebraic Number Theory (Ash): 8/9장 부족
- `lorenzini` An Invitation to Arithmetic Geometry (Lorenzini): 8/11장 부족
- `marcus` Number Fields (Marcus): 8/8장 부족
- `ft` Algebraic Number Theory (A. Fröhlich, M. J. Taylor): 8/8장 부족
- `neukirch` Algebraic Number Theory (Jürgen Neukirch): 7/7장 부족
- `serre-lf` Local Fields (Jean-Pierre Serre (trans. Marvin Jay Greenberg)): 15/15장 부족
- `washington` Introduction to Cyclotomic Fields (Lawrence C. Washington): 16/16장 부족
- `childress` Class Field Theory (Nancy Childress): 7/7장 부족
- `gouvea` p-adic Numbers: An Introduction (Fernando Q. Gouvêa): 6/8장 부족
- `koblitz-padic` p-adic Numbers, p-adic Analysis, and Zeta-Functions (Neal Koblitz): 4/5장 부족
- `lang-ant` Algebraic Number Theory (Serge Lang): 16/17장 부족
- `milne-cft` Class Field Theory (J. S. Milne): 8/8장 부족
- `silverman-aec` The Arithmetic of Elliptic Curves (Joseph H. Silverman): 10/11장 부족

### 해석적 정수론 (`analytic-nt`) — 117장 중 문제 없음 98, 전투 불가 0, 5~8개 0
- `davenport-mnt` Multiplicative Number Theory (Harold Davenport (3판 개정 Hugh L. Montgomery)): 27/29장 부족
- `iwaniec-kowalski` Analytic Number Theory (Henryk Iwaniec, Emmanuel Kowalski): 22/26장 부족
- `montgomery-vaughan` Multiplicative Number Theory I: Classical Theory (Hugh L. Montgomery, Robert C. Vaughan): 10/15장 부족
- `titchmarsh-zeta` The Theory of the Riemann Zeta-Function (E. C. Titchmarsh (2판 개정 D. R. Heath-Brown)): 13/15장 부족
- `murty-pant` Problems in Analytic Number Theory (M. Ram Murty): 7/9장 부족
- `tenenbaum-ianp` Introduction to Analytic and Probabilistic Number Theory (Gérald Tenenbaum): 19/23장 부족

### 범주론 (`category`) — 154장 중 문제 없음 111, 전투 불가 0, 5~8개 8
- `lein` Basic Category Theory (Leinster): 3/6장 부족
- `bor1` Handbook of Categorical Algebra 1: Basic Category Theory (Borceux): 5/8장 부족
- `bor2` Handbook of Categorical Algebra 2: Categories and Structures (Borceux): 7/8장 부족
- `bor3` Handbook of Categorical Algebra 3: Categories of Sheaves (Borceux): 8/9장 부족
- `maclane` Categories for the Working Mathematician (Mac Lane): 8/12장 부족
- `adamek` Abstract and Concrete Categories: The Joy of Cats (Adámek, Herrlich, Strecker): 7/8장 부족
- `berrick` Categories and Modules with K-Theory in View (Berrick, Keating): 5/7장 부족
- `awodey` Category Theory (Awodey): 6/10장 부족
- `mitchell` Theory of Categories (Barry Mitchell): 9/10장 부족
- `riehl` Category Theory in Context (Emily Riehl): 2/6장 부족
- `simmons` An Introduction to Category Theory (Harold Simmons): 3/6장 부족
- `barr-wells` Toposes, Triples and Theories (Michael Barr, Charles Wells): 8/9장 부족
- `fong-spivak` An Invitation to Applied Category Theory: Seven Sketches in Compositionality (Brendan Fong, David I. Spivak): 7/7장 부족
- `kashiwara-schapira` Categories and Sheaves (Masaki Kashiwara, Pierre Schapira): 17/19장 부족
- `maclane-moerdijk` Sheaves in Geometry and Logic: A First Introduction to Topos Theory (Saunders Mac Lane, Ieke Moerdijk): 10/11장 부족
- `riehl-cht` Categorical Homotopy Theory (Emily Riehl): 14/18장 부족

### 고전해석·상미분방정식 (`classical-ode`) — 120장 중 문제 없음 90, 전투 불가 0, 5~8개 7
- `aar-special` Special Functions (George E. Andrews, Richard Askey, Ranjan Roy): 11/12장 부족
- `arnold-ode` Ordinary Differential Equations (Vladimir I. Arnold (tr. Roger Cooke)): 5/5장 부족
- `bender-orszag` Advanced Mathematical Methods for Scientists and Engineers I: Asymptotic Methods and Perturbation Theory (Carl M. Bender, Steven A. Orszag): 10/11장 부족
- `coddington-levinson` Theory of Ordinary Differential Equations (Earl A. Coddington, Norman Levinson): 13/17장 부족
- `hartman-ode` Ordinary Differential Equations (Philip Hartman): 7/14장 부족
- `olver-asym` Asymptotics and Special Functions (Frank W. J. Olver): 14/14장 부족
- `teschl-ode` Ordinary Differential Equations and Dynamical Systems (Gerald Teschl): 9/13장 부족
- `whittaker-watson` A Course of Modern Analysis (E. T. Whittaker, G. N. Watson): 21/23장 부족
- `hale-ode` Ordinary Differential Equations (Jack K. Hale): 7/11장 부족

### 미분위상수학 (`diff-top`) — 83장 중 문제 없음 36, 전투 불가 0, 5~8개 22
- `lee-smooth` Introduction to Smooth Manifolds (Lee): 14/22장 부족
- `marg` Differential Topology (Margalef-Roig, Domínguez): 11/11장 부족
- `gp` Differential Topology (Guillemin, Pollack): 4/4장 부족
- `hirsch` Differential Topology (Morris W. Hirsch): 5/9장 부족
- `milnor-mt` Morse Theory (John Milnor (based on lecture notes by M. Spivak and R. Wells)): 3/4장 부족
- `milnor-tdv` Topology from the Differentiable Viewpoint (John W. Milnor): 4/7장 부족
- `ms` Characteristic Classes (John W. Milnor, James D. Stasheff): 11/20장 부족
- `warner` Foundations of Differentiable Manifolds and Lie Groups (Frank W. Warner): 6/6장 부족

### 동역학계 (`dynamical`) — 115장 중 문제 없음 102, 전투 불가 0, 5~8개 0
- `brin-stuck` Introduction to Dynamical Systems (Michael Brin, Garrett Stuck): 6/9장 부족
- `devaney-chaos` An Introduction to Chaotic Dynamical Systems (Robert L. Devaney): 35/37장 부족
- `einsiedler-ward` Ergodic Theory with a View towards Number Theory (Manfred Einsiedler, Thomas Ward): 10/11장 부족
- `guckenheimer-holmes` Nonlinear Oscillations, Dynamical Systems, and Bifurcations of Vector Fields (John Guckenheimer, Philip Holmes): 5/7장 부족
- `katok-hasselblatt` Introduction to the Modern Theory of Dynamical Systems (Anatole Katok, Boris Hasselblatt): 20/21장 부족
- `milnor-dyn` Dynamics in One Complex Variable (John Milnor): 18/19장 부족
- `walters-ergodic` An Introduction to Ergodic Theory (Peter Walters): 8/11장 부족

### 초등 정수론 (`elem-nt`) — 99장 중 문제 없음 76, 전투 불가 0, 5~8개 15
- `burton` Elementary Number Theory (Burton): 14/16장 부족
- `niven` An Introduction to the Theory of Numbers (Niven, Zuckerman, Montgomery): 9/11장 부족
- `apostol-ant` Introduction to Analytic Number Theory (Tom M. Apostol): 12/14장 부족
- `hw` An Introduction to the Theory of Numbers (G. H. Hardy, E. M. Wright (rev. D. R. Heath-Brown, J. H. Silverman)): 25/25장 부족
- `ireland` A Classical Introduction to Modern Number Theory (Kenneth Ireland, Michael Rosen): 19/20장 부족
- `serre-ca` A Course in Arithmetic (Jean-Pierre Serre): 6/7장 부족
- `silverman-tate` Rational Points on Elliptic Curves (Joseph H. Silverman, John T. Tate): 6/6장 부족

### 체론 (`fields`) — 30장 중 문제 없음 6, 전투 불가 0, 5~8개 3
- `roman-ft` Field Theory (Roman): 6/16장 부족
- `milne-ft` Fields and Galois Theory (J. S. Milne): 2/9장 부족
- `morandi` Field and Galois Theory (Patrick Morandi): 1/5장 부족

### 유한군론 (`finite-groups`) — 51장 중 문제 없음 37, 전투 불가 0, 5~8개 3
- `isaacs-fgt` Finite Group Theory (Isaacs): 6/10장 부족
- `aschbacher` Finite Group Theory (Michael Aschbacher): 13/16장 부족
- `kurzweil` The Theory of Finite Groups: An Introduction (Hans Kurzweil, Bernd Stellmacher): 9/12장 부족
- `wilson-fsg` The Finite Simple Groups (Robert A. Wilson): 4/4장 부족
- `dixon-mortimer` Permutation Groups (John D. Dixon, Brian Mortimer): 8/9장 부족

### 푸리에·조화해석 (`fourier`) — 52장 중 문제 없음 17, 전투 불가 0, 5~8개 6
- `stein-h` Harmonic Analysis (Stein): 9/13장 부족
- `katz` An Introduction to Harmonic Analysis (Katznelson): 4/8장 부족
- `duo` Fourier Analysis (Javier Duoandikoetxea (trans. David Cruz-Uribe)): 4/9장 부족
- `grafakos` Classical Fourier Analysis (Loukas Grafakos): 1/7장 부족
- `ss-fourier` Fourier Analysis: An Introduction (Elias M. Stein, Rami Shakarchi): 2/8장 부족
- `stein-weiss` Introduction to Fourier Analysis on Euclidean Spaces (Elias M. Stein, Guido Weiss): 3/7장 부족

### 함수해석 (`functional`) — 117장 중 문제 없음 74, 전투 불가 0, 5~8개 8
- `brezis` Functional Analysis, Sobolev Spaces and Partial Differential Equations (Haim Brezis): 4/11장 부족
- `conway-fa` A Course in Functional Analysis (John B. Conway): 6/11장 부족
- `kreyszig-fa` Introductory Functional Analysis with Applications (Erwin Kreyszig): 7/11장 부족
- `lax-fa` Functional Analysis (Peter D. Lax): 30/38장 부족
- `maccluer` Elementary Functional Analysis (Barbara D. MacCluer): 4/6장 부족
- `megginson` An Introduction to Banach Space Theory (Robert E. Megginson): 4/5장 부족
- `rudin-fa` Functional Analysis (Walter Rudin): 10/13장 부족
- `schaefer` Topological Vector Spaces (Helmut H. Schaefer, Manfred P. Wolff): 6/7장 부족
- `yosida` Functional Analysis (Kôsaku Yosida): 11/15장 부족

### 수학 일반 (`general-math`) — 55장 중 문제 없음 45, 전투 불가 0, 5~8개 10
- `courant-robbins` What Is Mathematics? An Elementary Approach to Ideas and Methods (Richard Courant, Herbert Robbins (2판 개정 Ian Stewart)): 9/9장 부족
- `hilbert-cohnvossen` Geometry and the Imagination (David Hilbert, Stephan Cohn-Vossen (tr. P. Neményi)): 6/6장 부족
- `stillwell-elements` Elements of Mathematics: From Euclid to Gödel (John Stillwell): 10/10장 부족
- `engel-pss` Problem-Solving Strategies (Arthur Engel): 14/14장 부족
- `gowers-pcm` The Princeton Companion to Mathematics (Timothy Gowers (ed.), June Barrow-Green, Imre Leader (assoc. eds.)): 8/8장 부족
- `zeitz-acps` The Art and Craft of Problem Solving (Paul Zeitz): 8/8장 부족

### 기하적 위상수학 (`geom-top`) — 83장 중 문제 없음 52, 전투 불가 0, 5~8개 10
- `benedetti-petronio` Lectures on Hyperbolic Geometry (Riccardo Benedetti, Carlo Petronio): 6/6장 부족
- `gompf-stipsicz` 4-Manifolds and Kirby Calculus (Robert E. Gompf, András I. Stipsicz): 10/11장 부족
- `hempel-3m` 3-Manifolds (John Hempel): 13/15장 부족
- `lickorish-kt` An Introduction to Knot Theory (W. B. Raymond Lickorish): 4/16장 부족
- `ratcliffe-fhm` Foundations of Hyperbolic Manifolds (John G. Ratcliffe): 13/13장 부족
- `rolfsen-kl` Knots and Links (Dale Rolfsen): 5/11장 부족
- `rourke-sanderson` Introduction to Piecewise-Linear Topology (Colin P. Rourke, Brian J. Sanderson): 7/7장 부족
- `thurston-3dgt` Three-Dimensional Geometry and Topology, Volume 1 (William P. Thurston (ed. Silvio Levy)): 4/4장 부족

### 군론 일반 (`group-theory`) — 60장 중 문제 없음 44, 전투 불가 0, 5~8개 1
- `loh` Geometric Group Theory: An Introduction (Clara Löh): 5/8장 부족
- `lyndon` Combinatorial Group Theory (Roger C. Lyndon, Paul E. Schupp): 3/5장 부족
- `robinson` A Course in the Theory of Groups (Derek J. S. Robinson): 11/15장 부족
- `rotman-gt` An Introduction to the Theory of Groups (Joseph J. Rotman): 9/12장 부족
- `clay-margalit` Office Hours with a Geometric Group Theorist (Matt Clay, Dan Margalit (eds.)): 16/18장 부족
- `serre-trees` Trees (Jean-Pierre Serre (tr. John Stillwell)): 1/2장 부족

### 수학사·개관 (`history`) — 94장 중 문제 없음 89, 전투 불가 0, 5~8개 5
- `katz-history` A History of Mathematics: An Introduction (Victor J. Katz): 18/18장 부족
- `kline-mt` Mathematical Thought from Ancient to Modern Times (Morris Kline): 51/51장 부족
- `stillwell-history` Mathematics and Its History (John Stillwell): 25/25장 부족

### 호몰로지 대수 (`homological`) — 74장 중 문제 없음 40, 전투 불가 0, 5~8개 3
- `weibel` An Introduction to Homological Algebra (Weibel): 2/10장 부족
- `rotman-ha` An Introduction to Homological Algebra (Rotman): 6/10장 부족
- `vermani` An Elementary Approach to Homological Algebra (Vermani): 4/12장 부족
- `gm` Methods of Homological Algebra (Sergei I. Gelfand, Yuri I. Manin): 4/5장 부족
- `hs` A Course in Homological Algebra (Peter J. Hilton, Urs Stammbach): 6/10장 부족
- `brown-coh` Cohomology of Groups (Kenneth S. Brown): 10/10장 부족
- `cartan-eilenberg` Homological Algebra (Henri Cartan, Samuel Eilenberg): 11/17장 부족

### 정보이론 (`info-theory`) — 138장 중 문제 없음 122, 전투 불가 16, 5~8개 0
- `cover-thomas` Elements of Information Theory (Thomas M. Cover, Joy A. Thomas): 17/17장 부족
- `csiszar-korner` Information Theory: Coding Theorems for Discrete Memoryless Systems (Imre Csiszár, János Körner): 17/17장 부족
- `mackay-itila` Information Theory, Inference, and Learning Algorithms (David J. C. MacKay): 50/50장 부족
- `polyanskiy-wu` Information Theory: From Coding to Learning (Yury Polyanskiy, Yihong Wu): 33/33장 부족
- `yeung-itnc` Information Theory and Network Coding (Raymond W. Yeung): 21/21장 부족

### 대수적 K이론 (`k-theory`) — 65장 중 문제 없음 37, 전투 불가 0, 5~8개 17
- `swan` Algebraic K-Theory (Swan): 13/19장 부족
- `kbook` The K-book: An Introduction to Algebraic K-theory (Charles A. Weibel): 6/6장 부족
- `rosenberg` Algebraic K-Theory and Its Applications (Jonathan Rosenberg): 5/6장 부족
- `hatcher-vbkt` Vector Bundles and K-Theory (Allen Hatcher): 1/4장 부족
- `karoubi` K-Theory: An Introduction (Max Karoubi): 5/5장 부족
- `milnor-k` Introduction to Algebraic K-Theory (John Milnor): 15/16장 부족
- `srinivas` Algebraic K-Theory (V. Srinivas): 9/9장 부족

### 선형대수 (`linear-algebra`) — 93장 중 문제 없음 40, 전투 불가 0, 5~8개 3
- `hoffman` Linear Algebra (Hoffman, Kunze): 1/10장 부족
- `insuk` 선형대수와 군 (이인석): 10/16장 부족
- `fried` Linear Algebra (Friedberg, Insel, Spence): 2/7장 부족
- `roman-ala` Advanced Linear Algebra (Roman): 13/19장 부족
- `golan` The Linear Algebra a Beginning Graduate Student Ought to Know (Golan): 9/19장 부족
- `axler-ladr` Linear Algebra Done Right (Sheldon Axler): 2/9장 부족
- `halmos-fdvs` Finite-Dimensional Vector Spaces (Paul R. Halmos): 1/4장 부족
- `horn-johnson` Matrix Analysis (Roger A. Horn, Charles R. Johnson): 5/9장 부족

### 수리논리 (`logic`) — 92장 중 문제 없음 71, 전투 불가 0, 5~8개 1
- `boolos-burgess-jeffrey` Computability and Logic (George S. Boolos, John P. Burgess, Richard C. Jeffrey): 21/27장 부족
- `chang-keisler` Model Theory (C. C. Chang, H. Jerome Keisler): 4/7장 부족
- `ebbinghaus-flum-thomas` Mathematical Logic (H.-D. Ebbinghaus, J. Flum, W. Thomas): 12/13장 부족
- `mendelson-logic` Introduction to Mathematical Logic (Elliott Mendelson): 3/5장 부족
- `shoenfield` Mathematical Logic (Joseph R. Shoenfield): 7/9장 부족
- `marker-mt` Model Theory: An Introduction (David Marker): 6/8장 부족
- `soare-res` Recursively Enumerable Sets and Degrees: A Study of Computable Functions and Computably Generated Sets (Robert I. Soare): 14/16장 부족
- `vandalen-ls` Logic and Structure (Dirk van Dalen): 5/7장 부족

### 수리물리 (`math-phys`) — 84장 중 문제 없음 71, 전투 불가 13, 5~8개 0
- `abraham-marsden` Foundations of Mechanics (Ralph Abraham, Jerrold E. Marsden): 10/10장 부족
- `arnold-mmcm` Mathematical Methods of Classical Mechanics (V. I. Arnold): 10/10장 부족
- `courant-hilbert-1` Methods of Mathematical Physics, Volume I (Richard Courant, David Hilbert): 7/7장 부족
- `frankel-gp` The Geometry of Physics: An Introduction (Theodore Frankel): 22/22장 부족
- `teschl-mmqm` Mathematical Methods in Quantum Mechanics: With Applications to Schrödinger Operators (Gerald Teschl): 13/13장 부족
- `nakahara-gtp` Geometry, Topology and Physics (Mikio Nakahara): 14/14장 부족
- `takhtajan-qm` Quantum Mechanics for Mathematicians (Leon A. Takhtajan): 8/8장 부족

### 거리기하 (`metric-geom`) — 85장 중 문제 없음 70, 전투 불가 0, 5~8개 0
- `bbi-metric` A Course in Metric Geometry (Dmitri Burago, Yuri Burago, Sergei Ivanov): 6/10장 부족
- `bridson-haefliger` Metric Spaces of Non-Positive Curvature (Martin R. Bridson, André Haefliger): 33/39장 부족
- `gromov-metric` Metric Structures for Riemannian and Non-Riemannian Spaces (Misha Gromov (부록 M. Katz, P. Pansu, S. Semmes)): 8/9장 부족
- `heinonen-metric` Lectures on Analysis on Metric Spaces (Juha Heinonen): 13/15장 부족
- `papadopoulos-metric` Metric Spaces, Convexity and Nonpositive Curvature (Athanase Papadopoulos): 10/12장 부족

### 모듈러 형식 (`modular`) — 30장 중 문제 없음 23, 전투 불가 0, 5~8개 2
- `ds` A First Course in Modular Forms (Diamond, Shurman): 8/9장 부족
- `wstein` Modular Forms, a Computational Approach (Stein): 7/10장 부족
- `koblitz` Introduction to Elliptic Curves and Modular Forms (Neal Koblitz): 3/4장 부족
- `miyake` Modular Forms (Toshitsune Miyake): 7/7장 부족

### 수치해석 (`numerical`) — 147장 중 문제 없음 112, 전투 불가 35, 5~8개 0
- `burden-faires` Numerical Analysis (Richard L. Burden, J. Douglas Faires): 12/12장 부족
- `golub-vanloan` Matrix Computations (Gene H. Golub, Charles F. Van Loan): 12/12장 부족
- `iserles` A First Course in the Numerical Analysis of Differential Equations (Arieh Iserles): 17/17장 부족
- `higham-asna` Accuracy and Stability of Numerical Algorithms (Nicholas J. Higham): 28/28장 부족
- `leveque-fdm` Finite Difference Methods for Ordinary and Partial Differential Equations: Steady-State and Time-Dependent Problems (Randall J. LeVeque): 11/11장 부족
- `quarteroni-sacco-saleri` Numerical Mathematics (Alfio Quarteroni, Riccardo Sacco, Fausto Saleri): 13/13장 부족
- `suli-mayers` An Introduction to Numerical Analysis (Endre Süli, David F. Mayers): 14/14장 부족
- `trefethen-bau` Numerical Linear Algebra (Lloyd N. Trefethen, David Bau III): 40/40장 부족

### 작용소 대수 (`operator-alg`) — 69장 중 문제 없음 45, 전투 불가 0, 5~8개 0
- `arveson-invitation` An Invitation to C*-Algebras (William Arveson): 3/4장 부족
- `blackadar-oa` Operator Algebras: Theory of C*-Algebras and von Neumann Algebras (Bruce Blackadar): 3/5장 부족
- `brown-ozawa` C*-Algebras and Finite-Dimensional Approximations (Nathanial P. Brown, Narutaka Ozawa): 16/17장 부족
- `conway-cot` A Course in Operator Theory (John B. Conway): 4/8장 부족
- `davidson-cstar` C*-Algebras by Example (Kenneth R. Davidson): 5/9장 부족
- `kadison-ringrose-1` Fundamentals of the Theory of Operator Algebras, Volume I: Elementary Theory (Richard V. Kadison, John R. Ringrose): 3/5장 부족
- `kadison-ringrose-2` Fundamentals of the Theory of Operator Algebras, Volume II: Advanced Theory (Richard V. Kadison, John R. Ringrose): 8/9장 부족
- `takesaki-toa1` Theory of Operator Algebras I (Masamichi Takesaki): 3/5장 부족

### 최적화·제어 (`optimization`) — 121장 중 문제 없음 100, 전투 불가 21, 5~8개 0
- `bertsekas-nlp` Nonlinear Programming (Dimitri P. Bertsekas): 6/6장 부족
- `bertsimas-tsitsiklis` Introduction to Linear Optimization (Dimitris Bertsimas, John N. Tsitsiklis): 12/12장 부족
- `boyd-cvx` Convex Optimization (Stephen Boyd, Lieven Vandenberghe): 11/11장 부족
- `liberzon-cvoc` Calculus of Variations and Optimal Control Theory: A Concise Introduction (Daniel Liberzon): 7/7장 부족
- `luenberger-ovsm` Optimization by Vector Space Methods (David G. Luenberger): 10/10장 부족
- `rockafellar-ca` Convex Analysis (R. Tyrrell Rockafellar): 39/39장 부족
- `sontag-mct` Mathematical Control Theory: Deterministic Finite Dimensional Systems (Eduardo D. Sontag): 10/10장 부족
- `nesterov-lco` Lectures on Convex Optimization (Yurii Nesterov): 7/7장 부족
- `nocedal-wright` Numerical Optimization (Jorge Nocedal, Stephen J. Wright): 19/19장 부족

### 편미분방정식 (`pde`) — 60장 중 문제 없음 25, 전투 불가 0, 5~8개 1
- `evans` Partial Differential Equations (Lawrence C. Evans): 2/11장 부족
- `folland-pde` Introduction to Partial Differential Equations (Gerald B. Folland): 2/9장 부족
- `gilbarg-trudinger` Elliptic Partial Differential Equations of Second Order (David Gilbarg, Neil S. Trudinger): 12/17장 부족
- `hormander-alpdo1` The Analysis of Linear Partial Differential Operators I: Distribution Theory and Fourier Analysis (Lars Hörmander): 6/9장 부족
- `john-pde` Partial Differential Equations (Fritz John): 3/8장 부족
- `taylor-pde1` Partial Differential Equations I: Basic Theory (Michael E. Taylor): 1/6장 부족

### 확률론 (`probability`) — 195장 중 문제 없음 118, 전투 불가 0, 5~8개 57
- `durrett` Probability: Theory and Examples (Rick Durrett): 8/9장 부족
- `williams` Probability with Martingales (David Williams): 18/19장 부족
- `billingsley` Probability and Measure (Patrick Billingsley): 3/7장 부족
- `feller2` An Introduction to Probability Theory and Its Applications, Volume II (William Feller): 19/19장 부족
- `grimmett-stirzaker` Probability and Random Processes (Geoffrey Grimmett, David Stirzaker): 13/13장 부족
- `kallenberg` Foundations of Modern Probability (Olav Kallenberg): 33/35장 부족
- `karatzas-shreve` Brownian Motion and Stochastic Calculus (Ioannis Karatzas, Steven E. Shreve): 6/6장 부족
- `klenke` Probability Theory: A Comprehensive Course (Achim Klenke): 22/26장 부족
- `legall` Brownian Motion, Martingales, and Stochastic Calculus (Jean-François Le Gall): 8/9장 부족
- `levin-peres` Markov Chains and Mixing Times (David A. Levin, Yuval Peres (with Elizabeth L. Wilmer)): 21/26장 부족
- `oksendal` Stochastic Differential Equations: An Introduction with Applications (Bernt Øksendal): 12/12장 부족
- `revuz-yor` Continuous Martingales and Brownian Motion (Daniel Revuz, Marc Yor): 12/14장 부족

### 양자대수 (`quantum-alg`) — 88장 중 문제 없음 77, 전투 불가 0, 5~8개 2
- `chari-pressley` A Guide to Quantum Groups (Vyjayanthi Chari, Andrew Pressley): 15/16장 부족
- `egno-tensor` Tensor Categories (Pavel Etingof, Shlomo Gelaki, Dmitri Nikshych, Victor Ostrik): 7/9장 부족
- `majid-qg` Foundations of Quantum Group Theory (Shahn Majid): 9/10장 부족
- `bakalov-kirillov` Lectures on Tensor Categories and Modular Functors (Bojko Bakalov, Alexander Kirillov Jr.): 6/7장 부족
- `jantzen-qg` Lectures on Quantum Groups (Jens Carsten Jantzen): 12/12장 부족
- `kassel-qg` Quantum Groups (Christian Kassel): 17/20장 부족
- `klimyk-schmudgen` Quantum Groups and Their Representations (Anatoli Klimyk, Konrad Schmüdgen): 13/14장 부족

### 콤팩트군 표현론 (`rep-compact`) — 70장 중 문제 없음 57, 전투 불가 0, 5~8개 13
- `sepanski` Compact Lie Groups (Sepanski): 7/7장 부족
- `btd` Representations of Compact Lie Groups (Theodor Bröcker, Tammo tom Dieck): 6/6장 부족
- `bump` Lie Groups (Daniel Bump): 48/48장 부족
- `simon-rep` Representations of Finite and Compact Groups (Barry Simon): 9/9장 부족

### 유한군 표현론 (`rep-finite`) — 129장 중 문제 없음 103, 전투 불가 0, 5~8개 23
- `steinberg` Representation Theory of Finite Groups: An Introductory Approach (Steinberg): 9/10장 부족
- `jl` Representations and Characters of Groups (James, Liebeck): 32/32장 부족
- `alperin` Local Representation Theory: Modular Representations as an Introduction to the Local Representation Theory of Finite Groups (J. L. Alperin): 24/24장 부족
- `isaacs-ct` Character Theory of Finite Groups (I. Martin Isaacs): 15/15장 부족
- `sagan` The Symmetric Group: Representations, Combinatorial Algorithms, and Symmetric Functions (Bruce E. Sagan): 5/5장 부족
- `serre-rep` Linear Representations of Finite Groups (Jean-Pierre Serre): 18/19장 부족
- `curtis-reiner` Representation Theory of Finite Groups and Associative Algebras (Charles W. Curtis, Irving Reiner): 12/12장 부족
- `webb` A Course in Finite Group Representation Theory (Peter Webb): 11/12장 부족

### 표현론 일반 (`rep-general`) — 141장 중 문제 없음 114, 전투 불가 0, 5~8개 12
- `humph-lie` Introduction to Lie Algebras and Representation Theory (Humphreys): 5/7장 부족
- `hall` Lie Groups, Lie Algebras, and Representations: An Elementary Introduction (Hall): 11/13장 부족
- `etingof` Introduction to Representation Theory (Pavel Etingof, Oleg Golberg, Sebastian Hensel, Tiankai Liu, Alex Schwendner, Dmitry Vaintrob, Elena Yudovina): 7/8장 부족
- `fh` Representation Theory: A First Course (William Fulton, Joe Harris): 24/26장 부족
- `kirillov` An Introduction to Lie Groups and Lie Algebras (Alexander Kirillov Jr.): 5/7장 부족
- `carter-lie` Lie Algebras of Finite and Affine Type (Roger Carter): 19/21장 부족
- `chriss-ginzburg` Representation Theory and Complex Geometry (Neil Chriss, Victor Ginzburg): 8/8장 부족
- `erdmann-wildon` Introduction to Lie Algebras (Karin Erdmann, Mark J. Wildon): 12/15장 부족
- `goodman-wallach` Symmetry, Representations, and Invariants (Roe Goodman, Nolan R. Wallach): 12/12장 부족
- `knapp-beyond` Lie Groups Beyond an Introduction (Anthony W. Knapp): 7/8장 부족
- `knapp-rtsg` Representation Theory of Semisimple Groups: An Overview Based on Examples (Anthony W. Knapp): 16/16장 부족

### 리만 곡면 (`riemann-surfaces`) — 85장 중 문제 없음 33, 전투 불가 0, 5~8개 31
- `varolin` Riemann Surfaces by Way of Complex Analytic Geometry (Varolin): 10/14장 부족
- `freitag2` Complex Analysis 2: Riemann Surfaces, Several Complex Variables, Abelian Functions, Higher Modular Functions (Freitag): 5/7장 부족
- `donaldson` Riemann Surfaces (Donaldson): 13/15장 부족
- `fk` Riemann Surfaces (Hershel M. Farkas, Irwin Kra): 7/7장 부족
- `forster` Lectures on Riemann Surfaces (Otto Forster): 22/31장 부족
- `miranda` Algebraic Curves and Riemann Surfaces (Rick Miranda): 7/11장 부족

### 환론 (`rings`) — 94장 중 문제 없음 75, 전투 불가 0, 5~8개 6
- `lam1` A First Course in Noncommutative Rings (Lam): 4/8장 부족
- `af` Rings and Categories of Modules (Frank W. Anderson, Kent R. Fuller): 8/9장 부족
- `gw` An Introduction to Noncommutative Noetherian Rings (K. R. Goodearl, R. B. Warfield Jr.): 17/17장 부족
- `lam2` Lectures on Modules and Rings (T. Y. Lam): 5/7장 부족
- `farb-dennis` Noncommutative Algebra (Benson Farb, R. Keith Dennis): 7/9장 부족
- `herstein-ncr` Noncommutative Rings (I. N. Herstein): 6/8장 부족
- `mcconnell-robson` Noncommutative Noetherian Rings (J. C. McConnell, J. C. Robson): 16/16장 부족
- `pierce` Associative Algebras (Richard S. Pierce): 18/20장 부족

### 다변수 복소해석 (`scv`) — 33장 중 문제 없음 25, 전투 불가 0, 5~8개 4
- `gunning` Analytic Functions of Several Complex Variables (Gunning, Rossi): 8/9장 부족
- `ebeling` Functions of Several Complex Variables and Their Singularities (Ebeling): 4/5장 부족
- `krantz` Function Theory of Several Complex Variables (Steven G. Krantz): 11/12장 부족
- `range` Holomorphic Functions and Integral Representations in Several Complex Variables (R. Michael Range): 6/7장 부족

### 집합론 (`set-theory`) — 112장 중 문제 없음 82, 전투 불가 0, 5~8개 9
- `hr` Introduction to Set Theory (Hrbacek, Jech): 10/14장 부족
- `jech` Set Theory (Jech): 35/38장 부족
- `pinter` A Book of Set Theory (Pinter): 7/11장 부족
- `enderton` Elements of Set Theory (Herbert B. Enderton): 6/9장 부족
- `halmos-nst` Naive Set Theory (Paul R. Halmos): 19/25장 부족
- `kunen` Set Theory: An Introduction to Independence Proofs (Kenneth Kunen): 8/8장 부족
- `devlin-joy` The Joy of Sets: Fundamentals of Contemporary Set Theory (Keith Devlin): 6/7장 부족

### 스펙트럼 이론 (`spectral`) — 70장 중 문제 없음 47, 전투 불가 0, 5~8개 0
- `davies-stdo` Spectral Theory and Differential Operators (E. B. Davies): 5/8장 부족
- `hislop-sigal` Introduction to Spectral Theory: With Applications to Schrödinger Operators (P. D. Hislop, I. M. Sigal): 18/23장 부족
- `kato-ptlo` Perturbation Theory for Linear Operators (Tosio Kato): 7/10장 부족
- `reed-simon-1` Methods of Modern Mathematical Physics I: Functional Analysis (Michael Reed, Barry Simon): 5/8장 부족
- `reed-simon-4` Methods of Modern Mathematical Physics IV: Analysis of Operators (Michael Reed, Barry Simon): 1/2장 부족
- `schmudgen-usa` Unbounded Self-adjoint Operators on Hilbert Space (Konrad Schmüdgen): 11/16장 부족

### 수리통계 (`statistics`) — 77장 중 문제 없음 48, 전투 불가 17, 5~8개 12
- `casella-berger` Statistical Inference (George Casella, Roger L. Berger): 12/12장 부족
- `vandervaart-as` Asymptotic Statistics (A. W. van der Vaart): 25/25장 부족
- `lehmann-casella` Theory of Point Estimation (E. L. Lehmann, George Casella): 6/6장 부족
- `lehmann-romano` Testing Statistical Hypotheses (E. L. Lehmann, Joseph P. Romano): 15/15장 부족
- `schervish-ts` Theory of Statistics (Mark J. Schervish): 9/9장 부족
- `shao-ms` Mathematical Statistics (Jun Shao): 7/7장 부족
- `tsybakov-ine` Introduction to Nonparametric Estimation (Alexandre B. Tsybakov): 3/3장 부족

### 사교기하 (`symplectic`) — 73장 중 문제 없음 43, 전투 불가 0, 5~8개 9
- `cannas-lsg` Lectures on Symplectic Geometry (Ana Cannas da Silva): 21/30장 부족
- `guillemin-sternberg-stp` Symplectic Techniques in Physics (Victor Guillemin, Shlomo Sternberg): 4/5장 부족
- `audin-damian` Morse Theory and Floer Homology (Michèle Audin, Mihai Damian (trans. Reinie Erné)): 11/14장 부족
- `hofer-zehnder` Symplectic Invariants and Hamiltonian Dynamics (Helmut Hofer, Eduard Zehnder): 4/6장 부족
- `libermann-marle` Symplectic Geometry and Analytical Mechanics (Paulette Libermann, Charles-Michel Marle): 3/5장 부족
- `mcduff-salamon` Introduction to Symplectic Topology (Dusa McDuff, Dietmar Salamon): 9/13장 부족
