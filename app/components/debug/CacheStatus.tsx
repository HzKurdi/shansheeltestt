'use client'

import { useState } from 'react'
import { useCommonFields } from '../../hooks/useCommonFields'

export default function CacheStatus() {
    const { getCacheStatus, refreshCache, clearAllCache } = useCommonFields()
    const [cacheStatus, setCacheStatus] = useState<any[]>([])
    const [isVisible, setIsVisible] = useState(false)

    const updateCacheStatus = () => {
        const status = getCacheStatus()
        setCacheStatus(status)
    }

    const handleRefreshCache = async (type: string) => {
        await refreshCache(type)
        updateCacheStatus()
    }

    const handleClearAllCache = async () => {
        await clearAllCache()
        updateCacheStatus()
    }

    if (!isVisible) {
        return (
            <button
                onClick={() => {
                    setIsVisible(true)
                    updateCacheStatus()
                }}
                className="fixed bottom-4 right-4 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg z-50"
            >
                🗄️ Cache Status
            </button>
        )
    }

    return (
        <div className="fixed bottom-4 right-4 bg-white border border-gray-200 rounded-lg shadow-xl p-4 max-w-md z-50">
            <div className="flex justify-between items-center mb-3">
                <h3 className="font-semibold text-gray-900">🗄️ Cache Status</h3>
                <button
                    onClick={() => setIsVisible(false)}
                    className="text-gray-400 hover:text-gray-600"
                >
                    ✕
                </button>
            </div>
            
            <div className="space-y-2 mb-3">
                {cacheStatus.map((item) => (
                    <div key={item.type} className="flex items-center justify-between text-sm">
                        <div className="flex items-center space-x-2">
                            <span className={`w-2 h-2 rounded-full ${item.isValid ? 'bg-green-500' : 'bg-red-500'}`}></span>
                            <span className="font-mono text-xs">{item.type}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="text-xs text-gray-500">
                                {item.age}s old
                            </span>
                            <span className="text-xs text-gray-500">
                                {item.itemCount} items
                            </span>
                            <button
                                onClick={() => handleRefreshCache(item.type)}
                                className="text-blue-500 hover:text-blue-700 text-xs"
                            >
                                🔄
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="flex space-x-2">
                <button
                    onClick={updateCacheStatus}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded text-sm"
                >
                    🔄 Refresh
                </button>
                <button
                    onClick={handleClearAllCache}
                    className="flex-1 bg-red-100 hover:bg-red-200 text-red-700 px-3 py-2 rounded text-sm"
                >
                    🗑️ Clear All
                </button>
            </div>
        </div>
    )
}
