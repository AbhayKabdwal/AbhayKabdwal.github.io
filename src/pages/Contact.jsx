import React from 'react';
import { PageHeader, EmailLink, CommandLine } from '../components.jsx';

export default function Contact() {
  return (
    <div className="page">
      <PageHeader
        command="contact --all"
        number="04"
        title="Contact"
      />
      <p className="affiliation">Department of Computer Science and Engineering, IIT Delhi, New Delhi, India</p>

      <div className="contact-links">
        <EmailLink label="email" />
        <a href="https://github.com/AbhayKabdwal">github</a>
        <a href="https://www.linkedin.com/in/abhaykabdwal">linkedin</a>
        <a href="https://www.youtube.com/@doctor_innovator">youtube</a>
        <a href="/Resume_Abhay.pdf">cv.pdf</a>
      </div>

      <CommandLine />
    </div>
  );
}
