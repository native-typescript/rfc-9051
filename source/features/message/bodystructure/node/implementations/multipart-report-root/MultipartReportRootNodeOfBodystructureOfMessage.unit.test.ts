import {body_} from "../../../../body/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import {messageDeliveryStatusNonRoot_} from "../message-delivery-status-non-root/module.ts";
import {textPlainNonRoot_} from "../text-plain-non-root/module.ts";
import {MultipartReportRoot} from "./MultipartReportRoot.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`MultipartReportRoot`, async function executeTests(): Promise<void> {
	await test(`iterateNodes yields depth-first order`, async function executeTest(): Promise<void> {
		const firstChild: messageDeliveryStatusNonRoot_.MessageDeliveryStatusNonRoot =
			new messageDeliveryStatusNonRoot_.MessageDeliveryStatusNonRoot(
				null,
				null,
				`7bit`,
				{
					parameters: {charset: null, name: null},
					value: `message/delivery-status`,
				},
			);
		const secondChild: textPlainNonRoot_.TextPlainNonRoot =
			new textPlainNonRoot_.TextPlainNonRoot(null, null, `8bit`, {
				parameters: {charset: `US-ASCII`, format: null, name: `part.txt`},
				value: `text/plain`,
			});
		const node: MultipartReportRoot = new MultipartReportRoot(
			[firstChild, secondChild],
			{
				parameters: {boundary: `boundary`, reportType: `delivery-status`},
				value: `multipart/report`,
			},
		);
		const resultOfThis: resultOfIteration_.ResultOfIteration<
			MultipartReportRoot,
			null
		> = new resultOfIteration_.ResultOfIteration<MultipartReportRoot, null>(
			node,
			null,
		);
		const firstChildSection: body_.section_.Section =
			new body_.section_.Section(1);
		const resultOfFirstChild: resultOfIteration_.ResultOfIteration<
			messageDeliveryStatusNonRoot_.MessageDeliveryStatusNonRoot,
			body_.section_.Section
		> = new resultOfIteration_.ResultOfIteration<
			messageDeliveryStatusNonRoot_.MessageDeliveryStatusNonRoot,
			body_.section_.Section
		>(firstChild, firstChildSection);
		const secondChildSection: body_.section_.Section =
			new body_.section_.Section(2);
		const resultOfSecondChild: resultOfIteration_.ResultOfIteration<
			textPlainNonRoot_.TextPlainNonRoot,
			body_.section_.Section
		> = new resultOfIteration_.ResultOfIteration<
			textPlainNonRoot_.TextPlainNonRoot,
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
