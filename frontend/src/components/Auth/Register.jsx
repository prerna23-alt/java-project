import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FaUser, FaEnvelope, FaLock, FaSpinner } from 'react-icons/fa';
import { authAPI } from '../../services/api'; // FIX: Correct import path

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    skills: [],
  });
  const [loading, setLoading] = useState(false);
  const [skillInput, setSkillInput] = useState('');
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addSkill = () => {
    if (skillInput.trim()) {
      setFormData((prev) => ({
        ...prev,
        skills: [...prev.skills, skillInput.trim()],
      }));
      setSkillInput('');
    }
  };

  const removeSkill = (index) => {
    setFormData((prev) => ({
      ...prev,
      skills: prev.skills.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim()) {
      toast.error('Name is required');
      return;
    }

    if (!formData.email.trim()) {
      toast.error('Email is required');
      return;
    }

    if (!formData.password.trim()) {
      toast.error('Password is required');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (formData.password.length < 8) {
      toast.error('Password must be at least 8 characters long');
      return;
    }

    if (formData.skills.length === 0) {
      toast.error('Please add at least one skill');
      return;
    }

    setLoading(true);

    try {
      console.log('Sending registration data:', formData);

      const response = await authAPI.register(formData);

      console.log('Response data:', response);

      if (response.success || response.status === 'success') {
        toast.success('Registration successful! Please login.');
        navigate('/login');
      } else {
        toast.error(response.message || 'Registration failed');
      }
    } catch (error) {
      console.error('Registration error:', error);
      toast.error('Error: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-moon-darkest via-moon-dark to-moon-magenta py-12">
      <motion.div
        className="w-full max-w-md"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className="relative bg-white/10 backdrop-blur-md rounded-3xl shadow-moon-xl border border-white/20 p-8"
          variants={itemVariants}
        >
          <motion.h1
            className="text-4xl font-bold text-white mb-2 text-center"
            variants={itemVariants}
          >
            Create Account
          </motion.h1>
          <motion.p
            className="text-moon-light text-center mb-8"
            variants={itemVariants}
          >
            Join Query2Skill Community
          </motion.p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <motion.div variants={itemVariants}>
              <label className="block text-moon-light mb-2 font-medium">
                Full Name
              </label>
              <div className="relative">
                <FaUser className="absolute left-4 top-4 text-moon-light-blue" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-moon-light/50 focus:outline-none focus:border-moon-light-blue focus:bg-white/20 transition-all"
                  placeholder="John Doe"
                  required
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-moon-light mb-2 font-medium">
                Email Address
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-4 text-moon-light-blue" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-moon-light/50 focus:outline-none focus:border-moon-light-blue focus:bg-white/20 transition-all"
                  placeholder="your@email.com"
                  required
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-moon-light mb-2 font-medium">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-4 top-4 text-moon-light-blue" />
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-moon-light/50 focus:outline-none focus:border-moon-light-blue focus:bg-white/20 transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-moon-light mb-2 font-medium">
                Confirm Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-4 top-4 text-moon-light-blue" />
                <input
                  type="password"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-moon-light/50 focus:outline-none focus:border-moon-light-blue focus:bg-white/20 transition-all"
                  placeholder="••••••••"
                  required
                />
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <label className="block text-moon-light mb-2 font-medium">
                Add Skills
              </label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={skillInput}
                  onChange={(e) => setSkillInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                  className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-moon-light/50 focus:outline-none focus:border-moon-light-blue transition-all"
                  placeholder="e.g., JavaScript, React"
                />
                <button
                  type="button"
                  onClick={addSkill}
                  className="px-4 py-2 bg-moon-light-blue text-white rounded-lg hover:bg-moon-magenta transition-all"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    className="bg-moon-light-blue/30 text-moon-light px-3 py-1 rounded-full text-sm flex items-center gap-2"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => removeSkill(index)}
                      className="text-moon-light hover:text-white"
                    >
                      ×
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl font-semibold text-white transition-all duration-300 relative overflow-hidden group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              variants={itemVariants}
              style={{
                background: 'linear-gradient(135deg, #6667AB 0%, #7B337E 100%)',
              }}
            >
              <div className="relative flex items-center justify-center">
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin mr-2" />
                    Creating account...
                  </>
                ) : (
                  'Create Account'
                )}
              </div>
            </motion.button>

            <motion.p
              className="text-center text-moon-light"
              variants={itemVariants}
            >
              Already have an account?{' '}
              <a
                href="/login"
                className="text-moon-light-blue font-semibold hover:text-moon-light transition"
              >
                Sign in
              </a>
            </motion.p>
          </form>
        </motion.div>
      </motion.div>
    </div>
  );
}