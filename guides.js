// =====================================================================
// 조립도 목록 — 새 조립도·메뉴가 생기면 이 파일만 고치면 됩니다.
// 구조: 교구(5 / 8 / 11) → 메뉴 묶음(sections) → 항목(items)
//
// 항목 한 줄에 쓸 수 있는 값
//   name : 화면에 보이는 이름 (필수)
//   file : pdf 폴더 안 경로(예: "pdf/8/robot-car.pdf") 또는 https:// 로 시작하는 링크 (필수)
//   type : 작은 꼬리표 (예: "조립도", "영상", "활동지") — 아무 글자나 가능, 생략 가능
//   note : 이름 아래 작은 설명 — 생략 가능
//   new  : true 로 쓰면 NEW 표시 — 생략 가능
//   img  : 썸네일 사진 경로 (예: "img/8/robot-car.jpg") — 생략하면 사진 없이 표시
//
// 메뉴 묶음에 쓸 수 있는 값
//   title : 묶음 이름 (필수)
//   open  : true 면 처음부터 펼쳐진 상태, 생략하면 접힌 상태
//
// ※ 줄 끝 쉼표(,)와 괄호 짝 { } [ ] 를 꼭 맞춰 주세요.
// =====================================================================
window.GUIDES = {
  "5": {
    title: "컴퓨터 사이언스 & AI 5+", color: "#FDE9E9", accent: "#B8424C",
    sections: [
      { title: "A101 ~ A104", open: true, items: [
        { name: "A101 분주한 아침", file: "pdf/5/a101.pdf", type: "조립도", img: "img/5/a101.jpg" },
        { name: "A102 취침 루틴의 단계", file: "pdf/5/a102.pdf", type: "조립도", img: "img/5/a102.jpg" },
        { name: "A103 애벌레 친구들", file: "pdf/5/a103.pdf", type: "조립도", img: "img/5/a103.jpg" },
        { name: "A104 애벌레 버스", file: "pdf/5/a104.pdf", type: "조립도", img: "img/5/a104.jpg" }
      ]},
      { title: "A106 ~ A109", items: [
        { name: "A106 코끼리 코 여행", file: "pdf/5/a106.pdf", type: "조립도", img: "img/5/a106.jpg" },
        { name: "A107 코끼리 놀이의 날", file: "pdf/5/a107.pdf", type: "조립도", img: "img/5/a107.jpg" },
        { name: "A108 빙글빙글 하하호호", file: "pdf/5/a108.pdf", type: "조립도", img: "img/5/a108.jpg" },
        { name: "A109 나만의 탑승 놀이기구", file: "pdf/5/a109.pdf", type: "조립도", img: "img/5/a109.jpg" }
      ]},
      { title: "A111 ~ A114", items: [
        { name: "A111 초록불에 가세요", file: "pdf/5/a111.pdf", type: "조립도", img: "img/5/a111.jpg" },
        { name: "A112 안전한 도시", file: "pdf/5/a112.pdf", type: "조립도", img: "img/5/a112.jpg" },
        { name: "A113 반려동물 먹이 급여기", file: "pdf/5/a113.pdf", type: "조립도", img: "img/5/a113.jpg" },
        { name: "A114 보상의 시간", file: "pdf/5/a114.pdf", type: "조립도", img: "img/5/a114.jpg" }
      ]},
      { title: "A116 ~ A119", items: [
        { name: "A116 둥지 퀘스트", file: "pdf/5/a116.pdf", type: "조립도", img: "img/5/a116.jpg" },
        { name: "A117 오리의 코드", file: "pdf/5/a117.pdf", type: "조립도", img: "img/5/a117.jpg" },
        { name: "A118 심해에서 길찾기", file: "pdf/5/a118.pdf", type: "조립도", img: "img/5/a118.jpg" },
        { name: "A119 잠수함 모험", file: "pdf/5/a119.pdf", type: "조립도", img: "img/5/a119.jpg" }
      ]},
      { title: "A121 ~ A124", items: [
        { name: "A121 미끄럼틀 공유하기", file: "pdf/5/a121.pdf", type: "조립도", img: "img/5/a121.jpg" },
        { name: "A122 종일 놀기", file: "pdf/5/a122.pdf", type: "조립도", img: "img/5/a122.jpg" },
        { name: "A123 꽃잎 따기", file: "pdf/5/a123.pdf", type: "조립도", img: "img/5/a123.jpg" },
        { name: "A124 악어를 위한 꽃", file: "pdf/5/a124.pdf", type: "조립도", img: "img/5/a124.jpg" }
      ]},
      { title: "A126 ~ A129", items: [
        { name: "A126 사과 분류", file: "pdf/5/a126.pdf", type: "조립도", img: "img/5/a126.jpg" },
        { name: "A127 세고 분석해요", file: "pdf/5/a127.pdf", type: "조립도", img: "img/5/a127.jpg" },
        { name: "A128 빙글빙글 큰부리새", file: "pdf/5/a128.pdf", type: "조립도", img: "img/5/a128.jpg" },
        { name: "A129 열대우림의 리듬", file: "pdf/5/a129.pdf", type: "조립도", img: "img/5/a129.jpg" }
      ]},
      { title: "전체 조립도 (한 파일)", items: [
        { name: "컴퓨터 사이언스 & AI 5+ 전체", file: "pdf/5/all.pdf", type: "전체", note: "용량이 커서 열리는 데 시간이 걸려요" }
      ]}
    ]
  },
  "8": {
    title: "컴퓨터 사이언스 & AI 8+", color: "#FAE9C4", accent: "#A06A0A",
    sections: [
      { title: "B101 ~ B104", open: true, items: [
        { name: "B101 캐슬 퀘스트", file: "pdf/8/b101.pdf", type: "조립도", img: "img/8/b101.jpg" },
        { name: "B102 황금을 찾아라", file: "pdf/8/b102.pdf", type: "조립도", img: "img/8/b102.jpg" },
        { name: "B103 색상을 이용한 안무", file: "pdf/8/b103.pdf", type: "조립도", img: "img/8/b103.jpg" },
        { name: "B104 댄스 디자이너", file: "pdf/8/b104.pdf", type: "조립도", img: "img/8/b104.jpg" }
      ]},
      { title: "B106 ~ B109", items: [
        { name: "B106 꿀벌의 행동", file: "pdf/8/b106.pdf", type: "조립도", img: "img/8/b106.jpg" },
        { name: "B107 꿀벌과 꽃", file: "pdf/8/b107.pdf", type: "조립도", img: "img/8/b107.jpg" },
        { name: "B108 노래 만들기", file: "pdf/8/b108.pdf", type: "조립도", img: "img/8/b108.jpg" },
        { name: "B109 리듬을 구조하라", file: "pdf/8/b109.pdf", type: "조립도", img: "img/8/b109.jpg" }
      ]},
      { title: "B111 ~ B114", items: [
        { name: "B111 황금 순찰", file: "pdf/8/b111.pdf", type: "조립도", img: "img/8/b111.jpg" },
        { name: "B112 드래곤 방어", file: "pdf/8/b112.pdf", type: "조립도", img: "img/8/b112.jpg" },
        { name: "B113 승리의 워터슬라이드", file: "pdf/8/b113.pdf", type: "조립도", img: "img/8/b113.jpg" },
        { name: "B114 슬라이드 신호", file: "pdf/8/b114.pdf", type: "조립도", img: "img/8/b114.jpg" }
      ]},
      { title: "B116 ~ B119", items: [
        { name: "B116 비밀 해결사", file: "pdf/8/b116.pdf", type: "조립도", img: "img/8/b116.jpg" },
        { name: "B117 비밀번호 문제", file: "pdf/8/b117.pdf", type: "조립도", img: "img/8/b117.jpg" },
        { name: "B118 안전을 향한 항해", file: "pdf/8/b118.pdf", type: "조립도", img: "img/8/b118.jpg" },
        { name: "B119 전원 출동", file: "pdf/8/b119.pdf", type: "조립도", img: "img/8/b119.jpg" }
      ]},
      { title: "B121 ~ B124", items: [
        { name: "B121 스페이스 스캐너", file: "pdf/8/b121.pdf", type: "조립도", img: "img/8/b121.jpg" },
        { name: "B122 생물체 세어보기", file: "pdf/8/b122.pdf", type: "조립도", img: "img/8/b122.jpg" },
        { name: "B123 모양과 놀이", file: "pdf/8/b123.pdf", type: "조립도", img: "img/8/b123.jpg" },
        { name: "B124 행복한 반려동물", file: "pdf/8/b124.pdf", type: "조립도", img: "img/8/b124.jpg" }
      ]},
      { title: "B126 ~ B129", items: [
        { name: "B126 몬스터 미로", file: "pdf/8/b126.pdf", type: "조립도", img: "img/8/b126.jpg" },
        { name: "B127 몬스터 간식 시간", file: "pdf/8/b127.pdf", type: "조립도", img: "img/8/b127.jpg" },
        { name: "B128 포즈 취하기", file: "pdf/8/b128.pdf", type: "조립도", img: "img/8/b128.jpg" },
        { name: "B129 따라하기", file: "pdf/8/b129.pdf", type: "조립도", img: "img/8/b129.jpg" }
      ]},
      { title: "전체 조립도 (한 파일)", items: [
        { name: "컴퓨터 사이언스 & AI 8+ 전체", file: "pdf/8/all.pdf", type: "전체", note: "용량이 커서 열리는 데 시간이 걸려요" }
      ]}
    ]
  },
  "11": {
    title: "컴퓨터 사이언스 & AI 11+", color: "#D7F0F1", accent: "#1C7A82",
    sections: [
      { title: "C101 ~ C104", open: true, items: [
        { name: "C101 레스토랑 루키", file: "pdf/11/c101.pdf", type: "조립도", img: "img/11/c101.jpg" },
        { name: "C102 로봇 웨이터 서비스", file: "pdf/11/c102.pdf", type: "조립도", img: "img/11/c102.jpg" },
        { name: "C103 삼림 비행기 구조", file: "pdf/11/c103.pdf", type: "조립도", img: "img/11/c103.jpg" },
        { name: "C104 하늘의 보급품", file: "pdf/11/c104.pdf", type: "조립도", img: "img/11/c104.jpg" }
      ]},
      { title: "C106 ~ C109", items: [
        { name: "C106 꼭대기에서 급강하", file: "pdf/11/c106.pdf", type: "조립도", img: "img/11/c106.jpg" },
        { name: "C107 아찔한 하강", file: "pdf/11/c107.pdf", type: "조립도", img: "img/11/c107.jpg" },
        { name: "C108 모닝콜", file: "pdf/11/c108.pdf", type: "조립도", img: "img/11/c108.jpg" },
        { name: "C109 째깍째깍 소동", file: "pdf/11/c109.pdf", type: "조립도", img: "img/11/c109.jpg" }
      ]},
      { title: "C111 ~ C114", items: [
        { name: "C111 게임 시작", file: "pdf/11/c111.pdf", type: "조립도", img: "img/11/c111.jpg" },
        { name: "C112 레벨 업", file: "pdf/11/c112.pdf", type: "조립도", img: "img/11/c112.jpg" },
        { name: "C113 해양 보행 로봇", file: "pdf/11/c113.pdf", type: "조립도", img: "img/11/c113.jpg" },
        { name: "C114 심해의 로봇", file: "pdf/11/c114.pdf", type: "조립도", img: "img/11/c114.jpg" }
      ]},
      { title: "C116 ~ C119", items: [
        { name: "C116 막느냐, 넣느냐", file: "pdf/11/c116.pdf", type: "조립도", img: "img/11/c116.jpg" },
        { name: "C117 점수 기록관리기", file: "pdf/11/c117.pdf", type: "조립도", img: "img/11/c117.jpg" },
        { name: "C118 잠이 필요해요", file: "pdf/11/c118.pdf", type: "조립도", img: "img/11/c118.jpg" },
        { name: "C119 흐름 속의 느낌", file: "pdf/11/c119.pdf", type: "조립도", img: "img/11/c119.jpg" }
      ]},
      { title: "C121 ~ C124", items: [
        { name: "C121 음악 기계", file: "pdf/11/c121.pdf", type: "조립도", img: "img/11/c121.jpg" },
        { name: "C122 펑키 함수", file: "pdf/11/c122.pdf", type: "조립도", img: "img/11/c122.jpg" },
        { name: "C123 아트 디자이너", file: "pdf/11/c123.pdf", type: "조립도", img: "img/11/c123.jpg" },
        { name: "C124 패턴 파티", file: "pdf/11/c124.pdf", type: "조립도", img: "img/11/c124.jpg" }
      ]},
      { title: "C126 ~ C129", items: [
        { name: "C126 댄스 파트너", file: "pdf/11/c126.pdf", type: "조립도", img: "img/11/c126.jpg" },
        { name: "C127 댄스 트레이너", file: "pdf/11/c127.pdf", type: "조립도", img: "img/11/c127.jpg" },
        { name: "C128 스케이트보드 스턴트", file: "pdf/11/c128.pdf", type: "조립도", img: "img/11/c128.jpg" },
        { name: "C129 초고속 스케이트보드", file: "pdf/11/c129.pdf", type: "조립도", img: "img/11/c129.jpg" }
      ]},
      { title: "전체 조립도 (한 파일)", items: [
        { name: "컴퓨터 사이언스 & AI 11+ 전체", file: "pdf/11/all.pdf", type: "전체", note: "용량이 커서 열리는 데 시간이 걸려요" }
      ]}
    ]
  }
};
