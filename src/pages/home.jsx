import LinkBtn from "../components/LinkBtn";

const HomePage = () => {
    return (
        <>
            <section className='flex flex-col justify-center items-center bg-[url(/img/Line.png)] bg-center bg-no-repeat bg-cover px-4 pt-12'>
                <div className='container flex flex-col justify-center items-center'>
                    <h1 className='text-preset-1 mb-4'>
                        <span>Healthy</span> meals, zero fuss
                    </h1>
                    <p className='text-preset-6 mb-8 max-w-[580px] text-center '>
                        Discover eight quick, whole-food recipes that you can
                        cook tonight—no processed junk, no guesswork.
                    </p>
                    <LinkBtn path={"/recipes"} linkText={"Start exploring"} />
                    <img
                        className='block rounded-xl shadow-[0_0_0_3.4px_#fff] mt-10 w-full'
                        src='/img/home-hero.jpg'
                        alt='a woman preparing vegetables in a kitchen'
                        width='1192'
                        height='530'
                    />
                </div>
            </section>
            <section>
                 <h2>What you'll get</h2>
                 <ul>
                    <li>
                        <img src="/img/Carrots.png" alt="carrot" width="60" height="60" />
                        <h3>Whole-food recipes</h3>
                        <p>Each dish uses everyday, unprocessed ingredients.</p>
                    </li>
                    <li>
                        <img src="/img/Flash.png" alt="flash" width="60" height="60" />
                        <h3>Minimum fuss</h3>
                        <p>All recipes are designed to make eating healthy quick and easy.</p>
                    </li>
                    <li>
                        <img src="/img/Search-menu-hamburger.png" alt="search" width="60" height="60" />
                        <h3>Search in seconds</h3>
                        <p>Filter by name or ingredient and jump straight to the recipe you need.</p>
                    </li>
                 </ul>
            </section>
            <section>
                <h2>Built for real life</h2>
                <p>Cooking shouldn't be complicated. These recipes come in under <strong>30 minutes</strong> of active time, fit busy schedules, and taste good enough to repeat.</p>
                <p>Whether you're new to the kitchen or just need fresh ideas, we've got you covered.</p>
                <img src="/img/Built-for-real-life.jpg" alt="a woman cutting green vegetables with a kitchen knife on a wooden cutting board" width="635" height="400" />
            </section>
            <section>
                 <h2>Ready to cook smarter?</h2>
                 <p>Hit the button, pick a recipe, and get dinner on the table&mdash;fast.</p>
                 <LinkBtn path="/recipes" linkText={'Browse recipes'} />
            </section>
        </>
    );
};

export default HomePage;
