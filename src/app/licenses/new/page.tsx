import { createLicense } from '@/app/actions'
import Link from 'next/link'

export default function NewLicensePage() {
    return (
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div className="mb-6 flex items-center gap-4" style={{ marginBottom: '1.5rem' }}>
                <Link href="/licenses" className="text-gray-500 hover:underline">
                    &larr; Back
                </Link>
                <h2 className="text-2xl font-bold">Add New License</h2>
            </div>

            <form action={createLicense} className="card">
                <div className="form-group">
                    <label htmlFor="name">Software/Service Name</label>
                    <input type="text" id="name" name="name" required placeholder="e.g. Adobe Creative Cloud" />
                </div>

                <div className="form-group">
                    <label htmlFor="key">License Key (Optional)</label>
                    <input type="text" id="key" name="key" placeholder="XXXX-XXXX-XXXX-XXXX" />
                </div>

                <div className="form-group">
                    <label htmlFor="email">Contact Email (for reminders)</label>
                    <input type="email" id="email" name="email" required placeholder="admin@company.com" />
                </div>

                <div className="form-group">
                    <label htmlFor="expiryDate">Expiry Date</label>
                    <input type="date" id="expiryDate" name="expiryDate" required />
                </div>

                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '2rem' }}>
                    <Link href="/licenses" className="btn btn-secondary">
                        Cancel
                    </Link>
                    <button type="submit" className="btn btn-primary">
                        Create License
                    </button>
                </div>
            </form>
        </div>
    )
}
