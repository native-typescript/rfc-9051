import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import {MessageDeliveryStatusRoot} from "./MessageDeliveryStatusRoot.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`MessageDeliveryStatusRoot`, async function executeTests(): Promise<void> {
	await test(`iterateNodes yields self`, async function executeTest(): Promise<void> {
		const node: MessageDeliveryStatusRoot = new MessageDeliveryStatusRoot(
			`delivery status`,
			{
				otherParameters: {},
				standardizedParameters: {filename: `status.txt`},
				value: `attachment`,
			},
			`base64`,
			{parameters: {charset: `GB18030`}, value: `message/delivery-status`},
		);
		const result: resultOfIteration_.ResultOfIteration<
			MessageDeliveryStatusRoot,
			null
		> = new resultOfIteration_.ResultOfIteration<
			MessageDeliveryStatusRoot,
			null
		>(node, null);
		expect(Array.from(node.iterateNodes())).toStrictEqual([result]);
		return;
	});
	return;
});
