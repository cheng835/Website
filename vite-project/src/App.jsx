import Header from './components/Header.jsx'
import Intro from './components/Intro.jsx'
import Project from './components/Project.jsx'

import intro_photo from './assets/tunripy.webp'

function App() {
  return(
    <>
      <Header/>
      <Intro/>
      <Project
        image ={intro_photo}
        title="Project1"
        description="blah blah blah"
        learnMore={() => console.log("clicked")}
      />
    </>
  );
}

export default App
