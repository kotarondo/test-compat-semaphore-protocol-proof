import { test, expect } from 'vitest';
import { Identity, Group, generateProof, verifyProofRef } from './deps.js';

test('X021: Proof with exported/imported identity', async () => {
  const identity = new Identity('export-import-test');
  const exported = identity.export();
  const imported = Identity.import(exported);

  const members = Array.from({ length: 24 }, (_, i) => BigInt(i + 100));
  members.push(imported.commitment);
  const group = new Group(members);
  const proof = await generateProof(imported, group, 'msg', 'scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});



test('X023: Groups with operations maintain compatibility', async () => {
  const identity = new Identity('group-ops');

  const group = new Group();
  group.addMember(100n);
  group.addMember(identity.commitment);
  group.addMember(200n);

  // Verify group state after operations
  expect(typeof group.root).toBe('bigint');
  expect(group.size).toBe(3);

  const proof = await generateProof(identity, group, 'msg', 'scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X024: Exported/imported group proof verifies', async () => {
  const identity = new Identity('group-export');
  const group = new Group([1n, identity.commitment, 3n]);

  const exported = group.export();
  const imported = Group.import(exported);

  const proof = await generateProof(identity, imported, 'msg', 'scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X025: Proof from MerkleProof object (simulating subgraph)', async () => {
  const identity = new Identity('merkle-proof-compat');
  const group = new Group([100n, identity.commitment, 300n, 400n]);

  const merkleProof = group.generateMerkleProof(1);
  const proof = await generateProof(identity, merkleProof, 'message', 'scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X026: Explicit merkleTreeDepth parameter', async () => {
  const identity = new Identity('depth-test');
  const group = new Group([identity.commitment, 100n, 200n]);

  const proof = await generateProof(identity, group, 'msg', 'scope', 10);

  expect(proof.merkleTreeDepth).toBe(10);

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X027: Auto depth calculation', async () => {
  const identity = new Identity('auto-depth');
  const group = new Group([identity.commitment]);

  const proof = await generateProof(identity, group, 'msg', 'scope');

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X028: Depth 20 with MerkleProof (simulating subgraph)', async () => {
  const identity = new Identity('depth20-compat');
  const depth = 20;
  const index = 123456;
  const ZERO_VALUE = 0n;

  const { poseidon2 } = await import('poseidon-lite/poseidon2');
  const zeroHashes = [ZERO_VALUE];
  for (let i = 1; i <= depth; i++) {
    zeroHashes.push(poseidon2([zeroHashes[i - 1], zeroHashes[i - 1]]));
  }

  const siblings = [];
  for (let i = 0; i < depth; i++) {
    siblings.push(zeroHashes[i]);
  }

  let current = identity.commitment;
  let currentIndex = index;
  for (let i = 0; i < siblings.length; i++) {
    const sibling = siblings[i];
    if (currentIndex % 2 === 0) {
      current = poseidon2([current, sibling]);
    } else {
      current = poseidon2([sibling, current]);
    }
    currentIndex = Math.floor(currentIndex / 2);
  }

  const merkleProof = { root: current, depth, index, siblings, leaf: identity.commitment };
  const proof = await generateProof(identity, merkleProof, 'depth20-msg', 'depth20-scope');

  expect(proof.merkleTreeDepth).toBe(20);

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});

test('X029: Same identity+scope produces same nullifier', async () => {
  const identity = new Identity('nullifier-test');
  const group = new Group([identity.commitment]);

  const proof1 = await generateProof(identity, group, 'message1', 'same-scope');
  const proof2 = await generateProof(identity, group, 'message2', 'same-scope');

  expect(proof1.nullifier).toBe(proof2.nullifier);

  const isValid1 = await verifyProofRef(proof1);
  const isValid2 = await verifyProofRef(proof2);
  expect(isValid1).toBe(true);
  expect(isValid2).toBe(true);
});

test('X030: Different scopes produce different nullifiers', async () => {
  const identity = new Identity('nullifier-diff');
  const group = new Group([identity.commitment]);

  const proof1 = await generateProof(identity, group, 'msg', 'scope1');
  const proof2 = await generateProof(identity, group, 'msg', 'scope2');

  expect(proof1.nullifier).not.toBe(proof2.nullifier);

  const isValid1 = await verifyProofRef(proof1);
  const isValid2 = await verifyProofRef(proof2);
  expect(isValid1).toBe(true);
  expect(isValid2).toBe(true);
});

test('X031: Proof points array format', async () => {
  const identity = new Identity('points-format');
  const group = new Group([identity.commitment]);

  const proof = await generateProof(identity, group, 'msg', 'scope');

  expect(Array.isArray(proof.points)).toBe(true);
  expect(proof.points.length).toBe(8);

  for (const point of proof.points) {
    expect(() => BigInt(point)).not.toThrow();
  }

  const isValid = await verifyProofRef(proof);
  expect(isValid).toBe(true);
});
