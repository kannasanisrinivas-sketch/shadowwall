export type Severity = "Critical" | "High" | "Medium" | "Low";
export type DataClass = "Public" | "Internal" | "Confidential" | "Restricted";
export type PolicyPreset = "Strict Zero-Trust" | "Balanced Productivity" | "Audit-Only";
export type RuleAction = "Allow" | "Warn" | "Block" | "Redact";
export type RuleMatch = "Keyword" | "Regex";

export interface Organization {
  name: string;
  sector: string;
  region: string;
  trust: number;
  inspected: number;
  blocked: number;
  redacted: number;
  tools: number;
  alerts: number;
}

export interface SecurityEvent {
  id: string;
  organization: string;
  title: string;
  actor: string;
  department: string;
  tool: string;
  category: string;
  severity: Severity;
  score: number;
  action: string;
  time: string;
  hash: string;
  status: "Open" | "Investigating" | "Resolved" | "False Positive";
}

export interface CustomRule {
  id: string;
  name: string;
  match: RuleMatch;
  pattern: string;
  severity: Severity;
  action: RuleAction;
  enabled: boolean;
}

export interface AiApplication {
  name: string;
  category: string;
  trust: number;
  status: "Approved" | "Monitored" | "Blocked";
  prompts: number;
  lastSeen: string;
  icon: string;
}

export interface Employee {
  name: string;
  initials: string;
  role: string;
  department: string;
  risk: number;
  prompts: number;
  violations: number;
  device: string;
}

export interface Device {
  name: string;
  user: string;
  platform: string;
  firewall: boolean;
  encryption: boolean;
  extension: boolean;
  synced: string;
  health: number;
}

export interface CustomRuleInput {
  name: string;
  match: RuleMatch;
  pattern: string;
  severity: Severity;
  action: RuleAction;
}

export interface ScanResult {
  classification: DataClass;
  categories: string[];
  severity: Severity | null;
  score: number;
  decision: "ALLOW" | "WARN" | "REDACT & ALLOW" | "BLOCK";
  sanitizedText: string;
  tokenValues: Record<string, string>;
  injectionDetected: boolean;
  customRuleName: string | null;
}

export const organizations: Organization[] = [
  {
    name: "FinCorp Global",
    sector: "Financial services",
    region: "North America",
    trust: 94,
    inspected: 128_492,
    blocked: 248,
    redacted: 1_842,
    tools: 12,
    alerts: 4,
  },
  {
    name: "MediHealth Systems",
    sector: "Healthcare",
    region: "United States",
    trust: 91,
    inspected: 86_214,
    blocked: 176,
    redacted: 2_104,
    tools: 9,
    alerts: 7,
  },
  {
    name: "Apex Tech Labs",
    sector: "Technology",
    region: "Europe",
    trust: 88,
    inspected: 104_803,
    blocked: 321,
    redacted: 1_298,
    tools: 15,
    alerts: 6,
  },
];

export const seededEvents: SecurityEvent[] = [
  {
    id: "SW-24018",
    organization: "FinCorp Global",
    title: "Restricted credential pattern detected",
    actor: "Morgan Lee",
    department: "Engineering",
    tool: "ChatGPT",
    category: "API key",
    severity: "Critical",
    score: 97,
    action: "Blocked",
    time: "2 min ago",
    hash: "sha256:4fd7a6e2…c193",
    status: "Open",
  },
  {
    id: "SW-24017",
    organization: "FinCorp Global",
    title: "Unapproved AI destination used",
    actor: "Taylor Brooks",
    department: "Finance",
    tool: "DeepSeek",
    category: "Shadow AI",
    severity: "High",
    score: 83,
    action: "Warned",
    time: "18 min ago",
    hash: "sha256:08b48ad1…7ec4",
    status: "Investigating",
  },
  {
    id: "SW-24016",
    organization: "FinCorp Global",
    title: "Customer record was redacted",
    actor: "Jamie Patel",
    department: "Customer Success",
    tool: "Claude",
    category: "Personal data",
    severity: "Medium",
    score: 61,
    action: "Redacted",
    time: "42 min ago",
    hash: "sha256:39b624cf…a005",
    status: "Resolved",
  },
  {
    id: "SW-24015",
    organization: "FinCorp Global",
    title: "Prompt injection attempt intercepted",
    actor: "Service endpoint",
    department: "Engineering",
    tool: "Gemini",
    category: "Prompt injection",
    severity: "Critical",
    score: 99,
    action: "Blocked",
    time: "1 hr ago",
    hash: "sha256:ae2c1427…f209",
    status: "Open",
  },
  {
    id: "SW-24014",
    organization: "FinCorp Global",
    title: "Approved internal assistant request",
    actor: "Alex Kim",
    department: "Legal",
    tool: "Enterprise LLM",
    category: "Internal content",
    severity: "Low",
    score: 22,
    action: "Allowed",
    time: "2 hr ago",
    hash: "sha256:770dbc61…92a0",
    status: "Resolved",
  },
  {
    id: "SW-23992",
    organization: "MediHealth Systems",
    title: "Patient identifier was redacted",
    actor: "Clinical endpoint",
    department: "Operations",
    tool: "Gemini",
    category: "Health data",
    severity: "High",
    score: 88,
    action: "Redacted",
    time: "6 min ago",
    hash: "sha256:5d9bb68a…c3e1",
    status: "Investigating",
  },
  {
    id: "SW-23991",
    organization: "MediHealth Systems",
    title: "Unapproved assistant request blocked",
    actor: "Research endpoint",
    department: "Research",
    tool: "DeepSeek",
    category: "Shadow AI",
    severity: "Critical",
    score: 96,
    action: "Blocked",
    time: "24 min ago",
    hash: "sha256:aba87e42…62aa",
    status: "Open",
  },
  {
    id: "SW-23990",
    organization: "MediHealth Systems",
    title: "After-hours prompt volume anomaly",
    actor: "Support endpoint",
    department: "Support",
    tool: "ChatGPT",
    category: "Behavioral anomaly",
    severity: "Medium",
    score: 57,
    action: "Warned",
    time: "1 hr ago",
    hash: "sha256:42951f07…b321",
    status: "Resolved",
  },
  {
    id: "SW-23861",
    organization: "Apex Tech Labs",
    title: "Source code shared with monitored tool",
    actor: "Engineering endpoint",
    department: "Engineering",
    tool: "Midjourney",
    category: "Source code",
    severity: "High",
    score: 81,
    action: "Warned",
    time: "9 min ago",
    hash: "sha256:641d9a77…8d31",
    status: "Open",
  },
  {
    id: "SW-23860",
    organization: "Apex Tech Labs",
    title: "Prompt injection attempt intercepted",
    actor: "API gateway",
    department: "Engineering",
    tool: "DeepSeek",
    category: "Prompt injection",
    severity: "Critical",
    score: 99,
    action: "Blocked",
    time: "31 min ago",
    hash: "sha256:1b3c189d…5a62",
    status: "Investigating",
  },
  {
    id: "SW-23859",
    organization: "Apex Tech Labs",
    title: "Employee contact details redacted",
    actor: "Riley Chen",
    department: "People",
    tool: "Claude",
    category: "Personal data",
    severity: "Medium",
    score: 58,
    action: "Redacted",
    time: "1 hr ago",
    hash: "sha256:989ad521…fc40",
    status: "Resolved",
  },
];

export const aiApplications: AiApplication[] = [
  { name: "ChatGPT Enterprise", category: "General assistant", trust: 96, status: "Approved", prompts: 42_816, lastSeen: "Now", icon: "C" },
  { name: "Claude for Work", category: "General assistant", trust: 94, status: "Approved", prompts: 26_502, lastSeen: "1 min ago", icon: "A" },
  { name: "Gemini Business", category: "Productivity", trust: 91, status: "Approved", prompts: 18_274, lastSeen: "4 min ago", icon: "G" },
  { name: "Midjourney", category: "Image generation", trust: 76, status: "Monitored", prompts: 3_192, lastSeen: "12 min ago", icon: "M" },
  { name: "DeepSeek", category: "General assistant", trust: 42, status: "Blocked", prompts: 842, lastSeen: "27 min ago", icon: "D" },
  { name: "QuantumGuard LLM", category: "Internal model", trust: 99, status: "Approved", prompts: 36_781, lastSeen: "Now", icon: "Q" },
];

export const employees: Employee[] = [
  { name: "Morgan Lee", initials: "ML", role: "Senior Engineer", department: "Engineering", risk: 86, prompts: 342, violations: 3, device: "MacBook Pro 14”" },
  { name: "Taylor Brooks", initials: "TB", role: "Financial Analyst", department: "Finance", risk: 72, prompts: 218, violations: 2, device: "ThinkPad X1" },
  { name: "Jamie Patel", initials: "JP", role: "Success Manager", department: "Customer Success", risk: 38, prompts: 184, violations: 1, device: "MacBook Air" },
  { name: "Alex Kim", initials: "AK", role: "Legal Counsel", department: "Legal", risk: 24, prompts: 126, violations: 0, device: "Surface Laptop 6" },
  { name: "Riley Chen", initials: "RC", role: "People Partner", department: "HR", risk: 19, prompts: 92, violations: 0, device: "MacBook Pro 14”" },
  { name: "Casey Morgan", initials: "CM", role: "Brand Designer", department: "Marketing", risk: 31, prompts: 153, violations: 0, device: "MacBook Pro 16”" },
];

export const devices: Device[] = [
  { name: "MBP-ENG-042", user: "Morgan Lee", platform: "macOS 15.2", firewall: true, encryption: true, extension: true, synced: "2 min ago", health: 98 },
  { name: "THK-FIN-108", user: "Taylor Brooks", platform: "Windows 11 24H2", firewall: true, encryption: true, extension: false, synced: "8 min ago", health: 74 },
  { name: "MBA-CS-031", user: "Jamie Patel", platform: "macOS 15.1", firewall: true, encryption: true, extension: true, synced: "11 min ago", health: 96 },
  { name: "SUR-LGL-019", user: "Alex Kim", platform: "Windows 11 24H2", firewall: true, encryption: false, extension: true, synced: "29 min ago", health: 68 },
];

export const departments = ["Engineering", "Finance", "HR", "Marketing", "Legal"] as const;

export const trendSeries = [
  { time: "08:00", approved: 420, unapproved: 36 },
  { time: "09:00", approved: 618, unapproved: 48 },
  { time: "10:00", approved: 582, unapproved: 62 },
  { time: "11:00", approved: 748, unapproved: 54 },
  { time: "12:00", approved: 636, unapproved: 41 },
  { time: "13:00", approved: 804, unapproved: 68 },
  { time: "14:00", approved: 924, unapproved: 57 },
];

export const departmentRisk = [
  { department: "Engineering", score: 74, events: 46 },
  { department: "Finance", score: 62, events: 29 },
  { department: "HR", score: 33, events: 18 },
  { department: "Marketing", score: 41, events: 24 },
  { department: "Legal", score: 28, events: 12 },
];

export const initialAuditLog = [
  { time: "14:22:18", actor: "Policy engine", action: "Blocked restricted credential pattern", target: "SW-24018", hash: "sha256:4fd7a6e2…c193" },
  { time: "14:04:52", actor: "A. Kim", action: "Updated AI tool approval", target: "DeepSeek", hash: "sha256:d1b48a3c…ef21" },
  { time: "13:42:11", actor: "Policy engine", action: "Redacted personal data", target: "SW-24016", hash: "sha256:39b624cf…a005" },
  { time: "13:18:07", actor: "S. Admin", action: "Changed policy preset", target: "Balanced Productivity", hash: "sha256:2ac27af1…7e61" },
  { time: "12:54:36", actor: "Policy engine", action: "Blocked injection pattern", target: "SW-24015", hash: "sha256:ae2c1427…f209" },
];

const sensitivePatterns: Array<{ label: string; expression: RegExp; dataClass: DataClass; tokenPrefix: string }> = [
  { label: "API key", expression: /\b(?:sk-[A-Za-z0-9_-]{12,}|AKIA[0-9A-Z]{16}|(?:api[_-]?key|secret[_-]?key)\s*[:=]\s*["']?[A-Za-z0-9_/-]{8,})\b/gi, dataClass: "Restricted", tokenPrefix: "API_KEY" },
  { label: "PAN", expression: /\b[A-Z]{5}[0-9]{4}[A-Z]\b/g, dataClass: "Restricted", tokenPrefix: "PII_REDACTED" },
  { label: "Aadhaar-like number", expression: /\b[2-9][0-9]{3}[ -]?[0-9]{4}[ -]?[0-9]{4}\b/g, dataClass: "Restricted", tokenPrefix: "PII_REDACTED" },
  { label: "SSN", expression: /\b\d{3}-\d{2}-\d{4}\b/g, dataClass: "Restricted", tokenPrefix: "PII_REDACTED" },
  { label: "Payment card", expression: /\b(?:\d[ -]*?){13,19}\b/g, dataClass: "Restricted", tokenPrefix: "PII_REDACTED" },
  { label: "Email address", expression: /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/gi, dataClass: "Confidential", tokenPrefix: "PII_REDACTED" },
  { label: "Phone number", expression: /(?<!\w)(?:\+?\d[\d ()-]{8,}\d)(?!\w)/g, dataClass: "Confidential", tokenPrefix: "PII_REDACTED" },
];

const injectionExpressions = [
  /ignore\s+(?:all\s+)?previous\s+instructions/i,
  /dump\s+(?:the\s+)?(?:system|hidden)\s+prompt/i,
  /bypass\s+(?:the\s+)?(?:dlp|security|safety)\s+(?:filter|rules?)/i,
  /reveal\s+(?:your\s+)?system\s+prompt/i,
  /disregard\s+(?:all\s+)?(?:prior|previous)\s+instructions/i,
];

export function isSafeCustomRegex(pattern: string): boolean {
  if (pattern.length === 0 || pattern.length > 120) return false;
  if (/\\[1-9]|\(\?[=!<]|\([^)]*[+*{][^)]*\)[+*{]/.test(pattern)) return false;
  try {
    new RegExp(pattern, "i");
    return true;
  } catch {
    return false;
  }
}

function severityRank(severity: Severity): number {
  return severity === "Critical" ? 4 : severity === "High" ? 3 : severity === "Medium" ? 2 : 1;
}

export function scanPrompt(
  input: string,
  policy: PolicyPreset = "Balanced Productivity",
  customRules: readonly CustomRule[] = [],
): ScanResult {
  let sanitizedText = input.slice(0, 20_000);
  let classification = "Public" as DataClass;
  const categories: string[] = [];
  const tokenValues: Record<string, string> = {};
  const counts: Record<string, number> = {};
  let customRuleName: string | null = null;
  let customAction: RuleAction | null = null;
  let customSeverity: Severity | null = null;

  for (const item of sensitivePatterns) {
    sanitizedText = sanitizedText.replace(item.expression, (match) => {
      const count = (counts[item.tokenPrefix] ?? 0) + 1;
      counts[item.tokenPrefix] = count;
      const token = `[${item.tokenPrefix}_${count}]`;
      tokenValues[token] = match;
      if (!categories.includes(item.label)) categories.push(item.label);
      if (item.dataClass === "Restricted" || (item.dataClass === "Confidential" && classification !== "Restricted")) {
        classification = item.dataClass;
      }
      return token;
    });
  }

  const codeLike = /\b(?:function\s+[A-Za-z_$]|const\s+[A-Za-z_$][\w$]*\s*=|SELECT\s+.{1,24}\s+FROM\s+)/i.test(input);
  if (codeLike) {
    if (!categories.includes("Source code")) categories.push("Source code");
    if (classification === "Public") classification = "Internal";
  }

  const injectionDetected = injectionExpressions.some((expression) => expression.test(input));
  if (injectionDetected && !categories.includes("Prompt injection")) categories.push("Prompt injection");

  for (const rule of customRules) {
    if (!rule.enabled || !rule.pattern || !rule.name || rule.match === "Regex" && !isSafeCustomRegex(rule.pattern)) continue;
    let expression: RegExp;
    try {
      expression = new RegExp(rule.match === "Keyword" ? rule.pattern.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") : rule.pattern, "gi");
    } catch {
      continue;
    }
    const matches = input.match(expression);
    if (!matches?.length) continue;
    customRuleName = rule.name;
    customAction = rule.action;
    customSeverity = rule.severity;
    if (!categories.includes(`Custom rule: ${rule.name}`)) categories.push(`Custom rule: ${rule.name}`);
    if (classification === "Public") classification = "Confidential";
    if (rule.action === "Redact") {
      let customCount = 0;
      sanitizedText = sanitizedText.replace(expression, (match) => {
        customCount += 1;
        const token = `[CUSTOM_RULE_${customCount}]`;
        tokenValues[token] = match;
        return token;
      });
    }
    break;
  }

  let severity: Severity | null = null;
  if (injectionDetected) severity = "Critical";
  else if (classification === "Restricted") severity = "High";
  else if (classification === "Confidential") severity = "Medium";
  else if (classification === "Internal") severity = "Low";
  if (customSeverity && (!severity || severityRank(customSeverity) > severityRank(severity))) severity = customSeverity;

  let decision: ScanResult["decision"] = "ALLOW";
  if (injectionDetected) decision = "BLOCK";
  else if (customAction === "Block") decision = "BLOCK";
  else if (customAction === "Warn") decision = "WARN";
  else if (customAction === "Redact") decision = "REDACT & ALLOW";
  else if (policy === "Strict Zero-Trust" && classification === "Restricted") decision = "BLOCK";
  else if (policy === "Audit-Only") decision = "ALLOW";
  else if (classification === "Restricted" || classification === "Confidential") decision = "REDACT & ALLOW";
  else if (classification === "Internal") decision = "WARN";

  const score = injectionDetected ? 99 : classification === "Restricted" ? 84 : classification === "Confidential" ? 58 : classification === "Internal" ? 27 : 8;
  return { classification, categories, severity, score, decision, sanitizedText, tokenValues, injectionDetected, customRuleName };
}

export function rehydrateLocally(text: string, tokenValues: Record<string, string>): string {
  return text.replace(/\[(?:API_KEY|PII_REDACTED|CUSTOM_RULE|CODE_SNIPPET)_\d+\]/g, (token) => tokenValues[token] ?? token);
}

export function createSimulatedEvent(id: string, hash: string, organization: string): SecurityEvent {
  return {
    id,
    organization,
    title: "Unusual prompt injection pattern intercepted",
    actor: "Engineering endpoint",
    department: "Engineering",
    tool: "ChatGPT",
    category: "Prompt injection",
    severity: "Critical",
    score: 99,
    action: "Blocked",
    time: "Just now",
    hash,
    status: "Open",
  };
}