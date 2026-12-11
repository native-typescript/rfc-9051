import type {Node} from "../../Node.ts";
import type {role_} from "./role/module.ts";
export interface TextNonPlain<Placement extends string> extends Node<
	Placement,
	typeof role_.role
> {
	readonly contentDisposition: null | {
		readonly otherParameters: {readonly [name: string]: string};
		readonly standardizedParameters: {readonly filename: null | string};
		readonly value: `attachment` | `inline`;
	};
	readonly contentTransferEncoding:
		`7bit` | `8bit` | `base64` | `quoted-printable`;
	readonly contentType: {
		readonly parameters: {
			readonly charset:
				`GB18030` | `ISO-8859-1` | `ISO-8859-2` | `US-ASCII` | `UTF-8` | null;
			readonly name: null | string;
		};
		readonly value: `text/html` | `text/xml`;
	};
}
