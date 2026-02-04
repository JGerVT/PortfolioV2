import "./Style/App.css";
import "./Style/fonts.css";
import Header from "./Pages/Header/Header";
import Home from "./Pages/HomeSection/Home";
import AboutMe from "./Pages/AboutMe/AboutMe";
import { Education } from "./Pages/EducationSection/Education";
import SkillsContainer from "./Pages/Skills/SkillsContainer";
import Contact from "./Pages/Contact/Contact";
import Footer from "./Pages/Footer/Footer";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Projects from "./Pages/PastWorks/Projects";
import { ShowProjectInfo } from "./Pages/ShowProjInfo/ShowProjectInfo";
import { ProjectProvider } from "./ProjectProvider";

function App() {
    return (
        <ProjectProvider>
            <div className="relative">
                <ShowProjectInfo />
                <Header />
                <div
                    id="app-root"
                    className="App flex flex-col items-center bg-primaryBG"
                >
                    <Home />
                    <AboutMe />
                    <SkillsContainer />
                    <Projects />
                    <Education />
                    <Contact />
                    <Footer />
                </div>
                <ToastContainer
                    position="bottom-right"
                    autoClose={5000}
                    hideProgressBar={false}
                    newestOnTop={false}
                    closeOnClick
                    rtl={false}
                    pauseOnFocusLoss
                    draggable
                    pauseOnHover
                    theme="dark"
                />
            </div>
        </ProjectProvider>
    );
}

export default App;
