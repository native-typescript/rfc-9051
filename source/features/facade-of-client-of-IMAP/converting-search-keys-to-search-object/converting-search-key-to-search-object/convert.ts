import type {searchProgram_} from "../../search-program/module.ts";
import {applyingSearchKeyToSearchObject_} from "./applying-search-key-to-search-object/module.ts";
import type {SearchObject} from "imapflow";
export function convert(
	searchKey: searchProgram_.searchKey_.supported_.Supported,
): SearchObject {
	const searchObject: SearchObject = {};
	applyingSearchKeyToSearchObject_.apply(searchObject, searchKey);
	return searchObject;
}
