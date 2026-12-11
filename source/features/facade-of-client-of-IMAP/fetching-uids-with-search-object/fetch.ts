import {schemaOfUids_} from "./schema-of-uids/module.ts";
import type {ImapFlow, SearchObject} from "imapflow";
export async function fetch(
	client: ImapFlow,
	searchObject: SearchObject,
): Promise<readonly number[]> {
	const uids: unknown = await client.search(searchObject, {uid: true});
	const validatedUids = schemaOfUids_.schemaOfUids.assert(
		uids,
	) satisfies readonly number[];
	return validatedUids;
}
