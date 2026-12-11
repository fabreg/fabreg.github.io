const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
(async () => {
  const browser = await chromium.launch();
  try {
    for (const [device, viewport] of Object.entries({desktop:{width:1440,height:900}, mobile:{width:390,height:844}})) {
      for (const colorScheme of ['light','dark']) {
        const page = await browser.newPage({viewport,colorScheme});
        for (const [name,url] of Object.entries({home:'/', about:'/about/', contacts:'/contacts/', posts:'/posts/', article:'/posts/garmin-zwift-sync/'})) {
          const response = await page.goto('http://127.0.0.1:8000'+url,{waitUntil:'load'});
          assert(response && response.ok(), name+' did not load');
          await page.locator('h1').first().waitFor({state:'visible'});
          assert(await page.getByText('PrivacyPolicy',{exact:true}).isVisible(), 'Missing privacy link');
          if (name==='about') {
            assert.equal(await page.locator('.about-card').count(),4,'Missing About cards');
            assert.equal(await page.locator('.about-card-icon i').count(),4,'Missing About icons');
            assert.equal(await page.locator('.about-skill-group').count(),4,'Missing skill groups');
            assert.equal(await page.locator('.about-card a[href*="credly.com"]').count(),2,'Missing badge links');
          }
          if (name==='contacts') {
            assert.equal(await page.locator('.contact-row').count(),7,'Missing contact rows');
            assert.equal(await page.locator('.contact-row .about-card-icon i').count(),7,'Missing contact icons');
            assert.equal(await page.locator('.contact-row a').count(),6,'Missing contact links');
            assert.equal(await page.locator('a[href*="twitter.com/riztwi"]').count(),0,'Retired profile still visible');
          }
          if (name==='article') {
            assert(await page.locator('h1').first().textContent().then(s=>s.includes('Garmin Zwift Sync')));
            assert(await page.locator('.resp-sharing-button__link').count() >= 4, 'Sharing buttons missing');
          }
          assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+2), device+' horizontal overflow on '+name);
          await page.screenshot({path:path.join(process.argv[2],device+'-'+colorScheme+'-'+name+'.png'),fullPage:true,timeout:30000});
        }
        await page.close();
      }
    }
  } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exit(1)});
