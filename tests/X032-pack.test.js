import { test, expect } from 'vitest';
import { Identity, Group, generateProof, verifyProof, generateProofRef, verifyProofRef, unpackGroth16Proof, packGroth16Proof, unpackGroth16ProofRef, packGroth16ProofRef } from './deps.js';

test('X032: pack → unpackRef cross-compatibility', async () => {
  const identity = new Identity('pack-unpack');
  const group = new Group([identity.commitment]);

  const proof = await generateProof(identity, group, 'msg', 'scope');

  // MIT-only pack → Ref unpack
  const unpackedByRef = unpackGroth16ProofRef(proof.points);
  const repackedByMit = packGroth16Proof(unpackedByRef);

  for (let i = 0; i < 8; i++) {
    expect(proof.points[i]).toBe(repackedByMit[i]);
  }

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X032b: packRef → unpack cross-compatibility', async () => {
  const identity = new Identity('pack-unpack-ref');
  const group = new Group([identity.commitment]);

  const proof = await generateProof(identity, group, 'msg2', 'scope2');

  // Ref pack → MIT-only unpack
  const unpackedByMit = unpackGroth16Proof(proof.points);
  const repackedByRef = packGroth16ProofRef(unpackedByMit);

  for (let i = 0; i < 8; i++) {
    expect(proof.points[i]).toBe(repackedByRef[i]);
  }

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X033: generateProofRef → verifyProof cross-compatibility', async () => {
  const secret = 'proof-comparison-test';
  const message = 'test-message';
  const scope = 'test-scope';

  const identity = new Identity(secret);
  const group = new Group([identity.commitment, 1n, 2n]);
  
  // Generate with reference implementation
  const proof = await generateProofRef(identity, group, message, scope);

  // Verify proof structure
  expect(typeof proof.merkleTreeDepth).toBe('number');
  expect(Array.isArray(proof.points)).toBe(true);
  expect(proof.points.length).toBe(8);

  // Verify with MIT-only implementation
  const isValid = await verifyProof(proof);
  expect(isValid).toBe(true);
});

test('X034: generateProof → verifyProofRef cross-compatibility', async () => {
  const identity = new Identity('cross-verify-test');
  const group = new Group([identity.commitment]);
  
  // Generate with MIT-only implementation
  const proof = await generateProof(identity, group, 'msg', 'scope');

  // Verify proof structure
  expect(typeof proof.merkleTreeDepth).toBe('number');
  expect(Array.isArray(proof.points)).toBe(true);
  expect(proof.points.length).toBe(8);

  // Verify with reference implementation
  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});
