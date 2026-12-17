import type {Containers} from "../Containers.ts";
import type {StartedDockerComposeEnvironment} from "testcontainers";
import type {StartedGenericContainer} from "testcontainers/build/generic-container/started-generic-container.js";
export function extract(
	environment: StartedDockerComposeEnvironment,
): Containers {
	const dockerMailserverOfContainers = environment.getContainer(
		`docker-mailserver`,
	) satisfies StartedGenericContainer;
	const containers = {
		dockerMailserver: dockerMailserverOfContainers,
	} as const satisfies Containers;
	return containers;
}
