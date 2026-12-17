import {User} from "../User.ts";
import {rfc5322_} from "@native-typescript/rfc-5322";
export function create(domain: string, localPart: string): User {
	const addressOfUser =
		new rfc5322_.message_.headers_.addressSpecification_.address_.addrSpec_.AddrSpec(
			localPart,
			domain,
		);
	const passwordOfUser = localPart satisfies string;
	const user = new User(addressOfUser, passwordOfUser);
	return user;
}
