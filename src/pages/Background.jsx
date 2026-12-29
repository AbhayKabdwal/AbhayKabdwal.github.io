import React from 'react';
import { PageHeader, Prompt, Entry, Seo } from '../components.jsx';

export default function Background() {
  return (
    <div className="page cols split">
      <Seo
        title="Education, Projects & Honors · Abhay Kabdwal"
        description="Abhay Kabdwal's education (IIT Delhi, University of Delhi, BHU), past research projects, and honors including UGC NET JRF and GATE."
        path="/background"
      />
      <PageHeader
        command="cat background.txt"
        number="02"
        title="Education, Projects & Honors"
      />

      <section className="pane subsection">
        <Prompt>cat education.txt</Prompt>
        <h2><span className="sec-num">§ 02.1</span>Education</h2>
        <Entry date="Jul 2026 —" title="Ph.D., Computer Science and Engineering" meta="Indian Institute of Technology Delhi">
          Advanced Networks Lab. Advisor: Prof. Piyush Kumar.
        </Entry>
        <Entry date="2024 – 2026" title="M.Sc., Computer Science" meta="University of Delhi" />
        <Entry date="2022 – 2024" title="B.Sc. (Hons.), Computer Science" meta="Banaras Hindu University, Varanasi">
          CGPA 9.12 / 10.
        </Entry>
        <Entry date="2019 – 2021" title="Senior Secondary (Class XII)" meta="Jawahar Navodaya Vidyalaya, Nainital">
          92% (CBSE).
        </Entry>
      </section>

      <section className="pane subsection">
        <Prompt>ls -l projects/ <small># <a href="https://drive.google.com/drive/folders/1BZ5m5t08Fws3e8CtWT7PkkUBqqhvIDdx?usp=drive_link">all reports</a></small></Prompt>
        <h2><span className="sec-num">§ 02.2</span>Past Research Projects</h2>
        <Entry date={<><i>[1]</i>Spring 2026</>} title="Quantum Encoding for Image Compression" meta="With Dr. Om Pal, University of Delhi">
          Hybrid quantum-classical image compression research. <a href="https://drive.google.com/drive/folders/137Y0Op-a1qi3TdUz-ds_qLzwWR60osKK?usp=drive_link">[report]</a>
        </Entry>
        <Entry date={<><i>[2]</i>Fall 2025</>} title="Evaluating Hybrid Quantum-Classical CNNs" meta="With Prof. Neelima Gupta and Dr. Om Pal, University of Delhi">
          Evaluation of quantum-classical CNN architectures. <a href="https://drive.google.com/drive/folders/12UpYK9IEZS-ag_CyjOJ6VZCCQ908ZPVA?usp=drive_link">[report]</a>
        </Entry>
        <Entry date={<><i>[3]</i>Spring 2025</>} title="Deep Learning Image Steganography" meta="Team project, University of Delhi">
          Deep learning approach to image steganography. <a href="https://drive.google.com/drive/folders/1LY3Wl2A36f4a_WVRkuF9YZy7N9sizqPY?usp=drive_link">[report]</a>
        </Entry>
        <Entry date={<><i>[4]</i>Fall 2024</>} title="Hybrid Movie Recommendation System" meta="Team project, University of Delhi">
          Hybrid movie recommendation system. <a href="https://drive.google.com/drive/folders/1Te2F_IsJT9272mSJ7Vzu0EMNvVuHJhTv?usp=drive_link">[report]</a>
        </Entry>
        <Entry date={<><i>[5]</i>Spring 2024</>} title="Automated Legal Document Summarizer" meta="With Dr. Anshul Verma, Banaras Hindu University">
          Legal-document summarization research.
        </Entry>
      </section>

      <section className="pane subsection">
        <Prompt>cat honors.txt</Prompt>
        <h2><span className="sec-num">§ 02.3</span>Honors & Awards</h2>
        <Entry date="2025" title="UGC NET, Junior Research Fellowship">
          Qualified at the 99.89 percentile.
        </Entry>
        <Entry date="2025, 2026" title="GATE, Computer Science and Engineering">
          Qualified in both years.
        </Entry>
        <Entry date="2016 – 2019" title="National-level Yoga">
          Four times at the NVS National Games, and twice at the SGFI games representing NVS as a state.
        </Entry>
      </section>
    </div>
  );
}
