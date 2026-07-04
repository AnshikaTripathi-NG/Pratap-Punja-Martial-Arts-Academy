import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin, FiClock, FiSend, FiMessageCircle, FiNavigation, FiUser, FiFileText } from 'react-icons/fi';
import { useData } from '../../context/DataContext';

export default function ContactPage() {
  const { siteSettings, courses, setAdmissions, admissions, setMessages, messages } = useData();
  const { contactInfo } = siteSettings;

  const [admissionForm, setAdmissionForm] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    course: '',
    message: '',
  });
  const [admissionSubmitted, setAdmissionSubmitted] = useState(false);

  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [activeForm, setActiveForm] = useState<'admission' | 'contact'>('admission');

  const handleAdmissionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newAdmission = {
      id: Date.now().toString(),
      ...admissionForm,
      status: 'pending' as const,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setAdmissions([...admissions, newAdmission]);
    setAdmissionSubmitted(true);
    setAdmissionForm({ name: '', email: '', phone: '', age: '', course: '', message: '' });
    setTimeout(() => setAdmissionSubmitted(false), 3000);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newMessage = {
      id: Date.now().toString(),
      ...contactForm,
      read: false,
      createdAt: new Date().toISOString().split('T')[0],
    };
    setMessages([...messages, newMessage]);
    setContactSubmitted(true);
    setContactForm({ name: '', email: '', subject: '', message: '' });
    setTimeout(() => setContactSubmitted(false), 3000);
  };

  return (
    <>
      <section className="pt-28 pb-16 gradient-hero">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold text-white mb-4"
          >
            Join Us
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-lg max-w-2xl mx-auto"
          >
            Begin your martial arts journey with us today
          </motion.p>
        </div>
      </section>

      <section className="py-16 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex gap-2 mb-6">
                <button
                  onClick={() => setActiveForm('admission')}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-colors ${
                    activeForm === 'admission'
                      ? 'bg-royal-blue text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <FiUser size={16} /> Apply for Admission
                </button>
                <button
                  onClick={() => setActiveForm('contact')}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-colors ${
                    activeForm === 'contact'
                      ? 'bg-royal-blue text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <FiFileText size={16} /> Send a Message
                </button>
              </div>

              {activeForm === 'admission' && (
                <>
                  {admissionSubmitted && (
                    <div className="mb-6 p-4 bg-india-green/10 border border-india-green/20 rounded-lg text-india-green font-medium">
                      Application submitted successfully! We will contact you soon.
                    </div>
                  )}
                  <form onSubmit={handleAdmissionSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={admissionForm.name}
                          onChange={(e) => setAdmissionForm({ ...admissionForm, name: e.target.value })}
                          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-royal-blue/20"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                        <input
                          type="email"
                          required
                          value={admissionForm.email}
                          onChange={(e) => setAdmissionForm({ ...admissionForm, email: e.target.value })}
                          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-royal-blue/20"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                        <input
                          type="tel"
                          required
                          value={admissionForm.phone}
                          onChange={(e) => setAdmissionForm({ ...admissionForm, phone: e.target.value })}
                          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-royal-blue/20"
                          placeholder="+91 XXXXX XXXXX"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Age *</label>
                        <input
                          type="number"
                          required
                          min="3"
                          max="100"
                          value={admissionForm.age}
                          onChange={(e) => setAdmissionForm({ ...admissionForm, age: e.target.value })}
                          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-royal-blue/20"
                          placeholder="Your age"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Select Course *</label>
                      <select
                        required
                        value={admissionForm.course}
                        onChange={(e) => setAdmissionForm({ ...admissionForm, course: e.target.value })}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-royal-blue/20 bg-white"
                      >
                        <option value="">Choose a course</option>
                        {courses
                          .filter((c) => c.published)
                          .map((c) => (
                            <option key={c.id} value={c.name}>
                              {c.name}
                            </option>
                          ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                      <textarea
                        rows={4}
                        value={admissionForm.message}
                        onChange={(e) => setAdmissionForm({ ...admissionForm, message: e.target.value })}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-royal-blue/20 resize-none"
                        placeholder="Tell us about your martial arts experience..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full px-6 py-4 bg-saffron text-white font-bold rounded-lg hover:bg-saffron-dark transition-colors flex items-center justify-center gap-2"
                    >
                      <FiSend /> Submit Application
                    </button>
                  </form>
                </>
              )}

              {activeForm === 'contact' && (
                <>
                  {contactSubmitted && (
                    <div className="mb-6 p-4 bg-india-green/10 border border-india-green/20 rounded-lg text-india-green font-medium">
                      Message sent successfully! We will get back to you soon.
                    </div>
                  )}
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-royal-blue/20"
                          placeholder="Your name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                        <input
                          type="email"
                          required
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-royal-blue/20"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Subject *</label>
                      <input
                        type="text"
                        required
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-royal-blue/20"
                        placeholder="What is your enquiry about?"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Message *</label>
                      <textarea
                        rows={5}
                        required
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-royal-blue/20 resize-none"
                        placeholder="Write your message here..."
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full px-6 py-4 bg-royal-blue text-white font-bold rounded-lg hover:bg-royal-blue-dark transition-colors flex items-center justify-center gap-2"
                    >
                      <FiMessageCircle /> Send Message
                    </button>
                  </form>
                </>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h2 className="text-2xl font-bold text-royal-blue-dark mb-6">Contact Information</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                    <div className="w-12 h-12 bg-royal-blue/10 rounded-full flex items-center justify-center shrink-0">
                      <FiPhone className="text-royal-blue" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Phone</h4>
                      <p className="text-gray-600">{contactInfo.phone}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                    <div className="w-12 h-12 bg-india-green/10 rounded-full flex items-center justify-center shrink-0">
                      <FiMessageCircle className="text-india-green" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">WhatsApp</h4>
                      <p className="text-gray-600">{contactInfo.whatsapp}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                    <div className="w-12 h-12 bg-saffron/10 rounded-full flex items-center justify-center shrink-0">
                      <FiMail className="text-saffron" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Email</h4>
                      <p className="text-gray-600">{contactInfo.email}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                    <div className="w-12 h-12 bg-royal-blue/10 rounded-full flex items-center justify-center shrink-0">
                      <FiClock className="text-royal-blue" size={20} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800">Opening Hours</h4>
                      <p className="text-gray-600">{contactInfo.openingHours}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-royal-blue-dark mb-4 flex items-center gap-2">
                  <FiMapPin className="text-saffron" /> Academy Location
                </h3>
                <div className="bg-white rounded-xl overflow-hidden shadow-sm">
                  {contactInfo.mapEmbedUrl && contactInfo.mapEmbedUrl.startsWith('https://www.google.com/maps') ? (
                    <iframe
                      src={contactInfo.mapEmbedUrl}
                      width="100%"
                      height="250"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Academy Location"
                    />
                  ) : (
                    <div className="w-full h-[250px] bg-gray-100 flex items-center justify-center text-gray-400">
                      <FiMapPin size={32} />
                    </div>
                  )}
                  <div className="p-4">
                    <p className="text-gray-600 text-sm mb-3">{contactInfo.address}</p>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(contactInfo.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-royal-blue text-white rounded-lg hover:bg-royal-blue-dark transition-colors text-sm font-medium"
                    >
                      <FiNavigation size={14} /> Get Directions
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
