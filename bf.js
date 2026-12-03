#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const TAPE_SIZE = 30000;
const VALID_OPS = new Set(['>', '<', '+', '-', '.', ',', '[', ']']);

/**
 * Parse Brainfuck source into filtered instructions and a bracket jump map.
 */
function compile(source) {
  const ops = [];
  const jumps = new Map();
  const stack = [];

  for (let i = 0; i < source.length; i++) {
    const ch = source[i];
    if (!VALID_OPS.has(ch)) continue;

    const idx = ops.length;
    ops.push(ch);

    if (ch === '[') {
      stack.push(idx);
    } else if (ch === ']') {
      if (stack.length === 0) {
        throw new Error(`Unmatched ']' at instruction #${idx}`);
      }
      const openIdx = stack.pop();
      jumps.set(openIdx, idx);
      jumps.set(idx, openIdx);
    }
  }

  if (stack.length > 0) {
    throw new Error(`Unmatched '[' at instruction #${stack.pop()}`);
  }

  return { ops, jumps };
}

/**
 * Read a single byte from stdin; returns 0 on EOF.
 */
function readByte() {
  const buf = Buffer.alloc(1);
  while (true) {
    try {
      const bytesRead = fs.readSync(0, buf, 0, 1, null);
      return bytesRead === 0 ? 0 : buf[0];
    } catch (err) {
      if (err.code === 'EAGAIN') continue;
      if (err.code === 'EOF') return 0;
      throw err;
    }
  }
}

/**
 * Execute compiled Brainfuck instructions on a 30,000-cell 8-bit tape.
 */
function run(ops, jumps) {
  const tape = new Uint8Array(TAPE_SIZE);
  let ptr = 0;
  let pc = 0;
  let maxUsedPtr = 0;

  while (pc < ops.length) {
    switch (ops[pc]) {
      case '>':
        ptr++;
        if (ptr >= TAPE_SIZE) {
          throw new Error(`Pointer out of bounds (>= ${TAPE_SIZE})`);
        }
        if (ptr > maxUsedPtr) maxUsedPtr = ptr;
        break;
      case '<':
        ptr--;
        if (ptr < 0) {
          throw new Error('Pointer out of bounds (< 0)');
        }
        break;
      case '+':
        tape[ptr]++;
        break;
      case '-':
        tape[ptr]--;
        break;
      case '.':
        process.stdout.write(String.fromCharCode(tape[ptr]));
        break;
      case ',':
        tape[ptr] = readByte();
        break;
      case '[':
        if (tape[ptr] === 0) pc = jumps.get(pc);
        break;
      case ']':
        if (tape[ptr] !== 0) pc = jumps.get(pc);
        break;
    }
    pc++;
  }

  return { tape, ptr, maxUsedPtr };
}

function main() {
  const args = process.argv.slice(2);
  const debug = args.includes('--debug');
  const fileArg = args.find((arg) => !arg.startsWith('--'));

  if (!fileArg) {
    console.error('Usage: node bf.js <file.bf> [--debug]');
    process.exit(1);
  }

  const filePath = path.resolve(process.cwd(), fileArg);
  const source = fs.readFileSync(filePath, 'utf8');
  const { ops, jumps } = compile(source);
  const { tape, ptr, maxUsedPtr } = run(ops, jumps);

  if (debug) {
    const cells = [];
    for (let i = 0; i <= maxUsedPtr; i++) {
      const marker = i === ptr ? '*' : '';
      cells.push(`[${i}${marker}]=${tape[i]}`);
    }
    console.log(`\n\n--- DEBUG ---\nPointer: ${ptr}\nTape: ${cells.join(' ')}`);
  }
}

main();
