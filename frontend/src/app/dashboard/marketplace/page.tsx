"use client";

import Link from "next/link";
import { useMemo } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Archive,
  ArrowLeft,
  BrainCircuit,
  Camera,
  Cpu,
  HardDrive,
  Plug,
  Server,
  ShoppingCart,
  Sparkles,
  Workflow,
} from "lucide-react";
import { useMarketplace } from "@/hooks/use-dashboard-data";
import { MarketplacePack } from "@/types";

type CatalogItem = {
  id: string;
  name: string;
  description: string;
  tags: string[];
};

const softwareAddons: CatalogItem[] = [
  {
    id: "soft-bridge-db",
    name: "Bridge Database Server",
    description:
      "Deploy a resilient bridge database service for edge-to-cloud synchronization.",
    tags: ["Data Bridge", "Replication", "High Availability"],
  },
  {
    id: "soft-rekognition",
    name: "Amazon Rekognition Connector",
    description:
      "Connect camera streams and events into Amazon Rekognition workflows.",
    tags: ["AWS", "Computer Vision", "Managed AI"],
  },
  {
    id: "soft-glacier",
    name: "AWS Glacier Backup",
    description:
      "Automate low-cost cold storage backups for historical telemetry and media.",
    tags: ["Archival", "Compliance", "Disaster Recovery"],
  },
  {
    id: "soft-aggregator",
    name: "Third-Party Data Aggregator",
    description:
      "Ingest and normalize external agritech feeds into your analytics pipeline.",
    tags: ["Integrations", "Data Fusion", "API Connectors"],
  },
  {
    id: "soft-correlator",
    name: "Timely Dataset Correlator",
    description:
      "Schedule periodic correlation runs across sensor, camera, and operations datasets.",
    tags: ["Scheduler", "Correlation", "Insights"],
  },
];

const hardwareAddons: CatalogItem[] = [
  {
    id: "hard-camera-node",
    name: "Camera Node Setup",
    description:
      "Provision edge camera nodes with secure streaming and remote diagnostics.",
    tags: ["Edge", "Vision", "Remote Ops"],
  },
  {
    id: "hard-gateway-mesh",
    name: "LoRa Mesh + NRF Bridge",
    description:
      "Extend low-bandwidth coverage with compressed chunk transport over hybrid gateways.",
    tags: ["LoRa Mesh", "NRF", "Gateway"],
  },
  {
    id: "hard-kiosk",
    name: "Kiosk Setup & Customization",
    description:
      "Configure operator kiosk flows, local controls, and role-specific dashboards.",
    tags: ["UI", "Operator Tools", "On-site"],
  },
  {
    id: "hard-bridge-pack",
    name: "Bridge Expansion Pack",
    description:
      "Add and configure RS485, LoRa, and Zigbee third-party bridge modules.",
    tags: ["RS485", "LoRa", "Zigbee"],
  },
];

const cvModelPrograms: CatalogItem[] = [
  {
    id: "cv-agri-suite",
    name: "Agriculture Analysis Suite",
    description:
      "Run multiple crop-health CV models with configurable schedules per zone and season.",
    tags: ["Scheduled Runs", "Crop Health", "Yield Signals"],
  },
  {
    id: "cv-multimodel",
    name: "Multimodel CV Orchestrator",
    description:
      "Use Gemini, Gemma, OpenAI, and AWS Bedrock models as a unified multimodal CV pipeline.",
    tags: ["Gemini", "Gemma", "OpenAI", "Bedrock"],
  },
];

const decisionPrograms: CatalogItem[] = [
  {
    id: "decision-predictive",
    name: "Predictive Analysis Engine",
    description:
      "Blend forecasting models for proactive control decisions and early risk mitigation.",
    tags: ["Forecasting", "Risk Scoring", "Policy Suggestions"],
  },
  {
    id: "decision-pattern",
    name: "Pattern Detection Engine",
    description:
      "Detect recurring operational and environmental patterns to trigger adaptive playbooks.",
    tags: ["Pattern Detection", "Adaptive Rules", "Automation"],
  },
];

function isPluginCategory(category?: string | null): boolean {
  const normalized = (category ?? "").toLowerCase();
  return (
    normalized.includes("plugin") ||
    normalized.includes("extension") ||
    normalized.includes("integration")
  );
}

function CatalogSection({
  title,
  description,
  icon,
  items,
  ctaLabel,
  badgeClassName,
  track,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  items: CatalogItem[];
  ctaLabel: string;
  badgeClassName: string;
  track: "software" | "hardware" | "cv" | "decision";
}) {
  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        {icon}
        <div>
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
          <p className="text-sm text-muted-foreground">{description}</p>
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <Card
            key={item.id}
            className="rounded-xl border-gray-200/80 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <CardHeader>
              <CardTitle className="text-lg">{item.name}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className={badgeClassName}>
                    {tag}
                  </Badge>
                ))}
              </div>
              <Button asChild className="w-full" variant="outline">
                <Link
                  href={`/dashboard/marketplace/setup?${new URLSearchParams({ track, item: item.id }).toString()}`}
                >
                  {ctaLabel}
                </Link>
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default function MarketplacePage() {
  const { data, isLoading } = useMarketplace();
  const packs: MarketplacePack[] = data ?? [];

  const { plugins } = useMemo(() => {
    const plugin = packs.filter((pack) => isPluginCategory(pack?.category));
    return { plugins: plugin };
  }, [packs]);

  const hasPublishedItems = plugins.length > 0;
  const totalInstalls = packs.reduce((acc, pack) => acc + pack.installs, 0);
  const catalogCount =
    softwareAddons.length +
    hardwareAddons.length +
    cvModelPrograms.length +
    decisionPrograms.length;

  return (
    <div className="min-h-screen space-y-6 bg-linear-to-b from-slate-50 to-gray-50/80 p-6 md:p-8">
      <header className="flex flex-col gap-4 rounded-2xl border border-gray-200/70 bg-white/90 p-5 shadow-sm backdrop-blur md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="icon" className="h-10 w-10">
            <Link href="/dashboard">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              AI Marketplace
            </h1>
            <p className="text-sm text-muted-foreground mt-1">
              Browse add-ons and model programs across software, hardware, CV,
              and decision intelligence.
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded-full border border-blue-200 bg-blue-50 px-2.5 py-1 font-medium text-blue-700">
                {softwareAddons.length} software add-ons
              </span>
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-medium text-emerald-700">
                {hardwareAddons.length} hardware add-ons
              </span>
              <span className="rounded-full border border-violet-200 bg-violet-50 px-2.5 py-1 font-medium text-violet-700">
                {cvModelPrograms.length + decisionPrograms.length} model
                programs
              </span>
              <span className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 font-medium text-amber-700">
                {catalogCount} curated offers
              </span>
              <span className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1 font-medium text-gray-600">
                {totalInstalls.toLocaleString()} installs
              </span>
            </div>
          </div>
        </div>
        <Button>
          <ShoppingCart className="h-4 w-4 mr-2" /> My Installs
        </Button>
      </header>

      {isLoading && (
        <Card className="rounded-xl border-gray-200/80 bg-white shadow-sm">
          <CardContent className="py-8 text-sm text-gray-500">
            Loading marketplace items...
          </CardContent>
        </Card>
      )}

      {!isLoading && (
        <div className="space-y-8">
          <CatalogSection
            title="Software Add-ons"
            description="Backend and cloud extensions for data pipelines, archival, and integrations."
            icon={<Server className="h-5 w-5 text-indigo-600" />}
            items={softwareAddons}
            ctaLabel="Enable Add-on"
            badgeClassName="border-indigo-200 bg-indigo-50 text-indigo-700"
            track="software"
          />

          <CatalogSection
            title="Hardware Add-ons"
            description="Field deployments for camera nodes, gateways, kiosk operations, and bridge packs."
            icon={<HardDrive className="h-5 w-5 text-cyan-600" />}
            items={hardwareAddons}
            ctaLabel="Request Setup"
            badgeClassName="border-cyan-200 bg-cyan-50 text-cyan-700"
            track="hardware"
          />

          <CatalogSection
            title="Computer Vision Programs"
            description="Multi-model CV workflows for agriculture analysis, scheduling, and multimodal inference."
            icon={<Camera className="h-5 w-5 text-blue-600" />}
            items={cvModelPrograms}
            ctaLabel="Deploy CV Program"
            badgeClassName="border-blue-200 bg-blue-50 text-blue-700"
            track="cv"
          />

          <CatalogSection
            title="Decision Intelligence Programs"
            description="Multi-model decision engines for predictive analysis, pattern detection, and adaptive control."
            icon={<BrainCircuit className="h-5 w-5 text-emerald-600" />}
            items={decisionPrograms}
            ctaLabel="Deploy Decision Program"
            badgeClassName="border-emerald-200 bg-emerald-50 text-emerald-700"
            track="decision"
          />

          <section className="space-y-4">
            <div className="flex items-center gap-2">
              <Plug className="h-5 w-5 text-violet-600" />
              <h2 className="text-xl font-semibold text-gray-900">
                Published Integration Plugins
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {plugins.map((pack) => (
                <Card
                  key={pack.id}
                  className="rounded-xl border-violet-200/70 bg-linear-to-br from-violet-50/60 to-white shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                >
                  <CardHeader>
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <Badge
                        variant="outline"
                        className="bg-violet-50 text-violet-700 border-violet-200"
                      >
                        {pack.category}
                      </Badge>
                      <span className="text-xs text-gray-500">
                        ⭐ {pack.rating}
                      </span>
                    </div>
                    <CardTitle className="text-lg">{pack.name}</CardTitle>
                    <CardDescription>{pack.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-3 flex items-center justify-between text-sm text-gray-600">
                      <span>{pack.installs} installs</span>
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="h-3.5 w-3.5" /> Verified
                      </span>
                    </div>
                    <Button asChild className="w-full" variant="outline">
                      <Link
                        href={`/dashboard/marketplace/setup?${new URLSearchParams({ track: "plugin", item: pack.id }).toString()}`}
                      >
                        Install Integration
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
              {plugins.length === 0 && (
                <Card className="rounded-xl border-gray-200/80 bg-white md:col-span-2 xl:col-span-3">
                  <CardContent className="py-8 text-sm text-gray-500">
                    No plugins published yet.
                  </CardContent>
                </Card>
              )}
            </div>
          </section>

          {!hasPublishedItems && (
            <Card className="rounded-xl border-gray-200/80 bg-white shadow-sm">
              <CardContent className="py-8 text-sm text-gray-500">
                No published plugins available yet. Curated add-ons above are
                ready for onboarding.
              </CardContent>
            </Card>
          )}

          <Card className="rounded-xl border-amber-200/70 bg-linear-to-br from-amber-50/70 to-white shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Workflow className="h-5 w-5 text-amber-700" />
                Expansion Roadmap
              </CardTitle>
              <CardDescription>
                Additional marketplace offers can be added as modular packs
                under software, hardware, CV, and decision tracks.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">
                Bridge Services
              </Badge>
              <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">
                Model Orchestration
              </Badge>
              <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">
                Protocol Extensions
              </Badge>
              <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">
                Edge Hardware Kits
              </Badge>
              <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-100">
                Automated Decision Policies
              </Badge>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
