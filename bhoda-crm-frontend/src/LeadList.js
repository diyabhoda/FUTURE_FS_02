import React, { useEffect, useState } from 'react';
import LeadCard from './LeadCard';
import axios from 'axios';

export default function LeadList() {
  const [leads, setLeads] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/leads')
      .then(res => setLeads(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center' }}>
      {leads.map(lead => <LeadCard key={lead.id} lead={lead} />)}
    </div>
  );
}