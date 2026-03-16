import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaCheckCircle, FaTimesCircle, FaEye } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function SkillExchangeMonitoring() {
  const [searchTerm, setSearchTerm] = useState('');
  const [exchanges, setExchanges] = useState([
    {
      id: 1,
      requester: 'John Doe',
      provider: 'Jane Smith',
      skillRequested: 'JavaScript',
      skillOffered: 'Python',
      status: 'PENDING',
      verificationStatus: 'PENDING',
      createdAt: '2024-03-10',
    },
    {
      id: 2,
      requester: 'Bob Wilson',
      provider: 'Alice Johnson',
      skillRequested: 'React',
      skillOffered: 'Vue.js',
      status: 'AGREED',
      verificationStatus: 'VERIFIED',
      createdAt: '2024-03-09',
    },
    {
      id: 3,
      requester: 'Carol White',
      provider: 'David Brown',
      skillRequested: 'Java',
      skillOffered: 'C++',
      status: 'IN_PROGRESS',
      verificationStatus: 'VERIFIED',
      createdAt: '2024-03-08',
    },
  ]);

  const filteredExchanges = exchanges.filter((ex) =>
    ex.requester.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ex.provider.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleVerify = (exchangeId) => {
    setExchanges((prev) =>
      prev.map((ex) =>
        ex.id === exchangeId ? { ...ex, verificationStatus: 'VERIFIED' } : ex
      )
    );
    toast.success('Exchange verified');
  };

  const handleReject = (exchangeId) => {
    setExchanges((prev) =>
      prev.map((ex) =>
        ex.id === exchangeId ? { ...ex, verificationStatus: 'REJECTED' } : ex
      )
    );
    toast.success('Exchange rejected');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-500/20 text-yellow-300';
      case 'AGREED':
        return 'bg-blue-500/20 text-blue-300';
      case 'IN_PROGRESS':
        return 'bg-purple-500/20 text-purple-300';
      case 'COMPLETED':
        return 'bg-green-500/20 text-green-300';
      default:
        return 'bg-white/20 text-white';
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-white">Skill Exchange Monitoring</h3>
        <div className="relative">
          <FaSearch className="absolute left-4 top-3 text-moon-light-blue" />
          <input
            type="text"
            placeholder="Search exchanges..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-moon-light/50 focus:outline-none focus:border-moon-light-blue"
          />
        </div>
      </div>

      <motion.div
        className="space-y-4"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {filteredExchanges.map((exchange) => (
          <motion.div
            key={exchange.id}
            className="bg-white/5 rounded-xl p-6 border border-white/10 hover:border-white/30 transition"
            variants={itemVariants}
            whileHover={{ x: 5 }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex-1">
                <h4 className="text-lg font-bold text-white">
                  {exchange.requester} ↔️ {exchange.provider}
                </h4>
                <p className="text-moon-light text-sm mt-1">
                  {exchange.skillRequested} for {exchange.skillOffered}
                </p>
              </div>
              <div className="flex gap-2">
                <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(exchange.status)}`}>
                  {exchange.status}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    exchange.verificationStatus === 'VERIFIED'
                      ? 'bg-green-500/20 text-green-300'
                      : exchange.verificationStatus === 'REJECTED'
                      ? 'bg-red-500/20 text-red-300'
                      : 'bg-yellow-500/20 text-yellow-300'
                  }`}
                >
                  {exchange.verificationStatus}
                </span>
              </div>
            </div>

            <div className="mb-4 py-4 border-y border-white/10 text-moon-light text-sm">
              Created: {exchange.createdAt}
            </div>

            <div className="flex gap-3">
              {exchange.verificationStatus === 'PENDING' && (
                <>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleVerify(exchange.id)}
                    className="flex items-center gap-2 px-4 py-2 bg-green-500/20 hover:bg-green-500/40 text-green-300 rounded-lg transition"
                  >
                    <FaCheckCircle />
                    Verify
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => handleReject(exchange.id)}
                    className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition"
                  >
                    <FaTimesCircle />
                    Reject
                  </motion.button>
                </>
              )}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 bg-blue-500/20 hover:bg-blue-500/40 text-blue-300 rounded-lg transition ml-auto"
              >
                <FaEye />
                View Details
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}