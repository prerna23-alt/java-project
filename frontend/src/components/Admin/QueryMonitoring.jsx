import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaCheckCircle, FaClock, FaTrash } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function QueryMonitoring() {
  const [searchTerm, setSearchTerm] = useState('');
  const [queries, setQueries] = useState([
    {
      id: 1,
      title: 'React Hooks Help',
      author: 'John Doe',
      status: 'OPEN',
      views: 245,
      responses: 3,
      priority: 8,
      createdAt: '2024-03-10',
    },
    {
      id: 2,
      title: 'MongoDB Query Optimization',
      author: 'Jane Smith',
      status: 'RESOLVED',
      views: 156,
      responses: 5,
      priority: 6,
      createdAt: '2024-03-09',
    },
    {
      id: 3,
      title: 'Java Spring Boot Issue',
      author: 'Bob Wilson',
      status: 'IN_PROGRESS',
      views: 89,
      responses: 2,
      priority: 7,
      createdAt: '2024-03-08',
    },
  ]);

  const filteredQueries = queries.filter((query) =>
    query.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'OPEN':
        return 'bg-blue-500/20 text-blue-300';
      case 'IN_PROGRESS':
        return 'bg-yellow-500/20 text-yellow-300';
      case 'RESOLVED':
        return 'bg-green-500/20 text-green-300';
      case 'CLOSED':
        return 'bg-gray-500/20 text-gray-300';
      default:
        return 'bg-white/20 text-white';
    }
  };

  const handleResolveQuery = (queryId) => {
    setQueries((prev) =>
      prev.map((q) =>
        q.id === queryId ? { ...q, status: 'RESOLVED' } : q
      )
    );
    toast.success('Query marked as resolved');
  };

  const handleDeleteQuery = (queryId) => {
    setQueries((prev) => prev.filter((q) => q.id !== queryId));
    toast.success('Query deleted');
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
        <h3 className="text-2xl font-bold text-white">Query Monitoring</h3>
        <div className="relative">
          <FaSearch className="absolute left-4 top-3 text-moon-light-blue" />
          <input
            type="text"
            placeholder="Search queries..."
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
        {filteredQueries.map((query) => (
          <motion.div
            key={query.id}
            className="bg-white/5 rounded-xl p-6 border border-white/10 hover:border-white/30 transition"
            variants={itemVariants}
            whileHover={{ x: 5 }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h4 className="text-lg font-bold text-white">{query.title}</h4>
                <p className="text-moon-light text-sm mt-1">by {query.author}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(query.status)}`}>
                {query.status}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-4 mb-4 py-4 border-y border-white/10">
              <div className="text-center">
                <p className="text-moon-light text-sm">Views</p>
                <p className="text-white font-bold text-lg">{query.views}</p>
              </div>
              <div className="text-center">
                <p className="text-moon-light text-sm">Responses</p>
                <p className="text-white font-bold text-lg">{query.responses}</p>
              </div>
              <div className="text-center">
                <p className="text-moon-light text-sm">Priority</p>
                <p className="text-white font-bold text-lg">{query.priority}/10</p>
              </div>
              <div className="text-center">
                <p className="text-moon-light text-sm">Created</p>
                <p className="text-white font-bold text-sm">{query.createdAt}</p>
              </div>
            </div>

            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleResolveQuery(query.id)}
                className="flex items-center gap-2 px-4 py-2 bg-green-500/20 hover:bg-green-500/40 text-green-300 rounded-lg transition"
              >
                <FaCheckCircle />
                Resolve
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleDeleteQuery(query.id)}
                className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition"
              >
                <FaTrash />
                Delete
              </motion.button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}