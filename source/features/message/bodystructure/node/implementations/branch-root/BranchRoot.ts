import {body_} from "../../../../body/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import type {Node} from "../../Node.ts";
import {branch_} from "../branch/module.ts";
import type {nonRoot_} from "../non-root/module.ts";
import {root_} from "../root/module.ts";
export class BranchRoot
	implements
		branch_.Branch<typeof root_.placement_.placement>,
		Node<typeof root_.placement_.placement, typeof branch_.role_.role>,
		root_.Root<typeof branch_.role_.role>
{
	public constructor(
		childNodes: readonly [
			nonRoot_.supported_.Supported,
			...(readonly nonRoot_.supported_.Supported[]),
		],
		contentType: {
			readonly parameters: {
				readonly boundary: string;
				readonly type: `multipart/alternative` | null;
			};
			readonly value:
				`multipart/alternative` | `multipart/mixed` | `multipart/related`;
		},
	) {
		this.childNodes = childNodes;
		this.contentType = contentType;
	}
	public readonly childNodes: readonly [
		nonRoot_.supported_.Supported,
		...(readonly nonRoot_.supported_.Supported[]),
	];
	public readonly contentDescription: null | string = null;
	public readonly contentType: {
		readonly parameters: {
			readonly boundary: string;
			readonly type: `multipart/alternative` | null;
		};
		readonly value:
			`multipart/alternative` | `multipart/mixed` | `multipart/related`;
	};
	public *iterateNodes(): Generator<
		| resultOfIteration_.ResultOfIteration<
				nonRoot_.supported_.Supported,
				body_.section_.Section
		  >
		| resultOfIteration_.ResultOfIteration<this, null>,
		void,
		void
	> {
		const resultOfThis: resultOfIteration_.ResultOfIteration<this, null> =
			new resultOfIteration_.ResultOfIteration<this, null>(this, null);
		yield resultOfThis;
		for (const [index, childNode] of this.childNodes.entries()) {
			const sectionOfChildNode: body_.section_.Section =
				new body_.section_.Section(index + 1);
			const nodesOfChildNode: Iterable<
				resultOfIteration_.ResultOfIteration<
					nonRoot_.supported_.Supported,
					body_.section_.Section
				>,
				void,
				void
			> = childNode.iterateNodes(sectionOfChildNode);
			for (const nodeOfChildNode of nodesOfChildNode) {
				yield nodeOfChildNode;
				continue;
			}
			continue;
		}
		return;
	}
	public readonly placement: typeof root_.placement_.placement =
		root_.placement_.placement;
	public readonly role: typeof branch_.role_.role = branch_.role_.role;
}
