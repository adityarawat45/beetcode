import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Code2, Terminal, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-950 text-zinc-50 selection:bg-yellow-500/30">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-zinc-800/50 bg-black/50 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-2">
            <div className="rounded-lg bg-yellow-500 p-1.5 text-black">
              <Terminal size={20} className="stroke-[2.5px]" />
            </div>
            <span className="text-xl font-bold tracking-tight">BeetCode</span>
          </div>
          <div className="hidden items-center gap-8 md:flex">
            <a href="#" className="text-sm font-medium text-zinc-400 transition-colors hover:text-white">Explore</a>
            <a href="#" className="text-sm font-medium text-zinc-400 transition-colors hover:text-white">Problems</a>
            <a href="#" className="text-sm font-medium text-zinc-400 transition-colors hover:text-white">Contest</a>
            <a href="#" className="text-sm font-medium text-zinc-400 transition-colors hover:text-white">Discuss</a>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" className="text-zinc-400 hover:text-white hover:bg-zinc-800">Sign In</Button>
            <Button className="bg-yellow-500 text-black hover:bg-yellow-400">Join Now</Button>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-24 pb-32 md:pt-32">
          {/* Background Glow */}
          <div className="absolute top-0 left-1/2 -z-10 h-[500px] w-full -translate-x-1/2 bg-yellow-500/10 blur-[120px]" />
          
          <div className="mx-auto max-w-7xl px-6 text-center">
            <h1 className="mx-auto max-w-4xl text-5xl font-extrabold tracking-tight sm:text-7xl">
              The <span className="bg-gradient-to-r from-yellow-400 to-amber-600 bg-clip-text text-transparent">Sweetest</span> way to master coding.
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-lg text-zinc-400 sm:text-xl">
              Level up your skill set with BeetCode. Join a community of developers, 
              solve challenging problems, and prepare for your dream technical career.
            </p>
            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Button size="lg" className="h-12 px-8 bg-yellow-500 text-black hover:bg-yellow-400 text-lg font-semibold">
                Start Learning
              </Button>
              <Button size="lg" variant="outline" className="h-12 px-8 border-zinc-700 bg-zinc-900/50 hover:bg-zinc-800 text-lg">
                View Problems
              </Button>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mx-auto max-w-7xl px-6 py-24">
          <div className="grid gap-8 md:grid-cols-3">
            <Card className="border-zinc-800 bg-zinc-900/40 backdrop-blur-sm">
              <CardHeader>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-500/10 text-yellow-500">
                  <Zap size={20} />
                </div>
                <CardTitle className="text-zinc-50">Instant Feedback</CardTitle>
                <CardDescription className="text-zinc-400">
                  Get real-time execution results and detailed test case analysis for every submission.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-zinc-800 bg-zinc-900/40 backdrop-blur-sm">
              <CardHeader>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-500/10 text-yellow-500">
                  <Code2 size={20} />
                </div>
                <CardTitle className="text-zinc-50">Rich Code Editor</CardTitle>
                <CardDescription className="text-zinc-400">
                  A powerful, multi-language editor with syntax highlighting, autocomplete, and vim-mode.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="border-zinc-800 bg-zinc-900/40 backdrop-blur-sm">
              <CardHeader>
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-yellow-500/10 text-yellow-500">
                  <Users size={20} />
                </div>
                <CardTitle className="text-zinc-50">Community Driven</CardTitle>
                <CardDescription className="text-zinc-400">
                  Discuss solutions with peers, learn from best practices, and contribute to the problem set.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* Newsletter */}
        <section className="mx-auto max-w-4xl px-6 py-24">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 text-center md:p-12">
            <h2 className="text-3xl font-bold">Stay in the loop</h2>
            <p className="mt-4 text-zinc-400">Join our weekly newsletter for the latest coding tips and problem updates.</p>
            <div className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
              <Input placeholder="Enter your email" className="bg-black border-zinc-800 text-zinc-50" />
              <Button className="bg-yellow-500 text-black hover:bg-yellow-400 shrink-0">Subscribe</Button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-12">
        <div className="mx-auto max-w-7xl px-6 text-center text-zinc-500">
          <p>© 2026 BeetCode Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

