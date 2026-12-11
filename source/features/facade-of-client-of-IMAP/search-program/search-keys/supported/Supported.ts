import type {searchKey_} from "../../search-key/module.ts";
export type Supported = readonly [
	searchKey_.supported_.Supported,
	...(readonly searchKey_.supported_.Supported[]),
];
