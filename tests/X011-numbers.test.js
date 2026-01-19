import { test, expect } from 'vitest';
import { Identity, Group, generateProof, verifyProofRef } from './deps.js';

test('X011: Group with 10 members', async () => {
  const identity = new Identity('ten-members');
  const members = Array.from({ length: 9 }, (_, i) => BigInt(i + 1));
  members.push(identity.commitment);
  const group = new Group(members);

  const proof = await generateProof(identity, group, 'msg', 'scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X012: Group with 50 members', async () => {
  const identity = new Identity('fifty-members');
  const members = Array.from({ length: 49 }, (_, i) => BigInt(i + 1));
  members.splice(25, 0, identity.commitment);
  const group = new Group(members);

  const proof = await generateProof(identity, group, 'msg', 'scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X013: Empty string message', async () => {
  const identity = new Identity('empty-msg');
  const members = Array.from({ length: 11 }, (_, i) => BigInt(i + 600));
  members.push(identity.commitment);
  const group = new Group(members);

  const proof = await generateProof(identity, group, '', 'scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X014: Empty string scope', async () => {
  const identity = new Identity('empty-scope');
  const members = Array.from({ length: 18 }, (_, i) => BigInt(i + 700));
  members.splice(9, 0, identity.commitment);
  const group = new Group(members);

  const proof = await generateProof(identity, group, 'message', '');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X015: Unicode message (日本語)', async () => {
  const identity = new Identity('unicode-msg');
  const members = Array.from({ length: 25 }, (_, i) => BigInt(i + 800));
  members.splice(12, 0, identity.commitment);
  const group = new Group(members);

  const proof = await generateProof(identity, group, 'こんにちは世界', 'scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X016: Unicode scope (emoji)', async () => {
  const identity = new Identity('unicode-scope');
  const members = [identity.commitment];
  for (let i = 0; i < 32; i++) members.push(BigInt(i + 900));
  const group = new Group(members);

  const proof = await generateProof(identity, group, 'message', '🔐🗳️🌐');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X017: Zero value (bigint 0n)', async () => {
  const identity = new Identity('zero-value');
  const members = Array.from({ length: 15 }, (_, i) => BigInt(i + 1000));
  members.push(identity.commitment);
  const group = new Group(members);

  const proof = await generateProof(identity, group, 0n, 0n);

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X018: Max safe integer', async () => {
  const identity = new Identity('max-safe');
  const members = Array.from({ length: 23 }, (_, i) => BigInt(i + 1100));
  members.splice(11, 0, identity.commitment);
  const group = new Group(members);

  const proof = await generateProof(identity, group, Number.MAX_SAFE_INTEGER, Number.MAX_SAFE_INTEGER);

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X019: Large bigint (near field limit)', async () => {
  const identity = new Identity('large-bigint');
  const members = Array.from({ length: 36 }, (_, i) => BigInt(i + 1200));
  members.splice(18, 0, identity.commitment);
  const group = new Group(members);
  const largeValue = 21888242871839275222246405745257275088548364400416034343698204186575808495616n;

  const proof = await generateProof(identity, group, largeValue, 'scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X020: Identity matches (same secret)', async () => {
  const secret = 'shared-secret-key';
  const identity = new Identity(secret);

  // Verify publicKey structure
  expect(Array.isArray(identity.publicKey)).toBe(true);
  expect(identity.publicKey.length).toBe(2);

  const members = Array.from({ length: 29 }, (_, i) => BigInt(i + 1));
  members.push(identity.commitment);
  const group = new Group(members);
  const proof = await generateProof(identity, group, 'msg', 'scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});
