import type {Node} from "../../Node.ts";
import type {nonRoot_} from "../non-root/module.ts";
import type {role_} from "./role/module.ts";
export interface Branch<Placement extends string> extends Node<
	Placement,
	typeof role_.role
> {
	readonly childNodes: readonly [
		nonRoot_.NonRoot<string>,
		...(readonly nonRoot_.NonRoot<string>[]),
	];
	readonly contentType: {
		readonly parameters: {readonly boundary: string};
		readonly value:
			`multipart/alternative` | `multipart/mixed` | `multipart/related`;
	};
}
