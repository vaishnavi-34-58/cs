import fs from "fs";
import path from "path";
import https from "https";

const OUTPUT_DIR = path.resolve(process.cwd(), "public/images/capabilities");
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

// 117 capabilities mapping: { slug, catId, cardIdx, photoId, alt }
export const CAPABILITY_IMAGE_MANIFEST = [
  // 1. ERP SOLUTIONS
  { slug: "erp-solutions", catId: "financial-operations", cardIdx: 0, photoId: "1554224155-6726b3ff858f", alt: "Accounting ledger and corporate financial balance statements" },
  { slug: "erp-solutions", catId: "financial-operations", cardIdx: 1, photoId: "1551836022-d5d88e9218df", alt: "Automated digital banking feeds and payment reconciliation" },
  { slug: "erp-solutions", catId: "financial-operations", cardIdx: 2, photoId: "1450133064473-71024230f91b", alt: "Tax classification audit and regional regulatory compliance documents" },
  { slug: "erp-solutions", catId: "workforce-operations", cardIdx: 0, photoId: "1521737604893-d14cc237f11d", alt: "Corporate human resources team reviewing employee governance records" },
  { slug: "erp-solutions", catId: "workforce-operations", cardIdx: 1, photoId: "1454165804606-c3d57bc86b40", alt: "Integrated payroll calculation and attendance tracking systems" },
  { slug: "erp-solutions", catId: "workforce-operations", cardIdx: 2, photoId: "1552664730-d307ca884978", alt: "Department workforce capacity planning and resource allocation metrics" },
  { slug: "erp-solutions", catId: "supply-chain-procurement", cardIdx: 0, photoId: "1586528116311-ad8dd3c8310d", alt: "Supplier procurement contracts and purchase order workflow verification" },
  { slug: "erp-solutions", catId: "supply-chain-procurement", cardIdx: 1, photoId: "1553413077-190dd305871c", alt: "Automated warehouse inventory tracking and reorder threshold monitoring" },
  { slug: "erp-solutions", catId: "supply-chain-procurement", cardIdx: 2, photoId: "1558494949-ef010cbdcc31", alt: "Enterprise API connectors synchronizing ERP data with external logistics" },

  // 2. WEB APPLICATIONS AND BUSINESS PORTALS
  { slug: "web-applications-and-business-portals", catId: "customer-partner-portals", cardIdx: 0, photoId: "1460925895917-afdab827c52f", alt: "B2B client onboarding interface and secure self-service portal" },
  { slug: "web-applications-and-business-portals", catId: "customer-partner-portals", cardIdx: 1, photoId: "1517245386807-bb43f82c33c4", alt: "Vendor collaboration hub with structured intake profiles" },
  { slug: "web-applications-and-business-portals", catId: "customer-partner-portals", cardIdx: 2, photoId: "1507238691740-187a5b1d37b8", alt: "Self-service document intake queues and status tracking" },
  { slug: "web-applications-and-business-portals", catId: "business-operations", cardIdx: 0, photoId: "1551288049-bebda4e38f71", alt: "Operational task management and case triage console" },
  { slug: "web-applications-and-business-portals", catId: "business-operations", cardIdx: 1, photoId: "1504868584819-f8e8b4b6d7e3", alt: "Real-time delivery milestone and service level agreement dashboard" },
  { slug: "web-applications-and-business-portals", catId: "business-operations", cardIdx: 2, photoId: "1516321318423-f06f85e504b3", alt: "Enterprise role-based access approvals and governance console" },
  { slug: "web-applications-and-business-portals", catId: "system-integrations", cardIdx: 0, photoId: "1555066931-4365d14bab8c", alt: "Enterprise REST and webhook API architecture and connectors" },
  { slug: "web-applications-and-business-portals", catId: "system-integrations", cardIdx: 1, photoId: "1563986768609-322da13575f3", alt: "Single sign-on identity federation and access management security" },
  { slug: "web-applications-and-business-portals", catId: "system-integrations", cardIdx: 2, photoId: "1581291518857-4e27b48ff24e", alt: "Accessible, responsive web user interface across multiple devices" },

  // 3. CUSTOM SOFTWARE DEVELOPMENT
  { slug: "custom-software-development", catId: "workflow-automation", cardIdx: 0, photoId: "1518770660439-4636190af475", alt: "Automated business workflow engine and execution logic" },
  { slug: "custom-software-development", catId: "workflow-automation", cardIdx: 1, photoId: "1507679799987-c73779587ccf", alt: "Policy-enforced decision rules and multi-tier approval routing" },
  { slug: "custom-software-development", catId: "workflow-automation", cardIdx: 2, photoId: "1526374965328-7f61d4dc18c5", alt: "Background data transformation pipelines and event streaming" },
  { slug: "custom-software-development", catId: "integration-middleware", cardIdx: 0, photoId: "1544197150-b99a580bb7a8", alt: "Legacy mainframe and relational database integration bridges" },
  { slug: "custom-software-development", catId: "integration-middleware", cardIdx: 1, photoId: "1526379095098-d400fd0bf935", alt: "Cross-database synchronization with conflict resolution protocols" },
  { slug: "custom-software-development", catId: "integration-middleware", cardIdx: 2, photoId: "1504384308090-c894fdcc538d", alt: "Modular microservices architecture and distributed message queues" },
  { slug: "custom-software-development", catId: "application-modernization", cardIdx: 0, photoId: "1498050108023-c5249f4df085", alt: "Legacy software refactoring and technical debt reduction" },
  { slug: "custom-software-development", catId: "application-modernization", cardIdx: 1, photoId: "1451187580459-43490279c0fa", alt: "Cloud-native re-architecture with containerized infrastructure" },
  { slug: "custom-software-development", catId: "application-modernization", cardIdx: 2, photoId: "1550751827-4bd374c3f58b", alt: "Application security hardening and modern dependency updates" },

  // 4. CLOUD AND INFRASTRUCTURE
  { slug: "cloud-and-infrastructure", catId: "cloud-migration", cardIdx: 0, photoId: "1451187580459-43490279c0fa", alt: "Phased enterprise workload migration to high-performance cloud" },
  { slug: "cloud-and-infrastructure", catId: "cloud-migration", cardIdx: 1, photoId: "1544197150-b99a580bb7a8", alt: "Multi-region high-availability architecture and global data replication" },
  { slug: "cloud-and-infrastructure", catId: "cloud-migration", cardIdx: 2, photoId: "1551288049-bebda4e38f71", alt: "Cloud resource telemetry and cost optimization analytics" },
  { slug: "cloud-and-infrastructure", catId: "devops-automation", cardIdx: 0, photoId: "1618401471353-b98afee0b2eb", alt: "Automated CI/CD build pipelines and zero-downtime deployment" },
  { slug: "cloud-and-infrastructure", catId: "devops-automation", cardIdx: 1, photoId: "1555066931-4365d14bab8c", alt: "Infrastructure as Code automation using reproducible templates" },
  { slug: "cloud-and-infrastructure", catId: "devops-automation", cardIdx: 2, photoId: "1526374965328-7f61d4dc18c5", alt: "Kubernetes container orchestration and automated horizontal scaling" },
  { slug: "cloud-and-infrastructure", catId: "reliability-security", cardIdx: 0, photoId: "1504384308090-c894fdcc538d", alt: "24/7 network operations centre monitoring and real-time incident alerting" },
  { slug: "cloud-and-infrastructure", catId: "reliability-security", cardIdx: 1, photoId: "1558494949-ef010cbdcc31", alt: "Automated multi-tier cloud backups and disaster recovery rehearsals" },
  { slug: "cloud-and-infrastructure", catId: "reliability-security", cardIdx: 2, photoId: "1563986768609-322da13575f3", alt: "Network perimeter firewalls, private VPC subnets, and access isolation" },

  // 5. SOFTWARE TESTING AND MAINTENANCE
  { slug: "software-testing-and-maintenance", catId: "qa-automation", cardIdx: 0, photoId: "1516321318423-f06f85e504b3", alt: "Automated regression test suites validating critical software paths" },
  { slug: "software-testing-and-maintenance", catId: "qa-automation", cardIdx: 1, photoId: "1531403009284-440f080d1e12", alt: "End-to-end user journey validation and visual regression testing" },
  { slug: "software-testing-and-maintenance", catId: "qa-automation", cardIdx: 2, photoId: "1512941937669-90a1b58e7e9c", alt: "Cross-device and browser matrix compatibility verification" },
  { slug: "software-testing-and-maintenance", catId: "performance-security-testing", cardIdx: 0, photoId: "1504868584819-f8e8b4b6d7e3", alt: "Scalability load testing measuring concurrent peak system throughput" },
  { slug: "software-testing-and-maintenance", catId: "performance-security-testing", cardIdx: 1, photoId: "1550751827-4bd374c3f58b", alt: "Automated security penetration audits and vulnerability scanning" },
  { slug: "software-testing-and-maintenance", catId: "performance-security-testing", cardIdx: 2, photoId: "1555066931-4365d14bab8c", alt: "API schema validation and backward compatibility contract testing" },
  { slug: "software-testing-and-maintenance", catId: "ongoing-maintenance", cardIdx: 0, photoId: "1526379095098-d400fd0bf935", alt: "Scheduled dependency updates and critical security patches" },
  { slug: "software-testing-and-maintenance", catId: "ongoing-maintenance", cardIdx: 1, photoId: "1498050108023-c5249f4df085", alt: "Production defect triage and rapid hotfix deployment" },
  { slug: "software-testing-and-maintenance", catId: "ongoing-maintenance", cardIdx: 2, photoId: "1551288049-bebda4e38f71", alt: "Relational database index optimization and slow query remediation" },

  // 6. DIGITAL TRANSFORMATION
  { slug: "digital-transformation", catId: "process-modernization", cardIdx: 0, photoId: "1531482615713-2afd69097998", alt: "Digitizing manual paper records into structured electronic workflows" },
  { slug: "digital-transformation", catId: "process-modernization", cardIdx: 1, photoId: "1454165804606-c3d57bc86b40", alt: "Operational bottleneck analysis and workflow streamlining" },
  { slug: "digital-transformation", catId: "process-modernization", cardIdx: 2, photoId: "1522071820081-009f0129c71c", alt: "Inter-departmental workspaces unifying operational communication" },
  { slug: "digital-transformation", catId: "legacy-migration", cardIdx: 0, photoId: "1552664730-d307ca884978", alt: "Phased enterprise modernization plan with clear delivery milestones" },
  { slug: "digital-transformation", catId: "legacy-migration", cardIdx: 1, photoId: "1504868584819-f8e8b4b6d7e3", alt: "Historical data cleansing and automated schema migration" },
  { slug: "digital-transformation", catId: "legacy-migration", cardIdx: 2, photoId: "1450133064473-71024230f91b", alt: "Dual-run system validation ensuring zero transactional loss during cutover" },
  { slug: "digital-transformation", catId: "adoption-governance", cardIdx: 0, photoId: "1450133064473-71024230f91b", alt: "Standard operating procedures converted into searchable digital guides" },
  { slug: "digital-transformation", catId: "adoption-governance", cardIdx: 1, photoId: "1517245386807-bb43f82c33c4", alt: "Interactive team training and system enablement workshops" },
  { slug: "digital-transformation", catId: "adoption-governance", cardIdx: 2, photoId: "1460925895917-afdab827c52f", alt: "Executive KPI dashboards tracking enterprise transformation metrics" },

  // 7. MEDICAL CODING AND BILLING
  { slug: "medical-coding-and-billing", catId: "coding-accuracy", cardIdx: 0, photoId: "1576091160399-112ba8d25d1d", alt: "Clinical documentation review and ICD-10 medical chart coding" },
  { slug: "medical-coding-and-billing", catId: "coding-accuracy", cardIdx: 1, photoId: "1584515979956-d9f6e5d09982", alt: "Surgical and specialty procedure record auditing" },
  { slug: "medical-coding-and-billing", catId: "coding-accuracy", cardIdx: 2, photoId: "1582750433449-648ed127bb54", alt: "Physician clinical documentation query and clarification workflows" },
  { slug: "medical-coding-and-billing", catId: "claims-management", cardIdx: 0, photoId: "1505751172876-fa1923c5c528", alt: "Automated electronic claim scrubbing prior to payer submission" },
  { slug: "medical-coding-and-billing", catId: "claims-management", cardIdx: 1, photoId: "1554224155-8d04cb21cd6c", alt: "Daily electronic remittance posting and payment reconciliation" },
  { slug: "medical-coding-and-billing", catId: "claims-management", cardIdx: 2, photoId: "1584982751601-97dcc096659c", alt: "Secondary and tertiary insurance crossover claims processing" },
  { slug: "medical-coding-and-billing", catId: "denial-resolution", cardIdx: 0, photoId: "1516549655169-df83a0774514", alt: "Payer claim denial root-cause analysis and categorization" },
  { slug: "medical-coding-and-billing", catId: "denial-resolution", cardIdx: 1, photoId: "1584432810601-6c7f27d2362b", alt: "Structured clinical appeals and supporting documentation submission" },
  { slug: "medical-coding-and-billing", catId: "denial-resolution", cardIdx: 2, photoId: "1554224155-6726b3ff858f", alt: "Aging accounts receivable resolution and payer follow-up" },

  // 8. HEALTHCARE SUPPORT
  { slug: "healthcare-support", catId: "patient-access", cardIdx: 0, photoId: "1519494026892-80bbd2d6fd0d", alt: "Patient appointment coordination and clinical schedule management" },
  { slug: "healthcare-support", catId: "patient-access", cardIdx: 1, photoId: "1576091160550-2173dba999ef", alt: "Digital patient intake and demographic registration entry" },
  { slug: "healthcare-support", catId: "patient-access", cardIdx: 2, photoId: "1584515979956-d9f6e5d09982", alt: "Automated patient appointment notifications and clinic reminders" },
  { slug: "healthcare-support", catId: "prior-auth-verification", cardIdx: 0, photoId: "1584982751601-97dcc096659c", alt: "Real-time insurance coverage and benefits eligibility verification" },
  { slug: "healthcare-support", catId: "prior-auth-verification", cardIdx: 1, photoId: "1582750433449-648ed127bb54", alt: "Diagnostic imaging and procedure prior authorization coordination" },
  { slug: "healthcare-support", catId: "prior-auth-verification", cardIdx: 2, photoId: "1576765608535-5f04d1e3f289", alt: "Patient financial responsibility estimation and clearance" },
  { slug: "healthcare-support", catId: "health-records-coordination", cardIdx: 0, photoId: "1576091160399-112ba8d25d1d", alt: "Electronic medical records indexing and digital chart triage" },
  { slug: "healthcare-support", catId: "health-records-coordination", cardIdx: 1, photoId: "1584432810601-6c7f27d2362b", alt: "HIPAA-compliant medical release of information handling" },
  { slug: "healthcare-support", catId: "health-records-coordination", cardIdx: 2, photoId: "1505751172876-fa1923c5c528", alt: "Specialist referral routing and post-consultation tracking" },

  // 9. DATA ENTRY AND DOCUMENT PROCESSING
  { slug: "data-entry-and-document-processing", catId: "document-ingestion", cardIdx: 0, photoId: "1568667256549-094345857637", alt: "High-volume batch document scanning and intake preparation" },
  { slug: "data-entry-and-document-processing", catId: "document-ingestion", cardIdx: 1, photoId: "1544716278-ca5e3f4abd8c", alt: "OCR optical character recognition and automated field extraction" },
  { slug: "data-entry-and-document-processing", catId: "document-ingestion", cardIdx: 2, photoId: "1586281380349-632531db7ed4", alt: "Multi-page document splitting and automated barcode classification" },
  { slug: "data-entry-and-document-processing", catId: "verification-cleansing", cardIdx: 0, photoId: "1551836022-d5d88e9218df", alt: "Dual-operator data comparison and quality control verification" },
  { slug: "data-entry-and-document-processing", catId: "verification-cleansing", cardIdx: 1, photoId: "1526379095098-d400fd0bf935", alt: "Database record normalization and postal address standardization" },
  { slug: "data-entry-and-document-processing", catId: "verification-cleansing", cardIdx: 2, photoId: "1450133064473-71024230f91b", alt: "Structured legacy record transcription and validation" },
  { slug: "data-entry-and-document-processing", catId: "secure-archiving", cardIdx: 0, photoId: "1450133064473-71024230f91b", alt: "Long-term compliance PDF/A digital archiving and storage" },
  { slug: "data-entry-and-document-processing", catId: "secure-archiving", cardIdx: 1, photoId: "1554224155-6726b3ff858f", alt: "Automated redaction of personally identifiable and financial data" },
  { slug: "data-entry-and-document-processing", catId: "secure-archiving", cardIdx: 2, photoId: "1555066931-4365d14bab8c", alt: "Standardized XML and JSON structured data export packages" },

  // 10. BANKING KYC OPERATIONS
  { slug: "banking-kyc-operations", catId: "customer-kyc", cardIdx: 0, photoId: "1589829545856-d10d557cf95f", alt: "Biometric passport and government identity document verification" },
  { slug: "banking-kyc-operations", catId: "customer-kyc", cardIdx: 1, photoId: "1507679799987-c73779587ccf", alt: "Corporate ultimate beneficial owner registry due diligence" },
  { slug: "banking-kyc-operations", catId: "customer-kyc", cardIdx: 2, photoId: "1454165804606-c3d57bc86b40", alt: "Periodic banking account remediation and profile refresh" },
  { slug: "banking-kyc-operations", catId: "sanctions-aml", cardIdx: 0, photoId: "1551288049-bebda4e38f71", alt: "Global sanctions, OFAC lists, and politically exposed persons screening" },
  { slug: "banking-kyc-operations", catId: "sanctions-aml", cardIdx: 1, photoId: "1504868584819-f8e8b4b6d7e3", alt: "Automated adverse media scans across international regulatory news" },
  { slug: "banking-kyc-operations", catId: "sanctions-aml", cardIdx: 2, photoId: "1589829545856-d10d557cf95f", alt: "False-positive screening adjudication and formal audit records" },
  { slug: "banking-kyc-operations", catId: "account-operations", cardIdx: 0, photoId: "1554224155-8d04cb21cd6c", alt: "Institutional account opening documentation and signature verifications" },
  { slug: "banking-kyc-operations", catId: "account-operations", cardIdx: 1, photoId: "1450133064473-71024230f91b", alt: "Tamper-evident regulatory audit trail documentation" },
  { slug: "banking-kyc-operations", catId: "account-operations", cardIdx: 2, photoId: "1460925895917-afdab827c52f", alt: "Dynamic risk-based customer profiling and transaction limit models" },

  // 11. MORTGAGE OPERATIONS
  { slug: "mortgage-operations", catId: "loan-setup", cardIdx: 0, photoId: "1560518883-ce09059eeffa", alt: "Residential mortgage loan application and documentation intake" },
  { slug: "mortgage-operations", catId: "loan-setup", cardIdx: 1, photoId: "1450133064473-71024230f91b", alt: "Initial loan disclosures and regulatory compliance document stacking" },
  { slug: "mortgage-operations", catId: "loan-setup", cardIdx: 2, photoId: "1554224155-6726b3ff858f", alt: "Pre-underwriting loan file completeness and accuracy review" },
  { slug: "mortgage-operations", catId: "income-asset-verification", cardIdx: 0, photoId: "1554224155-8d04cb21cd6c", alt: "W-2 tax form and IRS tax transcript income calculation" },
  { slug: "mortgage-operations", catId: "income-asset-verification", cardIdx: 1, photoId: "1551836022-d5d88e9218df", alt: "Borrower bank statement down payment sourcing and asset review" },
  { slug: "mortgage-operations", catId: "income-asset-verification", cardIdx: 2, photoId: "1460925895917-afdab827c52f", alt: "Credit report liability reconciliation and debt calculation" },
  { slug: "mortgage-operations", catId: "title-closing-support", cardIdx: 0, photoId: "1582407947304-fd86f028f716", alt: "Title commitment review and real estate property lien clearance" },
  { slug: "mortgage-operations", catId: "title-closing-support", cardIdx: 1, photoId: "1560520653-9e0e4c89eb11", alt: "Real estate property appraisal review and quality verification" },
  { slug: "mortgage-operations", catId: "title-closing-support", cardIdx: 2, photoId: "1589829545856-d10d557cf95f", alt: "Post-closing document audit and county trailing deed recording" },

  // 12. MUTUAL FUND OPERATIONS
  { slug: "mutual-fund-operations", catId: "trade-processing", cardIdx: 0, photoId: "1611974789855-9c2a0a7236a3", alt: "Institutional mutual fund share subscription and redemption entry" },
  { slug: "mutual-fund-operations", catId: "trade-processing", cardIdx: 1, photoId: "1590283603385-17ffb3a7f29f", alt: "Net Asset Value (NAV) pricing validation and order timing verification" },
  { slug: "mutual-fund-operations", catId: "trade-processing", cardIdx: 2, photoId: "1551288049-bebda4e38f71", alt: "Shareholder multi-class fund exchange and portfolio switching" },
  { slug: "mutual-fund-operations", catId: "cash-reconciliation", cardIdx: 0, photoId: "1554224155-6726b3ff858f", alt: "Daily fund custody cash and custodian bank account reconciliation" },
  { slug: "mutual-fund-operations", catId: "cash-reconciliation", cardIdx: 1, photoId: "1551836022-d5d88e9218df", alt: "Fund securities holding verification and position balance audits" },
  { slug: "mutual-fund-operations", catId: "cash-reconciliation", cardIdx: 2, photoId: "1460925895917-afdab827c52f", alt: "Portfolio dividend entitlement and distribution accounting schedules" },
  { slug: "mutual-fund-operations", catId: "investor-servicing", cardIdx: 0, photoId: "1507679799987-c73779587ccf", alt: "Official mutual fund shareholder register and ownership ledger" },
  { slug: "mutual-fund-operations", catId: "investor-servicing", cardIdx: 1, photoId: "1454165804606-c3d57bc86b40", alt: "Periodic investor performance statements and holding reports" },
  { slug: "mutual-fund-operations", catId: "investor-servicing", cardIdx: 2, photoId: "1450133064473-71024230f91b", alt: "International FATCA and CRS tax compliance documentation" },

  // 13. BACK-OFFICE SUPPORT
  { slug: "back-office-support", catId: "financial-admin", cardIdx: 0, photoId: "1554224155-6726b3ff858f", alt: "Corporate accounts payable and vendor invoice matching" },
  { slug: "back-office-support", catId: "financial-admin", cardIdx: 1, photoId: "1554224155-8d04cb21cd6c", alt: "Customer billing generation and accounts receivable ledger maintenance" },
  { slug: "back-office-support", catId: "financial-admin", cardIdx: 2, photoId: "1450133064473-71024230f91b", alt: "Corporate expense report verification and receipt audits" },
  { slug: "back-office-support", catId: "crm-data-hygiene", cardIdx: 0, photoId: "1460925895917-afdab827c52f", alt: "Enterprise CRM account records and contact data enrichment" },
  { slug: "back-office-support", catId: "crm-data-hygiene", cardIdx: 1, photoId: "1526379095098-d400fd0bf935", alt: "Customer database deduplication and record cleansing" },
  { slug: "back-office-support", catId: "crm-data-hygiene", cardIdx: 2, photoId: "1551288049-bebda4e38f71", alt: "Commercial product catalog and pricing matrix governance" },
  { slug: "back-office-support", catId: "operational-coordination", cardIdx: 0, photoId: "1521791136064-7986c2920216", alt: "Operational ticket queue management and priority triage" },
  { slug: "back-office-support", catId: "operational-coordination", cardIdx: 1, photoId: "1586528116311-ad8dd3c8310d", alt: "Vendor correspondence and supply shipment logistics coordination" },
  { slug: "back-office-support", catId: "operational-coordination", cardIdx: 2, photoId: "1568667256549-094345857637", alt: "Corporate records administration and compliance file archive" },
];

function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(destPath) && fs.statSync(destPath).size > 1000) {
      // already exists and valid
      return resolve(false);
    }
    const tempPath = destPath + ".tmp";
    const file = fs.createWriteStream(tempPath);
    https.get(url, { timeout: 10000 }, (res) => {
      if (res.statusCode !== 200) {
        file.close();
        if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
        return reject(new Error(`Failed with status ${res.statusCode} for ${url}`));
      }
      res.pipe(file);
      file.on("finish", () => {
        file.close();
        fs.renameSync(tempPath, destPath);
        resolve(true);
      });
    }).on("error", (err) => {
      file.close();
      if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
      reject(err);
    });
  });
}

async function run() {
  console.log(`Starting download of ${CAPABILITY_IMAGE_MANIFEST.length} capability images...`);
  let downloadedCount = 0;
  let skippedCount = 0;
  let failedCount = 0;

  // Process in batches of 6 for rapid download without hitting rate limits
  const BATCH_SIZE = 6;
  for (let i = 0; i < CAPABILITY_IMAGE_MANIFEST.length; i += BATCH_SIZE) {
    const batch = CAPABILITY_IMAGE_MANIFEST.slice(i, i + BATCH_SIZE);
    await Promise.all(
      batch.map(async (item) => {
        const filename = `${item.slug}-${item.catId}-${item.cardIdx}.jpg`;
        const destPath = path.join(OUTPUT_DIR, filename);
        const url = `https://images.unsplash.com/photo-${item.photoId}?w=800&auto=format&fit=crop&q=80`;
        try {
          const downloaded = await downloadFile(url, destPath);
          if (downloaded) downloadedCount++;
          else skippedCount++;
        } catch (e) {
          console.error(`Error downloading ${filename}:`, e.message);
          failedCount++;
        }
      })
    );
  }

  console.log(`Finished! Downloaded: ${downloadedCount}, Skipped: ${skippedCount}, Failed: ${failedCount}`);
}

run();
