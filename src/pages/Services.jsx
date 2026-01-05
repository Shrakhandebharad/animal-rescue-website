function Services() {

    return (
    <div className="whatwedo">

      {/* SECTION 1 */}
      <div className="wwd-section">
        <div className="wwd-text">
          <h2>Emergency Rescue</h2>
          <p>
            NJ Animal Rescue is a dedicated animal welfare organization committed
             to the emergency rescue and protection of wildlife animals in distress.
              We respond swiftly to critical situations such as injuries, accidents,
               habitat loss, and human–animal conflicts, ensuring immediate care and
                safe rescue operations.
          </p>

          <p>
            Our mission is to save lives, rehabilitate injured wildlife, and promote 
            coexistence between humans and animals. With a compassionate team and rapid-response
             approach, NJ Animal Rescue stands as a reliable support system for wildlife in need.
          </p>

        </div>

        <div className="wwd-image">
          <img src="Emergency resque.jpeg" alt="Animal Rescue Work" />
        </div>
      </div>

      {/* SECTION 2 */}
      <div className="wwd-section reverse">
        <div className="wwd-text">
          <h2>Safety Equipment</h2>
          <p>
            NJ Animal Rescue provides safe and reliable animal catch equipment to support humane
             wildlife rescue operations. Our tools are specially designed to handle 
             animals carefully during emergency situations, reducing stress and preventing injury to 
             both the animal and the rescuer. We focus on ethical rescue practices that prioritize animal welf
             are at every step.
          </p>

          <p>
           The equipment we use and supply includes protective gloves, animal catch poles, grip tools, secure rescue bags, 
           and essential safety gear for day and night operations. Each item is selecte
           d to ensure controlled handling, safe transportation, and effective rescue in challenging 
           environments, helping us respond quickly and responsibly to wildlife emergencies.
          </p>
        </div>

        <div className="wwd-image">
          <img src="Seafty.jpeg" alt="Animal Rehabilitation" />
        </div>
      </div>

      {/* SECTION 3 */}
      <div className="wwd-section">
        <div className="wwd-text">
          <h2>Treatment</h2>
          <p>
            NJ Animal Rescue provides immediate and compassionate
             animal treatment for injured, sick, or distressed wildlife rescu
             ed during emergency operations. Our focus is on stabilizing animals 
             through first aid, injury care, and stress management while ensuring minimal
              discomfort and safe handling throughout the treatment process.
          </p>

          <p>
            We work with trained rescuers and veterinary support to deliver proper
             medical attention, including wound care, medication, hydration,
              and rehabilitation support. Every treated animal is carefully monitored 
              with the goal of recovery and safe release back into its natural habitat whenever possible.
          </p>
        </div>

        <div className="wwd-image">
          <img src="Treatment.jpeg" alt="Animal Awareness Program" />
        </div>
      </div>

    </div>
  );
}

export default Services;
