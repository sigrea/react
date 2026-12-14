import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import * as adapter from "@sigrea/react";

const require = createRequire(import.meta.url);
const { molecule, signal } = require("@sigrea/core");
const { useMolecule, useSignal } = adapter;

assert.equal(require("@sigrea/react"), adapter);
assert.match(
	readFileSync(new URL(import.meta.resolve("@sigrea/react")), "utf8"),
	/^"use client";/,
);

const counter = molecule(() => ({ count: signal(1) }));
function Counter() {
	const { count } = useMolecule(counter);
	return createElement("span", null, useSignal(count));
}

assert.equal(renderToString(createElement(Counter)), "<span>1</span>");
