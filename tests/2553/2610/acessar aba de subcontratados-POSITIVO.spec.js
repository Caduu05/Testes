import { expect, test } from '@playwright/test';

test('acessar aba de subcontratados-POSITIVO', async ({ page }) => {
  await page.goto('https://hmg.vtc.log.br/login', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(/\/login/i);

  const operadorLink = page.getByRole('link', { name: /Operador/i });
  await expect(operadorLink).toBeVisible();
  await operadorLink.click();

  const cpfInput = page.getByRole('textbox', { name: /CPF/i });
  await expect(cpfInput).toBeVisible();
  await cpfInput.click();
  await cpfInput.fill('572.600.308-01');

  const senhaInput = page.getByRole('textbox', { name: /Senha/i });
  await expect(senhaInput).toBeVisible();
  await senhaInput.click();
  await senhaInput.fill('hV9@34sFpt@G8');

  const acessarPortalButton = page.getByRole('button', { name: /Acessar Portal/i });
  await expect(acessarPortalButton).toBeVisible();
  await acessarPortalButton.click();

  const selecionarContexto = page.getByRole('button', { name: /Selecionar/i }).first();
  if (await selecionarContexto.isVisible().catch(() => false)) {
    const empresaPrincipal = page.getByRole('link', { name: /MS - DLOG/i }).first();
    await expect(empresaPrincipal).toBeVisible({ timeout: 60000 });
    await empresaPrincipal.click();
    await selecionarContexto.click();

    const subcontratada = page.getByRole('link', { name: /VTCLOG - GRU/i }).first();
    await expect(subcontratada).toBeVisible({ timeout: 60000 });
    await subcontratada.click();
    await page.getByRole('button', { name: /Selecionar/i }).first().click();
  }

  const documentacoes = page.getByRole('link', { name: /Documentações/i }).first();
  if (await documentacoes.isVisible().catch(() => false)) {
    await documentacoes.click();
    await page.getByRole('link', { name: /Gestão/i }).first().click();
  } else {
    const pedidos = page.getByRole('link', { name: /Pedidos/i }).first();
    await expect(pedidos).toBeVisible({ timeout: 60000 });
    await pedidos.click();
    await page.getByRole('link', { name: /Gestão/i }).first().click();
  }
});

//comando para executar o teste: npx playwright test "acessar aba de subcontratados-POSITIVO.spec.js" --headed