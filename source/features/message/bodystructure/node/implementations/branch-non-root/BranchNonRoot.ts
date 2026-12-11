import type {body_} from "../../../../body/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import type {Node} from "../../Node.ts";
import {branch_} from "../branch/module.ts";
import {nonRoot_} from "../non-root/module.ts";
export class BranchNonRoot
	implements
		branch_.Branch<typeof nonRoot_.placement_.placement>,
		Node<typeof nonRoot_.placement_.placement, typeof branch_.role_.role>,
		nonRoot_.NonRoot<typeof branch_.role_.role>
{
	public constructor(
		childNodes: readonly [
			nonRoot_.supported_.Supported,
			...(readonly nonRoot_.supported_.Supported[]),
		],
		contentType: {
			readonly parameters: {readonly boundary: string};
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
		readonly parameters: {readonly boundary: string};
		readonly value:
			`multipart/alternative` | `multipart/mixed` | `multipart/related`;
	};
	public *iterateNodes(
		section: body_.section_.Section,
	): Generator<
		| resultOfIteration_.ResultOfIteration<
				nonRoot_.supported_.Supported,
				body_.section_.Section
		  >
		| resultOfIteration_.ResultOfIteration<this, body_.section_.Section>,
		void,
		void
	> {
		const resultOfThis: resultOfIteration_.ResultOfIteration<
			this,
			body_.section_.Section
		> = new resultOfIteration_.ResultOfIteration<this, body_.section_.Section>(
			this,
			section,
		);
		yield resultOfThis;
		for (const [index, childNode] of this.childNodes.entries()) {
			const sectionOfChildNode: body_.section_.Section = section.appendSegment(
				index + 1,
			);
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
	public readonly placement: typeof nonRoot_.placement_.placement =
		nonRoot_.placement_.placement;
	public readonly role: typeof branch_.role_.role = branch_.role_.role;
}
