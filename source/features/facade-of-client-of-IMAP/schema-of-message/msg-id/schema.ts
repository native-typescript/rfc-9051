import {rfc5322} from "@native-typescript/rfc-5322";
import {type} from "arktype";
export const schema = type(`/^<.+@.+>$/`).pipe(function parseMsgId(
	msgIdAsString: string,
): rfc5322.MsgId {
	const msgIdAsMsgId: rfc5322.MsgId =
		rfc5322.createMsgIdFromStringUnsafely(msgIdAsString);
	return msgIdAsMsgId;
});
