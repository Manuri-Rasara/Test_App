"use client"

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ChatInterface } from '@/components/chat/chat-interface'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { 
  Users, 
  MessageSquare, 
  Phone, 
  Video,
  MoreHorizontal,
  Search
} from 'lucide-react'
import { mockChatMessages, mockUsers } from '@/data/mock-data'
import { ChatMessage } from '@/types'

export default function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatMessages)
  const [activeUsers] = useState(mockUsers)

  // Simulate real-time messages
  useEffect(() => {
    const interval = setInterval(() => {
      const newMessage: ChatMessage = {
        id: `MSG-${Date.now()}`,
        content: 'This is a simulated real-time message',
        timestamp: new Date().toISOString(),
        sender: 'System',
        senderRole: 'Admin'
      }
      setMessages(prev => [...prev, newMessage])
    }, 30000) // Add a message every 30 seconds

    return () => clearInterval(interval)
  }, [])

  const handleSendMessage = (content: string) => {
    const newMessage: ChatMessage = {
      id: `MSG-${Date.now()}`,
      content,
      timestamp: new Date().toISOString(),
      sender: 'You',
      senderRole: 'Admin'
    }
    setMessages(prev => [...prev, newMessage])
  }

  const handleSendFile = (file: File) => {
    const newMessage: ChatMessage = {
      id: `MSG-${Date.now()}`,
      content: file.name,
      timestamp: new Date().toISOString(),
      sender: 'You',
      senderRole: 'Admin',
      isFile: true,
      fileName: file.name
    }
    setMessages(prev => [...prev, newMessage])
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
          <h1 className="text-3xl font-bold tracking-tight">Team Chat</h1>
          <p className="text-muted-foreground">
            Communicate with your team and share files securely
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-4">
          {/* Active Users Sidebar */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5" />
                Active Users
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeUsers.map((user) => (
                <div key={user.id} className="flex items-center space-x-3 p-2 rounded-lg hover:bg-muted">
                  <div className="relative">
                    <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-sm font-medium">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-success border-2 border-background" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.role}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <MoreHorizontal className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Chat Interface */}
          <Card className="lg:col-span-3">
            <ChatInterface
              messages={messages}
              onSendMessage={handleSendMessage}
              onSendFile={handleSendFile}
            />
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button variant="outline" className="gap-2">
                <Phone className="h-4 w-4" />
                Start Voice Call
              </Button>
              <Button variant="outline" className="gap-2">
                <Video className="h-4 w-4" />
                Start Video Call
              </Button>
              <Button variant="outline" className="gap-2">
                <MessageSquare className="h-4 w-4" />
                Create Group Chat
              </Button>
              <Button variant="outline" className="gap-2">
                <Search className="h-4 w-4" />
                Search Messages
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </MainLayout>
  )
}
