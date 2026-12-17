import {waiting_} from "@native-typescript/waiting";
export async function wait(): Promise<void> {
	await waiting_.waiting_.wait(1.5);
	return;
}
