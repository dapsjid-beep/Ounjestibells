
import { useState, useEffect } from 'react';

export default function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Adebayo Johnson',
      location: 'Lagos, Nigeria',
      rating: 5,
      text: 'The jollof rice here is absolutely incredible! It tastes just like my grandmother used to make. The flavors are authentic and the portions are generous.',
      image: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20smiling%20Nigerian%20man%20in%20his%2030s%20wearing%20a%20blue%20shirt%2C%20clean%20background%2C%20business%20portrait%20style&width=400&height=400&seq=testimonial-adebayo&orientation=squarish',
      dish: 'Jollof Rice Special'
    },
    {
      id: 2,
      name: 'Fatima Abdullahi',
      location: 'Abuja, Nigeria',
      rating: 5,
      text: 'I ordered the egusi soup for my family gathering and everyone was impressed. The chef service was professional and the food was restaurant quality.',
      image: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20smiling%20Nigerian%20woman%20in%20her%2020s%20wearing%20a%20white%20blouse%2C%20clean%20background%2C%20business%20portrait%20style&width=400&height=400&seq=testimonial-fatima&orientation=squarish',
      dish: 'Egusi Soup & Pounded Yam'
    },
    {
      id: 3,
      name: 'Chinedu Okafor',
      location: 'Port Harcourt, Nigeria',
      rating: 5,
      text: 'The suya is perfectly spiced and the meat is so tender. This is definitely the best Nigerian food delivery service I have tried.',
      image: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20smiling%20Nigerian%20man%20in%20his%2040s%20wearing%20a%20green%20shirt%2C%20clean%20background%2C%20business%20portrait%20style&width=400&height=400&seq=testimonial-chinedu&orientation=squarish',
      dish: 'Suya Platter'
    },
    {
      id: 4,
      name: 'Blessing Okoro',
      location: 'Enugu, Nigeria',
      rating: 5,
      text: 'The cooking class was amazing! I learned so much about traditional Nigerian cooking techniques. The chef was patient and knowledgeable.',
      image: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20smiling%20Nigerian%20woman%20in%20her%2030s%20wearing%20a%20yellow%20top%2C%20clean%20background%2C%20business%20portrait%20style&width=400&height=400&seq=testimonial-blessing&orientation=squarish',
      dish: 'Cooking Classes'
    },
    {
      id: 5,
      name: 'Ibrahim Musa',
      location: 'Kano, Nigeria',
      rating: 5,
      text: 'Excellent catering service for our wedding. The food was delicious and the presentation was beautiful. All our guests were impressed.',
      image: 'https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20smiling%20Nigerian%20man%20in%20his%2030s%20wearing%20a%20white%20shirt%2C%20clean%20background%2C%20business%20portrait%20style&width=400&height=400&seq=testimonial-ibrahim&orientation=squarish',
      dish: 'Event Catering'
    }
  ];

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="section-padding bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-3 md:mb-4">
            What Our <span className="text-orange-600">Customers Say</span>
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Read authentic reviews from our satisfied customers who have experienced the taste of traditional Nigerian cuisine.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white rounded-2xl shadow-xl p-6 sm:p-8 md:p-12">
            {/* Navigation Arrows */}
            <button
              onClick={prevTestimonial}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 hover:bg-orange-200 rounded-full flex items-center justify-center transition-colors cursor-pointer"
            >
              <i className="ri-arrow-left-line text-orange-600 text-lg sm:text-xl"></i>
            </button>
            <button
              onClick={nextTestimonial}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-orange-100 hover:bg-orange-200 rounded-full flex items-center justify-center transition-colors cursor-pointer"
            >
              <i className="ri-arrow-right-line text-orange-600 text-lg sm:text-xl"></i>
            </button>

            {/* Testimonial Content */}
            <div className="text-center px-4 sm:px-8 md:px-16">
              <div className="mb-6 md:mb-8">
                <img
                  src={testimonials[currentTestimonial].image}
                  alt={testimonials[currentTestimonial].name}
                  className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full mx-auto mb-4 object-cover border-4 border-orange-100"
                  loading="lazy"
                />
                <div className="flex justify-center mb-4">
                  {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                    <i key={i} className="ri-star-fill text-yellow-400 text-lg sm:text-xl"></i>
                  ))}
                </div>
              </div>

              <blockquote className="text-base sm:text-lg md:text-xl text-gray-700 mb-6 md:mb-8 leading-relaxed italic">
                "{testimonials[currentTestimonial].text}"
              </blockquote>

              <div className="space-y-2">
                <h4 className="text-lg sm:text-xl font-bold text-gray-800">
                  {testimonials[currentTestimonial].name}
                </h4>
                <p className="text-sm sm:text-base text-gray-600">
                  {testimonials[currentTestimonial].location}
                </p>
                <p className="text-xs sm:text-sm text-orange-600 font-semibold">
                  Ordered: {testimonials[currentTestimonial].dish}
                </p>
              </div>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center space-x-2 mt-6 md:mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-colors cursor-pointer ${
                    index === currentTestimonial ? 'bg-orange-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-8 md:mt-12">
            <div className="text-center bg-white rounded-xl p-4 sm:p-6 shadow-lg">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-600 mb-2">500+</div>
              <div className="text-xs sm:text-sm text-gray-600">Happy Customers</div>
            </div>
            <div className="text-center bg-white rounded-xl p-4 sm:p-6 shadow-lg">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-600 mb-2">4.9</div>
              <div className="text-xs sm:text-sm text-gray-600">Average Rating</div>
            </div>
            <div className="text-center bg-white rounded-xl p-4 sm:p-6 shadow-lg">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-600 mb-2">50+</div>
              <div className="text-xs sm:text-sm text-gray-600">Menu Items</div>
            </div>
            <div className="text-center bg-white rounded-xl p-4 sm:p-6 shadow-lg">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-orange-600 mb-2">24/7</div>
              <div className="text-xs sm:text-sm text-gray-600">Service</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
