import type {SearchKey} from "../../SearchKey.ts";
import {type_} from "./type/module.ts";
export class Smaller<NumberToUse extends number> implements SearchKey<
	typeof type_.type
> {
	public constructor(number: NumberToUse) {
		this.number = number;
	}
	public readonly number: NumberToUse;
	public readonly type: typeof type_.type = type_.type;
}
