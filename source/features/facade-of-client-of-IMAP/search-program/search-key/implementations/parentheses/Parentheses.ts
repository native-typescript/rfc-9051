import type {searchKeys_} from "../../../search-keys/module.ts";
import type {SearchKey} from "../../SearchKey.ts";
import {type_} from "./type/module.ts";
export class Parentheses<
	SubSearchKeysToUse extends searchKeys_.SearchKeys,
> implements SearchKey<typeof type_.type> {
	public constructor(subSearchKeys: SubSearchKeysToUse) {
		this.subSearchKeys = subSearchKeys;
	}
	public readonly subSearchKeys: SubSearchKeysToUse;
	public readonly type: typeof type_.type = type_.type;
}
