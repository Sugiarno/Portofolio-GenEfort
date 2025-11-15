import React, { useState } from 'react';
import { LinkedinIcon } from './icons/LinkedinIcon';
import { MailIcon } from './icons/MailIcon';

const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you would handle form submission here
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20">
      <h2 className="text-4xl font-bold text-center mb-4 text-white">Get In Touch</h2>
      <p className="text-center text-gray-400 mb-12">Have a project in mind or just want to say hi? Feel free to reach out.</p>
      
      <div className="max-w-3xl mx-auto flex flex-col md:flex-row gap-12">
        <div className="flex-1">
          {submitted ? (
            <div className="bg-gray-800 p-8 rounded-lg text-center h-full flex items-center justify-center">
              <p className="text-xl text-green-400">Thank you! Your message has been sent.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Name</label>
                <input type="text" id="name" required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                <input type="email" id="email" required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                <textarea id="message" rows={4} required className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-shadow"></textarea>
              </div>
              <button type="submit" className="w-full px-8 py-3 bg-cyan-500 text-white font-semibold rounded-lg shadow-lg hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75 transition-transform transform hover:scale-105 duration-300">
                Send Message
              </button>
            </form>
          )}
        </div>
        <div className="flex-shrink-0 md:w-1/3 text-center md:text-left">
          <h3 className="text-xl font-semibold mb-4 text-white">Contact Info</h3>
          <div className="space-y-3 text-gray-400">
            <p><strong>Email:</strong><br/> sugiarnopanggalo1802@gmail.com</p>
            <p><strong>Phone:</strong><br/> +62-81245458302</p>
          </div>
          <h3 className="text-xl font-semibold my-4 text-white">Find me on</h3>
          <div className="flex justify-center md:justify-start space-x-6">
            <a href="https://www.linkedin.com/in/sugiarno-panggalo/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300"><LinkedinIcon className="w-8 h-8" /></a>
            <a href="mailto:sugiarnopanggalo1802@gmail.com" className="text-gray-400 hover:text-cyan-400 transition-colors duration-300"><MailIcon className="w-8 h-8" /></a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;