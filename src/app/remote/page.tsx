"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { 
  Monitor, 
  Wifi, 
  WifiOff, 
  Play, 
  Square, 
  Settings,
  Users,
  Activity
} from 'lucide-react'

export default function RemoteDesktopPage() {
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)

  const handleConnect = async () => {
    setIsConnecting(true)
    // Simulate connection process
    setTimeout(() => {
      setIsConnected(true)
      setIsConnecting(false)
    }, 2000)
  }

  const handleDisconnect = () => {
    setIsConnected(false)
  }

  return (
    <MainLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Remote Desktop</h1>
          <p className="text-muted-foreground">
            Connect to remote devices and manage them securely
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Connection Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="h-5 w-5" />
                Connection Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Status</span>
                <Badge variant={isConnected ? 'success' : 'error'}>
                  {isConnected ? 'Connected' : 'Disconnected'}
                </Badge>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Device</span>
                <span className="text-sm text-muted-foreground">AST-001</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">User</span>
                <span className="text-sm text-muted-foreground">John Smith</span>
              </div>

              {!isConnected ? (
                <Button 
                  onClick={handleConnect} 
                  disabled={isConnecting}
                  className="w-full"
                >
                  {isConnecting ? (
                    <>
                      <Activity className="h-4 w-4 mr-2 animate-spin" />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 mr-2" />
                      Connect
                    </>
                  )}
                </Button>
              ) : (
                <Button 
                  onClick={handleDisconnect} 
                  variant="destructive"
                  className="w-full"
                >
                  <Square className="h-4 w-4 mr-2" />
                  Disconnect
                </Button>
              )}
            </CardContent>
          </Card>

          {/* Active Sessions */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Active Sessions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <div>
                    <p className="font-medium">John Smith</p>
                    <p className="text-sm text-muted-foreground">AST-001</p>
                  </div>
                  <Badge variant="success">Active</Badge>
                </div>
                
                <div className="flex items-center justify-between p-3 rounded-lg bg-muted">
                  <div>
                    <p className="font-medium">Sarah Johnson</p>
                    <p className="text-sm text-muted-foreground">AST-002</p>
                  </div>
                  <Badge variant="default">In Use</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Settings */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Quality</label>
                <select className="w-full p-2 border rounded-lg">
                  <option>High (1080p)</option>
                  <option>Medium (720p)</option>
                  <option>Low (480p)</option>
                </select>
              </div>
              
              <div className="space-y-2">
                <label className="text-sm font-medium">Frame Rate</label>
                <select className="w-full p-2 border rounded-lg">
                  <option>60 FPS</option>
                  <option>30 FPS</option>
                  <option>15 FPS</option>
                </select>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Remote Desktop View */}
        <Card>
          <CardHeader>
            <CardTitle>Remote Desktop View</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="aspect-video bg-black rounded-lg flex items-center justify-center">
              {isConnected ? (
                <div className="text-center text-white">
                  <Monitor className="h-16 w-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg font-medium">Remote Desktop Active</p>
                  <p className="text-sm opacity-75">Connected to AST-001</p>
                </div>
              ) : (
                <div className="text-center text-muted-foreground">
                  <WifiOff className="h-16 w-16 mx-auto mb-4" />
                  <p className="text-lg font-medium">Not Connected</p>
                  <p className="text-sm">Click Connect to start remote session</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </MainLayout>
  )
}
