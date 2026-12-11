import {body_} from "../../../../body/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import {TextPlainNonRoot} from "./TextPlainNonRoot.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`TextPlainNonRoot`, async function executeTests(): Promise<void> {
	await test(`iterateNodes yields self`, async function executeTest(): Promise<void> {
		const node: TextPlainNonRoot = new TextPlainNonRoot(
			`description`,
			null,
			`base64`,
			{
				parameters: {charset: `ISO-8859-1`, format: null, name: null},
				value: `text/plain`,
			},
		);
		const section: body_.section_.Section = new body_.section_.Section(1);
		const result: resultOfIteration_.ResultOfIteration<
			TextPlainNonRoot,
			body_.section_.Section
		> = new resultOfIteration_.ResultOfIteration<
			TextPlainNonRoot,
			body_.section_.Section
		>(node, section);
		expect(Array.from(node.iterateNodes(section))).toStrictEqual([result]);
		return;
	});
	return;
});
