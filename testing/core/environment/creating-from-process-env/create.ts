import type {schemaForProcessEnv_} from "../../schema-for-process-env/module.ts";
import type {Environment} from "../Environment.ts";
import {fields_} from "../fields/module.ts";
export function create(
	processEnv: typeof schemaForProcessEnv_.schema.infer,
): Environment {
	const configurationOfEnvironment =
		fields_.configuration_.parsingFromProcessEnv_.parse(
			processEnv,
		) satisfies fields_.configuration_.Configuration;
	const environment = {
		configuration: configurationOfEnvironment,
	} as const satisfies Environment;
	return environment;
}
