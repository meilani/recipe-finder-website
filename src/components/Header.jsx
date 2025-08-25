import { useState } from "react";
import { Link } from "react-router";
import { FaTimes } from "react-icons/fa";

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className='sticky top-0 w-full p-5 bg-neutral-100 border-b-neutral-300 border-b z-1000'>
            <div className='max-w-[1340px] mx-auto my-0 flex justify-between items-center'>
                <Link to='/'>
                    <img
                        src='/img/logo.png'
                        alt='healthy recipe finder'
                        width='260'
                        height='40'
                    />
                </Link>
                {/* Desktop Nav */}
                <nav className='hidden md:block'>
                    <ul className='flex justify-center align-center gap-10 text-preset-7'>
                        <li>
                            <Link to='/'>Home</Link>
                        </li>
                        <li>
                            <Link to='/about'>About</Link>
                        </li>
                        <li>
                            <Link to='/recipes'>Recipes</Link>
                        </li>
                    </ul>
                </nav>

                <Link
                    to='/recipes'
                    className='hidden md:block text-preset-5 text-neurtral-0 rounded-[10px] py-3 px-4 bg-neutral-900 w-fit'
                >
                    Browse Recipes
                </Link>

                <div className='md:hidden flex items-center gap-4 bg-neutral-300 px-[11px] py-3 rounded-sm'>
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className='cursor-pointer'
                    >
                        {menuOpen ? (
                            <FaTimes />
                        ) : (
                            <img src='/img/hamburger-menu.png' />
                        )}
                    </button>
                </div>
            </div>
            {/* Mobile Nav */}
            {menuOpen && (
                <div className='md:hidden flex flex-col absolute top-[80px] left-0 bg-white w-full p-2 z-100'>
                    <ul className='flex flex-col justify-center align-center gap-6 mb-7 text-preset-7'>
                        <li>
                            <Link to='/' onClick={() => setMenuOpen(false)}>
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link
                                to='/about'
                                onClick={() => setMenuOpen(false)}
                            >
                                About
                            </Link>
                        </li>
                        <li>
                            <Link
                                to='/recipes'
                                onClick={() => setMenuOpen(false)}
                            >
                                Recipes
                            </Link>
                        </li>
                    </ul>
                    <Link
                        to='/recipes'
                        className='md:hidden block text-preset-5 text-neurtral-0 rounded-[10px] py-3 px-4 bg-neutral-900 w-full'
                        onClick={() => setMenuOpen(false)}
                    >
                        Browse Recipes
                    </Link>
                </div>
            )}
        </header>
    );
};

export default Header;
