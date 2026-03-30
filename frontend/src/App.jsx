import { useState, useEffect } from 'react';
import { Play, Square, Clock, Calendar, CheckSquare, Plus, MoreHorizontal } from 'lucide-react';
import { format } from 'date-fns';

function App() {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [currentTask, setCurrentTask] = useState('');

  // Simulating time entries
  const [entries, setEntries] = useState([
    { id: 1, task: 'Interface Design', project: 'Vagary App', duration: 7200, date: new Date(), color: 'bg-blue-100 text-blue-700' },
    { id: 2, task: 'API Integration', project: 'Time Tracking', duration: 4500, date: new Date(Date.now() - 86400000), color: 'bg-indigo-100 text-indigo-700' },
    { id: 3, task: 'Client Meeting', project: 'Internal', duration: 3600, date: new Date(Date.now() - 172800000), color: 'bg-emerald-100 text-emerald-700' },
  ]);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const formatTime = (totalSeconds) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-blue-200">
      
      {/* Navbar Section */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-primary text-white p-1.5 rounded-lg shadow-sm">
              <Clock size={20} strokeWidth={2.5} />
            </div>
            <span className="font-bold text-lg tracking-tight">Antime</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">Dashboard</button>
            <button className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors">Projects</button>
            <div className="h-8 w-8 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden ml-4">
              <img src="https://ui-avatars.com/api/?name=Matheus&background=random" alt="User avatar" />
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 py-10">
        <header className="mb-10">
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Good afternoon, Matheus</h1>
          <p className="text-slate-500 mt-1">Here's what's happening with your time today.</p>
        </header>

        {/* Timer Widget */}
        <section className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 mb-10 transition-all hover:shadow-md">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex-1 w-full">
              <input 
                type="text" 
                placeholder="What are you working on?" 
                value={currentTask}
                onChange={(e) => setCurrentTask(e.target.value)}
                className="w-full text-xl md:text-2xl border-none bg-transparent placeholder-slate-300 focus:outline-none focus:ring-0 text-slate-700 py-2"
              />
              <div className="flex items-center mt-2 gap-3 text-sm">
                <button className="flex items-center gap-1.5 text-blue-600 bg-blue-50 px-3 py-1.5 rounded-full font-medium hover:bg-blue-100 transition-colors">
                  <Plus size={16} /> Add Project
                </button>
                <div className="h-1 w-1 rounded-full bg-slate-200"></div>
                <button className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 transition-colors">
                  <CheckSquare size={16} /> Billable
                </button>
              </div>
            </div>

            <div className="flex items-center gap-6 w-full md:w-auto mt-4 md:mt-0 justify-between md:justify-end">
              <div className={`text-5xl font-light tabular-nums tracking-tighter transition-colors ${isRunning ? 'text-blue-600' : 'text-slate-800'}`}>
                {formatTime(elapsedTime)}
              </div>
              <button 
                onClick={toggleTimer}
                className={`flex items-center justify-center h-16 w-16 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 ${isRunning ? 'bg-red-500 hover:bg-red-600 shadow-red-200' : 'bg-primary hover:bg-blue-600 shadow-blue-200 text-white'}`}
              >
                {isRunning ? <Square size={24} fill="white" /> : <Play size={24} fill="white" className="ml-1" />}
              </button>
            </div>
          </div>
        </section>

        {/* Recent Entries */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-800">Recent Activity</h2>
            <button className="text-sm text-blue-600 font-medium hover:underline">View all</button>
          </div>
          
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            {entries.map((entry, idx) => (
              <div key={entry.id} className={`p-5 flex items-center justify-between group hover:bg-slate-50 transition-colors ${idx !== entries.length - 1 ? 'border-b border-slate-100' : ''}`}>
                <div className="flex items-center gap-4 flex-1">
                  <div className={`px-3 py-1.5 rounded-md text-xs font-semibold uppercase tracking-wider ${entry.color}`}>
                    {entry.project}
                  </div>
                  <div className="font-medium text-slate-700">{entry.task}</div>
                </div>
                
                <div className="flex items-center gap-8">
                  <div className="flex items-center gap-2 text-slate-400 text-sm">
                    <Calendar size={14} />
                    <span>{format(entry.date, 'MMM dd')}</span>
                  </div>
                  <div className="font-mono text-slate-700 font-medium">
                    {formatTime(entry.duration)}
                  </div>
                  <button className="text-slate-300 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal size={20} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
