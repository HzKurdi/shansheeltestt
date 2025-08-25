'use client'

import { useState } from 'react'
import Image from 'next/image'
import { PropertyImage } from '../../types/property'
import { getPropertyImageUrl } from '../../lib/api/properties'
import { useLanguage } from '../../contexts/LanguageContext'

interface PropertyGalleryProps {
    images: PropertyImage[]
    title: string
}

export default function PropertyGallery({ images, title }: PropertyGalleryProps) {
    const { isRTL } = useLanguage()
    const [selectedImage, setSelectedImage] = useState(0)
    const [isModalOpen, setIsModalOpen] = useState(false)

    if (!images || images.length === 0) {
        return (
            <div className="bg-gray-200 rounded-2xl h-96 flex items-center justify-center">
                <div className="text-center text-gray-500">
                    <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <p>{isRTL ? 'لا توجد صور متاحة' : 'No images available'}</p>
                </div>
            </div>
        )
    }

    return (
        <>
            <div className="space-y-4">
                {/* Main Image */}
                <div className="relative rounded-2xl overflow-hidden shadow-lg">
                    <div className="relative h-96 md:h-[500px] bg-gray-100">
                        <Image
                            src={getPropertyImageUrl(images[selectedImage].checksum)}
                            alt={`${title} - Image ${selectedImage + 1}`}
                            fill
                            className="object-cover cursor-pointer hover:scale-105 transition-transform duration-300"
                            onClick={() => setIsModalOpen(true)}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
                            priority
                        />

                        {/* Image Counter */}
                        <div className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} bg-black/50 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm`}>
                            {selectedImage + 1} / {images.length}
                        </div>

                        {/* Zoom Icon */}
                        <div className={`absolute bottom-4 ${isRTL ? 'left-4' : 'right-4'} bg-white/90 p-2 rounded-full cursor-pointer hover:bg-white transition-colors`}>
                            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Thumbnail Grid */}
                {images.length > 1 && (
                    <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                        {images.map((image, index) => (
                            <div
                                key={image.checksum}
                                className={`relative h-20 md:h-24 rounded-lg overflow-hidden cursor-pointer border-2 transition-all duration-200 ${selectedImage === index
                                        ? 'border-green-500 ring-2 ring-green-200'
                                        : 'border-transparent hover:border-gray-300'
                                    }`}
                                onClick={() => setSelectedImage(index)}
                            >
                                <Image
                                    src={getPropertyImageUrl(image.checksum)}
                                    alt={`${title} - Thumbnail ${index + 1}`}
                                    fill
                                    className="object-cover"
                                    sizes="(max-width: 768px) 25vw, 16vw"
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Full Screen Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
                    <div className="relative max-w-7xl max-h-full">
                        <button
                            onClick={() => setIsModalOpen(false)}
                            className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} text-white hover:text-gray-300 z-10`}
                        >
                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>

                        <div className="relative h-[80vh] w-[90vw]">
                            <Image
                                src={getPropertyImageUrl(images[selectedImage].checksum)}
                                alt={`${title} - Full view`}
                                fill
                                className="object-contain"
                                sizes="90vw"
                            />
                        </div>

                        {/* Navigation Arrows */}
                        {images.length > 1 && (
                            <>
                                <button
                                    onClick={() => setSelectedImage(selectedImage > 0 ? selectedImage - 1 : images.length - 1)}
                                    className={`absolute top-1/2 ${isRTL ? 'right-4' : 'left-4'} -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full`}
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                    </svg>
                                </button>

                                <button
                                    onClick={() => setSelectedImage(selectedImage < images.length - 1 ? selectedImage + 1 : 0)}
                                    className={`absolute top-1/2 ${isRTL ? 'left-4' : 'right-4'} -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full`}
                                >
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </button>
                            </>
                        )}
                    </div>
                </div>
            )}
        </>
    )
}