function About() {
    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center bg-gray-900 text-white p-8">
            <div className="max-w-3xl text-center space-y-8">
                <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-red-600">
                    About JustShow
                </h1>
                <p className="text-xl text-gray-300 leading-relaxed">
                    Welcome to <span className="text-yellow-500 font-bold">JustShow</span>, your premier destination for booking movie tickets with ease and style.
                    We believe cinema is more than just watching a film—it's an experience.
                </p>

                <div className="grid md:grid-cols-3 gap-8 mt-12">
                    <div className="p-6 bg-gray-800 rounded-xl shadow-lg border border-gray-700 hover:border-yellow-500 transition">
                        <div className="text-4xl mb-4">🎬</div>
                        <h3 className="text-xl font-bold mb-2">Latest Movies</h3>
                        <p className="text-gray-400">Access the newest blockbusters immediately.</p>
                    </div>
                    <div className="p-6 bg-gray-800 rounded-xl shadow-lg border border-gray-700 hover:border-yellow-500 transition">
                        <div className="text-4xl mb-4">🎟️</div>
                        <h3 className="text-xl font-bold mb-2">Easy Booking</h3>
                        <p className="text-gray-400">Seamless seat selection process.</p>
                    </div>
                    <div className="p-6 bg-gray-800 rounded-xl shadow-lg border border-gray-700 hover:border-yellow-500 transition">
                        <div className="text-4xl mb-4">🍿</div>
                        <h3 className="text-xl font-bold mb-2">Best Experience</h3>
                        <p className="text-gray-400">Enjoy premium theatres near you.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;
