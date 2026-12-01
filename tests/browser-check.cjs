const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
(async () => {
  fs.mkdirSync('preview', {recursive:true});
  const browser=await chromium.launch();
  try {
    for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
      const page=await browser.newPage({viewport});
      const errors=[];
      page.on('pageerror', e=>errors.push(e.message));
      await page.goto('http://127.0.0.1:8765/',{waitUntil:'domcontentloaded'});
      await page.locator('#project-grid article').first().waitFor();
      assert.equal(await page.locator('main > section').count(),8);
      assert.equal(await page.locator('#career details').count(),4);
      assert.equal(await page.locator('#project-grid article').count(),6);
      await page.locator('[data-lang="en"]').click();
      assert.equal(await page.locator('html').getAttribute('lang'),'en');
      assert.equal(await page.locator('#experience h2').textContent(),'Professional Experience');
      await page.reload({waitUntil:'domcontentloaded'});
      await page.locator('#project-grid article').first().waitFor();
      assert.equal(await page.locator('html').getAttribute('lang'),'en');
      await page.locator('#all-projects').click();
      assert.equal(await page.locator('#project-grid article').count(),15);
      for(const [filter,count] of Object.entries({events:3,development:4,operations:7,business:5,marketing:5,digital:6})){
        await page.locator('[data-filter="'+filter+'"]').click();
        assert.equal(await page.locator('#project-grid article').count(),count,filter);
      }
      await page.locator('#project-grid details summary').first().click();
      assert.equal(await page.locator('#project-grid details').first().getAttribute('open'),'');
      await page.locator('[data-lang="fr"]').click();
      assert.equal(await page.locator('#experience h2').textContent(),'Expériences professionnelles');
      await page.locator('#career details summary').first().click();
      assert.equal(await page.locator('#career details').first().getAttribute('open'),'');
      if(viewport.width===390){
        await page.locator('#menu').click();
        assert.equal(await page.locator('#menu').getAttribute('aria-expanded'),'true');
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('#menu').getAttribute('aria-expanded'),'false');
      }
      assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1),true,'horizontal overflow');
      assert.deepEqual(errors,[]);
      await page.locator('[data-filter="all"]').click();
      await page.evaluate(()=>scrollTo(0,0));
      await page.screenshot({path:'preview/portfolio-'+viewport.width+'.png',fullPage:true,animations:'disabled'});
      console.log('PASS',viewport.width);
      await page.close();
    }
  }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)});
