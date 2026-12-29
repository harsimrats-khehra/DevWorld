export const profile = {
  name: 'Harsimrat Singh Khehra',
  role: 'B.Tech CSE Student · Aspiring Java Backend Developer',
  education: 'B.Tech Computer Science & Engineering · IKGPTU',
  location: 'Punjab, India',
  intro: 'I am a Computer Science undergraduate at IKGPTU who enjoys turning ideas into working software. I am strengthening my Java and backend engineering foundations while building projects across AI, web development, Android security and developer tooling.',
  github: 'https://github.com/harsimrats-khehra',
  email: 'khehraharsimrat@gmail.com',
  linkedin: 'https://www.linkedin.com/in/harsimrat-singh-khehra-6313a1424/',
};

export const projects = [
  { name:'Hydra-Git', type:'Developer tooling · AI agents · Python', description:'An offline developer-agent framework that uses isolated Git worktrees and local language models to propose, test and validate code repairs without disturbing the active workspace.', tags:['Python','Gradio','Ollama','Git Worktrees'], url:'https://github.com/harsimrats-khehra/hydra-git-skill', status:'Public repository' },
  { name:'Crop AI', type:'AI · Computer Vision · Agriculture', description:'A two-stage crop intelligence pipeline: five-class crop classification followed by Guava quality grading. The repository reports 91.76% crop classification test accuracy and 78.27% Guava quality test accuracy.', tags:['Python','TensorFlow','EfficientNetB0','Computer Vision'], url:'https://github.com/harsimrats-khehra/Crop-AI', status:'Public repository' },
  { name:'SecureHTTPScope', type:'Cybersecurity · Network analysis', description:'A PCAP/PCAPNG analysis project that extracts TLS, DNS and connection metadata, applies security rules and performs local anomaly detection. Android-first DivyaDrishti work builds on this foundation.', tags:['Python','TShark','TLS','Scikit-learn'], url:'https://github.com/harsimrats-khehra/SecureHTTPScope_0.1', status:'Public repository' },
  { name:'OwlTravels', type:'Web application · React', description:'A travel application project built with React and Firebase, including Google sign-in.', tags:['React','Firebase','JavaScript'], url:'https://github.com/harsimrats-khehra/Owl-Travels', status:'Public repository' },
  { name:'DivyaDrishti', type:'Android · Mobile security · AI', description:'An Android-first mobile security project focused on user-approved VPN metadata monitoring, PCAP analysis and understandable AI-assisted security explanations.', tags:['Android','Kotlin','FastAPI','PCAP'], url:null, status:'In development' },
  { name:'DevWorld', type:'Portfolio · Pixel-art game · React', description:'An interactive portfolio inspired by a 2D pixel-art game world, connecting a side-scrolling quest with project and profile pages.', tags:['React','Canvas 2D','JavaScript','CSS'], url:'https://github.com/harsimrats-khehra/DevWorld', status:'Rebuilding' },
];

export const skills = [
  {name:'Java',group:'Core programming'},{name:'Python',group:'Programming'},{name:'JavaScript',group:'Web development'},
  {name:'C',group:'Programming foundations'},{name:'React',group:'Frontend'},{name:'Spring Boot',group:'Backend · Learning'},
  {name:'Git & GitHub',group:'Collaboration'},{name:'REST APIs',group:'Backend'},{name:'Firebase',group:'Application services'},
  {name:'Jenkins',group:'CI/CD · Learning'},{name:'TensorFlow',group:'Machine learning'},{name:'Kotlin',group:'Android · Learning'},
];

export const milestones = [
  {title:'Selected in the Smart India Hackathon internal round',detail:'Selected through the internal round of Smart India Hackathon.'},
  {title:'Started contributing to open source',detail:'Submitted a focused validation fix and regression tests to the AI-on-Demand REST API project; the pull request is currently open and awaiting maintainer review.'},
  {title:'Built and published independent projects',detail:'Made projects public across AI, developer tooling, cybersecurity and web application development.'},
  {title:'Started the computer science journey',detail:'B.Tech in Computer Science & Engineering at IKGPTU, building foundations in Java and backend engineering.'},
];

export const openSource = [
  {project:'AI-on-Demand · AIOD-rest-api',name:'Fix Zenodo identifier validation with trailing newlines',status:'OPEN · NOT YET MERGED',description:'Tightened identifier validation by replacing regex anchors with strict string boundaries and added regression tests for trailing newline characters in both identifier formats.',details:'PR #782 · 2 files changed · 2 regression cases · 25 targeted tests passed locally · awaiting maintainer review.',url:'https://github.com/aiondemand/AIOD-rest-api/pull/782'},
];

export const devLog = [
  {date:'NOW',category:'PROJECTS',title:'Rebuilding DevWorld from the reference',detail:'Replacing the previous 3D island with a 2D pixel-art side-scrolling experience and matching portfolio pages.'},
  {date:'OPEN SOURCE',category:'OPEN SOURCE',title:'AIOD REST API contribution',detail:'Submitted a Zenodo identifier validation fix with regression tests; the pull request is open for maintainer review.'},
  {date:'PROJECT',category:'PROJECTS',title:'Hydra-Git',detail:'Exploring safe, isolated Git worktree workflows and local AI-assisted code validation.'},
  {date:'PROJECT',category:'PROJECTS',title:'Crop AI',detail:'Built a two-stage EfficientNetB0 pipeline for crop classification and Guava quality grading.'},
  {date:'LEARNING',category:'LEARNING',title:'Java backend foundations',detail:'Deepening Java fundamentals, multithreading and the path toward Spring Boot.'},
];
