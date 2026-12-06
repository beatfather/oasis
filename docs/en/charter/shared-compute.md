# Allocating shared compute

Jobs have been waiting a long time, even though machines often sit idle at night. A scheduling model proposes letting ordinary jobs use spare machines, then freeing those machines when a time-critical job arrives.

The model has made a testable suggestion. It has no authority to change the queue. This is a hypothetical case, not an approved proposal.

## Define failure first

Run the trial for seven days on one group of machines. Use similar jobs under similar loads on the old rules as the comparison, and see whether the median wait for ordinary jobs falls. But if any critical job listed in advance misses its deadline, stop the trial. Restore the old rules first, then investigate.

Before the vote, administrators tell affected users what will change, where to find the records, and how to object. Once the [node vote](./voting) is confirmed to have passed, the executor may change scheduling only on the specified machines.

## A faster queue can still fail

On day three, the records show a median wait of 25 minutes for ordinary jobs in the trial, compared with 40 minutes under the old rules. But a critical job misses its deadline. The team that reports it does not hold a voting node. It can still submit the job log and request a review.

The staff on duty check the deadline and the job log. Once they confirm the stop condition was met, they restore the old rules under the prior authorization, without waiting for another vote. Restoring the queue cannot give the team back the time it lost. Record that loss; do not cancel it out against minutes saved on other jobs.

## A second trial needs a new case

Publish the results and say what the evidence can and cannot establish. A second proposal might reserve capacity for critical jobs and account for the cost of keeping that capacity free. The first authorization does not cover the new trial.

Related charter section: [Who can stop a trial?](./governance#execution)
