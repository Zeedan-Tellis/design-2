'use client'

import { useState } from 'react'
import fancySpinner from '@/components/ui/fancySpinner'

interface UseLoadingDataProps<T> {
  fetchData: () => Promise<T>
  initialData?: T
  overlay?: boolean
  spinnerColor?: string
  spinnerSize?: number
}

interface UseLoadingDataReturn<T> {
  data: T | undefined
  loading: boolean
  error: Error | null
  refetch: () => Promise<void>
  LoadingSpinner: React.ComponentType
}

export function useLoadingData<T>({
  fetchData,
  initialData,
  overlay = true,
  spinnerColor = "#efa697",
  spinnerSize = 6
}: UseLoadingDataProps<T>): UseLoadingDataReturn<T> {
  const [data, setData] = useState<T | undefined>(initialData)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)

  const refetch = async () => {
    setLoading(true)
    setError(null)

    try {
      const result = await fetchData()
      setData(result)
    } catch (err) {
      setError(err instanceof Error ? err : new Error('An error occurred'))
    } finally {
      setLoading(false)
    }
  }

  const LoadingSpinner = () => {
    if (!loading) return null

    return (
      <fancySpinner
        overlay={overlay}
        visible={true}
        color={spinnerColor}
        overlayBg="rgba(254, 253, 252, 0.9)"
        sizeRem={spinnerSize}
        zIndex={999998}
      />
    )
  }

  return {
    data,
    loading,
    error,
    refetch,
    LoadingSpinner
  }
}

// Example usage component
export function DataContainer<T>({
  data,
  loading,
  error,
  children,
  LoadingSpinner,
  fallback
}: {
  data: T | undefined
  loading: boolean
  error: Error | null
  children: React.ReactNode
  LoadingSpinner: React.ComponentType
  fallback?: React.ReactNode
}) {
  if (error) {
    return (
      <div className="text-center p-8">
        <p className="text-red-500 mb-4">Error loading data</p>
        <button
          onClick={() => window.location.reload()}
          className="bg-[#efa494] text-white px-4 py-2 rounded"
        >
          Try Again
        </button>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="relative">
        <LoadingSpinner />
        {fallback}
      </div>
    )
  }

  return <>{children}</>
}