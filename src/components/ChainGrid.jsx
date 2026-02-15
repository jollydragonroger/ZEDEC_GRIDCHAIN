import React from 'react'
import { Globe, Zap, Activity, Box } from 'lucide-react'

export default function ChainGrid({ chains, states }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Globe className="w-5 h-5 text-zedec-400" />
        <h2 className="text-xl font-bold">HyperChain Network — 17 Chains</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
        {chains.map(chain => {
          const state = states[chain.chainId] || {}
          const online = state.online

          return (
            <div
              key={chain.chainId}
              className={`glass-hover p-4 cursor-pointer group ${
                online ? 'glow-blue' : 'opacity-60'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold"
                    style={{ backgroundColor: chain.color + '20', color: chain.color }}
                  >
                    {chain.name.slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{chain.name}</p>
                    <p className="text-[10px] text-gray-500">Chain {chain.chainId}</p>
                  </div>
                </div>
                <div className={`w-2 h-2 rounded-full ${online ? 'bg-emerald-400 animate-pulse' : 'bg-gray-600'}`} />
              </div>

              {online ? (
                <div className="space-y-2">
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-400">Supply</span>
                    <span className="text-white font-mono">
                      {parseFloat(state.supply).toLocaleString(undefined, { maximumFractionDigits: 0 })}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-400">Epoch</span>
                    <span className="text-zedec-300 font-mono">{state.epoch}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-400">Vaults</span>
                    <span className="text-grid-300 font-mono">{state.vaults}</span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-400">Quantum Pool</span>
                    <span className="text-amber-300 font-mono">
                      {parseFloat(state.pool).toFixed(4)}
                    </span>
                  </div>

                  {/* Mini progress bar for epoch volume */}
                  <div className="mt-2">
                    <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-zedec-500 to-grid-500 rounded-full transition-all"
                        style={{ width: `${Math.min(parseFloat(state.volume) / 1000 * 100, 100)}%` }}
                      />
                    </div>
                    <p className="text-[9px] text-gray-600 mt-0.5">Epoch volume: {parseFloat(state.volume).toFixed(4)}</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center py-4 text-xs text-gray-500">
                  <Activity className="w-3 h-3 mr-1" /> Loading...
                </div>
              )}

              <a
                href={`${chain.explorer}/address/${chain.rho}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 block text-center text-[10px] text-gray-500 hover:text-zedec-400 transition-colors font-mono truncate"
              >
                {chain.rho}
              </a>
            </div>
          )
        })}
      </div>

      {/* Network Summary */}
      <div className="glass mt-6 p-4 rounded-xl">
        <h3 className="text-sm font-semibold text-gray-300 mb-3">Network Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-2xl font-bold text-emerald-400">
              {Object.values(states).filter(s => s.online).length}
            </p>
            <p className="text-[10px] text-gray-500">Chains Online</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-zedec-400">
              {Object.values(states).filter(s => s.online).reduce((a, s) => a + (s.vaults || 0), 0)}
            </p>
            <p className="text-[10px] text-gray-500">Total Vaults</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-grid-400">
              {Object.values(states).filter(s => s.online).reduce((a, s) => a + (s.epoch || 0), 0)}
            </p>
            <p className="text-[10px] text-gray-500">Total Epochs</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-amber-400">
              {Object.values(states).filter(s => s.online)
                .reduce((a, s) => a + parseFloat(s.skimmed || '0'), 0).toFixed(4)}
            </p>
            <p className="text-[10px] text-gray-500">Total Skimmed</p>
          </div>
        </div>
      </div>
    </div>
  )
}
