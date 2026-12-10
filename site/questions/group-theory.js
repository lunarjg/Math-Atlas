// Original pilot bank for shared introductory group theory objectives.
'use strict';
(() => {
  const {registerTopic,assignTopics}=MA.challenge;
  const topic=(id,rows)=>registerTopic(id,rows.map(([slug,difficulty,prompt,choices,answerIndex,why])=>
    ({id:id+'.'+slug,difficulty,language:'ko',prompt,choices,answerIndex,why})));
  topic('group.normal',[
    ['definition',1,'부분군 N ≤ G가 정규부분군일 필요충분조건은?',['모든 g ∈ G에 대해 gNg⁻¹ = N','어떤 g ∈ G에 대해 gN = N','모든 g ∈ G에 대해 g ∈ N'],0,'정규성은 모든 내부 자기동형사상에 대한 불변성과 동치이다.'],
    ['abelian',1,'아벨군 G의 임의의 부분군 H에 대해 항상 참인 것은?',['H는 유한군이다','H는 정규부분군이다','H = G이다'],1,'가환성으로 모든 g에 대해 gHg⁻¹ = H이다.'],
    ['index-two',2,'부분군 H ≤ G의 지수가 2일 때 반드시 참인 것은?',['H는 순환군이다','G는 아벨군이다','H는 정규부분군이다'],2,'좌우 잉여류가 각각 H와 G∖H 두 개이므로 일치한다.'],
    ['s3-counterexample',3,'대칭군 S₃에서 정규부분군이 아닌 것은?',['교대군 A₃','항등원만 있는 부분군','전치 (12)가 생성하는 부분군'],2,'(12)를 적절한 순열로 켤레시키면 다른 전치가 된다.'],
    ['intersection',2,'N과 M이 G의 정규부분군이면 반드시 정규인 부분군은?',['N ∩ M','N ∖ M','N ∪ M'],0,'켤레 작용은 N과 M을 각각 보존하므로 교집합도 보존한다.']
  ]);
  topic('group.quotient',[
    ['identity',1,'정규부분군 N ◁ G에 대해 몫군 G/N의 항등원은?',['잉여류 N','임의의 잉여류 gN','집합 G'],0,'항등원의 잉여류 eN = N이다.'],
    ['order',1,'유한군 G의 위수가 24이고 정규부분군 N의 위수가 6이면 G/N의 위수는?',['6','4','18'],1,'라그랑주 정리에 의해 |G/N| = |G|/|N| = 4이다.'],
    ['cyclic',2,'덧셈군 ℤ에서 부분군 6ℤ로 나눈 몫군은 무엇과 동형인가?',['ℤ','ℤ/3ℤ','ℤ/6ℤ'],2,'6에 대한 나머지가 여섯 개의 잉여류를 이룬다.'],
    ['well-defined',3,'부분군 H의 좌잉여류에 (aH)(bH)=abH라는 연산을 대표원 선택과 무관하게 정의할 필요충분조건은?',['H가 정규부분군이다','H가 유한하다','G의 위수가 홀수이다'],0,'대표원과 무관한 이 곱셈은 H의 정규성과 동치이다.'],
    ['quotient-cyclic',2,'G가 g로 생성되는 순환군이고 N ◁ G이면 G/N을 항상 생성하는 원소는?',['N','gN','G 자체'],1,'모든 잉여류는 gᵏN=(gN)ᵏ 꼴이다.']
  ]);
  topic('group.homomorphism',[
    ['kernel',1,'군 준동형사상 f:G→H의 핵은?',['{g ∈ G : f(g)=e_H}','{h ∈ H : h=f(g)인 g가 존재}','G의 모든 원소'],0,'핵은 공역의 항등원에 대한 원상이다.'],
    ['injective',1,'군 준동형사상 f:G→H가 단사일 필요충분조건은?',['im f = H','ker f = {e_G}','ker f = G'],1,'f(x)=f(y)와 xy⁻¹ ∈ ker f는 동치이다.'],
    ['first-isomorphism',2,'군 준동형사상 f:G→H에 제1동형정리를 적용하면?',['G/ker f ≅ H가 항상 성립','ker f ≅ im f','G/ker f ≅ im f'],2,'유도된 사상 g ker f ↦ f(g)는 상으로 가는 동형사상이다.'],
    ['mod-kernel',2,'덧셈군 준동형사상 ℤ→ℤ/8ℤ, n↦[n]의 핵은?',['8ℤ','ℤ/8ℤ','{0}'],0,'8의 배수만 영 잉여류로 보내진다.'],
    ['image-normal',3,'준동형사상 f:G→H에서 항상 참인 것은?',['im f는 H의 정규부분군이다','ker f는 G의 정규부분군이다','f는 전사이다'],1,'핵은 내부 켤레에 불변이다. 상은 일반적으로 공역에서 정규일 필요가 없다.']
  ]);
  // Catalog chapter IDs checked; these are shared fundamentals, not comprehensive exams.
  assignTopics('df',3,['group.normal','group.quotient','group.homomorphism']);
  assignTopics('fraleigh',13,['group.homomorphism']);
  assignTopics('fraleigh',14,['group.normal','group.quotient']);
})();
