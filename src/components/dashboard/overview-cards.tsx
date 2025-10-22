"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Package, Users, AlertTriangle, Monitor } from 'lucide-react'
import { DashboardStats } from '@/types'

interface OverviewCardsProps {
  stats: DashboardStats
}

export function OverviewCards({ stats }: OverviewCardsProps) {
  const cards = [
    {
      title: 'Total Assets',
      value: stats.totalAssets,
      icon: Package,
      description: 'Active assets in system',
      color: 'text-primary'
    },
    {
      title: 'Active Users',
      value: stats.activeUsers,
      icon: Users,
      description: 'Currently online',
      color: 'text-secondary'
    },
    {
      title: 'Maintenance Alerts',
      value: stats.maintenanceAlerts,
      icon: AlertTriangle,
      description: 'Requires attention',
      color: 'text-warning'
    },
    {
      title: 'Connected Devices',
      value: stats.connectedDevices,
      icon: Monitor,
      description: 'Remote connections',
      color: 'text-success'
    }
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, index) => (
        <Card key={index} className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {card.title}
            </CardTitle>
            <card.icon className={`h-4 w-4 ${card.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{card.value}</div>
            <p className="text-xs text-muted-foreground">
              {card.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
