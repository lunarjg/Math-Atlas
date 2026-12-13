// Original bilingual chapter battles for botttu.
'use strict';
MA.challenge.registerTopic("at13.botttu.ch02",[
  {
    "id": "at13.botttu.ch02.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "원 위의 두 열린 호가 원을 덮고 교집합이 두 성분이면 좋은 덮개인가?",
    "why": "교집합이 비연결이므로 수축 가능하지 않다.",
    "choices": [
      "그렇다. 각 호가 수축 가능하다.",
      "아니다. 교집합이 수축 가능하지 않다.",
      "그렇다. 유한 덮개이다.",
      "아니다. 원은 열린 호로 덮을 수 없다."
    ],
    "answerIndex": 1
  },
  {
    "id": "at13.botttu.ch02.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "\\(D=\\delta+(-1)^p d\\) 규약에서 \\(a\\in C^{1,0}\\)의 수직 미분 성분은?",
    "why": "Čech 차수가 1이므로 \\(-da\\)이다.",
    "choices": [
      "\\(da\\)",
      "\\(\\delta a\\)",
      "\\(-da\\)",
      "\\(-\\delta a\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at13.botttu.ch02.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "세 열린집합의 모든 교집합이 비어 있지 않고 수축 가능하다. 실수 상수 Čech 복합체에서 \\(\\delta:C^0\\to C^1\\)의 랭크는? 정수로 입력하시오.",
    "why": "핵은 대각선 상수 벡터의 1차원 공간이므로 랭크는 \\(3-1=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at13.botttu.ch02.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "열린 덮개 \\(\\{U_i\\}\\)의 각 열린집합에 미분 1-형식 \\(\\omega_i\\)가 주어지고, 모든 겹침에서 두 제한이 일치한다. 반드시 성립하는 것은?",
    "why": "미분형식은 겹침에서 일치하면 유일하게 붙는다. 이 조건은 차수 0의 Čech 코사이클 조건이지만, 각 \\(\\omega_i\\)가 닫혔거나 정확하다는 뜻은 아니다.",
    "choices": [
      "이들을 제한으로 갖는 전역 미분 1-형식이 유일하게 존재한다.",
      "모든 국소 형식은 닫혀 있다.",
      "전역 형식은 존재하지만 두 가지 이상이다.",
      "덮개가 좋은 덮개일 때만 전역 형식이 존재한다."
    ],
    "answerIndex": 0
  },
  {
    "id": "at13.botttu.ch02.q05",
    "language": "ko",
    "difficulty": 1,
    "prompt": "매끄러운 다양체의 국소 유한 열린 덮개에 종속된 단위분할은 미분형식의 Čech 행 복합체의 양의 차수 코호몰로지를 소멸시키는 데 사용할 수 있다.",
    "why": "단위분할 \\((\\rho_j)\\)을 써서 \\(h(c)_{i_0\\dots i_{p-1}}=\\sum_j\\rho_jc_{j i_0\\dots i_{p-1}}\\)로 둔다. 각 곱을 0으로 연장하면 정의되며, \\(\\delta h+h\\delta=1\\)이므로 양의 Čech 차수의 코호몰로지가 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at13.botttu.ch02.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(D=\\delta+(-1)^p d\\), \\((\\delta f)_{ij}=f_j-f_i\\)라 하자. 닫힌 1-형식 \\(\\omega\\)에 대해 \\(df_i=\\omega|_{U_i}\\)이면 총복합체에서 \\(\\omega\\)와 같은 코호몰로지류를 나타내는 국소 상수 1-코사슬은?",
    "why": "\\(\\omega-Df=-\\delta f\\)이다. 겹침마다 \\(d(f_i-f_j)=0\\)이므로 이 대표는 국소 상수이고, \\(\\delta^2=0\\)이므로 Čech 코사이클이다.",
    "choices": [
      "\\(f_j-f_i\\)",
      "\\(f_i-f_j\\)",
      "\\(f_i+f_j\\)",
      "\\(df_i+df_j\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at13.botttu.ch02.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "좋은 덮개의 너브는 사면체 경계에 한 변을 따라 채워진 삼각형 하나를 붙인 단체복합체이다. 붙인 삼각형의 세 번째 꼭짓점은 새 꼭짓점이다. 실수 Čech 2차 코호몰로지의 차원은? 정수로 입력하시오.",
    "why": "붙인 삼각형은 붙임 변으로 변형수축된다. 따라서 전체는 2-구와 호모토피 동치이며 차원은 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "at13.botttu.ch02.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "\\(S^2\\)를 자기 자신 하나로 덮는다. 실수 상수층의 교대 Čech 복합체와 Čech–de Rham 총복합체의 2차 코호몰로지는 각각 무엇인가?",
    "why": "상수 Čech 복합체는 양의 차수가 없지만 총복합체는 전체 de Rham 복합체이다. 좋은 덮개 가정이 실패한다.",
    "choices": [
      "\\((0,0)\\)",
      "\\((\\mathbb R,0)\\)",
      "\\((\\mathbb R,\\mathbb R)\\)",
      "\\((0,\\mathbb R)\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at13.botttu.ch02.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "좋은 덮개의 너브의 1-골격이 완전그래프 \\(K_5\\)이고 2-단체는 정확히 \\([123],[124],[125]\\)이며 더 높은 단체는 없다. 실수 de Rham 1차 코호몰로지 차원은? 정수로 입력하시오.",
    "why": "그래프의 순환공간 차원은 \\(10-5+1=6\\)이다. 세 삼각형 경계는 각각 변 23, 24, 25로 독립이므로 차원은 \\(6-3=3\\)이다.",
    "written": {
      "type": "integer",
      "expected": "3"
    }
  }
]);
MA.challenge.assignTopics("botttu",2,["at13.botttu.ch02"]);
MA.challenge.registerTopic("at13.botttu.ch03",[
  {
    "id": "at13.botttu.ch03.q01",
    "language": "ko",
    "difficulty": 1,
    "prompt": "감소 필터 코사슬 복합체의 스펙트럴 시퀀스에서 \\(d_2:E_2^{1,3}\\to E_2^{p,q}\\)의 목표는?",
    "why": "미분의 이중차수는 \\((2,-1)\\)이다.",
    "choices": [
      "\\((2,3)\\)",
      "\\((3,3)\\)",
      "\\((3,2)\\)",
      "\\((0,5)\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at13.botttu.ch03.q02",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 위 스펙트럴 시퀀스의 \\(E_2^{2,2}\\) 차원이 7이고 들어오는 \\(d_2\\)의 랭크가 2, 나가는 \\(d_2\\)의 랭크가 3이다. \\(E_3^{2,2}\\)의 차원은? 정수로 입력하시오.",
    "why": "핵을 상으로 나누므로 \\(7-3-2=2\\)이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  },
  {
    "id": "at13.botttu.ch03.q03",
    "language": "ko",
    "difficulty": 2,
    "prompt": "유한 감소 필터를 가진 실수 코사슬 복합체에서 \\(E_\\infty^{0,2}=\\mathbb R\\), \\(E_\\infty^{1,1}=\\mathbb R^2\\)이고 총차수 2의 다른 항은 0이다. 반드시 성립하는 것은?",
    "why": "유한 필터의 몫 차원을 더하면 \\(\\dim H^2=3\\)이다. 분할은 일반적으로 표준적이지 않다.",
    "choices": [
      "\\(\\dim H^2=3\\)",
      "\\(\\dim H^2=2\\)",
      "\\(H^2=0\\)",
      "\\(\\dim H^2=1\\)"
    ],
    "answerIndex": 0
  },
  {
    "id": "at13.botttu.ch03.q04",
    "language": "ko",
    "difficulty": 2,
    "prompt": "제1사분면 코호몰로지 스펙트럴 시퀀스에서 \\(E_2\\)가 행 \\(q=0\\)에만 지지되면 모든 \\(d_r\\), \\(r\\ge2\\)는 0이다.",
    "why": "나가는 목표는 음의 행이고 들어오는 출발점은 양의 행이므로 모두 0이다.",
    "binary": true,
    "choices": [
      "참",
      "거짓"
    ],
    "answerIndex": 0
  },
  {
    "id": "at13.botttu.ch03.q05",
    "language": "ko",
    "difficulty": 2,
    "prompt": "실수 이중복합체의 유일한 비영 공간은 \\(C^{0,0}=C^{0,1}=\\mathbb R\\)이고 수직 미분은 항등이다. 수직 코호몰로지를 먼저 취하면 \\(E_1\\)은?",
    "why": "항등사상으로 이루어진 두 항 복합체는 비순환적이다.",
    "choices": [
      "\\(E_1^{0,0}=\\mathbb R\\)만 비영",
      "모든 항이 0",
      "\\(E_1^{0,1}=\\mathbb R\\)만 비영",
      "두 항 모두 \\(\\mathbb R\\)"
    ],
    "answerIndex": 1
  },
  {
    "id": "at13.botttu.ch03.q06",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 코사슬 복합체에서 \\(C^1=\\mathbb R a\\), \\(C^2=\\mathbb R b\\), \\(da=b\\)이며 다른 코사슬 군은 0이다. 감소 필터는 \\(a\\)의 필터 차수 0, \\(b\\)의 필터 차수 2로 주어진다(\\(F^p\\)는 차수 \\(\\ge p\\)인 생성원들의 선형생성공간). 첫 비영 스펙트럴 시퀀스 미분은?",
    "why": "미분은 필터를 정확히 2만큼 올린다. 따라서 \\(d_0,d_1\\)은 0이고 \\(d_2[a]=[b]\\)이다.",
    "choices": [
      "\\(d_0\\)",
      "\\(d_1\\)",
      "\\(d_2\\)",
      "\\(d_3\\)"
    ],
    "answerIndex": 2
  },
  {
    "id": "at13.botttu.ch03.q07",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 이중복합체의 생성원은 \\(a\\in C^{0,1}, b\\in C^{1,0}, c\\in C^{1,1}, e\\in C^{2,0}\\)뿐이다. 비영 미분은 \\(d_h a=c,d_v b=c,d_h b=e\\)이고 총미분은 \\(d_h+d_v\\)이다. 열 필터에서 \\(d_2:E_2^{0,1}\\to E_2^{2,0}\\)의 랭크는? 정수로 입력하시오.",
    "why": "가운데 열은 비순환적이다. \\(a-b\\)로 보정하면 총미분은 \\(-e\\)이므로 두 1차원 항 사이의 랭크는 1이다.",
    "written": {
      "type": "integer",
      "expected": "1"
    }
  },
  {
    "id": "at13.botttu.ch03.q08",
    "language": "ko",
    "difficulty": 3,
    "prompt": "정수 계수 유한 필터에서 총차수 1의 두 비영 연관 등급 항이 모두 \\(\\mathbb Z/2\\)이다. 추가 정보 없이 가능한 \\(H^1\\)의 동형류 전체는?",
    "why": "필터에서 부분군과 몫군이 모두 \\(\\mathbb Z/2\\)인 짧은 완전열을 얻는다. 따라서 \\(H^1\\)은 위수 4의 아벨군이다. 두 후보 모두 이러한 짧은 완전열을 갖는다.",
    "choices": [
      "\\(\\mathbb Z/4\\)만",
      "\\((\\mathbb Z/2)^2\\)만",
      "\\(\\mathbb Z\\)만",
      "\\(\\mathbb Z/4\\) 또는 \\((\\mathbb Z/2)^2\\)"
    ],
    "answerIndex": 3
  },
  {
    "id": "at13.botttu.ch03.q09",
    "language": "ko",
    "difficulty": 3,
    "prompt": "실수 위 제1사분면 코호몰로지 스펙트럴 시퀀스가 유한 필터로 수렴한다. \\(E_2\\)의 비영 항은 \\(E_2^{0,2}=\\mathbb R^3,E_2^{3,0}=\\mathbb R^2,E_2^{1,1}=\\mathbb R\\)뿐이며 모든 \\(d_2\\)는 0이고 \\(d_3:E_3^{0,2}\\to E_3^{3,0}\\)는 전사이다. \\(\\dim H^2\\)는? 정수로 입력하시오.",
    "why": "\\(d_2=0\\)이므로 \\(E_3=E_2\\)이다. 전사인 \\(d_3\\)의 핵은 1차원이고 \\((1,1)\\) 항도 1차원으로 남는다. 이후 미분은 없으므로 합은 2이다.",
    "written": {
      "type": "integer",
      "expected": "2"
    }
  }
]);
MA.challenge.assignTopics("botttu",3,["at13.botttu.ch03"]);
