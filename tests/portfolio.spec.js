import { test, expect } from '@playwright/test';

test('home renders the 2D pixel-art world and navigation', async ({page})=>{
  await page.goto('/');
  await expect(page.getByRole('region',{name:'2D pixel-art portfolio world'})).toBeVisible();
  await expect(page.locator('canvas.pixel-world')).toBeVisible();
  await expect(page.locator('.game-controls')).toHaveCount(0);
  await expect(page.locator('.touch-controls')).toHaveCount(0);
  await expect(page.getByText('WORLD 1 · THE SERVER FORGE')).toBeVisible();
  await expect(page.getByRole('complementary',{name:'Current quest'})).toBeVisible();
  await expect(page.locator('.game-hud')).toBeVisible();
  await expect(page.locator('.hud-progress')).toBeVisible();
  await expect(page.getByRole('button',{name:/MENU/i})).toBeVisible();
  await page.getByRole('button',{name:/MENU/i}).click();
  await expect(page.getByRole('navigation',{name:'Main navigation'}).getByRole('button',{name:'PROJECTS',exact:true})).toBeVisible();
  await expect(page.getByRole('navigation',{name:'Main navigation'}).getByRole('button',{name:'OPEN SOURCE',exact:true})).toBeVisible();
  await page.getByRole('navigation',{name:'Main navigation'}).getByRole('button',{name:'PROJECTS',exact:true}).click();
  await expect(page).toHaveURL(/projects$/);
  await expect(page.getByRole('heading',{name:'Projects'})).toBeVisible();
  await expect(page.getByText('Hydra-Git')).toBeVisible();
  await expect(page.getByText('Clean & Earn')).toBeVisible();
  await expect(page.getByRole('heading',{name:'DivyaDrishti'})).toBeVisible();
});
test('rocket arrival offers a forge quest interaction and skip',async({page})=>{
  await page.goto('/');
  await expect(page.getByRole('heading',{name:'Harsimrat Singh Khehra'})).toBeVisible();
  await expect(page.locator('.intro-stats')).toContainText('07');
  await page.locator('.world-scroll-track').evaluate(el=>window.scrollTo(0,el.offsetTop));
  await expect(page.locator('.dialogue-box')).toContainText('Incoming! Your rocket is approaching the Server Forge...');
  await expect(page.locator('.arrival-actions')).toBeVisible();
  await expect(page.getByRole('button',{name:/FORGE THE JOURNEY/i})).toBeVisible();
  await page.getByRole('button',{name:/FORGE THE JOURNEY/i}).click();
  await expect(page.locator('.arrival-actions')).toHaveCount(0);
  await expect(page.locator('.dialogue-box')).toContainText(/Welcome|Incoming/);
  await page.reload();
  await page.getByRole('button',{name:/SKIP INTRO/i}).click();
  await expect(page.locator('.arrival-actions')).toHaveCount(0);
  await expect(page.locator('.dialogue-box')).toContainText('Welcome to the Server Forge');
});

test('pixel world landmarks navigate by click without movement controls',async({page})=>{
  await page.goto('/');
  const canvas=page.locator('canvas.pixel-world');
  await canvas.evaluate(el=>{
    const r=el.getBoundingClientRect(),zoom=1.55,offset=(430-430*zoom)/2;
    el.dispatchEvent(new MouseEvent('click',{
      bubbles:true,
      clientX:r.left+r.width*(205*zoom/960),
      clientY:r.top+r.height*((264*zoom+offset)/430)
    }));
  });
  await expect(page.locator('.dialogue-box')).toContainText('You discovered ABOUT. Opening quest...');
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole('heading',{name:'About Me'})).toBeVisible();
});

test('open source page accurately shows the AIOD pull request status',async({page})=>{
  await page.goto('/opensource');
  await expect(page.getByRole('heading',{name:'Open Source'})).toBeVisible();
  await expect(page.getByText('OPEN · AWAITING REVIEW')).toBeVisible();
  await expect(page.getByText(/25 targeted tests passed locally/)).toBeVisible();
  await expect(page.getByRole('link',{name:/VIEW CONTRIBUTION/i}).first()).toHaveAttribute('href',/pull\/28236/);
  await expect(page.getByText(/CLOSED · NOT MERGED/)).toBeVisible();
  await expect(page.getByRole('link',{name:/VIEW CONTRIBUTION/i}).nth(1)).toHaveAttribute('href',/pull\/782/);
});

test('SIH internal-round selection is included in achievements',async({page})=>{
  await page.goto('/achievements');
  await expect(page.getByText(/Selected in the Smart India Hackathon internal round/)).toBeVisible();
});

test('contact form and mobile layout render',async({page,isMobile})=>{
  await page.goto('/contact');
  await expect(page.getByRole('heading',{name:"Let's Talk"})).toBeVisible();
  await expect(page.getByLabel('YOUR NAME')).toBeVisible();
  await expect(page.getByLabel('YOUR EMAIL')).toBeVisible();
  await expect(page.getByLabel('MESSAGE')).toBeVisible();
  if(isMobile) await expect(page.locator('.contact-grid')).toBeVisible();
});

test('Career Mode is reachable from the portfolio menu',async({page})=>{
  await page.goto('/');
  await page.getByRole('button',{name:/MENU/i}).click();
  await page.getByRole('button',{name:'EXPERIENCE'}).click();
  await expect(page).toHaveURL(/\/career$/);
  await expect(page.getByRole('heading',{name:'Career Mode'})).toBeVisible();
  await expect(page.getByText(/IKGPTU/)).toBeVisible();
});

test('Dev Log category filters narrow the entries',async({page})=>{
  await page.goto('/blog');
  await page.getByRole('button',{name:'OPEN SOURCE'}).click();
  await expect(page.getByRole('heading',{name:'AIOD REST API contribution'})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Hydra-Git'})).toHaveCount(0);
});


test('Skills and Books sections are reachable from navigation',async({page})=>{
  await page.goto('/');
  await page.getByRole('button',{name:/MENU/i}).click();
  await page.getByRole('button',{name:'SKILLS'}).click();
  await expect(page).toHaveURL(/\/skills$/);
  await expect(page.getByRole('heading',{name:'Skill Tree'})).toBeVisible();
  await page.goto('/books');
  await expect(page.getByRole('heading',{name:'Learning Shelf'})).toBeVisible();
  await expect(page.getByText(/Jakob Jenkov/)).toBeVisible();
});


test('mobile world preserves its landscape canvas and announces dialogue',async({page,isMobile})=>{
  test.skip(!isMobile,'Mobile viewport coverage');
  await page.goto('/');
  const canvas=page.locator('canvas.pixel-world');
  await expect(canvas).toBeVisible();
  const bounds=await canvas.boundingBox();
  expect(bounds.width/bounds.height).toBeCloseTo(960/430,1);
  await expect(page.locator('.dialogue-box')).toHaveAttribute('aria-live','polite');
  await expect(page.locator('.dialogue-box')).toBeVisible();
});


test('world landmarks are keyboard-accessible through a dedicated navigation',async({page})=>{
  await page.goto('/');
  const landmarks=page.getByRole('navigation',{name:'World landmarks'});
  await expect(landmarks.getByRole('button',{name:'ABOUT'})).toBeVisible();
  await landmarks.getByRole('button',{name:'PROJECTS'}).focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/projects$/);
  await expect(page.getByRole('heading',{name:'Projects'})).toBeVisible();
});


test('scrolling travels through the Server Forge world',async({page})=>{
  await page.goto('/');
  const track=page.locator('.world-scroll-track');
  await expect(track).toBeVisible();
  await track.evaluate(el=>window.scrollTo(0,el.offsetTop+(el.offsetHeight-window.innerHeight)*0.55));
  await expect(page.locator('.hud-progress')).toContainText(/JOURNEY (5[0-9]|[6-9][0-9])%/);
  await expect(page.locator('.area-indicator')).toContainText('03 / 05 · OPEN SOURCE');
  await expect(page.locator('.dialogue-box')).toContainText('Code is better when it is shared');
});
