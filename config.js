/* ============================================================
   PORTFOLIO CONFIG
   Edit anything in this file to update the site. No other file
   needs to change for content, colors, or copy edits.
   ============================================================ */

const CONFIG = {

  // ---------- Browser tab / SEO ----------
  meta: {
    pageTitle: "Debasish Karan — Data Architect",
    description: "Debasish Karan — Data Architect specializing in Microsoft Fabric, Azure Data Platform, and GenAI/RAG-oriented enterprise data solutions."
  },

  // ---------- Colors & fonts ----------
  // Any valid CSS color value works (hex, rgb, hsl...).
  // Fonts are loaded from Google Fonts automatically — just make sure
  // the family name here matches the "family=" value in index.html's
  // <link> tag if you change it.FFF7EB--0E1316
  theme: {
    bg: "#FFF7EB",
    bgElevated: "#151B1F",
    bgCard: "#171E22",
    rule: "rgba(237,239,241,0.09)",
    ruleStrong: "rgba(237,239,241,0.16)",
    text: "#ECEFF1",
    textMuted: "#8C97A0",
    textFaint: "#5C666E",
    bronze: "#C9814B",
    silver: "#B9C3CB",
    gold: "#E4B94A",
    accentConsume: "#7FD9C0",
    fontDisplay: "'Space Grotesk', sans-serif",
    fontBody: "'IBM Plex Sans', sans-serif",
    fontMono: "'JetBrains Mono', monospace"
  },

  // ---------- Top nav ----------
  nav: {
    markText: "DEBASISH",
    markAccent: "KARAN",
    ctaLabel: "Get in touch",
    ctaHref: "mailto:debasishkaran@gmail.com",
    // stage ids drive both the nav pills and which page section
    // (by anchor) is tracked as "active" while scrolling.
    stages: [
      { id: "bronze",  label: "Overview",   anchor: "about" },
      { id: "silver",  label: "Expertise",  anchor: "expertise" },
      { id: "gold",    label: "Experience", anchor: "experience" },
      { id: "consume", label: "Contact",    anchor: "contact" }
    ]
  },

  // ---------- Hero ----------
  hero: {
    eyebrowStage: "bronze",
    eyebrowText: "BRONZE — RAW SIGNAL",
    headline: "Data architecture for",
    headlineHighlight: "Microsoft Fabric",
    headlineSuffix: ", Azure, and the GenAI era.",
    roleLine: "DATA ARCHITECT · MICROSOFT FABRIC · AZURE DATA PLATFORM · GENAI & RAG",
    lead: "20 years building enterprise software, 12 of them as a Data Architect turning fragmented source systems into governed, business-ready data platforms — from mainframe migrations to Fabric lakehouses.",
    primaryCta: { label: "debasishkaran@gmail.com", href: "mailto:debasishkaran@gmail.com" },
    secondaryCtas: [
      { label: "+91 99035 21788", href: "tel:+919903521788" },
      { label: "View experience ↓", href: "#experience" }
    ],
    stats: [
      { num: "20",  label: "Years experience" },
      { num: "12",  label: "Years as architect" },
      { num: "7+",  label: "Enterprise platforms led" },
      { num: "2",   label: "MS certifications" }
    ],
    // The three stacked boxes in the hero diagram. Add, remove, or
    // rename layers freely — the SVG is generated from this array.
    pipeline: [
      { name: "BRONZE", desc: "raw ingestion · CDC · APIs · files",       color: "bronze" },
      { name: "SILVER", desc: "cleansed · deduped · conformed",           color: "silver" },
      { name: "GOLD",   desc: "star schemas · KPIs · Power BI",           color: "gold" }
    ]
  },

  // ---------- Expertise / skills ----------
  expertise: {
    eyebrowStage: "silver",
    eyebrowText: "SILVER — REFINED CAPABILITIES",
    heading: "Where the platform work lives",
    subheading: "Deduplicated and conformed from twenty years of delivery — the recurring, load-bearing skills across every engagement.",
    groups: [
      {
        title: "Microsoft Data Platform",
        items: [
          "Microsoft Fabric · OneLake · Lakehouse",
          "Fabric Data Factory · PySpark Notebooks",
          "Azure Data Factory · Azure Databricks",
          "Azure Data Lake · Synapse · Azure SQL",
          "Power BI semantic models"
        ]
      },
      {
        title: "Data Architecture & Modelling",
        items: [
          "Medallion architecture (Bronze/Silver/Gold)",
          "Dimensional & star schema design",
          "SCD Type 2",
          "Metadata-driven solutions",
          "Data governance & data quality"
        ]
      },
      {
        title: "AI / GenAI",
        items: [
          "LLM & GenAI enablement",
          "Agentic AI architecture patterns",
          "RAG-oriented solution design",
          "Claude Code · CrewAI · Copilot"
        ]
      },
      {
        title: "Data Engineering",
        items: [
          "SQL · Python · PySpark",
          "ETL / ELT pipelines",
          "CDC & batch processing",
          "APIs, files, real-time ingestion"
        ]
      },
      {
        title: "Governance",
        items: [
          "Microsoft Purview",
          "Lineage & metadata management",
          "Auditing & curated datasets"
        ]
      },
      {
        title: "Cloud & Databases",
        items: [
          "Azure · AWS (S3, RDS, Glue, Lambda, DMS, SCT)",
          "MS SQL Server · PostgreSQL · Oracle",
          "DB2 · MySQL · MongoDB · Snowflake"
        ]
      }
    ]
  },

  // ---------- Experience ----------
  experience: {
    eyebrowStage: "gold",
    eyebrowText: "GOLD — BUSINESS OUTCOMES",
    heading: "Recent relevant experience",
    subheading: "Consumption-ready results: governed lakehouses, migrated platforms, and dashboards stakeholders actually use.",
    items: [
      {
        title: "PLM Fleet Management and Visualization",
        org: "US-based Fleet Management Company · Consultant",
        date: "Apr 2026 – May 2026",
        platforms: "Microsoft Fabric · MS SQL Server · Azure · PySpark · Power BI",
        bullets: [
          "Designed and implemented a scalable, governed data solution to ingest, transform and curate ERP data through Bronze, Silver and Gold layers.",
          "Implemented full-load and CDC processing across medallion layers using Microsoft Fabric and PySpark notebooks.",
          "Implemented SCD Type 2 and business-process star schemas for analytical consumption and Power BI semantic modelling.",
          "Built metadata, auditing and governance capabilities using Microsoft Purview.",
          "Led a small delivery team and supported solution implementation and architecture decisions."
        ]
      },
      {
        title: "Gross to Net Financial Process Management",
        org: "US-based Supply Chain Finance Customer · Data Architect",
        date: "Jan 2026 – Mar 2026",
        platforms: "Microsoft Fabric · Power BI · Azure DevOps · SAP HANA · APIs · Files",
        bullets: [
          "Designed Fabric-based ingestion and medallion architecture for raw SAP HANA data, APIs and files across six domains and 67 tables.",
          "Implemented Bronze raw/staged, Silver clean and Gold aggregated layers, with automated historical/current ingestion and CDC.",
          "Delivered deduplication, null handling, transformations and scheduled orchestration using Fabric Data Factory.",
          "Defined Power BI dashboards and KPIs for business-facing financial analytics."
        ]
      },
      {
        title: "GF Platform Modernization Program",
        org: "GlobalFoundries Inc. · Data Architect",
        date: "Mar 2025 – Dec 2025",
        platforms: "MS SQL Server · Azure Data Factory · Azure Databricks · Dataverse · PostgreSQL",
        bullets: [
          "Contributed to data modernization and on-demand data migration solutions for semiconductor-domain processes.",
          "Worked hands-on with SQL Server, Azure Data Factory, Azure Databricks, Dataverse and PostgreSQL.",
          "Applied medallion architecture to improve data quality and structure modernization workloads.",
          "Led a three-member team and collaborated on solution design and implementation."
        ]
      },
      {
        title: "New Business Management System",
        org: "Southern California Gas Company (SoCalGas) · Data Architect",
        date: "Mar 2024 – Feb 2025",
        platforms: "DB2 z/OS · AWS RDS PostgreSQL · AWS SCT · DMS · Glue · SAP HANA",
        bullets: [
          "Defined data conversion and migration strategy for modernization from mainframe DB2 to AWS cloud and SAP-based systems.",
          "Performed data profiling, source-to-target mapping, data modelling and migration using AWS SCT, DMS and Glue.",
          "Supported PostgreSQL development and serverless-service integration in the modernized environment.",
          "Worked on enterprise-scale modernization spanning contracts, billing, reconciliation, refunds and auditing."
        ]
      },
      {
        title: "Vanguard Retirement and Pension Management System",
        org: "Vanguard · Data Architect",
        date: "Jul 2023 – Mar 2024",
        platforms: "DB2 Mainframe · Azure Database for PostgreSQL · Azure Data Factory · Azure DevOps · Erwin · React · Node.js",
        bullets: [
          "Worked on legacy-to-cloud modernization, data analysis, mappings, data modelling and database design.",
          "Supported forward and reverse synchronization patterns between modernized and legacy environments.",
          "Worked with microservices and PostgreSQL in a modernized enterprise environment."
        ]
      },
      {
        title: "Equity Transaction Management",
        org: "World Bank Group · Data Architect",
        date: "Sep 2022 – Jul 2023",
        platforms: "Oracle Exadata · Azure Database for PostgreSQL · Azure Data Factory · Azure DevOps · React · Node.js",
        bullets: [
          "Designed data mappings, database models and migration solutions for a legacy transaction management platform.",
          "Worked with multiple external APIs for inbound data and outbound integration with external systems.",
          "Developed Azure Data Factory solutions and CI/CD using Azure DevOps."
        ]
      },
      {
        title: "RJ Reynolds — Cheetah Data Modernization",
        org: "R J Reynolds · Technical Lead",
        date: "Oct 2021 – Sep 2022",
        platforms: "Microsoft SQL Server · T-SQL · Snowflake · Azure DevOps",
        bullets: [
          "Led a five-member team delivering analytical and regulatory data solutions.",
          "Developed and optimized batch data processing and T-SQL stored procedures; performed performance tuning.",
          "Supported analytical data modelling for statistician reporting and implemented CI/CD with Azure DevOps."
        ]
      },
      {
        title: "Glencore — Power BI Engagement",
        org: "Glencore Inc · Technical Lead",
        date: "Jul 2021 – Oct 2021",
        platforms: "SAP · MS SQL Server · SSIS · SSAS · Power BI",
        bullets: [
          "Designed and developed a warehouse and analytical platform to integrate SAP inventory data.",
          "Developed database design, views, ETLs and SSAS tabular models and delivered Power BI dashboards/KPIs.",
          "Managed deployment to test and production and led a five-member team."
        ]
      }
    ],
    earlier: {
      heading: "Earlier career — Technical Lead / Architect & Software Development",
      text: "Cognizant Technology Solutions, Wipro Infotech, Hexaware Technologies, Triumphsys/3i-infotech, Sheory Digital Systems, Cybernette India — data modelling, database engineering, ETL, data curation, application development, performance tuning, and modernization across Life Sciences, Banking/Finance, Insurance, Energy & Utilities, Manufacturing, and Consumer Goods. Notable engagements include Pfizer (tranSMART / OmicSoft data curation), Amgen (OMICS / molecular discovery data management), C-ART/SetupSMART (life sciences multi-tenant architecture), Staples USA (e-commerce performance engineering), and AXA / Ernst & Young / Al-Gurg (enterprise application & reporting development)."
    }
  },

  // ---------- Credentials ----------
  credentials: {
    eyebrowStage: "gold",
    eyebrowText: "GOLD — CREDENTIALS",
    heading: "Education & certifications",
    items: [
      { title: "Microsoft Certified: Azure Data Engineer Associate", subtitle: "DP-203" },
      { title: "Microsoft Certified: Azure Data Fundamentals", subtitle: "DP-900" },
      { title: "Certified Scrum Master (CSM)", subtitle: "Scrum Alliance" },
      { title: "Post Graduate Diploma in Advanced Computing", subtitle: "CDAC Mumbai, 2004" },
      { title: "B.E. in Computer Science", subtitle: "Biju Patnaik University of Technology, Rourkela, 2003" }
    ]
  },

  // ---------- Contact ----------
  contact: {
    eyebrowStage: "consume",
    eyebrowText: "CONSUMPTION LAYER",
    heading: "Ready when you are.",
    text: "Based in Kolkata, West Bengal — open to architecture, consulting, and delivery-leadership engagements on Fabric, Azure, and GenAI-enabled data platforms.",
    email: "debasishkaran@gmail.com",
    phone: "+91 99035 21788",
    phoneHref: "tel:+919903521788"
  },

  // ---------- Footer ----------
  footer: {
    text: "DEBASISH KARAN — DATA ARCHITECT · KOLKATA, INDIA"
  }
};
