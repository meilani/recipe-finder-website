import LinkBtn from "../components/LinkBtn";

const HomePage = () => {
    return (
        <>
            <section className='flex flex-col justify-center items-center bg-[url(/img/Line.png)] bg-center bg-no-repeat bg-cover px-4 pt-12'>
                <div className='container flex flex-col justify-center items-start'>
                    <h1 className='text-preset-1 mb-4'>
                        <span className='highlight'>Healthy</span> meals, zero
                        fuss
                    </h1>
                    <p className='text-preset-6 mb-8 max-w-[580px] lg:text-center '>
                        Discover eight quick, whole-food recipes that you can
                        cook tonight—no processed junk, no guesswork.
                    </p>
                    <LinkBtn path={"/recipes"} linkText={"Start exploring"} />
                    <div className='w-full h-auto aspect-343/200 md:aspect-704/350 lg:aspect-1192/530 rounded-xl overflow-hidden shadow-[0_0_0_3.4px_#fff] mt-10'>
                        <img
                            className='object-cover object-center w-full h-full'
                            src='/img/home-hero.jpg'
                            alt='a woman preparing vegetables in a kitchen'
                            width='1192'
                            height='530'
                        />
                    </div>
                </div>
            </section>
            <section className='pt-16 px-4'>
                <h2 className='text-center mb-6'>What you'll get</h2>
                <ul>
                    <li className='mb-6'>
                        <img
                            src='/img/Carrots.png'
                            alt='carrot'
                            width='60'
                            height='60'
                            className='mb-5'
                        />
                        <h3 className=' text-neutral-900 font-nunito text-[32px] font-bold leading-[1.3] tracking-[-1px] mb-3'>
                            Whole-food recipes
                        </h3>
                        <p>Each dish uses everyday, unprocessed ingredients.</p>
                    </li>
                    <li className='mb-6'>
                        <img
                            src='/img/Flash.png'
                            alt='flash'
                            width='60'
                            height='60'
                            className='mb-5'
                        />
                        <h3 className=' text-neutral-900 font-nunito text-[32px] font-bold leading-[1.3] tracking-[-1px] mb-3'>
                            Minimum fuss
                        </h3>
                        <p>
                            All recipes are designed to make eating healthy
                            quick and easy.
                        </p>
                    </li>
                    <li>
                        <img
                            src='/img/Search-menu-hamburger.png'
                            alt='search'
                            width='60'
                            height='60'
                            className='mb-5'
                        />
                        <h3 className=' text-neutral-900 font-nunito text-[32px] font-bold leading-[1.3] tracking-[-1px] mb-3'>
                            Search in seconds
                        </h3>
                        <p>
                            Filter by name or ingredient and jump straight to
                            the recipe you need.
                        </p>
                    </li>
                </ul>
            </section>
            <section className='pt-16 px-4 flex flex-col lg:flex-row gap-8 lg:items-center'>
                <div>
                    <h2 className='text-[40px] mb-5'>Built for real life</h2>
                    <p className='mb-5'>
                        Cooking shouldn't be complicated. These recipes come in
                        under <strong>30 minutes</strong> of active time, fit
                        busy schedules, and taste good enough to repeat.
                    </p>
                    <p>
                        Whether you're new to the kitchen or just need fresh
                        ideas, we've got you covered.
                    </p>
                </div>
                <div className='aspect-343/243 md:aspect-704/500 lg:aspect-635-450 overflow-hidden w-full h-auto'>
                    <img
                        src='/img/Built-for-real-life.jpg'
                        alt='a woman cutting green vegetables with a kitchen knife on a wooden cutting board'
                        width='635'
                        height='400'
                        className='object-cover object-center w-full h-full'
                    />
                </div>
            </section>
            <section className="pt-16 px-8">
                <div className="rounded-2xl bg-neutral-200 flex flex-col justify-center items-center py-12 px-4">
                    <h2 className="text-center text-[40px] mb-3">Ready to cook smarter?</h2>
                    <p className="text-center mb-8">
                        Hit the button, pick a recipe, and get dinner on the
                        table&mdash;fast.
                    </p>
                    <LinkBtn path='/recipes' linkText={"Browse recipes"} />
                </div>
            </section>
        </>
    );
};

export default HomePage;
