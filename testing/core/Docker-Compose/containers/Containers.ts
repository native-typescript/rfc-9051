import type {StartedTestContainer} from "testcontainers";
export interface Containers {
	readonly dockerMailserver: StartedTestContainer;
}
