/* global globalThis, module */
(function (root) {
  "use strict";

  const REGIONAL_CENTERS = [
    {
      region: "서울",
      area: "수도권",
      name: "서울시정신건강복지센터 / 서울시자살예방센터",
      phones: [
        { label: "정신건강 02-3444-9934", tel: "02-3444-9934" },
        { label: "자살예방 02-3458-1000", tel: "02-3458-1000" }
      ]
    },
    {
      region: "인천",
      area: "수도권",
      name: "인천광역정신건강복지센터 / 인천광역시자살예방센터",
      phones: [
        { label: "정신건강 032-468-9911", tel: "032-468-9911" },
        { label: "자살예방 032-468-9917", tel: "032-468-9917" }
      ]
    },
    {
      region: "경기",
      area: "수도권",
      name: "경기도정신건강복지센터 / 경기도자살예방센터",
      phones: [
        { label: "정신건강 031-212-0432", tel: "031-212-0432" },
        { label: "자살예방 031-212-0437", tel: "031-212-0437" }
      ]
    },
    {
      region: "부산",
      area: "영남권",
      name: "부산광역정신건강복지센터",
      phones: [{ label: "051-242-2575", tel: "051-242-2575" }]
    },
    {
      region: "대구",
      area: "영남권",
      name: "대구광역정신건강복지센터",
      phones: [{ label: "053-256-0199", tel: "053-256-0199" }]
    },
    {
      region: "울산",
      area: "영남권",
      name: "울산광역정신건강복지센터",
      phones: [{ label: "052-716-7199", tel: "052-716-7199" }]
    },
    {
      region: "경북",
      area: "영남권",
      name: "경상북도정신건강복지센터",
      phones: [{ label: "054-748-6400", tel: "054-748-6400" }]
    },
    {
      region: "경남",
      area: "영남권",
      name: "경상남도정신건강복지센터",
      phones: [{ label: "055-239-1400", tel: "055-239-1400" }]
    },
    {
      region: "대전",
      area: "충청권",
      name: "대전광역정신건강복지센터",
      phones: [{ label: "042-486-0005", tel: "042-486-0005" }]
    },
    {
      region: "세종",
      area: "충청권",
      name: "세종시정신건강복지센터 (자살예방팀)",
      phones: [
        { label: "대표 044-865-5225", tel: "044-865-5225" },
        { label: "자살예방팀 044-863-9419", tel: "044-863-9419" }
      ]
    },
    {
      region: "충북",
      area: "충청권",
      name: "충청북도광역정신건강복지센터",
      phones: [{ label: "043-217-0597", tel: "043-217-0597" }]
    },
    {
      region: "충남",
      area: "충청권",
      name: "충청남도광역정신건강복지센터 / 광역자살예방센터",
      phones: [
        { label: "정신건강 041-633-9183", tel: "041-633-9183" },
        { label: "자살예방 041-566-9184", tel: "041-566-9184" }
      ]
    },
    {
      region: "광주",
      area: "호남권",
      name: "광주광역정신건강복지센터",
      phones: [{ label: "062-600-1930", tel: "062-600-1930" }]
    },
    {
      region: "전북",
      area: "호남권",
      name: "전북광역정신건강복지센터",
      phones: [{ label: "063-251-0650", tel: "063-251-0650" }]
    },
    {
      region: "전남",
      area: "호남권",
      name: "전남광역정신건강복지센터",
      phones: [{ label: "061-350-1700", tel: "061-350-1700" }]
    },
    {
      region: "강원",
      area: "강원·제주",
      name: "강원특별자치도광역정신건강복지센터",
      phones: [{ label: "033-251-1970", tel: "033-251-1970" }]
    },
    {
      region: "제주",
      area: "강원·제주",
      name: "제주특별자치도광역정신건강복지센터",
      phones: [{ label: "064-717-3000", tel: "064-717-3000" }]
    }
  ];

  const payload = { REGIONAL_CENTERS };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = payload;
  }
  root.FAMILY_SUPPORT_DATA = Object.assign(root.FAMILY_SUPPORT_DATA || {}, payload);
})(typeof globalThis !== "undefined" ? globalThis : this);
