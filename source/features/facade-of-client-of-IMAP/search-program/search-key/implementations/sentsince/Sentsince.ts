import type {SearchKey} from "../../SearchKey.ts";
import {type_} from "./type/module.ts";
export class Sentsince implements SearchKey<typeof type_.type> {
	public constructor(date: Date) {
		this.date = date;
	}
	public readonly date: Date;
	public readonly type: typeof type_.type = type_.type;
}
