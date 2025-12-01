import { test, expect } from '@playwright/test';

test('页面加载成功并显示标题', async ({ page }) => {
  await page.goto('http://localhost:34710');
  await expect(page).toHaveTitle('火箭发射与空间站对接模拟');
  await expect(page.getByText('火箭发射与空间站对接模拟')).toBeVisible();
});

test('控制面板按钮存在且可见', async ({ page }) => {
  await page.goto('http://localhost:34710');
  await expect(page.getByText('开始')).toBeVisible();
  await expect(page.getByText('回放')).toBeVisible();
  await expect(page.getByRole('slider')).toBeVisible();
});

test('视角控制按钮存在', async ({ page }) => {
  await page.goto('http://localhost:34710');
  await expect(page.getByText('默认视角')).toBeVisible();
  await expect(page.getByText('侧面视角')).toBeVisible();
  await expect(page.getByText('顶部视角')).toBeVisible();
});

test('注释面板显示初始内容', async ({ page }) => {
  await page.goto('http://localhost:34710');
  await expect(page.getByText('物理原理说明')).toBeVisible();
  await expect(page.getByText('准备阶段')).toBeVisible();
});
