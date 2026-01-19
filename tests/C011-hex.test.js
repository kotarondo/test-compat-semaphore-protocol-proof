import { test, expect } from 'vitest';
import { Identity, Group, generateProof, verifyProof, generateProofRef, verifyProofRef } from './deps.js';

test('C011: Hex string (small) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = '0x7b';
  const scope = '0x1c8';
  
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

test('C012: Hex string (medium) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = '0xdeadbeef';
  const scope = '0xcafebabe';
  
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

test('C013: Hex string (32 bytes) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = '0xffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff';
  const scope = '0xeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeee';
  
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

test('C014: Hex string (lowercase) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = '0xabcdef';
  const scope = '0x123abc';
  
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

test('C015: Hex string (uppercase) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = '0xABCDEF';
  const scope = '0x123ABC';
  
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

test('C016: BigInt exactly 2^256 - Should error (overflow)', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 2n ** 256n;
  const scope = 1n;
  
  // Both implementations should error on overflow
  await expect(generateProof(identity, group, message, scope)).rejects.toThrow();
  await expect(generateProofRef(identity, group, message, scope)).rejects.toThrow();
});

test('C017: BigInt 2^257 - Should error (overflow)', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 2n ** 257n;
  const scope = 1n;
  
  // Both implementations should error on overflow
  await expect(generateProof(identity, group, message, scope)).rejects.toThrow();
  await expect(generateProofRef(identity, group, message, scope)).rejects.toThrow();
});

test('C018: BigInt 2^512 - Should error (overflow)', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 2n ** 512n;
  const scope = 1n;
  
  // Both implementations should error on overflow
  await expect(generateProof(identity, group, message, scope)).rejects.toThrow();
  await expect(generateProofRef(identity, group, message, scope)).rejects.toThrow();
});
