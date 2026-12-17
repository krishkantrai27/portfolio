import LOGOS from "@assets/Logos"
import SCREENSHOTS from "@assets/Shots"
import MOCKUPS from "@assets/Mockup"
import SKILLS from "@/assets/skills";
import SKILL_STACK from "@/constants/skillStack";
import { buildTechStack } from "@/utils/commonUtils";

//#region Types
/**
 * Projects List Type Definition
 * This interface defines the structure and types of properties for each project in the projects list.
 * It ensures consistency and type safety when working with project data throughout the application.
 * Each project includes details such as name, description, technologies used, features, and links.
 */
export interface IProject {
    isHidden: boolean;

    name: string;
    shortDescription: string;
    description: string;

    logoImage: ImageMetadata;
    previewImage: ImageMetadata;
    deviceMockupImage: ImageMetadata;

    theme: string;
    status: "completed" | "development";

    liveUrl: string;
    sourceUrl: string;

    demoCredentials?: {
        email: string;
        password: string;
    };

    technologies: {
        title: string;
        description: string;
        icon: ImageMetadata;
    }[];

    features: {
        title: string;
        description: string;
    }[];

    logoSize: number;

    versions: {
        title: string;
        version: string;
        url: string;
    }[];
}

/**
 * Technology Stack Type Definition
 * This interface defines the structure and types of properties for each technology in the tech stack.
 */
export interface ITechStack {
    title: string;
    description: string;
    icon: ImageMetadata;
}
//#endregion


//#region Tech Stack
export const TECH_STACK = {
    // Programming Languages
    ...buildTechStack(SKILL_STACK.ProgrammingLanguagesStack),

    // Web & Frontend
    ...buildTechStack(SKILL_STACK.FrontendStack),

    // Backend
    ...buildTechStack(SKILL_STACK.BackendStack),

    // Databases
    ...buildTechStack(SKILL_STACK.DatabaseStack),

    // AI & GenAI
    ...buildTechStack(SKILL_STACK.AIStack),

    // DevOps & Tools
    ...buildTechStack(SKILL_STACK.DevOpsStack),

    // Libraries
    ...buildTechStack(SKILL_STACK.LibrariesStack),

    // Additional Skills
    ...buildTechStack(SKILL_STACK.AdditionalSkillsStack),

    // Project-specific Technologies
    GeminiAI: {
        title: "Gemini 1.5 Flash",
        description: "Google's multimodal AI model used for automated before-and-after completion evidence verification.",
        icon: SKILLS.GeminiIcon,
    },
    Leaflet: {
        title: "Leaflet",
        description: "Lightweight open-source JavaScript library for interactive, mobile-friendly maps and geo-discovery.",
        icon: SKILLS.LeafletIcon,
    },
};
//#endregion


//#region COMMON_FEATURES
export const COMMON_FEATURES = {
    RESPONSIVE: {
        title: "Responsive Design",
        description: "Adaptive layout engineered for high visual fidelity and usability across mobile, tablet, and desktop viewports."
    },
    SECURE_AUTH: {
        title: "Secure Authentication",
        description: "Role-based access control and token-based authentication designed to protect sensitive routes and endpoints."
    },
    REST_API: {
        title: "RESTful API Integration",
        description: "Structured REST API endpoints delivering efficient CRUD operations, error handling, and validated data contracts."
    },
    PERFORMANCE: {
        title: "Performance & Scalability",
        description: "Optimized database queries, clean architectural design, and minimal latency for production workloads."
    },
};
//#endregion


export const PROJECTS_LIST: IProject[] = [
    {
        isHidden: false,
        name: "StackForge",
        shortDescription: "Zero-dependency vector database in Java with HNSW, KD-Tree and Brute-Force search, plus a local Ollama RAG pipeline.",
        description: "A zero-dependency vector database built from scratch in Java 17+ featuring side-by-side HNSW graph search, KD-Tree indexing, and Brute-Force search across Cosine, Euclidean, and Manhattan metrics. Integrated with a local RAG pipeline via Ollama (nomic-embed-text and llama3.2) for document ingestion, top-k context retrieval, and document-grounded answers. Includes a REST API for vector operations and search benchmarking alongside an interactive Web UI with live PCA vector projections.",
        logoImage: LOGOS.StackForgeLogo,
        previewImage: SCREENSHOTS.StackForgeShots,
        deviceMockupImage: MOCKUPS.ClimateMockup,
        theme: "amber",
        status: "completed",
        liveUrl: "https://github.com/krishkantrai27/StackForge",
        sourceUrl: "https://github.com/krishkantrai27/StackForge",
        technologies: [
            TECH_STACK.Java,
            TECH_STACK.Ollama,
            TECH_STACK.RAG,
            TECH_STACK.VectorDatabases,
            TECH_STACK.VectorEmbeddings,
            TECH_STACK.RESTAPIs,
            TECH_STACK.Maven,
            TECH_STACK.Git,
            TECH_STACK.GitHub,
        ],
        features: [
            {
                title: "Custom Vector Search Engine",
                description: "HNSW, KD-Tree, and Brute-Force algorithms with Cosine, Euclidean, and Manhattan metrics."
            },
            {
                title: "Local RAG Pipeline",
                description: "Ollama integration with nomic-embed-text and llama3.2 for top-k context retrieval and document-grounded answers."
            },
            {
                title: "Live PCA Visualization",
                description: "Interactive 2D vector visualization with live search benchmarking across graph and tree index structures."
            },
            COMMON_FEATURES.REST_API,
            COMMON_FEATURES.PERFORMANCE,
        ],
        logoSize: 90,
        versions: [],
    },
    {
        isHidden: false,
        name: "ProbeLink",
        shortDescription: "ISP Network Infrastructure Planning & Site Survey Tool for MDUs, commercial buildings, and campuses.",
        description: "An ISP Network Infrastructure Planning and Site Survey platform engineered during Infosys Virtual Internship 6.0. Organizes sites into hierarchical properties, buildings, floors, and spaces with an interactive canvas for floor plans and polygon geometry. Enables field engineers to log equipment, record cable routes, complete dynamic checklists, and generate RF heatmaps with automated one-click PDF reports.",
        logoImage: LOGOS.ProbeLinkLogo,
        previewImage: SCREENSHOTS.ProbeLinkShots,
        deviceMockupImage: MOCKUPS.ClimateMockup,
        theme: "cyan",
        status: "completed",
        liveUrl: "https://github.com/krishkantrai27/ProbeLink",
        sourceUrl: "https://github.com/krishkantrai27/ProbeLink",
        technologies: [
            TECH_STACK.Java,
            TECH_STACK.SpringBoot,
            TECH_STACK.Reactjs,
            TECH_STACK.SpringSecurity,
            TECH_STACK.JWTAuthentication,
            TECH_STACK.RESTAPIs,
            TECH_STACK.MySQL,
            TECH_STACK.MapLibreGL,
            TECH_STACK.iText7,
            TECH_STACK.Java2D,
            TECH_STACK.ApacheCommonsCSV,
            TECH_STACK.Docker,
            TECH_STACK.Maven,
        ],
        features: [
            {
                title: "Hierarchical Property Management",
                description: "Structured organization of campuses, MDUs, and commercial spaces into Properties → Buildings → Floors → Spaces."
            },
            {
                title: "Interactive Canvas & RF Heatmaps",
                description: "Interactive floor plan canvas to draw space polygons, track cable routes, and render RF signal coverage."
            },
            {
                title: "Automated PDF Reporting",
                description: "One-click generation of professional site survey reports with floor plans, equipment inventory, and checklists via iText 7."
            },
            COMMON_FEATURES.SECURE_AUTH,
            COMMON_FEATURES.REST_API,
            COMMON_FEATURES.PERFORMANCE,
        ],
        logoSize: 90,
        versions: [],
    },
    {
        isHidden: false,
        name: "FarmXchange",
        shortDescription: "Blockchain-powered agricultural supply chain platform connecting farmers directly with buyers.",
        description: "A transparent agricultural supply chain and marketplace application designed to eliminate intermediaries. Features multi-role access for Farmers, Distributors, Retailers, Consumers, and Admins, allowing direct crop listing, bidding, real-time wallet transactions, and immutable traceability from farm to delivery.",
        logoImage: LOGOS.FarmXchangeLogo,
        previewImage: SCREENSHOTS.FarmXchangeShots,
        deviceMockupImage: MOCKUPS.DaysbeyondMockup,
        theme: "emerald",
        status: "completed",
        liveUrl: "https://github.com/krishkantrai27/FarmXchange",
        sourceUrl: "https://github.com/krishkantrai27/FarmXchange",
        technologies: [
            TECH_STACK.Java,
            TECH_STACK.SpringBoot,
            TECH_STACK.Reactjs,
            TECH_STACK.SpringSecurity,
            TECH_STACK.JWTAuthentication,
            TECH_STACK.RESTAPIs,
            TECH_STACK.MySQL,
            TECH_STACK.TailwindCSS,
            TECH_STACK.Docker,
            TECH_STACK.Postman,
        ],
        features: [
            {
                title: "Direct Farmer-to-Buyer Marketplace",
                description: "Empowers verified farmers to list crops directly, set pricing per kg, and connect with retailers without middlemen."
            },
            {
                title: "Multi-Role Access & Verification Queue",
                description: "4-tier user roles with admin verification queue for farmer credentials, fraud prevention, and account moderation."
            },
            {
                title: "Real-time Order & Logistics Tracking",
                description: "Automated price calculation, digital wallet deduction, and end-to-end delivery tracking with transaction logs."
            },
            COMMON_FEATURES.SECURE_AUTH,
            COMMON_FEATURES.REST_API,
            COMMON_FEATURES.PERFORMANCE,
        ],
        logoSize: 90,
        versions: [],
    },
    {
        isHidden: false,
        name: "Blog Application",
        shortDescription: "Modern full-stack blogging platform with JWT authentication, rich media posts, and interactive comments.",
        description: "A modern, full-stack blogging platform that delivers a premium dark-theme reading and writing experience. Built with a robust Spring Boot backend and blazing-fast React frontend, featuring JWT authentication, rich media post authoring, categorical organization, real-time comments, and author performance analytics.",
        logoImage: LOGOS.BloggyLogo,
        previewImage: SCREENSHOTS.BloggyShots,
        deviceMockupImage: MOCKUPS.YoatubeMockup,
        theme: "violet",
        status: "completed",
        liveUrl: "https://github.com/krishkantrai27/blog-application",
        sourceUrl: "https://github.com/krishkantrai27/blog-application",
        technologies: [
            TECH_STACK.Java,
            TECH_STACK.SpringBoot,
            TECH_STACK.Reactjs,
            TECH_STACK.SpringSecurity,
            TECH_STACK.JWTAuthentication,
            TECH_STACK.RESTAPIs,
            TECH_STACK.MySQL,
            TECH_STACK.TailwindCSS,
            TECH_STACK.Vite,
            TECH_STACK.Maven,
        ],
        features: [
            {
                title: "Full Content Management (CRUD)",
                description: "Seamless authoring, editing, and categorizing of rich articles with custom image upload support."
            },
            {
                title: "JWT-Protected Author Workflows",
                description: "Secure stateless authentication ensuring only authorized users can publish, modify posts, and moderate comments."
            },
            {
                title: "Interactive Community Engagement",
                description: "Engaging comment feeds, like systems, and author analytics dashboards to track reader reach."
            },
            COMMON_FEATURES.SECURE_AUTH,
            COMMON_FEATURES.REST_API,
            COMMON_FEATURES.PERFORMANCE,
        ],
        logoSize: 90,
        versions: [],
    },
    {
        isHidden: false,
        name: "CivicFix",
        shortDescription: "Full-stack urban issue management platform with role-based workflows, Leaflet maps, and Gemini AI verification.",
        description: "A full-stack civic complaint management platform connecting citizens, municipal officers, and field workers through a transparent issue-reporting and resolution workflow. Citizens submit local infrastructure complaints with GPS coordinates and photographs, discover nearby issues, and upvote priorities. Officers manage assignments and overrides via interactive Leaflet maps, while field workers upload completion evidence validated by GPS proximity (<100m) and Google Gemini 1.5 Flash before-and-after AI verification.",
        logoImage: LOGOS.CivicFixLogo,
        previewImage: SCREENSHOTS.CivicFixShots,
        deviceMockupImage: MOCKUPS.ClimateMockup,
        theme: "emerald",
        status: "completed",
        liveUrl: "https://github.com/krishkantrai27/Civic",
        sourceUrl: "https://github.com/krishkantrai27/Civic",
        technologies: [
            TECH_STACK.Java,
            TECH_STACK.SpringBoot,
            TECH_STACK.Reactjs,
            TECH_STACK.SpringSecurity,
            TECH_STACK.JWTAuthentication,
            TECH_STACK.RESTAPIs,
            TECH_STACK.MySQL,
            TECH_STACK.GeminiAI,
            TECH_STACK.Leaflet,
            TECH_STACK.Vite,
            TECH_STACK.Maven,
        ],
        features: [
            {
                title: "Role-Based Civic Workflows",
                description: "Dedicated dashboards and access controls for Citizens, Officers, and Field Workers powered by Spring Security and JWT."
            },
            {
                title: "AI-Assisted Evidence Verification",
                description: "Compares citizen before-photos and worker after-photos using Google Gemini 1.5 Flash alongside <100m GPS proximity checks."
            },
            {
                title: "Interactive Maps & Geo-Discovery",
                description: "Leaflet-powered complaint maps with radius-based nearby issue discovery, citizen upvoting, and officer assignment tracking."
            },
            COMMON_FEATURES.SECURE_AUTH,
            COMMON_FEATURES.REST_API,
            COMMON_FEATURES.PERFORMANCE,
        ],
        logoSize: 90,
        versions: [],
    },
];

export default PROJECTS_LIST;