import type {configuration_} from "../configuration/module.ts";
import {store_} from "./store/module.ts";
/**
 * A [facade](https://en.wikipedia.org/wiki/Facade_pattern) for performing the [UID command](https://datatracker.ietf.org/doc/html/rfc9051#name-uid-command). You can safely call this facade's methods concurrently. Each method call will instantiate a new client to do the work.
 */
export class Uid {
	public constructor(configuration: configuration_.Configuration) {
		this.store = new store_.Store(configuration);
	}
	/**
	 * A [facade](https://en.wikipedia.org/wiki/Facade_pattern) for performing the [UID command](https://datatracker.ietf.org/doc/html/rfc9051#name-uid-command) with the [STORE command](https://datatracker.ietf.org/doc/html/rfc9051#name-store-command). You can safely call this facade's methods concurrently. Each method call will instantiate a new client to do the work.
	 */
	public readonly store: store_.Store;
}
