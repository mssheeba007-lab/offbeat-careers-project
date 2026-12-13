// ---------- Career data (edit this to change the roadmap text) ----------
const careers = {
  "tester": {
    "title": "Software Tester",
    "steps": [
      "Learn how software is built and tested: test cases, bug reports and the software development cycle",
      "Practise manual testing on real apps, and learn basic SQL and Postman for API testing",
      "Learn automation with Selenium or Playwright, and optionally take the ISTQB Foundation exam",
      "Apply for internships and junior tester or QA roles"
    ],
    "salary": "About ₹1 to 4.5 lakh per year for freshers (Junior Software Tester). Source: AmbitionBox, checked Dec 2026.",
    "skills": "Attention to detail, writing test cases, bug reporting (for example in Jira), basic SQL, API testing, basic automation",
    "jobs": "IT services firms, product companies and startups. Try LinkedIn, Naukri and Internshala.",
    "note": "Fresher pay varies a lot between companies. Manual testing is easier to start with, but automation skills help you grow. Some of the work can feel repetitive."
  },
  "sre": {
    "title": "Site Reliability Engineer (SRE)",
    "steps": [
      "Learn Linux, computer networking and one language such as Python or Go",
      "Learn Git, Docker, one cloud platform (AWS, Azure or Google Cloud) and monitoring basics",
      "Build a project: deploy an app, add monitoring and alerts, and practise fixing a break",
      "Start as a developer, DevOps or system admin, then move into an SRE role"
    ],
    "salary": "About ₹4.1 to 28 lakh per year across 1 to 10 years of experience. Average starting pay is about ₹4.1 lakh. Source: AmbitionBox, checked Dec 2026.",
    "skills": "Linux, networking, Python or Go scripting, Docker and Kubernetes, a cloud platform, monitoring tools like Prometheus and Grafana",
    "jobs": "Product companies, large IT firms, banks and cloud or software-as-a-service companies. Try LinkedIn, Naukri and company career pages.",
    "note": "SRE is rarely a first job. AmbitionBox lists at least 1 year of experience as the minimum, so many people start in development, DevOps or system administration. Being on call to fix problems outside office hours is common."
  },
  "annotator": {
    "title": "Data Annotator",
    "steps": [
      "Learn what data labelling is and why AI models need it",
      "Practise on free tools such as CVAT or Label Studio",
      "Build a small sample project and learn to follow labelling guidelines exactly",
      "Apply to data annotation companies and AI service firms"
    ],
    "salary": "About ₹1.1 to 4.2 lakh per year. Average starting pay is about ₹1.1 lakh. Source: AmbitionBox (927 salaries), checked Dec 2026.",
    "skills": "Attention to detail, patience, following instructions, English reading, basic computer skills, learning annotation tools",
    "jobs": "Data annotation and AI service companies such as iMerit and TELUS Digital, and large IT firms. Try LinkedIn, Naukri and company career pages.",
    "note": "Pay is on the lower side and the work can be repetitive. Many people use it as a first step towards roles like quality checker, team lead or AI data operations."
  },
  "ux": {
    "title": "UX Designer",
    "steps": [
      "Learn UX basics: user research, wireframes, usability and Figma",
      "Redesign an app you use, from research to a clickable prototype",
      "Build a portfolio with two or three case studies that show your process",
      "Apply for internships and junior UX or UI roles"
    ],
    "salary": "About ₹1 to 4.7 lakh per year for freshers (Junior UI UX Designer). Source: AmbitionBox, checked Dec 2026.",
    "skills": "Figma, user research, wireframing and prototyping, visual design basics, usability testing, clear communication",
    "jobs": "Product companies, startups, design studios and IT firms. Try LinkedIn, Naukri, Wellfound, Behance and Internshala.",
    "note": "Your portfolio matters more than your degree. Entry-level hiring is competitive, and many job posts mix UI and UX, so expect some visual design work too."
  },
  "mgd": {
    "title": "Motion Graphic Designer",
    "steps": [
      "Learn design basics: colour, layout, fonts and timing",
      "Learn After Effects, plus Illustrator or Photoshop",
      "Make short pieces: a logo animation, a title sequence and an explainer clip",
      "Build a showreel and apply for internships or freelance work"
    ],
    "salary": "About ₹1.8 to 9.8 lakh per year across 1 to 9 years of experience. Average starting pay is about ₹1.8 lakh. Source: AmbitionBox (4.3k salaries), checked Dec 2026.",
    "skills": "After Effects, Illustrator, Photoshop, video editing, storyboarding, a sense of timing and rhythm",
    "jobs": "Ad agencies, video production houses, edtech and internet companies, and IT firms. Try LinkedIn, Naukri, Behance and Internshala.",
    "note": "A good showreel matters more than a degree. Deadlines can be tight, and clients may ask for several rounds of changes."
  },
  "audio": {
    "title": "Audio Engineer",
    "steps": [
      "Learn how sound works: microphones, recording and mixing basics",
      "Learn a music production program such as Reaper, Ableton Live or Pro Tools",
      "Record, edit and mix five or six samples for your portfolio, and help out in a studio if you can",
      "Apply to studios, production houses and audio or podcast companies"
    ],
    "salary": "About ₹1.5 to 10 lakh per year. Average starting pay is about ₹1.5 lakh. Source: AmbitionBox (194 salaries), checked Dec 2026.",
    "skills": "Mixing and editing, a digital audio workstation, microphone technique, acoustics basics, careful listening, patience",
    "jobs": "Recording studios, film and TV post-production houses, podcast and audio platforms such as Pocket FM, and game studios. Try LinkedIn, Naukri and direct contact with studios.",
    "note": "Few salary reports exist, so treat the numbers as rough. Many people start as assistants and grow through a portfolio and contacts."
  },
  "bioinfo": {
    "title": "Bioinformatics Analyst",
    "steps": [
      "Learn biology basics (genes, DNA, proteins) and some statistics",
      "Learn Python or R, Linux and SQL",
      "Practise with public data from NCBI or Ensembl and tools like BLAST, and build two projects",
      "Apply for internships and junior roles, or study an MSc in bioinformatics"
    ],
    "salary": "About ₹2 to 9 lakh per year for freshers, a wide range. Source: AmbitionBox (154 salaries), checked Dec 2026.",
    "skills": "Python or R, Linux, SQL, biology basics, statistics, reading research papers",
    "jobs": "Genomics and biotech firms, pharma companies, research institutes and IT firms. Try LinkedIn, Naukri and BioTecNika.",
    "note": "Roles usually need both coding and biology knowledge, and many ask for a bioinformatics, biotech or life science degree. A master's degree can help. Jobs are fewer than in general software."
  },
  "microbio": {
    "title": "Microbiologist",
    "steps": [
      "Study microbiology (BSc or MSc) or a related life science",
      "Learn lab skills: sterile technique, culturing, staining and lab safety",
      "Learn quality rules like GMP and GLP, and do a lab internship or dissertation",
      "Apply for trainee and quality control roles, or continue to MSc, NET and PhD for research"
    ],
    "salary": "About ₹1 to 4 lakh per year for freshers. Source: AmbitionBox (about 7.2k salaries), checked Dec 2026.",
    "skills": "Aseptic technique, culturing and staining, lab safety, record keeping, GMP and GLP basics, attention to detail",
    "jobs": "Pharma and biotech firms, food and drink companies, diagnostic and testing labs, and hospitals. Try Naukri, LinkedIn and BioTecNika.",
    "note": "Starting pay is modest. A master's degree or PhD opens research roles and higher pay."
  },
  "geo": {
    "title": "Geospatial Analyst",
    "steps": [
      "Learn map basics: coordinates, map projections, layers and remote sensing",
      "Learn QGIS (free) and basic Python or SQL",
      "Make two or three projects with open data, such as a land use or flood map using ISRO's Bhuvan or free satellite images",
      "Apply for internships and junior GIS or geospatial roles"
    ],
    "salary": "About ₹1.6 to 5 lakh per year for freshers (GIS Analyst). Source: AmbitionBox (2.8k salaries), checked Dec 2026.",
    "skills": "QGIS or ArcGIS, remote sensing, map reading, Python and SQL, data cleaning, report writing",
    "jobs": "Mapping and survey firms, telecom and utility companies, environmental consultancies and IT firms. Try LinkedIn, Naukri and company career pages.",
    "note": "Many job posts use the title GIS Analyst, so search for both GIS and geospatial. Showing maps you have made helps a lot."
  },
  "instdesign": {
    "title": "Ed Tech Instructional Designer",
    "steps": [
      "Learn how people learn: learning goals and the ADDIE model",
      "Learn tools such as Canva, PowerPoint and Articulate Storyline or Rise",
      "Build two sample mini-courses with a storyboard, a short video and a quiz",
      "Apply to edtech companies and corporate training teams"
    ],
    "salary": "Freshers (Associate Instructional Designer): about ₹2.8 to 7.5 lakh per year. All experience levels: ₹3 to 14.6 lakh. Source: AmbitionBox, checked Dec 2026.",
    "skills": "Writing and storyboarding, learning design, Articulate Storyline or Rise, basic video and graphics, LMS basics, research",
    "jobs": "Edtech companies such as upGrad and Simplilearn, IT and consulting firms, and corporate training teams. Try LinkedIn, Naukri and Indeed.",
    "note": "AmbitionBox lists at least 1 year of experience as the usual minimum for this title, so a portfolio of sample courses is your best way in. Fresher pay varies a lot between companies."
  },
  "community": {
    "title": "Community Manager",
    "steps": [
      "Learn how communities work: moderation, tone and keeping people engaged",
      "Start or help run a real community on Discord, WhatsApp, Instagram or Reddit",
      "Learn basic analytics and event hosting, and keep a record of the growth you achieved",
      "Apply to startups, edtech, gaming and brand teams"
    ],
    "salary": "About ₹2.4 to 13.4 lakh per year across 1 to 10 years. Community management executives start at about ₹2.3 to 3 lakh. Source: AmbitionBox, checked Dec 2026.",
    "skills": "Writing and communication, moderation, social media tools, event hosting, basic analytics, empathy, patience",
    "jobs": "Startups, edtech, gaming, and consumer brands. Try LinkedIn, Wellfound, Naukri and Internshala.",
    "note": "In India the title 'community manager' is also used for coworking and property roles, and companies like JLL and Smartworks hire for it. Read the job description to check it is an online role."
  },
  "affiliate": {
    "title": "Affiliate Marketing",
    "steps": [
      "Learn digital marketing basics: content, SEO and social media",
      "Pick a niche and build an audience with a blog, YouTube channel or Instagram page",
      "Join affiliate programs, promote only what you would truly recommend, and disclose your links",
      "Track clicks and sales and improve, or apply for affiliate executive jobs"
    ],
    "salary": "As a job: about ₹1.1 to 4 lakh per year for freshers (Affiliate Marketing Executive). If you work for yourself, income depends on commissions and is not guaranteed. Source: AmbitionBox, checked Dec 2026.",
    "skills": "Content writing or video, SEO basics, social media, tracking clicks and sales, negotiation, honesty and trust-building",
    "jobs": "Affiliate networks, digital marketing agencies, e-commerce and fintech companies, or your own blog or channel. Try LinkedIn, Naukri and Internshala.",
    "note": "In India, ASCI guidelines say influencers must clearly disclose a material connection with a brand, and affiliate links count. Earning from your own audience takes time and is not guaranteed."
  },
  "wildlife": {
    "title": "Wildlife Biologist",
    "steps": [
      "Study a bachelor's degree in life sciences, forestry, environmental science or a related field (WII's MSc also accepts some other degrees, including computer science)",
      "Do an MSc in wildlife science, zoology or ecology. The WII MSc admits students through an entrance test",
      "Gain field experience through internships, volunteering and a dissertation with a research institute",
      "Work on research projects as a project assistant or associate, then consider a PhD"
    ],
    "salary": "About ₹3 to 5 lakh per year after an MSc, based on career-guide estimates (Careers360, Internshala). Few salary reports exist for this title, so treat it as rough. Checked Dec 2026.",
    "skills": "Field survey methods, ecology and animal behaviour, statistics, GIS basics, report writing, fitness and patience",
    "jobs": "Research institutes such as WII, SACON and NCBS, conservation NGOs, forest departments and universities. Try institute career pages and BioTecNika.",
    "note": "Jobs are few and many are short-term project posts, often with long field work in remote areas. The WII MSc has 15 seats for Indian students and a fee of about ₹6 lakh, with some full scholarships. Check wii.gov.in for the current year."
  },
  "conservation": {
    "title": "Conservation Researcher",
    "steps": [
      "Study life sciences, environmental science or a related subject",
      "Do an MSc in ecology, conservation or wildlife science, and prepare for the CSIR-UGC NET",
      "Join a research project as a project assistant or Junior Research Fellow (JRF)",
      "Build data analysis and writing skills, then continue to a PhD or move into NGO or policy work"
    ],
    "salary": "JRF fellowship under MoEFCC norms: ₹37,000 per month plus HRA (about ₹4.4 lakh per year). Senior Research Fellow: ₹42,000. Research Associate posts in ecology at ATREE were advertised at ₹40,000 to 55,000 per month. Source: IIFM, ZSI and ATREE job notices, checked Dec 2026.",
    "skills": "Research design, statistics with R or Python, GIS, field surveys, scientific writing, report and proposal writing",
    "jobs": "Research institutes such as WII, SACON, ATREE, NCBS and ZSI, universities and conservation NGOs. Try BioTecNika and institute career pages.",
    "note": "Most early posts are fixed-term projects of one to three years, so job security is limited. Fellowships such as JRF usually need a master's degree and NET."
  },
  "envconsult": {
    "title": "Environmental Consultant",
    "steps": [
      "Study environmental science, environmental engineering, chemistry or a related subject",
      "Learn the basics of environmental impact assessment (EIA), pollution laws, data analysis and report writing",
      "Intern at or join a consultancy and learn site surveys and monitoring",
      "Grow into roles like EIA coordinator or functional area expert, which are approved by QCI-NABET"
    ],
    "salary": "About ₹2.2 to 16 lakh per year across 1 to 15 years. Entry-level average is about ₹3.3 lakh. Source: AmbitionBox (325 salaries) and PayScale, checked Dec 2026.",
    "skills": "Environmental laws and EIA basics, data analysis, report writing, GIS or AutoCAD, site surveys, communication",
    "jobs": "Environmental and engineering consultancies, industries, infrastructure firms and NGOs. Try LinkedIn, Naukri and company career pages.",
    "note": "In India, the environment ministry requires EIA consultant organisations to be accredited under the QCI-NABET scheme, with approved experts who meet set qualification and experience rules. Senior roles therefore need several years of work first."
  }
};

// ---------- Show a career in the "Inside every career" section ----------
function showCareer(key) {
  const c = careers[key];
  if (!c) return;

  document.getElementById("roadmap-title").textContent = c.title + ": roadmap";

  const list = document.getElementById("roadmap-steps");
  list.innerHTML = "";
  c.steps.forEach(function (text, i) {
    const li = document.createElement("li");
    const num = document.createElement("span");
    num.textContent = i + 1;
    li.appendChild(num);
    li.appendChild(document.createTextNode(text));
    list.appendChild(li);
  });

  document.getElementById("fact-salary").textContent = c.salary;
  document.getElementById("fact-skills").textContent = c.skills;
  document.getElementById("fact-jobs").textContent = c.jobs;
  document.getElementById("fact-note").textContent = c.note;
}

// "View roadmap" links
document.querySelectorAll(".roadmap-link").forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    showCareer(link.dataset.career);
    document.getElementById("how").scrollIntoView({ behavior: "smooth" });
  });
});

// ---------- Search + category filter ----------
const cards = document.querySelectorAll(".career-card");
const pills = document.querySelectorAll(".pill");
const searchInput = document.getElementById("search-input");
const noResults = document.getElementById("no-results");
let activeFilter = "all";

function updateCards() {
  const word = searchInput.value.trim().toLowerCase();
  let shown = 0;

  cards.forEach(function (card) {
    const text = (card.textContent + " " + (card.dataset.keywords || "")).toLowerCase();
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesSearch = text.includes(word);
    const visible = matchesCategory && matchesSearch;
    card.hidden = !visible;
    if (visible) shown++;
  });

  noResults.hidden = shown > 0;
}

pills.forEach(function (pill) {
  pill.addEventListener("click", function () {
    pills.forEach(function (p) { p.classList.remove("active"); });
    pill.classList.add("active");
    activeFilter = pill.dataset.filter;
    updateCards();
  });
});

searchInput.addEventListener("input", updateCards);
document.getElementById("search-btn").addEventListener("click", updateCards);
searchInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") updateCards();
});

// Show the UX Designer roadmap when the page first loads
showCareer("ux");