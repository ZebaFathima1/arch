import { Github, BookOpen, Mail } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="py-12 px-4 border-t border-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold neon-cyan mb-4">AutoFixX</h3>
            <p className="text-gray-300">
              AI-powered code bug fixing assistant. Paste your bug, get the fix
              instantly.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/how-it-works"
                  className="text-gray-300 hover:text-cyan-400 transition-colors"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-gray-300 hover:text-cyan-400 transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/docs"
                  className="text-gray-300 hover:text-cyan-400 transition-colors"
                >
                  Docs
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href="https://github.com"
                className="text-gray-300 hover:text-cyan-400 transition-colors"
              >
                <Github size={24} />
              </a>
              <a
                href="/docs"
                className="text-gray-300 hover:text-cyan-400 transition-colors"
              >
                <BookOpen size={24} />
              </a>
              <a
                href="mailto:contact@autofixx.ai"
                className="text-gray-300 hover:text-cyan-400 transition-colors"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400">
          <p>&copy; 2025 AutoFixX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
