import { getLicenses } from '@/app/actions'
import Link from 'next/link'
import DeleteLicenseButton from '@/components/DeleteLicenseButton'
import { License } from '@prisma/client'

export default async function LicensesPage() {
    const licenses = await getLicenses()

    return (
        <div>
            <div className="flex justify-between items-center mb-6" style={{ display: 'flex', justifyContent: 'space-between' }}>
                <h2 className="text-2xl font-bold">All Licenses</h2>
                <Link href="/licenses/new" className="btn btn-primary">
                    Add License
                </Link>
            </div>

            <div className="flex flex-col gap-4" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {licenses.length === 0 ? (
                    <p className="text-gray-500">No licenses found.</p>
                ) : (
                    licenses.map((license: License) => (
                        <div key={license.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <div>
                                <h3 className="font-semibold text-lg">{license.name}</h3>
                                <p className="text-sm text-gray-500">{license.email}</p>
                                <div style={{ marginTop: '0.5rem', display: 'flex', gap: '1rem', fontSize: '0.875rem' }}>
                                    <span style={{
                                        color: new Date(license.expiryDate) < new Date() ? 'var(--accent)' : 'var(--success)',
                                        fontWeight: 600
                                    }}>
                                        Expires: {new Date(license.expiryDate).toLocaleDateString()}
                                    </span>
                                    <span className={license.status === 'Active' ? 'badge badge-active' : 'badge badge-expired'}>
                                        {license.status}
                                    </span>
                                </div>
                            </div>
                            <div>
                                <DeleteLicenseButton id={license.id} />
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    )
}
