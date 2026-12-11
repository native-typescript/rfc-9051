import type {envelope_} from "../../../../envelope/module.ts";
import type {Node} from "../../Node.ts";
import type {nonRoot_} from "../non-root/module.ts";
import type {role_} from "./role/module.ts";
export interface Rfc822<Placement extends string> extends Node<
	Placement,
	typeof role_.role
> {
	readonly childNodes: readonly [
		nonRoot_.supported_.Supported,
		...(readonly nonRoot_.supported_.Supported[]),
	];
	readonly contentDisposition: null | {
		readonly otherParameters: {readonly [name: string]: string};
		readonly standardizedParameters: {readonly filename: null | string};
		readonly value: `attachment` | `inline`;
	};
	readonly contentTransferEncoding:
		`7bit` | `8bit` | `base64` | `quoted-printable`;
	readonly envelope: envelope_.Envelope;
	readonly lineCount: number;
	readonly placement: Placement;
	readonly role: typeof role_.role;
	readonly size: number;
}
