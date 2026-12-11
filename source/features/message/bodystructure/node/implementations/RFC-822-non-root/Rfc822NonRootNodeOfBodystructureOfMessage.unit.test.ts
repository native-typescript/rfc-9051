import {body_} from "../../../../body/module.ts";
import {envelope_} from "../../../../envelope/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import {textNonPlainNonRoot_} from "../text-non-plain-non-root/module.ts";
import {textPlainNonRoot_} from "../text-plain-non-root/module.ts";
import {Rfc822NonRoot} from "./Rfc822NonRoot.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`Rfc822NonRoot`, async function executeTests(): Promise<void> {
	await test(`iterateNodes yields depth-first order`, async function executeTest(): Promise<void> {
		const firstChild: textPlainNonRoot_.TextPlainNonRoot =
			new textPlainNonRoot_.TextPlainNonRoot(null, null, `7bit`, {
				parameters: {charset: `UTF-8`, format: `flowed`, name: `first.txt`},
				value: `text/plain`,
			});
		const secondChild: textNonPlainNonRoot_.TextNonPlainNonRoot =
			new textNonPlainNonRoot_.TextNonPlainNonRoot(
				null,
				null,
				`quoted-printable`,
				{parameters: {charset: `ISO-8859-1`, name: null}, value: `text/xml`},
			);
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
		const node: Rfc822NonRoot = new Rfc822NonRoot(
			[firstChild, secondChild],
			`description`,
			envelope,
			`8bit`,
			256,
			12,
			{
				otherParameters: {},
				standardizedParameters: {filename: `message.eml`},
				value: `attachment`,
			},
		);
		const section: body_.section_.Section = new body_.section_.Section(1);
		const resultOfThis: resultOfIteration_.ResultOfIteration<
			Rfc822NonRoot,
			body_.section_.Section
		> = new resultOfIteration_.ResultOfIteration<
			Rfc822NonRoot,
			body_.section_.Section
		>(node, section);
		const firstChildSection: body_.section_.Section = section.appendSegment(1);
		const resultOfFirstChild: resultOfIteration_.ResultOfIteration<
			textPlainNonRoot_.TextPlainNonRoot,
			body_.section_.Section
		> = new resultOfIteration_.ResultOfIteration<
			textPlainNonRoot_.TextPlainNonRoot,
			body_.section_.Section
		>(firstChild, firstChildSection);
		const secondChildSection: body_.section_.Section = section.appendSegment(2);
		const resultOfSecondChild: resultOfIteration_.ResultOfIteration<
			textNonPlainNonRoot_.TextNonPlainNonRoot,
			body_.section_.Section
		> = new resultOfIteration_.ResultOfIteration<
			textNonPlainNonRoot_.TextNonPlainNonRoot,
			body_.section_.Section
		>(secondChild, secondChildSection);
		expect(Array.from(node.iterateNodes(section))).toStrictEqual([
			resultOfThis,
			resultOfFirstChild,
			resultOfSecondChild,
		]);
		return;
	});
	return;
});
