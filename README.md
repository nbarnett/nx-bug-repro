# NX `run-script` Executor: Argument Quoting Bug — Minimal Repro

## The Bug

The `nx:run-script` executor does not shell-escape arguments before passing them to the underlying package manager. When arguments contain shell-sensitive characters (curly braces `{}`, double quotes `"`), the shell performs brace expansion and mangles the values.

This makes it **impossible to pass JSON strings** as CLI arguments through NX's `run-script` executor.

## Repro Steps

```bash
# 1. Install dependencies
yarn install

# 2. Run the script DIRECTLY (works correctly)
node ./my-script.js --data '{"slug":"test","displayName":"Test"}'
# ✓ Output: argv[1] = '{"slug":"test","displayName":"Test"}'

# 3. Run the script VIA NX (demonstrates the bug)
yarn nx run nx-bug-repro:my-script -- --data '{"slug":"test","displayName":"Test"}'
# ✗ Output: argv[1] = 'slug:test', argv[2] = 'displayName:Test'
#   JSON is mangled — braces stripped, commas become arg separators
```
