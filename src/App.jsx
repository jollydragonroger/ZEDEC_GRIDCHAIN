import React, { useState, useEffect, useCallback } from 'react'
import { ethers } from 'ethers'
import { CHAINS, RHO_ABI, TARGET_PRICE, TRUST_ROOT } from './config/chains'
import ChainGrid from './components/ChainGrid'
import SwapPanel from './components/SwapPanel'
import SwarmAI from './components/SwarmAI'
import VaultPanel from './components/VaultPanel'
import EcosystemPanel from './components/EcosystemPanel'
import { Zap, Globe, ArrowRightLeft, Bot, Shield, Wallet, ChevronDown, Layers } from 'lucide-react'

const TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: Globe },
  { id: 'swap', label: 'Gravity Swap', icon: ArrowRightLeft },
  { id: 'vault', label: 'HyperVault', icon: Shield },
  { id: 'ecosystem', label: 'Ecosystem', icon: Layers },
  { id: 'ai', label: 'Swarm AI', icon: Bot },
]

export default function App() {
  const [tab, setTab] = useState('dashboard')
  const [wallet, setWallet] = useState(null)
  const [chainId, setChainId] = useState(null)
  const [balance, setBalance] = useState('0')
  const [chainStates, setChainStates] = useState({})
  const [connecting, setConnecting] = useState(false)

  const currentChain = CHAINS.find(c => c.chainId === chainId)

  const connectWallet = useCallback(async () => {
    if (!window.ethereum) return alert('Install MetaMask or a Web3 wallet')
    setConnecting(true)
    try {
      const provider = new ethers.BrowserProvider(window.ethereum)
      const accounts = await provider.send('eth_requestAccounts', [])
      const network = await provider.getNetwork()
      setWallet(accounts[0])
      setChainId(Number(network.chainId))

      const chain = CHAINS.find(c => c.chainId === Number(network.chainId))
      if (chain) {
        const rho = new ethers.Contract(chain.rho, RHO_ABI, provider)
        const bal = await rho.balanceOf(accounts[0])
        setBalance(ethers.formatEther(bal))
      }
    } catch (e) {
      console.error('Connect failed:', e)
    }
    setConnecting(false)
  }, [])

  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('chainChanged', () => window.location.reload())
      window.ethereum.on('accountsChanged', () => window.location.reload())
    }
  }, [])

  // Load chain states from RPCs
  useEffect(() => {
    const loadStates = async () => {
      const states = {}
      await Promise.allSettled(
        CHAINS.map(async (chain) => {
          try {
            const provider = new ethers.JsonRpcProvider(chain.rpc)
            const rho = new ethers.Contract(chain.rho, RHO_ABI, provider)
            const [supply, epoch, volume, pool, skimmed, vaults, gravVol] = await Promise.all([
              rho.totalSupply(), rho.currentEpoch(), rho.epochVolume(),
              rho.quantumPool(), rho.totalSkimmed(), rho.vaultCount(),
              rho.totalGravitationalVolume(),
            ])
            states[chain.chainId] = {
              supply: ethers.formatEther(supply),
              epoch: Number(epoch),
              volume: ethers.formatEther(volume),
              pool: ethers.formatEther(pool),
              skimmed: ethers.formatEther(skimmed),
              vaults: Number(vaults),
              gravVol: ethers.formatEther(gravVol),
              online: true,
            }
          } catch {
            states[chain.chainId] = { online: false }
          }
        })
      )
      setChainStates(states)
    }
    loadStates()
    const interval = setInterval(loadStates, 30000)
    return () => clearInterval(interval)
  }, [])

  const onlineCount = Object.values(chainStates).filter(s => s.online).length
  const totalSupply = Object.values(chainStates)
    .filter(s => s.online)
    .reduce((a, s) => a + parseFloat(s.supply || '0'), 0)

  return (
    <div className="min-h-screen bg-gray-950">
      {/* Header */}
      <header className="glass border-b border-white/5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-zedec-500 to-grid-600 flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold gradient-text">ZEDEC HyperChain</h1>
              <p className="text-[10px] text-gray-500 font-mono">{TRUST_ROOT}</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {TABS.map(t => (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all ${
                  tab === t.id
                    ? 'bg-white/10 text-white'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                }`}
              >
                <t.icon className="w-4 h-4" />
                {t.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {wallet ? (
              <div className="flex items-center gap-2">
                {currentChain && (
                  <span className="text-xs px-2 py-1 rounded-md bg-white/5 text-gray-300">
                    {currentChain.name}
                  </span>
                )}
                <div className="glass px-3 py-1.5 rounded-lg">
                  <span className="text-xs text-gray-400">
                    {parseFloat(balance).toFixed(2)} ZEDEC
                  </span>
                  <span className="text-xs text-gray-500 ml-2">
                    {wallet.slice(0, 6)}...{wallet.slice(-4)}
                  </span>
                </div>
              </div>
            ) : (
              <button
                onClick={connectWallet}
                disabled={connecting}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-zedec-600 to-grid-600 hover:from-zedec-500 hover:to-grid-500 text-white text-sm font-medium transition-all"
              >
                <Wallet className="w-4 h-4" />
                {connecting ? 'Connecting...' : 'Connect Wallet'}
              </button>
            )}
          </div>
        </div>

        {/* Mobile nav */}
        <div className="md:hidden flex border-t border-white/5">
          {TABS.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex-1 flex flex-col items-center gap-1 py-2 text-[10px] ${
                tab === t.id ? 'text-zedec-400' : 'text-gray-500'
              }`}
            >
              <t.icon className="w-4 h-4" />
              {t.label}
            </button>
          ))}
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
          <StatCard label="Target Price" value={`$${TARGET_PRICE.toLocaleString()}`} sub="per ZEDEC" />
          <StatCard label="Chains Online" value={`${onlineCount}/17`} sub="all active" />
          <StatCard label="Total Supply" value={`${(totalSupply / 1e6).toFixed(2)}M`} sub="across all chains" />
          <StatCard label="Quantum Skim" value="3 bps" sub="background, epoch-based" />
          <StatCard label="Basket Sizes" value="2-34" sub="Fibonacci series" />
        </div>

        {/* Content */}
        {tab === 'dashboard' && (
          <ChainGrid chains={CHAINS} states={chainStates} />
        )}
        {tab === 'swap' && (
          <SwapPanel wallet={wallet} chainId={chainId} chains={CHAINS} connectWallet={connectWallet} />
        )}
        {tab === 'vault' && (
          <VaultPanel wallet={wallet} chainId={chainId} chains={CHAINS} connectWallet={connectWallet} />
        )}
        {tab === 'ecosystem' && (
          <EcosystemPanel />
        )}
        {tab === 'ai' && (
          <SwarmAI chains={CHAINS} states={chainStates} wallet={wallet} />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-4 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-xs text-gray-600">
          <span>ZEDEC HyperToken V2 (Rho) — Gravitational Swap Engine</span>
          <span className="font-mono">Trust Root: {TRUST_ROOT} | Code 55: 551110111613564155</span>
        </div>
      </footer>
    </div>
  )
}

function StatCard({ label, value, sub }) {
  return (
    <div className="glass p-3 rounded-xl">
      <p className="text-[10px] text-gray-500 uppercase tracking-wider">{label}</p>
      <p className="text-lg font-bold text-white mt-0.5">{value}</p>
      <p className="text-[10px] text-gray-500">{sub}</p>
    </div>
  )
}
