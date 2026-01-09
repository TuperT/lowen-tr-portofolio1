import { useState, useEffect } from 'react';
import HomeIcon from '../assets/home-icon.svg';
import AboutIcon from '../assets/about-icon.svg';
import SkillIcon from '../assets/skill-icon.svg';
import ContactIcon from '../assets/contact-icon.svg';
import Aos from 'aos';
import 'aos/dist/aos.css';

const NAV_ITEMS = [
    { label: 'Home', icon: HomeIcon },
    { label: 'About', icon: AboutIcon },
    { label: 'Skill', icon: SkillIcon },
    { label: 'Contact', icon: ContactIcon },
];

const Navbar = () => {
    const [activeItem, setActiveItem] = useState('home');

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveItem(entry.target.id);
                    }
                });
            },
            {
                threshold: 0.5
            }
        );

        NAV_ITEMS.forEach((item) => {
            const element = document.getElementById(item.label.toLowerCase());
            if (element) {
                observer.observe(element);
            }
        });

        Aos.init({
            duration: 1000,
            offset: 100,
            once: true,
            easing: 'ease-in-out'
        });

        return () => {
            NAV_ITEMS.forEach((item) => {
                const element = document.getElementById(item.label.toLowerCase());
                if (element) {
                    observer.unobserve(element);
                }
            });
        };

    }, []);

    const handleNavClick = (itemId) => {
        setActiveItem(itemId);
        document.getElementById(itemId).scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <nav className="fixed left-0 top-0 z-10 hidden h-screen w-[15%] flex-col gap-6 bg-[#252525] p-8 text-white lg:flex xl:flex" 
        data-aos="fade-right" data-aos-duration="1500">
            <h1 className="self-center bg-gradient-to-bl from-white via-blue-500 to-slate-50 bg-clip-text text-transparent text-4xl font-tektur">
            Lowen
            </h1>

            <div className="mt-[80%] flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
                <button
                key={item.label}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 font-ubuntu text-lg transition-colors duration-200 hover:bg-gray-700 active:scale-95 ${
                    activeItem === item.label.toLowerCase() ? 'bg-blue-900' : ''
                }`}
                aria-label={item.label}
                onClick={() => {
                    const itemId = item.label.toLowerCase();
                    handleNavClick(itemId);
                }}
                >
                    <img src={item.icon} alt={item.label} className="h-5 w-5" />
                    <span>{item.label}</span>
                </button>
            ))}
            </div>
        </nav>
    );
};

export default Navbar;