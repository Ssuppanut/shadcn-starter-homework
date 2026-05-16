"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

// Figma asset URLs (valid 7 days from generation)
const imgLogo = "https://www.figma.com/api/mcp/asset/0d6d133d-4cf7-4ddb-92f4-fe82559ba5ea"
const imgLogoBar = "https://www.figma.com/api/mcp/asset/99c6521a-02bb-4e8a-bdf0-5a5c6a3339dc"
const imgFigureImage = "https://www.figma.com/api/mcp/asset/0db74375-2864-487e-a3cc-91c145c7e865"
const imgFigureHouse = "https://www.figma.com/api/mcp/asset/919f14a3-e1ff-483d-9c85-413083fe7ee2"
const imgPhoto0 = "https://www.figma.com/api/mcp/asset/29e55bfb-67dd-4c75-bc3e-411b21922036"
const imgPhoto1 = "https://www.figma.com/api/mcp/asset/1793f68b-bf97-46e0-9083-e51eec5ea2b6"
const imgPhoto2 = "https://www.figma.com/api/mcp/asset/62f52312-c624-4aa4-9525-c52fb6367c66"
const imgFigureImage1 = "https://www.figma.com/api/mcp/asset/69a4b761-be0a-430a-aa88-9e19aca6de69"
const imgFigureImage2 = "https://www.figma.com/api/mcp/asset/189a2d63-951c-4f72-a222-a0c88d5aac8b"
const imgCarouselWrapper = "https://www.figma.com/api/mcp/asset/6a3aa14c-fac9-4da1-8127-5c6c4c36b7fd"
const imgQuestionImage = "https://www.figma.com/api/mcp/asset/0ff6c9ef-77d4-4ffb-9570-71b6a2a0b059"
const imgLinkedin = "https://www.figma.com/api/mcp/asset/0be0b35d-9ee7-4358-b5d8-686632788317"
const imgFacebook = "https://www.figma.com/api/mcp/asset/d93214a4-ffcc-4372-8c51-1c409dd83476"

const navItems = [
  { label: "Home", hasChevron: true },
  { label: "Components", hasChevron: true },
  { label: "Docs", hasChevron: false },
  { label: "List", hasChevron: true },
  { label: "Simple", hasChevron: true },
  { label: "With Icon", hasChevron: true },
]

const galleryPhotos = [
  { src: imgPhoto0, photographer: "Ornella Binni" },
  { src: imgPhoto1, photographer: "Tom Byrom" },
  { src: imgPhoto2, photographer: "Vladimir Malyavko" },
]

export default function Page() {
  const [selectedPlan, setSelectedPlan] = useState<"income" | "legacy">("income")

  return (
    <div className="bg-background w-full">

      {/* ── Header ─────────────────────────────────────────────── */}
      <header className="bg-background flex items-center justify-between px-40 py-10 w-full">
        <div className="relative h-10 w-[144px] shrink-0">
          <img alt="Five Pathways" className="absolute inset-0 size-full object-contain" src={imgLogo} />
        </div>
        <nav className="flex gap-1 items-start">
          {navItems.map((item) => (
            <div key={item.label} className="flex items-center px-4 py-2 rounded-md cursor-pointer">
              <p className="font-medium text-sm text-foreground leading-normal whitespace-nowrap">
                {item.label}
              </p>
              {item.hasChevron && (
                <div className="flex items-center justify-center pl-1">
                  <ChevronDown className="size-3 text-foreground" />
                </div>
              )}
            </div>
          ))}
        </nav>
        <Button className="bg-primary text-primary-foreground rounded-lg h-9 px-4 text-sm font-medium shadow-[0px_1px_1px_rgba(0,0,0,0.1)] shrink-0">
          Schedule a meeting
        </Button>
      </header>

      <main>

        {/* ── Hero ───────────────────────────────────────────────── */}
        <section className="relative h-[994px] w-full overflow-hidden flex flex-col items-center justify-center px-40 py-24">
          <img
            alt=""
            className="absolute inset-0 size-full object-bottom pointer-events-none"
            src={imgFigureImage}
          />
          <div className="relative flex flex-col gap-10 items-center justify-center">
            <div className="flex flex-col gap-2 text-center">
              <div className="text-foreground w-[1080px]">
                <p className="text-[96px] leading-[96px] font-normal">A retirement roadmap</p>
                <p className="text-[96px] leading-[96px] font-normal">for everyone.</p>
              </div>
              <div className="text-secondary-foreground h-[33px] flex flex-col justify-center">
                <p className="text-[24px] leading-[32px] font-normal">
                  Retirement is a journey. Take it with confidence.
                </p>
              </div>
            </div>
            <div className="flex gap-4 items-start justify-center">
              <Button className="bg-primary text-primary-foreground h-9 px-4 rounded-lg text-sm font-medium shadow-[0px_1px_1px_rgba(0,0,0,0.1)]">
                Primary
              </Button>
              <Button variant="outline" className="bg-background border border-border h-9 px-4 rounded-lg text-sm font-medium text-foreground shadow-[0px_1px_1px_rgba(0,0,0,0.1)]">
                Secondary
              </Button>
            </div>
          </div>
        </section>

        {/* ── Social Proof ───────────────────────────────────────── */}
        <section className="bg-background flex flex-col gap-[49px] items-center overflow-hidden pb-20 pt-0.5 px-40 w-full">
          <p className="font-normal italic text-[22.8px] leading-[35.84px] text-foreground text-center w-[192.87px]">
            People are talking
          </p>
          <div className="flex gap-32 items-center">
            {Array.from({ length: 7 }).map((_, i) => (
              <div key={i} className="relative h-16 w-32 shrink-0">
                <div className="absolute h-[24px] left-[20px] top-[20px] w-[87px]">
                  <img alt="" className="absolute inset-0 size-full block" src={imgLogoBar} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Dark Section ───────────────────────────────────────── */}
        <section className="bg-foreground flex flex-col items-start px-40 py-24 w-full">
          <div className="bg-background flex flex-col items-start px-20 py-32 relative rounded-[5.33px] shrink-0 w-full">
            <div className="flex flex-col gap-16 items-center relative shrink-0 w-full">
              <div className="flex flex-col font-semibold justify-center text-[72px] leading-[72px] text-foreground text-center w-[823px]">
                <p className="mb-0">Get directions on</p>
                <p>the road to retirement</p>
              </div>
              <div className="flex gap-10 items-center w-full">
                <div className="flex flex-[1_0_0] flex-col justify-center leading-[0] min-w-px text-foreground text-[20px]">
                  <p className="font-normal leading-[28px]">
                    {`Your journey through retirement is unique. Each part of your financial life is just one of many pathways on your personal retirement roadmap. But that roadmap can get a little complicated. It's ok to stop and ask for directions. Of course, if you ask three people for directions, you'll probably get three different answers. We're here to help you make sense of it all. We recognize that the route to retirement is not a single road. It is a journey to the place where all roads converge. We're here to make sure you reach your destination with confidence.`}
                  </p>
                </div>
                <div className="flex-[1_0_0] h-[346px] min-w-px overflow-clip relative rounded-[16px]">
                  <div className="absolute inset-[0_-0.02px_0.5px_0]">
                    <div className="absolute inset-0 opacity-50">
                      <img alt="" className="absolute inset-0 max-w-none object-bottom pointer-events-none size-full" src={imgFigureHouse} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Gallery Section ────────────────────────────────────── */}
        <section className="flex flex-col gap-6 items-center overflow-hidden px-40 py-24 w-full">
          <p className="font-light text-[20px] leading-[28px] text-foreground text-center">
            Journeys from the Past
          </p>
          <div className="bg-background border border-border rounded-md p-4 h-[518px] w-full overflow-x-auto overflow-y-hidden">
            <div className="flex gap-4 items-start h-full w-full">
              {galleryPhotos.map((photo, i) => (
                <div key={i} className="flex flex-col flex-1 h-full items-start min-w-0">
                  <div className="flex-1 min-h-0 relative rounded-md w-full overflow-hidden">
                    <img
                      alt=""
                      className="absolute inset-0 size-full object-cover pointer-events-none rounded-md"
                      src={photo.src}
                    />
                  </div>
                  <div className="flex gap-0.5 items-center pt-2 shrink-0">
                    <p className="text-muted-foreground text-[16px] leading-6 font-normal whitespace-nowrap">
                      Photo by
                    </p>
                    <p className="text-foreground text-[16px] leading-6 font-semibold whitespace-nowrap">
                      &nbsp;{photo.photographer}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Button className="bg-primary text-primary-foreground h-9 px-4 rounded-lg text-sm font-medium shadow-[0px_1px_1px_rgba(0,0,0,0.1)]">
            Primary
          </Button>
        </section>

        {/* ── Services Section ───────────────────────────────────── */}
        <section className="flex flex-col gap-16 items-center px-40 py-24 w-full">
          <div className="flex flex-col gap-10 items-center text-center w-[1200px]">
            <p className="font-light text-[20px] leading-[28px] text-foreground">Our services pathways</p>
            <div className="flex flex-col gap-4 items-center w-full">
              <div className="text-foreground w-full">
                <p className="text-[60px] leading-[60px] font-medium">Five Pathways is here to simplify</p>
                <p className="text-[60px] leading-[60px] font-medium">your retirement planning.</p>
              </div>
              <div className="text-secondary-foreground w-full">
                <p className="text-[24px] leading-[32px] font-light">We'll work with you to create a personalized strategy that incorporates all of</p>
                <p className="text-[24px] leading-[32px] font-light">the paths of retirement planning: Income, Taxes, Investments, healthcare,and Estate Planning.</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-32 items-start overflow-hidden w-full">
            {/* Article 1 — image left (fluid), text right (fixed) */}
            <div className="flex gap-20 items-center w-full">
              <div className="aspect-[960/549] flex-1 min-w-0 relative">
                <img alt="" className="absolute inset-0 size-full object-bottom pointer-events-none max-w-none" src="https://www.figma.com/api/mcp/asset/43f556b5-2e59-431a-b359-b0fe8457014c" />
              </div>
              <div className="flex flex-col gap-6 items-start shrink-0 w-[560px]">
                <p className="text-[36px] leading-[40px] font-medium text-foreground">Retirement Income Planning</p>
                <p className="text-[16px] leading-[24px] font-light text-foreground">
                  {`You've got goals. But goals cost money. Make sure you have an income that works for you in retirement. And while we're at it, why not make that income guaranteed*? We'll show you how to get the most out of your current assets, pension, and/or Social Security (whatever you might have). We'll also be along for the full ride, helping to smooth things out when the road ahead gets a little bumpy. There are no shortcuts on the path to retirement,but we do know all kinds of clever side streets.`}
                </p>
                <Button className="bg-primary text-primary-foreground h-9 px-4 rounded-lg text-sm font-medium shadow-[0px_1px_1px_rgba(0,0,0,0.1)]">
                  Primary
                </Button>
              </div>
            </div>
            {/* Article 2 — text left (fixed), image right (fluid) */}
            <div className="flex gap-20 items-center w-full">
              <div className="flex flex-col gap-6 items-start shrink-0 w-[560px]">
                <p className="text-[36px] leading-[40px] font-medium text-foreground">Retirement Income Planning</p>
                <p className="text-[16px] leading-[24px] font-light text-foreground">
                  {`You've got goals. But goals cost money. Make sure you have an income that works for you in retirement. And while we're at it, why not make that income guaranteed*? We'll show you how to get the most out of your current assets, pension, and/or Social Security (whatever you might have). We'll also be along for the full ride, helping to smooth things out when the road ahead gets a little bumpy. There are no shortcuts on the path to retirement,but we do know all kinds of clever side streets.`}
                </p>
                <Button className="bg-primary text-primary-foreground h-9 px-4 rounded-lg text-sm font-medium shadow-[0px_1px_1px_rgba(0,0,0,0.1)]">
                  Primary
                </Button>
              </div>
              <div className="aspect-[960/549] flex-1 min-w-0 relative">
                <img alt="" className="absolute inset-0 size-full object-bottom pointer-events-none max-w-none" src="https://www.figma.com/api/mcp/asset/40f45a72-4198-43b1-95ff-bcc662cf3704" />
              </div>
            </div>
          </div>
        </section>

        {/* ── Directions Section ─────────────────────────────────── */}
        <section className="flex flex-col gap-16 items-center px-40 py-24 w-full">
          <div className="flex flex-col gap-10 items-center text-center w-[1200px]">
            <div className="flex flex-col font-light h-[31px] justify-center text-[20px] leading-[28px] text-foreground w-full">
              <p>Find your directions</p>
            </div>
            <div className="flex flex-col gap-4 items-center w-full">
              <div className="flex flex-col font-medium justify-center text-[60px] leading-[60px] text-foreground w-full">
                <p>{`It's ok to stop and ask for directions.`}</p>
              </div>
              <div className="flex flex-col font-light justify-center text-[24px] leading-[32px] text-secondary-foreground w-full">
                <p>{`Don't confuse a portfolio with an actual plan. A few vague directions from an advisor just won't cut it. What you need is a true financial guide–someone who's traveled this road many times and knows the best routes to success. There is no simple path to this destination. That's why we'll travel by your side the whole way, making sure that all roads lead to the retirement you imagine.`}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-32 items-start overflow-hidden w-full">
            {/* Choice Card */}
            <div className="flex flex-col gap-0 h-[322.5px] items-start p-6 shrink-0 w-[560px]">
              <div className="flex flex-col gap-3 items-start w-full">
                <div className="flex flex-col items-start w-full">
                  <div className="flex items-center justify-center pb-3">
                    <p className="font-medium text-foreground text-sm leading-5 whitespace-nowrap">
                      {`What's your directions`}
                    </p>
                  </div>
                  <div className="flex items-center justify-center w-full">
                    <p className="flex-1 font-normal min-w-0 text-muted-foreground text-sm leading-5">
                      Select the compute environment for your cluster.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col gap-3 h-[210.5px] items-start w-full">
                  {/* Income Planning — selected */}
                  <button
                    onClick={() => setSelectedPlan("income")}
                    className={cn(
                      "flex gap-3 h-[99.25px] items-center overflow-hidden p-3 rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0 w-full border text-left",
                      selectedPlan === "income" ? "bg-accent border-primary" : "border-border"
                    )}
                  >
                    <div className="flex flex-col flex-1 gap-1.5 items-start min-w-0">
                      <p className="font-medium text-foreground text-sm leading-5 whitespace-nowrap">Income Planning</p>
                      <p className="flex-1 font-normal min-w-0 text-muted-foreground text-xs leading-4">
                        Run GPU workloads on a K8s configured cluster. This is the default.
                      </p>
                    </div>
                    <div className="flex h-full items-start justify-center pt-px shrink-0">
                      <div className={cn(
                        "border overflow-hidden relative rounded-full shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0 size-4",
                        selectedPlan === "income" ? "border-ring" : "bg-background border-border"
                      )}>
                        {selectedPlan === "income" && (
                          <div className="absolute left-[3px] overflow-hidden size-2 top-[3px]">
                            <div className="absolute inset-[8.33%]">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src="https://www.figma.com/api/mcp/asset/0904a2e4-e634-4f00-856f-610ddb6e4dde" />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>

                  {/* Legacy Planning — unselected */}
                  <button
                    onClick={() => setSelectedPlan("legacy")}
                    className={cn(
                      "flex gap-3 h-[99.25px] items-center overflow-hidden p-3 rounded-lg shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0 w-full border text-left",
                      selectedPlan === "legacy" ? "bg-accent border-primary" : "border-border"
                    )}
                  >
                    <div className="flex flex-col flex-1 gap-1.5 items-start min-w-0">
                      <p className="font-medium text-foreground text-sm leading-5 whitespace-nowrap">Legacy Planning</p>
                      <p className="flex-1 font-normal min-w-0 text-muted-foreground text-xs leading-4">
                        Access a VM configured cluster to run workloads. (Coming soon)
                      </p>
                    </div>
                    <div className="flex h-full items-start justify-center pt-px shrink-0">
                      <div className={cn(
                        "border relative rounded-full shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0 size-4",
                        selectedPlan === "legacy" ? "border-ring overflow-hidden" : "bg-background border-border"
                      )}>
                        {selectedPlan === "legacy" && (
                          <div className="absolute left-[3px] overflow-hidden size-2 top-[3px]">
                            <div className="absolute inset-[8.33%]">
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src="https://www.figma.com/api/mcp/asset/0904a2e4-e634-4f00-856f-610ddb6e4dde" />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Carousel — fluid, fills remaining space */}
            <div className="flex flex-1 gap-4 items-center min-w-0">
              {/* Previous button */}
              <div className="bg-background border border-border flex items-center justify-center opacity-50 relative rounded-full shrink-0 size-8">
                <div className="overflow-hidden relative shrink-0 size-4">
                  <div className="absolute inset-[20.83%]">
                    <div className="absolute inset-[-5.36%]">
                      <img alt="" className="block max-w-none size-full" src="https://www.figma.com/api/mcp/asset/86926624-2d8b-46aa-93fa-17372e364053" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Card */}
              <div className="flex flex-1 h-[360px] items-center min-w-0 p-1">
                <div className="border border-border shadow-[0px_1px_1.5px_rgba(0,0,0,0.1)] flex flex-1 h-full items-center justify-center min-w-0 px-0 py-6 relative rounded-xl">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-xl">
                    <div className="absolute bg-card inset-0 rounded-xl" />
                    <img alt="" className="absolute max-w-none object-cover rounded-xl size-full" src="https://www.figma.com/api/mcp/asset/2f5139bf-ff65-4452-a5b6-13d054d95f05" />
                  </div>
                  <div className="flex flex-1 h-full items-center justify-center min-w-0 p-6 relative">
                    <div className="flex flex-col h-10 items-center justify-center shrink-0 w-[18px]" />
                  </div>
                </div>
              </div>

              {/* Next button */}
              <div className="bg-background border border-border flex items-center justify-center relative rounded-full shrink-0 size-8">
                <div className="overflow-hidden relative shrink-0 size-4">
                  <div className="absolute inset-[20.83%]">
                    <div className="absolute inset-[-5.36%]">
                      <img alt="" className="block max-w-none size-full" src="https://www.figma.com/api/mcp/asset/0a5f4f6a-d48f-41af-b72f-55a9ff5696eb" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ / Form Section ─────────────────────────────────── */}
        <section className="flex flex-col gap-16 items-center px-40 py-24 w-full">
          {/* Header: label centered, heading+subtitle left-aligned */}
          <div className="flex flex-col gap-10 items-center text-center w-[1200px]">
            <div className="flex flex-col font-light h-[31px] justify-center text-[20px] leading-[28px] text-foreground w-full">
              <p>Five Pathways Question Jar</p>
            </div>
            <div className="flex flex-col gap-4 items-start w-full">
              <div className="flex flex-col font-medium justify-center text-[60px] leading-[60px] text-foreground w-full">
                <p>Have any questions?</p>
              </div>
              <div className="flex flex-col font-light justify-center text-[24px] leading-[32px] text-secondary-foreground w-full">
                <p>{`You've got questions, we've got answers!`}</p>
              </div>
            </div>
          </div>

          <div className="flex gap-10 items-center w-full">
            {/* Image — fluid */}
            <div className="flex-1 h-[648px] min-w-0 relative">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src="https://www.figma.com/api/mcp/asset/a05e3ae9-44b4-4420-86ed-4c5a931a52bf" />
            </div>

            {/* Form — fixed 725px */}
            <div className="flex flex-col gap-10 items-start shrink-0 w-[725px]">
              <div className="flex flex-col gap-6 items-start w-full">

                {/* Row 1: Full name + Birthdate */}
                <div className="flex gap-6 items-start w-full">
                  <div className="flex flex-col flex-1 gap-1 items-start min-w-0">
                    <p className="font-medium text-foreground text-sm leading-5 whitespace-nowrap">Full name*</p>
                    <Input placeholder="Enter your name" className="h-9 rounded-md border-border shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] text-base w-full" />
                  </div>
                  <div className="flex flex-col flex-1 gap-1 items-start min-w-0">
                    <p className="font-medium text-foreground text-sm leading-5 whitespace-nowrap">Birthdate</p>
                    <Input placeholder="Enter your name" className="h-9 rounded-md border-border shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] text-base w-full" />
                  </div>
                </div>

                {/* Row 2: Email + Phone */}
                <div className="flex gap-6 items-start w-full">
                  <div className="flex flex-col flex-1 gap-1 items-start min-w-0">
                    <p className="font-medium text-foreground text-sm leading-5 whitespace-nowrap">Email*</p>
                    <Input placeholder="Enter your Email" className="h-9 rounded-md border-border shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] text-base w-full" />
                  </div>
                  <div className="flex flex-col flex-1 gap-1 items-start min-w-0">
                    <p className="font-medium text-foreground text-sm leading-5 whitespace-nowrap">Phone</p>
                    <Input placeholder="Enter your  Phone number" className="h-9 rounded-md border-border shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] text-base w-full" />
                  </div>
                </div>

                {/* Questions textarea */}
                <div className="flex flex-col gap-3 items-start shrink-0 w-full">
                  <p className="font-medium text-foreground text-sm leading-5 whitespace-nowrap">Questions</p>
                  <div className="bg-background border border-border flex gap-[65px] h-[80px] items-start justify-center overflow-hidden px-3 py-2 relative rounded-md shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0 w-full">
                    <div className="flex flex-1 items-center min-w-0">
                      <p className="font-normal text-muted-foreground text-base leading-6 whitespace-nowrap shrink-0">Type your message here.</p>
                    </div>
                    <div className="absolute left-[715px] size-[7px] top-[70px]">
                      <div className="absolute inset-[-10.1%_0_0_-10.1%]">
                        <img alt="" className="block max-w-none size-full" src="https://www.figma.com/api/mcp/asset/a64c4037-912e-4c4b-beb9-e2f0bbd91f27" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Your message textarea */}
                <div className="flex flex-col gap-3 items-start shrink-0 w-full">
                  <p className="font-medium text-foreground text-sm leading-5 whitespace-nowrap">Your message</p>
                  <div className="bg-background border border-border flex gap-[65px] h-[80px] items-start justify-center overflow-hidden px-3 py-2 relative rounded-md shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0 w-full">
                    <div className="flex flex-1 items-center min-w-0">
                      <p className="font-normal text-muted-foreground text-base leading-6 whitespace-nowrap shrink-0">Type your message here.</p>
                    </div>
                    <div className="absolute left-[715px] size-[7px] top-[70px]">
                      <div className="absolute inset-[-10.1%_0_0_-10.1%]">
                        <img alt="" className="block max-w-none size-full" src="https://www.figma.com/api/mcp/asset/a64c4037-912e-4c4b-beb9-e2f0bbd91f27" />
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              <div className="flex flex-col gap-6 items-start w-full">
                {/* Checkbox card */}
                <div className="bg-background border border-border flex gap-3 items-start p-3 rounded-lg shrink-0 w-full">
                  <div className="bg-background border border-border rounded-sm shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0 size-4" />
                  <div className="flex flex-col flex-1 gap-2 items-start min-w-0">
                    <p className="font-medium text-foreground text-sm leading-5 whitespace-nowrap">I agree to receive text messages</p>
                    <p className="flex-1 font-normal min-w-0 text-muted-foreground text-sm leading-5">
                      {`By providing your mobile phone number and checking this box, you opt in to receive SMS or MMS messages from Five Pathways Financial containing, but not limited to, scheduling, updates, and important information. Msg & data rates may apply. Msg frequency varies. You may unsubscribe at any point by texting the word 'STOP'. Reply HELP for help. Privacy Policy and Terms & Conditions.`}
                    </p>
                  </div>
                </div>

                {/* Submit button */}
                <div className="bg-primary flex flex-col h-9 items-center justify-center px-4 py-2 relative rounded-lg shadow-[0px_1px_1px_rgba(0,0,0,0.1)] shrink-0">
                  <p className="font-medium text-primary-foreground text-sm leading-5 whitespace-nowrap">Submit</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── CTA Section ────────────────────────────────────────── */}
        <section className="flex flex-col gap-10 items-center px-40 py-32 w-full">
          <div className="flex flex-col gap-6 items-center text-center">
            <div className="text-foreground w-[1200px]">
              <p className="text-[96px] leading-[96px] font-normal">A retirement roadmap</p>
              <p className="text-[96px] leading-[96px] font-normal">for everyone.</p>
            </div>
            <div className="flex flex-col h-[33px] justify-center w-[548px]">
              <p className="text-[24px] leading-[32px] font-medium text-foreground">
                Retirement is a journey. Take it with confidence.
              </p>
            </div>
          </div>
          <Button className="bg-primary text-primary-foreground h-9 px-4 rounded-lg text-sm font-medium shadow-[0px_1px_1px_rgba(0,0,0,0.1)]">
            Schedule a meeting
          </Button>
        </section>

      </main>

      {/* ── Footer ─────────────────────────────────────────────── */}
      <footer className="flex flex-col items-center px-40 py-20 w-full">
        <div className="flex gap-10 h-[690px] items-start w-full">

          {/* Col 1: Brand + links + copyright */}
          <div className="flex flex-col flex-[1_0_0] h-full items-start justify-between min-w-px">
            <div className="flex flex-col gap-6 items-start w-full">
              <div className="flex flex-col font-medium justify-center leading-[0] text-[24px] text-foreground whitespace-nowrap">
                <p className="leading-[32px] mb-0">Get directions on the</p>
                <p className="leading-[32px]">road to retirement.</p>
              </div>
              {["My guide", "Log in", "Upload Files Securely", "Claw machine game"].map((label) => (
                <div key={label} className="bg-background border border-border flex flex-col h-9 items-start justify-center px-4 py-2 relative rounded-lg shadow-[0px_1px_1px_rgba(0,0,0,0.1)] shrink-0 w-full">
                  <div className="flex items-center justify-center">
                    <p className="font-medium text-foreground text-sm leading-5 whitespace-nowrap">{label}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-col font-normal gap-1 items-start leading-[0] text-foreground w-full">
              <div className="flex flex-col justify-center text-[14px] w-full">
                <p className="leading-[22.4px] mb-0">Copyright © 2023, Five Pathways.</p>
                <p className="leading-[22.4px]">All Rights Reserved.</p>
              </div>
              <div className="flex flex-col justify-center text-[14.2px] w-full">
                <p className="leading-[22.4px]">Terms of Use Privacy, Policy For, California Residents</p>
              </div>
            </div>
          </div>

          {/* Col 2: Planning + Products */}
          <div className="flex flex-col flex-[1_0_0] gap-10 items-start min-w-px">
            <div className="flex flex-col gap-3 items-start w-full">
              <div className="border-b border-border flex items-start pb-[14px] shrink-0 w-full">
                <div className="flex flex-col font-medium justify-center leading-[0] text-[24px] text-foreground whitespace-nowrap">
                  <p className="leading-[32px]">Planning</p>
                </div>
              </div>
              <div className="flex flex-col font-normal gap-2 items-start leading-[0] text-[18px] text-foreground w-full">
                {["Income Planning", "Tax Planning", "Investment Planning", "Healthcare/Long Term Care Planning", "Legacy/Estate Planning"].map((item) => (
                  <div key={item} className="flex flex-col justify-center shrink-0 w-full">
                    <p className="leading-[28px]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3 items-start w-full">
              <div className="border-b border-border flex items-start pb-[14px] shrink-0 w-full">
                <div className="flex flex-col font-medium justify-center leading-[0] text-[24px] text-foreground whitespace-nowrap">
                  <p className="leading-[32px]">Products</p>
                </div>
              </div>
              <div className="flex flex-col font-normal gap-2 items-start leading-[0] text-[18px] text-foreground w-full">
                {["Income Planning", "Legacy Planning", "Long Term Care"].map((item) => (
                  <div key={item} className="flex flex-col justify-center shrink-0 w-full">
                    <p className="leading-[28px]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Col 3: Virtual Office + About */}
          <div className="flex flex-col flex-[1_0_0] gap-10 items-start min-w-px">
            <div className="flex flex-col gap-3 items-start w-full">
              <div className="border-b border-border flex items-start pb-[14px] shrink-0 w-full">
                <div className="flex flex-col font-medium justify-center leading-[0] text-[24px] text-foreground whitespace-nowrap">
                  <p className="leading-[32px]">Virtual Office</p>
                </div>
              </div>
              <div className="flex flex-col font-normal justify-center leading-[0] text-[18px] text-foreground w-full">
                <p className="leading-[28px]">Front Desk</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 items-start w-full">
              <div className="border-b border-border flex items-start pb-[14px] shrink-0 w-full">
                <div className="flex flex-col font-medium justify-center leading-[0] text-[24px] text-foreground whitespace-nowrap">
                  <p className="leading-[32px]">About</p>
                </div>
              </div>
              <div className="flex flex-col font-normal gap-2 items-start leading-[0] text-[18px] text-foreground w-full">
                {["About Five Pathways", "Meet Your Team", "Testimonials", "FAQs", "Contact", "Meet Angie"].map((item) => (
                  <div key={item} className="flex flex-col justify-center shrink-0 w-full">
                    <p className="leading-[28px]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Col 4: Contact + Social */}
          <div className="flex flex-col flex-[1_0_0] gap-10 items-start min-w-px">
            <div className="flex flex-col gap-3 items-start w-full">
              <div className="border-b border-border flex items-start pb-[14px] shrink-0 w-full">
                <div className="flex flex-col font-medium justify-center leading-[0] text-[24px] text-foreground whitespace-nowrap">
                  <p className="leading-[32px]">Contact</p>
                </div>
              </div>
              <div className="flex flex-col font-normal items-start leading-[0] text-[18px] text-foreground w-full">
                <div className="flex flex-col justify-center shrink-0 w-full">
                  <p className="leading-[28px]">Email: service@fivepathways.com</p>
                </div>
                <div className="flex flex-col justify-center shrink-0 w-full">
                  <p className="leading-[28px]">Phone: (480) 933-8300</p>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-3 items-start shrink-0 w-full">
              <div className="bg-background border border-border flex gap-1.5 h-8 items-center px-3 relative rounded-lg shadow-[0px_1px_1px_rgba(0,0,0,0.1)] shrink-0 w-full">
                <div className="overflow-clip relative shrink-0 size-4">
                  <div className="absolute inset-[8.33%_8.33%_12.5%_8.33%]">
                    <div className="absolute inset-[-3.95%_-3.75%]">
                      <img alt="" className="block max-w-none size-full" src={imgLinkedin} />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <p className="font-medium text-foreground text-sm leading-5 whitespace-nowrap">Linkedin</p>
                </div>
              </div>
              <div className="bg-background border border-border flex gap-1.5 h-8 items-center px-3 relative rounded-lg shadow-[0px_1px_1px_rgba(0,0,0,0.1)] shrink-0 w-full">
                <div className="overflow-clip relative shrink-0 size-4">
                  <div className="absolute bottom-[8.33%] left-[29.17%] right-1/4 top-[8.33%]">
                    <div className="absolute inset-[-3.75%_-6.82%]">
                      <img alt="" className="block max-w-none size-full" src={imgFacebook} />
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-center">
                  <p className="font-medium text-foreground text-sm leading-5 whitespace-nowrap">Linkedin</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </footer>
    </div>
  )
}
