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
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-name'
  email: '', // e.g. 'you@example.com' (just the address)
  resume: '', // e.g. '/resume.pdf' after putting the file in the public/ folder
  credly: '', // e.g. 'https://www.credly.com/users/your-name'
};

export const about =
  "Hi, I'm Farhan Mendhro. I'm a DevSecOps engineer who started my journey in August 2025. I spend most of my time in hands-on labs working from the Linux CLI, setting up cloud infrastructure on AWS, writing Terraform and Ansible, running Docker containers, and practicing Kubernetes and CI/CD workflows.";

// Keep the stack factual: hands-on tools and skills currently being developed.
export const techStackGroups = [
  {
    title: 'Active Tech Stack',
    description: 'Tools used in hands-on labs and project work',
    items: [
      { name: 'Linux', icon: 'linux' },
      { name: 'Bash', icon: 'gnubash' },
      { name: 'Docker', icon: 'docker' },
      { name: 'Ansible', icon: 'ansible' },
      { name: 'AWS EC2', icon: 'aws' },
      { name: 'Kubernetes', icon: 'kubernetes' },
      { name: 'Git', icon: 'git' },
      { name: 'Terraform', icon: 'terraform' },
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
    title: 'Synopsis',
    description:
      'Application deployment setup on AWS EKS with Jenkins CI on EC2, GitOps workflows, and automated security checks.',
    tags: ['AWS EKS', 'Jenkins', 'GitOps', 'DevSecOps'],
    repoUrl: '',
  },
  {
    title: 'Infrastructure Orchestration',
    description:
      '5-node AWS infrastructure provisioned via Terraform and Spacelift, configured with Ansible, and monitored with Prometheus and Grafana.',
    tags: ['Terraform', 'Spacelift', 'Ansible', 'Prometheus', 'Grafana'],
    repoUrl: '',
  },
  {
    title: 'Kubernetes TLS & RBAC Security',
    description:
      'Role-based access controls, least-privilege service accounts, and TLS ingress policies for hardened cluster workloads.',
    tags: ['Kubernetes', 'RBAC', 'TLS'],
    repoUrl: '',
  },
  {
    title: 'Docker & EC2 Automation',
    description:
      'Automated Docker installation, service persistence across reboots, and user permission setup on AWS EC2 using Ansible.',
    tags: ['Docker', 'AWS EC2', 'Ansible'],
    repoUrl: '',
  },
  {
    title: 'S3 Policy as Code',
    description:
      'Version-controlled AWS S3 bucket policies, encryption enforcement, and access rules managed as code.',
    tags: ['AWS S3', 'Policy as Code', 'Security'],
    repoUrl: '',
  },
  {
    title: 'Expo Management Center',
    description:
      'Containerized deployment setup and Linux environment automation for an event and expo management application.',
    tags: ['Docker', 'Linux', 'CI/CD'],
    repoUrl: '',
  },
];

export const sections = [
  { id: 'about', label: 'About' },
  { id: 'tech-stack', label: 'Tech Stack' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
];
