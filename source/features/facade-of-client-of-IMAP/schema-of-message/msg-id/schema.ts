import {rfc5322_} from "@native-typescript/rfc-5322";
import {type} from "arktype";
export const schema = type(`/^<.+@.+>$/`).pipe(function parseMsgId(
	msgIdAsString: string,
): rfc5322_.message_.headers_.msgId_.MsgId {
	const msgIdAsMsgId =
		rfc5322_.message_.headers_.msgId_.creatingFromString_.unsafely_.createMsgIdFromStringUnsafely(
			msgIdAsString,
		) satisfies rfc5322_.message_.headers_.msgId_.MsgId;
	return msgIdAsMsgId;
});
