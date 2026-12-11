import {body_} from "../../../../body/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import {Rfc822HeadersNonRoot} from "./Rfc822HeadersNonRoot.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`Rfc822HeadersNonRoot`, async function executeTests(): Promise<void> {
	await test(`iterateNodes yields self`, async function executeTest(): Promise<void> {
		const node: Rfc822HeadersNonRoot = new Rfc822HeadersNonRoot(
			null,
			null,
			`7bit`,
			{
				parameters: {charset: null, name: `headers.txt`},
				value: `text/rfc822-headers`,
			},
		);
		const section: body_.section_.Section = new body_.section_.Section(1);
		const result: resultOfIteration_.ResultOfIteration<
			Rfc822HeadersNonRoot,
			body_.section_.Section
		> = new resultOfIteration_.ResultOfIteration<
			Rfc822HeadersNonRoot,
			body_.section_.Section
		>(node, section);
		expect(Array.from(node.iterateNodes(section))).toStrictEqual([result]);
		return;
	});
	return;
});
