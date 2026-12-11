import {body_} from "../../../../body/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import {messageDeliveryStatusNonRoot_} from "../message-delivery-status-non-root/module.ts";
import {textNonPlainNonRoot_} from "../text-non-plain-non-root/module.ts";
import {MultipartReportNonRoot} from "./MultipartReportNonRoot.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`MultipartReportNonRoot`, async function executeTests(): Promise<void> {
	await test(`iterateNodes yields depth-first order`, async function executeTest(): Promise<void> {
		const firstChild =
			new messageDeliveryStatusNonRoot_.MessageDeliveryStatusNonRoot(
				null,
				{
					otherParameters: {},
					standardizedParameters: {filename: null},
					value: `inline`,
				},
				`quoted-printable`,
				{
					parameters: {charset: `UTF-8`, name: `delivery.txt`},
					value: `message/delivery-status`,
				},
			);
		const secondChild = new textNonPlainNonRoot_.TextNonPlainNonRoot(
			null,
			null,
			`base64`,
			{parameters: {charset: `ISO-8859-2`, name: null}, value: `text/xml`},
		);
		const node = new MultipartReportNonRoot([firstChild, secondChild], {
			parameters: {boundary: `inner`, reportType: `delivery-status`},
			value: `multipart/report`,
		});
		const section = new body_.section_.Section(1);
		const resultOfThis = new resultOfIteration_.ResultOfIteration<
			MultipartReportNonRoot,
			body_.section_.Section
		>(node, section);
		const firstChildSection = section.appendSegment(
			1,
		) satisfies body_.section_.Section;
		const resultOfFirstChild = new resultOfIteration_.ResultOfIteration<
			messageDeliveryStatusNonRoot_.MessageDeliveryStatusNonRoot,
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
