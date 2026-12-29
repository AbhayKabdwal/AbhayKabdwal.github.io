import React from 'react';
import { PageHeader, Prompt, Entry, Seo } from '../components.jsx';

const skills = ['Python', 'C++', 'JavaScript', 'Git', 'Linux', 'LaTeX', 'Flask', 'HTML/CSS', 'DBMS'];

export default function Skills() {
  return (
    <div className="page cols split">
      <Seo
        title="Skills · Abhay Kabdwal"
        description="Technical toolkit, teaching and service, and coursework of Abhay Kabdwal, PhD scholar at IIT Delhi."
        path="/skills"
      />
      <PageHeader
        command="cat skills.txt"
        number="03"
        title="Skills"
      />

      <section className="pane subsection">
        <Prompt>echo $TOOLKIT</Prompt>
        <h2><span className="sec-num">§ 03.1</span>Toolkit</h2>
        <div className="skills">
          {skills.map((item) => <span key={item}>{item}</span>)}
        </div>
      </section>

      <section className="pane subsection">
        <Prompt>cat service.txt</Prompt>
        <h2><span className="sec-num">§ 03.2</span>Teaching & Service</h2>
        <Entry date="2024 —" title="Website Committee Member" meta="Department of Computer Science, University of Delhi">
          Maintain and update the department website.
        </Entry>
        <Entry date="2022 – 2024" title="YouTube Videos">
          Video lectures that simplify core computer science topics. <a href="https://www.youtube.com/@doctor_innovator">[channel]</a>
        </Entry>
      </section>

      <section className="pane subsection">
        <Prompt>cat misc.txt</Prompt>
        <h2><span className="sec-num">§ 03.3</span>Also</h2>
        <Entry date="Courses" title="Machine Learning Specialization" meta="deeplearning.ai (Coursera)" />
        <Entry date="Off duty" title="Chess, calisthenics, gym, open source and tech blogging." />
      </section>
    </div>
  );
}
