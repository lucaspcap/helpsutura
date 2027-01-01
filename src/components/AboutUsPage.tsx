import { BookOpen, Heart, ShieldCheck, Sparkles, Stethoscope, WifiOff } from 'lucide-react';
import { CONTENT_AUTHOR } from '../data/author';
import { BrandLogo } from './BrandLogo';

export function AboutUsPage() {
  return (
    <section aria-label="Sobre o Veterano Med" className="space-y-4">
      {/* Hero institucional */}
      <div className="overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/60 p-5 text-white shadow-md">
        <div className="flex items-center gap-3.5">
          <BrandLogo className="h-14 w-14 shrink-0 shadow-lg shadow-cyan-500/20" />
          <div>
            <span className="inline-block rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
              Sobre Nós
            </span>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight">
              Veterano <span className="text-cyan-400">Med</span>
            </h2>
            <p className="text-xs text-slate-300">
              Feito de colega para colega — gratuito, direto e baseado em evidências.
            </p>
          </div>
        </div>
      </div>

      {/* Carta / História do Dr. Lucas */}
      <article className="space-y-3.5 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400">
          <Heart className="h-4 w-4 text-rose-500" />
          <span>Por que criamos o Veterano Med?</span>
        </div>

        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          Olá, colega! Eu sou o <strong>{CONTENT_AUTHOR.name}</strong>, médico generalista ({CONTENT_AUTHOR.registration}).
        </p>

        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          Quem já passou pela faculdade e pelos primeiros plantões sabe o quanto faz diferença ter um{' '}
          <strong>bom veterano</strong> por perto — aquele colega experiente que você pode chamar no corredor do pronto-socorro para confirmar um fio, revisar uma dose ou alinhar uma conduta em segundos, sem julgamento e com foco total no bem do paciente.
        </p>

        <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
          O <strong>Veterano Med</strong> nasceu desse propósito: oferecer uma ferramenta limpa, rápida e confiável para facilitar a tomada de decisão no plantão,{' '}
          <strong>sem que nenhum colega precise pagar caro por aplicativos fechados</strong>.
        </p>

        <blockquote className="rounded-xl border-l-4 border-cyan-500 bg-cyan-500/8 px-4 py-3 text-sm font-medium italic text-slate-800 dark:bg-cyan-500/10 dark:text-slate-100">
          "Meu objetivo é ajudar, como um bom veterano, todos os colegas que desejam fazer o seu melhor pelos seus pacientes — todos os dias, em qualquer plantão."
        </blockquote>
      </article>

      {/* 3 Pilares do Projeto */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
            <Sparkles className="h-5 w-5" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Acesso Livre</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Criado para que internos, recém-formados e plantonistas tenham apoio de qualidade sem barreiras financeiras.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
            <BookOpen className="h-5 w-5" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Fontes Transparentes</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Cada conduta exibe explicitamente sua referência (FMUSP, Ministério da Saúde, AHA, IDSA, UpToDate e Sabiston).
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-amber-500/15 text-amber-600 dark:text-amber-400">
            <WifiOff className="h-5 w-5" />
          </div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Feito para o Plantão</h3>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            Regra dos 3 cliques, Dark Mode confortável para a madrugada e funcionamento 100% offline no celular.
          </p>
        </div>
      </div>

      {/* Responsável técnico */}
      <div className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 dark:text-cyan-400">
          <Stethoscope className="h-5 w-5" />
        </div>
        <div className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          <p className="font-bold text-slate-900 dark:text-white">
            Responsável Técnico &amp; Idealizador
          </p>
          <p className="mt-0.5">
            {CONTENT_AUTHOR.name} · {CONTENT_AUTHOR.registration}
          </p>
          <p className="mt-1.5 flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
            Ferramenta de apoio à consulta rápida. Não substitui o julgamento clínico nem os protocolos locais da instituição.
          </p>
        </div>
      </div>
    </section>
  );
}
