import type {user_} from "../user/module.ts";
import {waitingForDockerMailserverToRememberAddedUsers_} from "../waiting-for-Docker-Mailserver-to-remember-added-users/module.ts";
import type {StartedTestContainer} from "testcontainers";
export async function add(
	dockerMailserverDockerContainer: StartedTestContainer,
	users: readonly user_.User[],
): Promise<void> {
	await Promise.all(
		users.map<Promise<void>>(async function addUser(
			user: user_.User,
		): Promise<void> {
			await dockerMailserverDockerContainer.exec(
				`setup email add ${user.address.stringify()} ${user.password}`,
			);
			return;
		}),
	);
	await waitingForDockerMailserverToRememberAddedUsers_.wait();
	return;
}
