"use client"

import { motion } from 'framer-motion'
import { MainLayout } from '@/components/layout/main-layout'
import { OverviewCards } from '@/components/dashboard/overview-cards'
import { Charts } from '@/components/dashboard/charts'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Bell, AlertTriangle, CheckCircle } from 'lucide-react'
import { mockDashboardStats } from '@/data/mock-data'

const notifications = [
  {
    id: 1,
    title: 'Maintenance Required',
    description: 'HP LaserJet Pro needs attention',
    type: 'warning',
    time: '2 hours ago'
  },
  {
    id: 2,
    title: 'Asset Added',
    description: 'New Dell OptiPlex 7090 registered',
    type: 'success',
    time: '4 hours ago'
  },
  {
    id: 3,
    title: 'Warranty Expiring',
    description: 'iPhone 14 Pro warranty expires in 30 days',
    type: 'warning',
    time: '1 day ago'
  }
]

export default function DashboardPage() {
  return (
    <MainLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">
            Overview of your asset management system
          </p>
        </div>

        <OverviewCards stats={mockDashboardStats} />

        <Charts />

        <div className="grid gap-4 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Recent Notifications
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {notifications.map((notification) => (
                <div key={notification.id} className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    {notification.type === 'warning' ? (
                      <AlertTriangle className="h-5 w-5 text-warning" />
                    ) : (
                      <CheckCircle className="h-5 w-5 text-success" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{notification.title}</p>
                    <p className="text-sm text-muted-foreground">
                      {notification.description}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {notification.time}
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start" variant="outline">
                Add New Asset
              </Button>
              <Button className="w-full justify-start" variant="outline">
                Schedule Maintenance
              </Button>
              <Button className="w-full justify-start" variant="outline">
                Generate Report
              </Button>
              <Button className="w-full justify-start" variant="outline">
                Export Data
              </Button>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </MainLayout>
  )
}
