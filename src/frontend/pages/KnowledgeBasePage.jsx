import React, { useState, useEffect } from 'react'
import { Search, BookOpen, FileText, Database, Filter, Eye, Download, RefreshCw } from 'lucide-react'

const KnowledgeBasePage = () => {
  const [corpusStats, setCorpusStats] = useState({
    totalDocuments: 0,
    totalSize: 0,
    lastUpdated: null
  })
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedSchema, setSelectedSchema] = useState('all')
  const [selectedDocument, setSelectedDocument] = useState(null)
  const [documents, setDocuments] = useState([])
  const [filteredDocuments, setFilteredDocuments] = useState([])
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    fetchCorpusStats()
    fetchDocuments()
  }, [])

  useEffect(() => {
    filterDocuments()
  }, [searchQuery, selectedSchema, documents])

  const fetchCorpusStats = async () => {
    try {
      const response = await fetch('/api/knowledge/stats')
      if (response.ok) {
        const data = await response.json()
        setCorpusStats(data)
      }
    } catch (error) {
      console.error('Failed to fetch corpus stats:', error)
    }
  }

  const fetchDocuments = async () => {
    setIsLoading(true)
    try {
      const response = await fetch('/api/knowledge/documents')
      if (response.ok) {
        const data = await response.json()
        setDocuments(data.documents || [])
      }
    } catch (error) {
      console.error('Failed to fetch documents:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const filterDocuments = () => {
    let filtered = documents

    // Filter by schema
    if (selectedSchema !== 'all') {
      filtered = filtered.filter(doc => doc.schema === selectedSchema)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(doc => 
        doc.title.toLowerCase().includes(query) ||
        doc.content.toLowerCase().includes(query) ||
        doc.schema.toLowerCase().includes(query)
      )
    }

    setFilteredDocuments(filtered)
  }

  const getSchemas = () => {
    const schemas = [...new Set(documents.map(doc => doc.schema))].sort()
    return schemas
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString()
  }

  const truncateText = (text, maxLength = 200) => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + '...'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <BookOpen className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-2xl font-bold">Knowledge Base</h2>
            <p className="text-muted-foreground">Browse and search your database documentation corpus</p>
          </div>
        </div>
        
        <button
          onClick={fetchDocuments}
          disabled={isLoading}
          className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Refresh</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Documents</p>
              <p className="text-2xl font-bold">{corpusStats.totalDocuments.toLocaleString()}</p>
            </div>
            <FileText className="w-8 h-8 text-blue-500" />
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Size</p>
              <p className="text-2xl font-bold">{formatFileSize(corpusStats.totalSize)}</p>
            </div>
            <Database className="w-8 h-8 text-green-500" />
          </div>
        </div>

        <div className="bg-card border border-border rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Last Updated</p>
              <p className="text-sm font-medium">
                {corpusStats.lastUpdated ? formatDate(corpusStats.lastUpdated) : 'Unknown'}
              </p>
            </div>
            <RefreshCw className="w-8 h-8 text-purple-500" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Search and Filters */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-card border border-border rounded-lg p-4">
            <h3 className="font-semibold mb-3">Search & Filter</h3>
            
            {/* Search */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Search Documents</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title or content..."
                  className="w-full pl-10 pr-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* Schema Filter */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Schema</label>
              <select
                value={selectedSchema}
                onChange={(e) => setSelectedSchema(e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="all">All Schemas</option>
                {getSchemas().map(schema => (
                  <option key={schema} value={schema}>{schema}</option>
                ))}
              </select>
            </div>

            {/* Results Count */}
            <div className="text-sm text-muted-foreground">
              Showing {filteredDocuments.length} of {documents.length} documents
            </div>
          </div>

          {/* Document List */}
          <div className="bg-card border border-border rounded-lg p-4">
            <h3 className="font-semibold mb-3">Documents</h3>
            
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredDocuments.map((doc, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedDocument(doc)}
                  className={`w-full text-left p-3 rounded-lg border transition-colors ${
                    selectedDocument?.id === doc.id
                      ? 'bg-primary/10 border-primary/20'
                      : 'bg-muted/30 border-border hover:bg-muted/50'
                  }`}
                >
                  <div className="font-medium text-sm mb-1">{doc.title}</div>
                  <div className="text-xs text-muted-foreground mb-1">{doc.schema}</div>
                  <div className="text-xs text-muted-foreground">
                    {formatFileSize(doc.size)} • {formatDate(doc.lastModified)}
                  </div>
                </button>
              ))}
              
              {filteredDocuments.length === 0 && (
                <div className="text-center text-muted-foreground py-8">
                  <FileText className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  <p>No documents found</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Document Viewer */}
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-lg p-6">
            {selectedDocument ? (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold">{selectedDocument.title}</h3>
                    <p className="text-sm text-muted-foreground">{selectedDocument.schema}</p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => {
                        const blob = new Blob([selectedDocument.content], { type: 'text/markdown' })
                        const url = URL.createObjectURL(blob)
                        const a = document.createElement('a')
                        a.href = url
                        a.download = `${selectedDocument.title}.md`
                        a.click()
                        URL.revokeObjectURL(url)
                      }}
                      className="flex items-center space-x-1 px-3 py-1 text-sm bg-primary/10 text-primary rounded-lg hover:bg-primary/20"
                    >
                      <Download className="w-4 h-4" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>

                <div className="border border-border rounded-lg p-4 bg-muted/20">
                  <pre className="whitespace-pre-wrap text-sm font-mono overflow-x-auto">
                    {selectedDocument.content}
                  </pre>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <Eye className="w-12 h-12 mx-auto mb-4 text-muted-foreground opacity-50" />
                <h3 className="text-lg font-semibold mb-2">Select a Document</h3>
                <p className="text-muted-foreground">
                  Choose a document from the list to view its contents
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default KnowledgeBasePage
