import React, { useState } from 'react';
import axios from 'axios';

export default function LeadForm() {
  const [form, setForm] = useState({name:'', email:'', source:'Website', status:'New', notes:''});

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});
  
  const handleSubmit = e => {
    e.preventDefault();
    axios.post('http://localhost:5000/api/leads', form)
      .then(res => alert('Lead added!'))
      .catch(err => console.log(err));
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: '500px', margin: 'auto' }}>
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
      <select name="source" value={form.source} onChange={handleChange}>
        <option>Website</option>
        <option>Email</option>
        <option>Referral</option>
      </select>
      <select name="status" value={form.status} onChange={handleChange}>
        <option>New</option>
        <option>Contacted</option>
        <option>Converted</option>
      </select>
      <textarea name="notes" placeholder="Notes" value={form.notes} onChange={handleChange}></textarea>
      <button type="submit">Add Lead</button>
    </form>
  );
}