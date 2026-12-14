import type { DependencyList } from "react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

const hasDocument = typeof globalThis.document !== "undefined";
const useIsomorphicLayoutEffect = hasDocument ? useLayoutEffect : useEffect;
const isServerEnvironment = !hasDocument;

import type {
	IsAllOptional,
	MoleculeArgs,
	MoleculeFactory,
	MoleculeInstance,
	MoleculePropsGetter,
	ResolvedMoleculeProps,
} from "@sigrea/core";
import {
	disposeMolecule,
	mountMolecule,
	unmountMolecule,
	updateMoleculeProps,
} from "@sigrea/core";

interface MoleculeState<TReturn extends object, TProps extends object | void> {
	instance: MoleculeInstance<TReturn, TProps>;
	molecule: MoleculeFactory<TReturn, TProps>;
	disposed: boolean;
	pendingDisposeToken: symbol | null;
	livePropsDeps: DependencyList | undefined;
}

type StaticMoleculeProps<
	TProps extends object | void,
	TSource,
> = TSource extends (...args: never[]) => unknown
	? never
	: TSource & ResolvedMoleculeProps<TProps>;

type ReactMoleculeArgs<
	TProps extends object | void,
	TSource = ResolvedMoleculeProps<TProps>,
> = TProps extends void
	? []
	: IsAllOptional<TProps> extends true
		? | [props?: StaticMoleculeProps<TProps, TSource>]
			| [props: MoleculePropsGetter<TProps>, deps: DependencyList]
		: | [props: StaticMoleculeProps<TProps, TSource>]
			| [props: MoleculePropsGetter<TProps>, deps: DependencyList];

function disposeState<T extends object, P extends object | void>(
	state: MoleculeState<T, P>,
): void {
	if (state.disposed) {
		return;
	}
	state.disposed = true;
	state.pendingDisposeToken = null;
	disposeMolecule(state.instance);
}

function schedulePendingDispose<T extends object, P extends object | void>(
	state: MoleculeState<T, P>,
): void {
	const token = Symbol();
	state.pendingDisposeToken = token;
	queueMicrotask(() => {
		if (state.pendingDisposeToken === token) {
			disposeState(state);
		}
	});
}

export function useMolecule<
	TReturn extends object,
	TProps extends object | void = void,
	TSource = ResolvedMoleculeProps<TProps>,
>(
	molecule: MoleculeFactory<TReturn, TProps>,
	...args: ReactMoleculeArgs<TProps, TSource>
): MoleculeInstance<TReturn, TProps> {
	const propsSource = args[0];
	const propsDeps = resolvePropsDeps(propsSource, args[1]);

	const first = useRef<MoleculeState<TReturn, TProps> | undefined>(undefined);
	function createState(): MoleculeState<TReturn, TProps> {
		const initialProps = resolveProps(propsSource);
		const moleculeArgs =
			initialProps === undefined
				? ([] as MoleculeArgs<TProps>)
				: ([initialProps as TProps] as MoleculeArgs<TProps>);
		const state: MoleculeState<TReturn, TProps> = {
			instance: molecule(...moleculeArgs),
			molecule,
			disposed: false,
			pendingDisposeToken: null,
			livePropsDeps: propsDeps === undefined ? undefined : [...propsDeps],
		};
		if (isServerEnvironment) {
			schedulePendingDispose(state);
		}
		return state;
	}

	// A replacement belongs to the render until React commits it.
	const [, refresh] = useState(0);
	const committed = useRef<MoleculeState<TReturn, TProps> | undefined>(
		undefined,
	);
	const stored = committed.current ?? first.current;
	const state =
		stored?.molecule === molecule && !stored.disposed ? stored : createState();
	if (stored === undefined) {
		first.current = state;
	}
	const { instance } = state;

	useIsomorphicLayoutEffect(() => {
		if (
			propsDeps === undefined ||
			areDependencyListsEqual(state.livePropsDeps, propsDeps)
		) {
			return;
		}
		updateMoleculeProps(
			instance,
			resolvePropsForUpdate<TProps, TSource>(propsSource),
		);
		state.livePropsDeps = [...propsDeps];
	});

	useIsomorphicLayoutEffect(() => {
		first.current = undefined;
		if (state.disposed) {
			refresh((version) => version + 1);
			return;
		}
		state.pendingDisposeToken = null;
		try {
			mountMolecule(instance);
		} catch (mountError) {
			try {
				disposeState(state);
			} catch (disposeError) {
				throw new AggregateError(
					[mountError, disposeError],
					"Failed to mount molecule instance; disposal also failed.",
				);
			}
			throw mountError;
		}
		committed.current = state;

		return () => {
			try {
				unmountMolecule(instance);
			} finally {
				schedulePendingDispose(state);
			}
		};
	}, [state, instance]);

	return instance;
}

function resolveProps<
	TProps extends object | void,
	TSource = ResolvedMoleculeProps<TProps>,
>(
	source: ReactMoleculeArgs<TProps, TSource>[0],
): Exclude<TProps, void> | undefined {
	const props = typeof source === "function" ? source() : source;
	if (props !== undefined && (typeof props !== "object" || props === null)) {
		throw new TypeError("useMolecule props must be an object.");
	}
	return props as Exclude<TProps, void> | undefined;
}

function resolvePropsForUpdate<
	TProps extends object | void,
	TSource = ResolvedMoleculeProps<TProps>,
>(
	source: ReactMoleculeArgs<TProps, TSource>[0],
): ResolvedMoleculeProps<TProps> {
	return (resolveProps<TProps, TSource>(source) ??
		{}) as ResolvedMoleculeProps<TProps>;
}

function isPropsGetter<
	TProps extends object | void,
	TSource = ResolvedMoleculeProps<TProps>,
>(
	source: ReactMoleculeArgs<TProps, TSource>[0],
): source is Extract<ReactMoleculeArgs<TProps, TSource>[0], () => object> {
	return typeof source === "function";
}

function resolvePropsDeps<
	TProps extends object | void,
	TSource = ResolvedMoleculeProps<TProps>,
>(
	source: ReactMoleculeArgs<TProps, TSource>[0],
	deps: DependencyList | undefined,
): DependencyList | undefined {
	if (!isPropsGetter<TProps, TSource>(source)) {
		return undefined;
	}

	if (!Array.isArray(deps)) {
		throw new TypeError(
			"useMolecule props getter in React requires a dependency list.",
		);
	}

	return deps;
}

function areDependencyListsEqual(
	current: DependencyList | undefined,
	next: DependencyList | undefined,
): boolean {
	if (current === undefined || next === undefined) {
		return current === next;
	}

	if (current.length !== next.length) {
		return false;
	}

	for (let index = 0; index < current.length; index += 1) {
		if (!Object.is(current[index], next[index])) {
			return false;
		}
	}

	return true;
}
