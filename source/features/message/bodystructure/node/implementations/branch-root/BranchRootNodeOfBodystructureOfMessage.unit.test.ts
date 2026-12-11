import {body_} from "../../../../body/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import {branchNonRoot_} from "../branch-non-root/module.ts";
import {leafNonRoot_} from "../leaf-non-root/module.ts";
import type {nonRoot_} from "../non-root/module.ts";
import {BranchRoot} from "./BranchRoot.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
await describe(`BranchRoot`, async function executeTests(): Promise<void> {
	await test(`iterateNodes yields depth-first order`, async function executeTest(): Promise<void> {
		const firstLeaf: leafNonRoot_.LeafNonRoot = new leafNonRoot_.LeafNonRoot(
			null,
			null,
			`7bit`,
			{parameters: {name: null}, value: `text/plain`},
		);
		const secondLeaf: leafNonRoot_.LeafNonRoot = new leafNonRoot_.LeafNonRoot(
			null,
			null,
			`7bit`,
			{parameters: {name: null}, value: `text/html`},
		);
		const nestedBranch: branchNonRoot_.BranchNonRoot =
			new branchNonRoot_.BranchNonRoot([firstLeaf, secondLeaf], {
				parameters: {boundary: `nested`},
				value: `multipart/alternative`,
			});
		const attachment: leafNonRoot_.LeafNonRoot = new leafNonRoot_.LeafNonRoot(
			null,
			{
				otherParameters: {},
				standardizedParameters: {filename: `attachment.txt`},
				value: `attachment`,
			},
			`base64`,
			{parameters: {name: `attachment.txt`}, value: `text/plain`},
		);
		const node: BranchRoot = new BranchRoot([nestedBranch, attachment], {
			parameters: {boundary: `root`, type: null},
			value: `multipart/mixed`,
		});
		const nodes: readonly (
			| resultOfIteration_.ResultOfIteration<BranchRoot, null>
			| resultOfIteration_.ResultOfIteration<
					nonRoot_.supported_.Supported,
					body_.section_.Section
			  >
		)[] = Array.from<
			| resultOfIteration_.ResultOfIteration<BranchRoot, null>
			| resultOfIteration_.ResultOfIteration<
					nonRoot_.supported_.Supported,
					body_.section_.Section
			  >
		>(node.iterateNodes());
		expect(nodes).toStrictEqual([
			new resultOfIteration_.ResultOfIteration<BranchRoot, null>(node, null),
			new resultOfIteration_.ResultOfIteration<
				nonRoot_.supported_.Supported,
				body_.section_.Section
			>(nestedBranch, new body_.section_.Section(1)),
			new resultOfIteration_.ResultOfIteration<
				nonRoot_.supported_.Supported,
				body_.section_.Section
			>(firstLeaf, new body_.section_.Section(1, 1)),
			new resultOfIteration_.ResultOfIteration<
				nonRoot_.supported_.Supported,
				body_.section_.Section
			>(secondLeaf, new body_.section_.Section(1, 2)),
			new resultOfIteration_.ResultOfIteration<
				nonRoot_.supported_.Supported,
				body_.section_.Section
			>(attachment, new body_.section_.Section(2)),
		]);
		return;
	});
	return;
});
