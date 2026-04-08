import { FaLinkedin, FaEnvelope } from "react-icons/fa";
import { toast } from "react-toastify";

const AboutMe = () => {
  const copyEmail = () => {
    navigator.clipboard.writeText("cmloprada@gmail.com");
    toast.success("You have just copied my email.");
  };

  return (
    <>
      <section
        className="relative flex flex-col items-center w-full"
        id="about"
      >
        <div className="flex mt-8 items-center justify-center">
          <div className="relative rounded w-5/6 bg-background p-5 md:p-3 lg:p-3 xl:p-10">
            <div className="grid grid-cols-1  lg:mt-6  items-center place-items-center justify-center place-content-center">
              <div className="mb-5 col-span-2 p-0 sm:p-2 md:p-2  lg:col-span-1 lg:p-2 xl:p-2  w-75 rounded">
                <div className=" bg-secondary p-5 text-center rounded">
                  <p
                    className="text-primary                                           
                                        text-2xl
                                        md:text-2xl
                                        xl:text-3xl ms-1 font-bold"
                  >
                    About me
                  </p>
                </div>

                <div className="px-5 py-9 xl:px-10 xl:py-16">
                  <p
                    className="text-white mt-6 text-justify
                                        text-md
                                        sm:text-lg
                                        md:text-xl 
                                        lg:text-lg"
                  >
                  I am a Software Development Technologist with experience in web development, data analysis, and cloud 
                  infrastructure. I have worked as a junior developer, building corporate websites, developing internal 
                  applications, and working with databases to collect, clean, and analyze data for business insights. 
                  I have also gained hands-on experience managing Linux environments, containerizing applications with 
                  Docker, and working with cloud platforms such as AWS and Azure for infrastructure provisioning, 
                  storage, and networking tasks.
                  </p>
                  <br />
                  <p
                    className="text-white mt-6 text-justify
                                        text-md
                                        sm:text-lg
                                        md:text-xl 
                                        lg:text-lg"
                  >
                  I have practical experience with JavaScript, React, PHP, Python, SQL, and shell scripting in Linux 
                  environments. I enjoy creating clean, functional, and user-friendly interfaces, as well as building 
                  efficient backend solutions that solve real problems. I am also comfortable working with tools 
                  like Power BI for data visualization, Docker for containerization, and AWS and Azure services for 
                  scalable and reliable deployments.
                  </p>
                  <br />
                  <p
                    className="text-white mt-6 text-justify
                                        text-md
                                        sm:text-lg
                                        md:text-xl 
                                        lg:text-lg"
                  >
                    I am passionate about continuous learning, expanding my skills across both software 
                    development and cloud infrastructure, and contributing to projects where I can create 
                    impact through technology.
                  </p>
                </div>

                <div className="px-5 mt-3 flex w-full gap-7 justify-center mb-3 md:items-center xl:items-center">
                  <a
                    href="https://www.linkedin.com/in/cmlo-prada0405/"
                    target="_blank"
                    title="Check my LinkedIn!"
                  >
                    <FaLinkedin className="text-primary hover:text-secondary text-2xl md:text-3xl xl:text-5xl" />
                  </a>

                  <FaEnvelope
                    title="Send me a email:)"
                    className="text-primary cursor-pointer hover:text-secondary text-2xl md:text-3xl xl:text-5xl"
                    onClick={() => copyEmail()}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutMe;
