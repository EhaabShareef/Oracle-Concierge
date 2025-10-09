import React, { useState, useEffect } from 'react';
import { Search, Filter, Book, FileText, Database, Users, Calendar, Download, Share2, RefreshCw, Eye, Star, Tag } from 'lucide-react';

const KnowledgeBasePage = () => {
  const [documents, setDocuments] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedTag, setSelectedTag] = useState('all');

  useEffect(() => {
    fetchKnowledgeData();
  }, []);

  const fetchKnowledgeData = async () => {
    try {
      const [docsRes, statsRes] = await Promise.all([
        fetch('/api/knowledge/documents'),
        fetch('/api/knowledge/stats')
      ]);

      if (docsRes.ok) {
        const data = await docsRes.json();
        setDocuments(data.documents || []);
      }

      if (statsRes.ok) {
        const data = await statsRes.json();
        setStats(data);
      }

      setLoading(false);
    } catch (error) {
      console.error('Error fetching knowledge data:', error);
      setLoading(false);
    }
  };

  const ProgressCircle = ({ progress, total, label, size = 60, color = "black" }) => {
    const circumference = 2 * Math.PI * (size / 2 - 5);
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference - (progress / total) * circumference;

    return (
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
            <div className="text-lg font-bold">{progress}</div>
            <div className="text-xs text-gray-500">{label}</div>
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <Book className="w-8 h-8 animate-spin text-black" />
      </div>
    );
  }

  const mockData = {
    totalDocuments: 1247,
    indexedDocuments: 1156,
    searchAccuracy: 94,
    lastIndexed: "2 minutes ago",
    categories: {
      'Tables': 234,
      'Columns': 456,
      'Relationships': 89,
      'Business Rules': 178,
      'API Documentation': 290
    },
    popularTags: ['reservation', 'guest', 'payment', 'room', 'folio', 'booking', 'checkin', 'checkout'],
    recentDocuments: [
      { title: "Reservation Management Guide", category: "Tables", tags: ["reservation", "booking"], size: "2.4 KB", lastModified: "2 min ago" },
      { title: "Guest Profile Schema", category: "Columns", tags: ["guest", "profile"], size: "1.8 KB", lastModified: "5 min ago" },
      { title: "Payment Processing Flow", category: "Business Rules", tags: ["payment", "financial"], size: "3.2 KB", lastModified: "8 min ago" },
      { title: "Room Assignment Logic", category: "API Documentation", tags: ["room", "assignment"], size: "2.1 KB", lastModified: "12 min ago" }
    ]
  };

  const filteredDocuments = mockData.recentDocuments.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doc.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || doc.category === selectedCategory;
    const matchesTag = selectedTag === 'all' || doc.tags.includes(selectedTag);
    
    return matchesSearch && matchesCategory && matchesTag;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-card p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-black">Knowledge Base</h1>
            <p className="text-gray-600 mt-1">Document Corpus & Search Analytics</p>
          </div>
          <div className="flex items-center space-x-2">
            <button onClick={fetchKnowledgeData} className="btn-ghost flex items-center space-x-2">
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

      {/* Search and Filters */}
      <div className="glass-card p-6">
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search documents, tags, or content..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-modern pl-10"
            />
          </div>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm"
          >
            <option value="all">All Categories</option>
            {Object.keys(mockData.categories).map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
          <select
            value={selectedTag}
            onChange={(e) => setSelectedTag(e.target.value)}
            className="bg-white border border-gray-200 rounded-lg px-3 py-2 text-sm"
          >
            <option value="all">All Tags</option>
            {mockData.popularTags.map(tag => (
              <option key={tag} value={tag}>{tag}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Bento Grid */}
      <div className="bento-grid">
        {/* Knowledge Overview - Large Dark Card */}
        <div className="glass-card-dark p-6 col-span-2 row-span-2 min-h-[400px]">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-semibold text-white">Knowledge Overview</h2>
            <div className="flex items-center space-x-2">
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <Share2 className="w-4 h-4 text-white" />
              </button>
              <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                <Book className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-12 mb-12">
            <div className="flex flex-col justify-center">
              <div className="text-5xl font-bold text-white mb-2">{mockData.totalDocuments}</div>
              <div className="text-sm text-white/70">Total documents indexed</div>
            </div>
            <div className="flex flex-col justify-center">
              <div className="text-5xl font-bold text-white mb-2">{mockData.indexedDocuments}</div>
              <div className="text-sm text-white/70">Documents searchable</div>
            </div>
          </div>

          <div className="flex items-center justify-center space-x-12">
            <ProgressCircle progress={mockData.searchAccuracy} total={100} label="Accuracy" size={100} color="white" />
            <ProgressCircle progress={Math.round((mockData.indexedDocuments / mockData.totalDocuments) * 100)} total={100} label="Indexed" size={100} color="white" />
            <ProgressCircle progress={85} total={100} label="Coverage" size={100} color="white" />
          </div>
        </div>

        {/* Document Categories */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Document Categories</h3>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Database className="w-4 h-4 text-gray-600" />
            </button>
          </div>
          
          <div className="space-y-3">
            {Object.entries(mockData.categories).map(([category, count], index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-black rounded-full"></div>
                  <span className="text-sm font-medium">{category}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">{count} docs</span>
                  <div className="w-16 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-black h-2 rounded-full" 
                      style={{ width: `${(count / Math.max(...Object.values(mockData.categories))) * 100}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Search Performance */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Search Performance</h3>
            <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
              <Search className="w-4 h-4 text-gray-600" />
            </button>
          </div>
          
          <div className="text-sm text-gray-600 mb-4">
            {mockData.searchAccuracy}% search accuracy
          </div>

          <div className="flex items-center space-x-4 mb-6">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Fast Results</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Relevant</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              <span className="text-sm text-gray-600">Complete</span>
            </div>
          </div>

          <div className="flex items-center justify-center mb-4">
            <ProgressCircle progress={mockData.searchAccuracy} total={100} label="Search" size={80} />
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

        {/* Popular Tags */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Popular Tags</h3>
            <div className="flex items-center space-x-2">
              <div className="text-sm font-medium">{mockData.popularTags.length}</div>
              <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                <Tag className="w-4 h-4 text-gray-600" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {mockData.popularTags.map((tag, index) => (
              <button
                key={index}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  selectedTag === tag 
                    ? 'bg-black text-white' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Recent Documents - Wide Card */}
        <div className="glass-card p-6 bento-card-wide">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Recent Documents</h3>
            <div className="flex items-center space-x-2">
              <select className="bg-white border border-gray-200 text-sm rounded px-2 py-1">
                <option>Last 24 hours</option>
                <option>Last 7 days</option>
                <option>Last 30 days</option>
              </select>
              <div className="flex space-x-1">
                <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                  <FileText className="w-4 h-4 text-gray-600" />
                </button>
                <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                  <Eye className="w-4 h-4 text-gray-600" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-black mb-1">{mockData.totalDocuments}</div>
              <div className="text-sm text-gray-600">Total Docs</div>
              <div className="flex items-center justify-center mt-1">
                <FileText className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-xs text-green-600">+12</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black mb-1">{mockData.searchAccuracy}%</div>
              <div className="text-sm text-gray-600">Search Accuracy</div>
              <div className="flex items-center justify-center mt-1">
                <Search className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-xs text-green-600">+3%</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black mb-1">2.1s</div>
              <div className="text-sm text-gray-600">Avg Search Time</div>
              <div className="flex items-center justify-center mt-1">
                <Calendar className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-xs text-green-600">-0.3s</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-black mb-1">{mockData.popularTags.length}</div>
              <div className="text-sm text-gray-600">Active Tags</div>
              <div className="flex items-center justify-center mt-1">
                <Tag className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-xs text-green-600">+2</span>
              </div>
            </div>
          </div>
        </div>

        {/* Document List - Dark Card */}
        <div className="glass-card-dark p-6 bento-card-wide">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Document Library</h3>
            <div className="flex items-center space-x-2">
              <select className="bg-black/50 text-white text-sm rounded px-2 py-1 border border-white/20">
                <option>Most Recent</option>
                <option>Most Popular</option>
                <option>By Category</option>
              </select>
              <div className="flex space-x-1">
                <button className="p-2 hover:bg-white/10 rounded transition-colors">
                  <FileText className="w-4 h-4 text-white" />
                </button>
                <button className="p-2 hover:bg-white/10 rounded transition-colors">
                  <Star className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {filteredDocuments.map((doc, index) => (
              <div key={index} className="bg-black/50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-white font-medium">{doc.title}</h4>
                  <span className="text-xs text-white/70">{doc.size}</span>
                </div>
                <div className="flex items-center space-x-4 mb-2">
                  <span className="text-xs text-white/70 bg-white/20 px-2 py-1 rounded">{doc.category}</span>
                  <span className="text-xs text-white/50">{doc.lastModified}</span>
                </div>
                <div className="flex flex-wrap gap-1">
                  {doc.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="text-xs text-white/60 bg-white/10 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeBasePage;