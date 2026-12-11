import {waiting} from "@native-typescript/waiting";
export async function wait(): Promise<void> {
	await waiting.wait(12);
	return;
}
