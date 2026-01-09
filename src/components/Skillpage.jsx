import { useEffect } from "react";
import Aos from "aos";
import 'aos/dist/aos.css';

const Skillpage = () => {
    useEffect(() => {
        Aos.init({
        duration: 1000,
        offset: 100,
        once: true,
        easing: 'ease-in-out'
        });
    }, []);

    const skills = [
        { name: 'React', level: 'Beginner', 
            description: 'Im able to use React for simple website, but still learning',
        },
        { name: 'JavaScript', level: 'Intermediate', 
            description: 'Im able to use javascript for almost a complex system for a website' },
        { name: 'Tailwind CSS', level: 'Intermediate', 
            description: 'Im able to use tailwind css for complex styling' },
        { name: 'Node.js', level: 'Beginner', 
            description: 'Im able to use Node.js simple command for my project, but still learning' },
        { name: 'Python', level: 'Intermediate',
            description: 'Im able to use Python for data analysis, simple automation and simple computer vision' },
        { name: 'Java', level: 'Beginner', 
            description: 'Im able to use Java for simple programming tasks, but already stop learning' },
    ];

    return (
        <section id="skill" className="w-full min-h-screen bg-[#151515] py-16">
            <div className="container mx-auto px-6 ">
                <h1 className="font-inter font-bold bg-gradient-to-tl from-blue-500 via-blue-500 to-slate-400 bg-clip-text 
                text-transparent text-3xl sm:text-4xl md:text-5xl mb-12 text-center">
                    SKILLS
                </h1>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 place-items-center md:ml-[15%]"
                data-aos="fade-up" data-aos-duration="1000">
                    {skills.map((skill, index) => (
                        <div 
                            className="group bg-[#252525] p-6 rounded-lg shadow-lg w-full max-w-[320px] 
                            transition-transform transform hover:scale-105"
                            key={index}
                        >
                            <h2 className="text-xl font-bold text-white mb-2 group-hover:text-sky-400 group-hover:bg-gradient-to-tl 
                            group-hover:from-blue-500 group-hover:via-sky-300 group-hover:to-white group-hover:bg-clip-text 
                            group-hover:text-transparent transition-all duration-300">
                                {skill.name}
                            </h2>

                            <p className={`font-semibold rounded w-fit inline-block bg-clip-text text-transparent ${
                                skill.level.toLowerCase() === 'beginner'
                                    ? 'bg-gradient-to-r from-[#fef08a] via-[#84cc16] to-[#16a34a]'
                                    : skill.level.toLowerCase() === 'intermediate'
                                    ? 'bg-gradient-to-tl from-[#c2410c] via-[#f97316] to-[#fdba74]'
                                    : ''
                            }`}>
                                {skill.level}
                            </p>

                            <p className="text-slate-400 font-inter mt-2">{skill.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skillpage;