import React, { useState, useEffect } from 'react'
import { 
  Database, 
  Play, 
  Download, 
  Plus, 
  Trash2, 
  Search,
  Filter,
  SortAsc,
  SortDesc
} from 'lucide-react'

const QueryBuilder = () => {
  const [tables, setTables] = useState([])
  const [selectedTable, setSelectedTable] = useState(null)
  const [columns, setColumns] = useState([])
  const [selectedColumns, setSelectedColumns] = useState([])
  const [filters, setFilters] = useState([])
  const [orderBy, setOrderBy] = useState(null)
  const [limit, setLimit] = useState(100)
  const [generatedSQL, setGeneratedSQL] = useState('')
  const [queryResult, setQueryResult] = useState(null)

  useEffect(() => {
    fetchTables()
  }, [])

  useEffect(() => {
    if (selectedTable) {
      fetchColumns(selectedTable)
    }
  }, [selectedTable])

  useEffect(() => {
    generateSQL()
  }, [selectedTable, selectedColumns, filters, orderBy, limit])

  const fetchTables = async () => {
    try {
      const response = await fetch('/api/tables')
      if (response.ok) {
        const data = await response.json()
        setTables(data)
      }
    } catch (error) {
      console.error('Failed to fetch tables:', error)
    }
  }

  const fetchColumns = async (tableId) => {
    try {
      const response = await fetch(`/api/columns?table=${tableId}`)
      if (response.ok) {
        const data = await response.json()
        setColumns(data)
      }
    } catch (error) {
      console.error('Failed to fetch columns:', error)
    }
  }

  const generateSQL = () => {
    if (!selectedTable) {
      setGeneratedSQL('')
      return
    }

    let sql = 'SELECT '
    
    if (selectedColumns.length === 0) {
      sql += '*'
    } else {
      sql += selectedColumns.join(', ')
    }
    
    sql += `\nFROM ${selectedTable}`
    
    if (filters.length > 0) {
      sql += '\nWHERE ' + filters.map(filter => 
        `${filter.column} ${filter.operator} '${filter.value}'`
      ).join(' AND ')
    }
    
    if (orderBy) {
      sql += `\nORDER BY ${orderBy.column} ${orderBy.direction.toUpperCase()}`
    }
    
    if (limit) {
      sql += `\nLIMIT ${limit}`
    }
    
    setGeneratedSQL(sql)
  }

  const executeQuery = async () => {
    try {
      const response = await fetch('/api/execute', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ sql: generatedSQL }),
      })

      if (response.ok) {
        const result = await response.json()
        setQueryResult(result)
      }
    } catch (error) {
      console.error('Failed to execute query:', error)
    }
  }

  const addFilter = () => {
    setFilters([...filters, { column: '', operator: '=', value: '' }])
  }

  const updateFilter = (index, field, value) => {
    const newFilters = [...filters]
    newFilters[index][field] = value
    setFilters(newFilters)
  }

  const removeFilter = (index) => {
    setFilters(filters.filter((_, i) => i !== index))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <Database className="w-8 h-8 text-primary" />
        <div>
          <h2 className="text-2xl font-bold">Query Builder</h2>
          <p className="text-muted-foreground">Visual SQL query builder for your database</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Query Builder Panel */}
        <div className="space-y-6">
          {/* Table Selection */}
          <div className="bg-card border rounded-lg p-4">
            <h3 className="font-semibold mb-3 flex items-center space-x-2">
              <Database className="w-4 h-4" />
              <span>Select Table</span>
            </h3>
            <select
              value={selectedTable || ''}
              onChange={(e) => setSelectedTable(e.target.value)}
              className="w-full p-2 border border-input rounded-lg bg-background"
            >
              <option value="">Choose a table...</option>
              {tables.map((table) => (
                <option key={table.id} value={table.id}>
                  {table.table_name} ({table.owner})
                </option>
              ))}
            </select>
          </div>

          {/* Column Selection */}
          {selectedTable && (
            <div className="bg-card border rounded-lg p-4">
              <h3 className="font-semibold mb-3 flex items-center space-x-2">
                <Filter className="w-4 h-4" />
                <span>Select Columns</span>
              </h3>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {columns.map((column) => (
                  <label key={column.id} className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      checked={selectedColumns.includes(column.column_name)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedColumns([...selectedColumns, column.column_name])
                        } else {
                          setSelectedColumns(selectedColumns.filter(col => col !== column.column_name))
                        }
                      }}
                      className="rounded"
                    />
                    <span className="text-sm">
                      {column.column_name}
                      <span className="text-muted-foreground ml-2">({column.data_type})</span>
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {/* Filters */}
          <div className="bg-card border rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold flex items-center space-x-2">
                <Search className="w-4 h-4" />
                <span>Filters</span>
              </h3>
              <button
                onClick={addFilter}
                className="p-1 hover:bg-accent rounded"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            
            <div className="space-y-2">
              {filters.map((filter, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <select
                    value={filter.column}
                    onChange={(e) => updateFilter(index, 'column', e.target.value)}
                    className="flex-1 p-2 border border-input rounded bg-background"
                  >
                    <option value="">Select column...</option>
                    {columns.map((column) => (
                      <option key={column.id} value={column.column_name}>
                        {column.column_name}
                      </option>
                    ))}
                  </select>
                  
                  <select
                    value={filter.operator}
                    onChange={(e) => updateFilter(index, 'operator', e.target.value)}
                    className="p-2 border border-input rounded bg-background"
                  >
                    <option value="=">=</option>
                    <option value="!=">!=</option>
                    <option value=">">&gt;</option>
                    <option value="<">&lt;</option>
                    <option value=">=">&gt;=</option>
                    <option value="<=">&lt;=</option>
                    <option value="LIKE">LIKE</option>
                  </select>
                  
                  <input
                    type="text"
                    value={filter.value}
                    onChange={(e) => updateFilter(index, 'value', e.target.value)}
                    placeholder="Value"
                    className="flex-1 p-2 border border-input rounded bg-background"
                  />
                  
                  <button
                    onClick={() => removeFilter(index)}
                    className="p-2 hover:bg-destructive/10 rounded text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Order By */}
          <div className="bg-card border rounded-lg p-4">
            <h3 className="font-semibold mb-3 flex items-center space-x-2">
              <SortAsc className="w-4 h-4" />
              <span>Order By</span>
            </h3>
            <div className="flex items-center space-x-2">
              <select
                value={orderBy?.column || ''}
                onChange={(e) => setOrderBy({ 
                  ...orderBy, 
                  column: e.target.value 
                })}
                className="flex-1 p-2 border border-input rounded bg-background"
              >
                <option value="">Select column...</option>
                {columns.map((column) => (
                  <option key={column.id} value={column.column_name}>
                    {column.column_name}
                  </option>
                ))}
              </select>
              
              <select
                value={orderBy?.direction || 'asc'}
                onChange={(e) => setOrderBy({ 
                  ...orderBy, 
                  direction: e.target.value 
                })}
                className="p-2 border border-input rounded bg-background"
                disabled={!orderBy?.column}
              >
                <option value="asc">ASC</option>
                <option value="desc">DESC</option>
              </select>
            </div>
          </div>

          {/* Limit */}
          <div className="bg-card border rounded-lg p-4">
            <h3 className="font-semibold mb-3">Limit Results</h3>
            <input
              type="number"
              value={limit}
              onChange={(e) => setLimit(parseInt(e.target.value) || 100)}
              min="1"
              max="2000"
              className="w-full p-2 border border-input rounded bg-background"
            />
          </div>
        </div>

        {/* Generated SQL and Results */}
        <div className="space-y-6">
          {/* Generated SQL */}
          <div className="bg-card border rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold">Generated SQL</h3>
              <button
                onClick={() => navigator.clipboard.writeText(generatedSQL)}
                className="p-1 hover:bg-accent rounded"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
            
            <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
              {generatedSQL || 'Select a table to generate SQL...'}
            </pre>
            
            <button
              onClick={executeQuery}
              disabled={!generatedSQL}
              className="mt-3 w-full bg-primary text-primary-foreground py-2 px-4 rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              <Play className="w-4 h-4" />
              <span>Execute Query</span>
            </button>
          </div>

          {/* Query Results */}
          {queryResult && (
            <div className="bg-card border rounded-lg p-4">
              <h3 className="font-semibold mb-3">Query Results</h3>
              
              {queryResult.error ? (
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
                  <p className="text-destructive">{queryResult.error}</p>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-muted-foreground mb-3">
                    {queryResult.rowCount} rows returned in {queryResult.oracleMs}ms
                  </p>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b">
                          {queryResult.columns?.map((col, index) => (
                            <th key={index} className="text-left p-2 font-medium">
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {queryResult.rows?.slice(0, 10).map((row, rowIndex) => (
                          <tr key={rowIndex} className="border-b">
                            {row.map((cell, cellIndex) => (
                              <td key={cellIndex} className="p-2">
                                {String(cell)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    
                    {queryResult.rows?.length > 10 && (
                      <p className="text-sm text-muted-foreground mt-2 text-center">
                        Showing first 10 rows of {queryResult.rows.length} total
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default QueryBuilder
