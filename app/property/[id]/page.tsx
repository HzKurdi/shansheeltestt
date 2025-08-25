import PropertyDetails from '../../components/property/PropertyDetails'

interface PropertyPageProps {
    params: Promise<{
        id: string
    }>
}

export default async function PropertyPage({ params }: PropertyPageProps) {
    const { id } = await params
    const propertyId = parseInt(id)

    if (isNaN(propertyId)) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Invalid Property ID</h1>
                    <p className="text-gray-600">The property ID provided is not valid.</p>
                </div>
            </div>
        )
    }

    return <PropertyDetails propertyId={propertyId} />
}