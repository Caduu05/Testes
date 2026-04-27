import { expect, test } from '@playwright/test';


test('pesquisa', async ({ page }) => {
  test.setTimeout(300000);
  page.setDefaultTimeout(90000);
  page.setDefaultNavigationTimeout(90000);

  await page.goto('https://hmg.vtc.log.br/login', { waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(/\/login/i);

  const operadorLink = page.getByRole('link', { name: /Operador/i });
  await expect(operadorLink).toBeVisible();
  await operadorLink.click();

  const cpfInput = page.getByRole('textbox', { name: /CPF/i });
  await expect(cpfInput).toBeVisible();
  await cpfInput.fill('572.600.308-01');

  const senhaInput = page.getByRole('textbox', { name: /Senha/i });
  await expect(senhaInput).toBeVisible();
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

  const listagem = page.locator('a[href="#documentacao-subcontratados"]');
  await expect(listagem).toBeVisible({ timeout: 60000 });
  await listagem.click();

  const refreshButton = page.getByRole('button', { name: /refresh/i });
  await expect(refreshButton).toBeVisible();
  await refreshButton.click();

  await expect(listagem).toBeVisible();
  await listagem.click();

  const colunaNomeCompleto = page.getByRole('columnheader', { name: /Nome completo/i }).first();
  if (await colunaNomeCompleto.count()) {
    await colunaNomeCompleto.click();
    await colunaNomeCompleto.click();
  }

  let filtroCelula = page.getByRole('textbox', { name: /Filtro de célula|Filter cell/i }).locator(':visible').first();
  if ((await filtroCelula.count()) === 0) {
    filtroCelula = page
      .locator(
        'input[placeholder*="Filtr"]:visible, input[aria-label*="Filtro"]:visible, input[aria-label*="Filter cell"]:visible, td input[type="text"]:visible, .ag-floating-filter-input input:visible'
      )
      .first();
  }

  await expect(filtroCelula).toBeVisible({ timeout: 60000 });
  await filtroCelula.click();
  await filtroCelula.fill('testando');

  const valorDigitado = await filtroCelula.inputValue();
  console.log(`Valor digitado no filtro: ${valorDigitado}`);
  await expect(filtroCelula).toHaveValue('testando');
  await page.waitForTimeout(3000);
});


// npx playwright test "2553/2607/pesquisa-nomenaoexistente.spec.js" --project=chrome --headed