import { useState, type ReactNode } from "react";
import { format } from "date-fns";
import { toast } from "sonner";

/* ── Custom design-system ── */
import { Card, Hero, Navigation, SectionDivider, Typography, LamboBadge, LamboButton, ProgressBar } from "../index";
/* ── shadcn components ── */
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Calendar } from "../components/ui/calendar";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../components/ui/carousel";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "../components/ui/hover-card";
import { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "../components/ui/pagination";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";
import { Progress } from "../components/ui/progress";
import { RadioGroup, RadioGroupItem } from "../components/ui/radio-group";
import { ScrollArea } from "../components/ui/scroll-area";
import { Label } from "../components/ui/label";
import { Skeleton } from "../components/ui/skeleton";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Toaster } from "../components/ui/sonner";
import { TooltipProvider } from "../components/ui/tooltip";
/* ── Custom (no shadcn equivalent) ── */
import { ButtonGroup } from "../components/ui/button-group";
import { Field } from "../components/ui/field";
import { Spinner } from "../components/ui/spinner";
import { cn } from "../lib/cn";

function BullLogo() {
  return (
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" aria-label="JM Fitness">
      <polygon points="18,2 34,10 34,26 18,34 2,26 2,10" fill="#FFC000" />
      <text x="18" y="23" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="sans-serif" fill="#000" letterSpacing="0.5">JM</text>
    </svg>
  );
}

function Section({ id, title, children, dark = false }: { id?: string; title: string; children: ReactNode; dark?: boolean }) {
  return (
    <section id={id} className={cn("py-20 px-8 md:px-16", dark ? "bg-dark-iron" : "bg-absolute-black")}>
      <div className="max-w-[1440px] mx-auto">
        <div className="flex items-end gap-6 mb-14 pb-6 border-b border-charcoal">
          <Typography variant="section-title">{title}</Typography>
        </div>
        {children}
      </div>
    </section>
  );
}

const tableData = [
  { model: "Huracán EVO", engine: "V10", hp: 640, rpm: "8,000", year: 2024 },
  { model: "Urus Performante", engine: "V8 TT", hp: 666, rpm: "6,000", year: 2023 },
  { model: "Revuelto", engine: "V12 Hybrid", hp: 1001, rpm: "9,500", year: 2025 },
  { model: "Temerario", engine: "V8 HEV", hp: 920, rpm: "9,000", year: 2025 },
  { model: "Huracán Sterrato", engine: "V10", hp: 610, rpm: "8,000", year: 2023 },
];

export function DemoPage() {
  const [progress, setProgress] = useState(40);
  const [isPaused, setIsPaused] = useState(false);
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [radioValue, setRadioValue] = useState("master");

  return (
    <TooltipProvider>
      <div className="bg-absolute-black font-lambo">
        <Toaster theme="dark" position="top-right" />

        {/* ── NAV ── */}
        <Navigation logo={<BullLogo />} onMenuClick={() => {}} onSearchClick={() => {}} onBookmarkClick={() => {}} />

        {/* ── HERO ── */}
        <Hero
          title="DESIGN SYSTEM"
          eyebrow="JM FITNESS"
          subtitle="shadcn/ui + custom Lamborghini-inspired components. Sharp, dark, and uncompromising."
          primaryCta={{ label: "Explore Components", onClick: () => document.getElementById("shadcn")?.scrollIntoView({ behavior: "smooth" }) }}
          secondaryCta={{ label: "View Source" }}
          showProgress progressValue={progress} isPaused={isPaused} onPauseToggle={() => setIsPaused(p => !p)}
        />

        {/* ── SHADCN BADGE ── */}
        <Section id="shadcn" title="BADGE (SHADCN)">
          <div className="flex flex-wrap gap-4">
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge variant="outline">Outline</Badge>
          </div>
          <div className="mt-8">
            <Typography variant="label" className="text-ash block mb-4">LAMBO BADGE (custom)</Typography>
            <div className="flex flex-wrap gap-4">
              {["New Arrival", "Limited Edition", "Sold Out", "Motorsport", "2025 Collection"].map(l => <LamboBadge key={l}>{l}</LamboBadge>)}
            </div>
          </div>
        </Section>

        <SectionDivider />

        {/* ── SHADCN BUTTON ── */}
        <Section id="shadcn-button" title="BUTTON (SHADCN)" dark>
          <div className="flex flex-col gap-10">
            <div>
              <Typography variant="label" className="text-ash block mb-4">VARIANTS</Typography>
              <div className="flex flex-wrap gap-4 items-center">
                <Button>Default</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="destructive">Destructive</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="link">Link</Button>
              </div>
            </div>
            <div>
              <Typography variant="label" className="text-ash block mb-4">CUSTOM LAMBO VARIANTS</Typography>
              <div className="flex flex-wrap gap-4 items-center">
                <LamboButton variant="gold">Discover More</LamboButton>
                <LamboButton variant="ghost">Watch Video</LamboButton>
                <LamboButton variant="white">Configuration</LamboButton>
                <LamboButton variant="gray">Secondary</LamboButton>
              </div>
            </div>
          </div>
        </Section>

        <SectionDivider />

        {/* ── BUTTON GROUP ── */}
        <Section id="button-group" title="BUTTON GROUP">
          <div className="flex flex-col gap-8">
            <div>
              <Typography variant="label" className="text-ash block mb-4">HORIZONTAL</Typography>
              <ButtonGroup>
                <Button variant="outline">Left</Button>
                <Button variant="outline">Center</Button>
                <Button variant="outline">Right</Button>
              </ButtonGroup>
            </div>
            <div>
              <Typography variant="label" className="text-ash block mb-4">VERTICAL</Typography>
              <ButtonGroup orientation="vertical" className="w-40">
                <Button variant="outline">Top</Button>
                <Button variant="outline">Middle</Button>
                <Button variant="outline">Bottom</Button>
              </ButtonGroup>
            </div>
          </div>
        </Section>

        <SectionDivider />

        {/* ── SPINNER ── */}
        <Section id="spinner" title="SPINNER" dark>
          <div className="flex items-end gap-10">
            <div className="flex flex-col items-center gap-3">
              <Spinner size="sm" />
              <Typography variant="micro" className="text-ash">SM</Typography>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Spinner size="md" />
              <Typography variant="micro" className="text-ash">MD</Typography>
            </div>
            <div className="flex flex-col items-center gap-3">
              <Spinner size="lg" />
              <Typography variant="micro" className="text-ash">LG</Typography>
            </div>
          </div>
        </Section>

        <SectionDivider />

        {/* ── FIELD ── */}
        <Section id="field" title="FIELD">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl">
            <Field label="Name" placeholder="Enter your name" />
            <Field label="Email" type="email" placeholder="you@domain.com" description="We'll never share your email." />
            <Field label="CPF" placeholder="000.000.000-00" error="CPF inválido." />
          </div>
        </Section>

        <SectionDivider />

        {/* ── SCROLL AREA ── */}
        <Section id="scroll-area" title="SCROLL AREA" dark>
          <ScrollArea className="h-48 w-64 border border-charcoal bg-dark-iron p-4">
            {Array.from({ length: 20 }, (_, i) => (
              <p key={i} className="text-white text-sm py-1 border-b border-charcoal last:border-0">
                Huracán EVO — Line {i + 1}
              </p>
            ))}
          </ScrollArea>
        </Section>

        <SectionDivider />

        {/* ── PROGRESS ── */}
        <Section id="progress-shadcn" title="PROGRESS (SHADCN)">
          <div className="flex flex-col gap-6 max-w-lg">
            {[10, 33, 66, 100].map(v => (
              <div key={v} className="flex items-center gap-4">
                <Typography variant="micro" className="text-steel w-8 shrink-0">{v}%</Typography>
                <Progress value={v} className="flex-1" />
              </div>
            ))}
            <div className="flex gap-3 mt-4">
              <LamboButton size="sm" variant="ghost" onClick={() => setProgress(p => Math.max(0, p - 10))}>− 10%</LamboButton>
              <LamboButton size="sm" variant="gold" onClick={() => setProgress(p => Math.min(100, p + 10))}>+ 10%</LamboButton>
            </div>
            <Progress value={progress} />
          </div>
        </Section>

        <SectionDivider />

        {/* ── HOVER CARD ── */}
        <Section id="hover-card" title="HOVER CARD" dark>
          <HoverCard>
            <HoverCardTrigger asChild>
              <Button variant="link">@lamborghini</Button>
            </HoverCardTrigger>
            <HoverCardContent className="w-72 bg-charcoal border-charcoal">
              <div className="flex flex-col gap-2">
                <Typography variant="feature">Automobili Lamborghini</Typography>
                <Typography variant="body" className="text-ash">Crafting extraordinary super sports cars since 1963. Sant'Agata Bolognese, Italy.</Typography>
                <Typography variant="micro" className="text-steel mt-2">Founded 1963 · Sant'Agata Bolognese</Typography>
              </div>
            </HoverCardContent>
          </HoverCard>
        </Section>

        <SectionDivider />

        {/* ── DATE PICKER ── */}
        <Section id="date-picker" title="DATE PICKER">
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="w-60 justify-start gap-2">
                {date ? format(date, "dd/MM/yyyy") : <span className="text-muted-foreground">Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0 bg-charcoal border-charcoal" align="start">
              <Calendar mode="single" selected={date} onSelect={setDate} />
            </PopoverContent>
          </Popover>
        </Section>

        <SectionDivider />

        {/* ── RADIO GROUP ── */}
        <Section id="radio-group" title="RADIO GROUP" dark>
          <RadioGroup value={radioValue} onValueChange={setRadioValue} className="flex flex-col gap-4">
            {[
              { value: "free", label: "Free Plan", description: "Dashboard only" },
              { value: "guest", label: "Guest Plan", description: "Event enrollment" },
              { value: "master", label: "Master Plan", description: "Full access — checkin, metrics, evolution" },
            ].map(({ value, label, description }) => (
              <div key={value} className="flex items-center gap-3">
                <RadioGroupItem value={value} id={`radio-${value}`} />
                <Label htmlFor={`radio-${value}`} className="flex flex-col cursor-pointer">
                  <span className="text-white">{label}</span>
                  <span className="text-ash text-xs">{description}</span>
                </Label>
              </div>
            ))}
          </RadioGroup>
        </Section>

        <SectionDivider />

        {/* ── CAROUSEL ── */}
        <Section id="carousel" title="CAROUSEL">
          <Carousel className="w-full max-w-xl">
            <CarouselContent>
              {["HURACÁN EVO", "URUS PERFORMANTE", "REVUELTO", "TEMERARIO", "STERRATO"].map(model => (
                <CarouselItem key={model}>
                  <div className="h-48 bg-charcoal flex items-center justify-center border border-charcoal">
                    <Typography variant="feature">{model}</Typography>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </Section>

        <SectionDivider />

        {/* ── TABS ── */}
        <Section id="tabs" title="TABS" dark>
          <Tabs defaultValue="overview" className="max-w-xl">
            <TabsList className="bg-charcoal">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="specs">Specs</TabsTrigger>
              <TabsTrigger value="media">Media</TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="mt-6">
              <Typography variant="body" className="text-ash">The Huracán EVO elevates the Lamborghini driving experience with an enhanced Lamborghini Dinamica Veicolo Integrata (LDVI) system.</Typography>
            </TabsContent>
            <TabsContent value="specs" className="mt-6">
              <Typography variant="body" className="text-ash">V10 · 5.2L Naturally Aspirated · 640 HP @ 8,000 RPM · 0–100 km/h in 2.9s · Top Speed 325 km/h</Typography>
            </TabsContent>
            <TabsContent value="media" className="mt-6">
              <div className="bg-charcoal h-32 flex items-center justify-center border border-charcoal">
                <Typography variant="label" className="text-ash">Media Gallery Placeholder</Typography>
              </div>
            </TabsContent>
          </Tabs>
        </Section>

        <SectionDivider />

        {/* ── TABLE ── */}
        <Section id="table" title="TABLE">
          <div className="border border-charcoal">
            <Table>
              <TableHeader>
                <TableRow className="border-charcoal hover:bg-charcoal">
                  <TableHead className="text-white uppercase">Model</TableHead>
                  <TableHead className="text-white uppercase">Engine</TableHead>
                  <TableHead className="text-white uppercase text-right">HP</TableHead>
                  <TableHead className="text-white uppercase text-right">Max RPM</TableHead>
                  <TableHead className="text-white uppercase text-right">Year</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tableData.map(row => (
                  <TableRow key={row.model} className="border-charcoal hover:bg-charcoal">
                    <TableCell className="font-medium text-white uppercase">{row.model}</TableCell>
                    <TableCell className="text-ash">{row.engine}</TableCell>
                    <TableCell className="text-lamborghini-gold text-right font-mono">{row.hp}</TableCell>
                    <TableCell className="text-ash text-right font-mono">{row.rpm}</TableCell>
                    <TableCell className="text-ash text-right">{row.year}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </Section>

        <SectionDivider />

        {/* ── PAGINATION ── */}
        <Section id="pagination" title="PAGINATION" dark>
          <Pagination>
            <PaginationContent>
              <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
              <PaginationItem><PaginationLink href="#">1</PaginationLink></PaginationItem>
              <PaginationItem><PaginationLink href="#" isActive>2</PaginationLink></PaginationItem>
              <PaginationItem><PaginationLink href="#">3</PaginationLink></PaginationItem>
              <PaginationItem><PaginationEllipsis /></PaginationItem>
              <PaginationItem><PaginationLink href="#">8</PaginationLink></PaginationItem>
              <PaginationItem><PaginationNext href="#" /></PaginationItem>
            </PaginationContent>
          </Pagination>
        </Section>

        <SectionDivider />

        {/* ── SONNER ── */}
        <Section id="sonner" title="SONNER (TOAST)">
          <div className="flex flex-wrap gap-4">
            <LamboButton variant="gold" onClick={() => toast("Checkin realizado!", { description: "13/06/2025 às 07:42" })}>Success Toast</LamboButton>
            <LamboButton variant="ghost" onClick={() => toast.error("Plano expirado", { description: "Renove seu plano para continuar." })}>Error Toast</LamboButton>
            <LamboButton variant="white" onClick={() => toast.loading("Processando pagamento...")}>Loading Toast</LamboButton>
          </div>
        </Section>

        <SectionDivider />

        {/* ── SKELETON ── */}
        <Section id="skeleton" title="SKELETON" dark>
          <div className="flex flex-col gap-4 max-w-sm">
            <div className="flex items-center gap-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="flex flex-col gap-2 flex-1">
                <Skeleton className="h-3 w-3/4" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-4/5" />
          </div>
        </Section>

        <SectionDivider />

        {/* ── PROGRESS BAR (custom) ── */}
        <Section id="progress-bar-custom" title="PROGRESS BAR (CUSTOM)">
          <div className="flex flex-col gap-4 max-w-lg">
            {[0, 25, 50, 75, 100].map(v => (
              <div key={v} className="flex items-center gap-4">
                <Typography variant="micro" className="text-steel w-8 shrink-0">{v}%</Typography>
                <ProgressBar value={v} className="flex-1" />
              </div>
            ))}
          </div>
        </Section>

        <SectionDivider />

        {/* ── CARDS ── */}
        <Section id="cards" title="CARDS" dark>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card eyebrow="New Model" title="HURACÁN STERRATO" body="The first off-road super sports car. V10 power meets all-terrain capability." href="#" />
            <Card eyebrow="Motorsport" title="SQUADRA CORSE" body="Factory racing team. A legacy of victories built on passion and precision." href="#" readMoreLabel="Discover More" />
            <Card eyebrow="Limited Edition" title="STO FINAL EDITION" body="640 naturally aspirated horses. One last chance to own a legend." href="#" />
          </div>
        </Section>

        {/* ── FOOTER ── */}
        <footer className="bg-dark-iron py-14 px-8 md:px-16">
          <div className="max-w-[1440px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <BullLogo />
            <div className="flex flex-col gap-1">
              <Typography variant="label">@jm-fitness/ui</Typography>
              <Typography variant="micro" className="text-steel">Tailwind v4 · React 19 · shadcn/ui · TypeScript 6</Typography>
            </div>
            <Typography variant="micro" className="text-steel">LAMBORGHINI-INSPIRED DESIGN SYSTEM</Typography>
          </div>
        </footer>
      </div>
    </TooltipProvider>
  );
}
