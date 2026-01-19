import { test, expect } from 'vitest';
import { Identity, Group, generateProof, verifyProof, generateProofRef, verifyProofRef } from './deps.js';

test('C001: Number (small) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 123;
  const scope = 456;
  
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

test('C002: Number (large) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 999999999999;
  const scope = 888888888888;
  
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

test('C003: BigInt (small) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 123n;
  const scope = 456n;
  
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

test('C004: BigInt (medium) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 12345678901234567890n;
  const scope = 98765432109876543210n;
  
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

test('C005: String (short text) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 'hello';
  const scope = 'world';
  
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

test('C006: String (single char) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 'a';
  const scope = 'b';
  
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

test('C007: Empty string - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = '';
  const scope = '';
  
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

test('C008: Decimal string (small) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = '123';
  const scope = '456';
  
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

test('C009: Decimal string (large) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = '999999999999999999999999999999';
  const scope = '888888888888888888888888888888';
  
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

test('C010: Decimal string (256-bit max) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = '115792089237316195423570985008687907853269984665640564039457584007913129639935';
  const scope = '115792089237316195423570985008687907853269984665640564039457584007913129639935';
  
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
