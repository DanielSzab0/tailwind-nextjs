import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-primary-background dark:bg-black text-daniel dark:text-white">
      <div className="flex-1 w-full min-h-screen px-4 py-8 space-y-12">
        <header className="flex justify-between items-center">
          <h1 className="text-2xl font-bold">My App</h1>
          <nav className="flex gap-4 text-sm items-center">
            <ThemeToggle />
            <a href="#">Home</a>
            <a href="#">About</a>
            <a href="#">Contact</a>
          </nav>
        </header>

        <main className="space-y-12">
          <section>
            <p>Welcome</p>
            <p>This is the main content area of the page.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-4">Features</h2>
            <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 text-violet-700">
              <div className="bg-gray-100 dark:bg-black p-4 rounded border-2 hover:shadow-xl hover:bg-violet-700 hover:text-white">
                Feature 1
              </div>
              <div className="bg-gray-100 dark:bg-black p-4 rounded border-2 hover:shadow-xl hover:bg-violet-700 hover:text-white">
                Feature 2
              </div>
              <div className="bg-gray-100 dark:bg-black p-4 rounded border-2 hover:shadow-xl hover:bg-violet-700 hover:text-white">
                Feature 3
              </div>
              <div className="bg-gray-100 dark:bg-black p-4 rounded border-2 hover:shadow-xl hover:bg-violet-700 hover:text-white">
                Feature 4
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className="mt-16 text-center text-sm py-6">
        &copy; 2025 My App. All rights reserved.
      </footer>
    </div>
  );
}
