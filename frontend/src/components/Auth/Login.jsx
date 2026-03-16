import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { FaEnvelope, FaLock, FaSpinner } from 'react-icons/fa';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch('http://localhost:8080/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (data.success) {
        localStorage.setItem('token', data.data.token);
        localStorage.setItem('userId', data.data.userId);
        localStorage.setItem('user', JSON.stringify(data.data));
        toast.success('Login successful!');
        navigate('/dashboard');
      } else {
        toast.error(data.message || 'Login failed');
      }
    } catch (error) {
      toast.error('Error connecting to server');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-moon-darkest via-moon-dark to-moon-magenta">
      <motion.div
        className="w-full max-w-md"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className="absolute inset-0 overflow-hidden pointer-events-none"
        >
          <motion.div
            className="absolute w-72 h-72 bg-moon-light rounded-full mix-blend-multiply filter blur-3xl opacity-20"
            animate={{
              x: [-100, 100, -100],
              y: [-100, 50, -100],
            }}
            transition={{ duration: 8, repeat: Infinity }}
          />
          <motion.div
            className="absolute w-72 h-72 bg-moon-light-blue rounded-full mix-blend-multiply filter blur-3xl opacity-20"
            animate={{
              x: [100, -100, 100],
              y: [50, -100, 50],
            }}
            transition={{ duration: 8, repeat: Infinity, delay: 2 }}
          />
        </motion.div>

        <motion.div
          className="relative bg-white/10 backdrop-blur-md rounded-3xl shadow-moon-xl border border-white/20 p-8"
          variants={itemVariants}
        >
          <motion.h1
            className="text-4xl font-bold text-white mb-2 text-center"
            variants={itemVariants}
          >
            Welcome Back
          </motion.h1>
          <motion.p
            className="text-moon-light text-center mb-8"
            variants={itemVariants}
          >
            Sign in to Query2Skill
          </motion.p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <motion.div variants={itemVariants}>
              <label className="block text-moon-light mb-2 font-medium">
                Email Address
              </label>
              <div className="relative">
                <FaEnvelope className="absolute left-4 top-4 text-moon-light-blue" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-moon-light/50 focus:outline-none focus:border-moon-light-blue focus:bg-white/20 transition-all duration-300"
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
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-moon-light/50 focus:outline-none focus:border-moon-light-blue focus:bg-white/20 transition-all duration-300"
                  placeholder="••••••••"
                  required
                />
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
              <motion.div
                className="absolute inset-0 bg-white/20"
                initial={{ x: '-100%' }}
                whileHover={{ x: '100%' }}
                transition={{ duration: 0.5 }}
              />
              <div className="relative flex items-center justify-center">
                {loading ? (
                  <>
                    <FaSpinner className="animate-spin mr-2" />
                    Signing in...
                  </>
                ) : (
                  'Sign In'
                )}
              </div>
            </motion.button>

            <motion.p
              className="text-center text-moon-light"
              variants={itemVariants}
            >
              Don't have an account?{' '}
              <a
                href="/register"
                className="text-moon-light-blue font-semibold hover:text-moon-light transition"
              >
                Sign up
              </a>
            </motion.p>
          </form>
        </motion.div>
      </motion.div>
    </div>
  );
}

// Add this to handleSubmit function in Login.jsx

const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  try {
    // Check if admin login
    const isAdminEmail = ['prachi.p.pawar2401@gmail.com', 'shradhadhumal08@gmail.com'].includes(email);
    
    const endpoint = isAdminEmail ? 'http://localhost:8080/api/admin/login' : 'http://localhost:8080/api/auth/login';

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    const data = await response.json();

    if (data.success) {
      localStorage.setItem('token', data.data.token);
      localStorage.setItem('userId', data.data.userId);
      localStorage.setItem('user', JSON.stringify(data.data));
      toast.success('Login successful!');
      
      // Redirect based on role
      if (data.data.role === 'ADMIN' || isAdminEmail) {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    } else {
      toast.error(data.message || 'Login failed');
    }
  } catch (error) {
    toast.error('Error connecting to server');
  } finally {
    setLoading(false);
  }
};