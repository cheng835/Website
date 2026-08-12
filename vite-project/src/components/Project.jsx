import './Project.css'

function Project({image, title, description, learnMore}) {
    return(
        <div className="box">
            <div>
                {/* Image placeholder */}
                <img src={image} alt={title} />
            </div>

            <div className="project-content">
                {/* Text placeholder */}
                <h3>{title}</h3>
                <p>{description}</p>
                <button onClick={learnMore}>
                    Learn More
                </button>
            </div>
        </div>
    );
}

export default Project