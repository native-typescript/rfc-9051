import type {schemaForProcessEnv_} from "../../../../../../schema-for-process-env/module.ts";
import type {DockerCompose} from "../DockerCompose.ts";
import {fields_} from "../fields/module.ts";
export function parse(
	processEnv: typeof schemaForProcessEnv_.schema.infer,
): DockerCompose {
	const build = fields_.build_.parsingFromProcessEnv_.parse(
		processEnv,
	) satisfies fields_.build_.Build;
	const dockerCompose = {build: build} as const satisfies DockerCompose;
	return dockerCompose;
}
