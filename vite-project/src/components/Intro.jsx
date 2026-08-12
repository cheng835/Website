import './Intro.css'
import intro_photo from '../assets/tunripy.webp'

function Intro() {
    return(
        <main>
            <section className="section">
                <div className = "intro-text">
                    <h1>Howdy, I'm name</h1>
                    <p>
                        Electrical Engineering @ Purdue 
                    </p>
                    <p>
                        I think PCBs are hella cool and am interested
                        <br/>in learning more about high power systems.
                    </p>
                </div>
                <img src={intro_photo} alt="intro-photo" className="intro-photo" />
            </section>
        </main>
    )
}

export default Intro