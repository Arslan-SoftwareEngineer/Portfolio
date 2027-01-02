/* Brand logos live in public/logos. Skills that are practices rather than products get a drawn symbol. */
const logos = { Python: "python", "C++": "cplusplus", "C#": "csharp", "Dart (Flutter)": "flutter", JavaScript: "javascript", React: "react", "Next.js": "nextjs", "Node.js": "nodejs", "Express.js": "express", PyTorch: "pytorch", TensorFlow: "tensorflow", Pinecone: "pinecone", Groq: "groq", "Git/GitHub": "github", Docker: "docker", Linux: "linux", n8n: "n8n", Streamlit: "streamlit", MongoDB: "mongodb", MySQL: "mysql", Oracle: "oracle",
  Flutter: "flutter", Dart: "dart", Firebase: "firebase", "TensorFlow Lite": "tensorflow", "Whisper STT": "openai", FastAPI: "fastapi", LangChain: "langchain", Pandas: "pandas", Flask: "flask", "Groq API": "groq", Vercel: "vercel", OpenCV: "opencv", "Socket.io": "socketio", JWT: "jwt" };
const drawn = {
  "XLM-RoBERTa": <><path d="M3 6h9M7.500 3.500V6M10.500 6c-1 4-3.500 6.500-7 8M5 9c1.500 2.500 3.500 4 6 5" /><path d="M12 21l4.500-11L21 21M13.500 17.500h6" className="hot" /></>,
  XGBoost: <><path d="M12 7v3.500M12 10.500H6V14M12 10.500h6V14" /><circle cx="12" cy="4.800" r="2.300" className="fillh" /><circle cx="6" cy="16.300" r="2.300" /><path d="M15.500 14h5v5h-5z" className="hot" /></>,
  "Edge-TTS": <><path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" className="fillh" /><path d="M15.500 9a4.500 4.500 0 0 1 0 6M18.500 6.500a8.500 8.500 0 0 1 0 11" /></>,
  "Hugging Face": <><circle cx="12" cy="11" r="8" /><path d="M8.500 12.500c1 2.500 6 2.500 7 0z" className="fillh" /><path d="M9 8.500v.1M15 8.500v.1" /><path d="M4.500 16.500c1 3 3.500 4 5.500 4M19.500 16.500c-1 3-3.500 4-5.500 4" className="hot" /></>,
  NumPy: <><path d="M12 2.500l8 4.500v10l-8 4.500-8-4.500V7z" /><path d="M4 7l8 4.500L20 7M12 11.500v10" /><path d="M8 4.800l8 4.500v10" className="hot" /></>,
  NetworkX: <><path d="M6 6l12 3M6 6l4 12M18 9l-8 9" /><circle cx="6" cy="6" r="2.600" className="fillh" /><circle cx="18" cy="9" r="2.600" /><circle cx="10" cy="18" r="2.600" /></>,
  "REST API": <><path d="M8 4.500C5 4.500 6.500 11 3.500 12 6.500 13 5 19.500 8 19.500M16 4.500c3 0 1.500 6.500 4.500 7.500-3 1-1.500 7.500-4.500 7.500" /><path d="M9 12h.1M12 12h.1M15 12h.1" className="hot" /></>,
  "GPS API": <><path d="M12 21.500s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z" /><circle cx="12" cy="9.500" r="2.500" className="fillh" /></>,
  LLMs: <><path d="M20 12.500a7.500 6.500 0 0 1-11 5.700L4 20l1.300-4A6.500 6.500 0 0 1 11 6" /><path d="M17 2.500l1.100 2.900L21 6.500l-2.900 1.100L17 10.500l-1.100-2.900L13 6.500l2.900-1.100z" className="fillh" /><path d="M9 12.500h.1M12.500 12.500h.1" /></>,
  "RAG pipelines": <><path d="M12 21H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v2M8 9h4M8 13h2" /><circle cx="15.500" cy="15.500" r="3.500" /><path d="M18.200 18.200L21 21" className="hot" /></>,
  "Prompt engineering": <><rect x="2.500" y="4" width="19" height="16" rx="3" /><path d="M7 9.500l3 2.500-3 2.500" className="hot" /><path d="M12.500 15H17" /></>,
  "Requirements engineering": <><rect x="4.500" y="4" width="15" height="17" rx="2.500" /><path d="M9 2.500h6v3.500H9z" className="fillh" /><path d="M8 11l1.200 1.200L11.500 10M14 11h2M8 16l1.200 1.200 2.300-2.200M14 16h2" /></>,
  "Architecture & design": <><rect x="9" y="2.500" width="6" height="5" rx="1.200" className="fillh" /><rect x="2.500" y="16.500" width="6" height="5" rx="1.200" /><rect x="15.500" y="16.500" width="6" height="5" rx="1.200" /><path d="M12 7.500V12M5.500 16.500V12h13v4.500" /></>,
  "Quality engineering": <><path d="M12 2.500l8 3v6c0 5-3.400 8.300-8 10-4.600-1.700-8-5-8-10v-6z" /><path d="M8.500 12l2.500 2.500 4.500-5" className="hot" /></>,
  "Project management": <><rect x="2.500" y="3.500" width="19" height="17" rx="2.500" /><path d="M8.800 3.500v17M15.200 3.500v17" /><path d="M5 7.500h1.500M5 11h1.500M11.200 7.500h1.600M17.600 7.500h1.500M17.600 11h1.500M17.600 14.500h1.500" className="hot" /></>,
  HCI: <><path d="M12 17H5a2.500 2.500 0 0 1-2.500-2.500v-9A2.500 2.500 0 0 1 5 3h14a2.500 2.500 0 0 1 2.500 2.500V10M7 21h5" /><path d="M12.500 10l8.500 4-3.800 1.200L16 19z" className="fillh" /></>,
  "Creative problem solving": <><path d="M9 17.500c0-2.500-3-3.500-3-8a6 6 0 0 1 12 0c0 4.500-3 5.500-3 8z" /><path d="M10 21h4" /><path d="M12 13V9.500M10.300 9l1.700 1.500L13.700 9" className="hot" /></>,
  "Team collaboration": <><circle cx="8" cy="8" r="3.300" /><circle cx="17" cy="9.500" r="2.500" className="fillh" /><path d="M2 20c0-4 2.500-6 6-6s6 2 6 6M16 15c3.500-.500 6 1.500 6 5" /></>,
  "Adaptability & self-learning": <><path d="M12 7c-2-2-5-2.500-9-2.500V18c4 0 7 .500 9 2.500 2-2 5-2.500 9-2.500V4.500c-4 0-7 .500-9 2.500zM12 7v13.500" /><path d="M6 9l3 .7M15 9.700l3-.7" className="hot" /></>,
  "Systems thinking & workflow optimization": <><path d="M20 12a8 8 0 0 1-14 5.300M4 12A8 8 0 0 1 18 6.700" /><path d="M18.500 2.500v4.500H14M5.500 21.500V17H10" /><circle cx="12" cy="12" r="2.200" className="fillh" /></>
};
export default function SkillIcon({ name }) {
  return (
    <span className="sic" aria-hidden="true">
      {logos[name] ? <img src={`/logos/${logos[name]}.svg`} alt="" width="36" height="36" loading="lazy" decoding="async" /> : <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.900" strokeLinecap="round" strokeLinejoin="round">{drawn[name] || <circle cx="12" cy="12" r="7" />}</svg>}
    </span>
  );
}
/* What each one is, shown in the side panel. */
export const about = {
  Python: "General-purpose language, and the main one for AI and data work.", "C++": "Compiled language for fast, low-level software.", "C#": "Microsoft's object-oriented language for the .NET platform.", "Dart (Flutter)": "Google's language and toolkit for building mobile apps from one codebase.", JavaScript: "The language of the web, in the browser and on the server.", React: "Library for building interfaces out of components.", "Next.js": "React framework with routing and server rendering.", "Node.js": "Runs JavaScript on the server.", "Express.js": "Minimal web framework for Node.js APIs.",
  PyTorch: "Deep learning framework for building and training models.", TensorFlow: "Google's machine learning framework, from training to mobile.", LLMs: "Large language models that read and write text.", "RAG pipelines": "Looks up relevant documents first, so a model answers from real sources.", Pinecone: "Vector database for searching by meaning.", Groq: "Very fast hosted inference for language models.", "Prompt engineering": "Writing and testing instructions so a model answers reliably.",
  "Git/GitHub": "Version control, and the place to share and review code.", Docker: "Packages an app with everything it needs to run anywhere.", Linux: "Open-source operating system behind most servers.", n8n: "Workflow automation that connects apps and agents.", Streamlit: "Turns Python scripts into interactive web apps.",
  MongoDB: "Database that stores flexible, JSON-like documents.", MySQL: "Popular open-source relational database.", Oracle: "Relational database used across large organizations.",
  "Requirements engineering": "Working out what a system must do before building it.", "Architecture & design": "Deciding how the parts of a system fit together.", "Quality engineering": "Building testing and reliability in from the start.", "Project management": "Planning the work, the people and the deadlines.", HCI: "Human-computer interaction: designing around how people think and act."
};
