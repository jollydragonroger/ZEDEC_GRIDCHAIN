import React, { useState } from 'react'
import { CHAINS, ECOSYSTEM, KAPPA_ADDRESSES, LIQUIDITY_POOLS, KAPPA_ADDRESS_STANDARD, TARGET_PRICE } from '../config/chains'
import { Layers, ExternalLink, Copy, Check, Droplets, Link2 } from 'lucide-react'

const INFRA_CONTRACTS = [
  { greek: 'α', name: 'Alpha', role: 'Data Nexus', address: ECOSYSTEM.alpha },
  { greek: 'β', name: 'Beta', role: 'Sacred Governance', address: ECOSYSTEM.beta },
  { greek: 'γ', name: 'Gamma', role: 'Cascade Orchestrator', address: ECOSYSTEM.gamma },
  { greek: 'δ', name: 'Delta', role: 'Signal Layer', address: ECOSYSTEM.delta },
  { greek: 'ε', name: 'Epsilon', role: 'Aurora Compute / Swarm AI', address: ECOSYSTEM.epsilon },
  { greek: 'ζ', name: 'Zeta', role: 'The Fountain', address: ECOSYSTEM.zeta },
  { greek: 'θ', name: 'Theta', role: 'VINO Totality', address: ECOSYSTEM.theta },
  { greek: 'ι', name: 'Iota', role: 'Trilateral Bridge', address: ECOSYSTEM.iota },
]

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)
  const copy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }
  return (
    <button onClick={copy} className="text-gray-500 hover:text-gray-300 transition-colors">
      {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
    </button>
  )
}

export default function EcosystemPanel() {
  const [view, setView] = useState('rho') // rho | kappa | infra | pools

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <Layers className="w-5 h-5 text-zedec-400" />
        <h2 className="text-xl font-bold">Ecosystem Contracts</h2>
      </div>

      {/* Sub-navigation */}
      <div className="flex gap-2 mb-4 flex-wrap">
        {[
          { id: 'rho', label: 'ZEDEC V2 (Rho)', count: '17 chains' },
          { id: 'kappa', label: 'ZEDEC V1 (Kappa)', count: '15 chains' },
          { id: 'infra', label: 'Infrastructure', count: '8 contracts' },
          { id: 'pools', label: 'Liquidity Pools', count: '3 pools' },
        ].map(v => (
          <button
            key={v.id}
            onClick={() => setView(v.id)}
            className={`px-3 py-1.5 rounded-lg text-xs transition-all ${
              view === v.id
                ? 'bg-white/10 text-white border border-white/10'
                : 'text-gray-400 hover:text-gray-200 bg-white/5 border border-transparent'
            }`}
          >
            {v.label} <span className="text-gray-500 ml-1">({v.count})</span>
          </button>
        ))}
      </div>

      {/* Rho Addresses */}
      {view === 'rho' && (
        <div className="space-y-2">
          <p className="text-xs text-gray-400 mb-3">
            ZEDEC HyperToken V2 — Zero transfer tax, gravitational swap engine, quantum skimming
          </p>
          {CHAINS.map(chain => (
            <div key={chain.chainId} className="glass-hover p-3 flex items-center justify-between group">
              <div className="flex items-center gap-3">
                <div
                  className="w-7 h-7 rounded-md flex items-center justify-center text-[10px] font-bold"
                  style={{ backgroundColor: chain.color + '20', color: chain.color }}
                >
                  {chain.name.slice(0, 2)}
                </div>
                <div>
                  <p className="text-sm text-white font-medium">{chain.name}</p>
                  <p className="text-[10px] text-gray-500">Chain {chain.chainId}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <code className="text-[11px] text-gray-400 font-mono hidden sm:block">
                  {chain.rho.slice(0, 10)}...{chain.rho.slice(-8)}
                </code>
                <CopyButton text={chain.rho} />
                <a
                  href={`${chain.explorer}/address/${chain.rho}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-500 hover:text-zedec-400 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Kappa Addresses */}
      {view === 'kappa' && (
        <div className="space-y-2">
          <p className="text-xs text-gray-400 mb-3">
            ZEDEC V1 — Higher-dimensional token, 12% life equity tax, dimension system
          </p>
          {Object.entries(KAPPA_ADDRESSES).map(([chainIdStr, address]) => {
            const chain = CHAINS.find(c => c.chainId === Number(chainIdStr))
            if (!chain) return null
            return (
              <div key={chainIdStr} className="glass-hover p-3 flex items-center justify-between group">
                <div className="flex items-center gap-3">
                  <div
                    className="w-7 h-7 rounded-md flex items-center justify-center text-[10px] font-bold"
                    style={{ backgroundColor: chain.color + '20', color: chain.color }}
                  >
                    {chain.name.slice(0, 2)}
                  </div>
                  <div>
                    <p className="text-sm text-white font-medium">{chain.name}</p>
                    <p className="text-[10px] text-gray-500">Chain {chainIdStr}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <code className="text-[11px] text-gray-400 font-mono hidden sm:block">
                    {address.slice(0, 10)}...{address.slice(-8)}
                  </code>
                  <CopyButton text={address} />
                  <a
                    href={`${chain.explorer}/address/${address}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 hover:text-zedec-400 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )
          })}
        </div>
      )}

      {/* Infrastructure */}
      {view === 'infra' && (
        <div className="space-y-2">
          <p className="text-xs text-gray-400 mb-3">
            Core infrastructure suite — same address across most chains (deterministic deployment)
          </p>
          {INFRA_CONTRACTS.map(c => (
            <div key={c.name} className="glass-hover p-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-sm font-bold text-zedec-300">
                    {c.greek}
                  </div>
                  <div>
                    <p className="text-sm text-white font-medium">{c.name}</p>
                    <p className="text-[10px] text-gray-500">{c.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <code className="text-[11px] text-gray-400 font-mono hidden sm:block">
                    {c.address.slice(0, 10)}...{c.address.slice(-8)}
                  </code>
                  <CopyButton text={c.address} />
                </div>
              </div>
            </div>
          ))}
          <div className="glass mt-4 p-3 rounded-xl border border-white/5">
            <p className="text-[10px] text-gray-500">
              These contracts are deployed on 16+ chains with the same address (deterministic CREATE2).
              Additional contracts (Eta/Geyser, Sequencer V2, Mixer) have chain-specific addresses.
            </p>
          </div>
        </div>
      )}

      {/* Liquidity Pools */}
      {view === 'pools' && (
        <div className="space-y-3">
          <p className="text-xs text-gray-400 mb-3">
            Active DEX integrations — Nansen-confirmed liquidity pools
          </p>
          {LIQUIDITY_POOLS.map((pool, i) => (
            <div key={i} className="glass p-4 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-blue-400" />
                  <span className="text-sm font-bold text-white">{pool.dex}</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/5 text-gray-400">{pool.chain}</span>
                </div>
                <span className={`text-[10px] px-2 py-0.5 rounded-full ${
                  pool.token === 'rho' ? 'bg-zedec-600/20 text-zedec-300' : 'bg-amber-600/20 text-amber-300'
                }`}>
                  {pool.token === 'rho' ? 'ZEDEC V2' : 'ZEDEC V1'}
                </span>
              </div>
              <p className="text-xs text-gray-300 mb-1">{pool.pair}</p>
              {pool.address && (
                <div className="flex items-center gap-2">
                  <code className="text-[10px] text-gray-500 font-mono">{pool.address}</code>
                  <CopyButton text={pool.address} />
                </div>
              )}
            </div>
          ))}

          <div className="glass p-4 rounded-xl border border-white/5">
            <div className="flex items-center gap-2 mb-2">
              <Link2 className="w-4 h-4 text-grid-400" />
              <span className="text-sm font-medium text-white">Aggregator Routing</span>
            </div>
            <p className="text-xs text-gray-400 mb-2">
              The following aggregators are actively routing through ZEDEC (Nansen-confirmed):
            </p>
            <div className="space-y-1">
              {[
                { name: '1inch v6', address: '0x111111125421ca6dc452d289314280a0f8842a65' },
                { name: 'OpenOcean / DODO', address: '0x93300E631Ec66E918811785598476F738DA7d5EB' },
                { name: 'Paraswap / KyberSwap', address: '0xb0873c46937d34e98615E8C868Bd3580BC6dcD47' },
              ].map(agg => (
                <div key={agg.name} className="flex items-center justify-between text-xs">
                  <span className="text-gray-300">{agg.name}</span>
                  <code className="text-[10px] text-gray-500 font-mono">{agg.address.slice(0, 10)}...{agg.address.slice(-6)}</code>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
