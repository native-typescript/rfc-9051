import {body_} from "../../../../body/module.ts";
import type {envelope_} from "../../../../envelope/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import type {Node} from "../../Node.ts";
import type {nonRoot_} from "../non-root/module.ts";
import {rfc822_} from "../RFC-822/module.ts";
import {root_} from "../root/module.ts";
export class Rfc822Root
	implements
		Node<typeof root_.placement_.placement, typeof rfc822_.role_.role>,
		rfc822_.Rfc822<typeof root_.placement_.placement>,
		root_.Root<typeof rfc822_.role_.role>
{
	public constructor(
		childNodes: readonly [
			nonRoot_.supported_.Supported,
			...(readonly nonRoot_.supported_.Supported[]),
		],
		contentDescription: null | string,
		envelope: envelope_.Envelope,
		contentTransferEncoding: `7bit` | `8bit` | `base64` | `quoted-printable`,
		size: number,
		lineCount: number,
		contentDisposition: null | {
			readonly otherParameters: {readonly [name: string]: string};
			readonly standardizedParameters: {readonly filename: null | string};
			readonly value: `attachment` | `inline`;
		},
	) {
		this.childNodes = childNodes;
		this.contentDescription = contentDescription;
		this.envelope = envelope;
		this.contentTransferEncoding = contentTransferEncoding;
		this.size = size;
		this.lineCount = lineCount;
		this.contentDisposition = contentDisposition;
	}
	public readonly childNodes: readonly [
		nonRoot_.supported_.Supported,
		...(readonly nonRoot_.supported_.Supported[]),
	];
	public readonly contentDescription: null | string;
	public readonly contentDisposition: null | {
		readonly otherParameters: {readonly [name: string]: string};
		readonly standardizedParameters: {readonly filename: null | string};
		readonly value: `attachment` | `inline`;
	};
	public readonly contentTransferEncoding:
		`7bit` | `8bit` | `base64` | `quoted-printable`;
	public readonly envelope: envelope_.Envelope;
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
	public readonly lineCount: number;
	public readonly placement: typeof root_.placement_.placement =
		root_.placement_.placement;
	public readonly role: typeof rfc822_.role_.role = rfc822_.role_.role;
	public readonly size: number;
}
