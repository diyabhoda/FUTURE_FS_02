import React from 'react';
import LeadForm from './LeadForm';
import LeadList from './LeadList';

export default function Dashboard() {
  return (
    <div>
      <LeadForm />
      <LeadList />
    </div>
  );
}