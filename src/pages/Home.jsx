function Home() {
  return (
    <>
    <section className="hero">
        <div className="hero-overlay">
          <p className="hero-tag">WELCOME TO NJ ANIMAL RESCUE</p>
          <h1>
            No Animal <br /> Left Behind
          </h1>
          <h3>Rescue. Rehabilitation. Adoption.</h3>
          <p className="hero-text">
            Join us in building a world where every animal is loved, protected,
            and given the care they deserve.
          </p>
          
        </div>
     </section>

     <section className="stories">
        <p className="section-tag">Watch Our Story</p>
        <h2>Stories That Touch the Heart</h2>

        <div className="video-box">
         <video controls>
              <source src="videonj.mp4" type="video/mp4" />
            Your browser does not support the video tag.
         </video>
        </div>

        <a
          href="http://www.youtube.com/@njanimalrescuerteam6910"
          target="_blank"
          rel="noopener noreferrer"
          className="youtube-link"
  >
          ▶ Watch Full Story on YouTube
        </a>
      </section>
     
      <section className="services">
        <p className="section-tag">Services</p>
        <h2>Comprehensive Care for Every Paw in Need</h2>

        <div className="service-cards">
          <div className="service-card trauma">
            <h3>Trauma Care</h3>
            <p>Life saving veterinary care for injured street animals.</p>
          </div>

          <div className="service-card resque">
            <h3>Animal Rescue</h3>
            <p>Emergency rescue operations for animals in danger.</p>
          </div>

          <div className="service-card Seafty">
            <h3>Providing Safty Catch Equipment</h3>
            <p>Helping People by providing Sefty caching Equipment.</p>
          </div>

          <div className="service-card eduction">
            <h3>Education & Awareness</h3>
            <p>Spreading kindness and responsibility towards animals.</p>
          </div>
        </div>
      </section>

      <section className="about">
        <div className="about-left">
          {/* Replace image later */}
          <img src="founder.jpeg" alt="Founder" />
        </div>

        <div className="about-right">
          <p className="section-tag">WE LOVE WHAT WE DO</p>
          <h2>
            We’re Here to Give Every Animal a Happy, Healthy Life
          </h2>

          <ul>
            <li>✔ Animal Rescue & Rehabilitation</li>
            <li>✔ Humane Education</li>
            <li>✔ Providing Seafty Equipment</li>
            <li>✔ Community Events</li>
            <li>✔ Rabies Helpline</li>
          </ul>
          <div className="stats">
            <div>
              <h3>17+</h3>
              <p>Years Experience</p>
            </div>
            <div>
              <h3>100%</h3>
              <p>Compassion</p>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}

export default Home;
