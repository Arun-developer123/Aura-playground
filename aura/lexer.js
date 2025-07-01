function tokenize(input) {
  const tokens = [];
  const keywords = ["let", "print", "if", "else", "end", "define", "ask", "while", "return", "class", "init", "this"];
  const tokenSpec = [
    ["NEWLINE", /^\r?\n/], // supports both \n and \r\n
    ["WHITESPACE", /^\s+/],
    ["NUMBER", /^\d+/],
    ["STRING", /^"([^"]*)"/],
    ["IDENTIFIER", /^[a-zA-Z_]\w*/],
    ["OPERATOR", /^(==|!=|<=|>=|[+\-*/=<>().])/],
  ];

  let line = 1;
  while (input.length > 0) {
    let matched = false;

    if (input[0] === "#") {
      while (input.length > 0 && input[0] !== "\n") input = input.slice(1);
        if (input[0] === "\n") {
          input = input.slice(1);
          line++;
        }
      continue;
    }


    for (const [type, regex] of tokenSpec) {
      const match = input.match(regex);
      if (match) {
        const value = match[0];
        if (type === "NEWLINE") {
          line++;
        } else if (type !== "WHITESPACE") {
          const finalType = type === "IDENTIFIER" && keywords.includes(value) ? "KEYWORD" : type;
          //console.log("PUSH", type, value, "line", line);
          tokens.push({ type: finalType, value, line });
        }
        input = input.slice(value.length);
        matched = true;
        break;
      }
    }

    if (!matched) throw new Error("Unexpected token: " + input[0]);
  }

  return tokens;
}

module.exports = { tokenize };
