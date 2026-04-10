
import { useState } from 'react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    setIsSubmitting(true);
    
    try {
      const formData = new FormData();
      formData.append('email', email);

      const response = await fetch('https://readdy.ai/api/form/submit/newsletter-subscription-ounjetbells', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        setIsSubmitted(true);
        setEmail('');
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      console.error('Error submitting newsletter:', error);
      alert('Failed to subscribe. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-orange-600 to-red-600">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Stay Connected with Ọ̀unjẹ́ TBells
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Get exclusive recipes, cooking tips, and special offers delivered to your inbox
          </p>
        </div>

        {isSubmitted ? (
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 max-w-md mx-auto">
            <i className="ri-check-line text-4xl text-green-300 mb-4"></i>
            <h3 className="text-xl font-semibold text-white mb-2">Thank You!</h3>
            <p className="text-orange-100">You've successfully subscribed to our newsletter.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto" data-readdy-form id="newsletter-subscription">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-300"
                required
                disabled={isSubmitting}
              />
              <button
                type="submit"
                disabled={isSubmitting || !email.trim()}
                className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <i className="ri-loader-4-line animate-spin mr-2"></i>
                    Subscribing...
                  </>
                ) : (
                  'Subscribe Now'
                )}
              </button>
            </div>
          </form>
        )}

        <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-8">
          <button className="bg-white text-orange-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap">
            View Our Menu
          </button>
          
          <div className="flex items-center gap-6">
            <a href="#" className="text-white hover:text-orange-200 transition-colors">
              <i className="ri-facebook-fill text-2xl"></i>
            </a>
            <a href="#" className="text-white hover:text-orange-200 transition-colors">
              <i className="ri-instagram-line text-2xl"></i>
            </a>
            <a href="#" className="text-white hover:text-orange-200 transition-colors">
              <i className="ri-twitter-line text-2xl"></i>
            </a>
            <a href="#" className="text-white hover:text-orange-200 transition-colors">
              <i className="ri-youtube-line text-2xl"></i>
            </a>
          </div>
        </div>

        <div className="mt-8 text-orange-100 text-sm">
          <p>Join over 5,000 food lovers who get our weekly updates!</p>
        </div>
      </div>
    </section>
  );
}
