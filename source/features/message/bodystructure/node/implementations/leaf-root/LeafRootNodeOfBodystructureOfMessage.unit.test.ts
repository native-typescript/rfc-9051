import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import {LeafRoot} from "./LeafRoot.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`LeafRoot`, async function executeTests(): Promise<void> {
	await test(`iterateNodes yields self`, async function executeTest(): Promise<void> {
		const node: LeafRoot = new LeafRoot(
			`description`,
			null,
			`quoted-printable`,
			{parameters: {name: `body.txt`}, value: `text/plain`},
		);
		const result: resultOfIteration_.ResultOfIteration<LeafRoot, null> =
			new resultOfIteration_.ResultOfIteration<LeafRoot, null>(node, null);
		expect(Array.from(node.iterateNodes())).toStrictEqual([result]);
		return;
	});
	return;
});
