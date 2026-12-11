import {body_} from "../../../../body/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import {leafNonRoot_} from "../leaf-non-root/module.ts";
import type {nonRoot_} from "../non-root/module.ts";
import {BranchNonRoot} from "./BranchNonRoot.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`BranchNonRoot`, async function executeTests(): Promise<void> {
	await test(`role is branch`, async function executeTest(): Promise<void> {
		const leaf = new leafNonRoot_.LeafNonRoot(null, null, `7bit`, {
			parameters: {name: null},
			value: `text/plain`,
		});
		const node = new BranchNonRoot([leaf], {
			parameters: {boundary: `boundary`},
			value: `multipart/mixed`,
		});
		expect(node.role).toStrictEqual(`branch`);
		return;
	});
	await test(`iterateNodes yields depth-first order`, async function executeTest(): Promise<void> {
		const firstLeaf = new leafNonRoot_.LeafNonRoot(null, null, `7bit`, {
			parameters: {name: null},
			value: `text/plain`,
		});
		const secondLeaf = new leafNonRoot_.LeafNonRoot(null, null, `7bit`, {
			parameters: {name: null},
			value: `text/html`,
		});
		const node = new BranchNonRoot([firstLeaf, secondLeaf], {
			parameters: {boundary: `nested`},
			value: `multipart/alternative`,
		});
		const section = new body_.section_.Section(1);
		const resultOfThis = new resultOfIteration_.ResultOfIteration<
			BranchNonRoot,
			body_.section_.Section
		>(node, section);
		const firstLeafSection = section.appendSegment(
			1,
		) satisfies body_.section_.Section;
		const resultOfFirstLeaf = new resultOfIteration_.ResultOfIteration<
			leafNonRoot_.LeafNonRoot,
			body_.section_.Section
		>(firstLeaf, firstLeafSection);
		const secondLeafSection = section.appendSegment(
			2,
		) satisfies body_.section_.Section;
		const resultOfSecondLeaf = new resultOfIteration_.ResultOfIteration<
			leafNonRoot_.LeafNonRoot,
			body_.section_.Section
		>(secondLeaf, secondLeafSection);
		const nodes: readonly (
			| resultOfIteration_.ResultOfIteration<
					BranchNonRoot,
					body_.section_.Section
			  >
			| resultOfIteration_.ResultOfIteration<
					nonRoot_.supported_.Supported,
					body_.section_.Section
			  >
		)[] = Array.from<
			| resultOfIteration_.ResultOfIteration<
					BranchNonRoot,
					body_.section_.Section
			  >
			| resultOfIteration_.ResultOfIteration<
					nonRoot_.supported_.Supported,
					body_.section_.Section
			  >
		>(node.iterateNodes(section));
		expect(nodes).toStrictEqual([
			resultOfThis,
			resultOfFirstLeaf,
			resultOfSecondLeaf,
		]);
		return;
	});
	return;
});
