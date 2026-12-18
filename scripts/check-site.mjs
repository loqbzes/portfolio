import assert from 'node:assert/strict';
import { portfolio } from '../app/portfolio-data.ts';

const origin = process.argv[2] ?? 'http://localhost:3000';
const response = await fetch(origin);
assert(response.ok, `Page HTTP ${response.status}`);
const html = await response.text();
const articles = [...html.matchAll(/<article class="project">([\s\S]*?)<\/article>/g)].map(match => match[1]);
assert.equal(articles.length, portfolio.projects.length);
assert.equal(articles.length, 7);
assert(articles.slice(0, 6).every(article => article.includes('class="project-highlight"')));
for (const [index, { title, caseStudy }] of portfolio.projects.entries()) {
  const article = articles[index];
  assert(article.includes(title), `Missing project: ${title}`);
  for (const { label, value } of caseStudy?.metrics ?? []) {
    assert(article.includes(`<dt>${label}</dt><dd>${value}</dd>`), `Missing metric: ${label}`);
  }
  for (const item of caseStudy?.engineering ?? []) {
    assert(article.includes(item), `Missing engineering detail: ${item}`);
  }
}
assert(articles[0].includes('ECS Task에서 실행되는 Celery 워커'));
assert(!html.includes('ECS 워커'));
assert(articles[5].includes('외래 키') && articles[5].includes('테스트용 상담 채널'));
const game = articles.at(-1);
for (const text of ['겨울의 안쪽 / Inside Winter', '개인 프로젝트', '2026.09 — 2026.11', '기획 및 검수', ...portfolio.projects.at(-1).work, '12월에 Windows 버전을 스토브에 출시했습니다.', 'href="https://store.onstove.com/ko/games/106852"']) {
  assert(game.includes(text), `Missing game content: ${text}`);
}
assert(!game.includes('flow-step'));
assert(!game.includes('project-highlight'));
assert(!game.includes('도입 결과'));
assert(!game.includes('정식 출시 전 안정화'));
assert(!game.includes('상용화를 위한 행정 절차'));
assert.equal((html.match(/PDF 다운로드/g) ?? []).length, 1);
const api = await fetch(`${origin}/api/portfolio`, { cache: 'no-store' });
assert(api.ok);
assert(api.headers.get('cache-control')?.includes('no-store'));
assert.deepEqual(await api.json(), portfolio);
console.log('PASS: seven projects, approved game copy, no game highlight, footer PDF button, and latest PDF source API.');
