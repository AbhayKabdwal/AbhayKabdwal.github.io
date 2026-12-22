import React from 'react';
import { Link } from 'react-router-dom';
import { Prompt, TypeLine, Seo } from '../components.jsx';

export default function About() {
  return (
    <div className="page intro">
      <Seo
        title="Abhay Kabdwal | Privacy and Anonymity Systems"
        description="Abhay Kabdwal, PhD scholar in Computer Science and Engineering at IIT Delhi. Research on mixnets, VPN auditing and anonymity systems."
        path="/"
      />
      <Prompt>man abhay</Prompt>
      <div className="manual"><span>ABHAY</span><span>Academic Manual</span><span>ABHAY</span></div>

      <section className="hero">
        <div className="portrait-frame">
          <picture>
            <source srcSet="/Abhay.webp" type="image/webp" />
            <img src="/Abhay.jpg" alt="Abhay Kabdwal" width="208" height="238"
              fetchpriority="high" decoding="async" />
          </picture>
        </div>
        <div className="hero-copy">
          <div className="eyebrow">RESEARCH / PRIVACY / SYSTEMS</div>
          <h1>Abhay Kabdwal</h1>
          <TypeLine />
          <p className="affiliation">
            <b>PhD Scholar</b>, Department of Computer Science and Engineering<br />
            Advanced Networks Lab, Indian Institute of Technology Delhi<br />
            Advisor: <a href="https://www.piyushs.in/">Prof. Piyush Kumar</a><br />
            Co-advisor: <a href="https://www.devashishgosain.com/">Prof. Devashish Gosain</a>
          </p>
          <div className="actions">
            <a className="button" href="/Resume_Abhay.pdf">Curriculum Vitae (PDF)</a>
            <Link className="button ghost" to="/research">cd research/ →</Link>
          </div>
        </div>
      </section>

      <p className="bio">
        I am a PhD scholar at IIT Delhi, under supervision of Prof. Piyush Kumar Sharma (IIT Delhi) and
        Prof. Devashish Gosain (IIT Bombay), where I study how anonymous communication systems like Mixnets,
        TOR and VPNs can be attacked, measured and audited. I came to this area from quantum machine learning,
        cryptography and image processing, which shaped how I think about data security.
      </p>
    </div>
  );
}
