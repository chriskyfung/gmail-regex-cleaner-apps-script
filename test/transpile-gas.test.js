const { execFileSync } = require('child_process');
const path = require('path');
const { pathToFileURL } = require('url');

const transpileGasUrl = pathToFileURL(
  path.resolve(__dirname, '../scripts/transpile-gas.mjs')
).href;

function runEsmScript(script) {
  const stdout = execFileSync(
    process.execPath,
    ['--input-type=module', '-e', script],
    { encoding: 'utf8' }
  );
  return JSON.parse(stdout.trim());
}

describe('transpileForGas', () => {
  it('transpiles ES2021 numeric separators and ES2022 class fields', () => {
    const result = runEsmScript(`
      import { transpileForGas, assertGasCompatibleSyntax } from ${JSON.stringify(transpileGasUrl)};
      const input = \`
        class EntityDecoder {
          decodeTree;
          state = 0x1_00;
          constructor(tree) {
            this.decodeTree = tree;
          }
        }
        const limit = 0xd8_00;
      \`;
      const { code } = await transpileForGas(input);
      await assertGasCompatibleSyntax(code, 'test');
      console.log(JSON.stringify({ code }));
    `);

    expect(result.code).not.toContain('0xd8_00');
    expect(result.code).toContain('0xd800');
    expect(result.code).toContain('this.state = 0x100');
  });

  it('transpiles optional chaining, nullish coalescing, logical assignment, and optional catch', () => {
    const result = runEsmScript(`
      import { transpileForGas, assertGasCompatibleSyntax } from ${JSON.stringify(transpileGasUrl)};
      const input = \`
        function test(obj) {
          let a = obj?.nested ?? 'fallback';
          a ??= 'default';
          try {
            return a;
          } catch {
            return null;
          }
        }
      \`;
      const { code } = await transpileForGas(input);
      await assertGasCompatibleSyntax(code, 'test');
      console.log(JSON.stringify({ code }));
    `);

    expect(result.code).not.toContain('?.');
    expect(result.code).not.toContain('??');
  });

  it('rejects untranspiled GAS-incompatible syntax in assertGasCompatibleSyntax', () => {
    const result = runEsmScript(`
      import { assertGasCompatibleSyntax } from ${JSON.stringify(transpileGasUrl)};
      const errors = [];
      for (const sample of ['class Foo { bar; }', 'const x = 0xd8_00;']) {
        try {
          await assertGasCompatibleSyntax(sample, 'bad.js');
        } catch (err) {
          errors.push(err.message);
        }
      }
      console.log(JSON.stringify({ errors }));
    `);

    expect(result.errors).toHaveLength(2);
    expect(result.errors[0]).toMatch(/ClassProperty/);
    expect(result.errors[1]).toMatch(/NumericSeparator/);
  });
});
