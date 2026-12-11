import {body_} from "../../body/module.ts";
import {node_} from "../node/module.ts";
import {ResultOfIteration} from "./ResultOfIteration.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`ResultOfIteration`, async function executeTests(): Promise<void> {
	await test(`stores node and section`, async function executeTest(): Promise<void> {
		const leaf = new node_.implementations_.leafRoot_.LeafRoot(
			null,
			null,
			`7bit`,
			{parameters: {name: null}, value: `text/plain`},
		);
		const result = new ResultOfIteration(leaf, new body_.section_.Section(1));
		expect(result.node).toBe(leaf);
		expect(result.section).toStrictEqual(new body_.section_.Section(1));
		return;
	});
	return;
});
