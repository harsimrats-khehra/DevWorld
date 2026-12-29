export const profile = {
  name: 'Harsimrat Singh Khehra',
  role: 'B.Tech CSE Student · Aspiring Java Backend Developer',
  education: 'B.Tech Computer Science & Engineering · IKGPTU',
  location: 'India',
  intro: 'I am a Computer Science undergraduate at IKGPTU who enjoys turning ideas into working software. I am strengthening my Java and backend engineering foundations while building projects across AI, web development, Android security and developer tooling.',
  github: 'https://github.com/harsimrats-khehra',
  email: 'khehraharsimrat@gmail.com',
  linkedin: 'https://www.linkedin.com/in/harsimrat-singh-khehra-6313a1424/',
};

export const projects = [
  { name:'Hydra-Git', type:'Developer tooling · AI agents · Python', description:'An offline developer-agent framework that uses isolated Git worktrees and local language models to propose, test and validate code repairs without disturbing the active workspace.', tags:['Python','Gradio','Ollama','Git Worktrees'], url:'https://github.com/harsimrats-khehra/hydra-git-skill', status:'Public repository' },
  { name:'Crop AI', type:'AI · Computer Vision · Agriculture', description:'A two-stage crop intelligence pipeline: five-class crop classification followed by Guava quality grading. The repository reports 91.76% crop classification test accuracy and 78.27% Guava quality test accuracy.', tags:['Python','TensorFlow','EfficientNetB0','Computer Vision'], url:'https://github.com/harsimrats-khehra/Crop-AI', status:'Public repository' },
  { name:'Clean & Earn', type:'AI · Computer Vision · YOLO11m', description:'A computer-vision project using a YOLO11m model trained to recognise 44 classes.', tags:['Python','YOLO11m','Object Detection','44 Classes'], url:null, status:'Project' },
  { name:'SecureHTTPScope', type:'Cybersecurity · Network analysis', description:'A PCAP/PCAPNG analysis project that extracts TLS, DNS and connection metadata, applies security rules and performs local anomaly detection. It is the technical foundation for the Android-first DivyaDrishti direction.', tags:['Python','TShark','TLS','Scikit-learn'], url:'https://github.com/harsimrats-khehra/SecureHTTPScope_0.1', status:'Public repository' },
  { name:'DivyaDrishti', type:'Android · Mobile security · AI', description:'An Android-first mobile security app focused on user-approved VPN metadata monitoring, PCAP analysis and understandable AI-assisted security explanations, building on the SecureHTTPScope foundation.', tags:['Android','Kotlin','FastAPI','PCAP'], url:null, status:'In development' },
  { name:'OwlTravels', type:'Web application · React · Firebase', description:'A travel application built with React and Firebase, including Google sign-in. Developed in the Smart India Hackathon problem space (SIH ID 26204).', tags:['React','Firebase','Google Sign-In'], url:'https://github.com/harsimrats-khehra/Owl-Travels', status:'Public repository' },
  { name:'DevWorld', type:'Portfolio · Pixel-art game · React', description:'An interactive portfolio set in an original pixel-art RPG world, with scroll-driven exploration and direct landmark navigation.', tags:['React','Canvas 2D','JavaScript','CSS'], url:'https://github.com/harsimrats-khehra/DevWorld', status:'In development' },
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
  {project:'Jenkins · jenkinsci/jenkins',name:'Prevent NullPointerException in FilePath.MoveAllChildrenTo when listFiles returns null',status:'MERGED',description:'Added a null guard around listFiles() in MoveAllChildrenTo and report an IOException instead of allowing an unhandled NullPointerException. Also removed the related SpotBugs exclusion.',details:'PR #28236 · Merged 28 Dec 2026 · Part of JENKINS-36720.',url:'https://github.com/jenkinsci/jenkins/pull/28236'},
  {project:'AI-on-Demand · AIOD-rest-api',name:'Fix Zenodo identifier validation with trailing newlines',status:'OPEN · AWAITING REVIEW',description:'Hardened Zenodo repository and file identifier validation by using strict string boundaries, preventing a final newline from slipping past the regex. Added regression tests for both identifier formats.',details:'PR #782 · 2 regression cases · 25 targeted tests passed locally · awaiting maintainer review.',url:'https://github.com/aiondemand/AIOD-rest-api/pull/782'},
  {project:'Jenkins · jenkinsci/jenkins',name:'Clean up code by removing unnecessary symbols and fixing typos',status:'CLOSED · NOT MERGED',description:'A code-cleanup and typo-fix contribution submitted to the Jenkins project. The pull request was closed without being merged.',details:'PR #28030 · Closed.',url:'https://github.com/jenkinsci/jenkins/pull/28030'},
  {project:'Crop AI · prabhtheone/Crop-AI',name:'Fix formatting in README for quality grading section',status:'MERGED',description:'Improved README formatting for the quality-grading options to make the section clearer.',details:'PR #3 · Merged 17 Sep 2026.',url:'https://github.com/prabhtheone/Crop-AI/pull/3'},
  {project:'OwlTravels · harsimrats-khehra/owltravels',name:'Update README with new description',status:'MERGED',description:'Updated the project README with a clearer repository description.',details:'PR #1 · Merged 17 Sep 2026.',url:'https://github.com/harsimrats-khehra/owltravels/pull/1'},
];

export const devLog = [
  {date:'NOW',category:'PROJECTS',title:'Rebuilding DevWorld from the reference',detail:'Replacing the previous 3D island with a 2D pixel-art side-scrolling experience and matching portfolio pages.'},
  {date:'OPEN SOURCE',category:'OPEN SOURCE',title:'AIOD REST API contribution',detail:'Submitted a Zenodo identifier validation fix with regression tests; the pull request is open for maintainer review.'},
  {date:'PROJECT',category:'PROJECTS',title:'Hydra-Git',detail:'Exploring safe, isolated Git worktree workflows and local AI-assisted code validation.'},
  {date:'PROJECT',category:'PROJECTS',title:'Crop AI',detail:'Built a two-stage EfficientNetB0 pipeline for crop classification and Guava quality grading.'},
  {date:'LEARNING',category:'LEARNING',title:'Java backend foundations',detail:'Deepening Java fundamentals, multithreading and the path toward Spring Boot.'},
];
