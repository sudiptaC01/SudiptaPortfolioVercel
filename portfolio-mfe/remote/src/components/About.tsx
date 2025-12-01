import React from 'react';

const About: React.FC = () => {
    return (
        <section className="section about-section" id="about">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <div className="about-content">
                    <div className="about-text">
                        <p className="lead">
                            Azure Cloud Developer with 14 years building enterprise cloud-native applications across Microsoft, Siemens, IBM.
                        </p>
                        <p>
                            Expert in designing and implementing scalable Azure cloud solutions, leading feature delivery across full-stack applications, and delivering 1M+ annual cost optimization through infrastructure modernization. Specialized in cloud development patterns (microservices, event-driven, serverless), generative AI integration (Azure Open AI, Semantic Kernel), and DevOps automation.
                        </p>
                        <p>
                            Microsoft Certified Professional with proven track record: led hackathon-winning teams (2021, 2023), trained 425+ engineers in Gen AI, and developed resilient applications for energy, real estate, and telecom verticals.
                        </p>

                        <div className="core-competencies" style={{ marginTop: '2rem', textAlign: 'left' }}>
                            <h3 style={{ color: 'var(--primary-color)', textAlign: 'center' }}>Core Competencies</h3>
                            <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', listStyle: 'none', padding: 0 }}>
                                <li><strong>Full Stack Development:</strong> C# .NET Core (10+ years), React, TypeScript, RESTful & GraphQL APIs</li>
                                <li><strong>Azure Cloud & PaaS:</strong> Function Apps, App Services, Azure Storage, Cosmos DB, AKS, Azure DevOps</li>
                                <li><strong>Backend Technologies:</strong> Web API/REST design, async/await, database optimization, messaging patterns</li>
                                <li><strong>AI & Automation:</strong> Azure Open AI, Semantic Kernel, RAG, prompt engineering</li>
                                <li><strong>DevOps:</strong> CI/CD automation, Terraform, Docker, AKS deployment</li>
                                <li><strong>Leadership:</strong> Technical mentorship, Agile/SAFe, architectural guidance</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
