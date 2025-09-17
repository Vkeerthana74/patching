import { VM, WSUSPatch, SatellitePatch, UnifiedPatch, VMPatchStatus, ComplianceReport } from '../types/patch';

// Real WSUS catalog data based on your format
export const mockWSUSPatches: WSUSPatch[] = [
  {
    UpdateId: "a1b2c3d4-5e6f-7a8b-9c0d-e1f2a3b4c5d6",
    Title: "Security Update for Microsoft Windows (KB5006670)",
    Classification: "Security Updates; Updates",
    KBs: ["KB5006670"],
    ArticleIDs: ["5006670"],
    CreationDate: "2021-07-20T12:34:56Z",
    RevisionNumber: 2,
    IsSuperseded: false,
    SupersededBy: [],
    IsUninstallable: true,
    MoreInfoUrls: ["https://support.microsoft.com/kb/5006670"],
    AffectedProducts: ["Windows 10 Version 21H1", "Windows Server 2019"],
    Severity: "Important",
    CVEList: ["CVE-2021-34527"]
  },
  {
    UpdateId: "b2c3d4e5-6f7a-8b9c-0d1e-f2a3b4c5d6e7",
    Title: "Cumulative Update for .NET Framework 4.8 (KB5034442)",
    Classification: "Updates",
    KBs: ["KB5034442"],
    ArticleIDs: ["5034442"],
    CreationDate: "2025-01-10T08:15:30Z",
    RevisionNumber: 1,
    IsSuperseded: false,
    SupersededBy: [],
    IsUninstallable: true,
    MoreInfoUrls: ["https://support.microsoft.com/kb/5034442"],
    AffectedProducts: ["Windows Server 2019", "Windows Server 2022"],
    Severity: "Important",
    CVEList: []
  },
  {
    UpdateId: "c3d4e5f6-7a8b-9c0d-1e2f-a3b4c5d6e7f8",
    Title: "Critical Security Update for Windows Defender (KB5034443)",
    Classification: "Security Updates; Critical Updates",
    KBs: ["KB5034443"],
    ArticleIDs: ["5034443"],
    CreationDate: "2025-01-12T14:20:45Z",
    RevisionNumber: 1,
    IsSuperseded: false,
    SupersededBy: [],
    IsUninstallable: false,
    MoreInfoUrls: ["https://support.microsoft.com/kb/5034443"],
    AffectedProducts: ["Windows 10", "Windows 11", "Windows Server 2019", "Windows Server 2022"],
    Severity: "Critical",
    CVEList: ["CVE-2025-0001", "CVE-2025-0002"]
  }
];

// Real Satellite catalog data based on your format
export const mockSatellitePatches: SatellitePatch[] = [
  {
    erratum_id: "RHSA-2025:0001",
    title: "openssl: Important security and bug fixes",
    errata_type: "security",
    severity: "Important",
    published_on: "2025-07-15T08:00:00Z",
    updated_at: "2025-07-16T10:00:00Z",
    cves: ["CVE-2025-1234", "CVE-2025-5678"],
    packages: [
      { name: "openssl", version: "1.1.1k-1.el8", arch: "x86_64" }
    ],
    description: "Fixes multiple vulnerabilities and bugs in openssl.",
    references: ["https://access.redhat.com/errata/RHSA-2025:0001"],
    content_view: "BaseOS:1",
    lifecycle_environment: "Production"
  },
  {
    erratum_id: "RHSA-2025:0002",
    title: "httpd: Critical security update",
    errata_type: "security",
    severity: "Critical",
    published_on: "2025-01-07T12:30:00Z",
    updated_at: "2025-01-08T09:15:00Z",
    cves: ["CVE-2025-0008"],
    packages: [
      { name: "httpd", version: "2.4.37-47.el8", arch: "x86_64" },
      { name: "httpd-tools", version: "2.4.37-47.el8", arch: "x86_64" }
    ],
    description: "Critical security fix for Apache HTTP Server 2.4.x to prevent potential privilege escalation.",
    references: ["https://access.redhat.com/errata/RHSA-2025:0002"],
    content_view: "BaseOS:1",
    lifecycle_environment: "Production"
  },
  {
    erratum_id: "RHBA-2025:0003",
    title: "kernel: Bug fix update",
    errata_type: "bugfix",
    severity: "Moderate",
    published_on: "2025-01-11T16:45:00Z",
    updated_at: "2025-01-12T11:20:00Z",
    cves: [],
    packages: [
      { name: "kernel", version: "4.18.0-425.el8", arch: "x86_64" },
      { name: "kernel-core", version: "4.18.0-425.el8", arch: "x86_64" }
    ],
    description: "Various bug fixes and stability improvements for the Linux kernel.",
    references: ["https://access.redhat.com/errata/RHBA-2025:0003"],
    content_view: "BaseOS:1",
    lifecycle_environment: "Production"
  }
];

// Function to convert WSUS patches to unified format
export const convertWSUSToUnified = (wsusPatches: WSUSPatch[]): UnifiedPatch[] => {
  return wsusPatches.map(patch => ({
    id: patch.UpdateId,
    title: patch.Title,
    severity: patch.Severity,
    category: patch.Classification.toLowerCase().includes('security') ? 'security' : 'update',
    releaseDate: patch.CreationDate,
    description: patch.Title,
    kbNumber: patch.KBs[0],
    cveIds: patch.CVEList,
    source: 'wsus',
    affectedProducts: patch.AffectedProducts,
    moreInfoUrls: patch.MoreInfoUrls,
    isSuperseded: patch.IsSuperseded,
    classification: patch.Classification
  }));
};

// Function to convert Satellite patches to unified format
export const convertSatelliteToUnified = (satellitePatches: SatellitePatch[]): UnifiedPatch[] => {
  return satellitePatches.map(patch => ({
    id: patch.erratum_id,
    title: patch.title,
    severity: patch.severity,
    category: patch.errata_type === 'security' ? 'security' : 
             patch.errata_type === 'bugfix' ? 'bugfix' : 'feature',
    releaseDate: patch.published_on,
    description: patch.description,
    erratumId: patch.erratum_id,
    cveIds: patch.cves,
    source: 'satellite',
    packages: patch.packages,
    contentView: patch.content_view,
    lifecycleEnvironment: patch.lifecycle_environment
  }));
};

// Unified patch catalog
export const mockUnifiedPatches: UnifiedPatch[] = [
  ...convertWSUSToUnified(mockWSUSPatches),
  ...convertSatelliteToUnified(mockSatellitePatches)
];

export const mockVMs: VM[] = [
  {
    id: 'vm-001',
    name: 'WEB-SERVER-01',
    environment: 'on-prem',
    os: 'windows',
    patchSource: 'wsus',
    status: 'compliant',
    lastPatchDate: '2025-01-10',
    pendingPatches: 0,
    criticalPatches: 0,
    ipAddress: '192.168.1.10',
    uptime: 45,
    installedPatches: ['a1b2c3d4-5e6f-7a8b-9c0d-e1f2a3b4c5d6', 'b2c3d4e5-6f7a-8b9c-0d1e-f2a3b4c5d6e7', 'c3d4e5f6-7a8b-9c0d-1e2f-a3b4c5d6e7f8']
  },
  {
    id: 'vm-002',
    name: 'DB-SERVER-PROD',
    environment: 'azure',
    os: 'windows',
    patchSource: 'wsus',
    status: 'non-compliant',
    lastPatchDate: '2025-01-05',
    pendingPatches: 2,
    criticalPatches: 1,
    ipAddress: '10.0.1.15',
    uptime: 120,
    installedPatches: ['b2c3d4e5-6f7a-8b9c-0d1e-f2a3b4c5d6e7']
  },
  {
    id: 'vm-003',
    name: 'RHEL-APP-01',
    environment: 'on-prem',
    os: 'redhat',
    patchSource: 'satellite',
    status: 'compliant',
    lastPatchDate: '2025-01-12',
    pendingPatches: 0,
    criticalPatches: 0,
    ipAddress: '192.168.1.25',
    uptime: 30,
    installedPatches: ['RHSA-2025:0001', 'RHSA-2025:0002', 'RHBA-2025:0003']
  },
  {
    id: 'vm-004',
    name: 'AZURE-WEB-02',
    environment: 'azure',
    os: 'redhat',
    patchSource: 'satellite',
    status: 'non-compliant',
    lastPatchDate: '2024-12-28',
    pendingPatches: 2,
    criticalPatches: 1,
    ipAddress: '10.0.2.8',
    uptime: 75,
    installedPatches: ['RHBA-2025:0003']
  },
  {
    id: 'vm-005',
    name: 'FILE-SERVER-01',
    environment: 'on-prem',
    os: 'windows',
    patchSource: 'wsus',
    status: 'non-compliant',
    lastPatchDate: '2025-01-11',
    pendingPatches: 1,
    criticalPatches: 1,
    ipAddress: '192.168.1.30',
    uptime: 60,
    installedPatches: ['a1b2c3d4-5e6f-7a8b-9c0d-e1f2a3b4c5d6', 'b2c3d4e5-6f7a-8b9c-0d1e-f2a3b4c5d6e7']
  },
  {
    id: 'vm-006',
    name: 'BACKUP-SERVER',
    environment: 'azure',
    os: 'windows',
    patchSource: 'wsus',
    status: 'unknown',
    lastPatchDate: '2025-01-08',
    pendingPatches: 1,
    criticalPatches: 1,
    ipAddress: '10.0.1.22',
    uptime: 15,
    installedPatches: []
  }
];

// Enhanced compliance calculation with detailed patch comparison
export const calculateVMCompliance = (vm: VM, availablePatches: UnifiedPatch[]): ComplianceReport => {
  // Get patches applicable to this VM based on OS and patch source
  const applicablePatches = availablePatches.filter(patch => {
    if (vm.os === 'windows' && patch.source === 'wsus') {
      return patch.affectedProducts?.some(product => 
        product.toLowerCase().includes('server') || 
        product.toLowerCase().includes('windows')
      ) ?? true;
    }
    if (vm.os === 'redhat' && patch.source === 'satellite') {
      return true; // All satellite patches are applicable to RHEL systems
    }
    return false;
  });

  const installedPatchIds = vm.installedPatches;
  const installedCount = applicablePatches.filter(patch => 
    installedPatchIds.includes(patch.id)
  ).length;
  
  const pendingPatches = applicablePatches.filter(patch => 
    !installedPatchIds.includes(patch.id)
  );
  
  const criticalPendingPatches = pendingPatches.filter(patch => 
    patch.severity === 'Critical'
  );

  const importantPendingPatches = pendingPatches.filter(patch => 
    patch.severity === 'Important'
  );

  const compliancePercentage = applicablePatches.length > 0 
    ? Math.round((installedCount / applicablePatches.length) * 100)
    : 100;

  return {
    vmId: vm.id,
    vmName: vm.name,
    totalApplicablePatches: applicablePatches.length,
    installedPatches: installedCount,
    pendingPatches: pendingPatches.length,
    criticalPendingPatches: criticalPendingPatches.length,
    compliancePercentage,
    lastScanDate: vm.lastPatchDate,
    missingCriticalPatches: criticalPendingPatches,
    missingImportantPatches: importantPendingPatches
  };
};

// Generate compliance reports for all VMs
export const generateComplianceReports = (): ComplianceReport[] => {
  return mockVMs.map(vm => calculateVMCompliance(vm, mockUnifiedPatches));
};

// Update VM status based on compliance calculation
export const updateVMStatus = (vm: VM, availablePatches: UnifiedPatch[]): VM => {
  const compliance = calculateVMCompliance(vm, availablePatches);
  
  let status: 'compliant' | 'non-compliant' | 'unknown' = 'unknown';
  
  // Compliance logic: 
  // - Compliant: 95%+ patches installed AND no critical patches pending
  // - Non-compliant: <95% patches installed OR critical patches pending
  // - Unknown: Unable to determine (e.g., no scan data)
  if (compliance.compliancePercentage >= 95 && compliance.criticalPendingPatches === 0) {
    status = 'compliant';
  } else if (compliance.compliancePercentage < 95 || compliance.criticalPendingPatches > 0) {
    status = 'non-compliant';
  }

  return {
    ...vm,
    status,
    pendingPatches: compliance.pendingPatches,
    criticalPatches: compliance.criticalPendingPatches
  };
};

// Updated VMs with calculated compliance based on patch comparison
export const updatedMockVMs = mockVMs.map(vm => updateVMStatus(vm, mockUnifiedPatches));

export const mockVMPatchStatus: VMPatchStatus[] = [
  // VM-002 (DB-SERVER-PROD) - Non-compliant Windows server
  { vmId: 'vm-002', patchId: 'a1b2c3d4-5e6f-7a8b-9c0d-e1f2a3b4c5d6', status: 'pending' },
  { vmId: 'vm-002', patchId: 'c3d4e5f6-7a8b-9c0d-1e2f-a3b4c5d6e7f8', status: 'pending' },
  
  // VM-004 (AZURE-WEB-02) - Non-compliant RHEL server
  { vmId: 'vm-004', patchId: 'RHSA-2025:0001', status: 'pending' },
  { vmId: 'vm-004', patchId: 'RHSA-2025:0002', status: 'failed', errorMessage: 'Package dependency conflict detected' },
  
  // VM-001 (WEB-SERVER-01) - Compliant Windows server
  { vmId: 'vm-001', patchId: 'a1b2c3d4-5e6f-7a8b-9c0d-e1f2a3b4c5d6', status: 'installed', installDate: '2025-01-10' },
  { vmId: 'vm-001', patchId: 'b2c3d4e5-6f7a-8b9c-0d1e-f2a3b4c5d6e7', status: 'installed', installDate: '2025-01-11' },
  { vmId: 'vm-001', patchId: 'c3d4e5f6-7a8b-9c0d-1e2f-a3b4c5d6e7f8', status: 'installed', installDate: '2025-01-12' },
  
  // VM-003 (RHEL-APP-01) - Compliant RHEL server
  { vmId: 'vm-003', patchId: 'RHSA-2025:0001', status: 'installed', installDate: '2025-01-12' },
  { vmId: 'vm-003', patchId: 'RHSA-2025:0002', status: 'installed', installDate: '2025-01-12' },
  { vmId: 'vm-003', patchId: 'RHBA-2025:0003', status: 'installed', installDate: '2025-01-12' },
  
  // VM-005 (FILE-SERVER-01) - Non-compliant (missing critical patch)
  { vmId: 'vm-005', patchId: 'a1b2c3d4-5e6f-7a8b-9c0d-e1f2a3b4c5d6', status: 'installed', installDate: '2025-01-11' },
  { vmId: 'vm-005', patchId: 'b2c3d4e5-6f7a-8b9c-0d1e-f2a3b4c5d6e7', status: 'installed', installDate: '2025-01-11' },
  { vmId: 'vm-005', patchId: 'c3d4e5f6-7a8b-9c0d-1e2f-a3b4c5d6e7f8', status: 'pending' },
  
  // VM-006 (BACKUP-SERVER) - Unknown status
  { vmId: 'vm-006', patchId: 'a1b2c3d4-5e6f-7a8b-9c0d-e1f2a3b4c5d6', status: 'pending' },
  { vmId: 'vm-006', patchId: 'c3d4e5f6-7a8b-9c0d-1e2f-a3b4c5d6e7f8', status: 'pending' }
];

// Function to get patch details by ID from unified catalog
export const getPatchById = (patchId: string): UnifiedPatch | undefined => {
  return mockUnifiedPatches.find(patch => patch.id === patchId);
};

// Function to get VM patch status
export const getVMPatchStatus = (vmId: string): VMPatchStatus[] => {
  return mockVMPatchStatus.filter(status => status.vmId === vmId);
};

// Function to get pending patches for a VM
export const getPendingPatchesForVM = (vmId: string): UnifiedPatch[] => {
  const pendingStatuses = mockVMPatchStatus.filter(
    status => status.vmId === vmId && status.status === 'pending'
  );
  
  return pendingStatuses
    .map(status => getPatchById(status.patchId))
    .filter((patch): patch is UnifiedPatch => patch !== undefined);
};

// Function to get installed patches for a VM
export const getInstalledPatchesForVM = (vmId: string): UnifiedPatch[] => {
  const installedStatuses = mockVMPatchStatus.filter(
    status => status.vmId === vmId && status.status === 'installed'
  );
  
  return installedStatuses
    .map(status => getPatchById(status.patchId))
    .filter((patch): patch is UnifiedPatch => patch !== undefined);
};

// Function to compare WSUS and Satellite catalogs
export const comparePatchCatalogs = () => {
  const wsusPatches = convertWSUSToUnified(mockWSUSPatches);
  const satellitePatches = convertSatelliteToUnified(mockSatellitePatches);
  
  return {
    wsus: {
      total: wsusPatches.length,
      critical: wsusPatches.filter(p => p.severity === 'Critical').length,
      security: wsusPatches.filter(p => p.category === 'security').length,
      patches: wsusPatches
    },
    satellite: {
      total: satellitePatches.length,
      critical: satellitePatches.filter(p => p.severity === 'Critical').length,
      security: satellitePatches.filter(p => p.category === 'security').length,
      patches: satellitePatches
    }
  };
};