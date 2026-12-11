import type {schemaForProcessEnv_} from "../../../../../../schema-for-process-env/module.ts";
import type {DockerMailserver} from "../DockerMailserver.ts";
import {fields_} from "../fields/module.ts";
export function parse(
	processEnv: typeof schemaForProcessEnv_.schema.infer,
): DockerMailserver {
	const imap = fields_.imap_.parsingFromProcessEnv_.parse(
		processEnv,
	) satisfies fields_.imap_.Imap;
	const dockerMailserver = {
		dockerContainer: {name: `docker-mailserver`},
		imap: imap,
	} as const satisfies DockerMailserver;
	return dockerMailserver;
}
