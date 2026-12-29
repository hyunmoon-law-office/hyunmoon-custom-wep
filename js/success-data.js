/**
 * Success Cases Data
 * Categories: 'divorce', 'criminal', 'civil'
 */
const SUCCESS_DATA = [
    // Divorce Cases
    {
        id: 11,
        category: "divorce",
        badge: "이혼 · 재산분할",
        title: "재산분할 포기 각서에도 위자료 없이 이혼, 재산분할 1억 원 확보",
        summary: "부정행위 의혹으로 재산분할 포기 각서까지 쓴 불리한 상황에서 상간 청구의 입증 부족을 다투어 방어하고, 사전 포기의 효력 한계와 기여도를 주장해 1억 원을 확보했습니다.",
        result: "재산분할 1억 원",
        date: "2026.12.14"
    },
    {
        id: 1,
        category: "divorce",
        badge: "재산분할",
        title: "혼인 기간 2년, 아파트 지분 50% 방어",
        summary: "법리적 주장을 통해 상대방의 기여도를 낮추고 의뢰인의 재산을 지켜냈습니다.",
        result: "재산분할 50% 방어",
        date: "2024.01.20"
    },
    {
        id: 2,
        category: "divorce",
        badge: "양육권",
        title: "남편의 양육권 청구 기각, 친권 및 양육권 확보",
        summary: "자녀와의 유대감 입증과 양육 환경의 우수성을 적극 주장하여 양육권을 가져왔습니다.",
        result: "양육권/친권 승소",
        date: "2024.01.15"
    },
    {
        id: 3,
        category: "divorce",
        badge: "위자료",
        title: "부정행위 증거 부족에도 위자료 3,000만원 인정",
        summary: "간접 증거들을 논리적으로 조합하여 부정행위를 입증, 통상보다 높은 위자료를 인정받았습니다.",
        result: "위자료 3,000만원 승소",
        date: "2023.12.28"
    },
    {
        id: 4,
        category: "divorce",
        badge: "재산분할",
        title: "전업주부 혼인 기간 10년, 기여도 40% 인정",
        summary: "가사 노동과 자녀 양육의 경제적 가치를 법리적으로 입증하여 높은 기여도를 인정받았습니다.",
        result: "재산 40% 분할",
        date: "2023.12.10"
    },

    // Criminal Cases
    {
        id: 12,
        category: "criminal",
        badge: "형사 · 마약",
        title: "대마 흡연 혐의 외국인, 공범 구속 사안에서 집행유예 선고",
        summary: "다른 피고인들이 구속된 중한 사안이었으나, 초기부터 사실관계를 정리하고 수사에 적극 협조한 점과 유리한 양형 사유를 설득력 있게 소명해 실형을 피했습니다.",
        result: "집행유예",
        date: "2026.12.30"
    },
    {
        id: 5,
        category: "criminal",
        badge: "성범죄",
        title: "강제추행 혐의, CCTV 분석을 통한 무혐의 입증",
        summary: "사건 당시 CCTV 영상을 정밀 분석하여 신체 접촉이 없었음을 증명했습니다.",
        result: "혐의없음(증거불충분)",
        date: "2024.01.05"
    },
    {
        id: 6,
        category: "criminal",
        badge: "사기",
        title: "보이스피싱 현금 수거책, 집행유예 선처",
        summary: "미필적 고의는 인정되나 범죄 수익을 취득하지 않았음을 주장하여 실형을 면했습니다.",
        result: "집행유예",
        date: "2023.12.20"
    },
    {
        id: 7,
        category: "criminal",
        badge: "음주운전",
        title: "음주운전 2회, 벌금형 선처",
        summary: "대리기사를 부른 내역 등 참작 사유를 적극 피력하여 실형 위기를 넘겼습니다.",
        result: "벌금형",
        date: "2023.11.30"
    },

    // Civil Cases
    {
        id: 13,
        category: "civil",
        badge: "민사 · 손해배상",
        title: "층간소음 손해배상 청구, 가족 4명 각 1,000만 원 인정",
        summary: "층간소음으로 정신적 피해를 입은 가족 4명을 대리해 손해배상 청구 소송을 진행했고, 가족 구성원 전원이 각 1,000만 원씩 총 4,000만 원을 인정받았습니다.",
        result: "총 4,000만 원 인정",
        date: "2026.12.30"
    },
    {
        id: 8,
        category: "civil",
        badge: "손해배상",
        title: "누수 피해 손해배상 청구, 전액 인용",
        summary: "전문 감정 신청을 통해 누수 원인을 명확히 밝히고 인테리어 복구 비용 전액을 받아냈습니다.",
        result: "청구 금액 전액 인용",
        date: "2024.01.10"
    },
    {
        id: 9,
        category: "civil",
        badge: "부동산",
        title: "임대차 보증금 반환 소송, 지연이자까지 회수",
        summary: "내용증명 발송과 가압류 신청을 병행하여 임대인을 압박, 보증금 전액과 이자를 회수했습니다.",
        result: "보증금+이자 전액 회수",
        date: "2023.12.15"
    },
    {
        id: 10,
        category: "civil",
        badge: "채권추심",
        title: "공사대금 5천만원 미지급, 강제집행 성공",
        summary: "채무자의 숨겨진 계좌를 찾아내어 공사대금 전액을 강제집행했습니다.",
        result: "전액 회수",
        date: "2023.11.20"
    }
];
