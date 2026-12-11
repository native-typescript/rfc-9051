import {body_} from "../../../../body/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import {LeafNonRoot} from "./LeafNonRoot.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`LeafNonRoot`, async function executeTests(): Promise<void> {
	await test(`iterateNodes yields self`, async function executeTest(): Promise<void> {
		const node: LeafNonRoot = new LeafNonRoot(null, null, `7bit`, {
			parameters: {name: null},
			value: `text/plain`,
		});
		const section: body_.section_.Section = new body_.section_.Section(1);
		const result: resultOfIteration_.ResultOfIteration<
			LeafNonRoot,
			body_.section_.Section
		> = new resultOfIteration_.ResultOfIteration<
			LeafNonRoot,
			body_.section_.Section
		>(node, section);
		const nodes: readonly resultOfIteration_.ResultOfIteration<
			LeafNonRoot,
			body_.section_.Section
		>[] = Array.from<
			resultOfIteration_.ResultOfIteration<LeafNonRoot, body_.section_.Section>
		>(node.iterateNodes(section));
		expect(nodes).toStrictEqual([result]);
		return;
	});
	return;
});
