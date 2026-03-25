import { defineConfig } from 'vite-plus';

const config = defineConfig({
	fmt: {
		ignorePatterns: [
			'.github/**',
			'.vscode/**',
			'README.md',
			'CHANGELOG.md',
			'changelogs/**',
			'dist/**',
			'extensions/vscode/README.md',
			'extensions/vscode/main.js',
			'extensions/vscode/src/welcome.ts',
			'extensions/vscode/tests/**',
			'extensions/vscode/web.js',
			'packages/**/README.md',
			'packages/language-service/data/**',
			'packages/language-service/scripts/**',
			'test-workspace/**',
		],
		semi: true,
		singleQuote: true,
		sortPackageJson: false,
		useTabs: true,
	},
	lint: {
		ignorePatterns: [
			'dist/**',
			'extensions/vscode/main.js',
			'extensions/vscode/tests/**',
			'extensions/vscode/web.js',
			'packages/language-server/bin/**',
			'packages/language-service/data/**',
			'packages/language-service/scripts/**',
			'test-workspace/**',
		],
		plugins: ['import', 'vitest'],
		categories: {
			correctness: 'error',
			suspicious: 'error',
		},
		rules: {
			curly: 'error',
			eqeqeq: 'error',
			'no-shadow': 'off',
			'no-unused-expressions': 'error',
			'require-await': 'error',
			'typescript/consistent-type-imports': [
				'error',
				{
					disallowTypeAnnotations: false,
					fixStyle: 'inline-type-imports',
				},
			],
			'typescript/no-unnecessary-type-assertion': 'error',
		},
	},
	test: {
		testTimeout: 60_000,
		fileParallelism: false,
		isolate: false,
	},
	run: {
		cache: {
			scripts: true,
			tasks: true,
		},
	},
});

export default config;
