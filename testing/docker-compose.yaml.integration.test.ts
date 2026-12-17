import {core_} from "./core/module.ts";
import {expect} from "expect";
import {describe, test} from "node:test";
import type {ExecResult} from "testcontainers";
await describe(`docker-compose.yaml`, async function executeTests(): Promise<void> {
	await test(
		`Starts the Docker Mailserver container`,
		{timeout: 480000},
		async function executeTest(): Promise<void> {
			await core_.dockerCompose_.runningIn_.run(
				async function executeTestWithinRunningEnvironment(
					containers: core_.dockerCompose_.containers_.Containers,
				): Promise<void> {
					const result = (await containers.dockerMailserver.exec(
						`true`,
					)) satisfies ExecResult;
					expect(result.exitCode).toBe(0);
					return;
				},
			);
			return;
		},
	);
	return;
});
