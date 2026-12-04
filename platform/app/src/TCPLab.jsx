import React, { useMemo, useState } from 'react';

const MOD = 4294967296;

function sequence(value, increment = 0) {
  return (value + increment) % MOD;
}

export default function TCPLab() {
  const [clientStart, setClientStart] = useState('1000');
  const [serverStart, setServerStart] = useState('7000');
  const [payloadBytes, setPayloadBytes] = useState('120');
  const [step, setStep] = useState(0);
  const client = Number(clientStart);
  const server = Number(serverStart);
  const bytes = Number(payloadBytes);
  const valid = Number.isInteger(client) && client >= 0 && client < MOD &&
    Number.isInteger(server) && server >= 0 && server < MOD &&
    Number.isInteger(bytes) && bytes >= 1 && bytes <= 65535;

  const packets = useMemo(() => {
    if (!valid) return [];
    const cNext = sequence(client, 1);
    const sNext = sequence(server, 1);
    return [
      { from: 'Client → Server', flags: 'SYN', seq: client, ack: '—', length: 0, explanation: 'The client proposes an initial sequence number. SYN consumes one sequence number even though it carries no application data.' },
      { from: 'Server → Client', flags: 'SYN, ACK', seq: server, ack: cNext, length: 0, explanation: 'The server acknowledges the client SYN (next byte expected) and announces its own initial sequence number.' },
      { from: 'Client → Server', flags: 'ACK', seq: cNext, ack: sNext, length: 0, explanation: 'The client acknowledges the server SYN. The three-way handshake is complete; both directions have agreed on the next sequence numbers.' },
      { from: 'Client → Server', flags: 'PSH, ACK', seq: cNext, ack: sNext, length: bytes, explanation: 'The client sends application data. The first payload byte uses the client next sequence number; the segment advances that sequence by the payload length.' },
      { from: 'Server → Client', flags: 'ACK', seq: sNext, ack: sequence(cNext, bytes), length: 0, explanation: 'The server acknowledges the next byte it expects. This cumulative ACK confirms receipt of the complete payload range in this simplified, loss-free example.' }
    ];
  }, [client, server, bytes, valid]);

  const current = packets[step];
  const update = setter => event => { setter(event.target.value); setStep(0); };

  return <section className="panel assignment-panel" style={{ margin: '18px 0' }}>
    <div className="eyebrow">INTERACTIVE NETWORKING STUDIO</div>
    <h3>TCP handshake and sequence-number simulator</h3>
    <p className="muted">Step through a three-way connection handshake and a short reliable-data exchange. This is a deterministic teaching simulation; it does not send packets or inspect a live network.</p>
    <div className="ml-controls">
      <label>Client initial sequence number
        <input type="number" min="0" max="4294967295" step="1" value={clientStart} onChange={update(setClientStart)} />
      </label>
      <label>Server initial sequence number
        <input type="number" min="0" max="4294967295" step="1" value={serverStart} onChange={update(setServerStart)} />
      </label>
      <label>Application payload (bytes)
        <input type="number" min="1" max="65535" step="1" value={payloadBytes} onChange={update(setPayloadBytes)} />
      </label>
    </div>
    {!valid && <p className="api-error" role="alert">Use integer sequence numbers from 0 to 4,294,967,295 and a payload length from 1 to 65,535 bytes.</p>}
    {valid && <>
      <div className="algorithm-metrics">
        <span>Packet <b>{step + 1} of {packets.length}</b></span>
        <span>State <b>{step < 3 ? 'Handshake' : 'Data transfer'}</b></span>
        <span>Sequence arithmetic <b>modulo 2³²</b></span>
      </div>
      <div className="saved-note">
        <b>{current.flags} · {current.from}</b>
        <div className="lesson-table-wrap">
          <table className="lesson-table">
            <tbody>
              <tr><th>Sequence number</th><td>{current.seq}</td></tr>
              <tr><th>Acknowledgment number</th><td>{current.ack}</td></tr>
              <tr><th>Payload length</th><td>{current.length} bytes</td></tr>
              <tr><th>Flags</th><td>{current.flags}</td></tr>
            </tbody>
          </table>
        </div>
        <p>{current.explanation}</p>
      </div>
      <div className="lab-actions">
        <button className="secondary" onClick={() => setStep(value => Math.max(0, value - 1))} disabled={step === 0}>Previous packet</button>
        <button className="primary" onClick={() => setStep(value => Math.min(packets.length - 1, value + 1))} disabled={step === packets.length - 1}>Next packet</button>
        <button className="secondary" onClick={() => setStep(0)}>Reset</button>
      </div>
      <details><summary>Reasoning and limits of this model</summary>
        <p>TCP sequence numbers count bytes, not packets. SYN and FIN each consume one sequence number. An ACK value normally identifies the next sequence number expected from the other side. The simulator omits congestion control, advertised receive windows, retransmissions, delayed ACKs, segmentation, options and packet loss. Real captures can therefore contain more segments and different timing.</p>
      </details>
    </>}
  </section>;
}
