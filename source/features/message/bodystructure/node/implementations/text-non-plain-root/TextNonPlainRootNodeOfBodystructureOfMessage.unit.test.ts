import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import {TextNonPlainRoot} from "./TextNonPlainRoot.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`TextNonPlainRoot`, async function executeTests(): Promise<void> {
	await test(`iterateNodes yields self`, async function executeTest(): Promise<void> {
		const node: TextNonPlainRoot = new TextNonPlainRoot(
			`description`,
			{
				otherParameters: {x: `1`},
				standardizedParameters: {filename: `body.html`},
				value: `inline`,
			},
			`8bit`,
			{
				parameters: {charset: `US-ASCII`, name: `body.html`},
				value: `text/html`,
			},
		);
		const result: resultOfIteration_.ResultOfIteration<TextNonPlainRoot, null> =
			new resultOfIteration_.ResultOfIteration<TextNonPlainRoot, null>(
				node,
				null,
			);
		expect(Array.from(node.iterateNodes())).toStrictEqual([result]);
		return;
	});
	return;
});
