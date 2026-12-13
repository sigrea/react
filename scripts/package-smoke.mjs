import assert from "node:assert/strict";

export const peers = ["@sigrea/core@0.7.0", "react@18.0.0", "react-dom@18.0.0"];

export async function smoke(load) {
	const { molecule, signal } = await load("@sigrea/core");
	const { useMolecule, useSignal } = await load("@sigrea/react");
	const { createElement } = await load("react");
	const { renderToString } = await load("react-dom/server");

	const counter = molecule(() => ({ count: signal(1) }));
	function Counter() {
		const { count } = useMolecule(counter);
		return createElement("span", null, useSignal(count));
	}

	assert.equal(renderToString(createElement(Counter)), "<span>1</span>");
}
