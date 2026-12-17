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
    expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),path+' should fit viewport').toBeTruthy();
  }
});


test('workspace showcases all projects with matching demo links and keyboard depth controls', async ({page})=>{
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('http://127.0.0.1:8000/');
  await expect(page.locator('#ws-stage')).toBeVisible();
  await expect(page.locator('.ws-tab')).toHaveCount(6);
  await page.getByRole('button',{name:'02 Orbit'}).click();
  await expect(page.locator('#ws-project-name')).toHaveText('Orbit');
  await expect(page.locator('#ws-open')).toHaveAttribute('href','https://harshith-orbit-analytics.onrender.com');
  await page.getByRole('button',{name:'03 ProofStack'}).click();
  await expect(page.locator('#ws-open')).toHaveAttribute('href','demos/proofstack.html');
  await page.locator('#ws-stage').focus();
  await page.keyboard.press('ArrowRight');
  expect(await page.locator('#ws-assembly').evaluate(e=>e.style.getPropertyValue('--ws-y'))).toBe('3deg');
  await page.locator('#ws-reset').click();
  expect(await page.locator('#ws-assembly').evaluate(e=>e.style.getPropertyValue('--ws-y'))).toBe('0deg');
  await expect(page.locator('.diagram')).toHaveCount(6);
  await expect(page.locator('.console-body')).toContainText('Python · Java · C · C++');
  await page.setViewportSize({width:390,height:844});
  await expect(page.locator('#ws-stage')).toBeVisible();
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBeTruthy();
});

test('all six projects have accessible case studies and source-check links', async ({page})=>{
  await page.goto('http://127.0.0.1:8000/');
  const cases=page.locator('.case-study');
  await expect(cases).toHaveCount(6);
  for(let i=0;i<6;i++){
    const study=cases.nth(i);
    await study.locator('summary').click();
    await expect(study.locator('dt').filter({hasText:'Technical decisions'})).toBeVisible();
    await expect(study.locator('.case-proof')).toHaveAttribute('href',/^https:\/\/github\.com\//);
    await study.locator('summary').click();
  }
});

test('ProofStack indexes a pasted document and rejects empty keyword searches',async({page})=>{
 await page.goto(base+'proofstack.html');
 await page.getByText('Add a text note',{exact:true}).click();
 await page.locator('#noteName').fill('Operations note');
 await page.locator('#noteText').fill('Production releases require an approved rollback plan.');
 await page.getByRole('button',{name:'Index note'}).click();
 await page.locator('#query').fill('rollback'); await page.getByRole('button',{name:'Find evidence'}).click();
 await expect(page.locator('#results')).toContainText('approved rollback plan');
 await page.locator('#query').fill('the and'); await page.getByRole('button',{name:'Find evidence'}).click();
 await expect(page.locator('#export')).toBeDisabled();
});
test('FrameBrief clears old results when a replacement transcript is invalid',async({page})=>{
 await page.goto(base+'framebrief.html');
 await page.locator('#sample').click();await page.getByRole('button',{name:'Generate clip plan'}).click();
 await expect(page.locator('#export')).toBeEnabled();
 await page.locator('#captionFile').setInputFiles({name:'invalid.srt',mimeType:'text/plain',buffer:Buffer.from('invalid')});
 await expect(page.locator('#export')).toBeDisabled();
 await expect(page.locator('#results .clip')).toHaveCount(0);
});
test('AirKeys exports typed text',async({page})=>{
 await page.goto(base+'airkeys.html');
 await page.locator('#out').fill('Hello');
 const download=page.waitForEvent('download');await page.locator('#save').click();
 expect((await download).suggestedFilename()).toBe('airkeys-text.txt');
});
