import { useState } from "react";

function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Simulate API call
        setTimeout(() => setSubmitted(true), 1000);
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center bg-gray-900 text-white p-8">
            <div className="w-full max-w-lg bg-gray-800 p-8 rounded-2xl shadow-2xl border border-gray-700">
                <h1 className="text-3xl font-bold mb-2 text-center">Contact Us</h1>
                <p className="text-gray-400 text-center mb-8">Have questions? We'd love to hear from you.</p>

                {submitted ? (
                    <div className="bg-green-600 p-4 rounded-lg text-center animate-pulse">
                        <h2 className="font-bold text-xl">Message Sent!</h2>
                        <p>We'll get back to you shortly.</p>
                        <button
                            onClick={() => setSubmitted(false)}
                            className="mt-4 text-sm underline hover:text-gray-200"
                        >
                            Send another
                        </button>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Name</label>
                            <input
                                type="text"
                                required
                                className="w-full p-3 bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition text-white"
                                placeholder="John Doe"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Email</label>
                            <input
                                type="email"
                                required
                                className="w-full p-3 bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition text-white"
                                placeholder="john@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-300 mb-1">Message</label>
                            <textarea
                                required
                                rows="4"
                                className="w-full p-3 bg-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition text-white"
                                placeholder="How can we help?"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full py-3 bg-yellow-500 text-black font-bold rounded-lg hover:bg-yellow-400 transition transform hover:scale-[1.02]"
                        >
                            Send Message
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}

export default Contact;
