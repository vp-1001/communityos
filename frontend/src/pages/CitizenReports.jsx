import React, { useState } from 'react';
import { AlertCircle, PlusCircle, CheckCircle, Clock, Eye, MapPin } from 'lucide-react';

export default function CitizenReports() {
  // Prepopulated mock reports
  const [reports, setReports] = useState([
    {
      id: 'REP-001',
      title: 'Major Water Leak',
      type: 'Infrastructure',
      location: 'Ward 4, 12th St Crossing',
      description: 'Storm drain clogged with debris, water is beginning to back up onto the sidewalk.',
      status: 'Pending',
      submittedAt: '14:10'
    },
    {
      id: 'REP-002',
      title: 'Street Light Outage',
      type: 'Utility',
      location: 'Sector 2, Pine Avenue near Post Office',
      description: 'Three consecutive street lights are completely dark, creating a pedestrian safety concern.',
      status: 'In Progress',
      submittedAt: '13:05'
    },
    {
      id: 'REP-003',
      title: 'Deep Roadway Pothole',
      type: 'Roadway',
      location: 'Sector 4, Main St Northbound Lane 1',
      description: 'Large pothole causing vehicles to swerve abruptly. High risk of tire damage.',
      status: 'Resolved',
      submittedAt: '10:14'
    }
  ]);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [type, setType] = useState('Roadway');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !location.trim()) {
      alert('Please fill out all fields.');
      return;
    }

    const newReport = {
      id: `REP-${Math.floor(100 + Math.random() * 900)}`,
      title,
      type,
      location,
      description,
      status: 'Pending',
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    // Prepend to list
    setReports(prev => [newReport, ...prev]);

    // Reset Form
    setTitle('');
    setDescription('');
    setLocation('');
    setType('Roadway');
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Pending':
        return (
          <span className="flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider font-mono uppercase bg-amber-500/15 text-amber-400 border border-amber-500/30 w-fit">
            <Clock className="h-2.5 w-2.5 mr-0.5" />
            Pending
          </span>
        );
      case 'In Progress':
        return (
          <span className="flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider font-mono uppercase bg-blue-500/15 text-blue-400 border border-blue-500/30 w-fit">
            <Clock className="h-2.5 w-2.5 mr-0.5 animate-pulse" />
            In Progress
          </span>
        );
      case 'Resolved':
        return (
          <span className="flex items-center space-x-1 px-2 py-0.5 rounded text-[10px] font-semibold tracking-wider font-mono uppercase bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 w-fit">
            <CheckCircle className="h-2.5 w-2.5 mr-0.5" />
            Resolved
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 animate-slide-up">
      {/* Page Title Header */}
      <div className="lg:col-span-12 border-b border-[#303136] pb-3">
        <h1 className="text-lg font-bold text-white leading-none">Citizen Intake Operations</h1>
        <p className="text-xs text-gray-400 mt-1">Review community-submitted issues or submit emergency operators report logs.</p>
      </div>

      {/* Left Column: Form submission */}
      <div className="lg:col-span-4 space-y-4">
        <div className="console-card p-4 bg-[#1e1e1e] border border-[#303136] space-y-4">
          <div className="flex items-center space-x-2 border-b border-[#303136] pb-2 text-xs font-semibold text-white">
            <PlusCircle className="h-4 w-4 text-[#1a73e8]" />
            <span>Create Operator Incident Log</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
            <div>
              <label className="block text-gray-400 mb-1 font-mono uppercase text-[9px] tracking-wider">Incident Title</label>
              <input
                type="text"
                placeholder="e.g. Broken Water Main"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-[#121212] border border-[#303136] rounded px-3 py-1.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#1a73e8]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-gray-400 mb-1 font-mono uppercase text-[9px] tracking-wider">Incident Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full bg-[#121212] border border-[#303136] rounded px-2.5 py-1.5 text-white focus:outline-none focus:border-[#1a73e8]"
                >
                  <option value="Roadway">Roadway</option>
                  <option value="Infrastructure">Infrastructure</option>
                  <option value="Utility">Utility</option>
                  <option value="Environmental">Environmental</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-400 mb-1 font-mono uppercase text-[9px] tracking-wider">Location / Block</label>
                <input
                  type="text"
                  placeholder="e.g. Ward 4, Sec 7"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-[#121212] border border-[#303136] rounded px-3 py-1.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#1a73e8]"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-400 mb-1 font-mono uppercase text-[9px] tracking-wider">Description Log</label>
              <textarea
                rows="4"
                placeholder="Provide detailed description of the incident..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full bg-[#121212] border border-[#303136] rounded px-3 py-1.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#1a73e8] resize-none"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-2 bg-[#1a73e8] hover:bg-[#1557b0] text-white rounded text-xs font-semibold uppercase tracking-wider transition cursor-pointer"
            >
              Submit Report Log
            </button>
          </form>
        </div>
      </div>

      {/* Right Column: Citizen Reports Table */}
      <div className="lg:col-span-8">
        <div className="console-card bg-[#1e1e1e] border border-[#303136] overflow-hidden flex flex-col">
          <div className="flex items-center justify-between border-b border-[#303136] px-4 py-2.5 bg-[#1c1d20]">
            <div className="flex items-center space-x-2 text-xs font-semibold text-white">
              <AlertCircle className="h-4 w-4 text-gray-400" />
              <span>Active Citizen Reports Board</span>
            </div>
            <span className="text-[10px] font-mono text-gray-400 bg-[#121212] px-2 py-0.5 rounded border border-[#303136]">
              {reports.length} Logs Filed
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#303136] bg-[#17181c] text-[10px] uppercase font-semibold text-gray-400 tracking-wider">
                  <th className="py-2.5 px-4 w-20">ID</th>
                  <th className="py-2.5 px-4 w-20">Time</th>
                  <th className="py-2.5 px-4">Title</th>
                  <th className="py-2.5 px-4">Type</th>
                  <th className="py-2.5 px-4">Location</th>
                  <th className="py-2.5 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#303136]/50 text-xs">
                {reports.map((rep) => (
                  <tr key={rep.id} className="hover:bg-[#25272c] transition-colors duration-150 group">
                    <td className="py-3.5 px-4 font-mono text-gray-500">{rep.id}</td>
                    <td className="py-3.5 px-4 font-mono text-gray-500">{rep.submittedAt}</td>
                    <td className="py-3.5 px-4">
                      <div>
                        <span className="text-white font-medium block">{rep.title}</span>
                        <span className="text-[10px] text-gray-400 block mt-0.5">{rep.description}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="bg-[#2a2b2f] text-gray-300 border border-[#303136] px-1.5 py-0.5 rounded text-[10px] font-mono">
                        {rep.type}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-gray-300 font-mono text-[11px]">
                      <div className="flex items-center space-x-1">
                        <MapPin className="h-3.5 w-3.5 text-gray-500" />
                        <span>{rep.location}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">{getStatusBadge(rep.status)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
