import { useEffect } from 'react';
import profileImage from '../assets/profile.jpg';
import { TypeAnimation } from 'react-type-animation';
import Aos from 'aos';
import 'aos/dist/aos.css';

const Mainpage = () => {
    useEffect(() => {
        Aos.init({
        duration: 1000,
        offset: 100,
        once: true,
        easing: 'ease-in-out'
        });
    }, []);

    return (
        <div className="min-h-screen flex items-center justify-center px-4 sm:px-8" id='home'>
            <div className="flex flex-col sm:flex-row items-center gap-8 sm:gap-12 max-w-4xl" 
            data-aos="fade-up" data-aos-duration="1000">
                <div className="flex-shrink-0">
                    <img
                        src={profileImage}
                        alt="Lowen Julian Bong"
                        className="select-none rounded-full w-48 h-48 sm:w-64 sm:h-64 object-cover"
                    />
                </div>

                <div className="flex flex-col gap-4 text-center sm:text-left">
                    <p className="text-white text-lg">
                            Hello, my name is{' '}
                        <span className="font-playwrite text-blue-500 font-semibold">
                            Lowen Julian Bong
                        </span>
                    </p>

                    <p className="text-white text-4xl sm:text-3xl md:text-5xl font-roboto font-bold leading-tight">
                        I'm a{' '}
                        <TypeAnimation
                            sequence={[
                                'frontend developer',
                                2000,
                                'backend developer',
                                2000,
                                'AI enthusiast',
                                2000,
                                'Dreamer',
                                2000,
                                'Man who cant be moved',
                                2000,
                            ]}
                            wrapper="span"
                            speed={50}
                            style={{ display: 'inline-block' }}
                            className='font-titillium text-blue-500'
                            repeat={Infinity}
                        />
                    </p>

                    <button onClick={() => {
                        document.getElementById("about").scrollIntoView({ behavior: 'smooth' });
                    }} className='text-white font-inter bg-blue-500 rounded-md font-bold w-[40%] p-2 text-sm self-center
                    transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500
                    sm:self-center md:self-center lg:self-start xl:self-start'>
                        Start Exploring About Me
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Mainpage;