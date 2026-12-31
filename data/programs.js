/* global globalThis, module */
(function (root) {
  "use strict";

  const CATEGORIES = [
    { id: "all", label: "전체 보기" },
    { id: "mind", label: "마음 돌봄·상담" },
    { id: "medical", label: "치료비·의료비" },
    { id: "living", label: "생계·돌봄·직장" },
    { id: "youth", label: "청소년·학생" }
  ];

  const PROGRAMS = [
    {
      id: "crisis-counseling",
      category: "mind",
      tags: ["가족 가능", "무료 상담", "위기개입"],
      title: "지역 센터 위기상담 및 사례관리",
      summary: "자살 시도자뿐 아니라 정서적 위기나 자살 위험이 있는 가족도 지역 센터에서 상담을 받을 수 있습니다.",
      target: "자살 시도자 본인 및 자살 위험·정서적 위기가 있는 가족",
      benefit: "전문 위기상담(8회 기준) 및 지역사회 복지·의료 서비스 연계 사례관리",
      howToApply: "거주지 관할 자살예방센터 또는 정신건강복지센터에 전화·방문 신청(109 또는 1577-0199로 연결 가능)",
      contacts: [
        { label: "자살예방 상담전화 109", tel: "109" },
        { label: "정신건강 위기상담 1577-0199", tel: "1577-0199" }
      ],
      sources: [
        {
          label: "보건복지부 2026년 자살예방사업 안내",
          url: "https://www.mohw.go.kr/board.es?mid=a10411010300&bid=0019&act=view&list_no=1489837"
        }
      ],
      note2027: null
    },
    {
      id: "mind-investment-voucher",
      category: "mind",
      tags: ["가족 가능", "바우처", "심리상담"],
      title: "정신건강 심리상담 바우처 (전국민 마음투자 지원사업)",
      summary: "우울·불안 등으로 전문 심리상담이 필요한 경우 가족 본인도 1:1 대면 상담 바우처를 신청할 수 있습니다.",
      target: "정신건강복지센터·대학교 상담센터 등의 의뢰서, 의료기관 진단서·소견서 보유자 또는 국가건강검진(PHQ-9) 10점 이상 등",
      benefit: "1회 최소 50분 이상, 총 8회 1:1 대면 심리상담 바우처(소득 수준별 차등 지원, 본인부담금 발생 가능)",
      howToApply: "구비서류 지참 후 읍·면·동 행정복지센터 방문 신청 또는 복지로 온라인 신청(만 19세 이상 본인)",
      contacts: [
        { label: "보건복지상담센터 129", tel: "129" }
      ],
      sources: [
        {
          label: "복지로 정신건강 심리상담 바우처 안내",
          url: "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005567&wlfareInfoReldBztpCd=01"
        }
      ],
      note2027: "지자체 예산 소진 시 조기 마감될 수 있으므로 신청 전 관할 보건소·행정복지센터에 확인하세요."
    },
    {
      id: "attempt-medical-cost",
      category: "medical",
      tags: ["소득 기준 없음", "응급실 연계", "연 100만 원"],
      title: "자살 시도자 치료비 지원",
      summary: "응급실 내원 후 사후관리에 동의하면 소득 조건 없이 응급·신체·정신과 치료비를 지원받을 수 있습니다.",
      target: "생명사랑위기대응센터가 설치된 응급실에 내원해 사후관리(사례관리)에 동의·등록한 자(미설치 응급실은 15~34세 청년층 연계 등 지침 확인)",
      benefit: "응급처치비, 신체적 손상 치료비(외래·입원), 정신건강의학과 진료비·약제비 등 1인당 연 최대 100만 원(소득 기준 없음)",
      howToApply: "치료받은 병원의 생명사랑위기대응센터 또는 거주지 정신건강복지센터·자살예방센터에 문의",
      contacts: [
        { label: "자살예방 상담전화 109", tel: "109" },
        { label: "보건복지상담센터 129", tel: "129" }
      ],
      sources: [
        {
          label: "보건복지부 2026년 자살예방사업 안내",
          url: "https://www.mohw.go.kr/board.es?mid=a10411010300&bid=0019&act=view&list_no=1489837"
        },
        {
          label: "한국생명존중희망재단",
          url: "https://www.kfsp.or.kr/"
        }
      ],
      note2027: "제6차 자살예방기본계획에 따라 지원 한도를 연 150만 원으로 인상하는 방안이 추진 중입니다. 시행 시기와 세부 기준은 담당 기관에 확인하세요."
    },
    {
      id: "student-medical-voucher",
      category: "youth",
      tags: ["초·중·고 학생", "최대 300만 원+", "교육청"],
      title: "학생 마음바우처 (정신건강 위기학생 치료비 지원)",
      summary: "초·중·고등학생이 자살 시도나 정신건강 위기를 겪을 때 교육청을 통해 진료비와 상담비를 지원받을 수 있습니다.",
      target: "자살 시도 학생(신체 상해 동반 포함), 정서·행동특성검사 관심군 및 전문 치료가 필요한 초·중·고 학생",
      benefit: "정신건강 진료·약제·검사·상담비 1인당 300만 원 이내, 자살 시도 신체 상해 치료비 추가 300만 원 이내(시·도교육청별 세부 한도·기준 상이)",
      howToApply: "학교 Wee클래스 또는 관할 교육지원청 Wee센터 문의(일부 교육청은 보호자가 학교를 거치지 않고 직접 신청 가능)",
      contacts: [
        { label: "청소년 상담전화 1388", tel: "1388" },
        { label: "자살예방 상담전화 109", tel: "109" }
      ],
      sources: [
        {
          label: "교육부 Wee 포털",
          url: "https://www.wee.go.kr/"
        },
        {
          label: "교육부 공식 누리집",
          url: "https://www.moe.go.kr/"
        }
      ],
      note2027: "지원 항목과 상한액, 학교 경유 여부는 관할 시·도교육청 지침마다 다르므로 해당 교육지원청 Wee센터에 먼저 확인하세요."
    },
    {
      id: "youth-counseling-channels",
      category: "youth",
      tags: ["문자·앱 상담", "24시간", "청소년·보호자"],
      title: "청소년 위기상담·Wee센터·문자 상담(다들어줄개)",
      summary: "전화가 부담스러운 청소년과 자녀를 돌보는 보호자 모두 무료로 상담과 병원 연계를 받을 수 있습니다.",
      target: "만 9~24세 청소년 및 보호자",
      benefit: "24시간 전화·문자·모바일 상담, 학교 적응 지원, 지역 Wee센터 전문상담 및 의료기관 연계",
      howToApply: "청소년전화 1388, 자살예방상담 109(전화·문자), 청소년 모바일상담 '다들어줄개' 앱 또는 관할 교육지원청 Wee센터 연락",
      contacts: [
        { label: "청소년 상담전화 1388", tel: "1388" },
        { label: "자살예방 상담전화 109", tel: "109" }
      ],
      sources: [
        {
          label: "교육부 Wee 포털",
          url: "https://www.wee.go.kr/"
        }
      ],
      note2027: null
    },
    {
      id: "mental-illness-medical-cost",
      category: "medical",
      tags: ["응급·행정입원", "연 450만 원", "본인부담금"],
      title: "정신질환자 치료비 지원 (응급·행정입원 및 발병 초기)",
      summary: "자·타해 위험으로 응급·행정입원을 했거나 발병 초기 치료가 필요한 경우 본인부담금을 지원합니다.",
      target: "응급·행정입원 환자(소득 무관), 정신건강의학과 진단 5년 이내 발병 초기 환자, 외래치료 지원 명령 대상자 등(일부 유형은 소득 기준 적용)",
      benefit: "진찰료·입원료·약제비·검사료 등 본인일부부담금 1인당 연간 최대 450만 원 한도",
      howToApply: "주소지 관할 보건소 또는 정신건강복지센터 방문 신청",
      contacts: [
        { label: "보건복지상담센터 129", tel: "129" }
      ],
      sources: [
        {
          label: "복지로 정신질환자 치료비 지원사업",
          url: "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00006241&wlfareInfoReldBztpCd=01"
        }
      ],
      note2027: "제6차 자살예방기본계획에 따라 응급입원료 지원 상한을 600만 원으로 단계 확대하는 방안이 추진 중입니다."
    },
    {
      id: "catastrophic-medical-expense",
      category: "medical",
      tags: ["고액 의료비", "50~80% 지원", "연 5,000만 원"],
      title: "재난적의료비 지원",
      summary: "장기 입원이나 수술 등으로 가계가 감당하기 어려운 고액 의료비가 나왔을 때 본인부담금 일부를 지원합니다.",
      target: "기준 중위소득 100% 이하 가구(재산 기준 충족, 소득 초과 시 개별 심사 가능)",
      benefit: "소득 구간에 따라 의료비 본인부담금의 50~80% 지원(연간 최대 5,000만 원 한도)",
      howToApply: "퇴원(최종 진료) 다음 날부터 180일 이내 국민건강보험공단 지사 방문 신청(입원 중 사전 신청도 가능)",
      contacts: [
        { label: "국민건강보험공단 1577-1000", tel: "1577-1000" },
        { label: "보건복지상담센터 129", tel: "129" }
      ],
      sources: [
        {
          label: "국민건강보험공단",
          url: "https://www.nhis.or.kr/"
        },
        {
          label: "복지로",
          url: "https://www.bokjiro.go.kr/"
        }
      ],
      note2027: null
    },
    {
      id: "health-insurance-coverage",
      category: "medical",
      tags: ["건강보험", "치료비 부담 완화"],
      title: "자살 시도 치료 시 건강보험 적용 안내",
      summary: "정신질환에 의한 자살 시도라면 건강보험 급여가 적용됩니다.",
      target: "우울증 등 정신질환으로 인해 자살을 시도하여 응급·입원·외래 치료를 받는 환자",
      benefit: "건강보험 급여 적용(단, 정신질환 없이 명백한 고의로 확인되는 경우에는 급여가 제한될 수 있으므로 주치의 소견 및 병원 원무과 확인 필요)",
      howToApply: "진료 병원 원무과 또는 국민건강보험공단 고객센터에 급여 적용 여부 확인",
      contacts: [
        { label: "국민건강보험공단 1577-1000", tel: "1577-1000" }
      ],
      sources: [
        {
          label: "보건복지부 건강보험 적용 공식 발표(2007)",
          url: "https://www.mohw.go.kr/board.es?act=view&bid=0027&list_no=41313&mid=a10503000000&nPage=1107&tag="
        }
      ],
      note2027: null
    },
    {
      id: "emergency-welfare",
      category: "living",
      tags: ["가족 대상 명시", "선지원 후조사", "생계·의료·주거"],
      title: "긴급복지지원 (생계·의료·주거)",
      summary: "보건복지부 고시에 '자살을 시도한 자 또는 그의 가족'이 법정 위기사유로 명시되어 있습니다.",
      target: "자살을 시도한 자 또는 그의 가족으로, 자살예방센터·정신건강복지센터·보건소 등의 추천과 소득(기준 중위소득 75% 이하)·재산 기준을 충족하는 가구",
      benefit: "생계비·의료비·주거비 등 긴급 지원('선지원 후조사' 원칙으로 신속 지원 후 사후 심사)",
      howToApply: "지역 센터·보건소 추천 논의 후 시·군·구청 또는 읍·면·동 행정복지센터, 보건복지상담센터(129) 신청",
      contacts: [
        { label: "보건복지상담센터 129", tel: "129" }
      ],
      sources: [
        {
          label: "복지로 긴급복지지원 안내",
          url: "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00003180&wlfareInfoReldBztpCd=01"
        },
        {
          label: "제6차 자살예방기본계획 정책브리핑",
          url: "https://www.korea.kr/news/policyNewsView.do?newsId=148974641"
        }
      ],
      note2027: "2027년 1월 1일부터 기준중위소득 인상에 따라 생계지원금이 조정되며, 급한 위기가구에 약 30만 원을 선지원하는 방안이 추진됩니다."
    },
    {
      id: "emergency-care",
      category: "living",
      tags: ["돌봄 공백", "방문 돌봄·가사", "최대 72시간"],
      title: "긴급돌봄 지원사업",
      summary: "가족의 입원이나 부상, 주 돌봄자의 부재로 갑자기 집안 돌봄에 공백이 생겼을 때 전문 인력이 방문합니다.",
      target: "질병·부상 또는 주 돌봄자의 입원 등으로 긴급하게 돌봄 공백이 발생했으나 기존 제도를 즉시 쓰기 어려운 가구",
      benefit: "재가 돌봄, 가사 지원(식사·청소·세탁), 이동 지원 서비스(최대 72시간 범위 내, 소득 수준별 본인부담 차등)",
      howToApply: "긴급돌봄 대표번호(1522-0365), 129 또는 읍·면·동 행정복지센터 신청",
      contacts: [
        { label: "긴급돌봄 1522-0365", tel: "1522-0365" },
        { label: "보건복지상담센터 129", tel: "129" }
      ],
      sources: [
        {
          label: "복지로 긴급돌봄 지원사업",
          url: "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00005442&wlfareInfoReldBztpCd=01"
        }
      ],
      note2027: null
    },
    {
      id: "on-family-bodeum",
      category: "living",
      tags: ["위기가족 사례관리", "가족상담", "가족센터"],
      title: "온가족보듬사업 (지역 가족센터)",
      summary: "위기를 겪는 가족이 관계를 회복하고 일상으로 돌아올 수 있도록 상담과 사례관리를 지원합니다.",
      target: "취약가족, 긴급·위기가족 등 복합적인 어려움을 겪는 가족",
      benefit: "개인·부부·부모자녀 가족상담, 가족 기능 회복 프로그램, 사례관리 및 지역 복지자원 연계",
      howToApply: "가족전용상담전화(1577-9337) 또는 거주지 시·군·구 가족센터 문의",
      contacts: [
        { label: "가족전용상담전화 1577-9337", tel: "1577-9337" }
      ],
      sources: [
        {
          label: "복지로 온가족보듬사업",
          url: "https://www.bokjiro.go.kr/ssis-tbu/twataa/wlfareInfo/moveTWAT52011M.do?wlfareInfoId=WLF00001098&wlfareInfoReldBztpCd=01"
        }
      ],
      note2027: null
    },
    {
      id: "family-care-leave",
      category: "living",
      tags: ["근로자 권리", "휴가 연 10일", "휴직 연 90일"],
      title: "가족돌봄휴가 · 가족돌봄휴직",
      summary: "가족의 질병·사고로 돌봄이 필요한 근로자가 직장에서 법적으로 보장받는 휴가·휴직 제도입니다.",
      target: "조부모·부모·배우자·배우자의 부모·자녀·손자녀를 돌봐야 하는 근로자(법에서 정한 거부·시기변경 예외 사유 있음)",
      benefit: "가족돌봄휴가 연 최장 10일(1일 단위 사용), 가족돌봄휴직 연 최장 90일(휴가 기간 포함, 1회 30일 이상 분할 사용). 법적 무급 원칙(사내 유급 규정 확인), 불리한 처우 금지",
      howToApply: "돌봄 사유와 기간을 적은 신청서 및 증빙서류를 직장 인사 담당 부서에 제출",
      contacts: [
        { label: "고용노동부 상담센터 1350", tel: "1350" }
      ],
      sources: [
        {
          label: "남녀고용평등법 제22조의2 (국가법령정보센터)",
          url: "https://www.law.go.kr/"
        }
      ],
      note2027: null
    }
  ];

  const payload = { CATEGORIES, PROGRAMS };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = payload;
  }
  root.FAMILY_SUPPORT_DATA = Object.assign(root.FAMILY_SUPPORT_DATA || {}, payload);
})(typeof globalThis !== "undefined" ? globalThis : this);
