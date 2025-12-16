"use client"
import React from 'react';
import { useForm } from 'react-hook-form';
import { Mail, Phone, Instagram } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';



const ContactPage = () => {
  const { darkMode } = useTheme();

  // Initialize react-hook-form
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    },
    mode: 'onChange' // Validate on change for immediate feedback
  });

  // Form submission handler
  const onSubmit = async (data) => {
    try {
      // Here you would typically send data to your backend
      console.log('Form data submitted:', data);
      
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      alert('Thank you for your message! We will get back to you soon.');
      reset(); // Clear form after successful submission
    } catch (error) {
      alert('There was an error submitting your form. Please try again.');
    }
  };

  return (
    <div className={`min-h-screen pt-24 pb-16 transition-colors ${
      darkMode ? 'bg-black' : 'bg-white'
    }`}>
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className={`text-5xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Get in Touch
            </h1>
            <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
              Let's create something beautiful together
            </p>
          </div>

          {/* Form with react-hook-form integration */}
          <div className="grid md:grid-cols-2 gap-8">
            <form 
              onSubmit={handleSubmit(onSubmit)} 
              className={`rounded-2xl p-8 border ${
                darkMode 
                  ? 'bg-gradient-to-br from-gray-900 to-black border-white/10' 
                  : 'bg-gradient-to-br from-gray-50 to-white border-gray-200'
              }`}
              noValidate // Disable HTML5 validation to use react-hook-form validation
            >
              <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                Send us a message
              </h3>
              
              <div className="space-y-4">
                {/* Name Field */}
                <div>
                  <input 
                    type="text" 
                    placeholder="Your Name"
                    {...register('name', { 
                      required: 'Name is required',
                      minLength: { 
                        value: 2, 
                        message: 'Name must be at least 2 characters' 
                      }
                    })}
                    className={`w-full px-4 py-3 rounded-lg placeholder-gray-500 focus:outline-none transition-colors ${
                      darkMode 
                        ? 'bg-white/5 border text-white' 
                        : 'bg-white border text-gray-900'
                    } ${errors.name 
                      ? 'border-red-500 focus:border-red-500' 
                      : darkMode 
                        ? 'border-white/10 focus:border-orange-500' 
                        : 'border-gray-300 focus:border-orange-500'
                    }`}
                    aria-invalid={errors.name ? "true" : "false"}
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-500" role="alert">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <input 
                    type="email" 
                    placeholder="Your Email"
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    className={`w-full px-4 py-3 rounded-lg placeholder-gray-500 focus:outline-none transition-colors ${
                      darkMode 
                        ? 'bg-white/5 border text-white' 
                        : 'bg-white border text-gray-900'
                    } ${errors.email 
                      ? 'border-red-500 focus:border-red-500' 
                      : darkMode 
                        ? 'border-white/10 focus:border-orange-500' 
                        : 'border-gray-300 focus:border-orange-500'
                    }`}
                    aria-invalid={errors.email ? "true" : "false"}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500" role="alert">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Phone Field */}
                <div>
                  <input 
                    type="tel" 
                    placeholder="Phone Number"
                    {...register('phone', { 
                      pattern: {
                        value: /^[\+]?[1-9][\d]{0,15}$/,
                        message: 'Invalid phone number'
                      }
                    })}
                    className={`w-full px-4 py-3 rounded-lg placeholder-gray-500 focus:outline-none transition-colors ${
                      darkMode 
                        ? 'bg-white/5 border text-white' 
                        : 'bg-white border text-gray-900'
                    } ${errors.phone 
                      ? 'border-red-500 focus:border-red-500' 
                      : darkMode 
                        ? 'border-white/10 focus:border-orange-500' 
                        : 'border-gray-300 focus:border-orange-500'
                    }`}
                    aria-invalid={errors.phone ? "true" : "false"}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-sm text-red-500" role="alert">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                {/* Service Selection */}
                <div>
                  <select 
                    {...register('service', { 
                      required: 'Please select a service' 
                    })}
                    className={`w-full px-4 py-3 rounded-lg focus:outline-none transition-colors ${
                      darkMode 
                        ? 'bg-white/5 border text-white' 
                        : 'bg-white border text-gray-900'
                    } ${errors.service 
                      ? 'border-red-500 focus:border-red-500' 
                      : darkMode 
                        ? 'border-white/10 focus:border-orange-500' 
                        : 'border-gray-300 focus:border-orange-500'
                    }`}
                    aria-invalid={errors.service ? "true" : "false"}
                  >
                    <option value="">Select Service</option>
                    <option value="wedding">Wedding Photography</option>
                    <option value="portrait">Portrait Session</option>
                    <option value="event">Event Coverage</option>
                    <option value="commercial">Commercial Work</option>
                  </select>
                  {errors.service && (
                    <p className="mt-1 text-sm text-red-500" role="alert">
                      {errors.service.message}
                    </p>
                  )}
                </div>

                {/* Message Field */}
                <div>
                  <textarea 
                    placeholder="Tell us about your project"
                    rows="4"
                    {...register('message', { 
                      required: 'Message is required',
                      minLength: { 
                        value: 10, 
                        message: 'Message must be at least 10 characters' 
                      },
                      maxLength: { 
                        value: 1000, 
                        message: 'Message must be less than 1000 characters' 
                      }
                    })}
                    className={`w-full px-4 py-3 rounded-lg placeholder-gray-500 focus:outline-none transition-colors resize-none ${
                      darkMode 
                        ? 'bg-white/5 border text-white' 
                        : 'bg-white border text-gray-900'
                    } ${errors.message 
                      ? 'border-red-500 focus:border-red-500' 
                      : darkMode 
                        ? 'border-white/10 focus:border-orange-500' 
                        : 'border-gray-300 focus:border-orange-500'
                    }`}
                    aria-invalid={errors.message ? "true" : "false"}
                  />
                  {errors.message && (
                    <p className="mt-1 text-sm text-red-500" role="alert">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className={`w-full py-3 text-white font-semibold rounded-lg transition-all ${
                    isSubmitting 
                      ? 'bg-gradient-to-r from-gray-500 to-gray-600 cursor-not-allowed' 
                      : 'bg-gradient-to-r from-orange-500 to-pink-500 hover:shadow-lg hover:shadow-orange-500/50'
                  }`}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>

            {/* Contact Information Section (unchanged) */}
            <div className="space-y-6">
              <div className={`rounded-2xl p-8 border ${
                darkMode 
                  ? 'bg-gradient-to-br from-gray-900 to-black border-white/10' 
                  : 'bg-gradient-to-br from-gray-50 to-white border-gray-200'
              }`}>
                <h3 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <div className={`text-sm mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Email
                      </div>
                      <div className={darkMode ? 'text-white' : 'text-gray-900'}>
                        hello@doshombrestudio.com
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                      <Phone className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <div className={`text-sm mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Phone
                      </div>
                      <div className={darkMode ? 'text-white' : 'text-gray-900'}>
                        +1 (555) 123-4567
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                      <Instagram className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                      <div className={`text-sm mb-1 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        Instagram
                      </div>
                      <div className={darkMode ? 'text-white' : 'text-gray-900'}>
                        @doshombrestudio
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className={`rounded-2xl p-8 border ${
                darkMode 
                  ? 'bg-gradient-to-br from-orange-500/20 to-pink-500/20 border-orange-500/20' 
                  : 'bg-gradient-to-br from-orange-100 to-pink-100 border-orange-200'
              }`}>
                <h4 className={`text-xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Business Hours
                </h4>
                <div className={`space-y-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>By Appointment</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;