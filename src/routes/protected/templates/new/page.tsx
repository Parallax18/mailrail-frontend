import { useState } from "react"
import { useNavigate } from "react-router"
import { Icon } from "@/components/icons"
import { ArrowRight01Icon, Add01Icon, CheckmarkCircle01Icon } from "@/components/icons"
import { cn } from "@/lib/utils"

type StartPoint = "scratch" | "template"

export function NewCampaignPage() {
  const navigate = useNavigate()
  const [startPoint, setStartPoint] = useState<StartPoint>("scratch")
  const [subjectLine, setSubjectLine] = useState("")

  return (
    <div className="flex-1 p-6 max-w-6xl mx-auto w-full">
      {/* Header */}
      <div className="mb-10 text-center">
        <h2 className="text-display leading-none mb-2">Create New Campaign</h2>
        <p className="text-body-lg text-on-surface-variant max-w-xl mx-auto">
          Set up your delivery automation and choose your starting point to reach your users with precision.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-12 gap-6 items-start">
        {/* Left: Form */}
        <div className="col-span-7 space-y-6">
          <div className="bg-surface-container-low border border-outline-variant rounded-2xl p-8 space-y-8">
            {/* Campaign Details */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-secondary-container flex items-center justify-center">
                  <Icon icon={Add01Icon} size={18} className="text-on-secondary-container" />
                </div>
                <h3 className="text-headline-sm font-semibold">Campaign Details</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <label className="text-label-md text-on-surface-variant px-1">Template Name</label>
                  <input
                    className="bg-surface-container border border-outline-variant rounded-lg px-4 py-3 text-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-all placeholder:text-outline/50"
                    placeholder="e.g. Q4 Product Launch"
                    type="text"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-label-md text-on-surface-variant px-1">Category</label>
                  <select className="bg-surface-container border border-outline-variant rounded-lg px-4 py-3 text-body-md text-on-surface focus:border-primary-container outline-none transition-all appearance-none">
                    <option>Onboarding</option>
                    <option>Marketing</option>
                    <option>Transactional</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-label-md text-on-surface-variant px-1">Subject Line</label>
                <div className="relative">
                  <input
                    className="w-full bg-surface-container border border-outline-variant rounded-lg px-4 py-3 pr-12 text-body-md text-on-surface focus:border-primary-container focus:ring-1 focus:ring-primary-container outline-none transition-all placeholder:text-outline/50"
                    placeholder="What will your users see in their inbox?"
                    type="text"
                    value={subjectLine}
                    onChange={(e) => setSubjectLine(e.target.value)}
                  />
                </div>
                <p className="text-label-md text-outline px-1">
                  Tip: Use variables like {"{{user.first_name}}"} to increase engagement.
                </p>
              </div>
            </div>

            {/* Starting Point */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-8 h-8 rounded-lg bg-secondary-container flex items-center justify-center">
                  <Icon icon={CheckmarkCircle01Icon} size={18} className="text-on-secondary-container" />
                </div>
                <h3 className="text-headline-sm font-semibold">Select Starting Point</h3>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  {
                    value: "scratch" as StartPoint,
                    title: "Start from Scratch",
                    desc: "Build your own custom layout using our drag-and-drop editor or raw HTML.",
                  },
                  {
                    value: "template" as StartPoint,
                    title: "Choose a Base Template",
                    desc: "Start with a pre-designed, responsive framework optimized for conversion.",
                  },
                ].map((opt) => (
                  <label key={opt.value} className="relative group cursor-pointer">
                    <input
                      type="radio"
                      name="start_point"
                      className="sr-only"
                      checked={startPoint === opt.value}
                      onChange={() => setStartPoint(opt.value)}
                    />
                    <div
                      className={cn(
                        "h-full p-5 border rounded-2xl transition-all",
                        startPoint === opt.value
                          ? "border-accent-green bg-accent-green/5"
                          : "border-outline-variant bg-surface-container-low hover:bg-surface-container-high"
                      )}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface">
                          <Icon icon={Add01Icon} size={18} />
                        </div>
                        {startPoint === opt.value && (
                          <Icon icon={CheckmarkCircle01Icon} size={20} className="text-accent-green" />
                        )}
                      </div>
                      <h4 className="text-headline-sm mb-1">{opt.title}</h4>
                      <p className="text-body-md text-on-surface-variant">{opt.desc}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between pt-4 border-t border-outline-variant">
              <button className="px-6 py-3 border border-outline-variant rounded-lg text-label-md text-on-surface hover:bg-surface-container-high transition-all">
                Save Draft
              </button>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => navigate("/templates")}
                  className="px-6 py-3 text-on-surface-variant text-label-md hover:text-on-surface transition-all"
                >
                  Cancel
                </button>
                <button className="bg-accent-green text-background px-10 py-3 rounded-lg text-label-md font-bold uppercase tracking-wider flex items-center gap-2 hover:-translate-y-0.5 active:scale-95 transition-all">
                  Continue to Editor
                  <Icon icon={ArrowRight01Icon} size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Preview & Insights */}
        <div className="col-span-5 space-y-6 sticky top-24">
          {/* Inbox Preview */}
          <div className="bg-surface-container-highest/20 border border-outline-variant rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-outline-variant bg-surface-container flex items-center justify-between">
              <span className="text-label-md text-on-surface-variant uppercase tracking-widest">Inbox Preview</span>
              <div className="flex gap-1.5">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="w-2.5 h-2.5 rounded-full bg-outline-variant" />
                ))}
              </div>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl border border-outline-variant bg-surface-container-low">
                <div className="w-10 h-10 rounded-full bg-primary-container flex-shrink-0 flex items-center justify-center text-on-primary font-bold">M</div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-label-md font-bold text-on-surface">Mailrail Team</span>
                    <span className="text-[10px] text-outline">10:42 AM</span>
                  </div>
                  <p className="text-body-md text-on-surface font-medium truncate">
                    {subjectLine || "Campaign Subject Line Preview..."}
                  </p>
                  <p className="text-label-md text-outline line-clamp-1">
                    This is a preview of how your message will appear in the inbox.
                  </p>
                </div>
              </div>
              <div className="aspect-video w-full rounded-xl border border-outline-variant bg-surface-container relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,#b4c5ff_0%,transparent_50%)]" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_50%,#7ddc52_0%,transparent_50%)]" />
                </div>
                <div className="relative h-full flex flex-col items-center justify-center p-8 text-center space-y-4">
                  <div className="w-16 h-1 bg-outline-variant rounded-full" />
                  <div className="space-y-2 w-full">
                    <div className="h-4 bg-surface-container-highest rounded w-3/4 mx-auto" />
                    <div className="h-4 bg-surface-container-highest rounded w-1/2 mx-auto" />
                  </div>
                  <div className="w-24 h-8 bg-outline-variant/30 rounded-lg" />
                </div>
              </div>
            </div>
          </div>

          {/* Executive Insights */}
          <div className="bg-surface-container-low border border-outline-variant rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-accent-green text-xl">✦</span>
              <h4 className="text-headline-sm font-semibold">Executive Insights</h4>
            </div>
            <ul className="space-y-4">
              {[
                { title: "Spam Check:", body: "Your subject line is clean. Avoid using 'FREE' or 'URGENT' in all caps to bypass filters." },
                { title: "Optimization:", body: "Tuesdays at 10 AM EST typically see a 24% higher open rate for Marketing emails." },
                { title: "Responsive:", body: "All Mailrail templates are dark-mode ready and mobile-first by default." },
              ].map((item) => (
                <li key={item.title} className="flex gap-3">
                  <span className="text-outline mt-0.5 text-[18px]">✓</span>
                  <p className="text-body-md text-on-surface-variant">
                    <span className="text-on-surface font-medium">{item.title}</span> {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
