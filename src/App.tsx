/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  ChevronLeft, 
  Check, 
  ShieldCheck, 
  Lock, 
  RotateCcw, 
  X,
  CreditCard,
  QrCode,
  Smartphone,
  ArrowRight,
  Home,
  Dumbbell,
  BarChart3,
  User,
  Settings,
  Zap,
  Users,
  Activity,
  Brain,
  ChevronRight,
  TrendingUp,
  Calendar,
  Clock,
  Heart
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  Cell
} from 'recharts';

// --- Types ---
type Tab = 'sanctuary' | 'training' | 'insights' | 'profile';
type Plan = 'monthly' | 'yearly';
type PaymentMethod = 'gpay' | 'upi' | 'qr' | 'other';

// --- Mock Data ---
const ACTIVITY_DATA = [
  { day: 'Mon', steps: 6400, calories: 320, focus: 25 },
  { day: 'Tue', steps: 8200, calories: 410, focus: 45 },
  { day: 'Wed', steps: 7100, calories: 350, focus: 30 },
  { day: 'Thu', steps: 9500, calories: 520, focus: 55 },
  { day: 'Fri', steps: 8432, calories: 420, focus: 35 },
  { day: 'Sat', steps: 10200, calories: 610, focus: 60 },
  { day: 'Sun', steps: 5400, calories: 280, focus: 20 },
];

const MUSCLE_DATA = [
  { name: 'Chest', value: 85, color: '#4CAF50' },
  { name: 'Back', value: 70, color: '#81C784' },
  { name: 'Legs', value: 95, color: '#2E7D32' },
  { name: 'Arms', value: 60, color: '#A5D6A7' },
  { name: 'Core', value: 80, color: '#66BB6A' },
];

export default function App() {
  const [isPro, setIsPro] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('sanctuary');
  const [selectedPlan, setSelectedPlan] = useState<Plan>('yearly');
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethod>('gpay');
  const [showTrialBanner, setShowTrialBanner] = useState(true);

  if (!isPro) {
    return (
      <PaymentScreen 
        selectedPlan={selectedPlan}
        setSelectedPlan={setSelectedPlan}
        selectedMethod={selectedMethod}
        setSelectedMethod={setSelectedMethod}
        showTrialBanner={showTrialBanner}
        setShowTrialBanner={setShowTrialBanner}
        onSuccess={() => setIsPro(true)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#edfaee] text-[#1E1E1E] pb-24">
      {/* App Header */}
      <header className="fixed top-0 w-full z-50 bg-[#edfaee]/80 backdrop-blur-md px-6 py-4 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#4CAF50] to-[#2E7D32] flex items-center justify-center text-white shadow-md">
            <Zap size={20} fill="currentColor" />
          </div>
          <h1 className="text-xl font-bold tracking-tight text-[#176a21]">OmniFit Pro</h1>
        </div>
        <button className="p-2 hover:bg-black/5 rounded-full transition-colors">
          <Settings size={22} className="text-[#176a21]" />
        </button>
      </header>

      {/* Main Content */}
      <main className="pt-24 px-6 max-w-4xl mx-auto">
        <AnimatePresence mode="wait">
          {activeTab === 'sanctuary' && <SanctuaryScreen key="sanctuary" />}
          {activeTab === 'training' && <TrainingScreen key="training" />}
          {activeTab === 'insights' && <InsightsScreen key="insights" />}
          {activeTab === 'profile' && <ProfileScreen key="profile" />}
        </AnimatePresence>
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 w-full bg-white/80 backdrop-blur-md border-t border-white/20 px-6 pb-8 pt-3 flex justify-around items-center rounded-t-[32px] shadow-[0_-8px_32px_0_rgba(0,0,0,0.05)] z-50">
        <NavButton 
          active={activeTab === 'sanctuary'} 
          onClick={() => setActiveTab('sanctuary')} 
          icon={<Home size={20} />} 
          label="Sanctuary" 
        />
        <NavButton 
          active={activeTab === 'training'} 
          onClick={() => setActiveTab('training')} 
          icon={<Dumbbell size={20} />} 
          label="Training" 
        />
        <NavButton 
          active={activeTab === 'insights'} 
          onClick={() => setActiveTab('insights')} 
          icon={<BarChart3 size={20} />} 
          label="Insights" 
        />
        <NavButton 
          active={activeTab === 'profile'} 
          onClick={() => setActiveTab('profile')} 
          icon={<User size={20} />} 
          label="Profile" 
        />
      </nav>
    </div>
  );
}

// --- Sub-Screens ---

function SanctuaryScreen() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-8"
    >
      <section>
        <h2 className="text-3xl font-bold tracking-tight">Hi Rajan 👋</h2>
        <p className="text-[#757575] mt-1">Your AI coach is fully unlocked — make the most of it</p>
      </section>

      {/* AI Coach Hero */}
      <section className="bg-gradient-to-br from-[#176a21] to-[#00460e] rounded-[24px] p-6 text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
        <div className="relative z-10 flex items-center justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2 bg-white/20 w-fit px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
              <Brain size={12} />
              AI Coach Active
            </div>
            <h3 className="text-xl font-bold">Ready for your morning flow?</h3>
            <p className="text-white/80 text-sm">Based on your 7h sleep and high recovery score.</p>
          </div>
          <button className="bg-[#9df197] text-[#00460e] px-6 py-3 rounded-full font-bold text-sm shadow-lg active:scale-95 transition-all">
            Start AI Session
          </button>
        </div>
      </section>

      {/* 3D Physio Analyzer (Enterprise/Pro Feature) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold">3D Physio Analyzer</h3>
          <span className="text-[#4CAF50] text-sm font-semibold flex items-center gap-1">
            Full Scan <ChevronRight size={16} />
          </span>
        </div>
        <div className="glass-card rounded-[24px] p-6 grid grid-cols-2 gap-6 items-center">
          <div className="relative h-48 bg-gray-100/50 rounded-xl flex items-center justify-center overflow-hidden">
            {/* Simulated 3D Muscle Map */}
            <div className="absolute inset-0 flex items-center justify-center opacity-20">
              <Activity size={120} className="text-[#4CAF50]" />
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-24 h-40 border-2 border-[#4CAF50]/30 rounded-full relative">
                <div className="absolute top-4 left-1/2 -translate-x-1/2 w-8 h-8 bg-[#4CAF50]/40 rounded-full blur-md animate-pulse"></div>
                <div className="absolute top-16 left-2 w-4 h-12 bg-[#4CAF50]/20 rounded-full"></div>
                <div className="absolute top-16 right-2 w-4 h-12 bg-[#4CAF50]/20 rounded-full"></div>
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-12 h-16 bg-[#4CAF50]/60 rounded-full blur-lg"></div>
              </div>
              <span className="text-[10px] font-bold text-[#4CAF50] mt-2 uppercase tracking-tighter">Muscle Fatigue: Low</span>
            </div>
          </div>
          <div className="space-y-4">
            {MUSCLE_DATA.map((m) => (
              <div key={m.name} className="space-y-1">
                <div className="flex justify-between text-[10px] font-bold uppercase text-[#757575]">
                  <span>{m.name}</span>
                  <span>{m.value}%</span>
                </div>
                <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${m.value}%` }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: m.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Family Hub (Enterprise/Pro Feature) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold">Family Progress</h3>
          <button className="p-2 bg-white rounded-full shadow-sm">
            <Users size={18} className="text-[#4CAF50]" />
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar">
          <FamilyMember name="Me" progress={84} active />
          <FamilyMember name="Sarah" progress={62} />
          <FamilyMember name="Leo" progress={95} />
          <FamilyMember name="Mom" progress={45} />
          <div className="flex flex-col items-center gap-2 shrink-0">
            <div className="w-14 h-14 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-400">
              <X size={20} className="rotate-45" />
            </div>
            <span className="text-[10px] font-bold text-gray-400">Add</span>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function TrainingScreen() {
  const categories = [
    { title: "Gym Training", icon: <Dumbbell />, status: "Premium", color: "bg-[#4CAF50]", text: "Full access to 500+ routines" },
    { title: "Yoga & Med.", icon: <Zap />, status: "Active", color: "bg-[#9C27B0]", text: "Mindfulness & Recovery" },
    { title: "Physiotherapy", icon: <Activity />, status: "Pro", color: "bg-[#00BCD4]", text: "AI-guided injury rehab" },
    { title: "Nutrition", icon: <Zap />, status: "Elite", color: "bg-[#FF9800]", text: "Macro-balanced meal plans" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 10 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -10 }}
      className="space-y-6"
    >
      <h2 className="text-2xl font-bold">Training Hub</h2>
      <div className="grid grid-cols-1 gap-4">
        {categories.map((cat) => (
          <div key={cat.title} className="glass-card rounded-[24px] p-5 flex items-center justify-between group hover:shadow-md transition-all cursor-pointer">
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 ${cat.color} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                {cat.icon}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-bold">{cat.title}</h4>
                  <span className={`${cat.color}/10 ${cat.color.replace('bg-', 'text-')} text-[8px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest`}>
                    {cat.status}
                  </span>
                </div>
                <p className="text-xs text-[#757575] mt-0.5">{cat.text}</p>
              </div>
            </div>
            <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:text-[#4CAF50] group-hover:bg-[#4CAF50]/10 transition-all">
              <ArrowRight size={18} />
            </div>
          </div>
        ))}
      </div>

      <section className="pt-4">
        <h3 className="text-lg font-bold mb-4">Recommended for You</h3>
        <div className="bg-white rounded-[24px] p-4 shadow-sm flex items-center gap-4">
          <div className="w-20 h-20 bg-gray-200 rounded-xl overflow-hidden">
            <img src="https://picsum.photos/seed/workout/200/200" alt="Workout" className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <h5 className="font-bold text-sm">Full Body AI Sculpt</h5>
            <div className="flex items-center gap-3 text-[10px] text-[#757575] mt-1">
              <span className="flex items-center gap-1"><Clock size={10} /> 45 min</span>
              <span className="flex items-center gap-1"><Zap size={10} /> High Intensity</span>
            </div>
            <button className="mt-2 text-[#4CAF50] text-xs font-bold">Start Now →</button>
          </div>
        </div>
      </section>
    </motion.div>
  );
}

function InsightsScreen() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.98 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Insights</h2>
        <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-full shadow-sm text-xs font-bold text-[#757575]">
          <Calendar size={14} />
          This Week
        </div>
      </div>

      {/* Main Chart */}
      <section className="glass-card rounded-[24px] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h4 className="font-bold text-sm">Activity Overview</h4>
            <p className="text-[10px] text-[#757575]">Steps vs Calories burned</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-[#4CAF50]"></div>
              <span className="text-[10px] font-bold text-[#757575]">Steps</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-[#9C27B0]"></div>
              <span className="text-[10px] font-bold text-[#757575]">Cals</span>
            </div>
          </div>
        </div>
        <div className="h-[200px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={ACTIVITY_DATA}>
              <defs>
                <linearGradient id="colorSteps" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4CAF50" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#4CAF50" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis 
                dataKey="day" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fontSize: 10, fill: '#757575', fontWeight: 600 }} 
                dy={10}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                labelStyle={{ fontWeight: 'bold', marginBottom: '4px' }}
              />
              <Area 
                type="monotone" 
                dataKey="steps" 
                stroke="#4CAF50" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorSteps)" 
              />
              <Area 
                type="monotone" 
                dataKey="calories" 
                stroke="#9C27B0" 
                strokeWidth={3}
                fill="transparent"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-4">
        <StatCard title="Avg. Heart Rate" value="72" unit="bpm" trend="+2%" icon={<Heart size={16} className="text-red-500" />} />
        <StatCard title="Sleep Quality" value="88" unit="%" trend="+5%" icon={<Brain size={16} className="text-purple-500" />} />
      </div>

      <section className="glass-card rounded-[24px] p-5">
        <h4 className="font-bold text-sm mb-4">Focus Time Distribution</h4>
        <div className="h-[150px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={ACTIVITY_DATA}>
              <Bar dataKey="focus" radius={[4, 4, 0, 0]}>
                {ACTIVITY_DATA.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.focus > 40 ? '#4CAF50' : '#81C784'} />
                ))}
              </Bar>
              <XAxis dataKey="day" hide />
              <Tooltip cursor={{ fill: 'transparent' }} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>
    </motion.div>
  );
}

function ProfileScreen() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="space-y-8"
    >
      <div className="flex flex-col items-center text-center space-y-4">
        <div className="relative">
          <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden">
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgKHCkhVWI5slqyJ2H-n2AjvvMQwNDvDYgI1-f-5ZVy87ST-RV36MZ5Ez_E32EBPrEaBJt-kx44t0c600hlKc-p8afAjSBaaCairb9jzClXkxaGxwaBeRnYMqt8Gre8B1k8Qlx_yCf7wV1rvJODh6Wj0EobeudfvlBuz83Rc96QGyFTuwb5MBp7HgHdJ33ss4AcpYZH-Vd5BvuqEeFf6P0WpH9D37UBMZFqIl4qqFCXqASjpvxPe8c1Y-xPqepsxnWpX1uHstN0g" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div className="absolute bottom-0 right-0 bg-[#4CAF50] text-white p-1.5 rounded-full border-2 border-white shadow-md">
            <Zap size={14} fill="currentColor" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-bold">Rajan Omni</h2>
          <p className="text-sm text-[#757575]">OmniFit Pro Member since April 2026</p>
        </div>
      </div>

      <div className="space-y-2">
        <ProfileItem icon={<User size={18} />} label="Personal Information" />
        <ProfileItem icon={<ShieldCheck size={18} />} label="Privacy & Security" />
        <ProfileItem icon={<CreditCard size={18} />} label="Subscription & Billing" />
        <ProfileItem icon={<Users size={18} />} label="Family Sharing" badge="3 Active" />
        <ProfileItem icon={<RotateCcw size={18} />} label="Workout History" />
      </div>

      <button className="w-full py-4 text-red-500 font-bold text-sm bg-red-50 rounded-2xl active:scale-95 transition-all">
        Log Out
      </button>
    </motion.div>
  );
}

// --- Shared Components ---

function PaymentScreen({ 
  selectedPlan, 
  setSelectedPlan, 
  selectedMethod, 
  setSelectedMethod, 
  showTrialBanner, 
  setShowTrialBanner,
  onSuccess
}: any) {
  const [upiId, setUpiId] = useState('');
  const features = [
    "Unlimited Gym Workouts",
    "AI Voice & Camera Coaching",
    "3D Physio Analyzer (Muscle → Bone)",
    "Personalized Nutrition Plans",
    "Family Progress Tracking",
    "Daily Reports & Insights"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E8F5E9] to-[#F3E5F5] text-[#1E1E1E] pb-10">
      <AnimatePresence>
        {showTrialBanner && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-[#FFF3E0] overflow-hidden"
          >
            <div className="px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2 text-[#E65100] text-sm font-medium">
                <span>⏳</span>
                <span>Your trial has ended — upgrade to continue your progress</span>
              </div>
              <button onClick={() => setShowTrialBanner(false)} className="text-[#E65100]">
                <X size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <header className="px-6 pt-6 pb-5 flex items-center">
        <button className="p-2 -ml-2 hover:bg-black/5 rounded-full transition-colors">
          <ChevronLeft size={24} color="#1E1E1E" />
        </button>
        <div className="flex-1 text-center pr-8">
          <h1 className="text-[20px] font-bold leading-tight">Upgrade to OmniFit Pro</h1>
          <p className="text-[14px] text-[#757575] mt-0.5">Unlock your complete AI fitness coach</p>
        </div>
      </header>

      <main className="px-6 space-y-6">
        <section className="glass-card rounded-[20px] p-4 shadow-sm">
          <ul className="space-y-3">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-3">
                <div className="bg-[#4CAF50]/10 p-0.5 rounded-full">
                  <Check size={16} className="text-[#4CAF50]" strokeWidth={3} />
                </div>
                <span className="text-[14px] font-medium text-[#1E1E1E]">{feature}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => setSelectedPlan('monthly')}
            className={`relative flex flex-col items-start p-4 rounded-[16px] bg-white transition-all text-left ${
              selectedPlan === 'monthly' ? 'border-2 border-[#4CAF50] shadow-md' : 'border border-[#E0E0E0] shadow-sm'
            }`}
          >
            <span className="text-[18px] font-bold">₹299</span>
            <span className="text-[12px] text-[#757575]">/ month</span>
            <span className="text-[12px] text-[#757575] mt-1">Billed monthly</span>
          </button>

          <button 
            onClick={() => setSelectedPlan('yearly')}
            className={`relative flex flex-col items-start p-4 rounded-[16px] bg-white transition-all text-left ${
              selectedPlan === 'yearly' ? 'border-2 border-[#4CAF50] green-glow shadow-lg' : 'border border-[#E0E0E0] shadow-sm'
            }`}
          >
            <div className="absolute -top-2.5 right-2 flex flex-col items-end gap-1">
              <span className="bg-[#4CAF50] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Most Popular</span>
              <span className="bg-[#FFC107] text-[#1E1E1E] text-[10px] font-bold px-2 py-0.5 rounded-full">Save 40%</span>
            </div>
            <span className="text-[18px] font-bold">₹1999</span>
            <span className="text-[12px] text-[#757575]">/ year</span>
            <span className="text-[12px] text-[#4CAF50] font-semibold mt-1">Best value</span>
          </button>
        </section>

        <section className="space-y-3">
          <h2 className="text-[16px] font-bold mt-2">Choose Payment Method</h2>
          <div className="space-y-2">
            <PaymentOptionItem id="gpay" label="Pay via Google Pay" icon={<div className="w-6 h-6 bg-white rounded flex items-center justify-center shadow-sm border border-gray-100 font-bold text-[10px] text-blue-600">GPay</div>} selected={selectedMethod === 'gpay'} onClick={() => setSelectedMethod('gpay')} />
            
            <div className={`rounded-[16px] overflow-hidden transition-all border ${selectedMethod === 'upi' ? 'border-[#4CAF50] bg-[#4CAF50]/5' : 'border-white/20 bg-white/80'}`}>
              <button onClick={() => setSelectedMethod('upi')} className="w-full p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 bg-white rounded flex items-center justify-center shadow-sm border border-gray-100 font-bold text-[10px] text-purple-600 italic">UPI</div>
                  <span className="text-[14px] font-medium">Enter UPI ID</span>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'upi' ? 'border-[#4CAF50]' : 'border-gray-300'}`}>
                  {selectedMethod === 'upi' && <div className="w-2.5 h-2.5 bg-[#4CAF50] rounded-full" />}
                </div>
              </button>
              <AnimatePresence>
                {selectedMethod === 'upi' && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-3 pb-3">
                    <input type="text" placeholder="example@upi" value={upiId} onChange={(e) => setUpiId(e.target.value)} className="w-full bg-gray-100/50 border-none rounded-[12px] p-3 text-sm focus:ring-2 focus:ring-[#4CAF50] outline-none" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className={`rounded-[16px] overflow-hidden transition-all border ${selectedMethod === 'qr' ? 'border-[#4CAF50] bg-[#4CAF50]/5' : 'border-white/20 bg-white/80'}`}>
              <button onClick={() => setSelectedMethod('qr')} className="w-full p-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <QrCode size={24} className="text-gray-600" />
                  <span className="text-[14px] font-medium">Scan & Pay</span>
                </div>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'qr' ? 'border-[#4CAF50]' : 'border-gray-300'}`}>
                  {selectedMethod === 'qr' && <div className="w-2.5 h-2.5 bg-[#4CAF50] rounded-full" />}
                </div>
              </button>
              <AnimatePresence>
                {selectedMethod === 'qr' && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-3 pb-4 flex justify-center">
                    <div className="w-[120px] h-[120px] bg-gray-200 rounded-lg flex flex-col items-center justify-center gap-2 border-2 border-dashed border-gray-300">
                      <QrCode size={40} className="text-gray-400" />
                      <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">QR Code</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <PaymentOptionItem id="other" label="Pay via other UPI apps" icon={<div className="flex items-center gap-2"><div className="w-5 h-5 bg-purple-100 rounded-full flex items-center justify-center text-[8px] font-bold text-purple-700">Ph</div><div className="w-5 h-5 bg-blue-100 rounded-full flex items-center justify-center text-[8px] font-bold text-blue-700">Py</div><div className="w-5 h-5 bg-orange-100 rounded-full flex items-center justify-center text-[8px] font-bold text-orange-700">Am</div></div>} selected={selectedMethod === 'other'} onClick={() => setSelectedMethod('other')} />
          </div>
        </section>

        <div className="pt-4">
          <button 
            onClick={onSuccess}
            className="w-full h-[50px] bg-[#4CAF50] text-white rounded-[24px] font-semibold text-[16px] flex items-center justify-center gap-2 shadow-lg shadow-[#4CAF50]/20 active:scale-[0.98] transition-all"
          >
            Pay & Unlock Pro
            <ArrowRight size={18} />
          </button>
        </div>

        <footer className="flex flex-col items-center gap-2 pt-2 pb-6">
          <div className="flex items-center gap-4 text-[#757575] text-[12px]">
            <div className="flex items-center gap-1"><Lock size={12} /><span>100% Secure Payments</span></div>
            <div className="flex items-center gap-1"><ShieldCheck size={12} /><span>Trusted UPI Gateways</span></div>
          </div>
          <div className="flex items-center gap-1 text-[#757575] text-[12px]"><RotateCcw size={12} /><span>Cancel anytime</span></div>
        </footer>
      </main>
    </div>
  );
}

function NavButton({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-all ${active ? 'text-[#176a21]' : 'text-[#757575]'}`}
    >
      <div className={`p-2 rounded-full transition-all ${active ? 'bg-[#4CAF50]/10' : ''}`}>
        {icon}
      </div>
      <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
    </button>
  );
}

function FamilyMember({ name, progress, active = false }: { name: string, progress: number, active?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-2 shrink-0">
      <div className={`w-14 h-14 rounded-full p-1 border-2 ${active ? 'border-[#4CAF50]' : 'border-gray-200'}`}>
        <div className="w-full h-full rounded-full bg-gray-200 overflow-hidden">
          <img src={`https://picsum.photos/seed/${name}/100/100`} alt={name} className="w-full h-full object-cover" />
        </div>
      </div>
      <div className="flex flex-col items-center">
        <span className="text-[10px] font-bold">{name}</span>
        <span className={`text-[8px] font-bold ${progress > 80 ? 'text-[#4CAF50]' : 'text-orange-500'}`}>{progress}%</span>
      </div>
    </div>
  );
}

function StatCard({ title, value, unit, trend, icon }: { title: string, value: string, unit: string, trend: string, icon: React.ReactNode }) {
  return (
    <div className="glass-card rounded-[24px] p-4 space-y-2">
      <div className="flex items-center justify-between">
        <div className="p-2 bg-gray-50 rounded-lg">{icon}</div>
        <span className="text-[10px] font-bold text-[#4CAF50]">{trend}</span>
      </div>
      <div>
        <h5 className="text-[10px] font-bold text-[#757575] uppercase tracking-wider">{title}</h5>
        <div className="flex items-baseline gap-1">
          <span className="text-xl font-bold">{value}</span>
          <span className="text-[10px] text-[#757575]">{unit}</span>
        </div>
      </div>
    </div>
  );
}

function ProfileItem({ icon, label, badge }: { icon: React.ReactNode, label: string, badge?: string }) {
  return (
    <button className="w-full p-4 bg-white rounded-2xl flex items-center justify-between group active:scale-[0.99] transition-all">
      <div className="flex items-center gap-4">
        <div className="text-[#757575] group-hover:text-[#4CAF50] transition-colors">{icon}</div>
        <span className="text-sm font-medium">{label}</span>
      </div>
      <div className="flex items-center gap-2">
        {badge && <span className="bg-[#4CAF50]/10 text-[#4CAF50] text-[10px] font-bold px-2 py-0.5 rounded-full">{badge}</span>}
        <ChevronRight size={16} className="text-gray-300" />
      </div>
    </button>
  );
}

function PaymentOptionItem({ id, label, icon, selected, onClick }: { 
  id: PaymentMethod, 
  label: string, 
  icon: React.ReactNode, 
  selected: boolean, 
  onClick: () => void 
}) {
  return (
    <button 
      onClick={onClick}
      className={`w-full p-3 rounded-[16px] flex items-center justify-between transition-all border ${
        selected ? 'border-[#4CAF50] bg-[#4CAF50]/5' : 'border-white/20 bg-white/80'
      }`}
    >
      <div className="flex items-center gap-3">
        {icon}
        <span className="text-[14px] font-medium">{label}</span>
      </div>
      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selected ? 'border-[#4CAF50]' : 'border-gray-300'}`}>
        {selected && <div className="w-2.5 h-2.5 bg-[#4CAF50] rounded-full" />}
      </div>
    </button>
  );
}
