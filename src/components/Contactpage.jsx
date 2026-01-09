import { useEffect } from 'react';
import emailjs from '@emailjs/browser';
import { Toaster, toast } from 'sonner';
import InstagramIcon from '../assets/instagram-icon.svg';
import FacebookIcon from '../assets/facebook-icon.svg';
import WhatsappIcon from '../assets/whatsapp-icon.svg';
import Aos from 'aos';
import 'aos/dist/aos.css';

const Contactpage = () => {

    useEffect(() => {
        emailjs.init('j2zpaS1MbvawXAORl');
        Aos.init({
            duration: 1000,
            offset: 100,
            once: true,
            easing: 'ease-in-out'
        });
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();

        const form = e.target;
        const data = {
            username: form.username.value,
            email: form.email.value,
            message: form.message.value,
        };

        if (!data.username || !data.email || !data.message) {
            toast.info('Please fill in all fields.');
            return;
        } else {
            emailjs.send('service_qc08rvh', 'template_e42vehm', {
                from_name: data.username,
                to_email: data.email,
                message: data.message,
                to_name: 'Lowen',
            })
            .then(() => {
                toast.success('Message sent successfully!');
                form.reset();
            })
            .catch(() => {
                toast.error('Failed to send message. Please try again later.');
            });
        }
    };

    return(
        <section id="contact" className="w-full min-h-screen bg-blue-800 ">
            <Toaster position="top-right" richColors expand={true} />
                <h1 className="font-inter font-bold text-white text-3xl sm:text-4xl md:text-5xl mb-4 pt-12 text-center">
                    CONTACT ME
                </h1>
            <div className='flex flex-col md:flex-row items-start justify-center gap-8 py-16 px-4' 
            data-aos="fade-right" data-aos-duration="1000">
                <form id='form' onSubmit={handleSubmit} className='bg-[#151515] text-white w-full md:w-1/2 lg:w-1/3 p-6 sm:p-8 flex flex-col gap-4 rounded-md'>
                    <label htmlFor='username'>Name</label>
                    <input id='username' type='text' name='username' className='border border-gray-300 p-2 rounded-md text-blue-800'/>

                    <label htmlFor='email'>Email</label>
                    <input id='email' type='email' name='email' className='border border-gray-300 p-2 rounded-md text-blue-800'/>

                    <label htmlFor='message'>Message</label>
                    <textarea id='message' name='message' className='border border-gray-300 p-2 rounded-md text-blue-800'/>

                    <button id='submit' type='submit' className='bg-blue-500 rounded-md font-bold w-full p-2 text-sm self-center
                    transition delay-150 duration-300 ease-in-out hover:-translate-y-1 hover:scale-110 hover:bg-indigo-500 '>
                        Send
                    </button>
                </form>

                <div className='w-full md:w-1/3 lg:w-1/4 text-white flex flex-col items-start gap-4'>
                    <h2 className='text-2xl font-inter font-bold'>Or reach me at:</h2>
                    <img src={InstagramIcon} width={40} height={40} className='pointer-events-none select-none'/> 
                    <span className='font-roboto'>@Tuperminangkabausybau</span>
                    <img src={FacebookIcon} width={40} height={40} className='pointer-events-none select-none' />
                    <span className='font-roboto'>Lowen</span>
                    <img src={WhatsappIcon} width={40} height={40} className='pointer-events-none select-none' />
                    <span className='font-roboto'>+62 812-8495-8378</span>
                </div>
            </div>
        </section>
    )
}

export default Contactpage;