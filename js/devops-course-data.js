// Curriculum data for DEVOPS: ZERO TO ADVANCED
(function () {
  const DURATIONS = [
    '22:00', '24:00', '25:00', '26:00',
    '24:00', '25:00', '22:00', '23:00',
    '26:00', '24:00', '25:00', '26:00',
    '25:00', '24:00', '28:00', '25:00',
    '26:00', '25:00', '24:00', '26:00',
    '28:00', '26:00', '27:00', '30:00'
  ];

  const LESSONS = [
    {
      moduleName: 'MODULE 1: Introduction to DevOps & Linux Foundations',
      title: '1. Introduction to DevOps, SDLC, CI/CD & DevSecOps Culture',
      objectives: [
        'Understand how DevOps bridges Development and Operations teams',
        'Trace the Software Delivery Lifecycle (Plan, Code, Build, Test, Release, Deploy, Monitor)',
        'Identify key DORA metrics: Deployment Frequency, Lead Time, MTTR, Change Failure Rate'
      ],
      topics: [
        ['00:00 – 05:00', 'Traditional Silos vs. DevOps Collaboration'],
        ['05:00 – 11:00', 'Continuous Integration, Delivery, and Deployment'],
        ['11:00 – 17:00', 'DORA Metrics & CALMS Framework'],
        ['17:00 – 22:00', 'DevSecOps Shift-Left Mindset & Assignment']
      ],
      demo: 'git commit -m "feat: add health endpoint" && git push origin main\n# Triggers automated build -> test -> security scan -> deploy',
      takeaways: [
        'DevOps combines culture, automation, measurement, and sharing to ship reliable software faster.',
        'Shifting testing and security left catches defects early when they are cheapest to fix.'
      ],
      assignment: 'Map the release workflow of an app you use and identify 3 manual steps that CI/CD can automate.',
      conceptQ: ['Which four metrics are known as DORA metrics?', 'Deployment Frequency, Lead Time, MTTR, and Change Failure Rate', 'CPU, RAM, Disk, and Bandwidth', 'HTML, CSS, JS, and SQL', 'Tabs, Spaces, Comments, and Commits']
    },
    {
      moduleName: 'MODULE 1: Introduction to DevOps & Linux Foundations',
      title: '2. Linux Essentials: File System, Permissions, Processes & Shell Scripting',
      objectives: [
        'Navigate the Linux filesystem and inspect logs, processes, and disk usage',
        'Manage file ownership and permissions with chmod and chown',
        'Write safe bash scripts with set -euo pipefail'
      ],
      topics: [
        ['00:00 – 06:00', 'Linux Directory Hierarchy (/etc, /var/log, /usr, /home)'],
        ['06:00 – 12:00', 'Users, Groups, chmod & chown Permissions'],
        ['12:00 – 18:00', 'Process Management (ps, top, systemctl, journalctl)'],
        ['18:00 – 24:00', 'Writing Production-Safe Bash Scripts']
      ],
      demo: '#!/usr/bin/env bash\nset -euo pipefail\ndf -h / && systemctl is-active nginx',
      takeaways: [
        'Use chmod 750 or 644 following least-privilege permissions rather than 777.',
        'Always start automation scripts with set -euo pipefail so failures stop immediately.'
      ],
      assignment: 'Write a bash script that checks disk usage and logs a warning if usage exceeds 80%.',
      conceptQ: ['What does `set -euo pipefail` do in a bash script?', 'Exits on errors, unset variables, and pipeline failures', 'Installs Docker automatically', 'Grants root access to all users', 'Disables terminal output']
    },
    {
      moduleName: 'MODULE 1: Introduction to DevOps & Linux Foundations',
      title: '3. Networking Fundamentals: DNS, TCP/IP, HTTP, SSH & Firewalls',
      objectives: [
        'Explain how DNS resolution, TCP handshakes, and TLS/HTTPS work',
        'Debug connectivity with curl, dig, ss/netstat, and traceroute',
        'Configure SSH key-based authentication and firewall rules'
      ],
      topics: [
        ['00:00 – 06:00', 'IP Addressing, Subnets, Ports & TCP vs. UDP'],
        ['06:00 – 12:00', 'DNS Records (A, AAAA, CNAME, TXT) & TLS Certificates'],
        ['12:00 – 19:00', 'SSH Keys, Bastion Hosts & Firewall Allowlists'],
        ['19:00 – 25:00', 'Debugging 502/504 & Timeout Errors with curl/dig']
      ],
      demo: 'ssh -i ~/.ssh/id_ed25519 deploy@203.0.113.10\ncurl -I https://api.example.com/health',
      takeaways: [
        'Never expose SSH (port 22) or database ports publicly without firewall restrictions or a VPN/bastion.',
        'curl -v and dig are essential first tools when diagnosing production connectivity issues.'
      ],
      assignment: 'Use curl -I and dig on a public domain to inspect its DNS A record and HTTP response headers.',
      conceptQ: ['Which DNS record maps a domain name to an IPv4 address?', 'A record', 'MX record', 'TXT record', 'PTR record']
    },
    {
      moduleName: 'MODULE 1: Introduction to DevOps & Linux Foundations',
      title: '4. Git & GitHub Workflows: Branching, Rebasing, PRs & GitOps',
      objectives: [
        'Use feature branches, pull requests, and protected main branches',
        'Understand merge vs. rebase and resolve merge conflicts cleanly',
        'Apply GitOps principles where Git is the single source of truth'
      ],
      topics: [
        ['00:00 – 06:00', 'Git Internals: Commits, Branches, Tags & Remotes'],
        ['06:00 – 13:00', 'Trunk-Based Development vs. GitFlow'],
        ['13:00 – 20:00', 'Interactive Rebase, Cherry-Pick & Conflict Resolution'],
        ['20:00 – 26:00', 'Branch Protection Rules & GitOps Foundations']
      ],
      demo: 'git checkout -b feat/ci-pipeline\ngit add .github/workflows/ci.yml\ngit commit -m "ci: add build and test workflow"',
      takeaways: [
        'Protect main branches with required PR reviews and passing CI status checks.',
        'In GitOps, infrastructure and deployment state are declared in Git and reconciled automatically.'
      ],
      assignment: 'Create a feature branch, make two commits, and open a Pull Request with a clear checklist.',
      conceptQ: ['What is the core principle of GitOps?', 'Git serves as the single source of truth for declarative infrastructure and deployments', 'Storing binary videos inside .git/hooks', 'Disabling pull requests on main', 'Editing production servers directly over FTP']
    },
    {
      moduleName: 'MODULE 2: Containers & Docker Mastery',
      title: '5. Containers vs. VMs & Docker Architecture',
      objectives: [
        'Compare Virtual Machines and OS-level Containers (namespaces & cgroups)',
        'Understand Docker Engine, images, layers, and container lifecycle',
        'Run, inspect, and clean up containers using the Docker CLI'
      ],
      topics: [
        ['00:00 – 06:00', 'Hypervisors & VMs vs. Linux Namespaces & cgroups'],
        ['06:00 – 12:00', 'Docker Daemon, CLI, Images & Union Filesystem Layers'],
        ['12:00 – 18:00', 'docker run, ps, logs, exec, stop, rm'],
        ['18:00 – 24:00', 'Container Portability Across Dev, Staging & Prod']
      ],
      demo: 'docker run -d --name web -p 8080:80 nginx:alpine\ndocker logs -f web',
      takeaways: [
        'Containers share the host OS kernel, making them much lighter and faster to start than VMs.',
        'Images are immutable templates; containers are running instances of an image.'
      ],
      assignment: 'Run an nginx:alpine container on port 8080, inspect its logs, and remove it cleanly.',
      conceptQ: ['Which Linux kernel features isolate and limit container resources?', 'Namespaces and cgroups', 'BIOS and UEFI', 'Registry keys and DLLs', 'CSS Grid and Flexbox']
    },
    {
      moduleName: 'MODULE 2: Containers & Docker Mastery',
      title: '6. Writing Production Dockerfiles & Multi-Stage Builds',
      objectives: [
        'Write clean Dockerfiles using layer caching effectively',
        'Use multi-stage builds to shrink image sizes and remove build tools',
        'Run containers as a non-root user and exclude junk with .dockerignore'
      ],
      topics: [
        ['00:00 – 06:00', 'Dockerfile Instructions: FROM, WORKDIR, COPY, RUN, CMD'],
        ['06:00 – 13:00', 'Layer Caching: Ordering Dependencies Before Source Code'],
        ['13:00 – 19:00', 'Multi-Stage Builds for Minimal Runtime Images'],
        ['19:00 – 25:00', 'Non-Root Users & .dockerignore Security']
      ],
      demo: 'FROM node:20-alpine AS build\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nRUN npm run build',
      takeaways: [
        'Copy dependency manifests (package.json/requirements.txt) before app source code to maximize cache hits.',
        'Multi-stage builds keep compilers and dev dependencies out of production images.'
      ],
      assignment: 'Convert a single-stage Node or Python Dockerfile into a multi-stage build with a non-root USER.',
      conceptQ: ['Why should you copy package.json and run npm ci before copying the rest of the source code?', 'To preserve Docker layer caching when only source files change', 'To run the app as root', 'To bypass .dockerignore', 'To increase image size']
    },
    {
      moduleName: 'MODULE 2: Containers & Docker Mastery',
      title: '7. Docker Networking, Volumes & Persistent Storage',
      objectives: [
        'Differentiate bridge, host, and none Docker network drivers',
        'Persist database data using named volumes vs. bind mounts',
        'Enable service-to-service DNS discovery on user-defined bridge networks'
      ],
      topics: [
        ['00:00 – 06:00', 'Bridge Networks & Container-to-Container DNS'],
        ['06:00 – 12:00', 'Named Volumes vs. Bind Mounts vs. tmpfs'],
        ['12:00 – 17:00', 'Port Publishing (-p) & Internal-Only Services'],
        ['17:00 – 22:00', 'Backing Up and Inspecting Docker Volumes']
      ],
      demo: 'docker network create app-net\ndocker volume create pg-data\ndocker run -d --network app-net -v pg-data:/var/lib/postgresql/data postgres:16-alpine',
      takeaways: [
        'Container filesystems are ephemeral—store stateful database data in named volumes.',
        'User-defined bridge networks automatically resolve container names via embedded DNS.'
      ],
      assignment: 'Create a custom bridge network and connect an API container to a Postgres container by service name.',
      conceptQ: ['How should stateful database files be persisted in Docker?', 'Named volumes', 'In-memory container layers', 'Dockerfile ENV variables', 'docker logs']
    },
    {
      moduleName: 'MODULE 2: Containers & Docker Mastery',
      title: '8. Docker Compose: Multi-Container Apps & Local Environments',
      objectives: [
        'Define multi-service applications in compose.yaml',
        'Configure environment variables, healthchecks, and depends_on',
        'Manage local dev stacks with docker compose up/down/logs'
      ],
      topics: [
        ['00:00 – 06:00', 'Anatomy of compose.yaml (services, networks, volumes)'],
        ['06:00 – 12:00', 'Healthchecks & depends_on with condition: service_healthy'],
        ['12:00 – 18:00', 'Secrets & .env Configuration in Compose'],
        ['18:00 – 23:00', 'Debugging Multi-Service Startup Order']
      ],
      demo: 'services:\n  api:\n    build: .\n    ports: ["3000:3000"]\n    depends_on:\n      db:\n        condition: service_healthy',
      takeaways: [
        'depends_on with service_healthy waits until a database is actually ready, not just started.',
        'Keep secrets out of compose.yaml by referencing environment files excluded from Git.'
      ],
      assignment: 'Write a compose.yaml running a web app, Redis cache, and Postgres database with healthchecks.',
      conceptQ: ['What does `condition: service_healthy` in Docker Compose ensure?', 'The dependent service waits until the target container healthcheck passes', 'The container runs with root privileges', 'All volumes are deleted on startup', 'Ports are randomized']
    },
    {
      moduleName: 'MODULE 3: CI/CD Automation & Testing Pipelines',
      title: '9. Continuous Integration Principles & Automated Testing',
      objectives: [
        'Design fast, deterministic CI pipelines (lint, unit test, build, integration)',
        'Understand test pyramids and fail-fast feedback loops',
        'Prevent flaky builds with pinned dependencies and clean environments'
      ],
      topics: [
        ['00:00 – 07:00', 'CI Core Loop: Commit -> Lint -> Test -> Package'],
        ['07:00 – 14:00', 'The Testing Pyramid: Unit, Integration & E2E Tests'],
        ['14:00 – 20:00', 'Dependency Pinning & Reproducible Builds'],
        ['20:00 – 26:00', 'Handling Flaky Tests & Pipeline Caching']
      ],
      demo: 'npm ci && npm run lint && npm test -- --ci && npm run build',
      takeaways: [
        'Use lockfile-strict installs (npm ci / pip install -r) so CI matches local builds.',
        'Run fast checks (lint and unit tests) first to fail fast and save compute.'
      ],
      assignment: 'Add a lint and unit test script to a sample repo and verify it fails on a deliberate syntax error.',
      conceptQ: ['Why use `npm ci` instead of `npm install` in CI pipelines?', 'It installs exact versions from package-lock.json cleanly and fails on mismatches', 'It skips all tests', 'It publishes packages to npm automatically', 'It deletes node_modules after running']
    },
    {
      moduleName: 'MODULE 3: CI/CD Automation & Testing Pipelines',
      title: '10. GitHub Actions: Workflows, Triggers, Secrets & Matrix Builds',
      objectives: [
        'Author .github/workflows/*.yml files with push and pull_request triggers',
        'Use jobs, steps, caching, matrix strategies, and GitHub Secrets',
        'Scope GITHUB_TOKEN permissions using least privilege'
      ],
      topics: [
        ['00:00 – 06:00', 'Workflow Syntax: on, jobs, runs-on, steps, uses, run'],
        ['06:00 – 12:00', 'Caching Dependencies & Matrix Testing Across Versions'],
        ['12:00 – 18:00', 'GitHub Secrets, Environments & Approval Gates'],
        ['18:00 – 24:00', 'Least-Privilege GITHUB_TOKEN & Reusable Workflows']
      ],
      demo: 'on: [push, pull_request]\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: npm test',
      takeaways: [
        'Never hardcode API keys in workflow YAML—store them in GitHub Secrets.',
        'Restrict permissions: contents: read at the workflow level and elevate only where needed.'
      ],
      assignment: 'Create a GitHub Actions workflow that runs tests on Node 20 and Node 22 using a matrix strategy.',
      conceptQ: ['Where should sensitive tokens and deployment keys be stored for GitHub Actions?', 'GitHub Actions Secrets', 'Plaintext inside README.md', 'Inside .gitattributes', 'In client-side HTML comments']
    },
    {
      moduleName: 'MODULE 3: CI/CD Automation & Testing Pipelines',
      title: '11. Artifact Registries, Container Security Scanning & SBOMs',
      objectives: [
        'Tag and push immutable container images to GHCR, ECR, or Docker Hub',
        'Scan images for CVEs using Trivy or Grype before deployment',
        'Generate Software Bills of Materials (SBOMs) and sign artifacts'
      ],
      topics: [
        ['00:00 – 06:00', 'Semantic Versioning, Git SHA Tags vs. :latest'],
        ['06:00 – 13:00', 'Pushing Images to GHCR / Cloud Registries'],
        ['13:00 – 19:00', 'Vulnerability Scanning with Trivy in CI'],
        ['19:00 – 25:00', 'SBOMs & Image Signing (Cosign) for Supply Chain Security']
      ],
      demo: 'docker build -t ghcr.io/org/app:${GITHUB_SHA::7} .\ntrivy image --exit-code 1 --severity CRITICAL ghcr.io/org/app:${GITHUB_SHA::7}',
      takeaways: [
        'Tag production images with immutable Git commit SHAs or digests rather than mutable :latest tags.',
        'Fail CI builds when CRITICAL vulnerabilities are detected in base images or packages.'
      ],
      assignment: 'Run Trivy against an image locally or in CI and upgrade the base image to resolve reported CVEs.',
      conceptQ: ['Why should production deployments avoid relying on the `:latest` image tag?', 'It is mutable and makes rollbacks and reproducible deployments unreliable', 'Docker cannot pull :latest', 'It encrypts the container', 'It disables HTTP ports']
    },
    {
      moduleName: 'MODULE 3: CI/CD Automation & Testing Pipelines',
      title: '12. Deployment Strategies: Blue-Green, Canary & Rolling Updates',
      objectives: [
        'Compare Recreate, Rolling, Blue-Green, and Canary deployment strategies',
        'Design zero-downtime database migrations alongside app rollouts',
        'Automate fast rollbacks when error rates or latency spike'
      ],
      topics: [
        ['00:00 – 07:00', 'Rolling Updates & Readiness Gates'],
        ['07:00 – 13:00', 'Blue-Green Deployments for Instant Cutover & Rollback'],
        ['13:00 – 20:00', 'Canary Releases & Progressive Traffic Shifting'],
        ['20:00 – 26:00', 'Backward-Compatible Schema Migrations (Expand-Contract)']
      ],
      demo: '# Canary traffic split: 90% stable (v1), 10% canary (v2)\nkubectl set image deployment/api-canary api=ghcr.io/org/api:v2',
      takeaways: [
        'Canary releases limit blast radius by exposing new versions to a small percentage of traffic first.',
        'Use expand-and-contract database migrations so old and new app versions work simultaneously.'
      ],
      assignment: 'Write a deployment comparison table choosing Blue-Green vs. Canary for an e-commerce checkout API.',
      conceptQ: ['Which deployment strategy routes a small percentage (e.g. 5–10%) of live traffic to the new version first?', 'Canary deployment', 'Recreate deployment', 'Manual FTP upload', 'Cold backup']
    },
    {
      moduleName: 'MODULE 4: Kubernetes & Container Orchestration',
      title: '13. Kubernetes Architecture: Control Plane, Nodes, Pods & Services',
      objectives: [
        'Explain Control Plane components (API Server, etcd, Scheduler, Controller Manager)',
        'Understand Worker Node components (kubelet, kube-proxy, container runtime)',
        'Distinguish Pods, Services (ClusterIP, NodePort, LoadBalancer), and Namespaces'
      ],
      topics: [
        ['00:00 – 07:00', 'Control Plane: kube-apiserver, etcd, kube-scheduler'],
        ['07:00 – 13:00', 'Worker Nodes: kubelet, kube-proxy & CRI'],
        ['13:00 – 19:00', 'Pods & Why Pods Are Ephemeral'],
        ['19:00 – 25:00', 'Services & Label Selectors for Stable Networking']
      ],
      demo: 'kubectl get nodes\nkubectl get pods -A\nkubectl describe svc web-service',
      takeaways: [
        'All cluster state is stored in etcd and accessed exclusively through the kube-apiserver.',
        'Services provide stable virtual IPs and DNS names in front of ephemeral Pods.'
      ],
      assignment: 'Draw the request path from kube-apiserver to a Pod and inspect cluster resources with kubectl.',
      conceptQ: ['Which Kubernetes component stores the entire cluster state as a key-value database?', 'etcd', 'kube-proxy', 'coredns', 'docker-compose']
    },
    {
      moduleName: 'MODULE 4: Kubernetes & Container Orchestration',
      title: '14. Deployments, ReplicaSets, ConfigMaps & Secrets',
      objectives: [
        'Manage stateless workloads declaratively with Deployments and ReplicaSets',
        'Decouple configuration from images using ConfigMaps and Secrets',
        'Perform declarative rollouts and rollbacks with kubectl'
      ],
      topics: [
        ['00:00 – 06:00', 'Deployment YAML: replicas, selector, template'],
        ['06:00 – 12:00', 'How ReplicaSets Self-Heal Failed Pods'],
        ['12:00 – 18:00', 'Injecting ConfigMaps & Secrets as Env Vars or Volume Mounts'],
        ['18:00 – 24:00', 'kubectl rollout status & kubectl rollout undo']
      ],
      demo: 'kubectl apply -f k8s/deployment.yaml\nkubectl rollout status deployment/edunova-api\nkubectl rollout undo deployment/edunova-api',
      takeaways: [
        'Never bake environment-specific config or secrets into container images.',
        'Kubernetes Secrets are base64-encoded by default—enable encryption at rest or use an external secret store.'
      ],
      assignment: 'Create a Deployment manifest with 3 replicas referencing a ConfigMap for LOG_LEVEL.',
      conceptQ: ['Which command reverts a Kubernetes Deployment to its previous revision?', 'kubectl rollout undo deployment/<name>', 'kubectl delete node', 'docker system prune', 'git init']
    },
    {
      moduleName: 'MODULE 4: Kubernetes & Container Orchestration',
      title: '15. Ingress, Autoscaling (HPA), Liveness & Readiness Probes',
      objectives: [
        'Route external HTTP/HTTPS traffic using Ingress controllers and TLS',
        'Configure CPU/memory requests, limits, and HorizontalPodAutoscaler (HPA)',
        'Prevent dropped requests using readinessProbe and livenessProbe'
      ],
      topics: [
        ['00:00 – 07:00', 'Ingress Controllers & Path/Host-Based Routing'],
        ['07:00 – 14:00', 'Resource Requests vs. Limits & QoS Classes'],
        ['14:00 – 21:00', 'HorizontalPodAutoscaler (HPA) & Metrics Server'],
        ['21:00 – 28:00', 'Readiness, Liveness & Startup Probes']
      ],
      demo: 'readinessProbe:\n  httpGet: { path: /health, port: 3000 }\n  initialDelaySeconds: 5\n  periodSeconds: 10',
      takeaways: [
        'Readiness probes control whether a Pod receives Service traffic; liveness probes restart wedged Pods.',
        'Always set CPU/memory requests so the scheduler and HPA can make accurate placement and scaling decisions.'
      ],
      assignment: 'Add readinessProbe, livenessProbe, and resource requests/limits to a Kubernetes Deployment.',
      conceptQ: ['What happens when a Pod fails its `readinessProbe`?', 'Kubernetes removes the Pod IP from Service endpoints until it passes again', 'The entire cluster shuts down', 'The node is deleted', 'The container image is rebuilt']
    },
    {
      moduleName: 'MODULE 4: Kubernetes & Container Orchestration',
      title: '16. Helm Charts & Package Management in Kubernetes',
      objectives: [
        'Understand Helm charts, templates, values.yaml, and releases',
        'Customize deployments per environment (dev, staging, prod) with values files',
        'Install, upgrade, and roll back Helm releases safely'
      ],
      topics: [
        ['00:00 – 06:00', 'Why Helm? Templating Repeated Kubernetes YAML'],
        ['06:00 – 13:00', 'Chart Structure: Chart.yaml, values.yaml, templates/'],
        ['13:00 – 19:00', 'helm template, helm lint & helm upgrade --install'],
        ['19:00 – 25:00', 'Managing Environment Overrides cleanly']
      ],
      demo: 'helm upgrade --install edunova ./charts/edunova -f values-prod.yaml --namespace prod --create-namespace',
      takeaways: [
        'Run helm lint and helm template in CI to catch YAML and Go-template errors before deploying.',
        'Keep one chart template and swap environment-specific values files.'
      ],
      assignment: 'Create a minimal Helm chart with configurable replicaCount and image.tag in values.yaml.',
      conceptQ: ['Which Helm command renders templates locally without applying them to a cluster?', 'helm template', 'helm destroy', 'kubectl exec', 'docker build']
    },
    {
      moduleName: 'MODULE 5: Infrastructure as Code, Cloud & Observability',
      title: '17. Infrastructure as Code with Terraform: Providers, State & Modules',
      objectives: [
        'Write declarative HCL resources using Terraform providers and variables',
        'Manage remote state securely with locking (S3/GCS + lock)',
        'Follow the init -> plan -> apply workflow and organize reusable modules'
      ],
      topics: [
        ['00:00 – 07:00', 'Imperative Scripts vs. Declarative IaC'],
        ['07:00 – 14:00', 'HCL Basics: provider, resource, variable, output'],
        ['14:00 – 20:00', 'Terraform State, Drift Detection & Remote State Locking'],
        ['20:00 – 26:00', 'Reusable Terraform Modules & PR Plan Reviews']
      ],
      demo: 'terraform init\nterraform plan -out=tfplan\nterraform apply tfplan',
      takeaways: [
        'Always review terraform plan output before applying changes to production.',
        'Store terraform.tfstate in encrypted remote storage with state locking—never commit state files to Git.'
      ],
      assignment: 'Write a Terraform configuration with variables and outputs to provision a cloud storage bucket.',
      conceptQ: ['Why should Terraform state be stored remotely with locking instead of in Git?', 'State files can contain sensitive values and locking prevents concurrent corrupting writes', 'Terraform cannot read local files', 'Git deletes .tf files', 'It speeds up CSS rendering']
    },
    {
      moduleName: 'MODULE 5: Infrastructure as Code, Cloud & Observability',
      title: '18. Configuration Management & Cloud Foundations (AWS / GCP / Azure)',
      objectives: [
        'Understand core cloud building blocks: VPC, Subnets, IAM, Compute, Managed DBs',
        'Compare immutable infrastructure (images/containers) vs. config management (Ansible)',
        'Design multi-AZ high-availability architectures'
      ],
      topics: [
        ['00:00 – 07:00', 'Cloud Regions, Availability Zones & VPC Subnets (Public/Private)'],
        ['07:00 – 13:00', 'IAM Roles, Policies & Workload Identity'],
        ['13:00 – 19:00', 'Ansible Playbooks & Idempotent Configuration'],
        ['19:00 – 25:00', 'High Availability & Managed Cloud Services']
      ],
      demo: '- name: Ensure nginx is installed and running\n  ansible.builtin.service:\n    name: nginx\n    state: started\n    enabled: true',
      takeaways: [
        'Place databases and internal services in private subnets with no direct public IP.',
        'Idempotency means running an automation step multiple times produces the same desired state.'
      ],
      assignment: 'Sketch a 2-AZ cloud VPC diagram showing public load balancers and private app/DB subnets.',
      conceptQ: ['What does "idempotent" mean in infrastructure automation?', 'Running the same operation multiple times yields the exact same end state without side effects', 'Deleting all servers on every run', 'Running commands only once per year', 'Disabling IAM permissions']
    },
    {
      moduleName: 'MODULE 5: Infrastructure as Code, Cloud & Observability',
      title: '19. Monitoring & Metrics with Prometheus and Grafana',
      objectives: [
        'Instrument applications with the Four Golden Signals (Latency, Traffic, Errors, Saturation)',
        'Understand Prometheus pull-based scraping and PromQL queries',
        'Build actionable Grafana dashboards and threshold alerts'
      ],
      topics: [
        ['00:00 – 06:00', 'Metrics vs. Logs vs. Traces (Three Pillars of Observability)'],
        ['06:00 – 12:00', 'The Four Golden Signals & RED/USE Methods'],
        ['12:00 – 18:00', 'Prometheus /metrics Endpoint & PromQL Basics'],
        ['18:00 – 24:00', 'Grafana Dashboards & Alert Fatigue Prevention']
      ],
      demo: 'rate(http_requests_total{status=~"5.."}[5m]) / rate(http_requests_total[5m])',
      takeaways: [
        'Alert on symptoms that impact users (high 5xx error rate or latency) rather than noisy CPU spikes alone.',
        'Prometheus scrapes /metrics endpoints on a configured interval using service discovery.'
      ],
      assignment: 'Write a PromQL expression to calculate the 5-minute 5xx error rate percentage for an API.',
      conceptQ: ['What are the Four Golden Signals of monitoring?', 'Latency, Traffic, Errors, and Saturation', 'Git, Docker, Helm, and Bash', 'HTML, CSS, JS, and DOM', 'RAM, Swap, BIOS, and USB']
    },
    {
      moduleName: 'MODULE 5: Infrastructure as Code, Cloud & Observability',
      title: '20. Centralized Logging, Distributed Tracing & Incident Response',
      objectives: [
        'Emit structured JSON logs with correlation/request IDs',
        'Trace requests across microservices using OpenTelemetry',
        'Run blameless postmortems and write actionable runbooks'
      ],
      topics: [
        ['00:00 – 07:00', 'Structured JSON Logging vs. Unstructured Plaintext'],
        ['07:00 – 13:00', 'Log Aggregation Pipelines (Fluent Bit / Loki / ELK)'],
        ['13:00 – 20:00', 'OpenTelemetry Spans & Distributed Trace Context'],
        ['20:00 – 26:00', 'Incident Triage, Runbooks & Blameless Postmortems']
      ],
      demo: 'console.log(JSON.stringify({ level: "error", requestId, route: "/api/login", status: 500 }));',
      takeaways: [
        'Structured JSON logs with a requestId let you filter and correlate failures across services in seconds.',
        'Blameless postmortems focus on fixing system gaps and safeguards rather than blaming individuals.'
      ],
      assignment: 'Draft a 1-page incident runbook for a 502 Bad Gateway alert on a production API.',
      conceptQ: ['Why include a `requestId` in structured JSON logs?', 'To trace and correlate a single user request across multiple services and log lines', 'To compress video files', 'To bypass TLS encryption', 'To skip unit tests']
    },
    {
      moduleName: 'MODULE 6: DevSecOps & Real-World Production Projects',
      title: '21. DevSecOps: Secret Management, IAM Least Privilege & Policy as Code',
      objectives: [
        'Eliminate hardcoded secrets with Vault, Cloud Secret Manager, and OIDC',
        'Apply Policy as Code (OPA / Kyverno) to block insecure Kubernetes manifests',
        'Automate SAST, DAST, and dependency auditing in CI/CD'
      ],
      topics: [
        ['00:00 – 07:00', 'Secret Rotation & Keyless CI Auth via OIDC'],
        ['07:00 – 14:00', 'SAST, Dependency Scanning & Pre-Commit Secret Hooks'],
        ['14:00 – 21:00', 'Policy as Code with OPA / Kyverno Admission Controls'],
        ['21:00 – 28:00', 'Least-Privilege IAM & Audit Logging']
      ],
      demo: '# GitHub Actions OIDC: short-lived cloud credentials with zero static keys\npermissions:\n  id-token: write\n  contents: read',
      takeaways: [
        'Use OIDC federation between CI and cloud providers instead of long-lived static access keys.',
        'Admission policies catch misconfigurations (like privileged containers) before they enter the cluster.'
      ],
      assignment: 'Add a secret-scanning pre-commit check and define one OPA/Kyverno rule disallowing root containers.',
      conceptQ: ['How does OIDC improve CI/CD cloud authentication security?', 'It issues short-lived tokens per workflow run instead of storing static long-lived keys', 'It disables HTTPS', 'It stores passwords in localStorage', 'It grants admin access to everyone']
    },
    {
      moduleName: 'MODULE 6: DevSecOps & Real-World Production Projects',
      title: '22. Site Reliability Engineering (SRE): SLIs, SLOs, SLAs & Error Budgets',
      objectives: [
        'Define measurable SLIs, realistic SLOs, and contractual SLAs',
        'Use error budgets to balance feature velocity and reliability work',
        'Automate toil and practice chaos/resilience testing'
      ],
      topics: [
        ['00:00 – 07:00', 'SLI vs. SLO vs. SLA with Real Numbers'],
        ['07:00 – 14:00', 'Calculating and Spending Error Budgets'],
        ['14:00 – 20:00', 'Eliminating Toil Through Self-Service Automation'],
        ['20:00 – 26:00', 'Resilience: Retries, Backoff, Circuit Breakers & Chaos Testing']
      ],
      demo: '// 99.9% monthly SLO = 0.1% error budget (~43.2 minutes of downtime/month)',
      takeaways: [
        '100% uptime is rarely the right target—error budgets quantify acceptable risk for shipping features.',
        'When the error budget is exhausted, pause risky feature releases and prioritize reliability fixes.'
      ],
      assignment: 'Define 2 SLIs and 1 monthly SLO with its calculated error budget for an online learning platform.',
      conceptQ: ['If a service has a 99.9% availability SLO over 30 days, what is its error budget?', '0.1% (~43.2 minutes)', '10% (~3 days)', '0% (zero errors allowed)', '50% (~15 days)']
    },
    {
      moduleName: 'MODULE 6: DevSecOps & Real-World Production Projects',
      title: '23. Capstone Project 1: End-to-End CI/CD Pipeline to Kubernetes',
      objectives: [
        'Containerize a full-stack service with a multi-stage Dockerfile',
        'Build a GitHub Actions pipeline that tests, scans with Trivy, and pushes to GHCR',
        'Deploy to Kubernetes with Helm, readiness probes, and automated rollback'
      ],
      topics: [
        ['00:00 – 07:00', 'Project Architecture & Repository Layout'],
        ['07:00 – 14:00', 'Multi-Stage Dockerfile + Non-Root Hardening'],
        ['14:00 – 21:00', 'CI/CD Pipeline: Test -> Build -> Scan -> Push'],
        ['21:00 – 27:00', 'Helm Deployment to Kubernetes & Verification']
      ],
      demo: 'git tag v1.0.0 && git push origin v1.0.0\n# CI builds -> Trivy scans -> pushes image -> helm upgrade --atomic',
      takeaways: [
        'helm upgrade --atomic automatically rolls back if new Pods fail readiness checks.',
        'Combining CI checks, image scanning, and declarative K8s manifests creates a repeatable release pipeline.'
      ],
      assignment: 'Combine a Dockerfile, GitHub Actions workflow, and Helm chart into a complete deployable repository.',
      conceptQ: ['What does the `--atomic` flag do during `helm upgrade`?', 'Automatically rolls back the release if the upgrade fails or pods do not become ready', 'Deletes the entire namespace', 'Skips all Kubernetes probes', 'Forces root user execution']
    },
    {
      moduleName: 'MODULE 6: DevSecOps & Real-World Production Projects',
      title: '24. Capstone Project 2: Multi-Environment Terraform + Observability Stack',
      objectives: [
        'Provision dev and prod environments cleanly using reusable Terraform modules',
        'Wire Prometheus metrics, Grafana dashboards, and structured logging',
        'Validate production readiness with load testing and a disaster-recovery drill'
      ],
      topics: [
        ['00:00 – 08:00', 'Multi-Environment Terraform Layout (modules/ + envs/)'],
        ['08:00 – 16:00', 'Integrating Prometheus & Grafana Dashboards'],
        ['16:00 – 23:00', 'Alerting Rules, SLO Burn-Rate & Runbooks'],
        ['23:00 – 30:00', 'Production Readiness Review & Graduation Recap']
      ],
      demo: 'terraform -chdir=envs/prod plan\n# Verify VPC, K8s cluster, monitoring stack, and zero unintended drift',
      takeaways: [
        'Separate environment directories (envs/dev, envs/prod) sharing versioned modules keep configs DRY and safe.',
        'Production readiness requires automated IaC, CI/CD, security scanning, observability, and practiced recovery.'
      ],
      assignment: 'Complete your Production Readiness Checklist covering IaC state locking, CI/CD scans, SLOs, and backups.',
      conceptQ: ['How should dev and prod Terraform configurations share logic safely?', 'Reference shared reusable modules from separate environment directories with isolated state', 'Copy-paste all files and share one state file', 'Run terraform destroy on prod daily', 'Store secrets in public GitHub issues']
    }
  ];

  function buildQuestions(lesson, idx) {
    const [cq, cCorrect, cW1, cW2, cW3] = lesson.conceptQ;
    const topic0 = lesson.topics[0][1];
    const topic1 = lesson.topics[1][1];
    const takeaway0 = lesson.takeaways[0];
    const takeaway1 = lesson.takeaways[1] || lesson.takeaways[0];
    const obj0 = lesson.objectives[0];

    return [
      {
        q: `What is the primary focus of Lesson ${idx + 1}: '${lesson.title.replace(/^\d+\.\s*/, '')}'?`,
        options: [
          'Manual FTP file uploads',
          lesson.title.replace(/^\d+\.\s*/, ''),
          'Legacy BIOS overclocking',
          'Inline HTML table layouts'
        ],
        answer: 1
      },
      {
        q: cq,
        options: [cW1, cCorrect, cW2, cW3],
        answer: 1
      },
      {
        q: `Which key takeaway is emphasized in Lesson ${idx + 1}?`,
        options: [
          takeaway0,
          'Disabling all automated tests in production',
          'Committing plaintext API secrets to Git',
          'Running every container as root with chmod 777'
        ],
        answer: 0
      },
      {
        q: `Which topic is covered in ${lesson.moduleName}?`,
        options: [
          '3D shader rendering',
          'Desktop printer driver setup',
          topic0,
          'Audio mastering'
        ],
        answer: 2
      },
      {
        q: 'Which learning objective belongs to this lesson?',
        options: [
          'Memorizing legacy hardware serial numbers',
          obj0,
          'Avoiding version control',
          'Turning off server monitoring'
        ],
        answer: 1
      },
      {
        q: 'What is another important best practice from this lesson?',
        options: [
          'Skipping staging environments',
          'Ignoring production logs',
          'Hardcoding database passwords',
          takeaway1
        ],
        answer: 3
      },
      {
        q: `Which concept is also explored in Lesson ${idx + 1}?`,
        options: [
          topic1,
          'Photoshop layer blending',
          'BIOS memory timings',
          'Spreadsheet pivot formatting'
        ],
        answer: 0
      },
      {
        q: 'What is the recommended DevOps approach when deploying changes?',
        options: [
          'Edit files live on production servers without backups',
          'Automate build, test, security scan, and deployment in a repeatable pipeline',
          'Skip healthchecks and readiness probes',
          'Share one root password across the team'
        ],
        answer: 1
      },
      {
        q: 'What should you complete after watching this lesson to reinforce the concepts?',
        options: [
          'Delete your local repository',
          'Turn off CI checks',
          lesson.assignment,
          'Skip the lesson quiz'
        ],
        answer: 2
      },
      {
        q: 'What minimum quiz score is required on Edunova to unlock the next DevOps lesson?',
        options: [
          '30%',
          '50%',
          '70%',
          '100%'
        ],
        answer: 2
      }
    ];
  }

  window.DEVOPS_COURSE_MODULES = LESSONS.map((lesson, idx) => {
    const num = idx + 1;
    const padded = String(num).padStart(2, '0');
    return {
      id: `devops-${padded}`,
      number: num,
      moduleName: lesson.moduleName,
      title: lesson.title,
      duration: DURATIONS[idx],
      videoUrl: `assets/videos/lesson-${padded}.webm`,
      videoCompleted: false,
      quizPassed: false,
      bestScore: null,
      learningObjectives: lesson.objectives,
      topicBreakdown: lesson.topics.map(([time, topic]) => ({ time, topic })),
      practicalDemo: lesson.demo,
      keyTakeaways: lesson.takeaways,
      assignment: lesson.assignment,
      questions: buildQuestions(lesson, idx)
    };
  });
})();
