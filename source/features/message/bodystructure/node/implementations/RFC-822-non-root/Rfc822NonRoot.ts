import type {body_} from "../../../../body/module.ts";
import type {envelope_} from "../../../../envelope/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import type {Node} from "../../Node.ts";
import {nonRoot_} from "../non-root/module.ts";
import {rfc822_} from "../RFC-822/module.ts";
export class Rfc822NonRoot
	implements
		Node<typeof nonRoot_.placement_.placement, typeof rfc822_.role_.role>,
		nonRoot_.NonRoot<typeof rfc822_.role_.role>,
		rfc822_.Rfc822<typeof nonRoot_.placement_.placement>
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
	public readonly lineCount: number;
	public readonly placement: typeof nonRoot_.placement_.placement =
		nonRoot_.placement_.placement;
	public readonly role: typeof rfc822_.role_.role = rfc822_.role_.role;
	public readonly size: number;
}
