import {body_} from "../../../../body/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import {TextNonPlainNonRoot} from "./TextNonPlainNonRoot.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`TextNonPlainNonRoot`, async function executeTests(): Promise<void> {
	await test(`iterateNodes yields self`, async function executeTest(): Promise<void> {
		const node: TextNonPlainNonRoot = new TextNonPlainNonRoot(
			null,
			null,
			`7bit`,
			{parameters: {charset: `UTF-8`, name: null}, value: `text/xml`},
		);
		const section: body_.section_.Section = new body_.section_.Section(1);
		const result: resultOfIteration_.ResultOfIteration<
			TextNonPlainNonRoot,
			body_.section_.Section
		> = new resultOfIteration_.ResultOfIteration<
			TextNonPlainNonRoot,
			body_.section_.Section
		>(node, section);
		expect(Array.from(node.iterateNodes(section))).toStrictEqual([result]);
		return;
	});
	return;
});
