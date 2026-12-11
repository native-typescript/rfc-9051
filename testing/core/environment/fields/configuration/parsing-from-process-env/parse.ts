import type {schemaForProcessEnv_} from "../../../../schema-for-process-env/module.ts";
import type {Configuration} from "../Configuration.ts";
import {fields_} from "../fields/module.ts";
export function parse(
	processEnv: typeof schemaForProcessEnv_.schema.infer,
): Configuration {
	const dockerCompose = fields_.dockerCompose_.parsingFromProcessEnv_.parse(
		processEnv,
	) satisfies fields_.dockerCompose_.DockerCompose;
	const dockerMailserver =
		fields_.dockerMailserver_.parsingFromProcessEnv_.parse(
			processEnv,
		) satisfies fields_.dockerMailserver_.DockerMailserver;
	const configuration = {
		dockerCompose: dockerCompose,
		dockerMailserver: dockerMailserver,
		domain: `main.rfc-9051`,
	} as const satisfies Configuration;
	return configuration;
}
