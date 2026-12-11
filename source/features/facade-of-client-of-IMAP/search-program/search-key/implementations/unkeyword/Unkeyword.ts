import type {SearchKey} from "../../SearchKey.ts";
import {type_} from "./type/module.ts";
export class Unkeyword<FlagKeywordToUse extends string> implements SearchKey<
	typeof type_.type
> {
	public constructor(flagKeyword: FlagKeywordToUse) {
		this.flagKeyword = flagKeyword;
	}
	public readonly flagKeyword: FlagKeywordToUse;
	public readonly type: typeof type_.type = type_.type;
}
