let globalCodeForError = ""; // 👈 Add this at top of interpreter.js

// 👇 Browser input support hook
let globalInputHandler = null;
function setInputHandler(fn) {
  globalInputHandler = fn;
}


class ReturnValue {
  constructor(value) {
    this.value = value;
  }
}

function makeEnv(parent = null) {
  return {
    vars: Object.create(null),
    parent
  };
}

function resolve(env, name) {
  let current = env;
  while (current) {
    if (name in current.vars) return current.vars;
    current = current.parent;
  }
  return null;
}

function originalSourceLine(line, code) {
  const lines = code.split("\n");
  return lines[line - 1];
}


async function evaluate(node, env = makeEnv(), funcs = {}, classes = {}, fullCode = "") {
  switch (node.type) {
    case "Program":
  globalCodeForError = fullCode || "";
  for (const stmt of node.body) {
    try {
      const result = await evaluate(stmt, env, funcs, classes);
      await new Promise(resolve => setTimeout(resolve, 0));
        } catch (e) {
      await new Promise(resolve => setTimeout(resolve, 0));
      if (e.meta?.line) {
        e.meta.code = fullCode; // 👈 full code attach karo error ke saath
      }
      throw e; // 👈👈 This is the fix!
    }

  }
  break;


    case "ExpressionStatement":
  return await evaluate(node.expression, env, funcs, classes);


    case "VariableDeclaration":
      env.vars[node.name] = await evaluate(node.value, env, funcs, classes);
      break;

    case "Assignment": {
  // Handle direct variable assignment
  if (node.name) {
    const scope = resolve(env, node.name);
    if (!scope) {
      const error = new ReferenceError(`Assignment Error: Variable '${node.name}' is not defined.`);
      error.meta = node.meta;
      throw error;
    }
    scope[node.name] = await evaluate(node.value, env, funcs, classes);
  }

  // Handle object property assignment
  else if (node.target?.type === "MemberExpression") {
  const objectNode = node.target.object;
  const property = node.target.property;

  const obj = await evaluate(objectNode, env, funcs, classes); // Only evaluate the base object
  if (!obj || typeof obj !== "object") {
    throw new Error("Cannot assign to non-object");
  }

  obj[property] = await evaluate(node.value, env, funcs, classes); // Safely assign
}


  break;
}


    case "PrintStatement":
  const value = await evaluate(node.value, env, funcs, classes);
  if (typeof window !== "undefined") {
    // browser output capture
    if (!window.__aura_output) window.__aura_output = "";
    window.__aura_output += String(value ?? "") + "\n";
  }
  return value;


    case "InputStatement":
  if (typeof globalInputHandler !== "function") {
    throw new Error("❌ Input handler not defined");
  }
  env.vars["__last_input"] = await globalInputHandler(node.prompt.replace(/^"|"$/g, ""));
  return env.vars["__last_input"];

case "InputExpression":
  if (typeof globalInputHandler !== "function") {
    throw new Error("❌ Input handler not defined");
  }
  return await globalInputHandler(node.prompt.replace(/^"|"$/g, ""));


    case "IfStatement":
      if (await evaluate(node.test, env, funcs, classes)) {
        for (const stmt of node.consequent) {
          await evaluate(stmt, env, funcs, classes);
        }
      } else {
        for (const stmt of node.alternate) {
          await evaluate(stmt, env, funcs, classes);
        }
      }
      break;

    case "WhileStatement":
      while (await evaluate(node.test, env, funcs, classes)) {
        for (const stmt of node.body) {
          const result = await evaluate(stmt, env, funcs, classes);
          if (result instanceof ReturnValue) return result;
        }
      }
      break;

    case "FunctionDeclaration":
      funcs[node.name] = {
        params: node.params,
        body: node.body,
        closureEnv: env
      };
      break;

    case "ClassDeclaration":
      classes[node.name] = {
        constructor: node.constructor,
        methods: node.methods
      };
      break;

    case "ReturnStatement":
      return new ReturnValue(await evaluate(node.value, env, funcs, classes));

    case "FunctionCall": {
      const func = funcs[node.name];
      const cls = classes[node.name];

      // 1. Normal function
      if (func) {
        const argValues = await Promise.all(node.args.map(arg => evaluate(arg, env, funcs, classes)));
        const localEnv = makeEnv(func.closureEnv);
        for (let i = 0; i < func.params.length; i++) {
          const param = func.params[i];
          localEnv.vars[param.name] =
            i < argValues.length ? argValues[i]
            : param.defaultValue !== undefined ? await evaluate(param.defaultValue, env, funcs, classes)
            : null;
        }
        for (const stmt of func.body) {
          const result = await evaluate(stmt, localEnv, funcs, classes);
          if (result instanceof ReturnValue) return result.value;
        }
        return null;
      }

      // 2. Class instantiation
      if (cls) {
        const instance = { __class__: node.name };
        if (cls.constructor) {
          const argValues = await Promise.all(node.args.map(arg => evaluate(arg, env, funcs, classes)));
          const localEnv = makeEnv();
          localEnv.vars["this"] = instance;

          for (let i = 0; i < cls.constructor.params.length; i++) {
            const param = cls.constructor.params[i];
            localEnv.vars[param.name] =
              i < argValues.length ? argValues[i]
              : param.defaultValue !== undefined ? await evaluate(param.defaultValue, env, funcs, classes)
              : null;
          }

          for (const stmt of cls.constructor.body) {
            const result = await evaluate(stmt, localEnv, funcs, classes);
            if (result instanceof ReturnValue) return result.value;
          }
        }
        return instance;
      }

      // 3. Method call like s.greet
      if (node.name.includes(".")) {
        const [objName, methodName] = node.name.split(".");
        const instance = env.vars[objName];
        if (!instance || typeof instance !== "object") {
          throw new Error(`Invalid method call: '${objName}' is not an object`);
        }
        const className = instance?.__class__;
        const classDef = classes[className];
        if (!classDef || !classDef.methods[methodName]) {
          throw new Error(`Method '${methodName}' not found on class '${className}'`);
        }

        const method = classDef.methods[methodName];
        const localEnv = makeEnv();
        localEnv.vars["this"] = instance;

        for (let i = 0; i < method.params.length; i++) {
          const param = method.params[i];
          localEnv.vars[param.name] =
            i < node.args.length ? await evaluate(node.args[i], env, funcs, classes)
            : param.defaultValue !== undefined ? await evaluate(param.defaultValue, env, funcs, classes)
            : null;
        }

        for (const stmt of method.body) {
          const result = await evaluate(stmt, localEnv, funcs, classes);
          if (result instanceof ReturnValue) return result.value;
        }
        return null;
      }

      throw new Error("Function or class not defined: " + node.name);
    }

    case "BinaryExpression":
      const left = await evaluate(node.left, env, funcs, classes);
      const right = await evaluate(node.right, env, funcs, classes);
      switch (node.operator) {
        case "+": return left + right;
        case "-": return left - right;
        case "*": return left * right;
        case "/": return left / right;
        case ">": return left > right;
        case "<": return left < right;
        case ">=": return left >= right;
        case "<=": return left <= right;
        case "==": return left === right;
        case "!=": return left !== right;
        default: throw new Error("Unknown operator: " + node.operator);
      }

    case "NumberLiteral":
    case "StringLiteral":
      return node.value;

      case "MemberExpression": {
  const object = await evaluate(node.object, env, funcs, classes);
  if (!object || typeof object !== "object") {
    throw new Error("Cannot access property of non-object");
  }
  return object[node.property];
}

case "ThisExpression":
  if (!env.vars["this"]) throw new Error("`this` is undefined in current context");
  return env.vars["this"];



    case "Identifier": {
  const scope = resolve(env, node.name);
  if (!scope) {
    const error = new ReferenceError("Variable '" + node.name + "' is not defined.");
    error.meta = {
      ...node.meta,
      code: globalCodeForError, // 👈 Yeh line add karo
    };
    throw error;
  }
  return scope[node.name];
}


    default:
      throw new Error("Unknown node type: " + node.type);
  }
}

module.exports = { evaluate, setInputHandler };
