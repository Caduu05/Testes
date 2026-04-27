const { test, expect } = require('@playwright/test');

test('Validar carregamento da página de login e navegação', async ({ page }) => {
  test.setTimeout(90000); // Aumentado para dar tempo de passar por todos os menus

  // 1. Acesso inicial com espera robusta
  await page.goto('https://hmg.vtc.log.br/login', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });

  // 2. Fluxo de Login
  await page.getByRole('link', { name: 'Operador' }).click();
  await page.getByRole('textbox', { name: 'CPF' }).fill('572.600.308-01');
  await page.getByRole('textbox', { name: 'Senha' }).fill('hV9@34sFpt@G8');
  const acessarPortalButton = page.getByRole('button', { name: 'Acessar Portal' });
  await acessarPortalButton.click();

  // 3. Seleção de contexto (quando o portal exibe modal)
  const selecionarContexto = page.getByRole('button', { name: /Selecionar/i }).first();
  if (await selecionarContexto.isVisible().catch(() => false)) {
    const empresa = page.getByRole('link', { name: /MS - DLOG/i }).first();
    await expect(empresa).toBeVisible({ timeout: 150000 });
    await empresa.click();
    await selecionarContexto.click();

    const unidadeLink = page.getByRole('link', { name: /VTCLOG - GRU/i }).first();
    await expect(unidadeLink).toBeVisible({ timeout: 150000 });
    await unidadeLink.click();
    await page.getByRole('button', { name: /Selecionar/i }).first().click();
  }

  // Função auxiliar para esperar a tela destravar (limpa o código)
  const esperarCarregamento = async () => {
    await page.locator('.blockUI.blockOverlay').waitFor({ state: 'hidden' }).catch(() => {});
    await page.locator('.preloader').waitFor({ state: 'hidden' }).catch(() => {});
    await page.waitForLoadState('networkidle');
  };

  await esperarCarregamento();

  // 4. Seleção da Unidade (VTCLOG - GRU)
  // FIX: Primeiro localizamos, depois validamos e clicamos.
  await page.getByRole('link', { name: /Pedidos/i }).first().click();
  await page.getByRole('link', { name: /Gestão/i }).first().click();
  await page.locator('input[name="ds_pesquisapedido"]').click();
  await page.locator('input[name="ds_pesquisapedido"]').fill('551499');
  await page.getByRole('button').first().click();

  await esperarCarregamento();
  
  console.log('Teste finalizado com sucesso!');
});