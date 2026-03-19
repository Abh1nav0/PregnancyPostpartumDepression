import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto p-6">
      <motion.section
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-xl shadow-md p-8"
      >
        <div className="flex items-center justify-between gap-4">
          <h1 className="text-3xl font-semibold text-gray-800">Postpartum Support</h1>
          <div className="flex gap-3">
            <Link href="/login" className="px-3 py-2 border rounded-md">
              Log in
            </Link>
            <Link href="/signup" className="px-3 py-2 bg-pink-200 rounded-md">
              Sign up
            </Link>
          </div>
        </div>
        <p className="mt-2 text-gray-600">Early detection and gentle support for new mothers.</p>
        <div className="mt-6 flex gap-3">
          <Link href="/check" className="px-4 py-2 bg-pink-200 rounded-md">
            Check Your Mental Health
          </Link>
          <Link href="/track" className="px-4 py-2 border rounded-md">
            Track Mood
          </Link>
        </div>
      </motion.section>
    </main>
  )
}

