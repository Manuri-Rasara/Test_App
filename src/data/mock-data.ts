import { Asset, User, ChatMessage, ActivityLog, DashboardStats } from '@/types'

export const mockAssets: Asset[] = [
  {
    id: 'AST-001',
    name: 'Dell OptiPlex 7090',
    category: 'Desktop Computer',
    status: 'Active',
    location: 'Office Floor 2',
    assignedUser: 'John Smith',
    purchaseDate: '2023-01-15',
    warrantyExpiry: '2026-01-15',
    maintenanceNotes: 'Regular maintenance completed. All systems functioning normally.',
    imageUrl: '/api/placeholder/300/200'
  },
  {
    id: 'AST-002',
    name: 'MacBook Pro 16"',
    category: 'Laptop',
    status: 'In Use',
    location: 'Remote',
    assignedUser: 'Sarah Johnson',
    purchaseDate: '2023-03-20',
    warrantyExpiry: '2026-03-20',
    maintenanceNotes: 'Battery replacement scheduled for next month.',
    imageUrl: '/api/placeholder/300/200'
  },
  {
    id: 'AST-003',
    name: 'HP LaserJet Pro',
    category: 'Printer',
    status: 'Under Maintenance',
    location: 'Office Floor 1',
    assignedUser: 'Mike Wilson',
    purchaseDate: '2022-11-10',
    warrantyExpiry: '2025-11-10',
    maintenanceNotes: 'Paper jam issue. Technician scheduled for repair.',
    imageUrl: '/api/placeholder/300/200'
  },
  {
    id: 'AST-004',
    name: 'Dell Monitor 24"',
    category: 'Monitor',
    status: 'Active',
    location: 'Office Floor 2',
    assignedUser: 'Lisa Brown',
    purchaseDate: '2023-06-05',
    warrantyExpiry: '2026-06-05',
    maintenanceNotes: 'No issues reported.',
    imageUrl: '/api/placeholder/300/200'
  },
  {
    id: 'AST-005',
    name: 'iPhone 14 Pro',
    category: 'Mobile Device',
    status: 'Retired',
    location: 'Storage Room',
    assignedUser: 'Unassigned',
    purchaseDate: '2022-09-15',
    warrantyExpiry: '2025-09-15',
    maintenanceNotes: 'Device retired due to upgrade. Ready for disposal.',
    imageUrl: '/api/placeholder/300/200'
  }
]

export const mockUsers: User[] = [
  {
    id: 'USR-001',
    name: 'John Smith',
    email: 'john.smith@company.com',
    role: 'Admin',
    avatar: '/api/placeholder/40/40'
  },
  {
    id: 'USR-002',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@company.com',
    role: 'Manager',
    avatar: '/api/placeholder/40/40'
  },
  {
    id: 'USR-003',
    name: 'Mike Wilson',
    email: 'mike.wilson@company.com',
    role: 'Agent',
    avatar: '/api/placeholder/40/40'
  },
  {
    id: 'USR-004',
    name: 'Lisa Brown',
    email: 'lisa.brown@company.com',
    role: 'Agent',
    avatar: '/api/placeholder/40/40'
  }
]

export const mockChatMessages: ChatMessage[] = [
  {
    id: 'MSG-001',
    content: 'Hello team, I need help with the printer setup.',
    timestamp: '2024-01-15T10:30:00Z',
    sender: 'Mike Wilson',
    senderRole: 'Agent'
  },
  {
    id: 'MSG-002',
    content: 'Sure Mike, I can help you with that. What specific issues are you facing?',
    timestamp: '2024-01-15T10:32:00Z',
    sender: 'Sarah Johnson',
    senderRole: 'Manager'
  },
  {
    id: 'MSG-003',
    content: 'Printer Setup Guide.pdf',
    timestamp: '2024-01-15T10:35:00Z',
    sender: 'John Smith',
    senderRole: 'Admin',
    isFile: true,
    fileName: 'Printer Setup Guide.pdf'
  }
]

export const mockActivityLogs: ActivityLog[] = [
  {
    id: 'LOG-001',
    action: 'Asset Created',
    user: 'John Smith',
    timestamp: '2024-01-15T09:00:00Z',
    details: 'Created new asset AST-001 (Dell OptiPlex 7090)'
  },
  {
    id: 'LOG-002',
    action: 'Asset Assigned',
    user: 'Sarah Johnson',
    timestamp: '2024-01-15T09:15:00Z',
    details: 'Assigned asset AST-002 to Sarah Johnson'
  },
  {
    id: 'LOG-003',
    action: 'Maintenance Scheduled',
    user: 'Mike Wilson',
    timestamp: '2024-01-15T10:00:00Z',
    details: 'Scheduled maintenance for AST-003 (HP LaserJet Pro)'
  },
  {
    id: 'LOG-004',
    action: 'Asset Retired',
    user: 'John Smith',
    timestamp: '2024-01-15T11:00:00Z',
    details: 'Retired asset AST-005 (iPhone 14 Pro)'
  }
]

export const mockDashboardStats: DashboardStats = {
  totalAssets: 5,
  activeUsers: 4,
  maintenanceAlerts: 2,
  connectedDevices: 3
}
