export interface Project {
  id: string;
  title: string;
  category: 'Data Engineering' | 'Data Analytics' | 'Machine Learning' | 'Backend / API';
  problem: string;
  architecture: string;
  impact: string;
  tags: string[];
  githubUrl: string;
  demoUrl?: string;
}

export const PROFILE = {
  name: "Elian Benjamin Acuña",
  role: "Data Engineer & Data Analyst",
  location: "Buenos Aires, Argentina",
  bio: "Especializado en construir pipelines de datos escalables, modelado analítico y soluciones backend. Transformo datos crudos en arquitectura confiable y visualizaciones accionables para la toma de decisiones.",
  email: "elianacuna98@gmail.com",
  github: "https://github.com/Deymows",
  linkedin: "https://www.linkedin.com/in/elian-acuna/",
  cvUrl: "./assets/CV_Elian_Acuna.pdf"
};

export const SKILLS = [
  {
    category: "Data Engineering & Big Data",
    items: ["Apache Spark", "PySpark", "AWS Glue", "AWS IAM / KMS", "ETL / ELT Pipelines", "Data Modeling"]
  },
  {
    category: "Lenguajes & Bases de Datos",
    items: ["Python", "SQL", "TypeScript", "PostgreSQL", "Optimización de Queries"]
  },
  {
    category: "Analytics & BI",
    items: ["Power BI", "Tableau", "scikit-learn", "Análisis Exploratorio (EDA)", "KPIs de Negocio"]
  },
  {
    category: "Desarrollo & APIs",
    items: ["FastAPI", "React", "Git / GitHub", "Docker", "REST APIs"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "telco-churn-prediction",
    title: "Predicción de Fuga de Clientes (Telco Churn Prediction)",
    category: "Machine Learning",
    problem: "Alta tasa de cancelación de clientes en servicios de telecomunicaciones, generando pérdida de ingresos recurrentes y altos costos de adquisición para reemplazar usuarios.",
    architecture: "EDA & Limpieza en Python (Pandas) -> Ingeniería de variables y balanceo de clases -> Entrenamiento y evaluación de modelos en scikit-learn.",
    impact: "Identificación temprana de clientes con alto riesgo de abandono según antigüedad, tipo de contrato y cargos mensuales, permitiendo focalizar campañas de retención.",
    tags: ["Python", "scikit-learn", "Pandas", "EDA", "Classification"],
    githubUrl: "https://github.com/Deymows/churn-prediction" 
  },
  {
    id: "etl-aws-spark",
    title: "Pipeline ETL Automatizado en AWS con PySpark",
    category: "Data Engineering",
    problem: "Procesamiento lento y manual de grandes volúmenes de registros transaccionales provenientes de múltiples fuentes.",
    architecture: "Ingesta en S3 -> Transformación distribuida con AWS Glue (PySpark) -> Catálogo de datos y consultas analíticas en SQL.",
    impact: "Reducción del tiempo de procesamiento en un 65% y esquema particionado listo para consumo de BI.",
    tags: ["Python", "PySpark", "AWS Glue", "SQL"],
    githubUrl: "https://github.com/Deymows/etl-aws-spark"
  },
  {
    id: "dashboard-bi",
    title: "Tablero Ejecutivo de Ventas y Retención",
    category: "Data Analytics",
    problem: "Falta de visibilidad sobre métricas clave de conversión, márgenes y comportamiento de clientes por segmento.",
    architecture: "Extracción y limpieza en SQL -> Modelado en estrella -> Visualización interactiva con métricas DAX.",
    impact: "Identificación de cuellos de botella operativos y automatización de reportes semanales.",
    tags: ["SQL", "Power BI", "Data Modeling", "Python"],
    githubUrl: "https://github.com/Deymows/dashboard-ventas",
    demoUrl: "https://app.powerbi.com/"
  },
];

export const EXPERIENCE = [
  {
    period: "2024 - Presente",
    role: "Proyectos & Desarrollo en Datos / Fullstack",
    organization: "Freelance & Formación Continua",
    description: "Desarrollo de arquitecturas de datos, pipelines en Python/PySpark, modelado SQL y aplicaciones web analíticas."
  },
  {
    period: "Formación Académica",
    role: "Ciencias Exactas & Ingeniería (Análisis, Álgebra, Física)",
    organization: "Universidad de Buenos Aires (UBA)",
    description: "Base matemática y analítica sólida aplicada a estadística, algoritmos y resolución de problemas complejos."
  },
  {
    period: "Especialización",
    role: "Diplomatura en Programación Web & Desarrollo",
    organization: "UTN FRBA (Centro de E-Learning)",
    description: "Desarrollo de aplicaciones web modernas, arquitectura cliente-servidor y buenas prácticas de ingeniería de software."
  }
];