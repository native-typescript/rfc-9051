import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import {TextPlainRoot} from "./TextPlainRoot.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`TextPlainRoot`, async function executeTests(): Promise<void> {
	await test(`iterateNodes yields self`, async function executeTest(): Promise<void> {
		const node: TextPlainRoot = new TextPlainRoot(
			`description`,
			{
				otherParameters: {},
				standardizedParameters: {filename: `document.txt`},
				value: `attachment`,
			},
			`quoted-printable`,
			{
				parameters: {charset: `UTF-8`, format: `flowed`, name: `body.txt`},
				value: `text/plain`,
			},
		);
		const result: resultOfIteration_.ResultOfIteration<TextPlainRoot, null> =
			new resultOfIteration_.ResultOfIteration<TextPlainRoot, null>(node, null);
		expect(Array.from(node.iterateNodes())).toStrictEqual([result]);
		return;
	});
	return;
});
