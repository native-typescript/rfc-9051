import type {SearchKey} from "../../SearchKey.ts";
import {type_} from "./type/module.ts";
export class Not<SearchKeyToUse extends SearchKey<string>> implements SearchKey<
	typeof type_.type
> {
	public constructor(searchKey: SearchKeyToUse) {
		this.searchKey = searchKey;
	}
	public readonly searchKey: SearchKeyToUse;
	public readonly type: typeof type_.type = type_.type;
}
