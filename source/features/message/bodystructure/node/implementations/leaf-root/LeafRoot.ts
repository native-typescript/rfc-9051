import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import type {Node} from "../../Node.ts";
import {leaf_} from "../leaf/module.ts";
import {root_} from "../root/module.ts";
export class LeafRoot
	implements
		leaf_.Leaf<typeof root_.placement_.placement>,
		Node<typeof root_.placement_.placement, typeof leaf_.role_.role>,
		root_.Root<typeof leaf_.role_.role>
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
	public *iterateNodes(): Generator<
		resultOfIteration_.ResultOfIteration<this, null>,
		void,
		void
	> {
		const result: resultOfIteration_.ResultOfIteration<this, null> =
			new resultOfIteration_.ResultOfIteration<this, null>(this, null);
		yield result;
		return;
	}
	public readonly placement: typeof root_.placement_.placement =
		root_.placement_.placement;
	public readonly role: typeof leaf_.role_.role = leaf_.role_.role;
}
