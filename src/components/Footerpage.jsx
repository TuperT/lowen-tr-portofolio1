const Footerpage = () => {
    return (
        <footer className="w-full h-[20%] bg-gray-900 flex items-center justify-center sm:py-6 py-4 sm:text-sm  text-center">
            <p className="text-white text-sm">
                &copy; {new Date().getFullYear()} This website made by Lowen X RPL.
            </p>
        </footer>
    );
}

export default Footerpage;