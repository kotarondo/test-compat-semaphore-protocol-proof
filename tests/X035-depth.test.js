import { test, expect } from 'vitest';
import { Identity, Group, generateProof, verifyProof, generateProofRef, verifyProofRef } from './deps.js';

test('X035: Small group (depth=3) with auto-detect - Cross-compatibility', async () => {
  // Create small group (8 members = depth 3)
  const members = Array.from({ length: 8 }, (_, i) => BigInt(i + 1));
  const identity = new Identity('depth-test-3');
  members[0] = identity.commitment;
  const group = new Group(members);
  
  expect(group.depth).toBe(3);
  
  const message = 'test-message';
  const scope = 'test-scope';
  
  // MIT-only: Auto-detect depth
  const mitProof = await generateProof(identity, group, message, scope);
  expect(mitProof.merkleTreeDepth).toBe(3);
  
  // Verify with reference
  const mitVerifiedByRef = await verifyProofRef(mitProof);
  expect(mitVerifiedByRef).toBe(true);
  
  // Reference: Auto-detect depth
  const refProof = await generateProofRef(identity, group, message, scope);
  expect(refProof.merkleTreeDepth).toBe(3);
  
  // Verify with MIT-only
  const refVerifiedByMit = await verifyProof(refProof);
  expect(refVerifiedByMit).toBe(true);
});

test('X036: Medium group (depth=10) - Cross-compatibility', async () => {
  // Create medium group (1024 members = depth 10)
  const members = Array.from({ length: 1024 }, (_, i) => BigInt(i + 1));
  const identity = new Identity('depth-test-10');
  members[500] = identity.commitment;
  const group = new Group(members);
  
  expect(group.depth).toBe(10);
  
  const message = 'medium-group-test';
  const scope = 'scope-10';
  
  // MIT-only generate
  const mitProof = await generateProof(identity, group, message, scope);
  expect(mitProof.merkleTreeDepth).toBe(10);
  
  // Verify with reference
  const mitVerifiedByRef = await verifyProofRef(mitProof);
  expect(mitVerifiedByRef).toBe(true);
  
  // Reference generate
  const refProof = await generateProofRef(identity, group, message, scope);
  expect(refProof.merkleTreeDepth).toBe(10);
  
  // Verify with MIT-only
  const refVerifiedByMit = await verifyProof(refProof);
  expect(refVerifiedByMit).toBe(true);
}, 60000);

test('X037: Large group (depth=16) - Cross-compatibility', async () => {
  // Create large group (65536 members = depth 16)
  const members = Array.from({ length: 65536 }, (_, i) => BigInt(i + 1));
  const identity = new Identity('depth-test-16');
  members[30000] = identity.commitment;
  const group = new Group(members);
  
  expect(group.depth).toBe(16);
  
  const message = 'large-group-test';
  const scope = 'scope-16';
  
  // MIT-only generate
  const mitProof = await generateProof(identity, group, message, scope);
  expect(mitProof.merkleTreeDepth).toBe(16);
  
  // Verify with reference
  const mitVerifiedByRef = await verifyProofRef(mitProof);
  expect(mitVerifiedByRef).toBe(true);
  
  // Reference generate
  const refProof = await generateProofRef(identity, group, message, scope);
  expect(refProof.merkleTreeDepth).toBe(16);
  
  // Verify with MIT-only
  const refVerifiedByMit = await verifyProof(refProof);
  expect(refVerifiedByMit).toBe(true);
}, 120000);

test('X038: MerkleProof with overridden depth - Cross-compatibility', async () => {
  // Create small group (depth=3) but override merkleProof depth
  const members = Array.from({ length: 8 }, (_, i) => BigInt(i + 1));
  const identity = new Identity('depth-override-test');
  members[0] = identity.commitment;
  const group = new Group(members);
  
  expect(group.depth).toBe(3);
  
  // Generate merkleProof and override depth to 5
  const merkleProof = group.generateMerkleProof(0);
  const overriddenProof = {
    root: merkleProof.root,
    leaf: merkleProof.leaf,
    siblings: merkleProof.siblings,
    index: merkleProof.index,
    depth: 5  // Override to 5 (larger than actual)
  };
  
  const message = 'override-test';
  const scope = 'override-scope';
  
  // MIT-only with overridden depth (must pass merkleTreeDepth explicitly)
  const mitProof = await generateProof(identity, overriddenProof, message, scope, 5);
  expect(mitProof.merkleTreeDepth).toBe(5);
  
  // Verify with reference
  const mitVerifiedByRef = await verifyProofRef(mitProof);
  expect(mitVerifiedByRef).toBe(true);
  
  // Reference with overridden depth
  const refProof = await generateProofRef(identity, overriddenProof, message, scope, 5);
  expect(refProof.merkleTreeDepth).toBe(5);
  
  // Verify with MIT-only
  const refVerifiedByMit = await verifyProof(refProof);
  expect(refVerifiedByMit).toBe(true);
});

test('X039: Explicit merkleTreeDepth parameter - Cross-compatibility', async () => {
  // Create medium group (depth=5)
  const members = Array.from({ length: 32 }, (_, i) => BigInt(i + 1));
  const identity = new Identity('explicit-depth-test');
  members[10] = identity.commitment;
  const group = new Group(members);
  
  expect(group.depth).toBe(5);
  
  const message = 'explicit-depth';
  const scope = 'explicit-scope';
  
  // MIT-only with explicit depth=7 (larger than group)
  const mitProof = await generateProof(identity, group, message, scope, 7);
  expect(mitProof.merkleTreeDepth).toBe(7);
  
  // Verify with reference
  const mitVerifiedByRef = await verifyProofRef(mitProof);
  expect(mitVerifiedByRef).toBe(true);
  
  // Reference with explicit depth=7
  const refProof = await generateProofRef(identity, group, message, scope, 7);
  expect(refProof.merkleTreeDepth).toBe(7);
  
  // Verify with MIT-only
  const refVerifiedByMit = await verifyProof(refProof);
  expect(refVerifiedByMit).toBe(true);
});

test('X040: Mixed depth parameters - Cross-compatibility', async () => {
  // Create group with depth=4 (16 members)
  const members = Array.from({ length: 16 }, (_, i) => BigInt(i + 1));
  const identity = new Identity('mixed-depth-test');
  members[5] = identity.commitment;
  const group = new Group(members);
  
  expect(group.depth).toBe(4);
  
  // Get merkleProof (depth=4)
  const merkleProof = group.generateMerkleProof(5);
  expect(merkleProof.siblings.length).toBe(4);
  
  const message = 'mixed-test';
  const scope = 'mixed-scope';
  
  // Test 1: Group depth=4, explicit depth=6
  const mitProof1 = await generateProof(identity, group, message, scope, 6);
  expect(mitProof1.merkleTreeDepth).toBe(6);
  const verified1 = await verifyProofRef(mitProof1);
  expect(verified1).toBe(true);
  
  // Test 2: MerkleProof siblings=4, explicit depth=8
  const mitProof2 = await generateProof(identity, merkleProof, message, scope, 8);
  expect(mitProof2.merkleTreeDepth).toBe(8);
  const verified2 = await verifyProofRef(mitProof2);
  expect(verified2).toBe(true);
  
  // Test 3: Reference with same mixed depths
  const refProof1 = await generateProofRef(identity, group, message, scope, 6);
  const refVerified1 = await verifyProof(refProof1);
  expect(refVerified1).toBe(true);
  
  const refProof2 = await generateProofRef(identity, merkleProof, message, scope, 8);
  const refVerified2 = await verifyProof(refProof2);
  expect(refVerified2).toBe(true);
});
