
import React, { useState } from 'react';
import LandingPage from './components/LandingPage';
import MissionControl from './components/MissionControl';
import PathSchematic from './components/PathSchematic';
import OrbitIDE from './components/OrbitIDE';
import TheVault from './components/TheVault';
import MarketPulse from './components/MarketPulse';
import LaunchPad from './components/LaunchPad';
import LearningLab from './components/LearningLab';
import UserDashboard from './components/UserDashboard';
import SageHUD from './components/SageHUD';
import { UserProfile, RoadmapNode } from './types';
import { LayoutDashboard, Compass, Database, Terminal, BarChart3, Rocket, GraduationCap, ChevronRight, User, Home } from 'lucide-react';

const App: React.FC = () => {
  const [showLanding, setShowLanding] = useState(true);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [roadmap, setRoadmap] = useState<RoadmapNode[]>([]);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'roadmap' | 'ide' | 'vault' | 'market' | 'launch' | 'lab'>('dashboard');
  const [activeNodeId, setActiveNodeId] = useState<number | null>(null);

  const handleOnboarding = (p: UserProfile, r: RoadmapNode[]) => {
    setProfile(p);
    setRoadmap(r);
    setActiveNodeId(r[0]?.id || null);
    setActiveTab('dashboard');
  };

  const handleUpdateProfile = (newProfile: UserProfile) => {
    setProfile(newProfile);
  };

  const handleFinishPhase = () => {
    if (!activeNodeId) return;

    const newRoadmap = roadmap.map((node, index) => {
      if (node.id === activeNodeId) {
        return { ...node, status: 'completed' as const };
      }
      const prevNode = roadmap[index - 1];
      if (prevNode && prevNode.id === activeNodeId && node.status === 'locked') {
        return { ...node, status: 'active' as const };
      }
      return node;
    });

    setRoadmap(newRoadmap);

    if (profile) {
      const completedCount = newRoadmap.filter(n => n.status === 'completed').length;
      const progress = Math.round((completedCount / newRoadmap.length) * 100);
      setProfile({
        ...profile,
        stats: {
          ...profile.stats,
          uplinkSync: progress,
          challengesSolved: profile.stats.challengesSolved + 1
        }
      });
    }

    setActiveTab('roadmap');
  };

  const activeNode = roadmap.find(n => n.id === activeNodeId);

  if (showLanding) {
    return <LandingPage onStart={() => setShowLanding(false)} />;
  }

  if (!profile) {
    return <MissionControl onComplete={handleOnboarding} />;
  }

  return (
    <div className="min-h-screen bg-black cyber-grid">
      <SageHUD />
      
      <nav className="fixed top-0 left-0 right-0 z-40 bg-zinc-950/90 backdrop-blur-xl border-b border-indigo-500/20 px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500 rounded-lg shadow-lg shadow-indigo-500/20">
              <Compass className="text-white w-6 h-6" />
            </div>
            <h1 className="text-2xl font-black tracking-tighter text-white uppercase italic">Beizz<span className="text-indigo-500">learn</span></h1>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 px-6 py-2 bg-zinc-900/50 border border-zinc-800 rounded-2xl backdrop-blur-md">
              <div className="w-8 h-8 rounded-full bg-indigo-500/20 flex items-center justify-center">
                <User className="w-4 h-4 text-indigo-400" />
              </div>
              <div>
                <div className="text-[9px] font-black text-zinc-600 uppercase tracking-widest">Pilot Profile</div>
                <div className="text-xs font-black text-white italic tracking-tight uppercase">{profile.name}</div>
              </div>
              <div className="ml-6 pl-6 border-l border-white/5">
                  <div className="text-[9px] font-black text-indigo-400 uppercase tracking-widest">Neural Sync</div>
                  <div className="text-xs font-black text-indigo-500">{profile.stats.uplinkSync}%</div>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-24 pb-12 flex">
        <aside className="w-20 lg:w-64 fixed left-0 top-24 bottom-0 border-r border-zinc-900 bg-zinc-950/50 p-6 space-y-3 z-30">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: Home },
            { id: 'roadmap', label: 'Flight Map', icon: LayoutDashboard },
            { id: 'lab', label: 'Learning Lab', icon: GraduationCap },
            { id: 'ide', label: 'Orbit IDE', icon: Terminal },
            { id: 'vault', label: 'The Vault', icon: Database },
            { id: 'market', label: 'Market Pulse', icon: BarChart3 },
            { id: 'launch', label: 'Launch Pad', icon: Rocket },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`w-full flex items-center gap-4 p-4 rounded-2xl transition-all group
                ${activeTab === item.id ? 'bg-indigo-600 text-white shadow-xl shadow-indigo-600/30' : 'text-zinc-500 hover:text-indigo-400 hover:bg-white/5'}
              `}
            >
              <item.icon className="w-5 h-5 shrink-0" />
              <span className="hidden lg:block font-black text-[10px] uppercase tracking-widest">{item.label}</span>
            </button>
          ))}
        </aside>

        <main className="ml-20 lg:ml-64 flex-1 px-8 lg:px-16 overflow-x-hidden">
          <div className="max-w-7xl mx-auto py-10">
            {activeTab === 'dashboard' && (
              <UserDashboard profile={profile} roadmap={roadmap} onUpdateProfile={handleUpdateProfile} />
            )}

            {activeTab === 'roadmap' && (
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-12">
                <div className="xl:col-span-7 space-y-8">
                  <header>
                    <h2 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter italic">Career Trajectory</h2>
                    <p className="text-zinc-500 text-sm font-medium">Neural mapping for <span className="text-indigo-400 font-bold italic">{profile.role}</span>.</p>
                  </header>
                  <PathSchematic nodes={roadmap} activeNodeId={activeNodeId} onNodeClick={(n) => setActiveNodeId(n.id)} />
                </div>
                
                <div className="xl:col-span-5 relative">
                  {activeNode && (
                    <div className="sticky top-32 space-y-6 bg-zinc-900/80 border border-indigo-500/20 p-12 rounded-[2.5rem] backdrop-blur-2xl shadow-2xl relative overflow-hidden">
                       <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-bl-full" />
                       <div className="flex items-center justify-between">
                         <h3 className="text-3xl font-black text-indigo-400 italic tracking-tighter uppercase">{activeNode.title}</h3>
                         <span className={`text-[9px] font-black px-3 py-1.5 rounded-full uppercase ${activeNode.status === 'completed' ? 'bg-emerald-500 text-white' : 'bg-indigo-500 text-white animate-pulse'}`}>
                           {activeNode.status === 'completed' ? 'VERIFIED' : 'ACTIVE'}
                         </span>
                       </div>
                       <p className="text-zinc-400 text-sm leading-relaxed font-medium italic">"{activeNode.description}"</p>
                       
                       <div className="space-y-4">
                         <h4 className="text-[10px] font-black text-zinc-600 uppercase tracking-widest border-b border-zinc-800 pb-2">Tactical Pro-Tips</h4>
                         <ul className="space-y-3">
                           {activeNode.proTips.map((tip, i) => (
                             <li key={i} className="flex gap-3 text-xs text-zinc-400">
                               <span className="text-indigo-500 font-black">»</span> {tip}
                             </li>
                           ))}
                         </ul>
                       </div>

                       <div className="bg-black/80 p-6 rounded-2xl border border-white/5 space-y-2">
                         <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Success_Matrix</h4>
                         <p className="text-xs text-zinc-500 font-bold jetbrains-mono italic leading-relaxed">{activeNode.successMatrix}</p>
                       </div>

                       <div className="grid grid-cols-2 gap-4 pt-4">
                         <button onClick={() => setActiveTab('lab')} className="py-5 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-[10px] tracking-widest uppercase rounded-2xl transition-all shadow-lg shadow-indigo-600/20">
                           Learning Lab
                         </button>
                         <button onClick={() => setActiveTab('ide')} className="py-5 bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-black text-[10px] tracking-widest uppercase rounded-2xl transition-all">
                           IDE_SIMULATOR
                         </button>
                       </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'lab' && (
              <div className="space-y-8">
                <header>
                  <h2 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter italic">Learning Lab</h2>
                  <p className="text-zinc-500 text-sm font-medium italic">Signal processing: <span className="text-indigo-400 font-bold">{activeNode?.title || 'GENERAL_MASTERY'}</span></p>
                </header>
                {activeNode ? (
                  <LearningLab node={activeNode} onFinish={handleFinishPhase} />
                ) : (
                  <div className="py-40 text-center text-zinc-700 uppercase font-black text-xs tracking-[0.5em]">Select trajectory node to initiate learning</div>
                )}
              </div>
            )}

            {activeTab === 'ide' && (
              <div className="space-y-8">
                <header>
                  <h2 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter italic">Orbit IDE</h2>
                  <p className="text-zinc-500 text-sm font-medium italic">Multimodal execution environment with AI prediction.</p>
                </header>
                <OrbitIDE />
              </div>
            )}

            {activeTab === 'vault' && (
              <div className="space-y-8">
                <header>
                  <h2 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter italic">The Vault</h2>
                  <p className="text-zinc-500 text-sm font-medium italic">High-stakes diagnostic verification.</p>
                </header>
                <TheVault role={profile.role} />
              </div>
            )}

            {activeTab === 'market' && (
              <div className="space-y-8">
                <header>
                  <h2 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter italic">Market Pulse</h2>
                  <p className="text-zinc-500 text-sm font-medium italic">Real-time global intelligence feed.</p>
                </header>
                <MarketPulse role={profile.role} />
              </div>
            )}

            {activeTab === 'launch' && (
              <div className="space-y-8">
                <header>
                  <h2 className="text-4xl font-black text-white mb-2 uppercase tracking-tighter italic">Launch Pad</h2>
                  <p className="text-zinc-500 text-sm font-medium italic">Deployment vectors for real-world positions.</p>
                </header>
                <LaunchPad profile={profile} />
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;
