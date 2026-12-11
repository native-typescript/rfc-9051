import type {searchKey_} from "../search-key/module.ts";
export type SearchKeys = readonly [
	searchKey_.SearchKey<string>,
	...(readonly searchKey_.SearchKey<string>[]),
];
