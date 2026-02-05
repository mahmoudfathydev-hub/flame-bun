'use client'

import { Truck } from 'lucide-react'

interface FreeDeliveryAlertProps {
  amountNeeded: number
}

export default function FreeDeliveryAlert({ amountNeeded }: FreeDeliveryAlertProps) {
  if (amountNeeded <= 0) return null

  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4">
      <div className="flex items-center space-x-3">
        <Truck className="w-6 h-6 text-red-600" />
        <div>
          <p className="font-semibold text-red-900">Free Delivery Alert!</p>
          <p className="text-sm text-red-700">
            Add ${amountNeeded.toFixed(2)} more to your cart to qualify for free delivery.
          </p>
        </div>
      </div>
    </div>
  )
}
