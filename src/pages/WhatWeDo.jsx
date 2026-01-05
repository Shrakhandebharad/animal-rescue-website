function WhatWeDo() {
  return (
    <div className="whatwedo">

      {/* SECTION 1 */}
      <div className="wwd-section">
        <div className="wwd-text">
          <h2>Our Vision & Mission</h2>
          <p>
            Our vision is a world without animal suffering, where people and
            wildlife live in harmony. Our mission is to take action to stop
            animal suffering, protect wildlife and their precious habitats.
          </p>

          <p>
            We rescue animals from suffering, rehabilitate them, and wherever
            possible release them back into the wild. For those who cannot
            survive on their own, we provide lifelong care.
          </p>

          <p>
            As human populations expand, wildlife faces increasing threats.
            Through rescue and conservation, we work to protect species and
            their natural environments.
          </p>
        </div>

        <div className="wwd-image">
          <img src="care.jpeg" alt="Animal Rescue Work" />
        </div>
      </div>

      {/* SECTION 2 */}
      <div className="wwd-section reverse">
        <div className="wwd-text">
          <h2>Rescue & Rehabilitation</h2>
          <p>
            We respond to emergency rescue calls involving injured, abandoned,
            or abused animals. Our trained team ensures safe rescue operations
            even in difficult conditions.
          </p>

          <p>
            Animals receive medical care, rehabilitation, and emotional support
            to help them recover fully before adoption or release.
          </p>
        </div>

        <div className="wwd-image">
          <img src="resque.jpeg" alt="Animal Rehabilitation" />
        </div>
      </div>

      {/* SECTION 3 */}
      <div className="wwd-section">
        <div className="wwd-text">
          <h2>Education & Awareness</h2>
          <p>
            Education is key to long-term change. We work with communities,
            schools, and organizations to spread awareness about animal welfare.
          </p>

          <p>
            Through workshops and outreach programs, we encourage compassion,
            responsible care, and coexistence with animals.
          </p>
        </div>

        <div className="wwd-image">
          <img src="eduction.jpeg" alt="Animal Awareness Program" />
        </div>
      </div>

    </div>
  );
}

export default WhatWeDo;
