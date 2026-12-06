# Voting nodes

Under this draft, voting nodes cast ballots verified by cryptographic signatures. No eligible node is counted twice. The identity or computing power of a human or machine, a forum account, frequency of speech, or office at Oasis does not itself confer voting rights. Directly affected parties without voting nodes still have the [right to notice and to object](./governance#objections-and-review).

## Signatures and eligibility {#what-a-node-is}

A signature verifies only that the specified key signed the ballot. It cannot establish the node’s eligibility or prove that different nodes have different controllers.

Before voting opens, freeze and publish the roster of eligible nodes and their public verification keys. Also publish the vote ID, proposal version, opening and closing times, and version of the applicable rules. Once voting opens, the roster, keys, and rules cannot change for that vote.

## Rules published in advance

Only proposals referred from [deliberation](./governance#deliberation) may go to a vote. Before voting opens, publish the rules in force under the charter, who approved them, and when they took effect. The rules must specify:

- **Eligibility and control:** who qualifies, who certifies the roster, whether one controller may operate multiple nodes, and how to check for and handle violations.
- **Counting and passage:** how to verify submission times and handle invalid or duplicate submissions; the applicable quorum and passage thresholds, their respective denominators, how abstentions count, and why those thresholds suit this type of decision. Do not set ad hoc thresholds for an individual vote.
- **Objections and review:** who receives and reviews objections to eligibility, ballots, counting, or other voting procedures; how to file and verify them, when filings close and decisions are published, and when to correct, invalidate, or rerun a vote. Directly affected parties must not be required to hold a voting node in order to object.

If the rules are missing or not yet in force, the vote cannot authorize execution. Without quorum, the vote is not valid. With quorum but below the passage threshold, the proposal fails.

## Counting and confirmation {#how-a-vote-is-settled}

Nodes submit signed ballots during the voting period. Each signature must bind the vote ID, proposal version, and choice (yes, no, or abstain). Under the published rules, count only valid ballots from the frozen roster, submitted on time and verified by signature. Record explicit abstentions separately from non-submissions; neither is a yes or a no.

Oasis must publish the provisional result, the basis for the count, verifiable signed ballots and submission times, and a record of exclusions with reasons. Apply the [recordkeeping rules](./governance#record) to any sensitive source material. Notify directly affected parties of the provisional result, how to verify it, and the objection deadline. Refer objections outside voting procedure to the [governance review process](./governance#objections-and-review). Objections are not counted as ballots.

Confirm the result only after the voting objection period ends, timely voting objections have been decided, and any other objections that could change the decision have been resolved. Only a confirmed pass can authorize execution. A proposal that did not pass may return to deliberation for revision and resubmission.

If review changes the result, keep the original record and separately publish who reviewed it, why, the corrected result or decision to invalidate the vote, and when it takes effect. If a valid result requires changing the frozen roster, eligibility, or keys, invalidate the vote. To proceed, hold a new vote; do not change the roster, eligibility, or keys and recount. If review overturns a confirmed pass, it revokes the original authorization when the review decision takes effect. The [execution provisions](./governance#execution) govern stopping and addressing the consequences.

## Changing the nodes

Nodes may join, leave, or change keys. The change needs a proposal that passes a vote. The proposal must specify the nodes involved, how eligibility or public keys change, and the first vote the change applies to. A vote already open still uses its frozen roster and keys.
