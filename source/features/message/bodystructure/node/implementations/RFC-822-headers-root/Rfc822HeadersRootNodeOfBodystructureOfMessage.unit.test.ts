import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import {Rfc822HeadersRoot} from "./Rfc822HeadersRoot.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`Rfc822HeadersRoot`, async function executeTests(): Promise<void> {
	await test(`iterateNodes yields self`, async function executeTest(): Promise<void> {
		const node: Rfc822HeadersRoot = new Rfc822HeadersRoot(
			`description`,
			{
				otherParameters: {},
				standardizedParameters: {filename: `headers.txt`},
				value: `inline`,
			},
			`quoted-printable`,
			{
				parameters: {charset: `UTF-8`, name: null},
				value: `text/rfc822-headers`,
			},
		);
		const result: resultOfIteration_.ResultOfIteration<
			Rfc822HeadersRoot,
			null
		> = new resultOfIteration_.ResultOfIteration<Rfc822HeadersRoot, null>(
			node,
			null,
		);
		expect(Array.from(node.iterateNodes())).toStrictEqual([result]);
		return;
	});
	return;
});
