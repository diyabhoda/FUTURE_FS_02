import React from 'react';
import { FaRocket, FaChartLine, FaUsers } from 'react-icons/fa';

export default function Navbar() {
  return (
    <nav style={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      padding: '20px 50px',
      background: 'rgba(0,0,0,0.5)',
      backdropFilter: 'blur(15px)',
      borderBottom: '1px solid rgba(0,255,247,0.3)'
    }}>
      <h2 style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <FaRocket /> BHODA CRM
      </h2>
      <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
        <span><FaChartLine /> Stats</span>
        <span><FaUsers /> Leads</span>
      </div>
    </nav>
  );
}