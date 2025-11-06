import { Github, Linkedin, Mail } from "lucide-react";

const Team = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            About the Developer
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Meet the mind behind CarotidAI's advanced medical image segmentation
            technology.
          </p>
        </div>

        {/* Developer Profile */}
        <div className="max-w-4xl mx-auto">
          <div className="card">
            <div className="text-center">
              {/* Profile Information */}
              <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  Rudra Pratap Singh Tomar
                </h2>
                <p className="text-xl text-medical-600 font-medium mb-6">
                  AI/ML Systems Developer & Researcher
                </p>

                <div className="prose prose-gray max-w-none mb-8">
                  <p className="text-gray-600 leading-relaxed">
                    Rudra is focused on building AI and Machine Learning systems
                    that deliver practical, high-impact solutions. His core
                    expertise lies in leveraging data to create intelligent
                    systems that solve complex, real-world challenges across
                    various domains.
                  </p>

                  <p className="text-gray-600 leading-relaxed mt-4">
                    His practical experience spans taking AI models from concept
                    to deployment. He has architected scalable systems and
                    designed optimized database schemas that significantly
                    improve performance. On the AI front, his work involves
                    developing deep learning models from the ground up,
                    including advanced architectures like U-Net for medical
                    image segmentation with high accuracy metrics.
                  </p>

                  <p className="text-gray-600 leading-relaxed mt-4">
                    This ability to work on both the core AI logic and the
                    surrounding infrastructure allows him to create robust,
                    complete solutions. Rudra thrives in collaborative
                    environments and is passionate about applying his skills to
                    real-world challenges in healthcare, enterprise SaaS, and
                    other emerging technology sectors where data-driven
                    solutions can make a significant impact.
                  </p>
                </div>

                {/* Skills */}
                <div className="mb-8">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">
                    Technical Expertise
                  </h3>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {[
                      "PyTorch",
                      "LangChain",
                      "Python",
                      "Deep Learning",
                      "Medical Imaging",
                      "Computer Vision",
                      "U-Net Architecture",
                      "Database Design",
                      "System Architecture",
                      "AI/ML Deployment",
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-medical-100 text-medical-800 rounded-full text-sm font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Social Links */}
                <div className="flex justify-center space-x-6">
                  <a
                    href="https://github.com/RudraPratapDev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-600 hover:text-medical-600 transition-colors"
                  >
                    <Github className="h-5 w-5" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href="https://linkedin.com/in/rudra-tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center space-x-2 text-gray-600 hover:text-medical-600 transition-colors"
                  >
                    <Linkedin className="h-5 w-5" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href="mailto:rudra@example.com"
                    className="flex items-center space-x-2 text-gray-600 hover:text-medical-600 transition-colors"
                  >
                    <Mail className="h-5 w-5" />
                    <span>Email</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Project Information */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          <div className="card">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Project Vision
            </h3>
            <p className="text-gray-600 leading-relaxed">
              CarotidAI represents a commitment to democratizing advanced
              medical AI technology. By making sophisticated image segmentation
              tools accessible through modern web interfaces, this project aims
              to support healthcare professionals and researchers in their
              critical work of cardiovascular assessment and diagnosis.
            </p>
          </div>

          <div className="card">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Technical Innovation
            </h3>
            <p className="text-gray-600 leading-relaxed">
              Our Attention U-Net implementation incorporates state-of-the-art
              attention mechanisms that allow the model to focus on clinically
              relevant anatomical structures. This results in more accurate
              segmentation results and better clinical utility compared to
              traditional approaches.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="mt-16 text-center">
          <div className="card bg-medical-50 border-medical-200">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">
              Interested in Collaboration?
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Always open to collaborating with researchers, healthcare
              professionals, and developers who share the passion for advancing
              medical AI technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:rudra@example.com"
                className="btn-primary inline-flex items-center justify-center"
              >
                <Mail className="mr-2 h-5 w-5" />
                Get in Touch
              </a>
              <a
                href="https://github.com/RudraPratapDev"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center justify-center"
              >
                <Github className="mr-2 h-5 w-5" />
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
