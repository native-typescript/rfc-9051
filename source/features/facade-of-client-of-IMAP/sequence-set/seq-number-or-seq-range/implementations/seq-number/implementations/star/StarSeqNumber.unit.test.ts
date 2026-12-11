import {Star} from "./Star.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`Star`, async function executeTests(): Promise<void> {
	await test(`serialize returns a star`, async function executeTest(): Promise<void> {
		const starSeqNumber: Star = new Star();
		expect(starSeqNumber.serialize()).toBe(`*`);
		return;
	});
	return;
});
