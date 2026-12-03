import { chromium } from '@playwright/test';
import { readFile } from 'node:fs/promises';
const avatar = (await readFile(new URL('../public/avatar-circle.png', import.meta.url))).toString('base64');
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(`<!doctype html><html lang="zh-CN"><meta charset="utf-8"><style>
*{box-sizing:border-box}body{margin:0;font-family:Arial,'Microsoft YaHei',sans-serif;color:#292735;background:#faf8fb}.card{height:630px;padding:65px 72px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 90% 35%,#d8f0fc 0,transparent 45%),radial-gradient(ellipse at 85% 90%,#f9dce8,transparent 50%)}.brand{display:flex;align-items:center;gap:18px;font-size:30px;letter-spacing:-1px}.brand img{width:64px;height:64px}.eyebrow{margin-top:52px;letter-spacing:4px;font-size:13px;color:#797186}h1{font-size:52px;line-height:1.5;margin:20px 0}h1 span{color:#9c8dc2}.note{font-size:20px;color:#776d81}.url{margin-top:36px;font-size:17px;letter-spacing:2px;color:#797186}.planet{position:absolute;right:80px;top:200px;width:260px;height:260px;border-radius:50%;background:linear-gradient(#5bcefa 20%,#f5a9b8 20% 40%,#fff 40% 60%,#f5a9b8 60% 80%,#5bcefa 80%);transform:rotate(-12deg);display:grid;place-items:center;box-shadow:0 25px 60px #cbb5d33a;font-size:72px;color:#766684}.line{position:absolute;bottom:0;left:0;right:0;height:8px;background:linear-gradient(90deg,#5bcefa,#f5a9b8)}
</style><div class="card"><div class="brand"><img src="data:image/png;base64,${avatar}">SakuraMikku.</div><div class="eyebrow">CODE · CURIOSITY · EVERYDAY LIFE</div><h1>在代码里探索，<br>在生活里<span>绽放。</span></h1><div class="note">技术、穿搭与日常，记录每一种自在。</div><div class="url">blog.syjx.space</div><div class="planet">&lt;/&gt;</div><div class="line"></div></div></html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: new URL('../public/social-cover.png', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1') });
} finally { await browser.close(); }
