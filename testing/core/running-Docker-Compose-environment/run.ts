import type {environment_} from "../environment/module.ts";
import {startingDockerComposeEnvironment_} from "../starting-Docker-Compose-environment/module.ts";
import type {doer_} from "./doer/module.ts";
import type {
	StartedDockerComposeEnvironment,
	StartedTestContainer,
} from "testcontainers";
export async function run(
	doer: doer_.Doer,
	configuration: environment_.fields_.configuration_.Configuration,
): Promise<void> {
	const dockerComposeEnvironment: StartedDockerComposeEnvironment =
		await startingDockerComposeEnvironment_.start(configuration);
	try {
		const dockerMailserverDockerContainer: StartedTestContainer =
			dockerComposeEnvironment.getContainer(
				configuration.dockerMailserver.dockerContainer.name,
			);
		await doer(dockerMailserverDockerContainer);
		return;
	} finally {
		await dockerComposeEnvironment.down();
	}
}
