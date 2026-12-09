// Single source of truth for the home page. CVnew.md mirrors this content in print form.

export const PERSON = {
  name: 'Hassān Ali',
  title: 'DevSecOps Engineer',
  location: 'Islamabad, Pakistan · Remote (UTC+5)',
  email: 'haxsenmail@gmail.com',
  telegram: 'https://t.me/haxsen',
  linkedin: 'https://www.linkedin.com/in/haxsen/',
  github: 'https://github.com/haxsen',
  site: 'https://haxsen.github.io',
  cvPdf: '/HassanAliDevSecOpsEngineerCV.pdf',
}

export const HERO_STATS = [
  { value: '6+ yrs', label: 'Production engineering, 3+ of them in Web3' },
  { value: '$5k/mo', label: 'Cloud spend cut at Puffer Finance by removing unused AWS services' },
  { value: '99.9%', label: 'Uptime SLO across 7+ production services at Puffer Finance' },
  { value: '0 keys', label: 'Private keys in my release pipelines: deploys sign inside AWS KMS via OIDC' },
]

export interface SecurityProject {
  id: string
  name: string
  repo: string
  oneLiner: string
  stops: string
  highlights: { title: string; body: string }[]
  verified: string[]
  stack: string[]
}

export const SECURITY_PROJECTS: SecurityProject[] = [
  {
    id: 'pipeline',
    name: 'Automated Web3 DevSecOps Pipeline',
    repo: 'https://github.com/Haxsen/automated-web3-devsecops-pipeline',
    oneLiner:
      'A GitHub Actions security gauntlet for smart contracts and the Terraform that deploys them. One required check, Security gate, blocks every merge and deploy until all gates pass.',
    stops: 'Leaked keys · vulnerable contracts · cloud misconfiguration · poisoned CI',
    highlights: [
      {
        title: 'Scanner canaries',
        body: 'Every run feeds Slither, Mythril and Gitleaks a known-bad input and fails if they miss it. Building them exposed Mythril exiting 0 on a crash: a naive gate would have stayed green while analysing nothing.',
      },
      {
        title: 'Keyless deployments',
        body: 'The deployer’s secp256k1 key is generated inside AWS KMS and can never be exported. CI gets 15-minute credentials through GitHub OIDC and signs inside KMS.',
      },
      {
        title: 'Web3 policy as code',
        body: 'Rego guardrails generic scanners lack: secp256k1 key specs, separation of duties (no principal both administers and signs), exact OIDC subjects with no wildcards.',
      },
      {
        title: 'A pipeline that secures itself',
        body: 'permissions: {} by default, actions pinned to commit SHAs, images by digest, hash-locked Python tooling, harden-runner egress auditing, Dependabot with a cooldown.',
      },
    ],
    verified: [
      '23/23 Foundry tests · 10k-run fuzz · 4 invariants',
      '100% line & branch coverage',
      'Slither 0 findings · canary 3/3',
      'Mythril 0 issues · SWC-107/115 canary',
      'Checkov 80 passed · 0 failed',
      '23/23 OPA policy tests',
    ],
    stack: ['GitHub Actions', 'Foundry', 'Slither', 'Mythril', 'TruffleHog', 'Gitleaks', 'Checkov', 'TFLint', 'OPA / Conftest', 'AWS KMS', 'OIDC', 'zizmor'],
  },
  {
    id: 'node-infra',
    name: 'Hardened Ethereum Node Infrastructure',
    repo: 'https://github.com/Haxsen/secure-eth-node-infra---terraform-and-k8s',
    oneLiner:
      'geth + Lighthouse execution and consensus clients and a validator on AWS EKS, built security-first: a public JSON-RPC behind four layers of DDoS defence, and validator keys that never touch disk in plaintext.',
    stops: 'RPC abuse & DDoS · validator key theft · slashing · lateral movement',
    highlights: [
      {
        title: 'RPC defence in depth',
        body: 'AWS WAF → ALB (TLS 1.3) → an OpenResty/Lua JSON-RPC firewall with hashed API keys, per-IP and per-tenant rate limits, a method allowlist and eth_getLogs range caps → default-deny NetworkPolicies.',
      },
      {
        title: 'Validator key custody',
        body: 'Secrets Manager + KMS → Secrets Store CSI → tmpfs only. The KMS policy denies decrypt to all but the validator’s IRSA role; key custodians can write keys but never read them back.',
      },
      {
        title: 'Slashing protection',
        body: 'Single-replica StatefulSet (a rolling-update surge would double-sign), doppelganger protection, and a validator that fails closed when its slashing database is missing.',
      },
      {
        title: 'Trust zones',
        body: 'Separate system, edge and signing node groups on Bottlerocket with IMDSv2. Signing nodes hold no AWS credentials and have no internet egress.',
      },
    ],
    verified: [
      'Checkov 978 checks · 0 failed',
      '44/44 Rego unit tests',
      'Mutation test: 10/10 misconfigs caught',
      '37/37 RPC gateway tests',
      '24/24 validator key-path tests',
      '74/74 manifests valid (kubeconform)',
    ],
    stack: ['Terraform', 'AWS EKS', 'WAFv2', 'KMS', 'Secrets Manager', 'Kubernetes', 'OpenResty / Lua', 'geth', 'Lighthouse', 'OPA', 'Checkov', 'Bottlerocket'],
  },
  {
    id: 'release-engine',
    name: 'Multi-Chain Release & Key Management Engine',
    repo: 'https://github.com/Haxsen/automated-multi_chain-smartcontract-release-and-key-management-engine',
    oneLiner:
      'Deploys one contract to Ethereum, Arbitrum and Optimism at a single deterministic address, signed inside an AWS KMS HSM, policy-gated before any credential exists, verified on-chain and on Etherscan, and recorded under a quantum-safe signature.',
    stops: 'Deployer key compromise · wrong-chain signing · tampered or forged release records · silent takeover',
    highlights: [
      {
        title: 'HSM-backed signing',
        body: 'A non-exportable secp256k1 KMS key; Foundry signs through --aws. The key policy denies kms:Sign to everyone except the release role, and key admins cannot sign.',
      },
      {
        title: 'Pre-flight refusal',
        body: 'Chain-id check, gas ceiling, signer pinning, balance check and simulation run before anything is signed. Point an RPC at the wrong chain and the engine refuses to sign.',
      },
      {
        title: 'Quantum-safe, tamper-evident records',
        body: 'Every release manifest is signed twice: keyless with cosign, and with ML-DSA-65 (NIST FIPS 204) from a non-exportable KMS key, checked against a public key pinned in the repo. Records go to an S3 Object Lock (WORM) ledger; forging one means breaking both signatures.',
      },
      {
        title: 'Detection & drift',
        body: 'A daily job verifies the baseline record’s ML-DSA signature, re-checks bytecode, owner and pause state on every chain and opens an incident on drift. EventBridge → SNS alerts on every kms:Sign and key-policy change.',
      },
    ],
    verified: [
      'Real 3-chain end-to-end release in CI',
      '100 engine tests incl. real ML-DSA · 45 OPA tests',
      '28 Solidity tests · 4 stateful invariants',
      'Checkov 128 passed · 0 failed',
      'Idempotent re-runs · forged-record, drift & wrong-chain tests',
    ],
    stack: ['Foundry', 'Python', 'Terraform', 'AWS KMS', 'ML-DSA (FIPS 204)', 'IAM OIDC', 'Secrets Manager', 'S3 Object Lock', 'EventBridge', 'OPA', 'cosign / Sigstore', 'Etherscan V2'],
  },
]

export const CAPABILITIES = [
  {
    area: 'CI/CD & supply chain',
    items: ['GitHub Actions hardening', 'OIDC, no stored cloud keys', 'TruffleHog & Gitleaks (custom Web3 rules)', 'cosign / Sigstore + post-quantum ML-DSA signing', 'SHA pinning, zizmor, harden-runner'],
  },
  {
    area: 'Cloud & IaC security',
    items: ['Terraform (AWS, GCP)', 'IAM least privilege, KMS, Secrets Manager', 'OPA / Conftest policy as code', 'Checkov, TFLint', 'WAF, private EKS, VPC design'],
  },
  {
    area: 'Smart contract security',
    items: ['Slither static analysis', 'Mythril symbolic execution', 'Foundry fuzz & invariant testing', 'Coverage gates & inline triage', 'Reentrancy / access-control review'],
  },
  {
    area: 'Web3 infrastructure',
    items: ['Execution & consensus clients, validators', 'RPC gateways & rate limiting', 'Kubernetes NetworkPolicies', 'OP Stack L2 rollups, Blockscout', 'Multisig, EigenLayer, liquid staking'],
  },
]

export const LANGUAGES = ['TypeScript', 'Python', 'Go', 'Solidity', 'Rust', 'Bash', 'C#', 'Java', 'PHP', 'SQL']
export const PLATFORM = ['Docker', 'Kubernetes', 'AWS', 'GCP', 'Azure', 'Nginx', 'PostgreSQL', 'Redis', 'Grafana', 'Promtail', 'Jenkins', 'GitLab CI']

export interface Certification {
  /** Official badge name, exactly as Credly issues it */
  name: string
  /** Short display name */
  short: string
  issuer: string
  /** ISO date the badge was issued (from Credly) */
  date: string
  issued: string
  /** Public Credly record; anyone can verify the badge here */
  url: string
  /** Badge artwork, copied into /public/badges */
  image: string
  covers: string
  /** Project on this page that uses the skill. Leave it out until one does. */
  appliedIn?: { label: string; href: string }
}

// Newest first. Add new badges here; the home page, JSON-LD and hero strip read from this list.
// Keep CVnew.md and cv/cv.html in step, then reprint the PDF (see README).
export const CERTIFICATIONS: Certification[] = [
  {
    name: 'Quantum-Safe Encryption Essentials',
    short: 'Quantum-Safe Encryption Essentials',
    issuer: 'IBM',
    date: '2026-12-05',
    issued: 'Dec 2026',
    url: 'https://www.credly.com/badges/68e57298-e844-43d2-92e9-104ae443266a',
    image: '/badges/ibm-quantum-safe-encryption-essentials.png',
    covers: 'Today’s symmetric and public-key encryption, why quantum computers threaten it, which algorithms are quantum-safe and how organisations migrate to them.',
    appliedIn: { label: 'ML-DSA-signed release records', href: '#release-engine' },
  },
  {
    name: 'AWS Knowledge: Security Champion – Training Badge',
    short: 'AWS Security Champion',
    issuer: 'Amazon Web Services Training and Certification',
    date: '2026-12-04',
    issued: 'Dec 2026',
    url: 'https://www.credly.com/badges/3bcd686f-82d2-41fe-97cf-ff38b7c4defe',
    image: '/badges/aws-security-champion.png',
    covers: 'AWS IAM, Key Management Service, the shared responsibility model, threat modelling and security governance.',
    appliedIn: { label: 'Keyless deploys signed in AWS KMS', href: '#pipeline' },
  },
  {
    name: 'LFD121: Developing Secure Software',
    short: 'Developing Secure Software (LFD121)',
    issuer: 'The Linux Foundation · OpenSSF',
    date: '2026-11-28',
    issued: 'Nov 2026',
    url: 'https://www.credly.com/badges/1cce995d-ffce-4787-8f59-97466e1743db',
    image: '/badges/lfd121-developing-secure-software.png',
    covers: 'Secure design principles, supply-chain evaluation, security verification and handling vulnerability reports.',
    appliedIn: { label: 'Defence in depth for a public RPC', href: '#node-infra' },
  },
  {
    name: 'LFS182: Securing Your Software Supply Chain with Sigstore',
    short: 'Software Supply Chain with Sigstore (LFS182)',
    issuer: 'The Linux Foundation · OpenSSF',
    date: '2026-11-23',
    issued: 'Nov 2026',
    url: 'https://www.credly.com/badges/9fd301a1-79ae-4632-ae68-a0a814b26429',
    image: '/badges/lfs182-sigstore.png',
    covers: 'Signing and verifying software with Sigstore: Cosign, Fulcio certificates and the Rekor transparency log.',
    appliedIn: { label: 'cosign-signed release manifests', href: '#release-engine' },
  },
]

export interface Role {
  company: string
  url?: string
  title: string
  period: string
  mode: string
  bullets: string[]
  tech?: string
}

export const EXPERIENCE: Role[] = [
  {
    company: 'Haxsen',
    title: 'DevSecOps Engineer',
    period: 'Feb 2026 – Present',
    mode: 'Independent',
    bullets: [
      'Open-sourced three Web3 DevSecOps reference builds: a smart-contract security pipeline, hardened Ethereum node infrastructure on EKS, and a multi-chain KMS release engine.',
      'Built hxQuant, an ML trading engine: a research pipeline on seven years of market data with walk-forward training and a 20-check audit of every simulated trade. Live with real money on isolated Bybit sub-accounts since Nov 2026.',
      'Designing hxSLST, an ERC-4626 vault that allocates ETH across liquid-staking tokens, and an LST performance dashboard (Go, Next.js, Terraform).',
    ],
    tech: 'Terraform, AWS, GitHub Actions, Foundry, Solidity, Python, Go, Next.js',
  },
  {
    company: 'Puffer Finance',
    url: 'https://puffer.fi',
    title: 'Site Reliability Engineer · Backend / DevOps',
    period: 'Mar 2024 – Feb 2026',
    mode: 'Remote',
    bullets: [
      'Restored stuck EigenLayer withdrawals after the previous backend team left: rebuilt the withdrawal service with the smart contract team and wrote a scheduled TypeScript task runner (Docker on AWS ECS, EventBridge) with Slack logging and alarms. It ran daily with no missed runs for 7 months.',
      'Took a funded operations wallet’s key out of engineers’ reach: a new key in an isolated Secrets Manager secret, readable only by the admin and the one service that signs with it.',
      'After the Bybit hack, replaced shared database logins with a Slack app: request, manager approval, then a temporary, auto-expiring database user, with every grant logged.',
      'Cut cloud spend by $5,000/month by removing unused AWS services (MSK, OpenSearch, idle EC2, Managed Blockchain); later moved the backend to GCP in Terraform under a Google Cloud grant.',
      'Ran 7+ services across staging and production (ECS, EC2, Lambda) against 99.9% uptime SLOs.',
      'Deployed the UniFi testnet: an OP Stack L2 rollup with a Blockscout explorer, on EC2 behind a load balancer (ACM TLS), with Nginx and Docker Compose.',
    ],
    tech: 'TypeScript, Python, Node.js, PostgreSQL, Docker, AWS, GCP, Terraform, GitHub Actions, Grafana, Prometheus, Ethers.js, EigenLayer, multisig',
  },
  {
    company: 'Curfluffle · World War 0x',
    url: 'https://www.worldwar0x.com/',
    title: 'Software Engineer · Backend / DevOps',
    period: 'Jan 2023 – Mar 2024',
    mode: 'Remote',
    bullets: [
      'Built the backend and release infrastructure for World War 0x, a multiplayer shooter with Solana wallet and NFT features, shipped on PC (Steam, with an auto-updating launcher), WebGL, iOS and Android.',
      'Kept third-party API keys off the game client with a PHP proxy, and added logging to catch cheaters in sponsored tournaments.',
      'Raised runtime performance 135% through profiling and optimisation; led a team of four.',
    ],
    tech: 'Solana, Helius RPC, Metaplex, IPFS, PHP, MySQL, C#, Unity',
  },
  {
    company: 'Government of Pakistan (R&D)',
    title: 'Computer Engineer · Full-stack',
    period: 'Oct 2020 – Jan 2023',
    mode: 'Hybrid',
    bullets: [
      'Designed two weapon-training simulators (ATGM and sniper rifle) with custom Arduino and MPU6050 sensor hardware; inducted into service, saving over $1M, with 95%+ user satisfaction.',
    ],
    tech: 'C++, C#, Unity, SQLite, Arduino',
  },
  {
    company: 'Colto SRL',
    url: 'https://www.colto.com/',
    title: 'Freelance Engineer',
    period: 'Oct 2021 – Jan 2023',
    mode: 'Remote · Part-time',
    bullets: ['Developed Scooby-Doo Funfair Scare for Cartoon Network UK; cut load times about 5x with Addressables.'],
  },
  {
    company: 'Google Summer of Code · XWiki',
    url: 'https://summerofcode.withgoogle.com/archive/2020/projects/4840319801098240/',
    title: 'Open-source Contributor',
    period: 'May – Sep 2020',
    mode: 'Remote',
    bullets: ['Built the GitHub Importer extension (Java) with Jenkins CI and 87% test coverage.'],
  },
]

export const OTHER_WORK = [
  {
    name: 'LST Analytics Dashboard',
    desc: 'Ethereum liquid-staking token performance tracker. Go backend, Next.js frontend, Terraform infra.',
    links: [
      { label: 'Live', url: 'https://eth-staking-analytics-frontend.onrender.com/' },
      { label: 'Source', url: 'https://github.com/Haxsen/HxnETHstakingAnalyticsApp' },
    ],
  },
  {
    name: 'Puffer UniFi testnet',
    desc: 'OP Stack L2 rollup with a Blockscout explorer, deployed and operated at Puffer Finance.',
    links: [
      { label: 'Explorer', url: 'https://testnet-unifi-explorer.puffer.fi/' },
      { label: 'About', url: 'https://www.puffer.fi/unifi' },
    ],
  },
  {
    name: 'Puffer withdrawal service',
    desc: 'Scheduled smart-contract callers that automate ETH withdrawals for the protocol.',
    links: [{ label: 'Docs', url: 'https://docs.puffer.fi/protocol/overview#puffer-walkthrough-' }],
  },
  {
    name: 'Simple Bank',
    desc: 'Solidity contracts with Python and Rust backend services.',
    links: [
      { label: 'Contracts', url: 'https://github.com/Haxsen/solidity_blockchain_contracts' },
      { label: 'Python', url: 'https://github.com/Haxsen/python_rest_api' },
      { label: 'Rust', url: 'https://github.com/Haxsen/rust_blockchain_service' },
    ],
  },
  {
    name: 'XWiki GitHub Importer',
    desc: 'Google Summer of Code extension that imports GitHub pages and wikis.',
    links: [{ label: 'Source', url: 'https://github.com/xwiki-contrib/application-github-importer' }],
  },
  {
    name: 'World War 0x',
    desc: 'Cross-platform multiplayer shooter with Solana blockchain features.',
    links: [{ label: 'Website', url: 'https://www.worldwar0x.com/' }],
  },
]

export const EDUCATION = {
  degree: 'BSc Computer Engineering',
  school: 'National University of Sciences and Technology (NUST), Islamabad',
}
