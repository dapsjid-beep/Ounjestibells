
import { useState } from 'react';
import ChefBookingModal from './ChefBookingModal';

export default function ChefServices() {
  const [showBookingModal, setShowBookingModal] = useState(false);

  const services = [
    {
      id: 1,
      title: 'Chef Titi\'s Premium Service',
      description: 'Experience authentic African cuisine prepared by our master chef with over 15 years of experience. Perfect for special occasions and intimate gatherings.',
      price: 'Starting from $150/person',
      duration: 'Minimum 4 people',
      icon: 'ri-user-star-line',
      image: 'https://readdy.ai/api/search-image?query=Professional%20African%20female%20chef%20in%20white%20chef%20coat%20and%20hat%20preparing%20traditional%20Nigerian%20jollof%20rice%20in%20modern%20kitchen%2C%20focused%20expression%2C%20authentic%20cooking%20techniques%2C%20steam%20rising%20from%20pan%2C%20professional%20kitchen%20environment%20with%20stainless%20steel%20equipment%2C%20warm%20lighting%20highlighting%20culinary%20expertise&width=800&height=600&seq=chef-titi-premium-service-1&orientation=landscape',
      features: ['Personalized menu consultation', 'Premium ingredients sourcing', 'Professional kitchen setup', 'Full-service dining experience', 'Cultural storytelling with each dish']
    },
    {
      id: 2,
      title: 'Family Style Cooking Class',
      description: 'Learn the secrets of traditional African cooking in an interactive, hands-on experience perfect for families and groups.',
      price: 'Starting from $80/person',
      duration: 'Minimum 4 people',
      icon: 'ri-graduation-cap-line',
      image: 'https://readdy.ai/api/search-image?query=African%20chef%20teaching%20cooking%20class%20to%20diverse%20family%20group%20in%20bright%20kitchen%2C%20hands-on%20demonstration%20of%20traditional%20cooking%20techniques%2C%20multiple%20people%20around%20cooking%20station%2C%20interactive%20learning%20environment%2C%20smiling%20faces%2C%20ingredients%20and%20cooking%20utensils%20visible%2C%20warm%20family%20atmosphere&width=800&height=600&seq=family-cooking-class-2&orientation=landscape',
      features: ['Interactive cooking lessons', 'Traditional technique training', 'Recipe cards to take home', 'Group-friendly activities', 'Cultural cooking stories']
    },
    {
      id: 3,
      title: 'Corporate Catering Experience',
      description: 'Elevate your corporate events with authentic African cuisine that brings people together and creates memorable experiences.',
      price: 'Starting from $45/person',
      duration: 'Minimum 4 people',
      icon: 'ri-building-line',
      image: 'https://readdy.ai/api/search-image?query=Professional%20catering%20team%20led%20by%20African%20chef%20preparing%20elegant%20buffet%20setup%20for%20corporate%20event%2C%20multiple%20chefs%20in%20white%20uniforms%20arranging%20beautiful%20African%20dishes%20on%20serving%20tables%2C%20modern%20conference%20room%20setting%2C%20professional%20presentation%2C%20business%20people%20in%20background&width=800&height=600&seq=corporate-catering-3&orientation=landscape',
      features: ['Scalable menu options', 'Professional presentation', 'Dietary accommodation', 'Setup and cleanup included', 'Cultural presentation option']
    }
  ];

  return (
    <>
      <section id="chef-services" className="section-padding bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 md:mb-4">
              Professional <span className="text-orange-600">Chef Services</span>
            </h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Bring the authentic taste of Nigeria to your home, event, or learn to cook like a pro with our experienced chefs.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {services.map((service) => (
              <div key={service.id} className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 hover:bg-white border border-gray-100 flex flex-col h-full">
                {/* Service Image */}
                <div className="relative h-48 md:h-56 overflow-hidden">
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <div className="w-12 h-12 bg-orange-600/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <i className={`${service.icon} text-xl text-white`}></i>
                    </div>
                  </div>
                </div>

                <div className="p-6 md:p-8 flex flex-col flex-grow">
                  <div className="text-center mb-6">
                    <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-2">{service.title}</h3>
                    <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-4">{service.description}</p>
                    
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4 text-sm">
                      <span className="font-semibold text-orange-600">{service.price}</span>
                      <span className="text-gray-500 flex items-center justify-center sm:justify-start">
                        <i className="ri-time-line mr-1"></i>
                        {service.duration}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6 flex-grow">
                    <h4 className="font-semibold text-gray-800 text-sm">What's Included:</h4>
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <i className="ri-check-line text-green-500 text-sm"></i>
                        <span className="text-sm text-gray-600">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => setShowBookingModal(true)}
                    className="w-full bg-orange-600 hover:bg-orange-700 text-white py-3 px-4 rounded-lg font-semibold transition-all duration-300 hover-shadow-lg hover:scale-105 flex items-center justify-center space-x-2 whitespace-nowrap cursor-pointer mt-auto"
                  >
                    <i className="ri-calendar-line"></i>
                    <span>Book Now</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-8 md:mt-12">
            <div className="bg-orange-50 rounded-xl p-6 md:p-8 max-w-4xl mx-auto">
              <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-800 mb-3 md:mb-4">
                Need a Custom Service?
              </h3>
              <p className="text-sm sm:text-base text-gray-600 mb-4 md:mb-6 leading-relaxed">
                We offer customized chef services for special occasions, dietary requirements, and unique culinary experiences. Contact us to discuss your specific needs.
              </p>
              <button
                onClick={() => setShowBookingModal(true)}
                className="bg-orange-600 hover:bg-orange-700 text-white px-6 sm:px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg flex items-center space-x-2 mx-auto whitespace-nowrap cursor-pointer"
              >
                <i className="ri-phone-line"></i>
                <span>Contact Us</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Chef Booking Modal */}
      {showBookingModal && (
        <ChefBookingModal onClose={() => setShowBookingModal(false)} />
      )}
    </>
  );
}
