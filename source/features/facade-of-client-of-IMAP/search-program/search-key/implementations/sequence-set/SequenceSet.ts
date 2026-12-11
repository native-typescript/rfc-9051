import type {sequenceSet_} from "../../../../sequence-set/module.ts";
import type {SearchKey} from "../../SearchKey.ts";
import {type_} from "./type/module.ts";
export class SequenceSet<
	SequenceSetToUse extends sequenceSet_.SequenceSet,
> implements SearchKey<typeof type_.type> {
	public constructor(sequenceSet: SequenceSetToUse) {
		this.sequenceSet = sequenceSet;
	}
	public readonly sequenceSet: SequenceSetToUse;
	public readonly type: typeof type_.type = type_.type;
}
