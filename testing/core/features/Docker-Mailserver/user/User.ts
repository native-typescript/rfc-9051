import type {rfc5322_} from "@native-typescript/rfc-5322";
export class User {
	public constructor(
		address: rfc5322_.message_.headers_.addressSpecification_.address_.addrSpec_.AddrSpec,
		password: string,
	) {
		this.address = address;
		this.password = password;
	}
	public readonly address: rfc5322_.message_.headers_.addressSpecification_.address_.addrSpec_.AddrSpec;
	public readonly password: string;
}
