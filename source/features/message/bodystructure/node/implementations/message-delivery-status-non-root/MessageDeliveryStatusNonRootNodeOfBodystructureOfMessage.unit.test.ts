import {body_} from "../../../../body/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import {MessageDeliveryStatusNonRoot} from "./MessageDeliveryStatusNonRoot.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`MessageDeliveryStatusNonRoot`, async function executeTests(): Promise<void> {
	await test(`iterateNodes yields self`, async function executeTest(): Promise<void> {
		const node: MessageDeliveryStatusNonRoot = new MessageDeliveryStatusNonRoot(
			`delivery status`,
			null,
			`8bit`,
			{
				parameters: {charset: `ISO-8859-2`, name: `delivery-status.txt`},
				value: `message/delivery-status`,
			},
		);
		const section: body_.section_.Section = new body_.section_.Section(1);
		const result: resultOfIteration_.ResultOfIteration<
			MessageDeliveryStatusNonRoot,
			body_.section_.Section
		> = new resultOfIteration_.ResultOfIteration<
			MessageDeliveryStatusNonRoot,
			body_.section_.Section
		>(node, section);
		expect(Array.from(node.iterateNodes(section))).toStrictEqual([result]);
		return;
	});
	return;
});
