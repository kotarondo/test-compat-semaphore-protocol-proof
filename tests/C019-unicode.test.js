import { test, expect } from 'vitest';
import { Identity, Group, generateProof, verifyProof, generateProofRef, verifyProofRef } from './deps.js';

test('C019: String exactly 32 chars - Should error (must be < 32)', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 'a'.repeat(32);
  const scope = 'b'.repeat(32);
  
  // Both implementations should error on 32-char strings
  await expect(generateProof(identity, group, message, scope)).rejects.toThrow();
  await expect(generateProofRef(identity, group, message, scope)).rejects.toThrow();
});

test('C020: String 33 chars - Should error', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 'a'.repeat(33);
  const scope = 'b'.repeat(33);
  
  // Both implementations should error
  await expect(generateProof(identity, group, message, scope)).rejects.toThrow();
  await expect(generateProofRef(identity, group, message, scope)).rejects.toThrow();
});

test('C021: String 64 chars - Should error', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 'a'.repeat(64);
  const scope = 'b'.repeat(64);
  
  // Both implementations should error
  await expect(generateProof(identity, group, message, scope)).rejects.toThrow();
  await expect(generateProofRef(identity, group, message, scope)).rejects.toThrow();
});

test('C022: String 100 chars - Should error', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 'a'.repeat(100);
  const scope = 'b'.repeat(100);
  
  // Both implementations should error
  await expect(generateProof(identity, group, message, scope)).rejects.toThrow();
  await expect(generateProofRef(identity, group, message, scope)).rejects.toThrow();
});

test('C023: Japanese text (short) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = '日本語';
  const scope = 'テスト';
  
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

test('C024: Emoji (single) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = '🎉';
  const scope = '🚀';
  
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

test('C025: Emoji (multiple) - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = '🎉🎊🎈';
  const scope = '🚀🛸👽';
  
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

test('C026: Mixed unicode - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = 'Hello世界!';
  const scope = 'Test測試!';
  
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

test('C027: Chinese long - Cross-compatibility verification', async () => {
  const secret = 'conversion-test-secret';
  const identity = new Identity(secret);
  const group = new Group([identity.commitment]);
  
  const message = '中文字符串测试';
  const scope = '另一个中文字符串';
  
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
