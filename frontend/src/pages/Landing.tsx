import { Link } from 'react-router-dom'

export default function Landing() {
    return (
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-[#121121] text-gray-300">
            <div className="layout-container flex h-full grow flex-col">
                <div className="flex flex-1 justify-center">
                    <div className="layout-content-container flex w-full flex-col max-w-5xl flex-1">
                        {/* TopNavBar */}
                        <header className="sticky top-0 z-50 flex items-center justify-between whitespace-nowrap border-b border-solid border-white/10 px-4 sm:px-10 py-3 backdrop-blur-md bg-[#121121]/80">
                            <div className="flex items-center gap-4 text-white">
                                <div className="size-4 text-[#4f47e6]">
                                    <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M6 6H42L36 24L42 42H6L12 24L6 6Z" fill="currentColor"></path>
                                    </svg>
                                </div>
                                <h2 className="text-white text-lg font-bold leading-tight tracking-[-0.015em]">PromptLab</h2>
                            </div>
                            <div className="hidden md:flex flex-1 justify-end gap-8">
                                <div className="flex items-center gap-9">
                                    <a className="text-white text-sm font-medium leading-normal hover:text-[#4f47e6] transition-colors" href="#features">Features</a>
                                    <a className="text-white text-sm font-medium leading-normal hover:text-[#4f47e6] transition-colors" href="#demo">Demo</a>
                                    <a className="text-white text-sm font-medium leading-normal hover:text-[#4f47e6] transition-colors" href="#pricing">Pricing</a>
                                    <a className="text-white text-sm font-medium leading-normal hover:text-[#4f47e6] transition-colors" href="#faq">FAQ</a>
                                </div>
                                <Link
                                    to="/login"
                                    className="flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-10 px-4 bg-[#4f47e6] text-white text-sm font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity"
                                >
                                    <span className="truncate">Sign In</span>
                                </Link>
                            </div>
                            <div className="md:hidden">
                                <button className="text-white">
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                    </svg>
                                </button>
                            </div>
                        </header>

                        <main className="flex flex-col gap-16 sm:gap-24 py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
                            {/* HeroSection */}
                            <section className="container mx-auto">
                                <div className="flex flex-col gap-8 md:flex-row md:items-center">
                                    <div className="flex flex-col gap-6 text-center md:text-left md:w-1/2 md:pr-8">
                                        <div className="flex flex-col gap-4">
                                            <h1 className="text-white text-4xl font-black leading-tight tracking-[-0.033em] sm:text-5xl">
                                                The Easiest Way to Compare AI Models Side-By-Side
                                            </h1>
                                            <p className="text-gray-400 text-base font-normal leading-normal sm:text-lg">
                                                Run a single prompt across multiple AI models, visualize outputs instantly, and find the best model for your use case. Compare GPT-4o, Claude, Gemini. Auto-scoring &amp; reports. Free tier available.
                                            </p>
                                        </div>
                                        <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4">
                                            <Link
                                                to="/signup"
                                                className="w-full sm:w-auto flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#4f47e6] text-white text-base font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity"
                                            >
                                                <span className="truncate">Start Free</span>
                                            </Link>
                                            <a
                                                href="#demo"
                                                className="w-full sm:w-auto flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-white/10 text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-white/20 transition-colors"
                                            >
                                                <span className="truncate">Try Live Demo</span>
                                            </a>
                                        </div>
                                    </div>
                                    <div className="w-full md:w-1/2">
                                        <div 
                                            className="w-full bg-center bg-no-repeat aspect-video bg-cover rounded-xl"
                                            style={{
                                                backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuConOH953Q_mBJeC_nEIv7zRMOVp1mZvFfNrQCaTagEQb5oLzk4cp6Mf_M8GCE9c6rxiQ6WZetk74OOyN6plDv0SkxsLyDjL9jz9-L4hJ90Q-Y6MYmG42ko4ZG938riidipS3-Fn13ELTbTo_JOUnu057Doicb8E1bp4s-6UqPocwHrrESPnG8B_S9uWT2LazVqF9ggwdOzio9wHQKAkLvLX4qY_UbuQuIyP7VfOzsZihJcTZDFGS47N_fbEe3VRaAtObj_NEVRpOtT")'
                                            }}
                                        ></div>
                                    </div>
                                </div>
                            </section>

                            {/* FeatureSection */}
                            <section id="features" className="flex flex-col gap-10 container mx-auto">
                                <div className="flex flex-col gap-4 text-center">
                                    <h2 className="text-white tracking-tight text-3xl font-bold leading-tight sm:text-4xl sm:font-black">
                                        Everything you need to test and manage prompts
                                    </h2>
                                    <p className="text-gray-400 text-base font-normal leading-normal max-w-3xl mx-auto">
                                        A comprehensive suite of tools to streamline your AI development workflow.
                                    </p>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-0">
                                    <div className="flex flex-1 gap-4 rounded-xl border border-white/10 bg-[#1C1B32]/60 p-5 flex-col">
                                        <div className="text-[#4f47e6]">
                                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                            </svg>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <h3 className="text-white text-lg font-bold leading-tight">Prompt Editor</h3>
                                            <p className="text-gray-400 text-sm font-normal leading-normal">
                                                Write, run, and refine prompts across multiple LLMs in one place.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex flex-1 gap-4 rounded-xl border border-white/10 bg-[#1C1B32]/60 p-5 flex-col">
                                        <div className="text-[#4f47e6]">
                                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                                            </svg>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <h3 className="text-white text-lg font-bold leading-tight">Collections</h3>
                                            <p className="text-gray-400 text-sm font-normal leading-normal">
                                                Organize prompts into reusable sets for teams and workflows.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex flex-1 gap-4 rounded-xl border border-white/10 bg-[#1C1B32]/60 p-5 flex-col">
                                        <div className="text-[#4f47e6]">
                                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <h3 className="text-white text-lg font-bold leading-tight">History</h3>
                                            <p className="text-gray-400 text-sm font-normal leading-normal">
                                                Track runs automatically and re-run experiments with one click.
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex flex-1 gap-4 rounded-xl border border-white/10 bg-[#1C1B32]/60 p-5 flex-col">
                                        <div className="text-[#4f47e6]">
                                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                            </svg>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <h3 className="text-white text-lg font-bold leading-tight">Experiments</h3>
                                            <p className="text-gray-400 text-sm font-normal leading-normal">
                                                Batch-test prompts and get performance metrics across models.
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {/* Demo Embed */}
                                <div id="demo" className="container mx-auto pt-8">
                                    <div 
                                        className="relative group bg-cover bg-center flex flex-col justify-end overflow-hidden border border-white/10 rounded-xl min-h-[480px]"
                                        style={{
                                            backgroundImage: 'linear-gradient(0deg, rgba(0, 0, 0, 0.6) 0%, rgba(0, 0, 0, 0) 40%), url("https://lh3.googleusercontent.com/aida-public/AB6AXuCBI6o3eVi2CnF-aVpSPrUanpNBEZrPloHIZbvY0QJnZ5HQxyqV7PVfTG2mwy51tqKf2kuIMjQWkg3o19ZQpaMnizUSQ0t4BjDzEnu3Wt2hc9etbpfI2B9LNlMC6wc8CJwVq-NuDQBhq-SX1Ves0c7qhjA6VIhHODJFwQJOKCelTply4ThLX2udjzFCsOsk4QHMCfMODQsjVES7JHYk8pPlbkpge3yDu4hXAqDvLdPsU8Aof-Jb_LQ1kKCz0CTB6-Y0I8JVLZ-jn0Q9")'
                                        }}
                                    >
                                        <div className="absolute inset-0 flex items-center justify-center bg-black/40 group-hover:bg-black/20 transition-all duration-300">
                                            <Link
                                                to="/signup"
                                                className="flex items-center gap-3 min-w-[84px] max-w-[480px] cursor-pointer justify-center overflow-hidden rounded-full h-16 px-8 bg-[#4f47e6] text-white text-lg font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity"
                                            >
                                                <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M8 5v14l11-7z" />
                                                </svg>
                                                <span className="truncate">Live Demo</span>
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Pricing Preview Section */}
                            <section id="pricing" className="flex flex-col gap-10">
                                <h2 className="text-white text-3xl font-bold leading-tight tracking-[-0.015em] text-center">
                                    Find the plan that's right for you
                                </h2>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                    {/* Free Plan */}
                                    <div className="flex flex-col gap-6 rounded-xl border border-white/10 bg-[#1C1B32]/60 p-8">
                                        <div className="flex flex-col gap-2">
                                            <h3 className="text-white text-xl font-bold">Free</h3>
                                            <p className="text-gray-400">Get started with the basics</p>
                                            <p className="text-white text-4xl font-bold">
                                                ₹0 <span className="text-lg font-normal text-gray-400">/ mo</span>
                                            </p>
                                        </div>
                                        <ul className="flex flex-col gap-3 text-gray-300">
                                            <li className="flex items-center gap-3">
                                                <svg className="w-6 h-6 text-teal-400" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                                </svg>
                                                50 runs / month
                                            </li>
                                            <li className="flex items-center gap-3">
                                                <svg className="w-6 h-6 text-teal-400" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                                </svg>
                                                Basic models
                                            </li>
                                            <li className="flex items-center gap-3">
                                                <svg className="w-6 h-6 text-teal-400" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                                </svg>
                                                Saved history
                                            </li>
                                        </ul>
                                        <Link
                                            to="/signup"
                                            className="mt-auto w-full flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-white/10 text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-white/20 transition-colors"
                                        >
                                            <span className="truncate">Start Free</span>
                                        </Link>
                                    </div>

                                    {/* Pro Plan */}
                                    <div className="flex flex-col gap-6 rounded-xl border-2 border-[#4f47e6] bg-[#1C1B32]/60 p-8 relative">
                                        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#4f47e6] text-white text-xs font-bold px-3 py-1 rounded-full">
                                            MOST POPULAR
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <h3 className="text-white text-xl font-bold">Pro</h3>
                                            <p className="text-gray-400">For power users and professionals</p>
                                            <p className="text-white text-4xl font-bold">
                                                ₹499 <span className="text-lg font-normal text-gray-400">/ mo</span>
                                            </p>
                                        </div>
                                        <ul className="flex flex-col gap-3 text-gray-300">
                                            <li className="flex items-center gap-3">
                                                <svg className="w-6 h-6 text-teal-400" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                                </svg>
                                                1000 runs / month
                                            </li>
                                            <li className="flex items-center gap-3">
                                                <svg className="w-6 h-6 text-teal-400" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                                </svg>
                                                Multi-model support
                                            </li>
                                            <li className="flex items-center gap-3">
                                                <svg className="w-6 h-6 text-teal-400" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                                </svg>
                                                Basic experiments
                                            </li>
                                            <li className="flex items-center gap-3">
                                                <svg className="w-6 h-6 text-teal-400" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                                </svg>
                                                Priority processing
                                            </li>
                                        </ul>
                                        <Link
                                            to="/signup"
                                            className="mt-auto w-full flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-[#4f47e6] text-white text-base font-bold leading-normal tracking-[0.015em] hover:opacity-90 transition-opacity"
                                        >
                                            <span className="truncate">Upgrade</span>
                                        </Link>
                                    </div>

                                    {/* Team Plan */}
                                    <div className="flex flex-col gap-6 rounded-xl border border-white/10 bg-[#1C1B32]/60 p-8">
                                        <div className="flex flex-col gap-2">
                                            <h3 className="text-white text-xl font-bold">Team</h3>
                                            <p className="text-gray-400">For organizations and collaboration</p>
                                            <p className="text-white text-4xl font-bold">
                                                ₹1499 <span className="text-lg font-normal text-gray-400">/ mo</span>
                                            </p>
                                        </div>
                                        <ul className="flex flex-col gap-3 text-gray-300">
                                            <li className="flex items-center gap-3">
                                                <svg className="w-6 h-6 text-teal-400" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                                </svg>
                                                Unlimited runs (fair use)
                                            </li>
                                            <li className="flex items-center gap-3">
                                                <svg className="w-6 h-6 text-teal-400" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                                </svg>
                                                Batch experiments
                                            </li>
                                            <li className="flex items-center gap-3">
                                                <svg className="w-6 h-6 text-teal-400" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                                </svg>
                                                Team seats
                                            </li>
                                            <li className="flex items-center gap-3">
                                                <svg className="w-6 h-6 text-teal-400" fill="currentColor" viewBox="0 0 24 24">
                                                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                                                </svg>
                                                Dedicated support
                                            </li>
                                        </ul>
                                        <button className="mt-auto w-full flex min-w-[84px] max-w-[480px] cursor-pointer items-center justify-center overflow-hidden rounded-lg h-12 px-5 bg-white/10 text-white text-base font-bold leading-normal tracking-[0.015em] hover:bg-white/20 transition-colors">
                                            <span className="truncate">Contact Sales</span>
                                        </button>
                                    </div>
                                </div>
                            </section>

                            {/* FAQ Section */}
                            <section id="faq" className="flex flex-col gap-8">
                                <h2 className="text-white text-3xl font-bold leading-tight tracking-[-0.015em] text-center">
                                    Frequently Asked Questions
                                </h2>
                                <div className="max-w-3xl mx-auto w-full flex flex-col divide-y divide-white/10">
                                    <details className="py-4 group">
                                        <summary className="flex items-center justify-between cursor-pointer list-none">
                                            <span className="text-white font-medium">What is PromptLab?</span>
                                            <svg className="w-6 h-6 transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </summary>
                                        <p className="text-gray-400 mt-2">
                                            A tool to run prompts across multiple AI models and compare outputs side-by-side to find the best results for your use case.
                                        </p>
                                    </details>
                                    <details className="py-4 group">
                                        <summary className="flex items-center justify-between cursor-pointer list-none">
                                            <span className="text-white font-medium">Do I need coding skills?</span>
                                            <svg className="w-6 h-6 transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </summary>
                                        <p className="text-gray-400 mt-2">
                                            No — the UI is fully GUI-driven for non-coders. It's designed to be intuitive and easy to use for everyone from marketers to developers.
                                        </p>
                                    </details>
                                    <details className="py-4 group">
                                        <summary className="flex items-center justify-between cursor-pointer list-none">
                                            <span className="text-white font-medium">Which models are supported?</span>
                                            <svg className="w-6 h-6 transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </summary>
                                        <p className="text-gray-400 mt-2">
                                            Most major models via OpenRouter are supported, including GPT, Claude, Gemini, and various popular open-source LLMs.
                                        </p>
                                    </details>
                                    <details className="py-4 group">
                                        <summary className="flex items-center justify-between cursor-pointer list-none">
                                            <span className="text-white font-medium">How is billing handled?</span>
                                            <svg className="w-6 h-6 transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </summary>
                                        <p className="text-gray-400 mt-2">
                                            PromptLab charges a platform fee for its features. Model API costs are billed by the respective provider or can be managed via your own API account.
                                        </p>
                                    </details>
                                    <details className="py-4 group">
                                        <summary className="flex items-center justify-between cursor-pointer list-none">
                                            <span className="text-white font-medium">Is my prompt data private?</span>
                                            <svg className="w-6 h-6 transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </summary>
                                        <p className="text-gray-400 mt-2">
                                            Yes — your prompts and experimental runs are private by default. You have full control over sharing via Collections with your team.
                                        </p>
                                    </details>
                                </div>
                            </section>
                        </main>

                        {/* Footer */}
                        <footer className="border-t border-white/10 px-4 sm:px-10 py-8">
                            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                                <div className="flex items-center gap-4 text-white">
                                    <div className="size-4 text-[#4f47e6]">
                                        <svg fill="none" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M6 6H42L36 24L42 42H6L12 24L6 6Z" fill="currentColor"></path>
                                        </svg>
                                    </div>
                                    <h2 className="text-white text-lg font-bold leading-tight">PromptLab</h2>
                                </div>
                                <div className="flex items-center gap-6">
                                    <a className="text-gray-400 text-sm font-medium hover:text-white transition-colors" href="#features">Features</a>
                                    <a className="text-gray-400 text-sm font-medium hover:text-white transition-colors" href="#pricing">Pricing</a>
                                    <a className="text-gray-400 text-sm font-medium hover:text-white transition-colors" href="#faq">FAQ</a>
                                    <Link className="text-gray-400 text-sm font-medium hover:text-white transition-colors" to="/login">Sign In</Link>
                                </div>
                                <div className="flex items-center gap-4 text-gray-400">
                                    <a className="hover:text-white transition-colors" href="#">
                                        <svg fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="20">
                                            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                                        </svg>
                                    </a>
                                    <a className="hover:text-white transition-colors" href="#">
                                        <svg fill="currentColor" height="20" viewBox="0 0 24 24" width="20">
                                            <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                                        </svg>
                                    </a>
                                    <a className="hover:text-white transition-colors" href="#">
                                        <svg fill="none" height="20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" width="20">
                                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                                            <rect height="12" width="4" x="2" y="9"></rect>
                                            <circle cx="4" cy="4" r="2"></circle>
                                        </svg>
                                    </a>
                                </div>
                            </div>
                            <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center text-center gap-4">
                                <p className="text-gray-500 text-sm">© 2024 PromptLab. All rights reserved.</p>
                                <div className="flex gap-4 text-gray-500 text-sm">
                                    <a className="hover:text-gray-300 transition-colors" href="#">Privacy Policy</a>
                                    <span className="select-none">·</span>
                                    <a className="hover:text-gray-300 transition-colors" href="#">Terms of Service</a>
                                </div>
                            </div>
                        </footer>
                    </div>
                </div>
            </div>
        </div>
    )
}
