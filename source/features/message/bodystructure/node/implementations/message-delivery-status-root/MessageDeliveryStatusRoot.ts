import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import type {Node} from "../../Node.ts";
import {messageDeliveryStatus_} from "../message-delivery-status/module.ts";
import {root_} from "../root/module.ts";
export class MessageDeliveryStatusRoot
	implements
		messageDeliveryStatus_.MessageDeliveryStatus<
			typeof root_.placement_.placement
		>,
		Node<
			typeof root_.placement_.placement,
			typeof messageDeliveryStatus_.role_.role
		>,
		root_.Root<typeof messageDeliveryStatus_.role_.role>
{
	public constructor(
		contentDescription: null | string,
		contentDisposition: null | {
			readonly otherParameters: {readonly [name: string]: string};
			readonly standardizedParameters: {readonly filename: null | string};
			readonly value: `attachment` | `inline`;
		},
		contentTransferEncoding: `7bit` | `8bit` | `base64` | `quoted-printable`,
		contentType: {
			readonly parameters: {
				readonly charset:
					`GB18030` | `ISO-8859-1` | `ISO-8859-2` | `US-ASCII` | `UTF-8` | null;
			};
			readonly value: `message/delivery-status`;
		},
	) {
		this.contentDescription = contentDescription;
		this.contentDisposition = contentDisposition;
		this.contentTransferEncoding = contentTransferEncoding;
		this.contentType = contentType;
	}
	public readonly contentDescription: null | string;
	public readonly contentDisposition: null | {
		readonly otherParameters: {readonly [name: string]: string};
		readonly standardizedParameters: {readonly filename: null | string};
		readonly value: `attachment` | `inline`;
	};
	public readonly contentTransferEncoding:
		`7bit` | `8bit` | `base64` | `quoted-printable`;
	public readonly contentType: {
		readonly parameters: {
			readonly charset:
				`GB18030` | `ISO-8859-1` | `ISO-8859-2` | `US-ASCII` | `UTF-8` | null;
		};
		readonly value: `message/delivery-status`;
	};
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
	public readonly role: typeof messageDeliveryStatus_.role_.role =
		messageDeliveryStatus_.role_.role;
}
