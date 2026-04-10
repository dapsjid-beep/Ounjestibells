
export default function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              Meet Chef Titi
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Chef Titi Bello brings over 25 years of culinary expertise to AfroFeast. Born and raised in Lagos, Nigeria, she learned the art of traditional African cooking from her grandmother, who passed down recipes that had been in the family for generations.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              After training in prestigious culinary schools in Lagos and London, Chef Titi founded AfroFeast with a mission to share authentic Nigerian and intercontinental flavors with food lovers everywhere. Every dish we serve tells a story of tradition, family, and love.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">25+</div>
                <div className="text-gray-600">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">500+</div>
                <div className="text-gray-600">Happy Customers</div>
              </div>
            </div>

            <button className="bg-orange-600 text-white px-8 py-3 rounded-lg hover:bg-orange-700 transition-colors font-semibold whitespace-nowrap cursor-pointer">
              Book Chef Titi's Service
            </button>
          </div>

          <div className="relative">
            <img 
              src="https://static.readdy.ai/image/498db38d60e5e09c4bebbb1ed11634a9/96d16bfa42d44abdd96c42b5665b934f.jfif"
              alt="Chef Titi Bello"
              className="w-full rounded-2xl shadow-lg"
            />
            <div className="absolute -bottom-6 -left-6 bg-orange-600 text-white p-6 rounded-xl shadow-lg">
              <div className="text-2xl font-bold mb-1">Chef Titi</div>
              <div className="text-sm">Head Chef & Founder</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
