import type {body_} from "../../../../body/module.ts";
import {resultOfIteration_} from "../../../result-of-iteration/module.ts";
import type {Node} from "../../Node.ts";
import {messageDeliveryStatus_} from "../message-delivery-status/module.ts";
import {nonRoot_} from "../non-root/module.ts";
export class MessageDeliveryStatusNonRoot
	implements
		messageDeliveryStatus_.MessageDeliveryStatus<
			typeof nonRoot_.placement_.placement
		>,
		Node<
			typeof nonRoot_.placement_.placement,
			typeof messageDeliveryStatus_.role_.role
		>,
		nonRoot_.NonRoot<typeof messageDeliveryStatus_.role_.role>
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
				readonly name: null | string;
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
			readonly name: null | string;
		};
		readonly value: `message/delivery-status`;
	};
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
	public readonly role: typeof messageDeliveryStatus_.role_.role =
		messageDeliveryStatus_.role_.role;
}
