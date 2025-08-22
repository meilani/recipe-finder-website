const Footer = () => {
    return (
        <footer className='px-3 py-10'>
            <div className='container flex justify-between items-center max-w-[1240] mx-auto'>
                <p className="text-neutral-900 text-preset-9">Made with ❤️ and 🥑</p>
                <ul className="flex gap-6">
                    <li>
                        <a
                            href='https://instagram.com'
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            <img src='/img/Instagram.png' alt='Instagram' width='22' height='22' />
                        </a>
                    </li>
                    <li>
                        <a
                            href='https://bluesky.com'
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            <img src='/img/Bluesky.png' alt='Bluesky' width='24' height='22' />
                        </a>
                    </li>
                    <li>
                        <a
                            href='https://tiktok.com'
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            <img src='/img/Tiktok.png' alt='Tik Tok' width='20' height='22' />
                        </a>
                    </li>
                </ul>
            </div>
        </footer>
    );
};

export default Footer;
