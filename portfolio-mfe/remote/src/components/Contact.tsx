import React from 'react';

const Contact: React.FC = () => {
    return (
        <section className="section contact-section" id="contact">
            <div className="container">
                <h2 className="section-title">Get In Touch</h2>
                <p className="contact-text">
                    Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </p>

                <div className="contact-details" style={{ marginBottom: '2rem' }}>
                    <p><strong>Email:</strong> <a href="mailto:sudipta89chakraborty@gmail.com" style={{ color: 'var(--primary-color)' }}>sudipta89chakraborty@gmail.com</a></p>
                    <p><strong>Phone:</strong> +91 9960465324</p>
                    <p><strong>Location:</strong> Hyderabad, India</p>
                    <p><strong>LinkedIn:</strong> <a href="https://linkedin.com/in/chakrabortysudipta" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--primary-color)' }}>linkedin.com/in/chakrabortysudipta</a></p>
                </div>

                <a href="mailto:sudipta89chakraborty@gmail.com" className="btn btn-primary">Say Hello</a>
            </div>
        </section>
    );
};

export default Contact;

