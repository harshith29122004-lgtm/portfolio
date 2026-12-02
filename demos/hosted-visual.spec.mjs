import { test, expect } from '@playwright/test';
import { mkdir } from 'node:fs/promises';
test.describe.configure({mode:'parallel',timeout:120000});
test.beforeEach(async ({page})=>{await mkdir('hosted-evidence',{recursive:true});await page.setViewportSize({width:1440,height:1000});await page.emulateMedia({reducedMotion:'reduce'});});
test('Atlas returns real reference report',async({page})=>{
  await page.goto('https://harshith-company-research-agent.onrender.com/',{timeout:90000,waitUntil:'domcontentloaded'});
  await page.locator('#company').fill('Microsoft');
  await page.locator('#submit').click();
  await expect(page.locator('#report')).toBeVisible({timeout:50000});
  await expect(page.locator('#mode')).toContainText('Reference research',{timeout:15000});
  await expect(page.locator('#result .source').first()).toBeVisible();
  await page.screenshot({path:'hosted-evidence/atlas.png',fullPage:true});
});
test('Orbit loads real public GitHub analytics',async({page})=>{
  await page.goto('https://harshith-orbit-analytics.onrender.com/',{timeout:90000,waitUntil:'domcontentloaded'});
  const input=page.getByRole('textbox',{name:'GitHub username'});
  await expect(input).toBeVisible({timeout:30000});
  await input.fill('octocat');
  await page.getByRole('button',{name:'Analyze profile'}).click({timeout:45000});
  await expect(page.locator('.handle')).toHaveText('@octocat',{timeout:45000});
  await page.screenshot({path:'hosted-evidence/orbit.png',fullPage:true});
});
test('SpendSense opens synthetic local demo',async({page})=>{
  await page.goto('https://harshith-spendsense.onrender.com/',{timeout:90000,waitUntil:'domcontentloaded'});
  await page.getByRole('button',{name:'Open demo workspace'}).click({timeout:45000});
  await expect(page.getByRole('heading',{name:'Recent Transactions'})).toBeVisible({timeout:30000});
  const sample=await page.evaluate(()=>JSON.parse(localStorage.getItem('transactions_portfolio-demo@example.invalid')||'[]'));
  expect(sample).toHaveLength(5);
  expect(sample.some(t=>t.note==='Synthetic groceries')).toBeTruthy();
  await page.screenshot({path:'hosted-evidence/spendsense.png',fullPage:true});
});
