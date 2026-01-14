import nodeResolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import typescript from '@rollup/plugin-typescript';

export default {
  input: 'src/index.ts',
  output: [
    { file: 'dist/esm/index.js', format: 'es', sourcemap: true },
    { file: 'dist/cjs/index.js', format: 'cjs', sourcemap: true }
  ],
  plugins: [
    nodeResolve(),
    commonjs(),
    typescript({
      tsconfig: './tsconfig.json',
      declaration: false,      // Rollup does NOT emit types
      declarationMap: false
    })
  ],
  external: [],
};
