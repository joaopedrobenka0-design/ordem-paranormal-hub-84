import { Dices, Download, FileJson, Minus, Plus, Save, Trash2, UserPlus } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CLASSES } from "@/data/classes";
import { ORIGENS } from "@/data/origens";
import { TRILHAS } from "@/data/trilhas";
import { RITUAIS } from "@/data/rituais";
import type { Atributo, ClasseId } from "@/data/tipos";
import { useFicha } from "@/lib/ficha-store";
import { rolarAtributo } from "@/lib/regras";
import { RefLink, useDetalhe } from "./detalhe";
import { ElementoBadge } from "./elemento";
import { SecaoTitulo } from "./origens";

const ATRS: [Atributo, string][] = [["agi", "Agilidade"], ["for", "Força"], ["int", "Intelecto"], ["pre", "Presença"], ["vig", "Vigor"]];
const NEX = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90, 95, 99];

export function SecaoFicha() {
  const f = useFicha();
  const { ficha, maximos } = f;
  const { abrir } = useDetalhe();
  const origem = ORIGENS.find((o) => o.id === ficha.origemId);
  const trilha = TRILHAS.find((t) => t.id === ficha.trilhaId);

  const baixar = (nome: string, conteudo: string, tipo: string) => {
    const url = URL.createObjectURL(new Blob([conteudo], { type: tipo }));
    const a = document.createElement("a"); a.href = url; a.download = nome; a.click(); URL.revokeObjectURL(url);
  };
  const resumoTexto = () => [
    `${ficha.nome} (${ficha.jogador || "sem jogador"}) — NEX ${ficha.nex}%`,
    `Classe: ${CLASSES.find((c) => c.id === ficha.classe)?.nome} | Trilha: ${trilha?.nome ?? "—"} | Origem: ${origem?.nome ?? "—"}`,
    `Atributos: ${ATRS.map(([k, n]) => `${n} ${ficha.attrs[k]}`).join(", ")}`,
    `PV ${ficha.atual.pv}/${maximos.pv} | PE ${ficha.atual.pe}/${maximos.pe} | SAN ${ficha.atual.san}/${maximos.san}`,
    origem ? `Poder da origem: ${origem.poder.nome} — ${origem.poder.descricao}` : "",
    trilha ? `Habilidades: ${trilha.habilidades.filter((h) => h.nex <= ficha.nex).map((h) => h.nome).join(", ") || "nenhuma"}` : "",
    `Rituais: ${ficha.rituais.map((r) => RITUAIS.find((x) => x.id === r)?.nome).join(", ") || "nenhum"}`,
  ].filter(Boolean).join("\n");

  return (
    <section id="ficha" className="secao">
      <SecaoTitulo n="04" titulo="Ficha e Dados" sub="Salva automaticamente neste navegador." />
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <select value={ficha.id} onChange={(e) => f.alternar(e.target.value)} aria-label="Alternar ficha" className="campo">
          {f.fichas.map((x) => <option key={x.id} value={x.id}>{x.nome}</option>)}
        </select>
        <Button size="sm" variant="outline" onClick={f.criar}><UserPlus className="h-4 w-4" />Nova</Button>
        <Button size="sm" variant="outline" onClick={f.salvar}><Save className="h-4 w-4" />Salvar</Button>
        <Button size="sm" variant="outline" onClick={() => baixar(`${ficha.nome}.json`, JSON.stringify(ficha, null, 2), "application/json")}><FileJson className="h-4 w-4" />JSON</Button>
        <Button size="sm" variant="outline" onClick={() => baixar(`${ficha.nome}.txt`, resumoTexto(), "text/plain")}><Download className="h-4 w-4" />Resumo</Button>
        <Button size="sm" variant="ghost" className="text-destructive" onClick={() => confirm("Excluir esta ficha?") && f.excluir()}><Trash2 className="h-4 w-4" />Excluir</Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-4">
          <div className="dossie grid gap-3 sm:grid-cols-2">
            <Campo rotulo="Personagem"><input className="campo w-full" value={ficha.nome} onChange={(e) => f.atualizar({ nome: e.target.value })} /></Campo>
            <Campo rotulo="Jogador"><input className="campo w-full" value={ficha.jogador} onChange={(e) => f.atualizar({ jogador: e.target.value })} /></Campo>
            <Campo rotulo="NEX"><select className="campo w-full" value={ficha.nex} onChange={(e) => f.atualizar({ nex: Number(e.target.value) })}>{NEX.map((n) => <option key={n} value={n}>{n}%</option>)}</select></Campo>
            <Campo rotulo="Classe"><select className="campo w-full" value={ficha.classe} onChange={(e) => { const c = e.target.value as ClasseId; f.atualizar({ classe: c, ...(trilha && trilha.classe !== c ? { trilhaId: null } : {}) }); }}>{CLASSES.map((c) => <option key={c.id} value={c.id}>{c.nome}</option>)}</select></Campo>
            <Campo rotulo="Origem">
              <div className="flex items-center gap-2">
                <select className="campo min-w-0 flex-1" value={ficha.origemId ?? ""} onChange={(e) => f.atualizar({ origemId: e.target.value || null })}><option value="">—</option>{ORIGENS.map((o) => <option key={o.id} value={o.id}>{o.nome}</option>)}</select>
                {origem && <Button size="sm" variant="ghost" onClick={() => abrir({ tipo: "origem", id: origem.id })}>Ver</Button>}
              </div>
            </Campo>
            <Campo rotulo="Trilha">
              <div className="flex items-center gap-2">
                <select className="campo min-w-0 flex-1" value={ficha.trilhaId ?? ""} onChange={(e) => e.target.value ? f.aplicarTrilha(e.target.value) : f.atualizar({ trilhaId: null })}><option value="">—</option>{TRILHAS.filter((t) => t.classe === ficha.classe).map((t) => <option key={t.id} value={t.id}>{t.nome}</option>)}</select>
                {trilha && <Button size="sm" variant="ghost" onClick={() => abrir({ tipo: "trilha", id: trilha.id })}>Ver</Button>}
              </div>
            </Campo>
          </div>

          <div className="dossie">
            <h3 className="mb-3 font-display text-xl">Atributos</h3>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
              {ATRS.map(([k, n]) => (
                <div key={k} className="rounded-md border p-3 text-center">
                  <p className="font-mono text-xs uppercase text-muted-foreground">{n}</p>
                  <div className="my-1 flex items-center justify-center gap-2">
                    <button aria-label={`Diminuir ${n}`} className="icone-btn" onClick={() => f.atualizar({ attrs: { ...ficha.attrs, [k]: Math.max(0, ficha.attrs[k] - 1) } })}><Minus className="h-3 w-3" /></button>
                    <span className="w-6 font-display text-3xl">{ficha.attrs[k]}</span>
                    <button aria-label={`Aumentar ${n}`} className="icone-btn" onClick={() => f.atualizar({ attrs: { ...ficha.attrs, [k]: Math.min(5, ficha.attrs[k] + 1) } })}><Plus className="h-3 w-3" /></button>
                  </div>
                  <RolarBotao atributo={n} valor={ficha.attrs[k]} />
                </div>
              ))}
            </div>
          </div>

          <div className="dossie space-y-4">
            {(["pv", "pe", "san"] as const).map((r) => <Barra key={r} r={r} />)}
          </div>
        </div>

        <div className="space-y-4">
          <Historico />
          <div className="dossie text-sm">
            <h3 className="mb-3 font-display text-xl">Resumo do agente</h3>
            <p className="mb-1 font-mono text-xs uppercase text-muted-foreground">Origem</p>
            {origem ? <div className="mb-3"><RefLink tipo="origem" id={origem.id} /><p><strong>{origem.poder.nome}:</strong> {origem.poder.descricao}</p><p className="text-muted-foreground">Perícias: {origem.pericias.join(", ")}</p></div> : <p className="mb-3 text-muted-foreground">Nenhuma origem.</p>}
            <p className="mb-1 font-mono text-xs uppercase text-muted-foreground">Trilha (até NEX {ficha.nex}%)</p>
            {trilha ? <div className="mb-3"><RefLink tipo="trilha" id={trilha.id} />
              <ul className="mt-1 space-y-1">{trilha.habilidades.map((h) => <li key={h.nex} className={h.nex <= ficha.nex ? "" : "opacity-40"}><span className="font-mono text-xs text-primary">{h.nex}%</span> <strong>{h.nome}</strong>{h.nex <= ficha.nex && ` — ${h.descricao}`}</li>)}</ul>
            </div> : <p className="mb-3 text-muted-foreground">Nenhuma trilha (escolha a partir de NEX 10%).</p>}
            <p className="mb-1 font-mono text-xs uppercase text-muted-foreground">Rituais</p>
            {ficha.rituais.length ? <ul className="space-y-1">{ficha.rituais.map((id) => { const r = RITUAIS.find((x) => x.id === id); return r && (
              <li key={id} className="flex items-center justify-between gap-2"><span className="flex min-w-0 items-center gap-2"><ElementoBadge el={r.elemento} /><span className="truncate">{r.nome}</span></span><button className="text-xs text-muted-foreground hover:text-destructive" onClick={() => f.removerRitual(id)}>remover</button></li>); })}</ul>
              : <p className="text-muted-foreground">Nenhum ritual.</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

function Campo({ rotulo, children }: { rotulo: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-1 block font-mono text-xs uppercase text-muted-foreground">{rotulo}</span>{children}</label>;
}

function Barra({ r }: { r: "pv" | "pe" | "san" }) {
  const { ficha, maximos, ajustar } = useFicha();
  const [v, setV] = useState("");
  const nome = { pv: "Pontos de Vida", pe: "Pontos de Esforço", san: "Sanidade" }[r];
  const atual = ficha.atual[r], max = maximos[r];
  const pct = max ? Math.round((atual / max) * 100) : 0;
  const n = Number(v) || 0;
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm"><span className="font-semibold">{nome}</span><span className="font-mono">{atual} / {max}</span></div>
      <div className="h-3 overflow-hidden rounded-full bg-muted"><div className={`barra-${r} h-full transition-all`} style={{ width: `${pct}%` }} /></div>
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        {[-5, -1, 1, 5].map((d) => <button key={d} className="chip" onClick={() => ajustar(r, d)}>{d > 0 ? `+${d}` : d}</button>)}
        <input type="number" min={0} value={v} onChange={(e) => setV(e.target.value)} placeholder="valor" aria-label={`Valor para ${nome}`} className="campo h-7 w-20" />
        <button className="chip" onClick={() => { ajustar(r, -n); setV(""); }}>{r === "pv" ? "Dano" : r === "pe" ? "Gastar" : "Perder"}</button>
        <button className="chip" onClick={() => { ajustar(r, n); setV(""); }}>{r === "pv" ? "Curar" : "Recuperar"}</button>
      </div>
    </div>
  );
}

function RolarBotao({ atributo, valor }: { atributo: string; valor: number }) {
  const { registrar } = useFicha();
  return (
    <button className="mt-1 inline-flex items-center gap-1 rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground hover:opacity-90" onClick={() => registrar({ ...rolarAtributo(valor), atributo, id: crypto.randomUUID(), quando: Date.now() })}>
      <Dices className="h-3.5 w-3.5" />Rolar {valor === 0 ? "2" : valor}d20
    </button>
  );
}

function Historico() {
  const { historico } = useFicha();
  const ultimo = historico[0];
  return (
    <div className="dossie">
      <h3 className="mb-3 flex items-center gap-2 font-display text-xl"><Dices className="h-5 w-5 text-primary" />Rolador d20</h3>
      {ultimo ? (
        <div className="mb-4 text-center" aria-live="polite">
          <p className="font-mono text-xs uppercase text-muted-foreground">{ultimo.atributo} · {ultimo.modo === "menor" ? "atributo 0: menor de 2d20" : `maior de ${ultimo.dados.length}d20`}</p>
          <p data-testid="resultado-rolagem" className="font-display text-6xl text-primary">{ultimo.resultado}</p>
          <div className="mt-2 flex flex-wrap justify-center gap-1.5">
            {ultimo.dados.map((d, i) => <span key={i} className={`dado ${d === ultimo.resultado ? "dado-escolhido" : ""}`}>{d}</span>)}
          </div>
        </div>
      ) : <p className="mb-4 text-sm text-muted-foreground">Clique em “Rolar” em um atributo. Você rola dados iguais ao valor e fica com o maior; com 0, rola 2d20 e fica com o menor.</p>}
      {historico.length > 1 && <ul className="space-y-1 border-t pt-3 text-xs">{historico.slice(1).map((h) => <li key={h.id} className="flex justify-between"><span>{h.atributo} [{h.dados.join(", ")}]</span><strong>{h.resultado}</strong></li>)}</ul>}
    </div>
  );
}
