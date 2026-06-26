import typescript from '@rollup/plugin-typescript';
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import postcss from 'rollup-plugin-postcss';
import dts from 'rollup-plugin-dts';
import fs from 'fs';

/** Clean up intermediate types directory after DTS bundle */
function cleanTypes() {
  return {
    name: 'clean-types',
    buildEnd() {
      fs.rmSync('dist/types', { recursive: true, force: true });
    },
  };
}

export default [
  {
    input: 'src/index.ts',
    output: [
      {
        dir: 'dist',
        format: 'esm',
        sourcemap: true,
        entryFileNames: 'index.js',
      },
    ],
    plugins: [
      resolve(),
      commonjs(),
      typescript({
        tsconfig: './tsconfig.json',
        declaration: true,
        declarationDir: 'dist/types',
        rootDir: 'src',
      }),
      postcss({
        extract: true,
        minimize: true,
        modules: false,
      }),
    ],
    external: ['react', 'react/jsx-runtime', 'react/jsx-dev-runtime'],
  },
  {
    input: 'dist/types/index.d.ts',
    output: [{ file: 'dist/index.d.ts', format: 'esm' }],
    plugins: [dts(), cleanTypes()],
    external: [/\.css$/],
  },
];
