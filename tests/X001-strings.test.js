import { test, expect } from 'vitest';
import { Identity, Group, generateProof, verifyProofRef } from './deps.js';

test('X001: String message + String scope (shared)', async () => {
  const identity = new Identity('test-secret-1');
  const group = new Group([identity.commitment]);
  const proof = await generateProof(identity, group, 'Hello World', 'test-scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X002: Number message + String scope (shared)', async () => {
  const identity = new Identity('test-secret-2');
  const group = new Group([identity.commitment]);
  const proof = await generateProof(identity, group, 42, 'test-scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X003: BigInt message + String scope (shared)', async () => {
  const identity = new Identity('test-secret-3');
  const group = new Group([identity.commitment]);
  const proof = await generateProof(identity, group, 12345678901234567890n, 'test-scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X004: String message + Number scope', async () => {
  const identity = new Identity('test-secret-4');
  const members = [identity.commitment];
  for (let i = 0; i < 34; i++) members.push(BigInt(i + 300));
  const group = new Group(members);

  const proof = await generateProof(identity, group, 'message', 123);

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X005: String message + BigInt scope', async () => {
  const identity = new Identity('test-secret-5');
  const members = Array.from({ length: 27 }, (_, i) => BigInt(i + 400));
  members.splice(13, 0, identity.commitment);
  const group = new Group(members);

  const proof = await generateProof(identity, group, 'message', 98765432109876543210n);

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X006: BigInt message + BigInt scope', async () => {
  const identity = new Identity('test-secret-6');
  const members = Array.from({ length: 44 }, (_, i) => BigInt(i + 500));
  members.splice(22, 0, identity.commitment);
  const group = new Group(members);

  const proof = await generateProof(identity, group, 111222333444555n, 666777888999000n);

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X007: Single member group', async () => {
  const identity = new Identity('single-member');
  const group = new Group([identity.commitment]);

  const proof = await generateProof(identity, group, 'msg', 'scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X008: Group with 3 members (prover is first)', async () => {
  const identity = new Identity('three-member-first');
  const group = new Group([identity.commitment, 100n, 200n]);

  const proof = await generateProof(identity, group, 'msg', 'scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X009: Group with 3 members (prover is middle)', async () => {
  const identity = new Identity('three-member-middle');
  const group = new Group([100n, identity.commitment, 200n]);

  const proof = await generateProof(identity, group, 'msg', 'scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X010: Group with 3 members (prover is last)', async () => {
  const identity = new Identity('three-member-last');
  const group = new Group([100n, 200n, identity.commitment]);

  const proof = await generateProof(identity, group, 'msg', 'scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});
