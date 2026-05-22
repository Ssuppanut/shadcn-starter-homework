"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const imgSubtract     = "/images/subtract.svg"
const imgLogo         = "/images/logo.svg"
const imgLogo1        = "/images/logo1.svg"
const imgLogo2        = "/images/logo2.svg"
const imgFigureImage  = "/images/figure-image.png"
const imgFigureHouse  = "/images/figure-house.png"
const imgImage        = "/images/image.png"
const imgImage1       = "/images/image1.png"
const imgImage2       = "/images/image2.png"
const imgFigureImage1 = "/images/figure-image1.png"
const imgFigureImage2 = "/images/figure-image2.png"
const imgWrapper      = "/images/wrapper.png"
const imgImage3       = "/images/image3.png"
const imgGrab         = "/images/grab.svg"
const imgVector1      = "/images/vector1.svg"
const imgVector2      = "/images/vector2.svg"
const imgVector3      = "/images/vector3.svg"
const imgVector4      = "/images/vector4.svg"
const imgVector5      = "/images/vector5.svg"

const navItems = [
  { label: "Home", hasChevron: true },
  { label: "Components", hasChevron: true },
  { label: "Docs", hasChevron: false },
  { label: "List", hasChevron: true },
  { label: "Simple", hasChevron: true },
  { label: "With Icon", hasChevron: true },
]

const galleryPhotos = [
  { src: imgImage,  photographer: "Ornella Binni" },
  { src: imgImage1, photographer: "Tom Byrom" },
  { src: imgImage2, photographer: "Vladimir Malyavko" },
]

export default function Page() {
  const [selectedPlan, setSelectedPlan] = useState<"income" | "legacy">("income")

  return (
    <div className="bg-background w-full">

      {/* ── Header ─────────────────────────────────────────────── */}
      <header className="bg-background flex items-center justify-between px-40 py-7 w-full">
        <div className="relative h-10 w-10 shrink-0">
          <img alt="Five Pathways" className="absolute inset-0 size-full" src={imgSubtract} />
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

      <main className="flex flex-col gap-2">

        {/* ── Hero ───────────────────────────────────────────────── */}
        <section className="relative h-[994px] w-full overflow-hidden flex flex-col items-center px-40 py-24">
          <img
            alt=""
            className="absolute inset-0 size-full object-bottom pointer-events-none"
            src={imgFigureImage}
          />
          <div className="relative flex flex-col gap-10 items-center">
            <div className="flex flex-col gap-2 items-start text-center">
              <div className="text-foreground w-[1080px]">
                <p className="text-[96px] leading-[96px] font-normal">A retirement roadmap</p>
                <p className="text-[96px] leading-[96px] font-normal">for everyone.</p>
              </div>
              <div className="text-secondary-foreground h-[33px] flex flex-col justify-center min-w-full">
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
        <section className="bg-background flex flex-col gap-[49px] items-center overflow-clip pb-20 pt-0.5 px-40 w-full">
          <p className="font-light text-[20px] leading-[28px] text-foreground text-center">
            People are talking
          </p>
          <div className="flex gap-32 items-center">
            {/* Logo 1 */}
            <div className="relative h-16 w-32 shrink-0">
              <div className="absolute h-[24px] left-[20px] top-[20px] w-[87px]">
                <img alt="" className="absolute inset-0 size-full block" src={imgLogo} />
              </div>
            </div>
            {/* Logo 2 */}
            <div className="relative h-16 w-32 shrink-0">
              <div className="absolute h-[32px] left-[50px] top-[16px] w-[29px]">
                <img alt="" className="absolute inset-0 size-full block" src={imgLogo1} />
              </div>
            </div>
            {/* Logo 3 — geometric (CSS) */}
            <div className="relative h-16 w-32 shrink-0">
              <div className="absolute bg-foreground h-[38px] left-[54px] top-[13px] w-[19px]" />
              <div className="absolute bg-foreground h-[23px] left-[35px] top-[28px] w-[10px]" />
              <div className="absolute bg-foreground left-[54px] rounded-[19px] size-[38px] top-[13px]" />
              <div className="absolute bg-foreground left-[35px] rounded-[5px] size-[10px] top-[13px]" />
            </div>
            {/* Logo 4 — geometric (CSS) */}
            <div className="relative h-16 w-32 shrink-0">
              <div className="absolute bg-foreground left-[59px] rounded-[5px] size-[10px] top-[27px]" />
              <div className="absolute bg-foreground left-[73px] rounded-[5px] size-[10px] top-[27px]" />
              <div className="absolute bg-foreground left-[73px] rounded-[5px] size-[10px] top-[13px]" />
              <div className="absolute bg-foreground left-[73px] rounded-[5px] size-[10px] top-[41px]" />
              <div className="absolute bg-foreground left-[45px] rounded-[5px] size-[10px] top-[41px]" />
            </div>
            {/* Logo 5 — geometric + asset */}
            <div className="relative h-16 w-32 shrink-0">
              <div className="absolute h-[24px] left-[51px] top-[20px] w-[63px]">
                <img alt="" className="absolute inset-0 size-full block" src={imgLogo2} />
              </div>
              <div className="absolute bg-foreground left-[27px] size-[12px] top-[20px]" />
              <div className="absolute bg-foreground left-[15px] size-[12px] top-[32px]" />
            </div>
            {/* Logo 6 — geometric (CSS) */}
            <div className="relative h-16 w-32 shrink-0">
              <div className="absolute bg-foreground left-[54px] rounded-[19px] size-[20px] top-[9px]" />
              <div className="absolute bg-foreground left-[80px] rounded-[19px] size-[20px] top-[9px]" />
              <div className="absolute bg-foreground left-[28px] rounded-[5px] size-[20px] top-[9px]" />
              <div className="absolute bg-foreground h-[46px] left-[28px] rounded-[5px] top-[9px] w-[20px]" />
              <div className="absolute bg-foreground h-[20px] left-[54px] rounded-[5px] top-[35px] w-[46px]" />
            </div>
            {/* Logo 7 — same as Logo 1 */}
            <div className="relative h-16 w-32 shrink-0">
              <div className="absolute h-[24px] left-[20px] top-[20px] w-[87px]">
                <img alt="" className="absolute inset-0 size-full block" src={imgLogo} />
              </div>
            </div>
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
                <div className="flex flex-[1_0_0] flex-col justify-center min-w-px text-foreground text-[20px]">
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
            View All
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
            {/* Article 1 — image left, text right */}
            <div className="flex gap-20 items-center w-full">
              <div className="aspect-[960/549] flex-1 min-w-0 relative">
                <img alt="" className="absolute inset-0 size-full object-cover pointer-events-none max-w-none" src={imgFigureImage1} />
              </div>
              <div className="flex flex-col gap-6 items-start shrink-0 w-[560px]">
                <p className="text-[36px] leading-[40px] font-medium text-foreground">Retirement Income Planning</p>
                <p className="text-[16px] leading-[24px] font-light text-foreground">
                  {`You've got goals. But goals cost money. Make sure you have an income that works for you in retirement. And while we're at it, why not make that income guaranteed*? We'll show you how to get the most out of your current assets, pension, and/or Social Security (whatever you might have). We'll also be along for the full ride, helping to smooth things out when the road ahead gets a little bumpy. There are no shortcuts on the path to retirement,but we do know all kinds of clever side streets.`}
                </p>
                <Button variant="outline" className="bg-background border border-border h-9 px-4 rounded-lg text-sm font-medium text-foreground shadow-[0px_1px_1px_rgba(0,0,0,0.1)]">
                  See details
                </Button>
              </div>
            </div>
            {/* Article 2 — text left, image right */}
            <div className="flex gap-20 items-center w-full">
              <div className="flex flex-col gap-6 items-start shrink-0 w-[560px]">
                <p className="text-[36px] leading-[40px] font-medium text-foreground">Retirement Income Planning</p>
                <p className="text-[16px] leading-[24px] font-light text-foreground">
                  {`You've got goals. But goals cost money. Make sure you have an income that works for you in retirement. And while we're at it, why not make that income guaranteed*? We'll show you how to get the most out of your current assets, pension, and/or Social Security (whatever you might have). We'll also be along for the full ride, helping to smooth things out when the road ahead gets a little bumpy. There are no shortcuts on the path to retirement,but we do know all kinds of clever side streets.`}
                </p>
                <Button variant="outline" className="bg-background border border-border h-9 px-4 rounded-lg text-sm font-medium text-foreground shadow-[0px_1px_1px_rgba(0,0,0,0.1)]">
                  See details
                </Button>
              </div>
              <div className="aspect-[960/549] flex-1 min-w-0 relative">
                <img alt="" className="absolute inset-0 size-full object-cover pointer-events-none max-w-none" src={imgFigureImage2} />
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
            <div className="flex flex-col h-[322.5px] items-start p-6 shrink-0 w-[560px]">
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
                  {/* Income Planning */}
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
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>

                  {/* Legacy Planning */}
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
                              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgVector1} />
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                </div>
              </div>
            </div>

            {/* Carousel */}
            <div className="flex flex-1 gap-4 items-center min-w-0 h-[323px]">
              <div className="bg-background border border-border flex items-center justify-center opacity-50 relative rounded-full shrink-0 size-8">
                <div className="overflow-hidden relative shrink-0 size-4">
                  <div className="absolute inset-[20.83%]">
                    <div className="absolute inset-[-5.36%]">
                      <img alt="" className="block max-w-none size-full" src={imgVector2} />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-1 h-full items-center min-w-0 p-1">
                <div className="border border-border shadow-[0px_1px_1.5px_rgba(0,0,0,0.1)] flex flex-1 h-full items-center justify-center min-w-0 px-0 py-6 relative rounded-xl">
                  <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-xl">
                    <div className="absolute bg-card inset-0 rounded-xl" />
                    <img alt="" className="absolute max-w-none object-cover rounded-xl size-full" src={imgWrapper} />
                  </div>
                  <div className="flex flex-1 h-full items-center justify-center min-w-0 p-6 relative">
                    <div className="flex flex-col h-10 items-center justify-center shrink-0 w-[18px]" />
                  </div>
                </div>
              </div>
              <div className="bg-background border border-border flex items-center justify-center relative rounded-full shrink-0 size-8">
                <div className="overflow-hidden relative shrink-0 size-4">
                  <div className="absolute inset-[20.83%]">
                    <div className="absolute inset-[-5.36%]">
                      <img alt="" className="block max-w-none size-full" src={imgVector3} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── FAQ / Form Section ─────────────────────────────────── */}
        <section className="flex flex-col gap-16 items-center px-40 py-24 w-full">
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
            {/* Image */}
            <div className="flex-1 h-[648px] min-w-0 relative">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage3} />
            </div>

            {/* Form */}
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
                    <Input placeholder="Enter your Phone number" className="h-9 rounded-md border-border shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] text-base w-full" />
                  </div>
                </div>

                {/* Questions textarea */}
                <div className="flex flex-col gap-3 items-start shrink-0 w-full">
                  <p className="font-medium text-foreground text-sm leading-5 whitespace-nowrap">Questions</p>
                  <div className="bg-background border border-border flex h-[80px] items-start overflow-hidden px-3 py-2 relative rounded-md shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0 w-full">
                    <div className="flex flex-1 items-center min-w-0">
                      <p className="font-normal text-muted-foreground text-base leading-6 whitespace-nowrap shrink-0">Type your message here.</p>
                    </div>
                    <div className="absolute right-[10px] size-[7px] bottom-[10px]">
                      <img alt="" className="block max-w-none size-full" src={imgGrab} />
                    </div>
                  </div>
                </div>

                {/* Your message textarea */}
                <div className="flex flex-col gap-3 items-start shrink-0 w-full">
                  <p className="font-medium text-foreground text-sm leading-5 whitespace-nowrap">Your message</p>
                  <div className="bg-background border border-border flex h-[80px] items-start overflow-hidden px-3 py-2 relative rounded-md shadow-[0px_1px_2px_0px_rgba(0,0,0,0.1)] shrink-0 w-full">
                    <div className="flex flex-1 items-center min-w-0">
                      <p className="font-normal text-muted-foreground text-base leading-6 whitespace-nowrap shrink-0">Type your message here.</p>
                    </div>
                    <div className="absolute right-[10px] size-[7px] bottom-[10px]">
                      <img alt="" className="block max-w-none size-full" src={imgGrab} />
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

                {/* Submit */}
                <Button className="bg-primary text-primary-foreground h-9 px-4 rounded-lg text-sm font-medium shadow-[0px_1px_1px_rgba(0,0,0,0.1)]">
                  Submit
                </Button>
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
      <footer className="bg-foreground flex flex-col items-center overflow-clip px-40 py-20 w-full">
        <div className="flex gap-10 h-[690px] items-start w-full">

          {/* Col 1: Brand + nav list + copyright */}
          <div className="flex flex-col flex-[1_0_0] h-full items-start justify-between min-w-px">
            <div className="flex flex-col gap-6 items-start w-full">
              <div className="flex flex-col font-medium justify-center text-[24px] text-primary-foreground whitespace-nowrap">
                <p className="leading-[32px] mb-0">Get directions on the</p>
                <p className="leading-[32px]">road to retirement.</p>
              </div>
              <div className="flex flex-col font-normal gap-2 items-start text-[18px] text-primary-foreground w-full">
                {["My guide", "Log in", "Upload Files Securely", "Claw machine game"].map((label) => (
                  <div key={label} className="flex flex-col justify-center shrink-0 w-full">
                    <p className="leading-[28px]">{label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col font-normal gap-1 items-start text-primary-foreground w-full">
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
                <p className="font-medium text-[24px] leading-[32px] text-primary-foreground whitespace-nowrap">Planning</p>
              </div>
              <div className="flex flex-col font-normal gap-2 items-start text-[18px] text-primary-foreground w-full">
                {["Income Planning", "Tax Planning", "Investment Planning", "Healthcare/Long Term Care Planning", "Legacy/Estate Planning"].map((item) => (
                  <div key={item} className="flex flex-col justify-center shrink-0 w-full">
                    <p className="leading-[28px]">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3 items-start w-full">
              <div className="border-b border-border flex items-start pb-[14px] shrink-0 w-full">
                <p className="font-medium text-[24px] leading-[32px] text-primary-foreground whitespace-nowrap">Products</p>
              </div>
              <div className="flex flex-col font-normal gap-2 items-start text-[18px] text-primary-foreground w-full">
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
                <p className="font-medium text-[24px] leading-[32px] text-primary-foreground whitespace-nowrap">Virtual Office</p>
              </div>
              <div className="flex flex-col font-normal justify-center text-[18px] text-primary-foreground w-full">
                <p className="leading-[28px]">Front Desk</p>
              </div>
            </div>
            <div className="flex flex-col gap-3 items-start w-full">
              <div className="border-b border-border flex items-start pb-[14px] shrink-0 w-full">
                <p className="font-medium text-[24px] leading-[32px] text-primary-foreground whitespace-nowrap">About</p>
              </div>
              <div className="flex flex-col font-normal gap-2 items-start text-[18px] text-primary-foreground w-full">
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
                <p className="font-medium text-[24px] leading-[32px] text-primary-foreground whitespace-nowrap">Contact</p>
              </div>
              <div className="flex flex-col font-normal text-[18px] text-primary-foreground w-full">
                <p className="leading-[28px]">Email: service@fivepathways.com</p>
                <p className="leading-[28px]">Phone: (480) 933-8300</p>
              </div>
            </div>
            {/* Social icon buttons */}
            <div className="flex gap-3 items-start w-full">
              <div className="bg-secondary flex flex-col items-center justify-center rounded-lg shrink-0 size-8">
                <div className="relative shrink-0 size-4">
                  <div className="absolute inset-[8.33%]">
                    <img alt="LinkedIn" className="absolute block inset-0 max-w-none size-full" src={imgVector4} />
                  </div>
                </div>
              </div>
              <div className="bg-secondary flex flex-col items-center justify-center rounded-lg shrink-0 size-8">
                <div className="relative shrink-0 size-4">
                  <div className="absolute bottom-[8.33%] left-1/4 right-[20.83%] top-[8.33%]">
                    <img alt="Facebook" className="absolute block inset-0 max-w-none size-full" src={imgVector5} />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </footer>
    </div>
  )
}
