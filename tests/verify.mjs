import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const { CATEGORIES, PROGRAMS } = require(path.join(rootDir, "data", "programs.js"));
const { REGIONAL_CENTERS } = require(path.join(rootDir, "data", "centers.js"));
const { filterPrograms, filterCenters } = require(path.join(rootDir, "app.js"));
const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
const css = fs.readFileSync(path.join(rootDir, "styles.css"), "utf8");

let passed = 0;

function test(name, fn) {
  fn();
  passed += 1;
  console.log(`PASS: ${name}`);
}

test("All program categories are valid and unique", () => {
  const categoryIds = new Set(CATEGORIES.map((c) => c.id));
  assert.equal(categoryIds.size, CATEGORIES.length, "Category IDs must be unique");
  assert.ok(categoryIds.has("all"), "Must include 'all' category");
  for (const program of PROGRAMS) {
    assert.ok(categoryIds.has(program.category), `Unknown category '${program.category}' on ${program.id}`);
  }
});

test("All 12 support programs have complete verified fields and valid HTTPS sources", () => {
  assert.ok(PROGRAMS.length >= 12, "Expected at least 12 support programs");
  const ids = new Set();
  for (const p of PROGRAMS) {
    assert.ok(p.id && !ids.has(p.id), `Duplicate or empty id: ${p.id}`);
    ids.add(p.id);
    assert.ok(p.title && p.title.length > 2, `Missing title on ${p.id}`);
    assert.ok(p.summary && p.summary.length > 10, `Missing summary on ${p.id}`);
    assert.ok(p.target && p.target.length > 5, `Missing target on ${p.id}`);
    assert.ok(p.benefit && p.benefit.length > 5, `Missing benefit on ${p.id}`);
    assert.ok(p.howToApply && p.howToApply.length > 5, `Missing howToApply on ${p.id}`);
    assert.ok(Array.isArray(p.contacts) && p.contacts.length >= 1, `Missing contacts on ${p.id}`);
    for (const c of p.contacts) {
      assert.match(c.tel, /^[0-9-]+$/, `Invalid phone number '${c.tel}' on ${p.id}`);
    }
    assert.ok(Array.isArray(p.sources) && p.sources.length >= 1, `Missing sources on ${p.id}`);
    for (const s of p.sources) {
      assert.ok(s.label && s.label.length > 1, `Missing source label on ${p.id}`);
      assert.match(s.url, /^https:\/\//, `Source URL must use HTTPS on ${p.id}: ${s.url}`);
    }
  }
});

test("Student treatment support and youth counseling programs are included", () => {
  const youthPrograms = PROGRAMS.filter((p) => p.category === "youth");
  assert.ok(youthPrograms.length >= 2, "Expected at least 2 youth/student support programs");
  assert.ok(
    youthPrograms.some((p) => p.title.includes("학생") && p.benefit.includes("300만 원")),
    "Must include student mental health treatment voucher"
  );
});

test("All 17 South Korean metropolitan cities and provinces are covered in regional centers", () => {
  const expectedRegions = [
    "서울", "부산", "대구", "인천", "광주", "대전", "울산", "세종",
    "경기", "강원", "충북", "충남", "전북", "전남", "경북", "경남", "제주"
  ];
  assert.equal(REGIONAL_CENTERS.length, 17, "Must have all 17 regions");
  const present = new Set(REGIONAL_CENTERS.map((c) => c.region));
  for (const region of expectedRegions) {
    assert.ok(present.has(region), `Missing regional center for ${region}`);
  }
  for (const center of REGIONAL_CENTERS) {
    assert.ok(center.name && center.area, `Incomplete center metadata for ${center.region}`);
    assert.ok(Array.isArray(center.phones) && center.phones.length >= 1, `Missing phone for ${center.region}`);
    for (const phone of center.phones) {
      assert.match(phone.tel, /^0[0-9]{1,2}-[0-9]{3,4}-[0-9]{4}$/, `Invalid regional phone '${phone.tel}'`);
    }
  }
});

test("HTML declares Korean language, landmarks, single H1, skip link, and emergency tel links", () => {
  assert.match(html, /<html lang="ko">/);
  assert.match(html, /<a href="#main-title" class="skip-link visually-hidden">/);
  assert.equal((html.match(/<h1\b/g) || []).length, 1, "Must have exactly one <h1>");
  assert.equal((html.match(/<main\b/g) || []).length, 1, "Must have exactly one <main>");
  assert.match(html, /<header\b/);
  assert.match(html, /<nav aria-label="페이지 바로가기"/);
  assert.match(html, /<footer\b/);
  assert.match(html, /href="tel:119"/);
  assert.match(html, /href="tel:112"/);
  assert.match(html, /href="tel:109"/);
  assert.match(html, /href="tel:1577-0199"/);
  assert.match(html, /href="tel:129"/);
  assert.match(html, /<noscript>/, "Must include <noscript> fallback");
});

test("HTML does not place headings inside <summary> elements and has proper table caption/scope", () => {
  assert.doesNotMatch(html, /<summary>[\s\S]*?<h[1-6]\b/i, "Headings must not be placed inside <summary>");
  assert.match(html, /<caption>전국 17개 시·도 광역 정신건강복지센터 및 자살예방센터 연락처<\/caption>/);
  assert.match(html, /<th scope="col">/);
  assert.match(html, /aria-live="polite"/);
});

test("CSS respects reduced motion, focus-visible, print layout, and avoids external font/CDN trackers", () => {
  assert.match(css, /:focus-visible/);
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /@media print/);
  assert.doesNotMatch(html, /googletagmanager|google-analytics|facebook\.net|cdn\./i);
  assert.doesNotMatch(css, /@import\s+url\(/i);
});

test("Runtime filtering and keyword search return accurate results", () => {
  assert.equal(filterPrograms(PROGRAMS, "all", "").length, PROGRAMS.length);
  const youth = filterPrograms(PROGRAMS, "youth", "");
  assert.ok(youth.length >= 2 && youth.every((p) => p.category === "youth"));

  const voucherMatches = filterPrograms(PROGRAMS, "all", "바우처");
  assert.ok(voucherMatches.length >= 2, "Searching '바우처' should match mental health and student vouchers");

  const leaveMatches = filterPrograms(PROGRAMS, "living", "휴직");
  assert.equal(leaveMatches.length, 1);
  assert.equal(leaveMatches[0].id, "family-care-leave");

  const noMatches = filterPrograms(PROGRAMS, "all", "존재하지않는키워드12345");
  assert.equal(noMatches.length, 0);

  const chungcheong = filterCenters(REGIONAL_CENTERS, "충청권");
  assert.equal(chungcheong.length, 4, "충청권 should include 대전, 세종, 충북, 충남");
  assert.ok(chungcheong.some((c) => c.region === "세종"));
  assert.equal(filterCenters(REGIONAL_CENTERS, "all").length, 17);
});

console.log(`\nAll ${passed} checks passed.`);
