import { useState, useEffect } from 'react'
import './App.css'

const themes = {
  purple: { accent: '#6d28d9', light: '#f5f3ff', badge: '#ede9fe', badgeText: '#4c1d95' },
  blue:   { accent: '#1d4ed8', light: '#eff6ff', badge: '#dbeafe', badgeText: '#1e40af' },
  green:  { accent: '#16a34a', light: '#f0fdf4', badge: '#dcfce7', badgeText: '#166534' },
  orange: { accent: '#ea580c', light: '#fff7ed', badge: '#ffedd5', badgeText: '#9a3412' },
  pink:   { accent: '#db2777', light: '#fdf2f8', badge: '#fce7f3', badgeText: '#9d174d' },
}

const getMatchScore = (jobSkills, userSkills) => {
  if (!userSkills.trim()) return null
  const user = userSkills.toLowerCase().split(',').map(s => s.trim()).filter(Boolean)
  if (user.length === 0) return null
  const matched = jobSkills.filter(s => user.some(u => s.toLowerCase().includes(u) || u.includes(s.toLowerCase())))
  return Math.round((matched.length / jobSkills.length) * 100)
}

const jobs = [
  { id:1,  title:'Frontend Developer',     company:'Zoho Corp',   logo:'🟣', type:'Full-time',  location:'Chennai',   experience:'1-2 years', salary:'₹4-6 LPA',   skills:['React','HTML','CSS'],        posted:'2 days ago', remote:false },
  { id:2,  title:'React Developer Intern', company:'Freshworks',  logo:'🔵', type:'Internship', location:'Chennai',   experience:'Fresher',   salary:'₹15k/month', skills:['React','JavaScript'],        posted:'1 day ago',  remote:false },
  { id:3,  title:'Full Stack Developer',   company:'Infosys',     logo:'🟤', type:'Full-time',  location:'Bangalore', experience:'3-5 years', salary:'₹8-12 LPA',  skills:['Node.js','React','MongoDB'], posted:'3 days ago', remote:false },
  { id:4,  title:'UI/UX Developer',        company:'Wipro',       logo:'🟢', type:'Full-time',  location:'Hyderabad', experience:'1-2 years', salary:'₹5-8 LPA',   skills:['Figma','React','CSS'],       posted:'5 days ago', remote:false },
  { id:5,  title:'Web Developer',          company:'TCS',         logo:'🔴', type:'Full-time',  location:'Mumbai',    experience:'Fresher',   salary:'₹3.5 LPA',   skills:['HTML','CSS','JavaScript'],   posted:'1 week ago', remote:false },
  { id:6,  title:'React Native Developer', company:"Byju's",      logo:'🟡', type:'Full-time',  location:'Bangalore', experience:'3-5 years', salary:'₹10-15 LPA', skills:['React Native','JavaScript'], posted:'4 days ago', remote:false },
  { id:7,  title:'Frontend Engineer',      company:'Swiggy',      logo:'🟠', type:'Full-time',  location:'Bangalore', experience:'1-2 years', salary:'₹7-10 LPA',  skills:['React','TypeScript'],        posted:'2 days ago', remote:true  },
  { id:8,  title:'JavaScript Developer',   company:'Razorpay',    logo:'🔷', type:'Freelance',  location:'Remote',    experience:'1-2 years', salary:'₹800/hr',    skills:['JavaScript','Node.js'],      posted:'Today',      remote:true  },
  { id:9,  title:'Web Dev Intern',         company:'Startup Hub', logo:'⚡', type:'Internship', location:'Remote',    experience:'Fresher',   salary:'₹10k/month', skills:['HTML','CSS','React'],        posted:'Today',      remote:true },
]

const STATUS_COLORS = {
  'Applied':   { bg: '#dbeafe', text: '#1e40af' },
  'Interview': { bg: '#fef3c7', text: '#92400e' },
  'Offer':     { bg: '#dcfce7', text: '#166534' },
  'Rejected':  { bg: '#fee2e2', text: '#991b1b' },
}

export default function App() {
  const [search, setSearch]             = useState('')
  const [typeFilter, setTypeFilter]     = useState('')
  const [locFilter, setLocFilter]       = useState('')
  const [expFilter, setExpFilter]       = useState('')
  const [saved, setSaved]               = useState(new Set())
  const [darkMode, setDarkMode]         = useState(false)
  const [theme, setTheme]               = useState('purple')
  const [showThemes, setShowThemes]     = useState(false)
  const [activeTab, setActiveTab]       = useState('jobs')
  const [applications, setApplications] = useState([])
  const [userSkills, setUserSkills]     = useState('')
  const [loading, setLoading] = useState(false)
 useEffect(() => {
  setLoading(true)
  const timer = setTimeout(() => setLoading(false), 500)
  return () => clearTimeout(timer)
}, [activeTab]) 
  const t = themes[theme]

  useEffect(() => {
    document.body.style.background = darkMode ? '#0f0f0f' : t.light
    document.body.style.color      = darkMode ? '#f3f4f6' : '#111827'
    document.body.style.transition = 'background 0.3s, color 0.3s'
  }, [darkMode, theme])

  const toggleSave = (id) => {
    setSaved(prev => {
      const u = new Set(prev)
      u.has(id) ? u.delete(id) : u.add(id)
      return u
    })
  }

  const applyJob = (job) => {
    const already = applications.find(a => a.id === job.id)
    if (already) {
      alert(`You already applied to ${job.title}! Check My Applications tab.`)
      return
    }
    setApplications(prev => [...prev, { ...job, status: 'Applied', appliedDate: new Date().toLocaleDateString() }])
    setActiveTab('tracker')
  }

  const updateStatus = (id, status) => {
    setApplications(prev => prev.map(a => a.id === id ? { ...a, status } : a))
  }

  const removeApplication = (id) => {
    setApplications(prev => prev.filter(a => a.id !== id))
  }

  const clearAll = () => {
    setSearch(''); setTypeFilter(''); setLocFilter(''); setExpFilter('')
  }

  const filtered = jobs.filter(j => {
    const q = search.toLowerCase()
    return (
      (!q || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.skills.some(s => s.toLowerCase().includes(q))) &&
      (!typeFilter || j.type === typeFilter) &&
      (!locFilter  || j.location === locFilter) &&
      (!expFilter  || j.experience === expFilter)
    )
  })

  const card = {
    background: darkMode ? '#1f1f1f' : '#ffffff',
    border: `1.5px solid ${darkMode ? '#2d2d2d' : '#e5e7eb'}`,
    color: darkMode ? '#f3f4f6' : '#111827',
  }

  const inputStyle = {
    background: darkMode ? '#1f1f1f' : '#fff',
    border: `1.5px solid ${darkMode ? '#374151' : '#d1d5db'}`,
    color: darkMode ? '#f3f4f6' : '#111827',
  }

  return (
    <div className="app">

      {/* Navbar */}
      <div className="navbar" style={{ background: darkMode ? '#1a1a1a' : t.badge }}>
        <div className="brand" style={{ color: t.accent }}>💼 Job Portal</div>
        <div className="nav-controls">
          <div className="theme-wrap">
            <button className="theme-toggle-btn" onClick={() => setShowThemes(!showThemes)} style={{ color: darkMode ? '#f3f4f6' : '#374151' }}>
              🎨 Theme
            </button>
            {showThemes && (
              <div className="theme-dropdown" style={{ background: darkMode ? '#1f1f1f' : '#fff', border: `1px solid ${darkMode ? '#374151' : '#e5e7eb'}` }}>
                {Object.entries(themes).map(([name, val]) => (
                  <button key={name} className="theme-option" onClick={() => { setTheme(name); setShowThemes(false) }}>
                    <span className="theme-dot" style={{ background: val.accent }} />
                    <span style={{ color: darkMode ? '#f3f4f6' : '#374151', textTransform: 'capitalize' }}>{name}</span>
                    {theme === name && <span style={{ color: t.accent }}>✓</span>}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button className="mode-btn" onClick={() => setDarkMode(!darkMode)} style={{ background: t.accent, color: '#fff' }}>
            {darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs" style={{ borderBottom: `2px solid ${darkMode ? '#2d2d2d' : '#e5e7eb'}` }}>
        <button
          className="tab-btn"
          onClick={() => setActiveTab('jobs')}
          style={{ color: activeTab === 'jobs' ? t.accent : darkMode ? '#9ca3af' : '#6b7280', borderBottom: activeTab === 'jobs' ? `2px solid ${t.accent}` : '2px solid transparent' }}
        >
          🔍 Browse Jobs
        </button>
        <button
          className="tab-btn"
          onClick={() => setActiveTab('tracker')}
          style={{ color: activeTab === 'tracker' ? t.accent : darkMode ? '#9ca3af' : '#6b7280', borderBottom: activeTab === 'tracker' ? `2px solid ${t.accent}` : '2px solid transparent' }}
        >
          📋 My Applications
          {applications.length > 0 && (
            <span className="badge-count" style={{ background: t.accent }}>
              {applications.length}
            </span>
          )}
        </button>
      </div>

      {/* ── JOBS TAB ── */}
      {activeTab === 'jobs' && (
        <>
          {/* Hero */}
          <div className="hero" style={{ background: darkMode ? '#161616' : t.badge }}>
            <h1 style={{ color: t.accent }}> 🚀Smart Career Portal</h1>
            <p style={{ color: darkMode ? '#9ca3af' : t.badgeText }}>Find jobs,track application and discover your career path</p>
<div className="stats-grid">
  <div className="stat-card">
    <h3>{jobs.length}</h3>
    <p>Total Jobs</p>
  </div>

  <div className="stat-card">
    <h3>{saved.size}</h3>
    <p>Saved Jobs</p>
  </div>

  <div className="stat-card">
    <h3>{applications.length}</h3>
    <p>Applications</p>
  </div>

  <div className="stat-card">
    <h3>{jobs.filter(j => j.remote).length}</h3>
    <p>Remote Jobs</p>
  </div>
</div>

            {/* Skills Input */}
            <div className="skills-input-wrap">
              <input
                type="text"
                placeholder="Enter your skills: React, CSS, JavaScript..."
                value={userSkills}
                onChange={e => setUserSkills(e.target.value)}
                className="skills-input"
                style={{
                  background: darkMode ? '#1f1f1f' : '#fff',
                  color: darkMode ? '#f3f4f6' : '#111827',
                  border: `1.5px solid ${t.accent}`,
                }}
              />
              <p className="skills-hint" style={{ color: darkMode ? '#9ca3af' : t.badgeText }}>
                💡 Type your skills to see your match % on each job
              </p>
            </div>
          </div>
          <div className="tip-card" style={card}>
  <h3 style={{ color: t.accent, marginBottom: '8px' }}>💡 Career Tip</h3>
  <p style={{ color: darkMode ? '#9ca3af' : '#6b7280', margin: 0 }}>
    Keep learning React, JavaScript, and CSS daily to improve your job match score.
  </p>
</div>
<button
  className="roadmap-btn"
  onClick={() => alert('Career roadmap coming soon!')}
  style={{
    background: t.accent,
    color: '#fff',
    border: 'none',
    padding: '10px 18px',
    borderRadius: '10px',
    cursor: 'pointer',
    marginTop: '12px'
  }}
>
  Career Roadmap →
</button>

          {/* Search */}
          <div className="search-bar">
            <input type="text" placeholder="🔍 Search jobs, companies, skills..." value={search} onChange={e => setSearch(e.target.value)} style={inputStyle} />
            <button className="clear-btn" onClick={clearAll} style={{ ...inputStyle, cursor: 'pointer' }}>Clear</button>
          </div>

          {/* Filters */}
          <div className="filters">
            {[
              { val: typeFilter, set: setTypeFilter, opts: ['Full-time','Part-time','Internship','Freelance'], label: 'Job Type' },
              { val: locFilter,  set: setLocFilter,  opts: ['Chennai','Bangalore','Mumbai','Hyderabad','Remote'], label: 'Location' },
              { val: expFilter,  set: setExpFilter,  opts: ['Fresher','1-2 years','3-5 years','5+ years'], label: 'Experience' },
            ].map(({ val, set, opts, label }) => (
              <select key={label} value={val} onChange={e => set(e.target.value)} style={inputStyle}>
                <option value="">All {label}s</option>
                {opts.map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            ))}
          </div>

          <p className="stats" style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}>
            {filtered.length} job{filtered.length !== 1 ? 's' : ''} found
          </p>

          {/* Job Cards */}
          <div className="jobs-grid">
            {filtered.length === 0 ? (
              <div className="empty" style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}>😕 No jobs found. Try different filters.</div>
            ) : filtered.map(job => (
              <div key={job.id} className="job-card" style={{ ...card, borderColor: saved.has(job.id) ? t.accent : darkMode ? '#2d2d2d' : '#e5e7eb' }}>
                <div className="card-top">
                  <div className="company-logo">{job.logo}</div>
                  <button className="save-btn" onClick={() => toggleSave(job.id)} style={{ color: saved.has(job.id) ? t.accent : '#9ca3af' }}>
                    {saved.has(job.id) ? '🔖' : '🏷️'}
                  </button>
                </div>
                <div className="job-title" style={{ color: darkMode ? '#f3f4f6' : '#111827' }}>{job.title}</div>
                <div className="company-name" style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}>{job.company}</div>
                <div className="badges">
                  <span className="badge" style={{ background: t.badge, color: t.badgeText }}>{job.type}</span>
                  <span className="badge" style={{ background: darkMode ? '#1a3a2a' : '#d1fae5', color: darkMode ? '#6ee7b7' : '#065f46' }}>📍 {job.location}</span>
                  <span className="badge" style={{ background: darkMode ? '#3a2a00' : '#fef3c7', color: darkMode ? '#fbbf24' : '#92400e' }}>{job.experience}</span>
                  {job.remote && <span className="badge" style={{ background: darkMode ? '#1a2a3a' : '#dbeafe', color: darkMode ? '#93c5fd' : '#1e40af' }}>Remote</span>}
                </div>

                {/* Salary */}
                <div className="salary" style={{ color: t.accent }}>{job.salary}</div>

                {/* Match Score */}
                {(() => {
                  const score = getMatchScore(job.skills, userSkills)
                  if (score === null) return null
                  const color = score >= 80 ? '#16a34a' : score >= 50 ? '#d97706' : '#dc2626'
                  return (
                    <div className="match-wrap">
                      <div className="match-label" style={{ color }}>
                        {score >= 80 ? '🟢' : score >= 50 ? '🟡' : '🔴'} {score}% match
                      </div>
                      <div className="match-bar-bg">
                        <div className="match-bar-fill" style={{ width: `${score}%`, background: color }} />
                      </div>
                    </div>
                  )
                })()}

                <div className="apply-row" style={{ borderTop: `1px solid ${darkMode ? '#2d2d2d' : '#f3f4f6'}` }}>
                  <button
                    className="apply-btn"
                    onClick={() => applyJob(job)}
                    style={{
                      background: applications.find(a => a.id === job.id) ? '#6b7280' : t.accent,
                      color: '#fff'
                    }}
                  >
                    {applications.find(a => a.id === job.id) ? '✓ Applied' : 'Apply Now →'}
                  </button>
                  <span className="posted" style={{ color: darkMode ? '#6b7280' : '#9ca3af' }}>{job.posted}</span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* ── TRACKER TAB ── */}
      {activeTab === 'tracker' && (
        <div className="tracker">
          <div className="tracker-header">
            <h2 style={{ color: darkMode ? '#f3f4f6' : '#111827' }}>📋 My Applications</h2>
            <p style={{ color: darkMode ? '#9ca3af' : '#6b7280', fontSize: '0.9rem' }}>
              {applications.length === 0 ? 'No applications yet — go apply to some jobs!' : `You have applied to ${applications.length} job${applications.length > 1 ? 's' : ''}`}
            </p>
          </div>
          {loading ? (
  <div className="loading-state">Loading...</div>
) : (
  <div className="jobs-grid">...</div>
)}
        <footer className="footer">
          <h3>Smart Career Portal</h3>
          <p>Developed by N.Abinaya</p>
          <p>B.Sc Computer Science</p>
            <p>© 2026 Job Portal. Built with React.</p>
            </footer>
          {/* Status Summary */}
          {applications.length > 0 && (
            <div className="status-summary">
              {Object.keys(STATUS_COLORS).map(s => {
                const count = applications.filter(a => a.status === s).length
                return (
                  <div key={s} className="summary-card" style={{ background: darkMode ? '#1f1f1f' : STATUS_COLORS[s].bg, border: `1.5px solid ${darkMode ? '#2d2d2d' : '#e5e7eb'}` }}>
                    <div className="summary-count" style={{ color: STATUS_COLORS[s].text }}>{count}</div>
                    <div className="summary-label" style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}>{s}</div>
                  </div>
                )
              })}
            </div>
          )}

          {/* Application List */}
          <div className="tracker-list">
            {applications.length === 0 ? (
              <div className="empty-tracker" style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
                <p>No applications yet!</p>
                <button onClick={() => setActiveTab('jobs')} style={{ marginTop: '1rem', background: t.accent, color: '#fff', border: 'none', padding: '8px 20px', borderRadius: '8px', cursor: 'pointer', fontFamily: 'Segoe UI, sans-serif' }}>
                  Browse Jobs →
                </button>
              </div>
            ) : applications.map(app => (
              <div key={app.id} className="tracker-card" style={{ ...card }}>
                <div className="tracker-card-left">
                  <div className="company-logo">{app.logo}</div>
                  <div>
                    <div className="job-title" style={{ color: darkMode ? '#f3f4f6' : '#111827' }}>{app.title}</div>
                    <div className="company-name" style={{ color: darkMode ? '#9ca3af' : '#6b7280' }}>{app.company} · {app.location}</div>
                    <div style={{ fontSize: '0.8rem', color: darkMode ? '#6b7280' : '#9ca3af', marginTop: '2px' }}>Applied on {app.appliedDate}</div>
                  </div>
                </div>
                <div className="tracker-card-right">
                  <select
                    value={app.status}
                    onChange={e => updateStatus(app.id, e.target.value)}
                    style={{
                      background: STATUS_COLORS[app.status].bg,
                      color: STATUS_COLORS[app.status].text,
                      border: 'none',
                      borderRadius: '20px',
                      padding: '5px 12px',
                      fontWeight: '600',
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      fontFamily: 'Segoe UI, sans-serif',
                    }}
                  >
                    {Object.keys(STATUS_COLORS).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                  <button onClick={() => removeApplication(app.id)} className="remove-btn" style={{ color: '#ef4444' }} title="Remove">✕</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  )
}
return (
  <div className="app">
    <div className="navbar">...</div>
    <div className="tabs">...</div>

    {activeTab === 'jobs' && (
      <>
        <div className="hero">...</div>
        <div className="search-bar">...</div>
        <div className="filters">...</div>
        <div className="jobs-grid">...</div>
      </>
    )}

    {activeTab === 'tracker' && (
      <div className="tracker">
        <div className="tracker-header">...</div>
        <div className="tracker-list">...</div>
      </div>
    )}

    <footer className="footer">...</footer>
  </div>
)