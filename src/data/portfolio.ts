// ============================================================================
// EDIT YOUR PORTFOLIO HERE. Every piece of text, link and list on the website
// comes from this file. Components in src/components only display it.
// Empty links ('') show as "pending" buttons and never lead to a broken page.
// Run `npm run check:links` before going live to list the links still missing.
// ============================================================================

export const profile = {
  name: 'Farhan Mendhro',
  role: 'DevSecOps Engineer',
  eyebrow: 'CLOUD / AUTOMATION / SECURITY',
  tagline: 'Build. Deploy. Scale.',
  summary: 'Automating infrastructure. Securing systems. Driving reliable solutions.',
};

export const links = {
  github: 'https://github.com/Farhan-Mendhro',
  linkedin: 'https://www.linkedin.com/in/farhan-mendhro-418688326/',
  email: 'farhanmendhro24@gmail.com',
  resume: '/resume.pdf',
  credly: 'https://www.credly.com/users/farhan-mendhro/badges/credly',
};

export const about = `Self-taught DevOps engineer building my career in cloud infrastructure, automation, and CI/CD.

Foundational knowledge of Linux, networking, Bash, Git, Docker, Kubernetes, and AWS, including basic EC2 infrastructure management.

Hands-on project experience with Linux, Docker, Kubernetes, Ansible, and Terraform.

Currently expanding my skills in GitHub Actions, Argo CD, advanced Terraform, and Python.

Long-term goal: DevSecOps and Cloud Security.`;

// Keep the stack factual: hands-on tools and skills currently being developed.
export const techStackGroups = [
  {
    title: 'Active Tech Stack',
    description: 'Tools used in hands-on labs and project work',
    items: [
      { name: 'Linux', icon: 'linux' },
      { name: 'Bash', icon: 'gnubash' },
      { name: 'Git', icon: 'git' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Ansible', icon: 'ansible' },
      { name: 'AWS', icon: 'aws' },
      { name: 'Kubernetes', icon: 'kubernetes' },
    ],
  },
  {
    title: 'Currently Developing',
    description: 'Expanding practical skills in automation and observability',
    items: [
      { name: 'GitHub Actions', icon: 'githubactions' },
      { name: 'Argo CD', icon: 'argocd' },
      { name: 'Python', icon: 'python' },
      { name: 'Terraform', icon: 'terraform' },
      { name: 'Prometheus', icon: 'prometheus' },
      { name: 'Grafana', icon: 'grafana' },
    ],
  },
];

// Earned: AWS Educate badges
export const awsEducate = {
  program: 'AWS Educate',
  title: 'Cloud Computing Fundamentals',
  badges: ['Cloud Computing 101', 'Compute', 'Storage', 'Networking', 'Databases', 'Security', 'Serverless', 'Cloud Ops'],
};

// Planned: NOT earned yet. Add `url` to link a certification to its official page.
export const plannedCertifications = [
  { name: 'AWS Certified Cloud Practitioner', icon: 'aws' },
  { name: 'HashiCorp Certified: Terraform Associate', icon: 'terraform' },
  { name: 'GitHub Actions Certification', icon: 'githubactions' },
  { name: 'AWS Certified CloudOps Engineer – Associate', icon: 'aws' },
  { name: 'Red Hat Certified Specialist in Ansible Automation', icon: 'redhat' },
  { name: 'Certified Kubernetes Administrator (CKA)', icon: 'kubernetes' },
  { name: 'AWS Certified DevOps Engineer – Professional', icon: 'aws' },
  {
    name: 'NVIDIA-Certified Associate: AI Infrastructure and Operations (NCA-AIIO)',
    icon: 'nvidia',
  },
];

// `status` is optional. `repoUrl` is the project's own GitHub repository.
export const projects = [
  {
    title: 'DevSecOps & GitOps on Amazon EKS',
    description:
      'A React, Node.js, MongoDB and Redis application deployed on Amazon EKS. Jenkins handles CI with security scanning through SonarQube, Trivy and OWASP Dependency-Check. Argo CD manages GitOps delivery, while Prometheus and Grafana provide monitoring.',
    tags: ['AWS EKS', 'Jenkins', 'Docker', 'DevSecOps', 'Argo CD', 'Trivy', 'Prometheus', 'Grafana'],
    repoUrl: 'https://github.com/Farhan-Mendhro/eks-devsecops-gitops-platform',
  },
  {
    title: 'Infrastructure Orchestration',
    description:
      'An infrastructure automation pipeline that provisions five AWS EC2 instances using Terraform and Spacelift, configures Docker across the nodes using Ansible, and deploys centralized Prometheus and Grafana monitoring.',
    tags: ['AWS', 'Terraform', 'Spacelift', 'Ansible', 'Docker', 'Prometheus', 'Grafana'],
    repoUrl: 'https://github.com/Farhan-Mendhro/infrastructure-orchestration',
  },
  {
    title: 'Local Three-Tier Kubernetes Stack',
    description:
      'A local three-tier application deployed on Minikube using F5 NGINX Ingress, a frontend, Node.js backend and PostgreSQL. Includes HTTPS, health checks, Kubernetes configuration and persistent storage.',
    tags: ['Kubernetes', 'Minikube', 'F5 NGINX', 'PostgreSQL', 'TLS', 'Persistent Storage'],
    repoUrl: 'https://github.com/Farhan-Mendhro/k8s-three-tier-stack',
  },
  {
    title: 'AWS Infrastructure Automation with Ansible',
    description:
      'AWS EC2 infrastructure automation using Ansible, including provisioning Ubuntu and RHEL instances, encrypted credential management with Ansible Vault, passwordless SSH configuration, and multi-OS configuration management using loops and conditionals.',
    tags: ['AWS', 'EC2', 'Ansible', 'Ansible Vault', 'Ubuntu', 'RHEL'],
    repoUrl: 'https://github.com/Farhan-Mendhro/aws-infrastructure-automation-ansible',
  },
  {
    title: 'Kubernetes TLS & Ingress Security',
    description:
      'A Kubernetes security lab using the F5 NGINX Ingress Controller and cert-manager for automated TLS certificate management. Includes HTTPS termination, Basic Authentication and path-based routing to backend applications.',
    tags: ['Kubernetes', 'F5 NGINX', 'cert-manager', 'TLS', 'Basic Authentication'],
    repoUrl: 'https://github.com/Farhan-Mendhro/k8s-tls-f5-nginx-ingress',
  },
  {
    title: 'Expo Management Center (Collaborative Project)',
    description:
      'A collaborative full-stack event expo management application using React, TypeScript, Node.js, Express and MongoDB. Includes Docker-based deployment and a GitHub Actions pipeline for building and publishing container images. My documented contributions include Docker Compose image-tag updates for automated image pulls.',
    tags: ['Docker', 'Docker Compose', 'GitHub Actions', 'React', 'Node.js', 'MongoDB'],
    repoUrl: 'https://github.com/hammadtariqdev/Expo_Management_Center',
  },
];

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'tech-stack', label: 'Tech Stack' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];

export const resumeDocument = {
  name: 'FARHAN MENDHRO',
  role: 'DEVOPS / DEVSECOPS ENGINEER',
  contact: {
    email: 'farhanmendhro24@gmail.com',
    linkedinLabel: 'linkedin.com/in/farhan-mendhro-418688326',
    linkedinUrl: 'https://www.linkedin.com/in/farhan-mendhro-418688326/',
    githubLabel: 'github.com/Farhan-Mendhro',
    githubUrl: 'https://github.com/Farhan-Mendhro',
  },
  about:
    'Self-taught DevOps engineer with hands-on project experience building AWS infrastructure, deploying containerized applications on Kubernetes, and configuring systems with Terraform and Ansible. Project work also includes GitOps delivery with Argo CD and monitoring with Prometheus and Grafana.',
  techStack: [
    { label: 'Operating Systems & Networking', value: 'Linux (Ubuntu), networking fundamentals' },
    { label: 'Scripting & Version Control', value: 'Bash, Git, Python (developing)' },
    { label: 'Containerization & Orchestration', value: 'Docker, Docker Compose, Kubernetes' },
    { label: 'Cloud', value: 'AWS (EC2, EKS)' },
    { label: 'Infrastructure as Code & Configuration Management', value: 'Terraform, Ansible' },
    { label: 'CI/CD & GitOps (Developing)', value: 'GitHub Actions, Argo CD' },
    { label: 'Monitoring & Observability', value: 'Prometheus, Grafana' },
  ],
  projects: [
    {
      title: 'DevSecOps and GitOps Platform on Amazon EKS',
      url: 'https://github.com/Farhan-Mendhro/eks-devsecops-gitops-platform',
      bullet:
        'Deployed a React frontend and Node.js backend with MongoDB and Redis on EKS; used Argo CD for GitOps delivery, added SonarQube, Trivy and OWASP Dependency-Check scans, and configured Prometheus/Grafana monitoring. Investigated MongoDB scheduling and backend readiness issues.',
    },
    {
      title: 'Infrastructure Orchestration',
      url: 'https://github.com/Farhan-Mendhro/infrastructure-orchestration',
      bullet:
        'Provisioned five AWS EC2 instances with Terraform and Spacelift; configured Docker and centralized Prometheus/Grafana monitoring with Ansible. Troubleshot Ansible check mode, SSH key permissions and Node Exporter configuration.',
    },
    {
      title: 'Three-Tier Kubernetes Application',
      url: 'https://github.com/Farhan-Mendhro/k8s-three-tier-stack',
      bullet:
        'Built and deployed a local three-tier Kubernetes stack with a frontend, Node.js backend and PostgreSQL; configured ingress routing, HTTPS, health checks and persistent storage.',
    },
    {
      title: 'AWS Infrastructure Automation with Ansible',
      url: 'https://github.com/Farhan-Mendhro/aws-infrastructure-automation-ansible',
      bullet:
        'Automated provisioning and configuration of Ubuntu and RHEL EC2 instances with Ansible, including passwordless SSH and encrypted credentials using Ansible Vault.',
    },
    {
      title: 'Kubernetes TLS and Ingress Security',
      url: 'https://github.com/Farhan-Mendhro/k8s-tls-f5-nginx-ingress',
      bullet:
        'Configured TLS certificate management, HTTPS termination, Basic Authentication and path-based routing using cert-manager and F5 NGINX Ingress.',
    },
    {
      title: 'Expo Management Center (Collaborative Project)',
      url: 'https://github.com/hammadtariqdev/Expo_Management_Center',
      bullet:
        'Contributed to a React, TypeScript, Node.js, Express and MongoDB application; updated Docker Compose image tags for images built and published through a GitHub Actions pipeline.',
    },
  ],
  education: 'Advanced Diploma in Software Engineering | Aptech Computer Education | May 2023 - Present',
  certifications: {
    title: 'AWS Educate - 8 training badges',
    linkLabel: 'View badges on Credly',
    linkUrl: 'https://www.credly.com/users/farhan-mendhro/badges/credly',
    details: 'Includes: Cloud 101, Compute, Storage, Networking, Databases, Security, Serverless and Cloud Ops.',
  },
};
