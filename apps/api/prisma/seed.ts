import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  // Idempotent reseed: clear then insert.
  await prisma.$transaction([
    prisma.profile.deleteMany(),
    prisma.stat.deleteMany(),
    prisma.skillGroup.deleteMany(),
    prisma.experience.deleteMany(),
    prisma.industry.deleteMany(),
    prisma.education.deleteMany(),
    prisma.certification.deleteMany(),
  ]);

  await prisma.profile.create({
    data: {
      name: 'Özge Büyüktorun',
      role: 'Senior QA & Test Automation Engineer · SDET',
      tagline: 'build PASSING',
      lead:
        'I design the automation that lets teams ship fast and sleep at night — scalable test frameworks across web UI, APIs, and embedded systems, wired straight into CI/CD.',
      location: 'Ankara, Türkiye',
      mode: 'Remote / Hybrid',
      email: 'ozgebuyuktorun@outlook.com',
      linkedin: 'https://linkedin.com/in/ozgebuyuktorun1',
      english: 'B2–C1',
      degree: 'Biomedical Eng.',
    },
  });

  await prisma.stat.createMany({
    data: [
      { order: 1, tag: 'PASS · coverage', value: '40% → 85%', desc: 'Test coverage rebuilt from the ground up.', source: 'CyanGate · OneTeg' },
      { order: 2, tag: 'PASS · defects', value: '−60%', desc: 'Critical defects reduced through earlier, automated detection.', source: 'regression + nightly builds' },
      { order: 3, tag: 'PASS · load', value: '500,000', desc: 'Concurrent users load-tested with Apache JMeter.', source: 'Lotec' },
      { order: 4, tag: 'PASS · velocity', value: '~40%', desc: 'Less time on repetitive scripting via AI-assisted generation.', source: 'Copilot + Claude' },
    ],
  });

  await prisma.skillGroup.createMany({
    data: [
      {
        order: 1,
        heading: 'Test Automation & QA',
        skills: [
          { name: 'Playwright', key: true }, { name: 'TypeScript', key: false }, { name: 'Cypress', key: false },
          { name: 'Selenium', key: false }, { name: 'Cucumber / BDD', key: false }, { name: 'PyTest', key: false },
          { name: 'JMeter', key: false }, { name: 'K6', key: false },
        ],
      },
      {
        order: 2,
        heading: 'AI-Powered Testing',
        skills: [
          { name: 'GitHub Copilot', key: true }, { name: 'Claude AI', key: true }, { name: 'Self-Healing Tests', key: false },
          { name: 'Visual AI (Applitools)', key: false }, { name: 'Prompt Engineering', key: false },
          { name: 'MCP Agents', key: true }, { name: 'Synthetic Data', key: false },
        ],
      },
      {
        order: 3,
        heading: 'Backend & Architecture',
        skills: [
          { name: 'Node.js', key: false }, { name: 'NestJS', key: false }, { name: 'Express', key: false },
          { name: 'PostgreSQL', key: false }, { name: 'MongoDB', key: false }, { name: 'Redis', key: false },
          { name: 'Kafka', key: false }, { name: 'Microservices', key: true },
        ],
      },
      {
        order: 4,
        heading: 'DevOps & Cloud',
        skills: [
          { name: 'Jenkins', key: false }, { name: 'GitLab CI', key: false }, { name: 'Azure DevOps', key: false },
          { name: 'Docker', key: true }, { name: 'Kubernetes', key: false }, { name: 'AWS', key: true },
          { name: 'Git / Bitbucket', key: false },
        ],
      },
    ],
  });

  await prisma.experience.createMany({
    data: [
      {
        order: 1, period: 'Aug 2025 — Present', role: 'Senior QA Automation Engineer',
        org: 'Toptal · remote, Germany-based clients', live: true,
        highlights: [
          'Architecting end-to-end automation strategy for large-scale international software.',
          'Running automated tests and testing agents in CI via MCP (Model Context Protocol) systems.',
          'Scalable Playwright + TypeScript frameworks for high-performance web apps.',
        ],
      },
      {
        order: 2, period: 'Oct 2023 — Mar 2025', role: 'Senior QA Automation Engineer',
        org: 'CyanGate · OneTeg (DAM & PIM)', live: false,
        highlights: [
          'Built the Playwright (Node.js) automation repo from scratch — Smoke, Regression, E2E.',
          'Lifted test coverage 40% → 85% and cut critical defects by 60%.',
          'CI/CD-integrated frameworks (Jenkins, Bitbucket) with Allure reporting and mock APIs.',
        ],
      },
      {
        order: 3, period: 'Apr 2023 — Aug 2023', role: 'QA Automation Engineer',
        org: 'Meva Avionics · Baykar Technology', live: false,
        highlights: [
          'Founding test team — automation for UAV cockpit embedded software, built from scratch.',
          'Python with QT / Tkinter; USB, Ethernet, RS232/422/485, CAN protocols.',
          'STM32 (ARM Cortex-M) & TI Sitara; UART/SPI/I2C data-integrity analysis.',
        ],
      },
      {
        order: 4, period: 'Feb 2022 — Jan 2023', role: 'QA Automation Engineer',
        org: 'Lotec', live: false,
        highlights: [
          'E2E, Regression & Smoke automation with Selenium WebDriver (Python).',
          'Load-tested for 500,000 concurrent users with Apache JMeter.',
          'REST, GraphQL & WebSocket API testing on AWS microservice architecture.',
        ],
      },
      {
        order: 5, period: 'Feb 2020 — Jan 2022', role: 'Senior Medical QA Specialist · Team Lead',
        org: 'Proted · Prosthetics & Orthotics', live: false,
        highlights: [
          'Led all Quality Engineers and Test Technicians.',
          'Compliance with ISO 13485, MDR/745, ISO 9001 & ISO 14001.',
          'Managed MDR technical files, risk analysis and device licensing.',
        ],
      },
    ],
  });

  await prisma.industry.createMany({
    data: [
      { order: 1, code: '01', title: 'IT Platforms', subtitle: 'DAM/PIM, PTT, large-scale web' },
      { order: 2, code: '02', title: 'Medical Devices', subtitle: 'ISO 13485 · MDR · IEC 60601' },
      { order: 3, code: '03', title: 'Defense & Avionics', subtitle: 'Baykar · embedded UAV systems' },
      { order: 4, code: '04', title: 'Cloud & IoT', subtitle: 'AWS · IoT Core · microservices' },
    ],
  });

  await prisma.education.create({
    data: { order: 1, title: 'B.Sc. — Biomedical Engineering', meta: 'Erciyes University · 2009–2013' },
  });

  await prisma.certification.createMany({
    data: [
      { order: 1, title: 'Node.js Backend Bootcamp', meta: 'Patika.dev / NewMind · 2025' },
      { order: 2, title: 'Test Automation with Playwright', meta: 'Udemy · 2024' },
      { order: 3, title: 'AWS Cloud Practitioner Essentials', meta: '2023' },
      { order: 4, title: 'Agile Testing Certification', meta: '2022' },
    ],
  });

  console.log('✅ Seed complete.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
