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

    return(
        <section id="about" className="min-h-screen flex items-center justify-center bg-blue-800 text-white px-4 sm:px-8 py-12">
            <div className="w-full max-w-2xl" data-aos="fade-up" data-aos-duration="1000">
                <h1 className="font-inter font-bold text-white text-3xl sm:text-4xl md:text-5xl mb-4">ABOUT ME</h1>
                <p className="text-base sm:text-lg leading-relaxed mb-6">Hello there, im 15 years old who want to fullfill his dream.
                    I have 0 experience at programming and still learning to    be great at programming</p>
                <div className="mt-4 space-y-2 mb-6">
                    <h1 className="text-lg font-ubuntu font-bold">Knowledge history</h1>
                    <p className="text-sm sm:text-base">Middle school at smp pelita iv and currently learning programming at Triratna school, and Already exploring web development fundamental at 7 grade, and already have a python Knowledge</p>
                </div>

                <span className="text-lg font-ubuntu font-bold">Little project</span>

                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="bg-[#151515] p-4 rounded-md flex-1 flex items-center justify-center" data-aos="fade-right" data-aos-duration="1000">
                        <img src="https://cdn.modrinth.com/data/GdWMUhmu/2d0c84fdc796533207150489d1e6128ef4550c62.jpeg" className="rounded-lg mr-6" height={80} width={80} />
                        <p className="text-sm sm:text-base font-bold mr-6">Minecraft plugin</p>
                        <p>View on <span className="text-green-400 font-bold hover:cursor-pointer"><a href="https://modrinth.com/plugin/biomestitle" target="_blank">
                        Modrinth
                        </a></span></p>
                    </div>

                    <div className="bg-[#151515] p-4 rounded-md flex-1 flex items-center justify-center" data-aos="fade-left" data-aos-duration="1000">
                        <img src="https://cdn.modrinth.com/data/wSJyRlvf/0bda723656b723c8335183154a1dff10a4291dc1_96.webp" className="rounded-lg mr-6" height={80} width={80} />
                        <p className="text-sm sm:text-base font-bold mr-6">Minecraft plugin</p>
                        <p>View on <span className="text-green-400 font-bold hover:cursor-pointer"><a href="https://modrinth.com/plugin/supraborders" target="_blank">
                        Modrinth
                        </a></span></p>
                    </div>
                </div>
            </div>
        </section>
    )
}


export default Skillpage;