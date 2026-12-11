import type {SearchKey} from "../../SearchKey.ts";
import {type_} from "./type/module.ts";
export class Subject<AstringToUse extends string> implements SearchKey<
	typeof type_.type
> {
	public constructor(astring: AstringToUse) {
		this.astring = astring;
	}
	public readonly astring: AstringToUse;
	public readonly type: typeof type_.type = type_.type;
}
