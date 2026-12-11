import {schemaOfUids_} from "./schema-of-uids/module.ts";
import type {ImapFlow, SearchObject} from "imapflow";
export async function fetch(
	client: ImapFlow,
	searchObject: SearchObject,
): Promise<readonly number[]> {
	const uids: unknown = await client.search(searchObject, {uid: true});
	const validatedUids: readonly number[] =
		schemaOfUids_.schemaOfUids.assert(uids);
	return validatedUids;
}
