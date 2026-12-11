import type {sequenceSet_} from "../../../sequence-set/module.ts";
import type {searchKeys_} from "../../search-keys/module.ts";
import type {implementations_} from "../implementations/module.ts";
export type Supported =
	| implementations_.all_.All
	| implementations_.answered_.Answered
	| implementations_.bcc_.Bcc<string>
	| implementations_.before_.Before
	| implementations_.body_.Body<string>
	| implementations_.cc_.Cc<string>
	| implementations_.deleted_.Deleted
	| implementations_.draft_.Draft
	| implementations_.flagged_.Flagged
	| implementations_.from_.From<string>
	| implementations_.header_.Header<string, string>
	| implementations_.keyword_.Keyword<string>
	| implementations_.larger_.Larger<number>
	| implementations_.not_.Not<Supported>
	| implementations_.on_.On
	| implementations_.or_.Or<Supported, Supported>
	| implementations_.parentheses_.Parentheses<searchKeys_.supported_.Supported>
	| implementations_.seen_.Seen
	| implementations_.sentefore_.Sentefore
	| implementations_.senton_.Senton
	| implementations_.sentsince_.Sentsince
	| implementations_.sequenceSet_.SequenceSet<sequenceSet_.SequenceSet>
	| implementations_.since_.Since
	| implementations_.smaller_.Smaller<number>
	| implementations_.subject_.Subject<string>
	| implementations_.text_.Text<string>
	| implementations_.to_.To<string>
	| implementations_.uid_.Uid<sequenceSet_.SequenceSet>
	| implementations_.unanswered_.Unanswered
	| implementations_.undeleted_.Undeleted
	| implementations_.undraft_.Undraft
	| implementations_.unflagged_.Unflagged
	| implementations_.unkeyword_.Unkeyword<string>
	| implementations_.unseen_.Unseen;
