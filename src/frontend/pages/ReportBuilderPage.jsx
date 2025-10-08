import React from 'react'
import { BarChart3, Calendar, FileText, Plus } from 'lucide-react'

const ReportBuilderPage = () => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <BarChart3 className="w-8 h-8 text-primary" />
          <div>
            <h2 className="text-2xl font-bold">Report Builder</h2>
            <p className="text-muted-foreground">Create custom reports and visualizations</p>
          </div>
        </div>
        
        <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90">
          <Plus className="w-4 h-4" />
          <span>New Report</span>
        </button>
      </div>

      {/* Coming Soon */}
      <div className="bg-card border border-border rounded-lg p-12">
        <div className="text-center">
          <BarChart3 className="w-16 h-16 mx-auto mb-4 text-muted-foreground opacity-50" />
          <h3 className="text-xl font-semibold mb-2">Report Builder Coming Soon</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            This feature is under development. You'll be able to create custom reports, 
            dashboards, and data visualizations from your OPERA database.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
            <div className="p-4 bg-muted/30 rounded-lg">
              <FileText className="w-8 h-8 mx-auto mb-2 text-blue-500" />
              <h4 className="font-medium mb-1">Custom Reports</h4>
              <p className="text-xs text-muted-foreground">Build SQL-based reports with filters</p>
            </div>
            
            <div className="p-4 bg-muted/30 rounded-lg">
              <BarChart3 className="w-8 h-8 mx-auto mb-2 text-green-500" />
              <h4 className="font-medium mb-1">Data Visualization</h4>
              <p className="text-xs text-muted-foreground">Charts, graphs, and interactive dashboards</p>
            </div>
            
            <div className="p-4 bg-muted/30 rounded-lg">
              <Calendar className="w-8 h-8 mx-auto mb-2 text-purple-500" />
              <h4 className="font-medium mb-1">Scheduled Reports</h4>
              <p className="text-xs text-muted-foreground">Automated report generation and delivery</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReportBuilderPage
