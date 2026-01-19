import { test, expect } from 'vitest';
import { Identity, Group, generateProof, verifyProof, generateProofRef, verifyProofRef } from './deps.js';

test('C033: Zero - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 0;
  const scope = 0;
  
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

test('C034: Zero as BigInt - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 0n;
  const scope = 0n;
  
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

test('C035: Zero as string - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = '0';
  const scope = '0';
  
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

test('C036: One - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 1;
  const scope = 1;
  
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

test('C037: Max safe integer - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = Number.MAX_SAFE_INTEGER;
  const scope = Number.MAX_SAFE_INTEGER;
  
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

test('C038: BN254 field prime - 1 - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 21888242871839275222246405745257275088548364400416034343698204186575808495616n;
  const scope = 21888242871839275222246405745257275088548364400416034343698204186575808495616n;
  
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

test('C039: Negative number - Should error', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = -1;
  const scope = -2;
  
  // Both implementations should error on negative numbers
  await expect(generateProof(identity, group, message, scope)).rejects.toThrow();
  await expect(generateProofRef(identity, group, message, scope)).rejects.toThrow();
});

test('C040: Negative bigint - Should error', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = -1n;
  const scope = -2n;
  
  // Both implementations should error on negative bigints
  await expect(generateProof(identity, group, message, scope)).rejects.toThrow();
  await expect(generateProofRef(identity, group, message, scope)).rejects.toThrow();
});
