#!/usr/bin/env node

// This script logs how arguments are received by the process.
// Used to demonstrate the nx:run-script quoting bug.

const args = process.argv.slice(2);

console.log("\n=== process.argv (after node + script) ===");
args.forEach((arg, i) => {
  console.log(`  argv[${i}]: ${JSON.stringify(arg)}`);
});

// Check if --data was passed and try to parse its value as JSON
const dataIndex = args.indexOf("--data");
if (dataIndex !== -1 && args[dataIndex + 1]) {
  const dataValue = args[dataIndex + 1];
  console.log(`\n=== --data value ===`);
  console.log(`  Raw: ${JSON.stringify(dataValue)}`);
  try {
    const parsed = JSON.parse(dataValue);
    console.log(`  Parsed JSON: ${JSON.stringify(parsed)}`);
    console.log("  ✓ JSON parsed successfully!");
  } catch (e) {
    console.log(`  ✗ FAILED to parse as JSON: ${e.message}`);
    console.log("  This demonstrates the bug — the JSON was mangled by shell brace expansion.");
  }
} else {
  console.log("\n  No --data argument found (or no value after --data).");
  if (args.length > 0) {
    console.log("  If you passed --data with JSON, the argument was likely split/mangled.");
  }
}

console.log("");
