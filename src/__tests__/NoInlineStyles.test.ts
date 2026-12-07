import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import ts from 'typescript';

// The front's Content-Security-Policy refuses style attributes (`style-src-attr 'none'`): a component
// rendering `style={{ … }}` would emit one in the server-rendered HTML, which the browser blocks. Shipped
// sources style through classes; a computed value goes through the CSSOM (`useCssProperties`), which CSP
// does not restrict. Only the consumer's own `style` may be passed through unchanged (`style={style}`).
const root = process.cwd();
const shippedRoots = ['src/components', 'src/kit'];

function sources(directory: string): string[] {
  return readdirSync(directory).flatMap(name => {
    const path = join(directory, name);
    if (statSync(path).isDirectory()) return name === '__tests__' ? [] : sources(path);
    return /\.tsx?$/.test(name) && !/\.(test|stories)\.tsx?$/.test(name) ? [path] : [];
  });
}

/** `style={…}` attributes and non-empty `style: { … }` objects, except the consumer's `style` passed through. */
function inlineStyles(fileName: string, text: string): string[] {
  const file = ts.createSourceFile(fileName, text, ts.ScriptTarget.Latest, true, fileName.endsWith('.tsx') ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const found: string[] = [];
  const at = (node: ts.Node) => `${relative(root, fileName)}:${file.getLineAndCharacterOfPosition(node.getStart()).line + 1}`;
  const passthrough = (expression: ts.Expression | undefined) => expression !== undefined && ts.isIdentifier(expression) && expression.text === 'style';
  const visit = (node: ts.Node) => {
    if (ts.isJsxAttribute(node) && node.name.getText(file) === 'style') {
      const value = node.initializer;
      if (!(value && ts.isJsxExpression(value) && passthrough(value.expression))) found.push(`${at(node)} ${node.getText(file).slice(0, 80)}`);
    }
    if (ts.isPropertyAssignment(node) && node.name.getText(file) === 'style' && ts.isObjectLiteralExpression(node.initializer) && node.initializer.properties.length > 0) {
      found.push(`${at(node)} ${node.getText(file).slice(0, 80)}`);
    }
    ts.forEachChild(node, visit);
  };
  visit(file);
  return found;
}

describe('MAIR-1307 no inline style attribute in the shipped components', () => {
  it('finds no style prop in src/components nor src/kit (stories and tests excepted)', () => {
    const files = shippedRoots.flatMap(directory => sources(join(root, directory)));
    expect(files.length).toBeGreaterThan(50);
    expect(files.flatMap(file => inlineStyles(file, readFileSync(file, 'utf8')))).toEqual([]);
  });

  it('flags a literal style object, a spread and a style property, and lets the consumer style through', () => {
    const check = (code: string) => inlineStyles(join(root, 'src/components/Probe.tsx'), code);
    expect(check('const a = <div style={{ width: 10 }} />;')).toHaveLength(1);
    expect(check('const a = <div style={{ ...style, width: 10 }} />;')).toHaveLength(1);
    expect(check('const a = <div style={box} />;')).toHaveLength(1);
    expect(check('const a = { className: "x", style: { color: "red" } };')).toHaveLength(1);
    expect(check('const a = <div style={style} />; const b = { className: "x", style: {} }; const c = { style };')).toEqual([]);
  });
});
