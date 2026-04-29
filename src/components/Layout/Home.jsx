import React from 'react'
import CardsGridHome from '../CardsGridHome'
import Hero from './Hero'

const Home = () => {
    return (
        <div>
            {/* <div className="bg-[#FAF7FF]">
                <Hero />
                <CardsGridHome />
            </div> */}
            <main className="min-h-screen bg-[#020617] text-white py-10 px-6">
                <div className="max-w-7xl mx-auto">
                    <Hero />
                    <div className="mt-20">
                        <div className="flex items-center gap-4 mb-8">
                            <h2 className="text-2xl font-black uppercase tracking-tighter">Recent Syncs</h2>
                            <div className="h-[1px] flex-grow bg-slate-800"></div>
                        </div>
                        <CardsGridHome />
                    </div>
                </div>
            </main>
        </div>
    )
}

export default Home
