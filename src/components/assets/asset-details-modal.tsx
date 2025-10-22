"use client"

import { motion } from 'framer-motion'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { 
  Calendar, 
  MapPin, 
  User, 
  Shield, 
  FileText, 
  Upload,
  Edit,
  Save,
  X
} from 'lucide-react'
import { Asset } from '@/types'
import { useState } from 'react'

interface AssetDetailsModalProps {
  asset: Asset
  onClose: () => void
  onEdit: (asset: Asset) => void
}

export function AssetDetailsModal({ asset, onClose, onEdit }: AssetDetailsModalProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [editedAsset, setEditedAsset] = useState(asset)

  const handleSave = () => {
    onEdit(editedAsset)
    setIsEditing(false)
  }

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'Active':
        return 'success'
      case 'In Use':
        return 'default'
      case 'Under Maintenance':
        return 'warning'
      case 'Retired':
        return 'error'
      default:
        return 'default'
    }
  }

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Asset Details - {asset.name}</span>
            <div className="flex gap-2">
              {isEditing ? (
                <>
                  <Button size="sm" onClick={handleSave}>
                    <Save className="h-4 w-4 mr-2" />
                    Save
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => setIsEditing(false)}>
                    <X className="h-4 w-4 mr-2" />
                    Cancel
                  </Button>
                </>
              ) : (
                <Button size="sm" onClick={() => setIsEditing(true)}>
                  <Edit className="h-4 w-4 mr-2" />
                  Edit
                </Button>
              )}
            </div>
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Asset Image */}
          <Card>
            <CardHeader>
              <CardTitle>Asset Image</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video bg-muted rounded-xl flex items-center justify-center">
                {asset.imageUrl ? (
                  <img 
                    src={asset.imageUrl} 
                    alt={asset.name}
                    className="w-full h-full object-cover rounded-xl"
                  />
                ) : (
                  <div className="text-center">
                    <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
                    <p className="text-sm text-muted-foreground">No image uploaded</p>
                    {isEditing && (
                      <Button variant="outline" size="sm" className="mt-2">
                        Upload Image
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Asset Information */}
          <Card>
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                <div>
                  <Label htmlFor="assetId">Asset ID</Label>
                  <Input
                    id="assetId"
                    value={editedAsset.id}
                    disabled={!isEditing}
                    onChange={(e) => setEditedAsset({...editedAsset, id: e.target.value})}
                  />
                </div>
                
                <div>
                  <Label htmlFor="assetName">Asset Name</Label>
                  <Input
                    id="assetName"
                    value={editedAsset.name}
                    disabled={!isEditing}
                    onChange={(e) => setEditedAsset({...editedAsset, name: e.target.value})}
                  />
                </div>

                <div>
                  <Label htmlFor="category">Category</Label>
                  <Input
                    id="category"
                    value={editedAsset.category}
                    disabled={!isEditing}
                    onChange={(e) => setEditedAsset({...editedAsset, category: e.target.value})}
                  />
                </div>

                <div>
                  <Label htmlFor="status">Status</Label>
                  <div className="flex items-center gap-2">
                    <Badge variant={getStatusBadgeVariant(editedAsset.status)}>
                      {editedAsset.status}
                    </Badge>
                    {isEditing && (
                      <select
                        value={editedAsset.status}
                        onChange={(e) => setEditedAsset({...editedAsset, status: e.target.value as any})}
                        className="ml-2 px-2 py-1 border rounded"
                      >
                        <option value="Active">Active</option>
                        <option value="In Use">In Use</option>
                        <option value="Under Maintenance">Under Maintenance</option>
                        <option value="Retired">Retired</option>
                      </select>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Location & Assignment */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Location & Assignment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  value={editedAsset.location}
                  disabled={!isEditing}
                  onChange={(e) => setEditedAsset({...editedAsset, location: e.target.value})}
                />
              </div>
              
              <div>
                <Label htmlFor="assignedUser">Assigned User</Label>
                <Input
                  id="assignedUser"
                  value={editedAsset.assignedUser}
                  disabled={!isEditing}
                  onChange={(e) => setEditedAsset({...editedAsset, assignedUser: e.target.value})}
                />
              </div>
            </CardContent>
          </Card>

          {/* Dates & Warranty */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Dates & Warranty
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="purchaseDate">Purchase Date</Label>
                <Input
                  id="purchaseDate"
                  type="date"
                  value={editedAsset.purchaseDate}
                  disabled={!isEditing}
                  onChange={(e) => setEditedAsset({...editedAsset, purchaseDate: e.target.value})}
                />
              </div>
              
              <div>
                <Label htmlFor="warrantyExpiry">Warranty Expiry</Label>
                <Input
                  id="warrantyExpiry"
                  type="date"
                  value={editedAsset.warrantyExpiry}
                  disabled={!isEditing}
                  onChange={(e) => setEditedAsset({...editedAsset, warrantyExpiry: e.target.value})}
                />
              </div>
            </CardContent>
          </Card>

          {/* Maintenance Notes */}
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Maintenance Notes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Textarea
                value={editedAsset.maintenanceNotes}
                disabled={!isEditing}
                onChange={(e) => setEditedAsset({...editedAsset, maintenanceNotes: e.target.value})}
                placeholder="Enter maintenance notes..."
                className="min-h-[100px]"
              />
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
