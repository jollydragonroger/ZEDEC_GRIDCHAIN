import React, { useState, useMemo } from 'react'
import { ethers } from 'ethers'
import { RHO_ABI } from '../config/chains'
import { ArrowRightLeft, Zap, TrendingUp, ChevronDown, AlertCircle } from 'lucide-react'

const BASKET_SIZES = [
  { size: 2, label: 'Binary', desc: '1 path through ZEDEC' },
  { size: 3, label: 'Trinary', desc: '3 paths through ZEDEC' },
  { size: 5, label: 'Pentlet', desc: '12 paths through ZEDEC' },
  { size: 8, label: 'Octlet', desc: '42 paths (Catalan)' },
  { size: 13, label: '13-Phase', desc: '208,012 paths — sacred Fibonacci' },
]

export default function SwapPanel({ wallet, chainId, chains, connectWallet }) {
  const [basketSize, setBasketSize] = useState(2)
  const [amountIn, setAmountIn] = useState('')
  const [tokenIn, setTokenIn] = useState('')
  const [tokenOut, setTokenOut] = useState('')
  const [swapping, setSwapping] = useState(false)
  const [result, setResult] = useState(null)

  const currentChain = chains.find(c => c.chainId === chainId)

  const handleSwap = async () => {
    if (!wallet || !currentChain) return
    setSwapping(true)
    setResult(null)

    try {
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      const rho = new ethers.Contract(currentChain.rho, RHO_ABI, signer)
      const amount = ethers.parseEther(amountIn)

      let tx
      if (basketSize === 13) {
        // 13-phase Fibonacci swap
        tx = await rho.execute13PhaseSwap(tokenIn, tokenOut, amount, tokenIn)
      } else if (basketSize <= 2) {
        // Simple gravitational swap via basket
        tx = await rho.executeBasketSwap([tokenIn, tokenOut], amount, tokenIn)
      } else {
        // Multi-basket with ZEDEC intermediary
        const tokens = [tokenIn, tokenOut]
        tx = await rho.executeBasketSwap(tokens, amount, tokenIn)
      }

      const receipt = await tx.wait()
      setResult({
        success: true,
        hash: receipt.hash,
        message: `Swap executed through ZEDEC gravity center`,
      })
    } catch (e) {
      setResult({ success: false, message: e.message?.slice(0, 120) || 'Swap failed' })
    }
    setSwapping(false)
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="flex items-center gap-2 mb-6">
        <ArrowRightLeft className="w-5 h-5 text-grid-400" />
        <h2 className="text-xl font-bold">Gravitational Swap</h2>
      </div>

      {/* Basket Size Selector */}
      <div className="glass p-4 rounded-xl mb-4">
        <p className="text-xs text-gray-400 mb-3 uppercase tracking-wider">Basket Type</p>
        <div className="grid grid-cols-5 gap-2">
          {BASKET_SIZES.map(b => (
            <button
              key={b.size}
              onClick={() => setBasketSize(b.size)}
              className={`p-2 rounded-lg text-center transition-all ${
                basketSize === b.size
                  ? 'bg-gradient-to-b from-zedec-600/30 to-grid-600/30 border border-zedec-500/50'
                  : 'bg-white/5 border border-white/5 hover:border-white/20'
              }`}
            >
              <span className="text-lg font-bold block">{b.size}</span>
              <span className="text-[9px] text-gray-400 block">{b.label}</span>
            </button>
          ))}
        </div>
        <p className="text-[10px] text-gray-500 mt-2 text-center">
          {BASKET_SIZES.find(b => b.size === basketSize)?.desc}
        </p>
      </div>

      {/* Swap Form */}
      <div className="glass p-4 rounded-xl mb-4 space-y-3">
        {/* From */}
        <div>
          <p className="text-[10px] text-gray-500 mb-1">From</p>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Token address"
              value={tokenIn}
              onChange={e => setTokenIn(e.target.value)}
              className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-zedec-500/50"
            />
            <input
              type="number"
              placeholder="0.0"
              value={amountIn}
              onChange={e => setAmountIn(e.target.value)}
              className="w-32 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white text-right placeholder-gray-600 focus:outline-none focus:border-zedec-500/50"
            />
          </div>
        </div>

        {/* Arrow */}
        <div className="flex items-center justify-center py-1">
          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
            <ChevronDown className="w-4 h-4 text-zedec-400" />
          </div>
        </div>

        {/* ZEDEC intermediary indicator */}
        <div className="bg-gradient-to-r from-zedec-900/30 to-grid-900/30 border border-zedec-800/30 rounded-lg p-2 flex items-center gap-2">
          <Zap className="w-4 h-4 text-zedec-400" />
          <div>
            <p className="text-[10px] text-zedec-300 font-medium">Routes through ZEDEC center of gravity</p>
            <p className="text-[9px] text-gray-500">Zero transfer tax — quantum skim at 3 bps background only</p>
          </div>
        </div>

        {/* Arrow */}
        <div className="flex items-center justify-center py-1">
          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
            <ChevronDown className="w-4 h-4 text-grid-400" />
          </div>
        </div>

        {/* To */}
        <div>
          <p className="text-[10px] text-gray-500 mb-1">To</p>
          <input
            type="text"
            placeholder="Token address"
            value={tokenOut}
            onChange={e => setTokenOut(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-grid-500/50"
          />
        </div>
      </div>

      {/* Swap Info */}
      <div className="glass p-3 rounded-xl mb-4 space-y-1">
        <div className="flex justify-between text-xs">
          <span className="text-gray-400">Basket Size</span>
          <span className="text-white">{basketSize}-token basket</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-gray-400">Transfer Tax</span>
          <span className="text-emerald-400">0% (zero)</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-gray-400">Quantum Skim</span>
          <span className="text-amber-300">3 bps (background epoch)</span>
        </div>
        <div className="flex justify-between text-xs">
          <span className="text-gray-400">Routing</span>
          <span className="text-zedec-300">Token → ZEDEC → Token</span>
        </div>
        {currentChain && (
          <div className="flex justify-between text-xs">
            <span className="text-gray-400">Network</span>
            <span className="text-white">{currentChain.name}</span>
          </div>
        )}
      </div>

      {/* Action Button */}
      {!wallet ? (
        <button
          onClick={connectWallet}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-zedec-600 to-grid-600 hover:from-zedec-500 hover:to-grid-500 text-white font-medium transition-all"
        >
          Connect Wallet to Swap
        </button>
      ) : (
        <button
          onClick={handleSwap}
          disabled={swapping || !tokenIn || !tokenOut || !amountIn}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-zedec-600 to-grid-600 hover:from-zedec-500 hover:to-grid-500 disabled:opacity-40 disabled:cursor-not-allowed text-white font-medium transition-all flex items-center justify-center gap-2"
        >
          {swapping ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Executing {basketSize}-basket swap...
            </>
          ) : (
            <>
              <TrendingUp className="w-4 h-4" />
              Execute {basketSize === 13 ? '13-Phase Fibonacci' : `${basketSize}-Basket`} Swap
            </>
          )}
        </button>
      )}

      {/* Result */}
      {result && (
        <div className={`mt-4 glass p-3 rounded-xl ${result.success ? 'border-emerald-500/30' : 'border-red-500/30'} border`}>
          <div className="flex items-start gap-2">
            {result.success ? (
              <Zap className="w-4 h-4 text-emerald-400 mt-0.5" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-400 mt-0.5" />
            )}
            <div>
              <p className={`text-xs ${result.success ? 'text-emerald-300' : 'text-red-300'}`}>
                {result.message}
              </p>
              {result.hash && (
                <p className="text-[10px] text-gray-500 font-mono mt-1 break-all">{result.hash}</p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
