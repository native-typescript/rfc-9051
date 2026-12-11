import type {ImapFlow} from "imapflow";
export type Doer<Result> = (
	/**
	 * The client is connected.
	 */
	client: ImapFlow,
) => AsyncIterable<Result, void, void>;
