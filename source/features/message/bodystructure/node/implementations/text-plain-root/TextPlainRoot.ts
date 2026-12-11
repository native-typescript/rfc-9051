import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import type {Node} from "../../Node.ts";
import {root_} from "../root/module.ts";
import {textPlain_} from "../text-plain/module.ts";
export class TextPlainRoot
	implements
		Node<typeof root_.placement_.placement, typeof textPlain_.role_.role>,
		root_.Root<typeof textPlain_.role_.role>,
		textPlain_.TextPlain<typeof root_.placement_.placement>
{
	public constructor(
		contentDescription: null | string,
		contentDisposition: null | textPlain_.contentDisposition_.ContentDisposition,
		contentTransferEncoding: textPlain_.contentTransferEncoding_.ContentTransferEncoding,
		contentType: textPlain_.contentType_.ContentType,
	) {
		this.contentDescription = contentDescription;
		this.contentDisposition = contentDisposition;
		this.contentTransferEncoding = contentTransferEncoding;
		this.contentType = contentType;
	}
	public readonly contentDescription: null | string;
	public readonly contentDisposition: null | textPlain_.contentDisposition_.ContentDisposition;
	public readonly contentTransferEncoding: textPlain_.contentTransferEncoding_.ContentTransferEncoding;
	public readonly contentType: textPlain_.contentType_.ContentType;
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
	public readonly role: typeof textPlain_.role_.role = textPlain_.role_.role;
}
