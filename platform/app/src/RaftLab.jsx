import React, { useMemo, useState } from 'react';

const NODES = ['A', 'B', 'C'];

export default function RaftLab() {
  const [offline, setOffline] = useState('C');
  const [step, setStep] = useState(0);
  const down = offline === 'A,C' ? ['A', 'C'] : offline === 'none' ? [] : [offline];
  const onlinePeers = NODES.filter(node => node !== 'B' && !down.includes(node));
  const votes = 1 + onlinePeers.length;
  const quorum = 2;
  const elected = votes >= quorum;
  const replicated = elected && (1 + onlinePeers.length >= quorum);
  const events = useMemo(() => [
    { title: 'Election timeout', detail: 'Node B has not heard from a leader before its election timeout. It increments the term, becomes a candidate and votes for itself.', votes: '1 self-vote', committed: false },
    { title: 'RequestVote responses', detail: onlinePeers.length ? 'B requests votes from online peers. ' + onlinePeers.join(' and ') + ' grant their votes in this simplified example.' : 'Both peers are unavailable. B can only vote for itself; no peer can grant a vote.', votes: votes + ' / 3 votes', committed: false },
    { title: elected ? 'Leader elected' : 'No leader: quorum unavailable', detail: elected ? 'B has ' + votes + ' votes. A majority of two is enough in a three-node cluster, so B becomes leader for this term.' : 'B has only one vote, below the majority of two. The cluster cannot safely elect a leader.', votes: votes + ' / 3 votes', committed: false },
    { title: elected ? 'Client command appended locally' : 'Client command cannot be accepted', detail: elected ? 'The leader appends the new command to its own replicated log. It is not committed yet: a local copy alone is not a quorum.' : 'Without an elected leader, no node can safely commit the proposed command.', votes: elected ? votes + ' / 3 votes' : 'No quorum', committed: false },
    { title: elected ? 'AppendEntries replication' : 'Replication blocked', detail: elected ? onlinePeers.length ? 'B sends the log entry to ' + onlinePeers.join(' and ') + '. The leader plus at least one follower form a majority, so the entry can be committed.' : 'No follower is available. The entry remains uncommitted on B.' : 'There is no leader to replicate the entry. No commit index advances.', votes: elected ? votes + ' / 3 votes' : 'No quorum', committed: replicated },
    { title: replicated ? 'Commit index advanced' : 'Entry remains uncommitted', detail: replicated ? 'B advances its commit index and communicates that fact in a later heartbeat. Replicas apply the committed entry to their state machines.' : 'The cluster has not stored the entry on a majority. It must not report the command as committed.', votes: elected ? votes + ' / 3 votes' : 'No quorum', committed: replicated }
  ], [onlinePeers, votes, elected, replicated]);

  const current = events[step];
  const next = () => setStep(value => Math.min(events.length - 1, value + 1));
  const nodeState = node => {
    if (down.includes(node)) return 'Unavailable';
    if (node === 'B' && step >= 2 && elected) return 'Leader';
    if (node === 'B' && step >= 1) return 'Candidate';
    if (step >= 5 && replicated) return 'Follower · applied';
    if (step >= 4 && replicated) return 'Follower · replicated';
    return 'Follower';
  };
  const nodeLog = node => {
    if (node === 'B' && step >= 3 && elected) return step >= 5 && replicated ? 'index 1 · committed' : 'index 1 · pending';
    if (onlinePeers.includes(node) && step >= 4 && replicated) return step >= 5 ? 'index 1 · applied' : 'index 1 · replicated';
    return 'empty';
  };

  return <section className="panel assignment-panel" style={{ margin: '18px 0' }}>
    <div className="eyebrow">INTERACTIVE DISTRIBUTED SYSTEMS STUDIO</div>
    <h3>Raft election and log-replication simulator</h3>
    <p className="muted">Explore how a majority quorum allows a leader to replicate and commit a log entry, and why a minority partition must not claim success. This is a teaching model, not a complete Raft implementation.</p>
    <label>Unavailable follower(s)
      <select value={offline} onChange={event => { setOffline(event.target.value); setStep(0); }}>
        <option value="none">None — all three nodes online</option>
        <option value="A">Node A unavailable</option>
        <option value="C">Node C unavailable</option>
        <option value="A,C">Both followers unavailable</option>
      </select>
    </label>
    <div className="algorithm-metrics">
      <span>Majority quorum <b>2 of 3</b></span>
      <span>Votes received <b>{step >= 1 ? votes : 0} / 3</b></span>
      <span>Committed <b>{step >= 5 && replicated ? 'Yes' : 'No'}</b></span>
    </div>
    <div className="logic-input">
      {NODES.map(node => <div className="saved-note" key={node}>
        <b>Node {node}</b>
        <p>{nodeState(node)}</p>
        <small>Log: {nodeLog(node)}</small>
      </div>)}
    </div>
    <div className="saved-note">
      <b>Step {step + 1} of {events.length}: {current.title}</b>
      <p>{current.detail}</p>
      <p><b>Quorum evidence:</b> {current.votes}</p>
    </div>
    <div className="lab-actions">
      <button className="secondary" onClick={() => setStep(value => Math.max(0, value - 1))} disabled={step === 0}>Previous step</button>
      <button className="primary" onClick={next} disabled={step === events.length - 1}>Next step</button>
      <button className="secondary" onClick={() => setStep(0)}>Restart election</button>
    </div>
    <details><summary>Important correctness limits</summary>
      <p>Real Raft also requires persistent term and vote state, log up-to-date checks during elections, AppendEntries consistency checks, conflict repair, snapshotting, membership-change rules and careful crash recovery. This model assumes one term, a fixed three-node membership and honest peers. It illustrates quorum reasoning only; it is not suitable as production consensus code.</p>
    </details>
  </section>;
}
