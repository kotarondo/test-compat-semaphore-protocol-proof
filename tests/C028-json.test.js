import { test, expect } from 'vitest';
import { Identity, Group, generateProof, verifyProof, generateProofRef, verifyProofRef } from "./deps.js";

test('C028: Raw JSON object - Should error', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = { foo: 'bar', num: 123 };
  const scope = { test: 'value' };
  
  // Both implementations should error on raw objects
  await expect(generateProof(identity, group, message, scope)).rejects.toThrow();
  await expect(generateProofRef(identity, group, message, scope)).rejects.toThrow();
});

test('C029: JSON.stringify object (23 bytes) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = JSON.stringify({ foo: 'bar', num: 123 });
  const scope = JSON.stringify({ test: 'value' });
  
  // Generate with MIT-only, verify with reference
  const mitProof = await generateProof(identity, group, message, scope);
  const mitVerifiedByRef = await verifyProofRef(mitProof);
  expect(mitVerifiedByRef).toBe(true);
  
  // Generate with reference, verify with MIT-only
  const refProof = await generateProofRef(identity, group, message, scope);
  const refVerifiedByMit = await verifyProof(refProof);
  expect(refVerifiedByMit).toBe(true);
  
  // Verify deterministic properties match
  expect(mitProof.merkleTreeDepth).toBe(refProof.merkleTreeDepth);
  expect(mitProof.merkleTreeRoot).toBe(refProof.merkleTreeRoot);
  expect(mitProof.nullifier).toBe(refProof.nullifier);
  expect(mitProof.message).toBe(refProof.message);
  expect(mitProof.scope).toBe(refProof.scope);
});

test('C030: Short JSON - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = '{"a":1}';
  const scope = '{"b":2}';
  
  // Generate with MIT-only, verify with reference
  const mitProof = await generateProof(identity, group, message, scope);
  const mitVerifiedByRef = await verifyProofRef(mitProof);
  expect(mitVerifiedByRef).toBe(true);
  
  // Generate with reference, verify with MIT-only
  const refProof = await generateProofRef(identity, group, message, scope);
  const refVerifiedByMit = await verifyProof(refProof);
  expect(refVerifiedByMit).toBe(true);
  
  // Verify deterministic properties match
  expect(mitProof.merkleTreeDepth).toBe(refProof.merkleTreeDepth);
  expect(mitProof.merkleTreeRoot).toBe(refProof.merkleTreeRoot);
  expect(mitProof.nullifier).toBe(refProof.nullifier);
  expect(mitProof.message).toBe(refProof.message);
  expect(mitProof.scope).toBe(refProof.scope);
});

test('C031: Uint8Array (small) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = new Uint8Array([1, 2, 3]);
  const scope = new Uint8Array([4, 5, 6]);
  
  // Generate with MIT-only, verify with reference
  const mitProof = await generateProof(identity, group, message, scope);
  const mitVerifiedByRef = await verifyProofRef(mitProof);
  expect(mitVerifiedByRef).toBe(true);
  
  // Generate with reference, verify with MIT-only
  const refProof = await generateProofRef(identity, group, message, scope);
  const refVerifiedByMit = await verifyProof(refProof);
  expect(refVerifiedByMit).toBe(true);
  
  // Verify deterministic properties match
  expect(mitProof.merkleTreeDepth).toBe(refProof.merkleTreeDepth);
  expect(mitProof.merkleTreeRoot).toBe(refProof.merkleTreeRoot);
  expect(mitProof.nullifier).toBe(refProof.nullifier);
  expect(mitProof.message).toBe(refProof.message);
  expect(mitProof.scope).toBe(refProof.scope);
});

test('C032: Uint8Array (32 bytes) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = new Uint8Array(32).fill(255);
  const scope = new Uint8Array(32).fill(128);
  
  // Generate with MIT-only, verify with reference
  const mitProof = await generateProof(identity, group, message, scope);
  const mitVerifiedByRef = await verifyProofRef(mitProof);
  expect(mitVerifiedByRef).toBe(true);
  
  // Generate with reference, verify with MIT-only
  const refProof = await generateProofRef(identity, group, message, scope);
  const refVerifiedByMit = await verifyProof(refProof);
  expect(refVerifiedByMit).toBe(true);
  
  // Verify deterministic properties match
  expect(mitProof.merkleTreeDepth).toBe(refProof.merkleTreeDepth);
  expect(mitProof.merkleTreeRoot).toBe(refProof.merkleTreeRoot);
  expect(mitProof.nullifier).toBe(refProof.nullifier);
  expect(mitProof.message).toBe(refProof.message);
  expect(mitProof.scope).toBe(refProof.scope);
});
