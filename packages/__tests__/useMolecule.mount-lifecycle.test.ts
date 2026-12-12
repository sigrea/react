import { StrictMode, createElement } from "react";
import {
	afterEach,
	beforeEach,
	describe,
	expect,
	it,
	vi,
} from "vite-plus/test";

import {
	type MoleculeInstance,
	type Signal,
	disposeTrackedMolecules,
	molecule,
	onDispose,
	onMount,
	onUnmount,
	signal,
	trackMolecule,
	watch,
} from "@sigrea/core";

import { useMolecule } from "../useMolecule";
import { createTestRoot, flushMicrotasks } from "./testUtils";

describe("useMolecule mount lifecycle", () => {
	let root: ReturnType<typeof createTestRoot>;

	beforeEach(() => {
		root = createTestRoot();
	});

	afterEach(async () => {
		await root.unmount();
		disposeTrackedMolecules();
	});

	it("calls onMount after component mounts", async () => {
		const onMountCallback = vi.fn();
		const testMolecule = molecule(() => {
			onMount(() => {
				onMountCallback();
			});
			return {};
		});

		function TestComponent() {
			useMolecule(testMolecule);
			return null;
		}

		expect(onMountCallback).not.toHaveBeenCalled();

		await root.render(createElement(TestComponent));

		expect(onMountCallback).toHaveBeenCalledTimes(1);
	});

	it.each([
		{ name: "the initial mount", strictMode: false, failingAttempt: 1 },
		{ name: "the Strict Mode replay", strictMode: true, failingAttempt: 2 },
	])(
		"releases setup resources when $name fails",
		async ({ strictMode, failingAttempt }) => {
			const failure = new Error("mount failed");
			const source = new EventTarget();
			const listener = vi.fn();
			let mountAttempts = 0;
			const testMolecule = molecule(() => {
				const handleChange = () => listener();
				source.addEventListener("change", handleChange);
				onDispose(() => source.removeEventListener("change", handleChange));
				onMount(() => {
					mountAttempts += 1;
					if (mountAttempts === failingAttempt) {
						source.dispatchEvent(new Event("change"));
						throw failure;
					}
				});
				return {};
			});

			function TestComponent() {
				trackMolecule(useMolecule(testMolecule));
				return null;
			}

			const view = createElement(TestComponent);
			await expect(
				root.render(strictMode ? createElement(StrictMode, null, view) : view),
			).rejects.toBe(failure);
			expect(listener).toHaveBeenCalledTimes(1);

			source.dispatchEvent(new Event("change"));
			expect(listener).toHaveBeenCalledTimes(1);
		},
	);

	it("reports both errors when mounting and disposal fail", async () => {
		const mountError = new Error("mount failed");
		const disposeError = new Error("disposal failed");
		const testMolecule = molecule(() => {
			onMount(() => {
				throw mountError;
			});
			onDispose(() => {
				throw disposeError;
			});
			return {};
		});

		function TestComponent() {
			useMolecule(testMolecule);
			return null;
		}

		await expect(root.render(createElement(TestComponent))).rejects.toThrow(
			expect.objectContaining({
				errors: [
					mountError,
					expect.objectContaining({ errors: [disposeError] }),
				],
			}),
		);
	});

	it("disposes the molecule even when unmount cleanup throws", async () => {
		const failure = new Error("unmount cleanup failed");
		const dispose = vi.fn();
		const testMolecule = molecule(() => {
			onDispose(dispose);
			onUnmount(() => {
				throw failure;
			});
			return {};
		});

		function TestComponent() {
			trackMolecule(useMolecule(testMolecule));
			return null;
		}

		await root.render(createElement(TestComponent));
		expect(dispose).not.toHaveBeenCalled();

		await expect(root.unmount()).rejects.toThrow(
			expect.objectContaining({ errors: [failure] }),
		);
		await flushMicrotasks();

		expect(dispose).toHaveBeenCalledTimes(1);
	});

	it("defers watch execution until after mount", async () => {
		const watchCallback = vi.fn();
		const setupCallback = vi.fn();

		const testMolecule = molecule(() => {
			const count = signal(0);

			setupCallback();

			watch(count, (value) => {
				watchCallback(value);
			});

			return { count };
		});

		function TestComponent() {
			useMolecule(testMolecule);
			return null;
		}

		await root.render(createElement(TestComponent));

		expect(setupCallback).toHaveBeenCalledTimes(1);
		expect(watchCallback).not.toHaveBeenCalled();

		await flushMicrotasks(2);

		expect(watchCallback).not.toHaveBeenCalled();
	});

	it("executes watch callback when signal changes after mount", async () => {
		const watchCallback = vi.fn();

		const testMolecule = molecule(() => {
			const count = signal(0);

			watch(count, (value) => {
				watchCallback(value);
			});

			return { count };
		});

		const observed: Array<MoleculeInstance<{ count: Signal<number> }>> = [];

		function TestComponent() {
			const instance = useMolecule(testMolecule);
			observed.push(instance);
			return null;
		}

		await root.render(createElement(TestComponent));
		await flushMicrotasks(2);

		expect(watchCallback).not.toHaveBeenCalled();
		expect(observed).toHaveLength(1);

		observed[0].count.value = 42;
		await flushMicrotasks(2);

		expect(watchCallback).toHaveBeenCalledTimes(1);
		expect(watchCallback).toHaveBeenCalledWith(42);
	});
});
