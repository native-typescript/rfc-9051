import type {ImapFlow} from "imapflow";
export type Doer = (
	/**
	 * The client is connected.
	 */
	client: ImapFlow,
) => Promise<void>;
