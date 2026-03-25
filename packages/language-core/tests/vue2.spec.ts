import { describe, expect, test } from 'vite-plus/test';
import * as ts from 'typescript';
import { createVueLanguagePlugin } from '..';
import { getDefaultCompilerOptions } from '../lib/compilerOptions';

describe('Vue 2 support', () => {
	test('uses the correct options wrapper for legacy targets', () => {
		expect(getDefaultCompilerOptions(2).optionsWrapper).toEqual([
			`(await import('vue')).default.extend(`,
			`)`,
		]);
		expect(getDefaultCompilerOptions(2.7).optionsWrapper).toEqual([
			`(await import('vue')).defineComponent(`,
			`)`,
		]);
	});

	test('uses the Vue 2 template compiler for legacy template rules', () => {
		const source = `
<template>
	<template v-for="item in items">
		<div :key="item" />
	</template>
</template>
<script>
export default {
	data() {
		return {
			items: [1, 2, 3],
		};
	},
};
</script>
`;

		expect(
			getTemplateErrors(source, 2).some((error: { code: number | string }) => error.code === 33),
		).toBe(false);
		expect(
			getTemplateErrors(source, 3).some((error: { code: number | string }) => error.code === 33),
		).toBe(true);
	});

	test('generates Vue 2 v-model props as value', () => {
		const source = `
<template>
	<Child v-model="msg" />
</template>
<script>
const Child = {};

export default {
	components: {
		Child,
	},
	data() {
		return {
			msg: '',
		};
	},
};
</script>
`;

		expect(getGeneratedScript(source, 2)).toContain(`value:`);
		expect(getGeneratedScript(source, 2)).not.toContain(`modelValue:`);
		expect(getGeneratedScript(source, 3)).toContain(`modelValue:`);
	});
});

function getTemplateErrors(source: string, target: number) {
	const code = createCode(source, target);
	return code.sfc.template?.errors ?? [];
}

function getGeneratedScript(source: string, target: number) {
	const code = createCode(source, target);
	const scriptCode = findEmbeddedCode(code, (embedded) => embedded.id.startsWith('script_'));
	if (!scriptCode) {
		throw new Error('Cannot find generated script.');
	}
	return scriptCode.snapshot.getText(0, scriptCode.snapshot.getLength());
}

function createCode(source: string, target: number) {
	const plugin = createVueLanguagePlugin<string>(
		ts,
		{},
		getDefaultCompilerOptions(target),
		(fileName) => fileName,
	);
	const code = (plugin as any).createVirtualCode?.(
		'/fixtures/legacy.vue',
		'vue',
		ts.ScriptSnapshot.fromString(source),
	);
	if (!code) {
		throw new Error('Cannot create Vue virtual code.');
	}
	return code as typeof code & {
		sfc: {
			template?: {
				errors: { code: number | string }[];
			};
		};
		embeddedCodes: {
			id: string;
			snapshot: ts.IScriptSnapshot;
			embeddedCodes?: any[];
		}[];
	};
}

function findEmbeddedCode(
	code: {
		embeddedCodes?: {
			id: string;
			snapshot: ts.IScriptSnapshot;
			embeddedCodes?: any[];
		}[];
	},
	predicate: (embedded: { id: string; snapshot: ts.IScriptSnapshot }) => boolean,
): { id: string; snapshot: ts.IScriptSnapshot } | undefined {
	for (const embedded of code.embeddedCodes ?? []) {
		if (predicate(embedded)) {
			return embedded;
		}
		const nested = findEmbeddedCode(embedded, predicate);
		if (nested) {
			return nested;
		}
	}
}
