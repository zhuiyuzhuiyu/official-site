import { Button } from "@/components/ui/button";

const navItems = ["首页", "产品服务", "解决方案", "关于我们", "联系我们"];

const features = [
  {
    title: "品牌官网设计",
    desc: "从品牌调性到视觉系统一体化构建，打造高辨识度官网形象。",
  },
  {
    title: "增长型内容策略",
    desc: "结合转化漏斗规划页面信息架构，让每一次访问更接近成交。",
  },
  {
    title: "高性能前端交付",
    desc: "基于现代工程体系，兼顾速度、可维护性与长期扩展能力。",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-400 to-violet-500" />
            <span className="text-sm font-semibold tracking-widest text-white/90">曜石科技</span>
          </div>
          <nav className="hidden gap-8 text-sm text-white/80 md:flex">
            {navItems.map((item) => (
              <a key={item} href="#" className="transition hover:text-white">
                {item}
              </a>
            ))}
          </nav>
          <Button className="rounded-full bg-white px-5 text-slate-900 hover:bg-white/90">立即咨询</Button>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_20%,rgba(34,211,238,0.35),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(139,92,246,0.35),transparent_42%)]" />
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-8 px-6 py-24 md:py-32">
            <p className="rounded-full border border-white/20 px-4 py-1 text-xs tracking-[0.2em] text-cyan-300">
              NEXT-GEN DIGITAL EXPERIENCE
            </p>
            <h1 className="max-w-4xl text-4xl font-bold leading-tight md:text-6xl">
              让官网成为你的
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">
                增长引擎
              </span>
            </h1>
            <p className="max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              我们专注于企业官网与品牌数字体验建设，从策略、设计到开发上线，帮助你用更少时间获得更高转化。
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="rounded-full bg-cyan-400 px-8 text-slate-950 hover:bg-cyan-300">
                开始项目
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="rounded-full border-white/30 bg-transparent px-8 text-white hover:bg-white/10"
              >
                查看案例
              </Button>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-3xl font-semibold md:text-4xl">核心服务</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
              >
                <h3 className="text-xl font-semibold">{feature.title}</h3>
                <p className="mt-4 text-sm leading-7 text-white/75">{feature.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold md:text-4xl">关于我们</h2>
            <p className="mt-6 leading-8 text-white/75">
              曜石科技是一支由品牌策略师、视觉设计师与前端工程师组成的跨学科团队。我们坚持“业务目标优先”的设计原则，
              以高完成度和可持续迭代能力，长期陪伴企业完成数字化升级。
            </p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-cyan-300">Data Snapshot</p>
            <div className="mt-6 grid grid-cols-2 gap-6">
              <div>
                <p className="text-3xl font-bold">120+</p>
                <p className="text-sm text-white/70">官网项目交付</p>
              </div>
              <div>
                <p className="text-3xl font-bold">96%</p>
                <p className="text-sm text-white/70">客户续约率</p>
              </div>
              <div>
                <p className="text-3xl font-bold">40%</p>
                <p className="text-sm text-white/70">平均转化提升</p>
              </div>
              <div>
                <p className="text-3xl font-bold">7 天</p>
                <p className="text-sm text-white/70">最短上线周期</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 py-10 md:flex-row md:items-center">
          <div>
            <h3 className="text-xl font-semibold">联系合作</h3>
            <p className="mt-2 text-sm text-white/70">hello@yaoshi.studio · 400-800-2026</p>
          </div>
          <p className="text-sm text-white/60">© {new Date().getFullYear()} 曜石科技. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
