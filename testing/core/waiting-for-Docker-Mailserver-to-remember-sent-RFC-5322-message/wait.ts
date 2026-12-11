export async function wait(): Promise<void> {
	await new Promise<void>(function resolveAfterDelay(resolve): void {
		setTimeout(resolve, 1500);
		return;
	});
	return;
}
