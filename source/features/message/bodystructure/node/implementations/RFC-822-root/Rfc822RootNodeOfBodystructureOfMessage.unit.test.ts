import {body_} from "../../../../body/module.ts";
import {envelope_} from "../../../../envelope/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import {textNonPlainNonRoot_} from "../text-non-plain-non-root/module.ts";
import {textPlainNonRoot_} from "../text-plain-non-root/module.ts";
import {Rfc822Root} from "./Rfc822Root.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`Rfc822Root`, async function executeTests(): Promise<void> {
	await test(`iterateNodes yields depth-first order`, async function executeTest(): Promise<void> {
		const firstChild: textPlainNonRoot_.TextPlainNonRoot =
			new textPlainNonRoot_.TextPlainNonRoot(null, null, `7bit`, {
				parameters: {charset: `UTF-8`, format: null, name: null},
				value: `text/plain`,
			});
		const secondChild: textNonPlainNonRoot_.TextNonPlainNonRoot =
			new textNonPlainNonRoot_.TextNonPlainNonRoot(null, null, `8bit`, {
				parameters: {charset: `US-ASCII`, name: `part.html`},
				value: `text/html`,
			});
		const envelope: envelope_.Envelope = new envelope_.Envelope(
			null,
			null,
			null,
			null,
			null,
			null,
			null,
			null,
			null,
			null,
		);
		const node: Rfc822Root = new Rfc822Root(
			[firstChild, secondChild],
			`description`,
			envelope,
			`base64`,
			512,
			42,
			null,
		);
		const resultOfThis: resultOfIteration_.ResultOfIteration<Rfc822Root, null> =
			new resultOfIteration_.ResultOfIteration<Rfc822Root, null>(node, null);
		const firstChildSection: body_.section_.Section =
			new body_.section_.Section(1);
		const resultOfFirstChild: resultOfIteration_.ResultOfIteration<
			textPlainNonRoot_.TextPlainNonRoot,
			body_.section_.Section
		> = new resultOfIteration_.ResultOfIteration<
			textPlainNonRoot_.TextPlainNonRoot,
			body_.section_.Section
		>(firstChild, firstChildSection);
		const secondChildSection: body_.section_.Section =
			new body_.section_.Section(2);
		const resultOfSecondChild: resultOfIteration_.ResultOfIteration<
			textNonPlainNonRoot_.TextNonPlainNonRoot,
			body_.section_.Section
		> = new resultOfIteration_.ResultOfIteration<
			textNonPlainNonRoot_.TextNonPlainNonRoot,
			body_.section_.Section
		>(secondChild, secondChildSection);
		expect(Array.from(node.iterateNodes())).toStrictEqual([
			resultOfThis,
			resultOfFirstChild,
			resultOfSecondChild,
		]);
		return;
	});
	return;
});
