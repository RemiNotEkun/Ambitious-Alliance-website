export type Person = {
  slug: string;
  name: string;
  role: "Co-Founder" | "Consultant";
  focus: string;
  bio: string[];
  /** Add a photo at public/team/<file> and set e.g. "/team/toluwanimi.jpg" */
  photo?: string;
};

export const team: Person[] = [
  {
    slug: "toluwanimi-osebeyo",
    name: "Toluwanimi Osebeyo",
    role: "Co-Founder",
    focus:
      "Business challenges, product direction, partnerships and the creative and commercial side of projects.",
    bio: [
      "Toluwanimi is an entrepreneur and product designer with a background in computer science, business development and digital strategy. His work brings together product thinking, commercial strategy and client engagement. At Ambitious Alliance, he focuses on understanding business challenges, shaping product direction, developing partnerships and overseeing the creative and commercial aspects of projects. He is also involved in the development of the company’s own digital ventures.",
    ],
  },
  {
    slug: "joseph-emmanuel-remilekun",
    name: "Joseph Emmanuel Remilekun",
    role: "Co-Founder",
    focus:
      "Technical planning, software development, testing and project delivery.",
    bio: [
      "Joseph is a software development professional and the technical co-founder of Ambitious Alliance. He leads the engineering side of the company’s work, translating product requirements into functional digital solutions. His responsibilities span technical planning, software development, testing and the coordination of project delivery. Together with Toluwanimi, he connects product vision with technical execution.",
    ],
  },
  {
    slug: "akin-aremiola-kabiru",
    name: "Akin Aremiola Kabiru",
    role: "Consultant",
    focus:
      "Spatial Intelligence, Geospatial Technology and Environmental Systems.",
    bio: [
      "Akin Aremiola Kabiru is a technical professional with expertise in spatial intelligence, applied spatial science and environmental systems. His multidisciplinary background combines engineering principles, geospatial technologies and data-driven approaches to solving complex technical and environmental challenges.",
      "His expertise spans geographic information systems (GIS), remote sensing, environmental monitoring, digital mapping and spatial data analysis. His interests also extend to emerging technologies and their applications in infrastructure planning, environmental management and intelligent decision-making.",
      "At Ambitious Alliance, he brings specialised expertise in geospatial technology, environmental information systems and location-based intelligence, supporting organisations in developing practical, data-driven solutions.",
    ],
  },
  {
    slug: "inioluwa-paul-oladeji",
    name: "Inioluwa Paul Oladeji",
    role: "Consultant",
    focus: "Fintech Systems, Backend Engineering and Software Architecture.",
    bio: [
      "Inioluwa Paul Oladeji is a fintech professional and backend engineer with over eight years of experience in software development, financial technology and transaction processing systems. His expertise combines software engineering, systems integration and quality assurance.",
      "He has extensive experience working with Java, Spring Boot, SQL, payment switching systems, application programming interfaces and financial transaction platforms. His technical background also encompasses automated software testing, payment integrations and the development of reliable backend systems.",
      "At Ambitious Alliance, he brings specialised expertise in fintech solutions, backend architecture, software quality assurance and systems integration, supporting businesses in developing secure, scalable and reliable digital products.",
    ],
  },
  {
    slug: "olaniyi-oladejo",
    name: "Olaniyi Oladejo",
    role: "Consultant",
    focus: "Applied Science, Technical Infrastructure and Systems Maintenance.",
    bio: [
      "Olaniyi Oladejo is a technical professional with a background in physics and over four years of practical experience in technical systems, field operations, equipment maintenance and troubleshooting. His multidisciplinary expertise combines scientific principles, analytical thinking and practical problem-solving.",
      "His professional experience encompasses technical assessments, system diagnostics, equipment performance evaluation and operational support. His background in applied science enables him to approach technical challenges methodically, with an emphasis on functionality, reliability and efficiency.",
      "At Ambitious Alliance, he brings practical expertise in technical infrastructure, systems assessment and operational efficiency, supporting organisations in identifying technical challenges and implementing reliable solutions.",
    ],
  },
  {
    slug: "gbolahan-olayiwola",
    name: "Gbolahan R. Olayiwola",
    role: "Consultant",
    focus: "Cybersecurity, IT Project Management and Digital Transformation.",
    bio: [
      "Gbolahan Olayiwola is a technology and project management professional with experience in cybersecurity, software testing, technology implementation and stakeholder management. His multidisciplinary expertise combines technical knowledge with strategic planning and project execution.",
      "He holds an MSc in Cybersecurity from Aston University, United Kingdom, and a B.Sc. in Computer Science from Ajayi Crowther University, Nigeria. His professional experience spans organisations in Nigeria and the United Kingdom, where he has contributed to technology projects, cybersecurity assessments, quality assurance and regulatory compliance.",
      "At Ambitious Alliance, he brings valuable expertise in cybersecurity advisory, technology risk assessment, digital transformation and IT project management, supporting businesses in developing secure, reliable and efficient technology solutions.",
    ],
  },
];