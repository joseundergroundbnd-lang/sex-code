# Security Specification — SEX CODE – Love Coach

## Data Invariants
1. **Strict Ownership**: Every document in `/users/{userId}` and `/users/{userId}/coachSessions/{sessionId}` is strictly owned by `request.auth.uid == userId`. No cross-user reads or writes are permitted.
2. **Verified Identity on Write**: All create/update/delete writes require `request.auth != null && request.auth.token.email_verified == true`.
3. **Immutable Ownership & Role**: `uid`, `role`, and `createdAt` cannot be modified after creation. `role` must always equal `'member'` (prevents privilege escalation).
4. **Server Timestamps**: `createdAt == request.time` on create; `updatedAt == request.time` on create and update.
5. **Bounded Payload & Strict Allowlists**: Every document uses `keys().hasOnly(...)` and validates types, numeric ranges, string lengths, list lengths, and map key counts.
6. **Default Deny**: Any unmatched path is denied (`allow read, write: if false`).

## Dirty Dozen Adversarial Payloads (Must All Be DENIED)
1. Unauthenticated read of `/users/alice`.
2. Authenticated user `bob` reading `/users/alice`.
3. Authenticated user `bob` writing `/users/alice`.
4. Creating `/users/alice` with `role: "admin"` (privilege escalation).
5. Creating `/users/alice` with `uid: "bob"` (ownership spoof).
6. Updating `/users/alice` to change `createdAt` or `uid` (immutability violation).
7. Updating `/users/alice` with an unexpected extra key `isPremium: true` (schema injection).
8. Updating `/users/alice` with `personalGoal` > 240 chars or `listeningMinutes: -50` (bounds/DoS violation).
9. Creating `/users/alice` with unverified email (`email_verified: false`).
10. Creating `/users/alice/coachSessions/s1` with `evaluationScore: 999` or `mode: "admin"`.
11. User `bob` listing `/users/alice/coachSessions`.
12. Accessing an undeclared root collection `/secrets/key1`.
