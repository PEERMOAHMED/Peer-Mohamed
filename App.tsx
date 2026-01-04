
import React, { useState, useEffect, useCallback } from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Info, 
  BrainCircuit, 
  RefreshCw, 
  ShieldAlert,
  Twitter,
  MessageSquare,
  Send,
  Youtube,
  Globe,
  PieChart as PieIcon,
  Activity,
  Zap
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  PieChart,
  Pie,
  Legend
} from 'recharts';
import { SUPPORTED_CRYPTO, SOCIAL_SOURCES } from './constants';
import { PredictionData, CryptoAsset } from './types';
import { getCryptoPrediction } from './geminiService';

const COLORS = ['#22c55e', '#94a3b8', '#ef4444'];
const EMOTION_COLORS = {
  fear: '#f97316',
  greed: '#22c55e',
  optimism: '#06b6d4',
  panic: '#ef4444'
};

const App: React.FC = () => {
  const [selectedCrypto, setSelectedCrypto] = useState<CryptoAsset>(SUPPORTED_CRYPTO[0]);
  const [selectedSources, setSelectedSources] = useState<string[]>(['twitter', 'reddit', 'news']);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<PredictionData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchPrediction = useCallback(async () => {
    if (selectedSources.length === 0) {
      setError("Please select at least one social media source.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const result = await getCryptoPrediction(selectedCrypto.name, selectedSources);
      setData(result);
    } catch (err) {
      setError("Failed to fetch prediction. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [selectedCrypto, selectedSources]);

  useEffect(() => {
    fetchPrediction();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleSource = (id: string) => {
    setSelectedSources(prev => 
      prev.includes(id) ? prev.filter(s => s !== id) : [...prev, id]
    );
  };

  const getPlatformIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'twitter': return <Twitter size={14} className="text-blue-400" />;
      case 'reddit': return <MessageSquare size={14} className="text-orange-500" />;
      case 'telegram': return <Send size={14} className="text-sky-400" />;
      case 'youtube': return <Youtube size={14} className="text-red-500" />;
      case 'news': return <Globe size={14} className="text-emerald-400" />;
      default: return <Info size={14} />;
    }
  };

  const getSentimentLabel = (score: number) => {
    if (score >= 75) return { text: 'Extremely Bullish', color: 'text-green-400' };
    if (score >= 60) return { text: 'Bullish', color: 'text-green-500' };
    if (score >= 40) return { text: 'Neutral', color: 'text-slate-400' };
    if (score >= 25) return { text: 'Bearish', color: 'text-red-500' };
    return { text: 'Extremely Bearish', color: 'text-red-400' };
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8">
      {/* Header */}
      <header className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2.5 rounded-xl shadow-lg shadow-indigo-500/20">
            <BrainCircuit size={32} className="text-white" />
          </div>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight">CryptoPulse <span className="text-indigo-400">AI</span></h1>
            <p className="text-slate-400 text-sm">Sentiment-Driven Market Analytics</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="bg-slate-900/50 border border-slate-800 rounded-lg flex p-1">
            {SUPPORTED_CRYPTO.map(crypto => (
              <button
                key={crypto.id}
                onClick={() => setSelectedCrypto(crypto)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  selectedCrypto.id === crypto.id 
                    ? 'bg-indigo-600 text-white shadow-lg' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {crypto.symbol}
              </button>
            ))}
          </div>
          <button 
            onClick={fetchPrediction}
            disabled={loading}
            className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white px-4 py-2 rounded-lg font-semibold flex items-center gap-2 transition-all shadow-lg shadow-indigo-500/10 active:scale-95"
          >
            <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
            {loading ? 'Analyzing...' : 'Refresh Analysis'}
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar Controls */}
        <aside className="lg:col-span-3 space-y-6">
          <section className="glass-card p-5 rounded-2xl">
            <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Zap size={16} /> Data Sources
            </h3>
            <div className="space-y-3">
              {SOCIAL_SOURCES.map(source => (
                <label 
                  key={source.id} 
                  className="flex items-center justify-between p-3 rounded-xl border border-slate-800 bg-slate-900/40 cursor-pointer hover:border-indigo-500/50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <span className="group-hover:scale-110 transition-transform">{getPlatformIcon(source.id)}</span>
                    <span className="text-sm font-medium text-slate-300">{source.name}</span>
                  </div>
                  <input 
                    type="checkbox"
                    checked={selectedSources.includes(source.id)}
                    onChange={() => toggleSource(source.id)}
                    className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 bg-slate-800 border-slate-700"
                  />
                </label>
              ))}
            </div>
          </section>

          <section className="bg-indigo-600/10 border border-indigo-500/20 p-5 rounded-2xl">
            <div className="flex items-center gap-2 text-indigo-400 mb-2">
              <ShieldAlert size={18} />
              <h4 className="font-bold">AI Note</h4>
            </div>
            <p className="text-xs text-indigo-200/70 leading-relaxed">
              Our AI analyzes massive datasets of social chatter in real-time. Sentiment often precedes price action by 2-6 hours in high-volatility environments.
            </p>
          </section>
        </aside>

        {/* Dashboard Content */}
        <div className="lg:col-span-9 space-y-6">
          {error && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 p-4 rounded-xl flex items-center gap-3">
              <ShieldAlert />
              <p>{error}</p>
            </div>
          )}

          {data ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Primary Prediction Card */}
              <div className={`lg:col-span-2 glass-card p-6 rounded-3xl border-l-4 ${
                data.prediction.direction === 'UP' ? 'border-l-green-500 neon-glow-green' : 
                data.prediction.direction === 'DOWN' ? 'border-l-red-500 neon-glow-red' : 'border-l-slate-500'
              }`}>
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-[0.2em] mb-1 block">Short-Term Forecast</span>
                    <h2 className="text-4xl font-black flex items-center gap-3">
                      {data.prediction.direction === 'UP' ? <TrendingUp size={40} className="text-green-500" /> : 
                       data.prediction.direction === 'DOWN' ? <TrendingDown size={40} className="text-red-500" /> : 
                       <Minus size={40} className="text-slate-400" />}
                      {data.prediction.direction}
                    </h2>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-1 block">Expected Move</span>
                    <span className={`text-2xl font-bold ${data.prediction.direction === 'UP' ? 'text-green-400' : 'text-red-400'}`}>
                      {data.prediction.change}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                    <p className="text-slate-500 text-xs font-semibold mb-1 uppercase tracking-wider">AI Confidence</p>
                    <div className="flex items-end gap-2">
                      <span className="text-3xl font-bold text-white">{data.prediction.confidence}%</span>
                      <div className="w-full bg-slate-800 h-2 rounded-full mb-2 overflow-hidden">
                        <div 
                          className="h-full bg-indigo-500 transition-all duration-1000" 
                          style={{ width: `${data.prediction.confidence}%` }}
                        />
                      </div>
                    </div>
                  </div>
                  <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                    <p className="text-slate-500 text-xs font-semibold mb-1 uppercase tracking-wider">Overall Sentiment</p>
                    <div className="flex items-center justify-between">
                      <span className="text-3xl font-bold text-white">{data.overallSentiment}</span>
                      <span className={`text-sm font-bold ${getSentimentLabel(data.overallSentiment).color}`}>
                        {getSentimentLabel(data.overallSentiment).text}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-6">
                  <h4 className="text-sm font-bold text-slate-300 mb-3 flex items-center gap-2">
                    <Activity size={16} className="text-indigo-400" /> AI Executive Summary
                  </h4>
                  <p className="text-slate-400 text-sm leading-relaxed italic">
                    "{data.summary}"
                  </p>
                </div>
              </div>

              {/* Emotion Pulse */}
              <div className="glass-card p-6 rounded-3xl flex flex-col">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
                  <Activity size={16} /> Market Emotion Pulse
                </h3>
                <div className="flex-1 space-y-4">
                  {Object.entries(data.emotions).map(([key, val]) => (
                    <div key={key}>
                      <div className="flex justify-between text-xs font-bold uppercase mb-1">
                        <span className="text-slate-500">{key}</span>
                        <span style={{ color: EMOTION_COLORS[key as keyof typeof EMOTION_COLORS] }}>{val}%</span>
                      </div>
                      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <div 
                          className="h-full transition-all duration-1000"
                          style={{ 
                            width: `${val}%`, 
                            backgroundColor: EMOTION_COLORS[key as keyof typeof EMOTION_COLORS] 
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex justify-center">
                  <ResponsiveContainer width="100%" height={120}>
                    <PieChart>
                      <Pie
                        data={Object.entries(data.emotions).map(([name, value]) => ({ name, value }))}
                        innerRadius={30}
                        outerRadius={50}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {Object.entries(data.emotions).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={EMOTION_COLORS[entry[0] as keyof typeof EMOTION_COLORS]} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                        itemStyle={{ color: '#f8fafc', fontSize: '12px' }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Reason Panels */}
              <div className="glass-card p-6 rounded-3xl">
                <h3 className="text-sm font-bold text-green-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <TrendingUp size={16} /> Bullish Factors
                </h3>
                <ul className="space-y-3">
                  {data.reasonsUp.map((reason, i) => (
                    <li key={i} className="flex items-start gap-3 group">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] group-hover:scale-150 transition-transform" />
                      <p className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors">{reason}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-card p-6 rounded-3xl">
                <h3 className="text-sm font-bold text-red-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                  <TrendingDown size={16} /> Bearish Factors
                </h3>
                <ul className="space-y-3">
                  {data.reasonsDown.map((reason, i) => (
                    <li key={i} className="flex items-start gap-3 group">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)] group-hover:scale-150 transition-transform" />
                      <p className="text-sm text-slate-400 group-hover:text-slate-200 transition-colors">{reason}</p>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="glass-card p-6 rounded-3xl overflow-hidden">
                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-6 flex items-center gap-2">
                  <PieIcon size={16} /> Platform Distribution
                </h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data.platforms} layout="vertical" margin={{ left: -10 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                      <XAxis type="number" hide />
                      <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={10} width={70} />
                      <Tooltip 
                        cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                        contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                      />
                      <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: '10px' }} />
                      <Bar dataKey="positive" stackId="a" fill="#22c55e" radius={[0, 0, 0, 0]} barSize={20} />
                      <Bar dataKey="neutral" stackId="a" fill="#94a3b8" radius={[0, 0, 0, 0]} />
                      <Bar dataKey="negative" stackId="a" fill="#ef4444" radius={[0, 4, 4, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-[60vh] flex flex-col items-center justify-center space-y-4">
              <div className="relative">
                <div className="absolute inset-0 bg-indigo-500 blur-3xl opacity-20 animate-pulse"></div>
                <BrainCircuit size={80} className="text-indigo-500 animate-bounce relative z-10" />
              </div>
              <div className="text-center">
                <h2 className="text-xl font-bold mb-2">Initialize Pulse Analysis</h2>
                <p className="text-slate-500 max-w-sm">
                  Select your target asset and data sources to begin the real-time AI sentiment scan.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-900 pb-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-slate-500 text-xs">
            <ShieldAlert size={14} />
            <p>Educational purposes only. This is not financial advice. Cryptocurrency markets are highly volatile.</p>
          </div>
          <div className="flex items-center gap-4 text-slate-500 text-xs font-medium">
            <span>AI Model: Gemini 3 Flash</span>
            <span className="w-1 h-1 bg-slate-800 rounded-full" />
            <span>Updated: {data ? new Date(data.timestamp).toLocaleString() : 'Never'}</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
