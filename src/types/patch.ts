export interface VM {
  id: string;
  name: string;
  environment: 'on-prem' | 'azure';
  os: 'windows' | 'redhat';
  patchSource: 'wsus' | 'satellite';
  status: 'compliant' | 'non-compliant' | 'unknown';
  lastPatchDate: string;
  pendingPatches: number;
  criticalPatches: number;
  ipAddress: string;
  uptime: number;
  installedPatches: string[]; // Array of patch IDs that are installed on this VM
}

export interface WSUSPatch {
  UpdateId: string;
  Title: string;
  Classification: string;
  KBs: string[];
  ArticleIDs: string[];
  CreationDate: string;
  RevisionNumber: number;
  IsSuperseded: boolean;
  SupersededBy: string[];
  IsUninstallable: boolean;
  MoreInfoUrls: string[];
  AffectedProducts: string[];
  Severity: 'Critical' | 'Important' | 'Moderate' | 'Low';
  CVEList: string[];
}

export interface SatellitePatch {
  erratum_id: string;
  title: string;
  errata_type: 'security' | 'bugfix' | 'enhancement';
  severity: 'Critical' | 'Important' | 'Moderate' | 'Low';
  published_on: string;
  updated_at: string;
  cves: string[];
  packages: Array<{
    name: string;
    version: string;
    arch: string;
  }>;
  description: string;
  references: string[];
  content_view: string;
  lifecycle_environment: string;
}

export interface UnifiedPatch {
  id: string;
  title: string;
  severity: 'Critical' | 'Important' | 'Moderate' | 'Low';
  category: 'security' | 'update' | 'bugfix' | 'feature';
  releaseDate: string;
  description: string;
  kbNumber?: string;
  erratumId?: string;
  cveIds: string[];
  size?: string;
  source: 'wsus' | 'satellite';
  affectedProducts?: string[];
  packages?: Array<{
    name: string;
    version: string;
    arch: string;
  }>;
  moreInfoUrls?: string[];
  isSuperseded?: boolean;
  classification?: string;
  contentView?: string;
  lifecycleEnvironment?: string;
}

export interface VMPatchStatus {
  vmId: string;
  patchId: string;
  status: 'installed' | 'pending' | 'failed' | 'not-applicable';
  installDate?: string;
  errorMessage?: string;
}

export interface ComplianceReport {
  vmId: string;
  vmName: string;
  totalApplicablePatches: number;
  installedPatches: number;
  pendingPatches: number;
  criticalPendingPatches: number;
  compliancePercentage: number;
  lastScanDate: string;
  missingCriticalPatches: UnifiedPatch[];
  missingImportantPatches: UnifiedPatch[];
}

export type PatchSeverity = 'Critical' | 'Important' | 'Moderate' | 'Low';
export type PatchSource = 'wsus' | 'satellite';
export type PatchCategory = 'security' | 'update' | 'bugfix' | 'feature';