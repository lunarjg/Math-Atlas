// Original bilingual chapter battles for altman-kleiman.
'use strict';
MA.challenge.registerTopic("ca21.altman.ch05",[
  {
    "id": "ca21.altman.ch05.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정수 가군 사상 \\(f:\\mathbb Z\\to\\mathbb Z\\), \\(f(x)=6x\\)의 코커널은?",
    "why": "영상은 \\(6\\mathbb Z\\)이므로 그 몫을 취한다.",
    "choices": [
      "\\(0\\)",
      "\\(\\mathbb Z/6\\mathbb Z\\)",
      "\\(\\mathbb Z\\)",
      "\\(6\\mathbb Z\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca21.altman.ch05.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)가 체일 때 \\(k^2\\to k^3\\), \\((a,b)\\mapsto(a,b,a+b)\\) 뒤에 이어 정확열을 만드는 사상은?",
    "why": "영상은 정확히 \\(z=x+y\\)인 평면이다.",
    "choices": [
      "\\((x,y,z)\\mapsto x+y\\)",
      "\\((x,y,z)\\mapsto z\\)",
      "\\((x,y,z)\\mapsto z-x-y\\)",
      "\\((x,y,z)\\mapsto x\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca21.altman.ch05.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "체 위 정확열 \\(0\\to k^4\\to V\\to k^7\\to0\\)에서 \\(\\dim V\\)는? 답은 정수로 입력하라.",
    "why": "차원 가법성으로 \\(4+7=11\\)이다.",
    "written": {
      "type": "integer",
      "expected": "11"
    }
  },
  {
    "id": "ca21.altman.ch05.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "몫사상 \\(\\mathbb Z\\to\\mathbb Z/8\\mathbb Z\\)의 커널은 \\(4\\mathbb Z\\)이다.",
    "why": "커널은 \\(8\\mathbb Z\\)이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca21.altman.ch05.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "정확열 \\(0\\to A\\to B\\to C\\to0\\)에서 \\(B=\\mathbb Z/12\\mathbb Z\\), \\(A\\)의 위수가 3이면 \\(C\\)는?",
    "why": "순환군의 몫은 순환군이고 위수는 \\(12/3=4\\)이다.",
    "choices": [
      "\\(\\mathbb Z/4\\mathbb Z\\)",
      "\\((\\mathbb Z/2\\mathbb Z)^2\\)",
      "\\(\\mathbb Z/3\\mathbb Z\\)",
      "\\(\\mathbb Z/9\\mathbb Z\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca21.altman.ch05.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(0\\to\\mathbb Z/2\\mathbb Z\\to\\mathbb Z/4\\mathbb Z\\to\\mathbb Z/2\\mathbb Z\\to0\\)에서 첫 사상은 \\([1]\\)을 \\([2]\\)로 보낸다. 둘째 짧은 완전열은 같은 양 끝을 가지지만 가운데 항이 \\((\\mathbb Z/2\\mathbb Z)^2\\)인 분할 완전열이다. 양 끝에서 항등인 첫째 열에서 둘째 열로의 가환 세로 사상에 대해 옳은 것은?",
    "why": "왼쪽 사각형은 가운데 사상이 \\([2]\\)를 영이 아닌 원소로 보낼 것을 요구한다. 그러나 공역은 지수가 \\(2\\)이므로 \\([2]=2[1]\\)의 상은 반드시 영이다.",
    "choices": [
      "유일하게 존재한다.",
      "정확히 두 개 존재한다.",
      "가운데 사상을 영사상으로 잡으면 된다.",
      "존재하지 않는다."
    ],
    "answerIndex": 3
  },
  {
    "id": "ca21.altman.ch05.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정확열 \\(0\\to\\mathbb Z/9\\mathbb Z\\to B\\to\\mathbb Z/15\\mathbb Z\\to0\\)에 3배 사상을 수직으로 적용한다. \\(B/3B\\)의 위수가 3일 때 뱀 보조정리의 연결사상 영상의 위수는? 답은 정수로 입력하라.",
    "why": "오른쪽 코커널의 위수도 3이므로 가운데 코커널에서 오른쪽으로의 전사는 동형이다. 따라서 왼쪽 코커널에서 가운데로의 사상은 0이고 연결사상은 위수 3인 왼쪽 코커널로 전사이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ca21.altman.ch05.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(0\\to\\mathbb Z\\xrightarrow{5}\\mathbb Z\\to\\mathbb Z/5\\mathbb Z\\to0\\)에 \\(-\\otimes_{\\mathbb Z}\\mathbb Z/5\\mathbb Z\\)를 적용하면?",
    "why": "5배 사상은 영사상이 되고 뒤의 몫사상은 동형이 된다. 텐서곱은 우완전이지만 여기서는 단사를 보존하지 않는다.",
    "choices": [
      "짧은 정확열 유지",
      "첫 단사성만 실패",
      "마지막 전사성만 실패",
      "가운데 정확성만 실패"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca21.altman.ch05.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 위 복합체 \\(k^8\\xrightarrow{f}k^{10}\\xrightarrow{g}k^6\\)에서 \\(gf=0\\), \\(\\operatorname{rank}f=3\\), \\(\\operatorname{rank}g=4\\)이다. 가운데 호몰로지의 차원은? 답은 정수로 입력하라.",
    "why": "커널 차원은 \\(10-4=6\\)이고 영상이 그 안에 있으므로 몫 차원은 \\(6-3=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("altman-kleiman",5,["ca21.altman.ch05"]);
MA.challenge.registerTopic("ca21.altman.ch07",[
  {
    "id": "ca21.altman.ch07.q01",
    "language": "ko",
    "difficulty": 2,
    "prompt": "직접계 \\(\\mathbb Z\\xrightarrow{3}\\mathbb Z\\xrightarrow{3}\\cdots\\)의 직접극한은?",
    "why": "0번 단계부터 번호를 매기면 단계 \\(n\\)의 원소 \\(a\\)를 \\(a/3^n\\)에 대응시킨다.",
    "choices": [
      "\\(\\mathbb Z/3\\mathbb Z\\)",
      "\\(\\mathbb Q\\)",
      "\\(\\mathbb Z[1/3]\\)",
      "\\(0\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca21.altman.ch07.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "모든 단계가 \\(\\mathbb Z/32\\mathbb Z\\)이고 전이사상이 2배인 직접계에서 0번 단계의 원소 4가 처음 0이 되는 단계 번호는? 답은 정수로 입력하라.",
    "why": "\\(32\\mid 4\\cdot2^n\\)인 최소 비음수 정수는 3이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  },
  {
    "id": "ca21.altman.ch07.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(k\\)가 체이고 \\(V_n=k^n\\)의 전이사상이 끝에 0을 붙이는 포함사상일 때 직접극한은?",
    "why": "각 원소는 유한 단계에서 오므로 유한 지지 수열 전체이다.",
    "choices": [
      "\\(\\bigoplus_{j\\ge1}k\\)",
      "\\(\\prod_{j\\ge1}k\\)",
      "\\(k\\)",
      "\\(0\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "ca21.altman.ch07.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "필터된 가군 직접계에서 극한에서 0인 원소는 반드시 자신이 출발한 단계에서 이미 0이다.",
    "why": "이후 단계에서 0이 되면 충분하다. 예를 들어 영 전이사상은 모든 원소를 죽인다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca21.altman.ch07.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "직접계 \\(\\mathbb Z/2^n\\mathbb Z\\) (\\(n\\ge1\\))의 전이사상이 \\([a]\\mapsto[2a]\\)일 때 극한에서 첫 단계의 비영 원소의 위수는?",
    "why": "전이사상은 단사이므로 위수 2가 유지된다.",
    "choices": [
      "1",
      "2",
      "4",
      "무한"
    ],
    "answerIndex": 1
  },
  {
    "id": "ca21.altman.ch07.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "필터된 가군 직접계의 단계별 정확열 \\(0\\to A_i\\to B_i\\to C_i\\to0\\)에서 극한의 \\(B\\) 원소가 극한의 \\(C\\)에서 0이 된다. 이 원소가 극한의 \\(A\\)에서 옴을 보이는 방법은?",
    "why": "대표의 영상이 이후 단계에서 0이 되는 성질과 그 단계의 정확성을 사용한다.",
    "choices": [
      "처음 단계에서 영상이 반드시 0이라고 가정",
      "모든 전이사상이 단사라고 가정",
      "영상이 0이 되는 이후 단계로 옮겨 원상을 선택",
      "직접극한을 직접곱으로 대체"
    ],
    "answerIndex": 2
  },
  {
    "id": "ca21.altman.ch07.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "체 \\(k\\) 위에서 모든 단계가 \\(k^4\\)이고 전이사상이 \\(T(a,b,c,d)=(b,0,d,c)\\)인 직접계의 극한 차원은? 답은 정수로 입력하라.",
    "why": "처음 두 좌표는 두 번 전이하면 사라지고 마지막 두 좌표의 교환은 동형이다. 따라서 극한은 2차원이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "ca21.altman.ch07.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "범주에 두 대상과 한 방향의 세 평행 화살표만 있다고 하자(항등사상 제외). 각 대상에 \\(\\mathbb Z^2\\)를 놓고 화살표의 행렬을 \\(I,\\operatorname{diag}(5,1),\\operatorname{diag}(7,5)\\)로 둔다. 이 그림의 쌍대극한은?",
    "why": "세 상을 같게 만드는 조건을 얻으려면 두 번째와 세 번째 사상에서 항등사상을 뺀 사상들의 상으로 나눈다. 첫 좌표의 관계는 \\(4,6\\)이 생성하므로 \\(2\\mathbb Z\\)이고, 둘째 좌표의 관계는 \\(4\\mathbb Z\\)이다.",
    "choices": [
      "\\(\\mathbb Z/8\\mathbb Z\\)",
      "\\((\\mathbb Z/4\\mathbb Z)^2\\)",
      "\\(\\mathbb Z/24\\mathbb Z\\)",
      "\\(\\mathbb Z/2\\mathbb Z\\oplus\\mathbb Z/4\\mathbb Z\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "ca21.altman.ch07.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(n\\ge0\\)에서 \\(A_n=\\mathbb Z\\), \\(B_n=\\mathbb Z\\), \\(C_n=\\mathbb Z/7\\mathbb Z\\)이고 단계별 정확열의 첫 사상은 7배, 둘째는 몫사상이다. 처음 두 직접계의 전이는 2배이고 셋째는 유도 사상이다. 극한에서 첫 사상의 코커널 위수는? 답은 정수로 입력하라.",
    "why": "자연수 지표는 필터되어 정확성이 보존된다. 셋째 직접계의 2배 사상은 7과 서로소이므로 동형이고 극한의 위수는 7이다.",
    "written": {
      "type": "integer",
      "expected": "7"
    }
  }
]);
MA.challenge.assignTopics("altman-kleiman",7,["ca21.altman.ch07"]);
(MA.bossRoles ||= []).push({ chapterOnly: [
  "ca21.altman.ch05.q01",
  "ca21.altman.ch05.q02",
  "ca21.altman.ch05.q03",
  "ca21.altman.ch05.q04",
  "ca21.altman.ch05.q05",
  "ca21.altman.ch05.q06",
  "ca21.altman.ch05.q07",
  "ca21.altman.ch05.q08",
  "ca21.altman.ch05.q09",
  "ca21.altman.ch07.q01",
  "ca21.altman.ch07.q02",
  "ca21.altman.ch07.q03",
  "ca21.altman.ch07.q04",
  "ca21.altman.ch07.q05",
  "ca21.altman.ch07.q06",
  "ca21.altman.ch07.q07",
  "ca21.altman.ch07.q08",
  "ca21.altman.ch07.q09"
] });
