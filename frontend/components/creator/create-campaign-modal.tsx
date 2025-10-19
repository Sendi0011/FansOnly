"use client"

import type React from "react"

import { useState } from "react"

interface CreateCampaignModalProps {
  onClose: () => void
  onCreate: (campaign: any) => void
}

export function CreateCampaignModal({ onClose, onCreate }: CreateCampaignModalProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    type: "TOKEN",
    rewardAmount: "",
    maxRedeems: "",
    durationDays: "", // Added campaign duration
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (step === 1) {
      setStep(2)
    } else if (step === 2) {
      setStep(3)
    } else {
      onCreate({
        id: Date.now(),
        name: formData.name,
        type: formData.type,
        status: "active",
        fans: 0,
        distributed: 0,
        image: "🎯",
        durationDays: formData.durationDays,
        expiresAt: formData.durationDays
          ? new Date(Date.now() + Number.parseInt(formData.durationDays) * 24 * 60 * 60 * 1000)
          : null,
      })
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="glass-effect rounded-2xl max-w-2xl w-full p-8 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-bold">Create New Campaign</h2>
          <button onClick={onClose} className="text-foreground-muted hover:text-foreground text-2xl">
            ×
          </button>
        </div>

        <div className="flex gap-2 mb-6">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1 flex-1 rounded-full transition-colors ${s <= step ? "bg-primary" : "bg-surface-light"}`}
            />
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {step === 1 ? (
            <>
              <div>
                <label className="block text-sm font-semibold mb-2">Campaign Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Summer Vibes Campaign"
                  className="w-full bg-surface border border-border rounded-lg px-4 py-2 text-foreground placeholder-foreground-muted focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe your campaign..."
                  rows={4}
                  className="w-full bg-surface border border-border rounded-lg px-4 py-2 text-foreground placeholder-foreground-muted focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Reward Type</label>
                <div className="grid grid-cols-3 gap-3">
                  {["TOKEN", "NFT", "SBT"].map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData({ ...formData, type })}
                      className={`p-3 rounded-lg border-2 transition-colors ${
                        formData.type === type
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="font-semibold">{type}</div>
                      <div className="text-xs text-foreground-muted">
                        {type === "TOKEN" && "Loyalty Token"}
                        {type === "NFT" && "Access Pass"}
                        {type === "SBT" && "Badge"}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : step === 2 ? (
            <>
              <div>
                <label className="block text-sm font-semibold mb-2">Reward Amount</label>
                <input
                  type="number"
                  value={formData.rewardAmount}
                  onChange={(e) => setFormData({ ...formData, rewardAmount: e.target.value })}
                  placeholder="e.g., 100"
                  className="w-full bg-surface border border-border rounded-lg px-4 py-2 text-foreground placeholder-foreground-muted focus:outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold mb-2">Max Redeems (Optional)</label>
                <input
                  type="number"
                  value={formData.maxRedeems}
                  onChange={(e) => setFormData({ ...formData, maxRedeems: e.target.value })}
                  placeholder="Leave empty for unlimited"
                  className="w-full bg-surface border border-border rounded-lg px-4 py-2 text-foreground placeholder-foreground-muted focus:outline-none focus:border-primary"
                />
              </div>
            </>
          ) : (
            <>
              <div>
                <label className="block text-sm font-semibold mb-2">Campaign Duration (Days)</label>
                <input
                  type="number"
                  value={formData.durationDays}
                  onChange={(e) => setFormData({ ...formData, durationDays: e.target.value })}
                  placeholder="e.g., 30 (leave empty for no expiry)"
                  className="w-full bg-surface border border-border rounded-lg px-4 py-2 text-foreground placeholder-foreground-muted focus:outline-none focus:border-primary"
                />
                <p className="text-xs text-foreground-muted mt-2">
                  Campaign will automatically expire after this duration
                </p>
              </div>

              <div className="glass-effect p-4 rounded-lg border border-border">
                <div className="text-sm text-foreground-muted mb-3">Campaign Summary</div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Name:</span>
                    <span className="font-semibold">{formData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Type:</span>
                    <span className="font-semibold">{formData.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Reward:</span>
                    <span className="font-semibold">{formData.rewardAmount}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Max Redeems:</span>
                    <span className="font-semibold">{formData.maxRedeems || "Unlimited"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span className="font-semibold">
                      {formData.durationDays ? `${formData.durationDays} days` : "No expiry"}
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}

          <div className="flex gap-3 pt-4">
            {step > 1 && (
              <button type="button" onClick={() => setStep(step - 1)} className="btn-secondary flex-1">
                Back
              </button>
            )}
            <button type="submit" className="btn-primary flex-1">
              {step === 3 ? "Create Campaign" : "Next"}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
