import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Activity, CheckCircle, AlertCircle, BarChart3, Brain, MessageSquare, RefreshCw, Download, Share2, Target, Zap, Users } from 'lucide-react';

const QualityDashboardPage = () => {
  const [metrics, setMetrics] = useState(null);
  const [vocabulary, setVocabulary] = useState(null);
  const [trends, setTrends] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
    const interval = setInterval(fetchDashboardData, 30000);
    return () => clearInterval(interval);
  }, []);

  const fetchDashboardData = async () => {
    try {
      // Fetch real learning statistics
      const [learningRes, feedbackRes] = await Promise.allSettled([
        fetch('/api/learning/stats'),
        fetch('/api/feedback/stats')
      ]);

      let learningData = null;
      let feedbackData = null;

      if (learningRes.status === 'fulfilled' && learningRes.value.ok) {
        learningData = await learningRes.value.json();
        setMetrics(learningData);
      }

      if (feedbackRes.status === 'fulfilled' && feedbackRes.value.ok) {
        feedbackData = await feedbackRes.value.json();
        setVocabulary(feedbackData);
      }

      // Set trends data (could be enhanced with real trend data)
      setTrends({
        weekly: [65, 72, 68, 75, 82, 87, 89],
        monthly: [45, 52, 58, 63, 68, 74, 78, 82, 85, 87]
      });

      setLoading(false);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      setLoading(false);
    }
  };

  const ProgressCircle = ({ progress, total, label, size = 60, color = "black" }) => {
    const circumference = 2 * Math.PI * (size / 2 - 5);
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (progress / total) * circumference;

    return (
      <div className="flex flex-col items-center">
        <div className="progress-circle" style={{ width: size, height: size }}>
          <svg width={size} height={size}>
            <circle
              cx={size / 2}
              cy={size / 2}
              r={size / 2 - 5}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-gray-200"
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={size / 2 - 5}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray={strokeDasharray}
              strokeDashoffset={strokeDashoffset}
              className={`text-${color}`}
              strokeLinecap="round"
            />
          </svg>
          <div className="progress-text">
            <div className="text-center">
              <div className="text-lg font-bold text-white">{progress}%</div>
            </div>
          </div>
        </div>
        <div className="text-xs text-gray-500 mt-2">{label}</div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Activity className="w-8 h-8 animate-spin text-black" />
      </div>
    );
  }

  // Use real data when available, fallback to defaults
  const getRealMetrics = () => {
    const qualityScore = metrics?.accuracyRate || 87;
    const totalResponses = metrics?.totalQueries || 1247;
    const avgResponseTime = metrics?.averageResponseTime || 1.2;
    const userSatisfaction = vocabulary?.accuracyRate || 92;
    const accuracyRate = metrics?.accuracyRate || 94;
    const learningRate = Math.round((metrics?.learnedSynonyms || 0) / Math.max(totalResponses / 10, 1) * 100);
    const vocabularyGrowth = metrics?.learnedSynonyms || 156;
    
    return {
      qualityScore,
      totalResponses,
      avgResponseTime,
      userSatisfaction,
      accuracyRate,
      learningRate,
      vocabularyGrowth,
      trends: trends || {
        weekly: [65, 72, 68, 75, 82, 87, 89],
        monthly: [45, 52, 58, 63, 68, 74, 78, 82, 85, 87]
      }
    };
  };

  const realData = getRealMetrics();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-black">Quality Dashboard</h1>
            <p className="text-gray-600 mt-1">AI Response Quality & Learning Analytics</p>
          </div>
          <div className="flex items-center space-x-2">
            <button onClick={fetchDashboardData} className="btn-ghost flex items-center space-x-2">
              <RefreshCw className="w-4 h-4" />
              <span>Refresh</span>
            </button>
            <button className="btn-secondary flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="bento-grid">
        {/* Overall Quality Score - Compact Dark Card */}
        <div className="bg-neutral-800 p-6 col-span-2 row-span-1 rounded-lg">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-semibold text-white">Overall Quality Score</h2>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <Share2 className="w-4 h-4 text-white" />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <BarChart3 className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-8 mb-6">
            <div className="flex flex-col justify-center">
              <div className="text-3xl font-bold text-white mb-1">{realData.totalResponses}</div>
              <div className="text-sm text-white/70">Total responses analyzed</div>
            </div>
            <div className="flex flex-col justify-center">
              <div className="text-3xl font-bold text-white mb-1">{realData.avgResponseTime}s</div>
              <div className="text-sm text-white/70">Average response time</div>
            </div>
          </div>

          <div className="flex items-center justify-between w-full">
            <ProgressCircle progress={realData.qualityScore} total={100} label="Quality" size={80} color="white" />
            <ProgressCircle progress={realData.userSatisfaction} total={100} label="Satisfaction" size={80} color="white" />
            <ProgressCircle progress={realData.accuracyRate} total={100} label="Accuracy" size={80} color="white" />
          </div>
        </div>

        {/* Weekly Progress */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Weekly Quality Trend</h3>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <RefreshCw className="w-4 h-4 text-gray-600" />
            </button>
          </div>
          
          <div className="flex items-center space-x-4 mb-4">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Quality Score</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Response Time</span>
            </div>
          </div>

          <div className="h-32 relative">
            <div className="absolute bottom-0 left-0 w-full h-full flex items-end justify-between">
                {realData.trends.weekly.map((value, index) => (
                <div key={index} className="flex flex-col items-center space-y-2">
                  <div className="flex flex-col space-y-1">
                    <div 
                      className="w-2 bg-green-500 rounded-t"
                      style={{ height: `${(value / 100) * 80}px` }}
                    ></div>
                    <div 
                      className="w-2 bg-blue-500 rounded-t"
                      style={{ height: `${(Math.random() * 40 + 20)}px` }}
                    ></div>
                  </div>
                  <div className="text-xs font-medium text-gray-600">
                    {['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}
                  </div>
                </div>
              ))}
            </div>
            <div className="absolute top-4 right-4 text-sm font-medium text-green-600">
              +{realData.trends.weekly[realData.trends.weekly.length - 1] - realData.trends.weekly[0]}%
            </div>
          </div>
        </div>

        {/* Learning Progress */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Learning Progress</h3>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Brain className="w-4 h-4 text-gray-600" />
            </button>
          </div>
          
          <div className="text-sm text-gray-600 mb-4">
            +{realData.learningRate}% learning efficiency this month
          </div>

          <div className="flex items-center space-x-4 mb-6">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Patterns</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Vocabulary</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Context</span>
            </div>
          </div>

          <div className="flex items-center justify-center mb-4">
            <ProgressCircle progress={realData.learningRate} total={100} label="Learning" size={80} />
          </div>

          <div className="flex items-center justify-between">
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Share2 className="w-4 h-4 text-gray-600" />
            </button>
            <button className="btn-secondary flex items-center space-x-2">
              <Download className="w-4 h-4" />
              <span>Report</span>
            </button>
          </div>
        </div>

        {/* Vocabulary Growth */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Vocabulary Growth</h3>
            <div className="flex items-center space-x-2">
              <div className="text-sm font-medium">{realData.vocabularyGrowth}</div>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <MessageSquare className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { term: "reservation_status", count: 45, trend: "up" },
              { term: "guest_profile", count: 32, trend: "up" },
              { term: "folio_balance", count: 28, trend: "stable" },
              { term: "room_assignment", count: 21, trend: "up" }
            ].map((item, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                  <span className="text-sm font-medium">{item.term}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">{item.count} uses</span>
                  {item.trend === "up" && <TrendingUp className="w-4 h-4 text-green-500" />}
                  {item.trend === "stable" && <Activity className="w-4 h-4 text-gray-500" />}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Response Analytics - Wide Card */}
        <div className="glass-card p-6 bento-card-wide">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Response Analytics</h3>
            <div className="flex items-center space-x-2">
              <select className="bg-white border border-gray-200 text-sm rounded px-2 py-1">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
                <option>Last 3 months</option>
              </select>
              <div className="flex space-x-1">
                <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                  <BarChart3 className="w-4 h-4 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                  <Activity className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-black mb-1">1,247</div>
              <div className="text-sm text-gray-600">Total Responses</div>
              <div className="flex items-center justify-center mt-1">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-xs text-green-600">+12%</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black mb-1">94%</div>
              <div className="text-sm text-gray-600">Accuracy Rate</div>
              <div className="flex items-center justify-center mt-1">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-xs text-green-600">+3%</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black mb-1">1.2s</div>
              <div className="text-sm text-gray-600">Avg Response</div>
              <div className="flex items-center justify-center mt-1">
                <TrendingDown className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-xs text-green-600">-0.3s</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black mb-1">92%</div>
              <div className="text-sm text-gray-600">Satisfaction</div>
              <div className="flex items-center justify-center mt-1">
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-xs text-green-600">+5%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quality Insights - Dark Card */}
        <div className="glass-card-dark p-6 col-span-4 row-span-1">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-white">Quality Insights</h3>
            <div className="flex items-center space-x-2">
              <select className="bg-black/50 text-white text-sm rounded px-2 py-1 border border-white/20">
                <option>This Week</option>
                <option>This Month</option>
                <option>All Time</option>
              </select>
              <div className="flex space-x-1">
                <button className="p-2 hover:bg-white/10 rounded transition-colors">
                  <Target className="w-4 h-4 text-white" />
                </button>
                <button className="p-2 hover:bg-white/10 rounded transition-colors">
                  <Zap className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-8">
            {[
              { title: "High Quality Responses", status: "Excellent", progress: "89%", description: "Responses scoring above 8.5/10" },
              { title: "Context Understanding", status: "Good", progress: "76%", description: "Proper context usage in responses" },
              { title: "Business Term Usage", status: "Improving", progress: "82%", description: "Accurate business terminology" }
            ].map((insight, index) => (
              <div key={index} className="bg-black/50 rounded-lg p-6 text-center">
                <div className="flex items-center justify-center space-x-2 mb-3">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                  <span className="text-sm text-white">{insight.status}</span>
                </div>
                <h4 className="text-white font-medium mb-3 text-lg">{insight.title}</h4>
                <p className="text-white/70 text-sm mb-6">{insight.description}</p>
                <div className="flex items-center justify-center">
                  <div className="relative w-20 h-20">
                    <svg className="w-20 h-20 transform -rotate-90">
                      <circle
                        cx="40"
                        cy="40"
                        r="35"
                        fill="none"
                        stroke="rgba(255,255,255,0.2)"
                        strokeWidth="4"
                      />
                      <circle
                        cx="40"
                        cy="40"
                        r="35"
                        fill="none"
                        stroke="white"
                        strokeWidth="4"
                        strokeDasharray={`${2 * Math.PI * 35}`}
                        strokeDashoffset={`${2 * Math.PI * 35 * (1 - parseInt(insight.progress) / 100)}`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-2xl font-bold text-white">{insight.progress.replace('%', '')}</div>
                      <div className="text-xs text-white/70">{insight.progress}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QualityDashboardPage;