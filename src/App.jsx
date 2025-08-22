import Footer from "./components/Footer";
import Header from "./components/Header";
import AboutPage from "./pages/about";
import HomePage from "./pages/home";
import NotFoundPage from "./pages/not-found";
import { Routes, Route } from "react-router";
import RecipesPage from "./pages/recipes";

const App = () => {
    return (
        <>
            <Header />
            <main>
                <Routes>
                    <Route path='/' element={<HomePage />} />
                    <Route path='/about' element={<AboutPage />} />
                    <Route path='/recipes' element={<RecipesPage />} />
                    <Route path='*' element={<NotFoundPage />} />
                </Routes>
            </main>
            <Footer />
        </>
    );
};

export default App;
