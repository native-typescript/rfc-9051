import type {schemaForProcessEnv_} from "../../../../../../../../schema-for-process-env/module.ts";
import {fields_} from "../fields/module.ts";
import type {Imap} from "../Imap.ts";
export function parse(
	processEnv: typeof schemaForProcessEnv_.schema.infer,
): Imap {
	const port = fields_.port_.parsingFromProcessEnv_.parse(
		processEnv,
	) satisfies fields_.port_.Port;
	const imap = {port: port} as const satisfies Imap;
	return imap;
}
