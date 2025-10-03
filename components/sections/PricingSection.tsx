'use client';

const pricingItems = [
  { id: 1, title: 'Swedish Massage',     description: '50 Minute Session Packages', price: '$60' },
  { id: 2, title: 'Combination Massage', description: '60 Minute Session Packages', price: '$65' },
  { id: 3, title: 'Deep Tissue Massage', description: '45 Minute Session Packages', price: '$65' },
  { id: 4, title: 'Hot Stone Massage',   description: '55 Minute Session Packages', price: '$84' },
  { id: 5, title: 'Relaxing Massage',    description: '60 Minute Session Packages', price: '$55' },
];

const openingHours = [
  { day: 'Monday – Friday', time: '9:00 AM - 7:00 PM' },
  { day: 'Saturday',        time: '10:00 AM - 6:00 PM' },
  { day: 'Sunday',          time: 'Closed' },
];

export default function PricingSection() {
  return (
    <section id="pricing-2" className="bg-color-01 pricing-section division">
      <div className="container">

        {/* PRICING TABLES WRAPPER */}
        <div className="pricing-wrapper">
          <div className="row d-flex align-items-center">

            {/* WORKING HOURS */}
            <div className="col-md-6 col-lg-4">
              <div className="pricing-2-banner bg-color-09 white-color">

                {/* Title */}
                <h5 className="h5-xl">Open Hours:</h5>

                {/* Text */}
                <p>An magnis nulla dolor sapien augue porta iaculis a purus tempor magna and vitae purus primis ipsum</p>

                <h6 className="h6-xl">Monday – Friday</h6>
                <span>9:00 AM - 7:00 PM</span>

                <h6 className="h6-xl">Saturday</h6>
                <span>10:00 AM - 6:00 PM</span>

                <h6 className="h6-xl">Sunday</h6>
                <span>Closed</span>

                {/* Button */}
                <a href="/booking" className="btn btn-md btn-tra-white white-hover mt-5">Book Now</a>

              </div>
            </div>

            {/* IMAGE BLOCK */}
            <div id="pb-img" className="col-lg-4">
              <div className="pricing-2-img text-center">
                <img className="img-fluid" src="/images/image-05.jpg" alt="pricing-image" />
              </div>
            </div>

            {/* SERVICE BOX */}
            <div className="col-md-6 col-lg-4">
              <div className="pricing-2-table bg-color-02">
                <ul className="pricing-list">

                  {pricingItems.map((item, index) => (
                    <li
                      key={item.id}
                      className={`pricing-list-txt ${index === pricingItems.length - 1 ? 'resp-lst' : ''}`}
                    >
                      <h6 className="h6-lg txt-color-01">{item.title}</h6>
                      <p className="txt-color-05">{item.description}</p>
                      <h6 className="h6-lg pricing-list-amount txt-color-01">{item.price}</h6>
                    </li>
                  ))}

                </ul>
              </div>
            </div>

          </div>  {/* End row */}
        </div>	{/* END PRICING TABLES WRAPPER */}

      </div>	   {/* End container */}
    </section>
  );
}