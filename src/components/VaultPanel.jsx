import React, { useState, useEffect } from 'react'
import { ethers } from 'ethers'
import { RHO_ABI } from '../config/chains'
import { Shield, Plus, ArrowDownToLine, ArrowUpFromLine, Box } from 'lucide-react'

export default function VaultPanel({ wallet, chainId, chains, connectWallet }) {
  const [vaultId, setVaultId] = useState(null)
  const [creating, setCreating] = useState(false)
  const [depositToken, setDepositToken] = useState('')
  const [depositAmount, setDepositAmount] = useState('')
  const [withdrawToken, setWithdrawToken] = useState('')
  const [withdrawAmount, setWithdrawAmount] = useState('')
  const [status, setStatus] = useState(null)

  const currentChain = chains.find(c => c.chainId === chainId)

  useEffect(() => {
    const loadVault = async () => {
      if (!wallet || !currentChain) return
      try {
        const provider = new ethers.BrowserProvider(window.ethereum)
        const rho = new ethers.Contract(currentChain.rho, RHO_ABI, provider)
        const vid = await rho.ownerVault(wallet)
        if (Number(vid) > 0) setVaultId(Number(vid))
      } catch {}
    }
    loadVault()
  }, [wallet, currentChain])

  const createVault = async () => {
    if (!wallet || !currentChain) return
    setCreating(true)
    try {
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      const rho = new ethers.Contract(currentChain.rho, RHO_ABI, signer)
      const tx = await rho.createVault()
      await tx.wait()
      const vid = await rho.ownerVault(wallet)
      setVaultId(Number(vid))
      setStatus({ success: true, msg: `Vault #${Number(vid)} created` })
    } catch (e) {
      setStatus({ success: false, msg: e.message?.slice(0, 100) || 'Failed' })
    }
    setCreating(false)
  }

  const deposit = async () => {
    if (!vaultId || !depositToken || !depositAmount) return
    try {
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      const rho = new ethers.Contract(currentChain.rho, RHO_ABI, signer)
      const amount = ethers.parseEther(depositAmount)

      // Approve first
      const token = new ethers.Contract(depositToken, [
        'function approve(address,uint256) returns (bool)',
      ], signer)
      const approveTx = await token.approve(currentChain.rho, amount)
      await approveTx.wait()

      const tx = await rho.depositToVault(vaultId, depositToken, amount)
      await tx.wait()
      setStatus({ success: true, msg: 'Deposited to vault' })
      setDepositAmount('')
    } catch (e) {
      setStatus({ success: false, msg: e.message?.slice(0, 100) || 'Deposit failed' })
    }
  }

  const withdraw = async () => {
    if (!vaultId || !withdrawToken || !withdrawAmount) return
    try {
      const provider = new ethers.BrowserProvider(window.ethereum)
      const signer = await provider.getSigner()
      const rho = new ethers.Contract(currentChain.rho, RHO_ABI, signer)
      const amount = ethers.parseEther(withdrawAmount)
      const tx = await rho.withdrawFromVault(vaultId, withdrawToken, amount)
      await tx.wait()
      setStatus({ success: true, msg: 'Withdrawn from vault' })
      setWithdrawAmount('')
    } catch (e) {
      setStatus({ success: false, msg: e.message?.slice(0, 100) || 'Withdraw failed' })
    }
  }

  if (!wallet) {
    return (
      <div className="max-w-lg mx-auto text-center py-12">
        <Shield className="w-12 h-12 text-grid-400 mx-auto mb-4" />
        <h2 className="text-xl font-bold mb-2">HyperVault</h2>
        <p className="text-sm text-gray-400 mb-6">Each ZEDEC token is a personalized block — your vault holds any asset across any chain.</p>
        <button onClick={connectWallet} className="px-6 py-3 rounded-xl bg-gradient-to-r from-zedec-600 to-grid-600 text-white font-medium">
          Connect Wallet
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-lg mx-auto">
      <div className="flex items-center gap-2 mb-6">
        <Shield className="w-5 h-5 text-grid-400" />
        <h2 className="text-xl font-bold">HyperVault</h2>
      </div>

      {/* Vault Status */}
      <div className="glass p-4 rounded-xl mb-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400">Your Vault</p>
            {vaultId ? (
              <p className="text-2xl font-bold text-grid-300">#{vaultId}</p>
            ) : (
              <p className="text-sm text-gray-500">No vault yet</p>
            )}
          </div>
          <div className="text-right">
            <p className="text-xs text-gray-400">Network</p>
            <p className="text-sm text-white">{currentChain?.name || 'Unknown'}</p>
          </div>
        </div>

        {!vaultId && (
          <button
            onClick={createVault}
            disabled={creating}
            className="mt-4 w-full py-2 rounded-lg bg-gradient-to-r from-grid-600 to-zedec-600 text-white text-sm font-medium flex items-center justify-center gap-2"
          >
            {creating ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <Plus className="w-4 h-4" />
            )}
            {creating ? 'Creating...' : 'Create HyperVault'}
          </button>
        )}
      </div>

      {vaultId && (
        <>
          {/* Deposit */}
          <div className="glass p-4 rounded-xl mb-4">
            <div className="flex items-center gap-2 mb-3">
              <ArrowDownToLine className="w-4 h-4 text-emerald-400" />
              <p className="text-sm font-medium">Deposit to Vault</p>
            </div>
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Token address (ERC-20)"
                value={depositToken}
                onChange={e => setDepositToken(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500/50"
              />
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Amount"
                  value={depositAmount}
                  onChange={e => setDepositAmount(e.target.value)}
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-emerald-500/50"
                />
                <button
                  onClick={deposit}
                  disabled={!depositToken || !depositAmount}
                  className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white text-sm font-medium transition-colors"
                >
                  Deposit
                </button>
              </div>
            </div>
          </div>

          {/* Withdraw */}
          <div className="glass p-4 rounded-xl mb-4">
            <div className="flex items-center gap-2 mb-3">
              <ArrowUpFromLine className="w-4 h-4 text-amber-400" />
              <p className="text-sm font-medium">Withdraw from Vault</p>
            </div>
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Token address (ERC-20)"
                value={withdrawToken}
                onChange={e => setWithdrawToken(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50"
              />
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="Amount"
                  value={withdrawAmount}
                  onChange={e => setWithdrawAmount(e.target.value)}
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-amber-500/50"
                />
                <button
                  onClick={withdraw}
                  disabled={!withdrawToken || !withdrawAmount}
                  className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-white text-sm font-medium transition-colors"
                >
                  Withdraw
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Status */}
      {status && (
        <div className={`glass p-3 rounded-xl border ${status.success ? 'border-emerald-500/30' : 'border-red-500/30'}`}>
          <p className={`text-xs ${status.success ? 'text-emerald-300' : 'text-red-300'}`}>{status.msg}</p>
        </div>
      )}
    </div>
  )
}
