import type {SearchKey} from "../../SearchKey.ts";
import {type_} from "./type/module.ts";
export class Header<
	HeaderFldNameToUse extends string,
	AstringToUse extends string,
> implements SearchKey<typeof type_.type> {
	public constructor(headerFldName: HeaderFldNameToUse, astring: AstringToUse) {
		this.astring = astring;
		this.headerFldName = headerFldName;
	}
	public readonly astring: AstringToUse;
	public readonly headerFldName: HeaderFldNameToUse;
	public readonly type: typeof type_.type = type_.type;
}
