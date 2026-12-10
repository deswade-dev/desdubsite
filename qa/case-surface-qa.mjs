import { chromium, webkit } from 'playwright';
for(const engine of [chromium,webkit]){
 const browser=await engine.launch();
 for(const viewport of [{width:390,height:844},{width:844,height:390},{width:1440,height:900}]){
 const page=await browser.newPage({viewport,reducedMotion:'reduce'});
 await page.goto('http://127.0.0.1:8765/case-studies.html');
 const read=()=>page.evaluate(()=>({header:document.querySelector('header').getBoundingClientRect().top,root:window.scrollY,surface:document.getElementById('case-chapters').scrollTop}));
 const check=async()=>{const r=await read();if(Math.abs(r.header)>1||Math.abs(r.root)>1)throw Error('Header or document moved '+JSON.stringify(r));return r;};
 await check();
 await page.locator('#gallery-intro').hover();await page.mouse.wheel(0,250);await page.waitForTimeout(250);const gallery=await check();if(gallery.surface<10)throw Error('Gallery not reached');
 await page.locator('#wcfcc .project-expand').click();await page.locator('dialog.is-visible').waitFor();await page.locator('dialog .panel-scroller').evaluate(el=>el.scrollTop=el.scrollHeight);await check();
 await page.locator('.project-dialog-close').click();await page.waitForTimeout(350);const restored=await check();if(Math.abs(restored.surface-gallery.surface)>3)throw Error('Gallery not restored');
 await page.locator('.gallery-controls').hover();await page.mouse.wheel(0,250);await page.waitForTimeout(250);const footer=await check();if(footer.surface<=gallery.surface)throw Error('Invitation not reached');
 await page.locator('#more').hover();await page.mouse.wheel(0,-250);await page.waitForTimeout(250);const back=await check();if(Math.abs(back.surface-gallery.surface)>3)throw Error('Reverse snapping failed');
 await page.close();
 }
 await browser.close();
}
