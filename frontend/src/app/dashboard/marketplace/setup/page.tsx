"use client";

import Link from "next/link";
import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, KeyRound, Settings2, ShieldCheck } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

type Track = "software" | "hardware" | "cv" | "decision" | "plugin";

type CredentialField = {
  key: string;
  label: string;
  placeholder: string;
  required?: boolean;
  secret?: boolean;
};

type SetupProfile = {
  id: string;
  track: Track;
  name: string;
  description: string;
  credentials: CredentialField[];
};

function isTrack(value: string | null): value is Track {
  return (
    value === "software" ||
    value === "hardware" ||
    value === "cv" ||
    value === "decision" ||
    value === "plugin"
  );
}

const setupProfiles: SetupProfile[] = [
  {
    id: "soft-bridge-db",
    track: "software",
    name: "Bridge Database Server",
    description:
      "Configure bridge database replication credentials and service endpoint.",
    credentials: [
      {
        key: "dbConnectionString",
        label: "Bridge DB Connection String",
        placeholder: "postgresql://user:password@host:5432/bridge_db",
        required: true,
      },
      {
        key: "bridgeApiKey",
        label: "Bridge Service API Key",
        placeholder: "bridge_live_xxx",
        required: true,
        secret: true,
      },
    ],
  },
  {
    id: "soft-rekognition",
    track: "software",
    name: "Amazon Rekognition Connector",
    description: "Connect AWS Rekognition by adding IAM and API credentials.",
    credentials: [
      {
        key: "awsAccessKeyId",
        label: "AWS Access Key ID",
        placeholder: "AKIA...",
        required: true,
      },
      {
        key: "awsSecretAccessKey",
        label: "AWS Secret Access Key",
        placeholder: "••••••••••",
        required: true,
        secret: true,
      },
      {
        key: "awsRegion",
        label: "AWS Region",
        placeholder: "us-east-1",
        required: true,
      },
    ],
  },
  {
    id: "soft-glacier",
    track: "software",
    name: "AWS Glacier Backup",
    description: "Register archival credentials and destination vault details.",
    credentials: [
      {
        key: "awsAccessKeyId",
        label: "AWS Access Key ID",
        placeholder: "AKIA...",
        required: true,
      },
      {
        key: "awsSecretAccessKey",
        label: "AWS Secret Access Key",
        placeholder: "••••••••••",
        required: true,
        secret: true,
      },
      {
        key: "glacierVaultName",
        label: "Glacier Vault Name",
        placeholder: "farm-telemetry-archive",
        required: true,
      },
    ],
  },
  {
    id: "soft-aggregator",
    track: "software",
    name: "Third-Party Data Aggregator",
    description: "Add third-party aggregator endpoint and API credentials.",
    credentials: [
      {
        key: "aggregatorBaseUrl",
        label: "Aggregator Base URL",
        placeholder: "https://api.vendor.com/v1",
        required: true,
      },
      {
        key: "aggregatorApiKey",
        label: "Aggregator API Key",
        placeholder: "vendor_key_xxx",
        required: true,
        secret: true,
      },
    ],
  },
  {
    id: "soft-correlator",
    track: "software",
    name: "Timely Dataset Correlator",
    description: "Set scheduler authentication and dataset service key.",
    credentials: [
      {
        key: "schedulerToken",
        label: "Scheduler Token",
        placeholder: "sched_xxx",
        required: true,
        secret: true,
      },
      {
        key: "datasetApiKey",
        label: "Dataset API Key",
        placeholder: "dataset_xxx",
        required: true,
        secret: true,
      },
    ],
  },
  {
    id: "hard-camera-node",
    track: "hardware",
    name: "Camera Node Setup",
    description: "Register edge camera nodes and secure stream credentials.",
    credentials: [
      {
        key: "cameraNodeToken",
        label: "Camera Node Token",
        placeholder: "node_xxx",
        required: true,
        secret: true,
      },
      {
        key: "streamIngestUrl",
        label: "Stream Ingest URL",
        placeholder: "rtsp://gateway.local:8554/ingest",
        required: true,
      },
    ],
  },
  {
    id: "hard-gateway-mesh",
    track: "hardware",
    name: "LoRa Mesh + NRF Bridge",
    description:
      "Set bridge credentials for LoRa mesh and NRF chunk transport.",
    credentials: [
      {
        key: "meshNetworkKey",
        label: "Mesh Network Key",
        placeholder: "mesh_xxx",
        required: true,
        secret: true,
      },
      {
        key: "bridgeAuthKey",
        label: "Bridge Auth Key",
        placeholder: "bridge_auth_xxx",
        required: true,
        secret: true,
      },
    ],
  },
  {
    id: "hard-kiosk",
    track: "hardware",
    name: "Kiosk Setup & Customization",
    description:
      "Configure kiosk enrollment credentials and operator access token.",
    credentials: [
      {
        key: "kioskEnrollmentCode",
        label: "Kiosk Enrollment Code",
        placeholder: "KIOSK-XXXX",
        required: true,
      },
      {
        key: "kioskAdminToken",
        label: "Kiosk Admin Token",
        placeholder: "kiosk_admin_xxx",
        required: true,
        secret: true,
      },
    ],
  },
  {
    id: "hard-bridge-pack",
    track: "hardware",
    name: "Bridge Expansion Pack",
    description: "Add credential keys for RS485, LoRa, and Zigbee adapters.",
    credentials: [
      {
        key: "rs485BridgeKey",
        label: "RS485 Bridge Key",
        placeholder: "rs485_xxx",
        required: true,
        secret: true,
      },
      {
        key: "zigbeeCoordinatorKey",
        label: "Zigbee Coordinator Key",
        placeholder: "zigbee_xxx",
        required: true,
        secret: true,
      },
    ],
  },
  {
    id: "cv-agri-suite",
    track: "cv",
    name: "Agriculture Analysis Suite",
    description:
      "Set CV scheduler and dataset service credentials for recurring runs.",
    credentials: [
      {
        key: "cvSchedulerToken",
        label: "CV Scheduler Token",
        placeholder: "cv_sched_xxx",
        required: true,
        secret: true,
      },
      {
        key: "datasetServiceKey",
        label: "Dataset Service Key",
        placeholder: "dataset_service_xxx",
        required: true,
        secret: true,
      },
    ],
  },
  {
    id: "cv-multimodel",
    track: "cv",
    name: "Multimodel CV Orchestrator",
    description:
      "Provide provider keys for multimodel CV routing across Gemini, OpenAI, and Bedrock.",
    credentials: [
      {
        key: "geminiApiKey",
        label: "Gemini API Key",
        placeholder: "AIza...",
        required: true,
        secret: true,
      },
      {
        key: "openAiApiKey",
        label: "OpenAI API Key",
        placeholder: "sk-...",
        required: true,
        secret: true,
      },
      {
        key: "awsBedrockAccessKey",
        label: "AWS Bedrock Access Key",
        placeholder: "AKIA...",
        required: true,
      },
      {
        key: "awsBedrockSecret",
        label: "AWS Bedrock Secret Key",
        placeholder: "••••••••••",
        required: true,
        secret: true,
      },
    ],
  },
  {
    id: "decision-predictive",
    track: "decision",
    name: "Predictive Analysis Engine",
    description:
      "Configure model runtime credentials and analytics endpoint keys.",
    credentials: [
      {
        key: "analyticsApiKey",
        label: "Analytics API Key",
        placeholder: "analytics_xxx",
        required: true,
        secret: true,
      },
      {
        key: "modelRuntimeToken",
        label: "Model Runtime Token",
        placeholder: "runtime_xxx",
        required: true,
        secret: true,
      },
    ],
  },
  {
    id: "decision-pattern",
    track: "decision",
    name: "Pattern Detection Engine",
    description: "Provide event stream and rule-assistant credentials.",
    credentials: [
      {
        key: "eventStreamApiKey",
        label: "Event Stream API Key",
        placeholder: "events_xxx",
        required: true,
        secret: true,
      },
      {
        key: "ruleAssistantToken",
        label: "Rule Assistant Token",
        placeholder: "rules_xxx",
        required: true,
        secret: true,
      },
    ],
  },
  {
    id: "pack-007",
    track: "plugin",
    name: "MQTT Device Bridge",
    description: "Connect MQTT bridge endpoints and credentials.",
    credentials: [
      {
        key: "mqttBrokerUrl",
        label: "MQTT Broker URL",
        placeholder: "mqtts://broker.example.com:8883",
        required: true,
      },
      {
        key: "mqttApiKey",
        label: "MQTT API Key",
        placeholder: "mqtt_xxx",
        required: true,
        secret: true,
      },
    ],
  },
  {
    id: "pack-008",
    track: "plugin",
    name: "ERP Yield Sync",
    description: "Set ERP endpoint keys for yield and quality synchronization.",
    credentials: [
      {
        key: "erpBaseUrl",
        label: "ERP API Base URL",
        placeholder: "https://erp.example.com/api",
        required: true,
      },
      {
        key: "erpApiKey",
        label: "ERP API Key",
        placeholder: "erp_xxx",
        required: true,
        secret: true,
      },
    ],
  },
];

const trackLabel: Record<Track, string> = {
  software: "Software Add-on",
  hardware: "Hardware Add-on",
  cv: "CV Program",
  decision: "Decision Program",
  plugin: "Integration Plugin",
};

export default function MarketplaceSetupPage() {
  return (
    <Suspense
      fallback={<div className="min-h-screen bg-gray-50/50 p-6 md:p-8" />}
    >
      <MarketplaceSetupPageContent />
    </Suspense>
  );
}

function MarketplaceSetupPageContent() {
  const searchParams = useSearchParams();
  const requestedTrack = isTrack(searchParams.get("track"))
    ? searchParams.get("track")
    : "software";
  const requestedItem = searchParams.get("item") ?? "";

  const candidates = useMemo(
    () => setupProfiles.filter((profile) => profile.track === requestedTrack),
    [requestedTrack],
  );

  const fallbackProfile = candidates[0] ?? setupProfiles[0];

  const [selectedProfileId, setSelectedProfileId] = useState<string>(
    requestedItem || fallbackProfile.id,
  );
  const [environmentName, setEnvironmentName] = useState("production");
  const [notes, setNotes] = useState("");
  const [credentialValues, setCredentialValues] = useState<
    Record<string, string>
  >({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedProfileId(requestedItem || fallbackProfile.id);
  }, [requestedItem, fallbackProfile.id]);

  const selectedProfile =
    setupProfiles.find((profile) => profile.id === selectedProfileId) ??
    fallbackProfile;

  const updateCredential = (key: string, value: string) => {
    setCredentialValues((prev) => ({ ...prev, [key]: value }));
  };

  const onSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen space-y-6 bg-gray-50/50 p-6 md:p-8">
      <header className="flex flex-col gap-4 rounded-2xl border border-gray-200/70 bg-white/90 p-5 shadow-sm backdrop-blur md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="icon" className="h-10 w-10">
            <Link href="/dashboard/marketplace">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-gray-900">
              Marketplace Setup
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Configure deployment details and provide API keys for your
              selected add-on.
            </p>
          </div>
        </div>
        <Badge className="w-fit bg-indigo-100 text-indigo-800 hover:bg-indigo-100">
          {trackLabel[selectedProfile.track]}
        </Badge>
      </header>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Settings2 className="h-5 w-5" /> Setup Target
            </CardTitle>
            <CardDescription>
              Choose what you want to configure from this marketplace track.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Label htmlFor="setup-profile">Item</Label>
            <Select
              id="setup-profile"
              value={selectedProfileId}
              onChange={(event) => {
                setSelectedProfileId(event.target.value);
                setSubmitted(false);
              }}
            >
              {candidates.map((profile) => (
                <option key={profile.id} value={profile.id}>
                  {profile.name}
                </option>
              ))}
            </Select>

            <Label htmlFor="env-name">Environment</Label>
            <Select
              id="env-name"
              value={environmentName}
              onChange={(event) => setEnvironmentName(event.target.value)}
            >
              <option value="production">Production</option>
              <option value="staging">Staging</option>
              <option value="development">Development</option>
            </Select>

            <div className="rounded-lg border border-gray-200 bg-gray-50 p-3 text-sm text-gray-700">
              {selectedProfile.description}
            </div>
          </CardContent>
        </Card>

        <form onSubmit={onSubmit} className="space-y-6 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <KeyRound className="h-5 w-5" /> API Keys & Credentials
              </CardTitle>
              <CardDescription>
                Required secrets are masked and should be stored securely.
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2">
              {selectedProfile.credentials.map((field) => (
                <div
                  key={field.key}
                  className={
                    field.key.toLowerCase().includes("secret")
                      ? "md:col-span-2"
                      : ""
                  }
                >
                  <Label htmlFor={field.key}>
                    {field.label}
                    {field.required ? " *" : ""}
                  </Label>
                  <Input
                    id={field.key}
                    type={field.secret ? "password" : "text"}
                    value={credentialValues[field.key] ?? ""}
                    onChange={(event) =>
                      updateCredential(field.key, event.target.value)
                    }
                    placeholder={field.placeholder}
                    required={field.required}
                    className="mt-1"
                  />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Deployment Notes</CardTitle>
              <CardDescription>
                Optional setup notes for your team and operators.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Textarea
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Example: use dedicated IAM role, rotate keys every 90 days, limit to read-only operations where possible."
              />
            </CardContent>
          </Card>

          <div className="flex flex-wrap items-center gap-3">
            <Button type="submit">Save Setup</Button>
            <Button asChild variant="outline">
              <Link href="/dashboard/marketplace">Cancel</Link>
            </Button>
          </div>

          {submitted && (
            <Card className="border-emerald-200 bg-emerald-50/60">
              <CardContent className="flex items-center gap-2 py-4 text-sm text-emerald-800">
                <ShieldCheck className="h-4 w-4" />
                Setup captured for <strong>
                  {selectedProfile.name}
                </strong> in {environmentName}.
              </CardContent>
            </Card>
          )}
        </form>
      </div>
    </div>
  );
}
