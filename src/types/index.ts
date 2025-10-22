export interface Asset {
  id: string
  name: string
  category: string
  status: 'Active' | 'In Use' | 'Under Maintenance' | 'Retired'
  location: string
  assignedUser: string
  purchaseDate: string
  warrantyExpiry: string
  maintenanceNotes: string
  imageUrl?: string
}

export interface User {
  id: string
  name: string
  email: string
  role: 'Admin' | 'Manager' | 'Agent'
  avatar?: string
}

export interface ChatMessage {
  id: string
  content: string
  timestamp: string
  sender: string
  senderRole: 'Admin' | 'Manager' | 'Agent'
  isFile?: boolean
  fileName?: string
}

export interface ActivityLog {
  id: string
  action: string
  user: string
  timestamp: string
  details: string
}

export interface DashboardStats {
  totalAssets: number
  activeUsers: number
  maintenanceAlerts: number
  connectedDevices: number
}
