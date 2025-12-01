import React from 'react';

const experiences = [
    {
        title: "Staff Software Engineer (Full Stack Developer)",
        company: "Newmark",
        location: "Hyderabad",
        period: "June 2025 – Present",
        description: "Building end-to-end Commercial Real Estate analytics platform delivering $2M+ annual revenue impact.",
        achievements: [
            "Developed Client Dashboard full-stack application (C# .NET Core + React) processing $500M+ property portfolio data.",
            "Built real-time data consolidation pipeline integrating Yardi ERP with Azure cloud, reducing latency by 400%.",
            "Implemented generative AI for lease abstract extraction using Azure Open AI, automating 80% of manual processing."
        ],
        tech: ["C# .NET Core", "React", "TypeScript", "Azure Functions", "Azure Open AI", "Redux"]
    },
    {
        title: "Senior Technical Advisory",
        company: "Microsoft",
        location: "Hyderabad",
        period: "April 2022 – June 2025",
        description: "Drove technical excellence in cloud development and customer success across Azure PaaS.",
        achievements: [
            "Developed enterprise-scale applications for 50+ Azure customers.",
            "Pioneered Generative AI developer training for 425+ engineers.",
            "Optimized full-stack application performance and engineered Azure DevOps infrastructure."
        ],
        tech: ["C# .NET Core", "Azure PaaS", "React", "Azure Open AI", "Semantic Kernel", "Terraform"]
    },
    {
        title: "Cloud Engineer – Azure PaaS",
        company: "Microsoft",
        location: "Hyderabad",
        period: "Nov 2019 – April 2022",
        description: "Full-stack application developer specializing in complex cloud-native solutions.",
        achievements: [
            "Mastered full-stack Azure development: Function Apps, App Services, Azure Storage, Redis, APIM.",
            "Led crisis resolution maintaining 99.99% uptime.",
            "Optimized database queries and cloud resources, reducing costs by 20-30%."
        ],
        tech: ["Azure PaaS", "C# .NET Core", "Service Bus", "Event Hub", "Logic Apps", "AKS"]
    },
    {
        title: "Senior Advisory Consultant",
        company: "IBM",
        location: "Pune",
        period: "June 2019 – Nov 2019",
        description: "Architected and implemented enterprise-scale CI/CD infrastructure.",
        achievements: [
            "Engineered CI/CD pipelines for migrating Hadoop-based big data workloads to Azure.",
            "Built deployment automation reducing manual release effort by 70%.",
            "Designed infrastructure orchestration using ARM Templates and Terraform."
        ],
        tech: ["Azure DevOps", "Terraform", "Docker", "Azure SQL", "ARM Templates"]
    },
    {
        title: "Software Engineer",
        company: "Siemens",
        location: "Pune",
        period: "Oct 2017 – June 2019",
        description: "Core platform engineer building Mind Sphere (Industrial IoT platform).",
        achievements: [
            "Built Fleet Manager microservice backend handling real-time telemetry.",
            "Engineered resilient data pipeline ingesting 10M+ events/day.",
            "Developed APIM gateway and REST API endpoints for 50+ external partner integrations."
        ],
        tech: ["C# .NET Core", "Azure IoT", "React", "Data Lake", "Microservices"]
    }
];

const Projects: React.FC = () => {
    return (
        <section className="section projects-section" id="projects">
            <div className="container">
                <h2 className="section-title">Professional Experience</h2>
                <div className="projects-grid">
                    {experiences.map((exp, index) => (
                        <div key={index} className="project-card">
                            <h3 className="project-title">{exp.title}</h3>
                            <div className="company-info" style={{ color: 'var(--primary-color)', marginBottom: '0.5rem', fontWeight: 'bold' }}>
                                {exp.company} | {exp.location}
                            </div>
                            <div className="period" style={{ color: '#888', marginBottom: '1rem', fontSize: '0.9rem' }}>
                                {exp.period}
                            </div>
                            <p className="project-desc">{exp.description}</p>
                            <ul className="achievements-list" style={{ textAlign: 'left', paddingLeft: '1.2rem', marginBottom: '1rem', color: '#ccc' }}>
                                {exp.achievements.map((ach, i) => (
                                    <li key={i} style={{ marginBottom: '0.5rem' }}>{ach}</li>
                                ))}
                            </ul>
                            <div className="project-tech">
                                {exp.tech.map(t => <span key={t} className="tech-tag">{t}</span>)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;

