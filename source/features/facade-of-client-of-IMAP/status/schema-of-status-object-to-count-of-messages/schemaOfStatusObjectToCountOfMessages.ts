import {type} from "arktype";
export const schemaOfStatusObjectToCountOfMessages = type({
	"+": `reject`,
	messages: `number >= 0`,
	path: `string > 0`,
}).pipe(function extractCountOfMessages(rawStatus): number {
	return rawStatus.messages;
});
