function Products() {
  return (
    <div className="products">

      {/* PRODUCT 1 */}
      <div className="product-section">
        <div className="product-text">
          <h2>Animal Rescue and Safety Kit</h2>
          <p>

           This kit contains essential tools used during animal rescue operations. 
            It includes protective gloves, safety boots, a rescue net, animal catch poles,
             and handling equipment to safely control and rescue injured or aggressive animals. 
             The kit helps rescuers protect themselves while ensuring animals are handled humanely
              and safely during emergencies.
          </p>

          <p>
            By purchasing this kit, you directly contribute to saving injured
            and abandoned animals.
          </p>

          
        </div>

        <div className="product-image">
          <img src="Product1.jpeg" alt="Rescue Care Kit" />
        </div>
      </div>

      {/* PRODUCT 2 */}
      <div className="product-section reverse">
        <div className="product-text">
          <h2>Animal(Snake) Catch & Control Pole</h2>
          <p>
           This tool is used to safely catch and control injured,
            frightened, or aggressive animals during rescue 
            operations. The long handle allows rescuers to maintain
             a safe distance while gently securing the animal, reducing 
             the risk of injury to both the rescuer and the animal. It is
              commonly used in emergency rescues and animal handling situations.
          </p>

        
        </div>

        <div className="product-image">
          <img src="Product2.jpeg" alt="Adoption Support Pack" />
        </div>
      </div>

      {/* PRODUCT 3 */}
      <div className="product-section">
        <div className="product-text">
          <h2>Humane Animal Rescue Cage</h2>
          <p>
           This rescue cage is used to safely capture injured, stray, 
           or aggressive animals without causing harm. It is designed with
            a secure locking door to prevent escape while ensuring the animal
             remains safe and unharmed. The cage is commonly used during street
              animal rescues, medical transport, and relocation operations.
          </p>


         
        </div>

        <div className="product-image">
          <img src="Product3.jpeg" alt="Animal Welfare Merchandise" />
        </div>
      </div>

       <div className="product-section reverse">
        <div className="product-text">
          <h2>Telescopic Animal Control Hook (Rescue Handling Tool)</h2>
          <p>
          This telescopic control hook is used to safely handle and restrain 
          animals during rescue or medical treatment. The adjustable length allows
           rescuers to maintain a safe distance while guiding or controlling the animal 
           gently, reducing stress and risk of injury to both the rescuer and the animal.
            It is commonly used in emergency rescue and animal handling situations.
          </p>


         
        </div>

        <div className="product-image">
          <img src="Product4.jpeg" alt="Animal Welfare Merchandise" />
        </div>
      </div>


    </div>




  );
}

export default Products;
