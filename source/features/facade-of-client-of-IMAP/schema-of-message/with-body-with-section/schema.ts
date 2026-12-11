import {message_} from "../../../message/module.ts";
import {bodystructure_} from "../bodystructure/module.ts";
import {envelope_} from "../envelope/module.ts";
import {flags_} from "../flags/module.ts";
import {headers_} from "../headers/module.ts";
import {id_} from "../id/module.ts";
import {internalDate_} from "../internalDate/module.ts";
import {modseq_} from "../modseq/module.ts";
import {seq_} from "../seq/module.ts";
import {uid_} from "../uid/module.ts";
import {bodyParts_} from "./bodyParts/module.ts";
import {type} from "arktype";
export const schema = type({
	"+": `reject`,
	bodyParts: bodyParts_.schema,
	bodyStructure: bodystructure_.schema,
	envelope: envelope_.schema,
	flags: flags_.schema,
	headers: headers_.schema,
	id: id_.schema,
	internalDate: internalDate_.schema,
	modseq: modseq_.schema,
	seq: seq_.schema,
	uid: uid_.schema,
}).pipe(function parseMessageWithBodyWithSection(message): message_.Message<
	Uint8Array<ArrayBuffer>
> {
	const parsedMessage: message_.Message<Uint8Array<ArrayBuffer>> =
		new message_.Message<Uint8Array<ArrayBuffer>>(
			message.bodyParts,
			message.bodyStructure,
			message.envelope,
			message.flags,
			message.internalDate,
			message.uid,
		);
	return parsedMessage;
});
