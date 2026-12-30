export type Course = {
  /** Matches the course ids the backend and admin team use. */
  id: string;
  title: string;
  short: string;
  level: string;
  description: string;
  project: string;
  tools: string[];
};

export const COURSE_PRICE = 499;
export const PASS_PRICE = 699;
export const PASS_SIZE = 5;

export const COURSES: Course[] = [
  {
    id: "python",
    title: "Python for Developers and AI",
    short: "Python",
    level: "Beginner to advanced",
    description: "From syntax basics to full scripts, data workflows and backend utilities.",
    project: "A REST API with an automated data processing pipeline",
    tools: ["Python 3.12", "OOP", "FastAPI or Flask", "Virtualenv", "Git"],
  },
  {
    id: "c",
    title: "C Systems Programming",
    short: "C",
    level: "All levels",
    description: "Memory, pointers, hardware architecture, the standard library and efficient algorithms.",
    project: "A dynamic memory allocator and a command-line file manager",
    tools: ["ANSI C", "GCC and Clang", "Valgrind", "Makefile"],
  },
  {
    id: "cpp",
    title: "C++ Object-Oriented Programming and DSA",
    short: "C++",
    level: "Intermediate",
    description: "Modern C++, the Standard Template Library, design patterns and problem solving.",
    project: "A trading order book simulator or a cache engine",
    tools: ["C++17 and C++20", "STL", "Templates", "CMake"],
  },
  {
    id: "ml",
    title: "Machine Learning from Scratch",
    short: "Machine learning",
    level: "Intermediate",
    description: "Regression, classification, clustering, model evaluation and deployment.",
    project: "A web app that forecasts ride demand and predicts fares",
    tools: ["Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Streamlit"],
  },
  {
    id: "genai",
    title: "Generative AI and LLM Engineering",
    short: "Generative AI",
    level: "Intermediate to advanced",
    description: "Large language models, embeddings, vector databases, RAG pipelines and AI agents.",
    project: "A documentation assistant that answers from your own files",
    tools: ["LLM APIs", "LangChain", "ChromaDB or Pinecone", "RAG", "Python"],
  },
  {
    id: "iot",
    title: "Internet of Things and Embedded Engineering",
    short: "IoT",
    level: "Beginner to intermediate",
    description: "Connect microcontrollers and sensors to the cloud and show the readings live.",
    project: "A fleet or environment monitoring dashboard",
    tools: ["ESP32 and Arduino", "MQTT", "Node-RED", "C and C++"],
  },
  {
    id: "prompt_eng",
    title: "Advanced Prompt Engineering and Agent Design",
    short: "Prompt engineering",
    level: "All levels",
    description: "Few-shot prompting, system instructions, evaluation and multi-agent workflows.",
    project: "An AI agent that reviews code and summarises pull requests",
    tools: ["Prompt chaining", "Evaluation frameworks", "DSPy", "APIs"],
  },
];

export const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Five courses cost the pass price; fewer are charged one by one. */
export function priceFor(count: number) {
  return count >= PASS_SIZE ? PASS_PRICE : count * COURSE_PRICE;
}
