// Updated parser.js with line meta info and parentheses support for function calls
function parse(tokens) {
  let current = 0;

  function peek(offset = 0) {
    return tokens[current + offset];
  }

  function consume(type, value = null) {
    const token = tokens[current];
    if (!token || token.type !== type || (value && token.value !== value)) {
      throw new SyntaxError(`Syntax Error: Expected ${type}${value ? " '" + value + "'" : ""}, but got '${token?.type} ${token?.value}'`);
    }
    current++;
    return token;
  }

  function parseExpression() {
    let left = parsePrimary();

    while (
      peek() &&
      peek().type === "OPERATOR" &&
      peek().value !== "=" &&
      peek().value !== ")" // ✅ Break before closing parenthesis
    ) {
      const opToken = consume("OPERATOR");
      const right = parseExpression(); // ✅ recursive to support nesting
      left = {
        type: "BinaryExpression",
        operator: opToken.value,
        left,
        right,
        meta: { line: opToken.line }
      };
    }

    return left;
  }


  function parsePrimary() {
    const token = peek();
    if (!token) throw new Error("Unexpected end of input");

    if (token.type === "KEYWORD" && token.value === "this") {
  const thisTok = consume("KEYWORD", "this");
  let result = { type: "ThisExpression", meta: { line: thisTok.line } };

  // dot access like this.name
  while (peek()?.type === "OPERATOR" && peek().value === ".") {
    consume("OPERATOR", ".");
    const propTok = consume("IDENTIFIER");
    result = {
      type: "MemberExpression",
      object: result,
      property: propTok.value, // ✅ fix: use actual property
      meta: { line: thisTok.line }
    };
  }

  // check for assignment: this.name = ...
  if (peek()?.type === "OPERATOR" && peek().value === "=") {
    consume("OPERATOR", "=");
    const value = parseExpression();
    return {
      type: "Assignment",
      target: result,
      value,
      meta: { line: thisTok.line }
    };
  }

  // else it's just an expression
  return result;
}



    if (token.type === "OPERATOR" && token.value === "(") {
      consume("OPERATOR", "(");
      const expr = parseExpression();
      consume("OPERATOR", ")");
      return expr;
    }


    if (token.type === "KEYWORD" && token.value === "ask") {
      consume("KEYWORD", "ask");
      const promptToken = consume("STRING");
      return { type: "InputExpression", prompt: promptToken.value, meta: { line: promptToken.line } };
    }

    if (token.type === "NUMBER") {
      const tok = consume("NUMBER");
      return { type: "NumberLiteral", value: Number(tok.value), meta: { line: tok.line } };
    }

    if (token.type === "STRING") {
      const tok = consume("STRING");
      const unquoted = tok.value.replace(/^"|"$/g, "");
      return { type: "StringLiteral", value: unquoted, meta: { line: tok.line } };
    }

    if (token.type === "IDENTIFIER") {
      const nameTok = consume("IDENTIFIER");

      // ✅ Parenthesis-based function call support
      if (peek()?.value === "(") {
        consume("OPERATOR", "(");
        const args = [];
        while (peek() && peek().value !== ")") {
          args.push(parseExpression());
        }
        consume("OPERATOR", ")");
        return {
          type: "FunctionCall",
          name: nameTok.value,
          args,
          meta: { line: nameTok.line }
        };
      }

      // Space-separated fallback
      const args = [];
while (true) {
  const next = peek();
  if (
    next &&
    (
      next.type === "STRING" ||
      next.type === "NUMBER" ||
      next.type === "IDENTIFIER" ||
      (next.type === "KEYWORD" && next.value === "ask") ||
      next.value === "("
    )
  ) {
    args.push(parsePrimary());
  } else {
    break;
  }
}


      if (args.length > 0) {
        return {
          type: "FunctionCall",
          name: nameTok.value,
          args,
          meta: { line: nameTok.line }
        };
      }

      return {
        type: "Identifier",
        name: nameTok.value,
        meta: { line: nameTok.line }
      };
    }

    throw new SyntaxError(`Unexpected token '${token.value}' at position ${current}`);
  }

  function parseStatement() {
  const token = peek();
  if (!token) return null;

    if (token.type === "KEYWORD" && token.value === "this") {
    const expr = parseExpression(); // Will create a MemberExpression
    if (peek()?.value === "=") {
      consume("OPERATOR", "=");
      const value = parseExpression();
      return {
        type: "Assignment",
        target: expr,
        value,
        meta: { line: token.line }
      };
    }
    return { type: "ExpressionStatement", expression: expr, meta: { line: token.line } };
  }


  if (token.type === "KEYWORD" && token.value === "let") {
    const letTok = consume("KEYWORD", "let");
    const id = consume("IDENTIFIER");
    consume("OPERATOR", "=");
    const value = parseExpression();
    return { type: "VariableDeclaration", name: id.value, value, meta: { line: letTok.line } };
  }

  if (token.type === "IDENTIFIER" && peek(1)?.value === "=") {
    const id = consume("IDENTIFIER");
    consume("OPERATOR", "=");
    const value = parseExpression();
    return { type: "Assignment", name: id.value, value, meta: { line: id.line } };
  }

  if (token.type === "KEYWORD" && token.value === "print") {
    const printTok = consume("KEYWORD", "print");
    const value = parseExpression();
    return { type: "PrintStatement", value, meta: { line: printTok.line } };
  }

  if (token.type === "KEYWORD" && token.value === "ask") {
    const askTok = consume("KEYWORD", "ask");
    const prompt = consume("STRING");
    return { type: "InputStatement", prompt: prompt.value, meta: { line: askTok.line } };
  }

  if (token.type === "KEYWORD" && token.value === "if") {
    const ifTok = consume("KEYWORD", "if");
    const test = parseExpression();
    const consequent = [];
    while (peek() && peek().value !== "else" && peek().value !== "end") {
      consequent.push(parseStatement());
    }
    let alternate = [];
    if (peek() && peek().value === "else") {
      consume("KEYWORD", "else");
      while (peek() && peek().value !== "end") {
        alternate.push(parseStatement());
      }
    }
    consume("KEYWORD", "end");
    return { type: "IfStatement", test, consequent, alternate, meta: { line: ifTok.line } };
  }

  if (token.type === "KEYWORD" && token.value === "while") {
    const whileTok = consume("KEYWORD", "while");
    const test = parseExpression();
    const body = [];
    while (peek() && peek().value !== "end") {
      body.push(parseStatement());
    }
    consume("KEYWORD", "end");
    return { type: "WhileStatement", test, body, meta: { line: whileTok.line } };
  }

  if (token.type === "KEYWORD" && token.value === "define") {
    const defTok = consume("KEYWORD", "define");
    const name = consume("IDENTIFIER").value;
    const params = [];
    while (peek()?.type === "IDENTIFIER") {
      const paramName = consume("IDENTIFIER");
      let defaultValue = undefined;
      if (peek()?.type === "STRING" || peek()?.type === "NUMBER") {
        defaultValue = parsePrimary();
      }
      params.push({ name: paramName.value, defaultValue });
    }
    const body = [];
    while (peek() && peek().value !== "end") {
      body.push(parseStatement());
    }
    consume("KEYWORD", "end");
    return { type: "FunctionDeclaration", name, params, body, meta: { line: defTok.line } };
  }

  if (token.type === "KEYWORD" && token.value === "return") {
    const returnTok = consume("KEYWORD", "return");
    const value = parseExpression();
    return { type: "ReturnStatement", value, meta: { line: returnTok.line } };
  }

  // ✅ Function call handling: parentheses or space-separated
  if (token.type === "IDENTIFIER") {
  // support dot notation: s.greet → FunctionCall with name "s.greet"
  let nameTok = consume("IDENTIFIER");
  let fullName = nameTok.value;

  // handle dot chained names like s.greet or obj.method.sub
  while (peek()?.type === "OPERATOR" && peek().value === ".") {
    consume("OPERATOR", ".");
    const nextPart = consume("IDENTIFIER");
    fullName += "." + nextPart.value;
  }

  const args = [];

  if (peek()?.value === "(") {
    consume("OPERATOR", "(");
    while (peek() && peek().value !== ")") {
      args.push(parseExpression());
    }
    consume("OPERATOR", ")");
  } else {
    // space-separated args
    while (
      peek() &&
      (
        peek().type === "STRING" ||
        peek().type === "NUMBER" ||
        peek().type === "IDENTIFIER" ||
        peek().value === "ask" ||
        peek().value === "("
      )
    ) {
      args.push(parsePrimary());
    }
  }

  return {
    type: "FunctionCall",
    name: fullName,
    args,
    meta: { line: nameTok.line }
  };
}

if (token.type === "KEYWORD" && token.value === "class") {
  const classTok = consume("KEYWORD", "class");
  const name = consume("IDENTIFIER").value;

  let constructor = null;
  const methods = {};

  while (peek() && peek().value !== "end") {
    const keyword = peek().value;

    if (keyword === "init") {
      consume("KEYWORD", "init");
      const params = [];
      while (peek()?.type === "IDENTIFIER") {
        const param = consume("IDENTIFIER");
        let defaultValue = undefined;
        if (peek()?.type === "STRING" || peek()?.type === "NUMBER") {
          defaultValue = parsePrimary();
        }
        params.push({ name: param.value, defaultValue });
      }

      const body = [];
      while (peek() && peek().value !== "end") {
        body.push(parseStatement());
      }
      consume("KEYWORD", "end");

      constructor = { params, body };
    }

    else if (keyword === "define") {
      consume("KEYWORD", "define");
      const methodName = consume("IDENTIFIER").value;
      const params = [];
      while (peek()?.type === "IDENTIFIER") {
        const param = consume("IDENTIFIER");
        let defaultValue = undefined;
        if (peek()?.type === "STRING" || peek()?.type === "NUMBER") {
          defaultValue = parsePrimary();
        }
        params.push({ name: param.value, defaultValue });
      }

      const body = [];
      while (peek() && peek().value !== "end") {
        body.push(parseStatement());
      }
      consume("KEYWORD", "end");

      methods[methodName] = { params, body };
    }

    else {
      throw new SyntaxError(`Unexpected token '${keyword}' inside class '${name}'`);
    }
  }

  consume("KEYWORD", "end");

  return {
    type: "ClassDeclaration",
    name,
    constructor,
    methods,
    meta: { line: classTok.line }
  };
}


  try {
  const expr = parseExpression();
  return { type: "ExpressionStatement", expression: expr, meta: { line: token.line } };
} catch (e) {
  throw new Error("Unknown statement: " + token.value);
}
}


  const ast = { type: "Program", body: [] };
  while (current < tokens.length) {
    const stmt = parseStatement();
    if (stmt) ast.body.push(stmt);
  }

  return ast;
}

module.exports = { parse };
