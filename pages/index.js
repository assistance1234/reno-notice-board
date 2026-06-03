import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-700 flex items-center justify-center px-4">
      <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-10 max-w-3xl w-full text-center">
        <h1 className="text-5xl font-extrabold text-gray-800 mb-4">
          Reno Notice Board
        </h1>

        <p className="text-gray-600 text-lg mb-10">
          Manage and publish important announcements for students and staff.
        </p>

        <div className="grid md:grid-cols-2 gap-6">
          <Link href="/add-notice">
            <div className="cursor-pointer rounded-2xl p-8 bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg hover:scale-105 transition-all duration-300">
              <div className="text-4xl mb-3">➕</div>
              <h2 className="text-2xl font-bold">
                Add Notice
              </h2>
              <p className="mt-2 text-blue-100">
                Create and publish a new notice
              </p>
            </div>
          </Link>

          <Link href="/notices">
            <div className="cursor-pointer rounded-2xl p-8 bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:scale-105 transition-all duration-300">
              <div className="text-4xl mb-3">📋</div>
              <h2 className="text-2xl font-bold">
                View Notices
              </h2>
              <p className="mt-2 text-purple-100">
                Browse all published notices
              </p>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}