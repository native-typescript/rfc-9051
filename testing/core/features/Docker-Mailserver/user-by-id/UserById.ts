import type {user_} from "../user/module.ts";
export interface UserById {
	readonly [id: string]: user_.User;
}
