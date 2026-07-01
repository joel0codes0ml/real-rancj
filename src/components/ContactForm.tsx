import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, Send, CheckCircle2 } from 'lucide-react';
import { COMPANY_INFO, PROPERTIES } from '../data';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [propertyInterest, setPropertyInterest] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate API Submission
    setIsSubmitted(true);
    
    // Auto clear form after successful submission view
    setName('');
    setPhone('');
    setEmail('');
    setPropertyInterest('');
    setMessage('');
  };

  const whatsappInquiryText = `Hello Real Ranch Properties, I am writing to inquire about your available land plots and properties. Please assign a consultant to contact me.`;
  const whatsappUrl = `https://wa.me/254727136839?text=${encodeURIComponent(whatsappInquiryText)}`;

  return (
    <section 
      id="contact" 
      className="py-20 bg-white relative scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-gold font-bold text-xs uppercase tracking-[0.25em] block">
            Get In Touch
          </span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-forest-dark leading-tight">
            Consult With Our Experts
          </h2>
          <div className="h-1 w-20 bg-gold mx-auto rounded-full" />
          <p className="text-gray-500 text-sm font-light leading-relaxed">
            Ready to secure your property or have a general query? Reach out today. Our professional Nairobi consultants are available 24/7.
          </p>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Form Section */}
          <div className="lg:col-span-7 bg-cream p-6 sm:p-10 rounded-2xl border border-gold/15 shadow-xl shadow-forest/5 flex flex-col justify-center">
            
            {!isSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-heading text-xl font-bold text-forest-dark border-b border-gold/10 pb-3">
                  Send Us a Message
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1">Your Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Mwangi Kamau"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-white border border-gold/20 rounded-lg px-4 py-3 text-sm font-medium focus:ring-1 focus:ring-gold focus:border-gold focus:outline-none text-gray-800"
                    />
                  </div>

                  {/* Phone Input */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1">Phone Number (KES)</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="e.g. +254 712 345678"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-white border border-gold/20 rounded-lg px-4 py-3 text-sm font-medium focus:ring-1 focus:ring-gold focus:border-gold focus:outline-none text-gray-800"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Email Input */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1">Email Address</label>
                    <input 
                      type="email" 
                      required
                      placeholder="e.g. user@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-white border border-gold/20 rounded-lg px-4 py-3 text-sm font-medium focus:ring-1 focus:ring-gold focus:border-gold focus:outline-none text-gray-800"
                    />
                  </div>

                  {/* Property Interest Dropdown */}
                  <div>
                    <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1">Property of Interest</label>
                    <select
                      value={propertyInterest}
                      onChange={(e) => setPropertyInterest(e.target.value)}
                      required
                      className="w-full bg-white border border-gold/20 rounded-lg px-4 py-3 text-sm font-medium focus:ring-1 focus:ring-gold focus:border-gold focus:outline-none text-gray-800 cursor-pointer"
                    >
                      <option value="">-- Choose Option --</option>
                      <option value="General Query">General Real Estate Query</option>
                      {PROPERTIES.map((prop) => (
                        <option key={prop.id} value={prop.title}>
                          {prop.title} ({prop.location})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Message Box */}
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-500 block mb-1">Your Detailed Message</label>
                  <textarea 
                    rows={4}
                    required
                    placeholder="Describe what you are looking for (budget, preferred location, viewing date)..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-white border border-gold/20 rounded-lg px-4 py-3 text-sm font-medium focus:ring-1 focus:ring-gold focus:border-gold focus:outline-none text-gray-800"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full bg-forest hover:bg-forest-light text-white font-bold text-xs uppercase tracking-widest py-3.5 rounded-lg flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-forest/15"
                >
                  <Send className="w-4 h-4" />
                  Submit Request
                </button>
              </form>
            ) : (
              /* Success State Card */
              <div className="text-center py-8 px-4 space-y-6 animate-fadeIn">
                <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading text-2xl font-bold text-forest">Thank You, Request Received!</h3>
                  <p className="text-sm text-gray-600 max-w-md mx-auto font-light leading-relaxed">
                    Your inquiry has been successfully logged. A dedicated senior consultant from Real Ranch Properties will call you within the next 30 minutes.
                  </p>
                </div>
                
                <hr className="border-gold/20 max-w-sm mx-auto" />

                <div className="space-y-3">
                  <p className="text-xs text-gray-400 font-bold uppercase tracking-wider">Need Immediate Action?</p>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] hover:bg-[#20BA56] text-white font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-lg transition-all shadow-md"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Chat on WhatsApp Now
                  </a>
                </div>

                <button
                  onClick={() => setIsSubmitted(false)}
                  className="text-xs font-semibold text-gray-400 hover:text-gold transition-colors block mx-auto underline mt-2"
                >
                  Submit another message
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Address and Map */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Office Info Details */}
            <div className="bg-forest text-white p-6 rounded-2xl border border-gold/20 shadow-xl space-y-5">
              <h3 className="font-heading text-lg font-bold text-gold">Real Ranch Headquarters</h3>
              
              <div className="space-y-4">
                <div className="flex gap-3 text-sm">
                  <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gold-light">Physical Location</p>
                    <p className="text-xs text-white/80 font-light leading-relaxed mt-0.5">{COMPANY_INFO.address}</p>
                  </div>
                </div>

                <div className="flex gap-3 text-sm">
                  <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gold-light">Hotline Contact</p>
                    <p className="text-xs text-white/80 font-mono mt-0.5">{COMPANY_INFO.phone}</p>
                  </div>
                </div>

                <div className="flex gap-3 text-sm">
                  <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gold-light">Official Email</p>
                    <p className="text-xs text-white/80 font-mono mt-0.5">{COMPANY_INFO.email}</p>
                  </div>
                </div>

                <div className="flex gap-3 text-sm">
                  <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-gold-light">Availability</p>
                    <p className="text-xs text-white/80 font-light mt-0.5">{COMPANY_INFO.openHours}</p>
                  </div>
                </div>
              </div>

              <div className="h-[1px] bg-white/10" />

              <a
                href={`https://wa.me/254727136839`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-white/5 border border-white/20 hover:border-gold hover:bg-gold hover:text-forest-dark text-white font-bold text-xs uppercase tracking-wider py-3 rounded-lg flex items-center justify-center gap-2 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                Chat WhatsApp Hotlines
              </a>
            </div>

            {/* Google Map Iframe Card */}
            <div className="flex-1 min-h-[220px] rounded-2xl overflow-hidden border border-gold/10 shadow-lg relative bg-gray-100">
              <iframe
                title="Real Ranch Properties - Venus Complex Nairobi location map"
                src="https://maps.google.com/maps?q=Venus%20Complex,%20Nairobi,%20Kenya&t=&z=14&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
