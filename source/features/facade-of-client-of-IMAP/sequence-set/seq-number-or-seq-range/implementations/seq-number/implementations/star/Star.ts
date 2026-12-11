import type {SeqNumber} from "../../SeqNumber.ts";
export class Star implements SeqNumber {
	public constructor() {}
	public serialize(): `*` {
		return `*`;
	}
}
