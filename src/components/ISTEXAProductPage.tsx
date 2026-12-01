import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, Check, CircleAlert, FileCheck2, Gauge, GitBranch, ShieldCheck, Sparkles } from 'lucide-react';

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-70px' },
  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
};

const capabilityCards = [
  {
    icon: FileCheck2,
    number: '01',
    title: 'Turn requirements into test-ready steps',
    description: 'Start from a feature brief and shape it into clear, repeatable test cases. Expected results and edge conditions stay close to the requirement they protect.',
    outcome: 'Less time translating tickets into checklists',
  },
  {
    icon: GitBranch,
    number: '02',
    title: 'Keep every run in context',
    description: 'Bring passed, failed, and blocked runs into one quality story. Teams can see what changed, what needs attention, and where a regression first appeared.',
    outcome: 'A shared view across QA and engineering',
  },
  {
    icon: CircleAlert,
    number: '03',
    title: 'Make defect follow-up more useful',
    description: 'Group related failures, add impact and severity context, and give the next owner enough detail to investigate without starting from a blank page.',
    outcome: 'Clearer handoffs and fewer repeated investigations',
  },
  {
    icon: Gauge,
    number: '04',
    title: 'Know where a release stands',
    description: 'Bring execution health and open issues together so release conversations can focus on evidence, risk, and the next decision.',
    outcome: 'More confident go/no-go conversations',
  },
];

const workflow = [
  { step: '01', title: 'Bring the work in', text: 'Capture product requirements, existing test coverage, and the context your team already knows.' },
  { step: '02', title: 'Build a focused test plan', text: 'Create structured test steps and expected outcomes around the user journeys that matter.' },
  { step: '03', title: 'Follow execution as it happens', text: 'Review run status and failure signals together while the sprint is still moving.' },
  { step: '04', title: 'Decide with evidence', text: 'See defect priorities and release readiness in a form that teams can discuss and act on.' },
];

const roadmap = [
  { phase: 'Now', label: 'A connected QA foundation', text: 'Organize projects, test cases, execution results, and defects in one workspace. Establish clean history and a reliable quality workflow before adding more automation.' },
  { phase: 'Next', label: 'Context-aware assistance', text: 'Introduce guided test-case drafting, failure summaries, and triage suggestions that keep a human reviewer in control and make existing QA knowledge easier to use.' },
  { phase: 'Scale', label: 'Private, high-throughput AI', text: 'Evaluate NVIDIA NeMo model adaptation and GPU-backed serving for teams that need organization-specific models, lower-latency insights, and private-cloud or on-premise deployment.' },
];

const technology = [
  { name: 'NVIDIA NeMo Framework', role: 'Fine-tune QA models on approved test suites, product specifications, and resolved bug history so suggested steps and severity labels can reflect team context.' },
  { name: 'NVIDIA TensorRT-LLM', role: 'Compile models for GPU inference, with FP8 or FP16 precision and in-flight batching as options to evaluate for responsive generation and triage.' },
  { name: 'NVIDIA NIM', role: 'Use standardized model-serving containers as a path toward private-cloud or on-premise deployment for sensitive product and defect data.' },
  { name: 'NVIDIA Triton Inference Server', role: 'Coordinate concurrent test-generation, execution-classification, and forecasting workloads with dynamic batching across supported frameworks.' },
];

export const ISTEXAProductPage: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const motionProps = prefersReducedMotion ? {} : fadeUp;

  return (
    <div className="overflow-hidden bg-white text-[#121E38]">
      <section id="product-overview" className="relative isolate min-h-[720px] overflow-hidden bg-[#F8FAFF] pt-28 sm:pt-32 lg:pt-36">
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-fine-grid opacity-40" />
        <div aria-hidden="true" className="absolute -right-24 top-24 -z-10 h-80 w-80 rounded-full bg-[#F5A623]/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:pb-28">
          <motion.div {...motionProps} className="lg:col-span-7">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] bg-white px-3.5 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#233876] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#F5A623]" /> ISTEXA · QA engineering platform
            </div>
            <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.04] tracking-tight text-[#121E38] sm:text-6xl lg:text-7xl">
              Quality work, <span className="text-[#233876]">connected</span> from first requirement to release.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#5D6A85] sm:text-lg">
              ISTEXA gives software teams a clearer place to plan tests, follow execution, understand defects, and make release decisions together. Less chasing status. More time improving the product.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="http://app.istrava.net" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#233876] px-7 py-3 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1A2B5E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#233876]">
                Open ISTEXA <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#product-workflow" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#D5DCE8] bg-white px-6 py-3 text-sm font-semibold text-[#233876] transition-colors hover:border-[#F5A623] hover:bg-[#FFF9EE]">
                See how ISTEXA works <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-semibold text-[#5D6A85] sm:text-sm">
              {['Requirements to test cases', 'Live run visibility', 'Release-ready context'].map((item) => (
                <span key={item} className="inline-flex items-center gap-2"><Check className="h-4 w-4 text-[#F5A623]" />{item}</span>
              ))}
            </div>
          </motion.div>

          <motion.div {...(prefersReducedMotion ? {} : { ...fadeUp, transition: { ...fadeUp.transition, delay: 0.08 } })} className="relative lg:col-span-5">
            <div className="absolute -inset-4 rotate-2 rounded-[2rem] bg-[#F5A623]/20" aria-hidden="true" />
            <div className="relative overflow-hidden rounded-[1.75rem] bg-[#233876] p-6 text-white shadow-[0_26px_70px_-28px_rgba(35,56,118,0.65)] sm:p-8">
              <div className="flex items-start justify-between gap-4 border-b border-white/15 pb-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F5A623]">The quality loop</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold sm:text-3xl">One view. Better decisions.</h2>
                </div>
                <div className="rounded-2xl bg-white/10 p-3 text-[#F5A623]"><Sparkles className="h-6 w-6" /></div>
              </div>
              <div className="mt-6 space-y-3">
                {[
                  ['Requirement', 'Checkout keeps the basket after sign-in'],
                  ['Test plan', '4 steps · 2 expected outcomes'],
                  ['Execution', '12 passed · 2 need review · 1 blocked'],
                  ['Release signal', 'Review payment retry before ship'],
                ].map(([label, detail], index) => (
                  <div key={label} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.07] p-4">
                    <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-xs font-bold ${index === 3 ? 'bg-[#F5A623] text-[#121E38]' : 'bg-white/10 text-white'}`}>{`0${index + 1}`}</span>
                    <div className="min-w-0"><p className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/55">{label}</p><p className="mt-1 text-sm font-medium leading-snug text-white sm:text-[15px]">{detail}</p></div>
                  </div>
                ))}
              </div>
              <p className="mt-5 text-xs leading-5 text-white/55">A product story illustration. Actual workflow and AI capabilities depend on implementation stage.</p>
            </div>
          </motion.div>
        </div>
        <div className="h-1 w-full bg-gradient-to-r from-[#233876] via-[#F5A623] to-[#233876]" />
      </section>

      <section className="py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...motionProps} className="mb-12 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5A623]">Built around the work</p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Help the team move from activity to clarity.</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[#5D6A85]">A useful QA platform should make everyday work easier to understand and easier to hand off. ISTEXA brings the important pieces together around outcomes your team can act on.</p>
          </motion.div>
          <div className="grid gap-4 md:grid-cols-2">
            {capabilityCards.map(({ icon: Icon, number, title, description, outcome }) => (
              <motion.article {...motionProps} key={number} className="group rounded-3xl border border-[#E5E7EB] bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#D7DFEF] hover:shadow-[0_16px_40px_rgba(35,56,118,0.08)] sm:p-8">
                <div className="flex items-center justify-between"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F8FAFF] text-[#233876] transition-colors group-hover:bg-[#233876] group-hover:text-white"><Icon className="h-5 w-5" /></span><span className="font-display text-sm font-semibold tracking-widest text-[#C6CCDA]">{number}</span></div>
                <h3 className="mt-6 font-display text-xl font-semibold leading-snug sm:text-2xl">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#5D6A85] sm:text-base">{description}</p>
                <div className="mt-6 border-t border-[#EEF0F5] pt-4 text-sm font-semibold text-[#233876]"><span className="mr-2 text-[#F5A623]">↗</span>{outcome}</div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="product-workflow" className="scroll-mt-24 bg-[#F8FAFF] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <motion.div {...motionProps} className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5A623]">A calmer quality workflow</p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Every handoff has a next step.</h2>
            <p className="mt-5 text-base leading-7 text-[#5D6A85]">ISTEXA helps keep context intact as work moves from product intent through testing and into a release conversation. Teams can see what is known, what is uncertain, and who needs to move next.</p>
            <div className="mt-8 rounded-2xl border border-[#E5E7EB] bg-white p-5"><div className="flex items-center gap-3"><ShieldCheck className="h-5 w-5 text-[#233876]"/><p className="text-sm font-semibold">Designed for shared ownership</p></div><p className="mt-2 pl-8 text-sm leading-6 text-[#5D6A85]">QA, engineering, and product teams can work from the same quality signals without losing the detail behind them.</p></div>
          </motion.div>
          <div className="relative lg:col-span-7">
            <div className="absolute bottom-9 left-[1.35rem] top-9 w-px bg-[#D8DEEB] sm:left-[1.55rem]" aria-hidden="true" />
            <div className="space-y-3">
              {workflow.map((item, index) => (
                <motion.div {...motionProps} key={item.step} className="relative flex gap-5 rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:gap-6 sm:p-6">
                  <span className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xs font-bold ${index === 3 ? 'bg-[#F5A623] text-[#121E38]' : 'bg-[#233876] text-white'}`}>{item.step}</span>
                  <div><h3 className="font-display text-lg font-semibold sm:text-xl">{item.title}</h3><p className="mt-1.5 text-sm leading-6 text-[#5D6A85] sm:text-base">{item.text}</p></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="product-roadmap" className="scroll-mt-24 py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div {...motionProps} className="mx-auto mb-14 max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5A623]">A thoughtful path to scale</p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Build trust in the workflow. Then expand the intelligence.</h2>
            <p className="mt-4 text-base leading-7 text-[#5D6A85]">The roadmap moves from dependable QA foundations to context-aware assistance, then toward GPU-backed model training and serving for high-scale enterprise needs.</p>
          </motion.div>
          <div className="grid gap-4 lg:grid-cols-3">
            {roadmap.map((item, index) => (
              <motion.article {...motionProps} key={item.phase} className={`relative overflow-hidden rounded-3xl border p-6 sm:p-8 ${index === 2 ? 'border-[#233876] bg-[#233876] text-white' : 'border-[#E5E7EB] bg-[#F8FAFF]'}`}>
                <span className={`inline-flex rounded-full px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] ${index === 2 ? 'bg-[#F5A623] text-[#121E38]' : 'bg-white text-[#233876]'}`}>{item.phase} phase</span>
                <h3 className="mt-6 font-display text-2xl font-semibold leading-snug">{item.label}</h3>
                <p className={`mt-3 text-sm leading-7 ${index === 2 ? 'text-white/75' : 'text-[#5D6A85]'}`}>{item.text}</p>
                {index === 2 && <p className="mt-5 border-t border-white/15 pt-4 text-xs font-semibold uppercase tracking-[0.12em] text-[#F5A623]">Planned direction · subject to validation</p>}
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section id="product-technology" className="scroll-mt-24 bg-[#F8FAFF] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:px-8">
          <motion.div {...motionProps} className="lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5A623]">Under the hood · roadmap</p>
            <h2 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">The technology supports the experience.</h2>
            <p className="mt-5 text-base leading-7 text-[#5D6A85]">The following NVIDIA SDKs are selected for a future high-scale AI path. They are roadmap technologies, not a claim that these integrations or custom models are already live.</p>
          </motion.div>
          <div className="space-y-3 lg:col-span-7">
            {technology.map((item, index) => (
              <motion.div {...motionProps} key={item.name} className="flex gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:gap-5 sm:p-6">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#FFF5E2] font-display text-sm font-bold text-[#A96600]">{index + 1}</span>
                <div><h3 className="font-display text-base font-semibold sm:text-lg">{item.name}</h3><p className="mt-1 text-sm leading-6 text-[#5D6A85]">{item.role}</p></div>
              </motion.div>
            ))}
            <p className="px-1 text-xs leading-5 text-[#7B879D]">The implementation path will be validated against data governance, deployment needs, performance goals, and operating cost.</p>
          </div>
        </div>
      </section>

      <section className="bg-white pb-16 pt-20 sm:pb-20 sm:pt-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-[#121E38] px-6 py-12 text-center text-white sm:px-12 sm:py-16">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F5A623]">A clearer path to release</p>
            <h2 className="mx-auto mt-3 max-w-3xl font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">See how ISTEXA brings the quality story together.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">Explore the interactive product walkthrough and see how teams can plan, track, and act with more shared context.</p>
            <a href="http://app.istrava.net" target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#F5A623] px-7 py-3 text-sm font-bold text-[#121E38] transition-all hover:-translate-y-0.5 hover:bg-[#E59716]">Open ISTEXA <ArrowRight className="h-4 w-4" /></a>
          </div>
        
        </div>
      </section>
    </div>
  );
};
