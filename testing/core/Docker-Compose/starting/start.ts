import {
	DockerComposeEnvironment,
	type StartedDockerComposeEnvironment,
	Wait,
} from "testcontainers";
export async function start(): Promise<StartedDockerComposeEnvironment> {
	const environment = new DockerComposeEnvironment(`./testing`, [
		`docker-compose.yaml`,
	]);
	const startedEnvironment = (await environment
		.withDefaultWaitStrategy(
			Wait.forLogMessage(
				`You need at least one mail account to start Dovecot (120s left for account creation before shutdown)`,
			),
		)
		.up()) satisfies StartedDockerComposeEnvironment;
	return startedEnvironment;
}
