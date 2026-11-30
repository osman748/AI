import React, { useMemo, useState } from 'react';

function tokenize(source) {
  const tokens = [];
  let index = 0;
  while (index < source.length) {
    const rest = source.slice(index);
    if (/^\s+/.test(rest)) { index += rest.match(/^\s+/)[0].length; continue; }
    const number = rest.match(/^\d+(?:\.\d+)?/);
    if (number) { tokens.push({ type: 'number', value: number[0] }); index += number[0].length; continue; }
    const character = source[index];
    if ('+-*/()'.includes(character)) { tokens.push({ type: 'operator', value: character }); index++; continue; }
    throw new Error('Unexpected character at position ' + (index + 1) + ': ' + character);
  }
  tokens.push({ type: 'eof', value: 'end of input' });
  return tokens;
}

function parse(tokens) {
  let cursor = 0;
  const peek = () => tokens[cursor];
  const consume = value => {
    if (peek().value !== value) throw new Error('Expected "' + value + '" but found "' + peek().value + '".');
    return tokens[cursor++];
  };
  const factor = () => {
    if (peek().value === '+' || peek().value === '-') {
      const operator = tokens[cursor++].value;
      return { type: 'unary', operator, operand: factor() };
    }
    if (peek().type === 'number') return { type: 'number', value: Number(tokens[cursor++].value) };
    if (peek().value === '(') {
      consume('(');
      const expression = parseExpression();
      consume(')');
      return expression;
    }
    throw new Error('Expected a number or parenthesised expression, found "' + peek().value + '".');
  };
  const term = () => {
    let node = factor();
    while (peek().value === '*' || peek().value === '/') {
      const operator = tokens[cursor++].value;
      node = { type: 'binary', operator, left: node, right: factor() };
    }
    return node;
  };
  const parseExpression = () => {
    let node = term();
    while (peek().value === '+' || peek().value === '-') {
      const operator = tokens[cursor++].value;
      node = { type: 'binary', operator, left: node, right: term() };
    }
    return node;
  };
  const tree = parseExpression();
  if (peek().type !== 'eof') throw new Error('Unexpected token "' + peek().value + '" after the expression.');
  return tree;
}

function evaluate(node) {
  if (node.type === 'number') return node.value;
  if (node.type === 'unary') return node.operator === '-' ? -evaluate(node.operand) : evaluate(node.operand);
  const left = evaluate(node.left);
  const right = evaluate(node.right);
  if (node.operator === '+') return left + right;
  if (node.operator === '-') return left - right;
  if (node.operator === '*') return left * right;
  if (right === 0) throw new Error('Division by zero is undefined.');
  return left / right;
}

function Tree({ node }) {
  if (node.type === 'number') return <span className="ast-node ast-number">{node.value}</span>;
  if (node.type === 'unary') return <span className="ast-node ast-operator">{node.operator}<span className="ast-child"><Tree node={node.operand}/></span></span>;
  return <span className="ast-node ast-operator">{node.operator}<span className="ast-children"><span className="ast-child"><Tree node={node.left}/></span><span className="ast-child"><Tree node={node.right}/></span></span></span>;
}

export default function CompilerLab() {
  const [source, setSource] = useState('2 * (3 + 4) - 5 / 2');
  const result = useMemo(() => {
    try {
      const tokens = tokenize(source);
      const tree = parse(tokens);
      return { tokens: tokens.filter(token => token.type !== 'eof'), tree, value: evaluate(tree), error: null };
    } catch (error) {
      return { tokens: [], tree: null, value: null, error: error.message };
    }
  }, [source]);

  return <section className="panel assignment-panel" style={{ margin: '18px 0' }}>
    <div className="eyebrow">INTERACTIVE COMPILER CONSTRUCTION</div>
    <h3>Lexer, parser and AST playground</h3>
    <p className="muted">Enter an arithmetic expression. The lab tokenizes the source, parses it using precedence-aware recursive descent and evaluates the resulting abstract syntax tree. It never executes JavaScript or uses eval.</p>
    <label>Source expression
      <input value={source} onChange={event => setSource(event.target.value)} spellCheck="false" />
    </label>
    {result.error ? <p className="api-error" role="alert">Compile error: {result.error}</p> : <>
      <h4>Token stream</h4>
      <div className="compiler-tokens">{result.tokens.map((token, index) => <span className="compiler-token" key={index}><small>{token.type}</small><b>{token.value}</b></span>)}</div>
      <h4>Abstract syntax tree</h4>
      <div className="compiler-tree"><Tree node={result.tree}/></div>
      <div className="math-results"><b>Evaluated result: {Number(result.value.toFixed(8)).toString()}</b></div>
    </>}
    <p className="muted">Try <code>2 + 3 * 4</code> and <code>(2 + 3) * 4</code>. Explain why the parser produces different tree structures, then enter a malformed expression and diagnose the syntax error.</p>
  </section>;
}
