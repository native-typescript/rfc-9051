import type {SearchKey} from "../../SearchKey.ts";
import {type_} from "./type/module.ts";
export class Answered implements SearchKey<typeof type_.type> {
	public constructor() {}
	public readonly type: typeof type_.type = type_.type;
}
