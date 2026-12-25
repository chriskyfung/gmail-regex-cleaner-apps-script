import { parseAsync, transformAsync } from '@babel/core';

/**
 * Babel targets and assumptions compatible with Google Apps Script's server-side
 * syntax parser (`clasp push`) and V8 runtime.
 *
 * Chrome 65 natively supports ES2018 (including named RegExp capture groups),
 * while transpiling ES2019+ syntax that GAS rejects (optional catch binding,
 * optional chaining, nullish coalescing, numeric separators, logical
 * assignment, public/private class fields, private methods, and static blocks).
 */
const GAS_BABEL_BASE_OPTIONS = {
  configFile: false,
  babelrc: false,
  compact: false,
  assumptions: {
    setPublicClassFields: true,
  },
  presets: [
    [
      '@babel/preset-env',
      {
        targets: { chrome: '65' },
        modules: false,
      },
    ],
  ],
};

/**
 * Transpile JavaScript source code to Google Apps Script-compatible ES2018.
 *
 * @param {string} code - Source code to transpile.
 * @param {object} [options] - Optional overrides (`filename`, `sourceType`).
 * @returns {Promise<{code: string, map: object | null}>}
 */
async function transpileForGas(code, options = {}) {
  const result = await transformAsync(code, {
    ...GAS_BABEL_BASE_OPTIONS,
    sourceType: options.sourceType ?? 'script',
    ...(options.filename ? { filename: options.filename } : {}),
  });
  return {
    code: result?.code ?? code,
    map: result?.map ?? null,
  };
}

/**
 * Rollup plugin that transpiles bundled modules (including dependencies) for
 * Google Apps Script compatibility before IIFE wrapping, keeping any Babel
 * helpers scoped inside the bundle rather than polluting the GAS global scope.
 *
 * @returns {import('rollup').Plugin}
 */
function gasBabelPlugin() {
  return {
    name: 'gas-babel',
    async transform(code, id) {
      if (id.startsWith('\0')) {
        return null;
      }
      return transpileForGas(code, {
        filename: id,
        sourceType: 'unambiguous',
      });
    },
  };
}

const UNSUPPORTED_NODE_TYPES = new Set([
  'ClassProperty',
  'ClassPrivateProperty',
  'ClassPrivateMethod',
  'PrivateName',
  'StaticBlock',
  'OptionalMemberExpression',
  'OptionalCallExpression',
  'BigIntLiteral',
]);

const UNSUPPORTED_ASSIGNMENT_OPS = new Set(['??=', '||=', '&&=']);

/**
 * Verify that generated script code contains no syntax features known to be
 * rejected by Google Apps Script's parser on `clasp push`.
 *
 * @param {string} code - Bundled script source.
 * @param {string} label - Label for error messages.
 */
async function assertGasCompatibleSyntax(code, label = 'script') {
  const ast = await parseAsync(code, {
    configFile: false,
    babelrc: false,
    sourceType: 'script',
  });

  const issues = [];
  function walk(node) {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      for (const item of node) walk(item);
      return;
    }

    const line = node.loc?.start?.line ?? '?';
    if (UNSUPPORTED_NODE_TYPES.has(node.type)) {
      issues.push(`${node.type} at line ${line}`);
    } else if (
      node.type === 'NumericLiteral' &&
      node.extra?.raw?.includes('_')
    ) {
      issues.push(`NumericSeparator (${node.extra.raw}) at line ${line}`);
    } else if (node.type === 'LogicalExpression' && node.operator === '??') {
      issues.push(`NullishCoalescing (??) at line ${line}`);
    } else if (
      node.type === 'AssignmentExpression' &&
      UNSUPPORTED_ASSIGNMENT_OPS.has(node.operator)
    ) {
      issues.push(`LogicalAssignment (${node.operator}) at line ${line}`);
    } else if (
      node.type === 'TryStatement' &&
      node.handler &&
      !node.handler.param
    ) {
      issues.push(`OptionalCatchBinding at line ${line}`);
    }

    for (const key of Object.keys(node)) {
      if (
        key === 'leadingComments' ||
        key === 'innerComments' ||
        key === 'trailingComments'
      ) {
        continue;
      }
      walk(node[key]);
    }
  }

  walk(ast.program);
  if (issues.length > 0) {
    const preview = issues.slice(0, 5).join(', ');
    throw new Error(
      `${label} contains ${issues.length} GAS-incompatible syntax construct(s): ${preview}`
    );
  }
}

export { transpileForGas, gasBabelPlugin, assertGasCompatibleSyntax };
