import type {types_} from "./types/module.ts";
/**
 * https://datatracker.ietf.org/doc/html/rfc9051#name-flags-message-attribute
 */
export type Flag =
	| types_.keyword_.Keyword
	/* eslint-disable-next-line @typescript-eslint/no-redundant-type-constituents */
	| types_.systemFlag_.SystemFlag;
