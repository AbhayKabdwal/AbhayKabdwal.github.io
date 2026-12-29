import React from 'react';
import { PageHeader, Prompt, Seo } from '../components.jsx';

const keywords = ['mixnets', 'anonymous communication', 'VPNs', 'traffic analysis', 'privacy', 'cryptography', 'quantum ML'];

export default function Research() {
  return (
    <div className="page cols">
      <Seo
        title="Research & Publications · Abhay Kabdwal"
        description="Active research on attacks against the Nym mixnet and auditing browser-extension VPNs, at IIT Delhi's Advanced Networks Lab."
        path="/research"
      />
      <PageHeader
        command="cat research.md"
        number="01"
        title="Research & Publications"
      />
      <div className="pane wide"><p className="abstract"><b>Abstract.</b> My work sits at the intersection of privacy, networking and security. Two projects are active.</p></div>

      <section className="research-grid">
        <article className="pane research-card">
          <div className="card-index">PROJECT 01</div>
          <h3>Attacks on the Nym mixnet <em>active</em></h3>
          <p>Analysing attacks on Nym, a mixnet that hides who talks to whom, including traffic analysis.</p>
        </article>
        <article className="pane research-card">
          <div className="card-index">PROJECT 02</div>
          <h3>Auditing browser-extension VPNs <em>active</em></h3>
          <p>Building an audit system to check what VPN browser extensions do with user traffic.</p>
        </article>
      </section>

      <div className="pane wide keywords">
        {keywords.map((item) => <span key={item}>{item}</span>)}
      </div>

      <section className="pane wide subsection">
        <Prompt>ls publications/</Prompt>
        <h2><span className="sec-num">§ 01.1</span>Publications</h2>
        <pre className="bib">% references.bib{`\n`}% 0 entries. Work on the projects above is in progress,{`\n`}% Stay tuned — publications will be coming soon and fast.</pre>
      </section>
    </div>
  );
}
