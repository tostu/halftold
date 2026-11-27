import { expect, test } from '@playwright/test';

test('landing links to the game', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { level: 1 })).toContainText('badly told');
	await page.getByRole('link', { name: /Play tonight's feature/ }).click();
	await expect(page).toHaveURL(/\/play$/);
	await expect(page.getByRole('combobox')).toBeVisible();
});

test('wrong guess reveals a hint, then gives up and shows result', async ({ page }) => {
	await page.goto('/play');
	await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

	// "How it plays" also mentions descriptions; only look inside the ticket.
	const ticket = page.getByRole('article');
	await expect(ticket.getByText('Description 1')).toBeVisible();

	const input = page.getByRole('combobox');
	await input.fill('titanic');
	await page.getByRole('option').first().click();

	// Either correct (unlikely) or a second hint appears
	const result = page.getByTestId('result');
	const second = ticket.getByText('Description 2');
	await expect(result.or(second)).toBeVisible();

	if (!(await result.isVisible())) {
		await page.getByRole('button', { name: 'Give up' }).click();
		await expect(result).toBeVisible();
	}
	await page.getByRole('button', { name: /Next movie/ }).click();
	await expect(ticket.getByText('Description 1')).toBeVisible();
});
