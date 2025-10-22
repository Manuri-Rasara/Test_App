"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MainLayout } from '@/components/layout/main-layout'
import { AssetTable } from '@/components/assets/asset-table'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-react'
import { mockAssets } from '@/data/mock-data'
import { Asset } from '@/types'

export default function AssetsPage() {
  const [assets, setAssets] = useState<Asset[]>(mockAssets)

  const handleEdit = (asset: Asset) => {
    setAssets(assets.map(a => a.id === asset.id ? asset : a))
  }

  const handleDelete = (assetId: string) => {
    setAssets(assets.filter(a => a.id !== assetId))
  }

  const handleAddAsset = () => {
    // Mock add new asset functionality
    const newAsset: Asset = {
      id: `AST-${String(assets.length + 1).padStart(3, '0')}`,
      name: 'New Asset',
      category: 'Unknown',
      status: 'Active',
      location: 'TBD',
      assignedUser: 'Unassigned',
      purchaseDate: new Date().toISOString().split('T')[0],
      warrantyExpiry: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      maintenanceNotes: 'New asset - no notes yet'
    }
    setAssets([...assets, newAsset])
  }

  return (
    <MainLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Assets</h1>
            <p className="text-muted-foreground">
              Manage and track your organization's assets
            </p>
          </div>
          <Button onClick={handleAddAsset} className="gap-2">
            <Plus className="h-4 w-4" />
            Add Asset
          </Button>
        </div>

        <AssetTable 
          assets={assets} 
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </motion.div>
    </MainLayout>
  )
}
