import type {Node} from "../../Node.ts";
import type {contentDisposition_} from "./content-disposition/module.ts";
import type {contentTransferEncoding_} from "./content-transfer-encoding/module.ts";
import type {contentType_} from "./content-type/module.ts";
import type {role_} from "./role/module.ts";
export interface TextPlain<Placement extends string> extends Node<
	Placement,
	typeof role_.role
> {
	readonly contentDisposition: contentDisposition_.ContentDisposition | null;
	readonly contentTransferEncoding: contentTransferEncoding_.ContentTransferEncoding;
	readonly contentType: contentType_.ContentType;
}
