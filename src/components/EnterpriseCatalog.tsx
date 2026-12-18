"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Laptop,
  Shield,
  Palette,
  Server,
  Network,
  Cloud,
  Boxes,
  CheckCircle2,
  ArrowUpRight,
  Search,
  Sparkles,
} from "lucide-react";

type ProductGroup = {
  category: string;
  badge?: string;
  items: string[];
};

type BrandCatalog = {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: typeof Laptop;
  accent: string;
  groups: ProductGroup[];
};

const catalogData: BrandCatalog[] = [
  {
    id: "apple",
    name: "Apple for Business",
    tagline: "Authorized Enterprise Hardware & Zero-Touch Deployment",
    description:
      "Complete Apple ecosystem procurement for corporates, startups, creative studios, and executives — backed by Apple Business Manager (ABM) & MDM integration.",
    icon: Laptop,
    accent: "from-slate-600 to-blue-600",
    groups: [
      {
        category: "MacBook Lineup",
        badge: "Most Popular",
        items: [
          "MacBook Air 13\" & 15\" (Apple M2 / M3 / M4 Chip)",
          "MacBook Pro 14\" & 16\" (M4, M4 Pro, M4 Max)",
          "Custom CTO Configurations (24GB–128GB Unified Memory, 1TB–8TB SSD)",
          "Corporate Fleet Bulk Pricing & GST Billing",
        ],
      },
      {
        category: "iPhone for Enterprise",
        badge: "Corporate Mobility",
        items: [
          "iPhone 16 Pro & iPhone 16 Pro Max (Titanium)",
          "iPhone 16 & iPhone 16 Plus",
          "iPhone 15 & iPhone 15 Plus",
          "iPhone SE — Executive & Field Force Deployments",
        ],
      },
      {
        category: "iPad & Tablets",
        items: [
          "iPad Pro 11\" & 13\" (M4 Ultra Retina XDR OLED)",
          "iPad Air 11\" & 13\" (M2 / M3)",
          "iPad (10th Gen / A16) & iPad mini",
          "Apple Pencil Pro, Smart Folio & Magic Keyboard",
        ],
      },
      {
        category: "Mac Desktops & Displays",
        items: [
          "iMac 24\" 4.5K Retina All-in-One (M3 / M4)",
          "Mac mini (M4 / M4 Pro) — Compact Office & Build Nodes",
          "Mac Studio (M2 Max / M2 Ultra) & Mac Pro Workstations",
          "Apple Studio Display (5K) & Pro Display XDR (6K)",
        ],
      },
      {
        category: "Accessories & Apple Business Services",
        items: [
          "AirPods Pro (USB-C), AirPods 4 & AirPods Max",
          "AppleCare+ for Enterprise & Extended Hardware Warranty",
          "Apple Business Manager (ABM) & Zero-Touch Enrollment",
          "MDM Setup (Jamf Pro, Kandji, Microsoft Intune)",
        ],
      },
    ],
  },
  {
    id: "microsoft",
    name: "Microsoft Licensing",
    tagline: "CSP, Volume Licensing, Microsoft 365, Windows & Azure",
    description:
      "Genuine Microsoft commercial licenses with full compliance documentation, tenant migration, Active Directory / Entra ID setup, and ongoing license optimization.",
    icon: Shield,
    accent: "from-blue-600 to-cyan-500",
    groups: [
      {
        category: "Microsoft 365 Business Plans (Up to 300 Users)",
        badge: "SMB Standard",
        items: [
          "Microsoft 365 Business Basic (Web & Mobile Apps, Exchange, Teams, 1TB OneDrive)",
          "Microsoft 365 Business Standard (Desktop Office Apps + Cloud Services)",
          "Microsoft 365 Business Premium (Intune MDM + Defender for Business + Entra ID P1)",
          "Microsoft 365 Apps for Business (Desktop Word, Excel, PowerPoint, Outlook)",
        ],
      },
      {
        category: "Microsoft 365 & Office 365 Enterprise",
        badge: "Enterprise",
        items: [
          "Microsoft 365 E3 (Enterprise Productivity, Windows Enterprise E3, Intune, Purview)",
          "Microsoft 365 E5 (Full Security Suite, Defender XDR, Power BI Pro, Teams Phone)",
          "Microsoft 365 F1 & F3 (Frontline & Field Workforce Licenses)",
          "Office 365 E1, E3 & E5 + Microsoft 365 Apps for Enterprise",
        ],
      },
      {
        category: "AI, Collaboration & Analytics Add-ons",
        items: [
          "Microsoft 365 Copilot (Enterprise AI Assistant)",
          "Exchange Online Plan 1 (50GB) & Plan 2 (100GB + Archiving)",
          "Microsoft Teams Rooms Basic / Pro & Teams Phone Standard",
          "Power BI Pro / Premium Per User, Project Plan 1 / 3 / 5, Visio Plan 1 / 2",
        ],
      },
      {
        category: "Windows OS & Perpetual Office",
        items: [
          "Windows 11 Pro (OEM / CSP / Upgrade Licenses)",
          "Windows 11 Enterprise E3 & E5 (Per-User Subscription)",
          "Office LTSC Standard 2024 & Office LTSC Professional Plus 2024 (Perpetual)",
          "Microsoft Intune Plan 1 / Suite & Microsoft Defender for Endpoint P1 / P2",
        ],
      },
      {
        category: "Server, SQL Database & Azure Cloud",
        items: [
          "Windows Server 2022 / 2025 Standard & Datacenter (Core Packs)",
          "Windows Server User CALs, Device CALs & RDS (Remote Desktop) CALs",
          "SQL Server 2022 Standard & Enterprise (Per-Core & Server + CAL)",
          "Microsoft Azure Subscriptions (VMs, Reserved Instances, Azure Backup, Entra ID P1/P2)",
        ],
      },
    ],
  },
  {
    id: "adobe",
    name: "Adobe Licensing",
    tagline: "Adobe VIP / VIP Marketplace for Teams & Enterprise",
    description:
      "Authorized Adobe Creative Cloud, Document Cloud, and Acrobat Sign commercial licensing with centralized Admin Console management and instant seat provisioning.",
    icon: Palette,
    accent: "from-red-600 to-rose-500",
    groups: [
      {
        category: "Creative Cloud for Teams & Enterprise",
        badge: "All-in-One",
        items: [
          "Adobe Creative Cloud All Apps for Teams (20+ Apps + 1TB Cloud Storage)",
          "Adobe Creative Cloud All Apps for Enterprise (SSO, Advanced Security & Asset Control)",
          "Adobe Creative Cloud Pro Edition (All Apps + Unlimited Standard Adobe Stock)",
          "Adobe Firefly Generative AI Commercial Credits",
        ],
      },
      {
        category: "Creative Cloud Single App Licenses",
        items: [
          "Adobe Photoshop for Teams / Enterprise",
          "Adobe Illustrator for Teams / Enterprise",
          "Adobe Premiere Pro & Adobe After Effects (Video & Motion Graphics)",
          "Adobe InDesign, Lightroom, Audition, Dreamweaver & Animate",
        ],
      },
      {
        category: "Adobe Document Cloud (Acrobat)",
        badge: "PDF Standard",
        items: [
          "Adobe Acrobat Standard for Teams / Enterprise",
          "Adobe Acrobat Pro for Teams / Enterprise (Edit, Redact, Compare, OCR, E-Sign)",
          "Adobe Acrobat Sign Solutions for Business & Enterprise (Legally Binding e-Signatures)",
          "Adobe PDF Pack & Bulk Volume Renewals",
        ],
      },
      {
        category: "3D, eLearning & Stock Media",
        items: [
          "Adobe Substance 3D Collection & Substance 3D Texturing",
          "Adobe Captivate (Interactive eLearning Authoring)",
          "Adobe Stock for Teams (10, 40, or 750 Assets / Month Plans)",
          "Adobe ColdFusion Standard / Enterprise & Frame.io for Teams",
        ],
      },
    ],
  },
  {
    id: "compute",
    name: "Dell, HP & Lenovo",
    tagline: "Commercial Laptops, Workstations, Desktops & Servers",
    description:
      "Enterprise-grade business fleets, CAD/AI workstations, and rack/tower servers with manufacturer on-site ProSupport / Care Pack warranties.",
    icon: Server,
    accent: "from-indigo-600 to-blue-500",
    groups: [
      {
        category: "Dell Technologies",
        items: [
          "Dell Latitude (3000 / 5000 / 7000 / 9000) & XPS Business Laptops",
          "Dell Precision Mobile & Tower Workstations (NVIDIA RTX Ada)",
          "Dell OptiPlex Micro / SFF / Tower Desktops & UltraSharp Monitors",
          "Dell PowerEdge Rack/Tower Servers & PowerVault ME5 / PowerStore Storage",
        ],
      },
      {
        category: "HP Inc. & HPE Enterprise",
        items: [
          "HP EliteBook, ProBook & ZBook Mobile Workstations",
          "HP EliteDesk / ProDesk Desktops & HP Series Pro Monitors",
          "HPE ProLiant DL360 / DL380 / ML350 Gen11 Servers",
          "HP LaserJet Enterprise Printers, MFPs & Original Toners",
        ],
      },
      {
        category: "Lenovo Commercial",
        items: [
          "Lenovo ThinkPad X1 Carbon, T-Series, L-Series & P-Series Workstations",
          "Lenovo ThinkCentre Neo / Tiny Desktops & ThinkVision Monitors",
          "Lenovo ThinkStation P3 / P5 / P7 Workstations",
          "Lenovo ThinkSystem SR630 / SR650 Rack Servers",
        ],
      },
    ],
  },
  {
    id: "networking",
    name: "Networking & Security",
    tagline: "Cisco, Fortinet, SonicWall & Sophos Enterprise Protection",
    description:
      "Next-Gen Firewalls (NGFW), managed switching, enterprise Wi-Fi 6/6E/7, VPN tunnels, and endpoint protection deployed by certified engineers.",
    icon: Network,
    accent: "from-emerald-600 to-teal-500",
    groups: [
      {
        category: "Cisco & Aruba Networking",
        items: [
          "Cisco Catalyst 1200 / 1300 / 9200 / 9300 Managed PoE+ Switches",
          "Cisco Meraki MX Security Appliances, MS Switches & MR Access Points",
          "HPE Aruba Instant On & Aruba CX Enterprise Switches / APs",
          "Cisco Webex Room Kits & Enterprise VoIP Collaboration",
        ],
      },
      {
        category: "Fortinet & SonicWall Firewalls",
        badge: "NGFW",
        items: [
          "Fortinet FortiGate 40F, 60F, 80F, 100F & 200F Appliances",
          "FortiGuard UTP / Enterprise Security Subscription Bundles",
          "FortiSwitch & FortiAP Integrated Secure SD-WAN",
          "SonicWall TZ Series (TZ270 / TZ370 / TZ470) & NSa Series Firewalls",
        ],
      },
      {
        category: "Sophos & Cyberoam Security",
        items: [
          "Sophos XGS Series Firewalls (XGS 87 / 107 / 116 / 136 / 2100)",
          "Sophos Intercept X Advanced Endpoint & Server Protection",
          "Sophos MDR (Managed Detection & Response 24/7)",
          "Sophos Email Security & Central Cloud Management",
        ],
      },
    ],
  },
  {
    id: "cloud-workplace",
    name: "Cloud, Power & Workplace",
    tagline: "VMware, AWS, Citrix, APC, Hikvision, Jabra & Samsung",
    description:
      "Virtualization, cloud infrastructure, UPS power backup, IP surveillance, conferencing audio/video, and commercial displays under one roof.",
    icon: Cloud,
    accent: "from-violet-600 to-indigo-500",
    groups: [
      {
        category: "VMware, AWS & Citrix",
        items: [
          "VMware vSphere Foundation (VVF) & VMware Cloud Foundation (VCF)",
          "AWS Cloud Architecture, EC2, S3 Backup & Migration Services",
          "Citrix DaaS & Citrix Virtual Apps and Desktops (VDI)",
          "Disaster Recovery, Veeam Backup & Hybrid Cloud Setup",
        ],
      },
      {
        category: "APC Power & Hikvision Security",
        items: [
          "APC by Schneider Electric Smart-UPS (1kVA – 20kVA Online UPS)",
          "APC Back-UPS, NetShelter Server Racks & Rack PDUs",
          "Hikvision 2MP / 4MP / 8MP ColorVu IP Cameras & AcuSense NVRs",
          "Hikvision Biometric Attendance, Access Control & Video Intercoms",
        ],
      },
      {
        category: "Jabra & Samsung Workplace",
        items: [
          "Jabra Evolve2 Wireless Headsets (Teams / Zoom Certified)",
          "Jabra PanaCast 50 Video Bars & Speak2 Conference Speakerphones",
          "Samsung Commercial Signage Displays, Flip Interactive Boards & Business Monitors",
          "Samsung Enterprise NVMe SSDs & Galaxy Enterprise Mobile Devices",
        ],
      },
    ],
  },
  {
    id: "business-software",
    name: "Autodesk, Cloud & Endpoint",
    tagline: "CAD, Google Workspace, Zoho, Backup & Endpoint Security",
    description:
      "Authorized commercial licensing for engineering CAD suites, cloud collaboration platforms, enterprise endpoint security, backup, and business utilities.",
    icon: Boxes,
    accent: "from-amber-600 to-orange-500",
    groups: [
      {
        category: "Autodesk & Engineering CAD",
        badge: "CAD / BIM",
        items: [
          "Autodesk AutoCAD & AutoCAD LT (Commercial Annual / Multi-Year)",
          "Autodesk AEC Collection (Revit, Civil 3D, AutoCAD, Navisworks)",
          "Autodesk Product Design & Manufacturing Collection (Inventor, Fusion)",
          "Autodesk 3ds Max, Maya & SketchUp Pro Commercial Licenses",
        ],
      },
      {
        category: "Google Workspace & Zoho",
        items: [
          "Google Workspace Business Starter, Standard & Plus",
          "Google Workspace Enterprise Standard & Enterprise Plus",
          "Zoho Workplace, Zoho CRM & Zoho One All-in-One Suite",
          "Complete Domain DNS, SPF/DKIM/DMARC & Email Migration Support",
        ],
      },
      {
        category: "Cybersecurity, Backup & Business Apps",
        items: [
          "Trend Micro Apex One / Vision One, CrowdStrike Falcon & Bitdefender GravityZone",
          "Quick Heal Seqrite Endpoint Security & Kaspersky Enterprise",
          "Veeam Backup & Replication / Acronis Cyber Protect Cloud",
          "TallyPrime Silver / Gold / Server, Zoom Workplace Pro & TeamViewer Corporate",
        ],
      },
    ],
  },
];

export default function EnterpriseCatalog({ compact = false }: { compact?: boolean }) {
  const [activeTab, setActiveTab] = useState<string>("apple");
  const [searchQuery, setSearchQuery] = useState<string>("");

  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<string>;
      if (custom.detail && catalogData.some((b) => b.id === custom.detail)) {
        setSearchQuery("");
        setActiveTab(custom.detail);
      }
    };
    window.addEventListener("skyeagle:select-brand", handler);
    return () => window.removeEventListener("skyeagle:select-brand", handler);
  }, []);

  const activeBrand = catalogData.find((b) => b.id === activeTab) || catalogData[0];

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredSearchResults = normalizedQuery
    ? catalogData
        .map((brand) => ({
          ...brand,
          groups: brand.groups
            .map((g) => ({
              ...g,
              items: g.items.filter(
                (item) =>
                  item.toLowerCase().includes(normalizedQuery) ||
                  g.category.toLowerCase().includes(normalizedQuery) ||
                  brand.name.toLowerCase().includes(normalizedQuery)
              ),
            }))
            .filter((g) => g.items.length > 0),
        }))
        .filter((b) => b.groups.length > 0)
    : null;

  return (
    <section
      id="products"
      className={`${compact ? "py-20" : "py-12"} relative z-10 px-6 border-b border-white/5 bg-[#030611]/20`}
    >
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-bold uppercase tracking-widest text-primary mb-3">
              <Sparkles className="w-3 h-3" />
              In-Depth Product & License Catalog
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
              Enterprise Hardware &amp; Software Licensing
            </h2>
            <p className="text-sm text-slate-400 mt-2 max-w-2xl">
              Explore our complete line of genuine OEM hardware and authorized commercial software licenses — including Apple devices, Microsoft 365 / Volume Licensing, and Adobe Creative &amp; Document Cloud.
            </p>
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search MacBook, E3, Acrobat..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0b0f19] border border-white/10 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-primary transition-colors"
            />
          </div>
        </div>

        {/* Brand Tabs (hidden while searching across all brands) */}
        {!filteredSearchResults && (
          <div className="flex flex-wrap gap-2.5 mb-8">
            {catalogData.map((brand) => {
              const Icon = brand.icon;
              const isActive = brand.id === activeTab;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => setActiveTab(brand.id)}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                    isActive
                      ? "btn-gradient border-transparent shadow-lg shadow-primary/20"
                      : "bg-[#0b0f19]/80 border-white/10 text-slate-300 hover:border-primary/40 hover:text-white"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {brand.name}
                </button>
              );
            })}
          </div>
        )}

        {/* Search Results View OR Active Brand View */}
        {filteredSearchResults ? (
          <div className="space-y-8">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>
                Showing matches for <strong className="text-white">&ldquo;{searchQuery}&rdquo;</strong> across all brands
              </span>
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-primary hover:underline font-semibold cursor-pointer"
              >
                Clear Search
              </button>
            </div>
            {filteredSearchResults.length === 0 ? (
              <div className="glass-card p-10 rounded-2xl text-center">
                <p className="text-sm text-slate-400 mb-4">
                  Didn&apos;t find the exact SKU? We source all enterprise hardware &amp; commercial software licenses on request.
                </p>
                <Link
                  href={`/contact?service=IT+Procurement&product=${encodeURIComponent(searchQuery)}`}
                  className="btn-gradient px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
                >
                  Request Custom Quote <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              filteredSearchResults.map((brand) => (
                <div key={brand.id} className="space-y-4">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {brand.name}
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {brand.groups.map((group) => (
                      <div
                        key={group.category}
                        className="glass-card p-6 rounded-2xl flex flex-col justify-between gap-4"
                      >
                        <div>
                          <h4 className="text-sm font-bold text-white mb-3">{group.category}</h4>
                          <ul className="space-y-2">
                            {group.items.map((item) => (
                              <li key={item} className="flex items-start gap-2 text-xs text-slate-300 leading-relaxed">
                                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <Link
                          href={`/contact?service=${encodeURIComponent(brand.name)}&product=${encodeURIComponent(group.category)}`}
                          className="text-[11px] font-bold text-primary hover:underline inline-flex items-center gap-1 pt-2 border-t border-white/5"
                        >
                          Request Pricing <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {/* Active Brand Banner */}
            <div className="glass-card p-6 md:p-8 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">
                  {activeBrand.tagline}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold text-white">{activeBrand.name}</h3>
                <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
                  {activeBrand.description}
                </p>
              </div>
              <Link
                href={`/contact?service=${encodeURIComponent(activeBrand.name)}&product=${encodeURIComponent(activeBrand.name + " Enterprise Quote")}`}
                className="btn-gradient px-5 py-3 rounded-xl text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 shrink-0"
              >
                Get {activeBrand.name.split(" ")[0]} Quote
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Product Groups Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {activeBrand.groups.map((group) => (
                <div
                  key={group.category}
                  className="glass-card p-6 rounded-2xl flex flex-col justify-between gap-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <h4 className="text-sm font-bold text-white leading-snug">{group.category}</h4>
                      {group.badge && (
                        <span className="px-2.5 py-0.5 rounded-full bg-primary/15 border border-primary/30 text-[9px] font-bold uppercase tracking-wider text-primary shrink-0">
                          {group.badge}
                        </span>
                      )}
                    </div>
                    <ul className="space-y-2.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                    <Link
                      href={`/contact?service=${encodeURIComponent(activeBrand.name)}&product=${encodeURIComponent(group.category)}`}
                      className="text-[11px] font-bold text-primary hover:underline inline-flex items-center gap-1"
                    >
                      Request Quote <ArrowUpRight className="w-3 h-3" />
                    </Link>
                    <a
                      href={`https://wa.me/919353427314?text=${encodeURIComponent(
                        `Hello SkyEagle Technologies, I would like pricing for ${activeBrand.name} — ${group.category}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] font-semibold text-emerald-500 hover:underline"
                    >
                      WhatsApp Inquiry
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
