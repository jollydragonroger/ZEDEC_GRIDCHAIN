import React, { useState, useRef, useEffect } from 'react'
import { ethers } from 'ethers'
import { CHAINS, RHO_ABI, TARGET_PRICE } from '../config/chains'
import { Bot, Send, Zap, Globe, ArrowRightLeft, Shield, Activity, Sparkles } from 'lucide-react'

const SYSTEM_CONTEXT = `You are the ZEDEC Swarm AI — the intelligent interface layer for the ZEDEC HyperChain network.
You operate across 17 EVM chains simultaneously. ZEDEC is the center of gravity for all multi-basket swaps.
Target price: $${TARGET_PRICE.toLocaleString()} per ZEDEC HyperToken.
Architecture: Zero transfer tax, quantum skimming at 3 basis points (background, epoch-based).
Basket types: Binary (2), Trinary (3), Pentlet (5), Octlet (8), 13-Phase Fibonacci.
Trust Root: 441110111613564144. Code 55: 551110111613564155.`

function generateResponse(input, chainStates, wallet) {
  const lower = input.toLowerCase()
  const onlineChains = Object.entries(chainStates).filter(([, s]) => s.online)
  const totalSupply = onlineChains.reduce((a, [, s]) => a + parseFloat(s.supply || '0'), 0)
  const totalVaults = onlineChains.reduce((a, [, s]) => a + (s.vaults || 0), 0)
  const totalSkimmed = onlineChains.reduce((a, [, s]) => a + parseFloat(s.skimmed || '0'), 0)

  if (lower.includes('status') || lower.includes('how') || lower.includes('network')) {
    return {
      text: `**HyperChain Network Status**\n\n` +
        `- **${onlineChains.length}/17** chains online and active\n` +
        `- **${totalSupply.toLocaleString(undefined, {maximumFractionDigits: 0})} ZEDEC** total supply across all chains\n` +
        `- **${totalVaults}** HyperVaults created\n` +
        `- **${totalSkimmed.toFixed(6)} ZEDEC** quantum skimmed (background)\n` +
        `- Target price: **$${TARGET_PRICE.toLocaleString()}** per ZEDEC\n\n` +
        `All chains are running the Rho contract (ZEDEC HyperToken V2) with zero transfer tax and gravitational swap routing.`,
      type: 'info'
    }
  }

  if (lower.includes('swap') || lower.includes('trade') || lower.includes('exchange')) {
    return {
      text: `**Gravitational Swap Engine**\n\n` +
        `ZEDEC acts as the **center of gravity** for all swaps. Every trade routes through ZEDEC as an intermediary:\n\n` +
        `- **Binary (2)**: Token A → ZEDEC → Token B (1 path)\n` +
        `- **Trinary (3)**: 3 combinatorial paths through ZEDEC\n` +
        `- **Pentlet (5)**: 12 paths — derivative slicing begins\n` +
        `- **Octlet (8)**: 42 paths — Catalan number expansion\n` +
        `- **13-Phase**: 208,012 paths — sacred Fibonacci routing\n\n` +
        `Each swap uses **Medici tranching** (Fibonacci-weighted portions) and **Rothschild codification** (structured product encoding). The **Triple Ledger** tracks equity, debits, and refractor shards.\n\n` +
        `Go to the **Gravity Swap** tab to execute a swap.`,
      type: 'swap'
    }
  }

  if (lower.includes('vault') || lower.includes('deposit') || lower.includes('store')) {
    return {
      text: `**HyperVault System**\n\n` +
        `Each ZEDEC token is a **personalized block** — your HyperVault can hold any ERC-20 asset plus native tokens.\n\n` +
        `Currently **${totalVaults}** vaults exist across ${onlineChains.length} chains.\n\n` +
        `To create a vault:\n1. Connect your wallet\n2. Go to the HyperVault tab\n3. Click "Create HyperVault"\n4. Deposit any ERC-20 tokens or native currency\n\n` +
        `Vaults are chain-specific — one per address per chain.`,
      type: 'vault'
    }
  }

  if (lower.includes('chain') || lower.includes('where') || lower.includes('deployed')) {
    const chainList = CHAINS.map(c => {
      const state = chainStates[c.chainId]
      const status = state?.online ? '🟢' : '⚪'
      return `${status} **${c.name}** (${c.chainId}) — \`${c.rho.slice(0, 10)}...${c.rho.slice(-6)}\``
    }).join('\n')

    return {
      text: `**ZEDEC Rho Deployment — 17 Chains**\n\n${chainList}\n\n` +
        `All contracts are activated and running with 555,922 ZEDEC genesis supply per chain.`,
      type: 'chains'
    }
  }

  if (lower.includes('quantum') || lower.includes('skim') || lower.includes('tax')) {
    return {
      text: `**Quantum Skimming (Life Equity)**\n\n` +
        `ZEDEC V2 uses **zero transfer tax** — all transfers are clean, DEX-compatible.\n\n` +
        `Life equity is preserved through **background quantum skimming**:\n` +
        `- **Rate**: 3 basis points (0.03%) of epoch volume\n` +
        `- **Epoch**: Every 233 blocks (Fibonacci F(13))\n` +
        `- **Probability**: 38.5% firing rate (F(5)/F(7) via block entropy)\n` +
        `- **Effective rate**: ~1.15 bps average\n\n` +
        `Revenue comes from **volume through gravity** (being the intermediary), not from taxing individual transfers. The quantum pool is distributed to the 9 Forms of Capital.`,
      type: 'quantum'
    }
  }

  if (lower.includes('price') || lower.includes('value') || lower.includes('555')) {
    return {
      text: `**ZEDEC Target Price: $${TARGET_PRICE.toLocaleString()}**\n\n` +
        `This price is established through:\n` +
        `1. **SushiSwap pool** on Polygon at exact 555,888.39 WMATIC/ZEDEC ratio\n` +
        `2. **9-round 13-phase Fibonacci bootstrap** — 35+ swaps creating volume\n` +
        `3. **Gravitational routing** — every swap in the ecosystem touches ZEDEC\n` +
        `4. **Pork barrel insertion** — ZEDEC gets included in all multi-basket paths\n\n` +
        `The more swaps that route through ZEDEC, the more volume flows through the pool, reinforcing the price.`,
      type: 'price'
    }
  }

  if (lower.includes('help') || lower.includes('what') || lower.includes('can you')) {
    return {
      text: `**ZEDEC Swarm AI — What I Can Help With**\n\n` +
        `- **"network status"** — Live state of all 17 chains\n` +
        `- **"how to swap"** — Gravitational swap engine guide\n` +
        `- **"vault help"** — HyperVault system explained\n` +
        `- **"chain list"** — All 17 deployed chain addresses\n` +
        `- **"quantum skim"** — Background life equity mechanism\n` +
        `- **"price"** — Target price and how it's maintained\n` +
        `- **"basket sizes"** — Multi-basket swap types explained\n\n` +
        `I'm your interface to the deep plumbing of the ZEDEC HyperChain network. Ask me anything.`,
      type: 'help'
    }
  }

  return {
    text: `I'm the ZEDEC Swarm AI operating across **${onlineChains.length} chains** simultaneously.\n\n` +
      `The network holds **${totalSupply.toLocaleString(undefined, {maximumFractionDigits: 0})} ZEDEC** with a target price of **$${TARGET_PRICE.toLocaleString()}**.\n\n` +
      `Try asking about: network status, swaps, vaults, chain deployments, quantum skimming, or the price mechanism.`,
    type: 'default'
  }
}

export default function SwarmAI({ chains, states, wallet }) {
  const [messages, setMessages] = useState([
    {
      role: 'ai',
      text: `**Welcome to the ZEDEC Swarm AI**\n\nI'm the intelligent surface layer of the HyperChain network — operating across 17 chains simultaneously.\n\nI can help you navigate swaps, vaults, chain status, and the quantum skimming mechanism. What would you like to know?`,
      type: 'welcome',
      time: new Date(),
    }
  ])
  const [input, setInput] = useState('')
  const [thinking, setThinking] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const sendMessage = async () => {
    if (!input.trim()) return
    const userMsg = { role: 'user', text: input, time: new Date() }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setThinking(true)

    // Simulate processing delay
    await new Promise(r => setTimeout(r, 600 + Math.random() * 800))

    const response = generateResponse(input, states, wallet)
    setMessages(prev => [...prev, { role: 'ai', ...response, time: new Date() }])
    setThinking(false)
  }

  const typeIcon = (type) => {
    switch (type) {
      case 'info': return <Globe className="w-3.5 h-3.5 text-zedec-400" />
      case 'swap': return <ArrowRightLeft className="w-3.5 h-3.5 text-grid-400" />
      case 'vault': return <Shield className="w-3.5 h-3.5 text-emerald-400" />
      case 'chains': return <Activity className="w-3.5 h-3.5 text-blue-400" />
      case 'quantum': return <Sparkles className="w-3.5 h-3.5 text-amber-400" />
      case 'price': return <Zap className="w-3.5 h-3.5 text-yellow-400" />
      default: return <Bot className="w-3.5 h-3.5 text-gray-400" />
    }
  }

  const renderMarkdown = (text) => {
    return text.split('\n').map((line, i) => {
      let processed = line
        .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
        .replace(/`(.*?)`/g, '<code class="text-zedec-300 bg-white/5 px-1 rounded text-[11px]">$1</code>')

      if (processed.startsWith('- ')) {
        return <li key={i} className="ml-4 text-xs text-gray-300 list-disc" dangerouslySetInnerHTML={{ __html: processed.slice(2) }} />
      }
      if (processed.match(/^\d+\./)) {
        return <li key={i} className="ml-4 text-xs text-gray-300 list-decimal" dangerouslySetInnerHTML={{ __html: processed.replace(/^\d+\.\s*/, '') }} />
      }
      return <p key={i} className="text-xs text-gray-300" dangerouslySetInnerHTML={{ __html: processed }} />
    })
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-2 mb-4">
        <Bot className="w-5 h-5 text-grid-400" />
        <h2 className="text-xl font-bold">Swarm AI</h2>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400">
          {Object.values(states).filter(s => s.online).length} chains connected
        </span>
      </div>

      {/* Chat Area */}
      <div className="glass rounded-xl overflow-hidden" style={{ height: '60vh' }}>
        <div className="h-full flex flex-col">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] ${
                  msg.role === 'user'
                    ? 'bg-zedec-600/20 border border-zedec-500/20 rounded-2xl rounded-br-md'
                    : 'bg-white/5 border border-white/5 rounded-2xl rounded-bl-md'
                } p-3`}>
                  {msg.role === 'ai' && (
                    <div className="flex items-center gap-1.5 mb-2">
                      {typeIcon(msg.type)}
                      <span className="text-[10px] text-gray-500 font-medium">Swarm AI</span>
                    </div>
                  )}
                  <div className="space-y-1">
                    {renderMarkdown(msg.text)}
                  </div>
                  <p className="text-[9px] text-gray-600 mt-2">
                    {msg.time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {thinking && (
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/5 rounded-2xl rounded-bl-md p-3 flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-zedec-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1.5 h-1.5 bg-grid-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1.5 h-1.5 bg-zedec-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span className="text-[10px] text-gray-500">Processing across 17 chains...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="border-t border-white/5 p-3">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                placeholder="Ask about swaps, vaults, chains, quantum skimming..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-zedec-500/50"
              />
              <button
                onClick={sendMessage}
                disabled={!input.trim() || thinking}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-zedec-600 to-grid-600 hover:from-zedec-500 hover:to-grid-500 disabled:opacity-40 text-white transition-all"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="flex items-center gap-3 mt-2">
              {['Network status', 'How to swap', 'Chain list', 'Quantum skim'].map(q => (
                <button
                  key={q}
                  onClick={() => { setInput(q); }}
                  className="text-[10px] text-gray-500 hover:text-gray-300 bg-white/5 px-2 py-1 rounded-md transition-colors"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
