'use client'

import { deleteLicense } from '@/app/actions'
import { useTransition } from 'react'

export default function DeleteLicenseButton({ id }: { id: string }) {
    const [isPending, startTransition] = useTransition()

    return (
        <button
            className="btn"
            style={{ color: '#ff4444', border: '1px solid #ff4444', background: 'transparent' }}
            onClick={() => {
                if (confirm('Are you sure you want to delete this license?')) {
                    startTransition(() => deleteLicense(id))
                }
            }}
            disabled={isPending}
        >
            {isPending ? 'Deleting...' : 'Delete'}
        </button>
    )
}
