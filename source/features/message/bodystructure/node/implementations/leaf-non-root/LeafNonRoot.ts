import type {body_} from "../../../../body/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import type {Node} from "../../Node.ts";
import {leaf_} from "../leaf/module.ts";
import {nonRoot_} from "../non-root/module.ts";
export class LeafNonRoot
	implements
		leaf_.Leaf<typeof nonRoot_.placement_.placement>,
		Node<typeof nonRoot_.placement_.placement, typeof leaf_.role_.role>,
		nonRoot_.NonRoot<typeof leaf_.role_.role>
{
	public constructor(
		contentDescription: null | string,
		contentDisposition: leaf_.contentDisposition_.ContentDisposition | null,
		contentTransferEncoding: leaf_.contentTransferEncoding_.ContentTransferEncoding,
		contentType: leaf_.contentType_.ContentType,
	) {
		this.contentDescription = contentDescription;
		this.contentDisposition = contentDisposition;
		this.contentTransferEncoding = contentTransferEncoding;
		this.contentType = contentType;
	}
	public readonly contentDescription: null | string;
	public readonly contentDisposition: leaf_.contentDisposition_.ContentDisposition | null;
	public readonly contentTransferEncoding: leaf_.contentTransferEncoding_.ContentTransferEncoding;
	public readonly contentType: leaf_.contentType_.ContentType;
	public *iterateNodes(
		section: body_.section_.Section,
	): Generator<
		resultOfIteration_.ResultOfIteration<this, body_.section_.Section>,
		void,
		void
	> {
		const result: resultOfIteration_.ResultOfIteration<
			this,
			body_.section_.Section
		> = new resultOfIteration_.ResultOfIteration<this, body_.section_.Section>(
			this,
			section,
		);
		yield result;
		return;
	}
	public readonly placement: typeof nonRoot_.placement_.placement =
		nonRoot_.placement_.placement;
	public readonly role: typeof leaf_.role_.role = leaf_.role_.role;
}
