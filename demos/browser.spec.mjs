import { test, expect } from '@playwright/test';
const base='http://127.0.0.1:8000/demos/';
test('ProofStack indexes examples, ranks passages and exports', async ({page})=>{
  await page.goto(base+'proofstack.html');
  await page.getByRole('button',{name:'Load synthetic examples'}).click();
  await page.locator('#query').fill('retention customer records');
  await page.getByRole('button',{name:'Find evidence'}).click();
  await expect(page.locator('#results')).toContainText('90 days');
  const download=page.waitForEvent('download');
  await page.getByRole('button',{name:'Export Markdown'}).click();
  expect((await download).suggestedFilename()).toBe('proofstack-evidence.md');
  await page.getByRole('button',{name:'Clear library'}).click();
  await expect(page.locator('#libraryStatus')).toContainText('0 documents');
});
test('AirKeys manual typing works with camera off', async ({page})=>{
  await page.goto(base+'airkeys.html');
  await page.getByRole('button',{name:'H',exact:true}).click();
  await page.getByRole('button',{name:'I',exact:true}).click();
  await expect(page.locator('#out')).toHaveValue('HI');
  await page.getByRole('button',{name:'Backspace',exact:true}).click();
  await expect(page.locator('#out')).toHaveValue('H');
  await page.getByRole('button',{name:'Clear',exact:true}).click();
  await expect(page.locator('#out')).toHaveValue('');
  await expect(page.locator('#tracking')).toContainText('Camera off');
});
test('FrameBrief filters captions, creates clip plan and exports',async({page})=>{
  await page.goto(base+'framebrief.html');
  await page.getByRole('button',{name:'Load synthetic transcript'}).click();
  await page.getByRole('button',{name:'Generate clip plan'}).click();
  await expect(page.locator('#results .clip')).toHaveCount(3);
  await expect(page.locator('#results')).toContainText('Security controls');
  const download=page.waitForEvent('download');
  await page.getByRole('button',{name:'Export JSON'}).click();
  expect((await download).suggestedFilename()).toBe('framebrief-clips.json');
});
test('Demo pages work at mobile widths without horizontal overflow',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  for(const path of ['proofstack.html','airkeys.html','framebrief.html']){
    await page.goto(base+path);
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
  }
});
