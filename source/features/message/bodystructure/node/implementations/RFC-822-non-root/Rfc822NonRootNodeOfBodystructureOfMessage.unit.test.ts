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
		const firstChild = new textPlainNonRoot_.TextPlainNonRoot(
			null,
			null,
			`7bit`,
			{
				parameters: {charset: `UTF-8`, format: `flowed`, name: `first.txt`},
				value: `text/plain`,
			},
		);
		const secondChild = new textNonPlainNonRoot_.TextNonPlainNonRoot(
			null,
			null,
			`quoted-printable`,
			{parameters: {charset: `ISO-8859-1`, name: null}, value: `text/xml`},
		);
		const envelope = new envelope_.Envelope(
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
		const node = new Rfc822NonRoot(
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
		const section = new body_.section_.Section(1);
		const resultOfThis = new resultOfIteration_.ResultOfIteration<
			Rfc822NonRoot,
			body_.section_.Section
		>(node, section);
		const firstChildSection = section.appendSegment(
			1,
		) satisfies body_.section_.Section;
		const resultOfFirstChild = new resultOfIteration_.ResultOfIteration<
			textPlainNonRoot_.TextPlainNonRoot,
			body_.section_.Section
		>(firstChild, firstChildSection);
		const secondChildSection = section.appendSegment(
			2,
		) satisfies body_.section_.Section;
		const resultOfSecondChild = new resultOfIteration_.ResultOfIteration<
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
