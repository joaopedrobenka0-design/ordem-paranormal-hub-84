import { Brain, Droplet, Eye, Skull, Zap } from "lucide-react";
import { ELEMENTOS } from "@/data/elementos";
import type { Elemento } from "@/data/tipos";

const ICONES = { sangue: Droplet, morte: Skull, conhecimento: Brain, energia: Zap, medo: Eye };
export function ElementoBadge({ el }: { el: Elemento }) {
  const I = ICONES[el];
  return <span className={`el-badge ${ELEMENTOS[el].cls}`}><I className="h-3.5 w-3.5" />{ELEMENTOS[el].nome}</span>;
}
