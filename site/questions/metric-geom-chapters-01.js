// Original bilingual chapter battles for bbi-metric.
'use strict';
MA.challenge.registerTopic("mg01.bbi.ch07",[
  {
    "id": "mg01.bbi.ch07.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "두 점 공간의 점 사이 거리가 각각 \\(3,7\\)이다. GH 거리는?",
    "why": "지름 차이의 절반이 하한이며 일대일 대응이 이를 달성한다.",
    "choices": [
      "1",
      "2",
      "4",
      "7"
    ],
    "answerIndex": 1
  },
  {
    "id": "mg01.bbi.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "비어 있지 않은 콤팩트 거리공간들의 등거리 동형류에서 GH 거리가 0이라는 것은?",
    "why": "콤팩트 공간에서는 GH 거리의 분리 공리가 성립한다.",
    "choices": [
      "같은 지름",
      "같은 위상 차원",
      "등거리 동형",
      "같은 점 개수"
    ],
    "answerIndex": 2
  },
  {
    "id": "mg01.bbi.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "콤팩트 공간 \\(X\\)의 유한 \\(\\varepsilon\\)-조밀 부분집합 \\(A\\)에 유도 거리를 준다. 항상 성립하는 것은?",
    "why": "공통 공간 \\(X\\)에서 Hausdorff 거리가 \\(\\varepsilon\\) 이하이다.",
    "choices": [
      "\\(d_{GH}(A,X)\\le\\varepsilon\\)",
      "\\(d_{GH}(A,X)=2\\varepsilon\\)",
      "\\(d_{GH}(A,X)>\\varepsilon\\)",
      "\\(A=X\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "mg01.bbi.ch07.q04",
    "language": "ko",
    "difficulty": 1,
    "prompt": "세 점 공간의 서로 다른 점 사이 거리가 모두 \\(12\\)이다. 한 점 공간까지의 GH 거리를 입력하라. 답은 정수로 입력하라.",
    "why": "유일한 대응의 왜곡은 지름 \\(12\\)이고 GH 거리는 그 절반이다.",
    "written": {
      "type": "integer",
      "expected": "6"
    }
  },
  {
    "id": "mg01.bbi.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 유계 완비 거리공간은 콤팩트하다.",
    "why": "무한 집합에 이산 거리 1을 주면 완비이고 유계이지만 전유계가 아니다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "mg01.bbi.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "비어 있지 않은 콤팩트 거리공간들의 족이 GH 상대콤팩트성을 갖기 위한 필요충분조건은?",
    "why": "Gromov 콤팩트성 판정은 균일 지름 상계와 모든 양의 척도에서 균일한 덮개 수 상계를 요구한다.",
    "choices": [
      "균일 지름 상계만",
      "각 공간의 완비성만",
      "한 고정 척도의 균일 덮개 수 상계만",
      "균일 지름 상계와 모든 양의 척도의 균일 덮개 수 상계"
    ],
    "answerIndex": 3
  },
  {
    "id": "mg01.bbi.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X_n\\)은 서로 다른 점 사이 거리가 1인 \\(n\\)점 공간이다. GH 수렴 부분수열에 대한 옳은 결론은?",
    "why": "서로 다른 크기의 두 공간 사이 대응은 큰 공간의 두 점을 작은 공간의 한 점에 대응시키므로 왜곡이 적어도 1이다. 따라서 GH Cauchy 부분수열이 없다.",
    "choices": [
      "한 점 공간으로 수렴한다",
      "수렴 부분수열이 없다",
      "무한 이산 공간으로 콤팩트 GH 수렴한다",
      "지름이 0으로 수렴한다"
    ],
    "answerIndex": 1
  },
  {
    "id": "mg01.bbi.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "세 점 공간 \\(X\\)의 거리행렬은 \\(\\begin{pmatrix}0&4&7\\\\4&0&10\\\\7&10&0\\end{pmatrix}\\)이다. 점 사이 거리가 \\(10\\)인 두 점 공간 \\(Y\\)와의 Gromov–Hausdorff 거리를 정수로 입력하라.",
    "why": "모든 대응은 \\(X\\)의 두 점 이상을 \\(Y\\)의 같은 점에 연결하므로 왜곡이 최소 점간거리 \\(4\\) 이상이다. 첫 두 점을 하나로 보내면 교차 거리 오차는 \\(3,0\\)이고 섬유 안의 오차는 \\(4\\)이므로 최적 왜곡은 \\(4\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "mg01.bbi.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=[0,20]\\), \\(Y=\\{0,4,8,12,16,20\\}\\)에 유클리드 거리를 준다. GH 거리를 입력하라. 답은 정수로 입력하라.",
    "why": "가장 가까운 격자점 대응의 왜곡은 4 이하이다. 왜곡이 4 미만이면 각 실수점은 유일한 격자점에 대응되고 서로 다른 대응 섬유 사이 거리는 양의 하한을 갖는다. 이는 연결성과 전사성에 모순이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("bbi-metric",7,["mg01.bbi.ch07"]);
MA.challenge.registerTopic("mg01.bbi.ch08",[
  {
    "id": "mg01.bbi.ch08.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "정수 직선 그래프 \\(\\mathbb Z\\)와 실수 직선 사이 포함 사상은?",
    "why": "거리를 보존하며 모든 실수는 정수에서 거리 1 이하에 있다.",
    "choices": [
      "준등거리",
      "전사 등거리 동형",
      "유계 영상 사상",
      "준등거리 매장이 아님"
    ],
    "answerIndex": 0
  },
  {
    "id": "mg01.bbi.ch08.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "그래프 거리를 갖는 \\(\\mathbb Z\\)에서 \\(f(n)=3n\\)이다. 옳은 것은?",
    "why": "거리를 3배 하고 영상은 1-조밀하므로 준등거리이다.",
    "choices": [
      "등거리 동형이다",
      "영상이 유계이다",
      "준등거리이지만 전사가 아니다",
      "거친 매장이 아니다"
    ],
    "answerIndex": 2
  },
  {
    "id": "mg01.bbi.ch08.q03",
    "language": "ko",
    "difficulty": 1,
    "prompt": "표준 격자 그래프 \\(\\mathbb Z^2\\)에서 원점 중심 반지름 3인 닫힌 공의 꼭짓점 수는? 답은 정수로 입력하라.",
    "why": "거리 \\(k\\ge1\\)인 꼭짓점은 \\(4k\\)개이므로 \\(1+4+8+12=25\\)이다.",
    "written": {
      "type": "integer",
      "expected": "25"
    }
  },
  {
    "id": "mg01.bbi.ch08.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유클리드 평면에서 \\(Y=\\{(x,0):x\\in\\mathbb R\\}\\cup\\{(0,5)\\}\\)이다. 포함 \\(Y\\hookrightarrow\\mathbb R^2\\)의 상이 평면에서 \\(C\\)-조밀해지는 유한 \\(C\\)가 있으면 그 최소 정숫값을, 없으면 \\(-1\\)을 입력하라. 답은 정수로 입력하라.",
    "why": "\\((0,-n)\\)의 \\(Y\\)까지 거리는 \\(n\\)이므로 유한한 조밀성 상수는 없다.",
    "written": {
      "type": "integer",
      "expected": "-1"
    }
  },
  {
    "id": "mg01.bbi.ch08.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "준등거리인 두 거리공간 중 하나가 유계이면 다른 하나도 유계이다.",
    "why": "준등거리의 상측 거리 부등식과 영상의 균일 조밀성을 적용하면 다른 공간의 지름도 유계이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "mg01.bbi.ch08.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(X=(\\mathbb Z,|m-n|)\\), \\(Y=(\\mathbb Z,\\sqrt{|m-n|})\\)이다. 거친 동치는 양쪽 거리 제어 함수와 거친 전사성을 요구한다고 하자. 항등 사상에 대한 옳은 것은?",
    "why": "제어 함수 \\(\\sqrt t\\)가 무한대로 발산하고 항등 사상은 전사이다. 그러나 선형 하한은 큰 거리에서 실패한다.",
    "choices": [
      "등거리 동형",
      "거친 동치이지만 준등거리가 아님",
      "준등거리이지만 거친 동치가 아님",
      "거친 매장도 아님"
    ],
    "answerIndex": 1
  },
  {
    "id": "mg01.bbi.ch08.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "표준 그래프 거리의 \\(\\mathbb Z\\)와 \\(\\mathbb Z^2\\)가 준등거리가 아님을 보이는 데 적절한 불변량은?",
    "why": "유계 차수 연결 그래프에서 공의 꼭짓점 수 성장 유형은 준등거리 불변량이다. 두 그래프는 각각 선형 및 이차 성장이다.",
    "choices": [
      "꼭짓점의 가산성",
      "지름의 무한성",
      "연결 성분 수",
      "공의 부피 성장 유형"
    ],
    "answerIndex": 3
  },
  {
    "id": "mg01.bbi.ch08.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 직선의 각 꼭짓점 \\(n\\)에 길이 \\(|n|\\)인 유한 경로를 붙인 그래프에서 직선으로의 사영은?",
    "why": "사영은 1-Lipschitz이고 전사이지만 길이가 무한히 커지는 섬유를 한 점으로 보내므로 거친 매장이 아니다.",
    "choices": [
      "1-Lipschitz 전사이지만 거친 매장이 아님",
      "준등거리",
      "등거리 동형",
      "Lipschitz 사상이 아님"
    ],
    "answerIndex": 0
  },
  {
    "id": "mg01.bbi.ch08.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(\\mathbb Z^2\\)의 정의역에 \\(\\ell^\\infty\\) 거리, 공역에 \\(\\ell^1\\) 거리를 준다. \\(F(x,y)=(x+2y,y)\\)에 대해 모든 \\(u,v\\)에서 \\(L^{-1}d_{\\infty}(u,v)\\le d_1(Fu,Fv)\\le Ld_{\\infty}(u,v)\\)를 만족하는 최소 정수 \\(L\\)을 구하라.",
    "why": "차벡터 \\((a,b)\\)에 대해 \\(|a+2b|+|b|\\le4\\max(|a|,|b|)\\)이며 \\((1,1)\\)에서 등호다. 역함수 \\((s,t)\\mapsto(s-2t,t)\\)의 공역 sup 노름은 \\(2(|s|+|t|)\\) 이하이므로 같은 \\(L=4\\)로 하한도 성립한다.",
    "written": {
      "type": "integer",
      "expected": "4"
    }
  }
]);
MA.challenge.assignTopics("bbi-metric",8,["mg01.bbi.ch08"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "mg01.bbi.ch07.q01",
  "mg01.bbi.ch07.q02",
  "mg01.bbi.ch07.q03",
  "mg01.bbi.ch07.q04",
  "mg01.bbi.ch07.q05",
  "mg01.bbi.ch07.q06",
  "mg01.bbi.ch07.q07",
  "mg01.bbi.ch07.q08",
  "mg01.bbi.ch07.q09",
  "mg01.bbi.ch08.q01",
  "mg01.bbi.ch08.q02",
  "mg01.bbi.ch08.q03",
  "mg01.bbi.ch08.q04",
  "mg01.bbi.ch08.q05",
  "mg01.bbi.ch08.q06",
  "mg01.bbi.ch08.q07",
  "mg01.bbi.ch08.q08",
  "mg01.bbi.ch08.q09"
] });
