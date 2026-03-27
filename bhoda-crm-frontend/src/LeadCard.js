import React from 'react';
import { motion } from 'framer-motion';
import { FaUser, FaEnvelope, FaLink } from 'react-icons/fa';

export default function LeadCard({ lead }) {
  return (
    <motion.div 
      className="card"
      whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0, 255, 247, 0.2)" }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
    >
      <h3 style={{ color: 'var(--primary)', borderBottom: '1px solid #333', paddingBottom: '10px' }}>
        <FaUser style={{ marginRight: '10px' }} /> {lead.name}
      </h3>
      <p><FaEnvelope /> {lead.email}</p>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '15px' }}>
        <span className="badge">{lead.status}</span>
        <small><FaLink /> {lead.source}</small>
      </div>
    </motion.div>
  );
}