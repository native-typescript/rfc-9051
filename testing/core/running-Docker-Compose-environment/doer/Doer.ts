import type {StartedTestContainer} from "testcontainers";
export type Doer = (
	dockerContainerOfDockerMailserver: StartedTestContainer,
) => Promise<void>;
