/**
 * Security Rules Verification Checklist & Test Cases for SEX CODE – Love Coach
 * Maps every Dirty Dozen vector from security_spec.md to expected Firestore outcomes.
 */

export interface SecurityTestCase {
  id: string;
  description: string;
  actor: 'anonymous' | 'owner_verified' | 'owner_unverified' | 'other_user';
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  expected: 'ALLOW' | 'DENY';
}

export const FIRESTORE_SECURITY_TESTS: SecurityTestCase[] = [
  {
    id: 'DD-01',
    description: 'Anonymous read of user profile is denied',
    actor: 'anonymous',
    operation: 'get',
    path: '/users/alice',
    expected: 'DENY',
  },
  {
    id: 'DD-02',
    description: 'Cross-user read of another user profile is denied',
    actor: 'other_user',
    operation: 'get',
    path: '/users/alice',
    expected: 'DENY',
  },
  {
    id: 'DD-03',
    description: 'Listing /users collection is always denied to prevent enumeration',
    actor: 'owner_verified',
    operation: 'list',
    path: '/users',
    expected: 'DENY',
  },
  {
    id: 'DD-04',
    description: 'Unverified email cannot create or modify profile',
    actor: 'owner_unverified',
    operation: 'create',
    path: '/users/alice',
    expected: 'DENY',
  },
  {
    id: 'DD-05',
    description: 'Privilege escalation via role=admin is denied',
    actor: 'owner_verified',
    operation: 'create',
    path: '/users/alice',
    expected: 'DENY',
  },
  {
    id: 'DD-06',
    description: 'Verified owner creating own valid member profile is allowed',
    actor: 'owner_verified',
    operation: 'create',
    path: '/users/alice',
    expected: 'ALLOW',
  },
  {
    id: 'DD-07',
    description: 'Verified owner listing own coachSessions is allowed',
    actor: 'owner_verified',
    operation: 'list',
    path: '/users/alice/coachSessions',
    expected: 'ALLOW',
  },
  {
    id: 'DD-08',
    description: 'Cross-user access to coachSessions is denied',
    actor: 'other_user',
    operation: 'list',
    path: '/users/alice/coachSessions',
    expected: 'DENY',
  },
  {
    id: 'DD-09',
    description: 'Undeclared root collection is denied by catch-all rule',
    actor: 'owner_verified',
    operation: 'get',
    path: '/secrets/internal',
    expected: 'DENY',
  },
];
