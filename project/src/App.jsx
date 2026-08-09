import { useState, useEffect } from "react";
import { supabase } from "./supabaseClient";
import {
  Scissors,
  Users,
  Package,
  Calendar,
  Settings,
  LayoutDashboard,
  TrendingUp,
  TrendingDown,
  Clock,
  Search,
  Plus,
  ChevronRight,
  ArrowLeft,
  Phone,
  Mail,
  MapPin,
  Camera,
  Pencil,
  MessageCircle,
  Send,
  CheckCircle2,
  Truck,
  X,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

const palette = {
  canvas: "#E7E2D6",
  panel: "#FBF9F4",
  ink: "#241F1C",
  inkSoft: "#5B534B",
  navy: "#2C3E50",
  thread: "#B23A2F",
  mustard: "#C08A2E",
  sage: "#5C7A5E",
  line: "#D8D0C0",
};

/* ---------- shared data ---------- */

const stages = [
  { id: "recu", label: "Reçu", tape: "0 cm" },
  { id: "livre", label: "Livré", tape: "100 cm" },
];

const MODELES = [
  "Grand boubou",
  "2 pièces",
  "3/4",
  "Costume africain",
  "Chemise manche longue",
  "Chemise manche courte",
];

const seedOrders = [
  { id: "C-014", client: "Camille Nguyen", piece: "Robe de soirée", modele: "Grand boubou", stage: "recu", depot: "2 août", due: "12 août", tissu: "Soie ivoire", urgent: false },
  { id: "C-015", client: "Théo Marchand", piece: "Costume 3 pièces", modele: "Costume africain", stage: "recu", depot: "30 juillet", due: "9 août", tissu: "Laine anthracite", urgent: true },
  { id: "C-016", client: "Inès Bouzid", piece: "Retouche blazer", modele: "2 pièces", stage: "recu", depot: "6 août", due: "14 août", tissu: "—", urgent: false },
  { id: "C-017", client: "Paul Renaud", piece: "Chemise sur-mesure", modele: "Chemise manche longue", stage: "recu", depot: "1 août", due: "10 août", tissu: "Popeline bleu ciel", urgent: true },
  { id: "C-018", client: "Léa Fontaine", piece: "Robe de mariée", modele: "Grand boubou", stage: "recu", depot: "20 juillet", due: "20 août", tissu: "Dentelle chantilly", urgent: false },
  { id: "C-019", client: "Marc Dubreuil", piece: "Ensemble sur-mesure", modele: "3/4", stage: "recu", depot: "7 août", due: "16 août", tissu: "Coton chino", urgent: false },
  { id: "C-020", client: "Sofia Almeida", piece: "Tenue kimono", modele: "2 pièces", stage: "livre", depot: "22 juillet", due: "5 août", tissu: "Crêpe imprimé", urgent: false },
  { id: "C-021", client: "Yanis Kader", piece: "Chemise d'été", modele: "Chemise manche courte", stage: "recu", depot: "5 août", due: "9 août", tissu: "—", urgent: false },
];

const measurements = [
  { label: "Tour de poitrine", value: 92, unit: "cm" },
  { label: "Tour de taille", value: 74, unit: "cm" },
  { label: "Tour de hanches", value: 98, unit: "cm" },
  { label: "Longueur dos", value: 41, unit: "cm" },
  { label: "Largeur épaules", value: 39, unit: "cm" },
  { label: "Longueur manche", value: 58, unit: "cm" },
  { label: "Tour de bras", value: 28, unit: "cm" },
  { label: "Hauteur poitrine", value: 26, unit: "cm" },
  { label: "Longueur jupe/robe", value: 105, unit: "cm" },
];

const clientHistory = [
  { id: "C-014", piece: "Robe de soirée", date: "en cours", stage: "Coupe", amount: "480 €" },
  { id: "C-009", piece: "Tailleur pantalon", date: "14 mai 2026", stage: "Livré", amount: "620 €" },
  { id: "C-003", piece: "Retouche manteau", date: "2 févr. 2026", stage: "Livré", amount: "45 €" },
  { id: "C-001", piece: "Robe cocktail", date: "18 nov. 2025", stage: "Livré", amount: "390 €" },
];

const dailyData = [
  { jour: "Lun", ca: 210 },
  { jour: "Mar", ca: 340 },
  { jour: "Mer", ca: 180 },
  { jour: "Jeu", ca: 460 },
  { jour: "Ven", ca: 520 },
  { jour: "Sam", ca: 610 },
  { jour: "Dim", ca: 0 },
];

const monthlyTrend = [
  { mois: "Mars", ca: 6200 },
  { mois: "Avr", ca: 7100 },
  { mois: "Mai", ca: 6800 },
  { mois: "Juin", ca: 8400 },
  { mois: "Juil", ca: 9200 },
  { mois: "Août", ca: 4320 },
];

const deliveries = [
  { id: "C-020", client: "Sofia Almeida", piece: "Veste kimono", phone: "06 71 22 40 18", date: "5 août", status: "notifie" },
  { id: "C-017", client: "Paul Renaud", piece: "Chemise sur-mesure", phone: "06 55 90 12 47", date: "10 août", status: "pret" },
  { id: "C-021", client: "Yanis Kader", piece: "Retouche pantalon", phone: "06 12 84 33 09", date: "9 août", status: "pret" },
  { id: "C-015", client: "Théo Marchand", piece: "Costume 3 pièces", phone: "06 38 47 91 62", date: "9 août", status: "attente" },
  { id: "C-018", client: "Léa Fontaine", piece: "Robe de mariée", phone: "06 84 15 67 23", date: "20 août", status: "attente" },
];

const recentActivity = [
  { label: "Paiement reçu — Camille Nguyen", amount: "+ 240 €", time: "il y a 2h" },
  { label: "Nouvelle commande — Marc Dubreuil", amount: "180 €", time: "il y a 4h" },
  { label: "Paiement reçu — Théo Marchand", amount: "+ 620 €", time: "hier" },
  { label: "Nouvelle cliente — Inès Bouzid", amount: "—", time: "hier" },
];

/* ---------- garment model illustrations ---------- */

function GarmentIcon({ modele, size = 40, color }) {
  const stroke = color || palette.inkSoft;
  const common = { fill: "none", stroke, strokeWidth: 1.4, strokeLinejoin: "round", strokeLinecap: "round" };

  const paths = {
    "Grand boubou": (
      <path d="M16 3c0 2-1.8 3-1.8 5s1.2 2.5 1.2 4l4.5 20H8l4.5-20c0-1.5 1.2-2.5 1.2-4S16 5 16 3 M9 9L4 16l3 2 M23 9l5 7-3 2" {...common} />
    ),
    "2 pièces": (
      <path d="M12 4l4-1.5 4 1.5 3 3.5-2.5 2.5-1.5-1V19H9V9.5L7.5 11 5 8.5z M11 19h10l1 10H10z" {...common} />
    ),
    "3/4": (
      <path d="M12 4l4-1.5 4 1.5 3 3.5-2.5 2.5-1.5-1v14l-1.5 6h-8L11 21V8.5L9.5 10 7 7.5z" {...common} />
    ),
    "Costume africain": (
      <path d="M11 3l5-1 5 1 3 4-2.5 3-2-2v22H10.5V7l-2 2-2.5-3z M16 2l2.5 4-2.5 3-2.5-3z" {...common} />
    ),
    "Chemise manche longue": (
      <path d="M12 4l4-1.5 4 1.5 3 3.5-2.5 2.5-1.5-1V27H9V8.5L7.5 9 5 7.5z M14 9v18 M18 9v18" {...common} />
    ),
    "Chemise manche courte": (
      <path d="M12 4l4-1.5 4 1.5 3 3.5-2.5 2.5-2-1.5v1.5l1 3-3.5 1V27H9v-8.5l-3.5-1 1-3v-1.5L4.5 9 7 5.5z" {...common} />
    ),
  };

  return (
    <svg width={size} height={size} viewBox="0 0 32 32">
      {paths[modele] || paths["Chemise manche courte"]}
    </svg>
  );
}

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-md px-3 py-2 text-xs font-mono" style={{ background: palette.ink, color: palette.panel }}>
      {label} · {payload[0].value} €
    </div>
  );
}

/* ---------- shared shell ---------- */

const NAV_ITEMS = [
  { id: "dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { id: "commandes", icon: Package, label: "Commandes" },
  { id: "clients", icon: Users, label: "Clients" },
  { id: "calendrier", icon: Calendar, label: "Livraisons" },
];

function Shell({ view, setView, children }) {
  return (
    <div
      className="min-h-screen w-full flex"
      style={{ background: palette.canvas, color: palette.ink, fontFamily: "'Inter', sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@500&display=swap');
        .font-display { font-family: 'Fraunces', serif; font-optical-sizing: auto; }
        .font-mono { font-family: 'IBM Plex Mono', monospace; }
        .swatch-card { transition: transform 0.15s ease, box-shadow 0.15s ease; }
        .swatch-card:hover { transform: translateY(-2px); box-shadow: 0 6px 16px rgba(36,31,28,0.12); }
      `}</style>

      <aside
        className="hidden md:flex flex-col justify-between w-20 lg:w-56 shrink-0 py-6 px-3 lg:px-5"
        style={{ background: palette.navy }}
      >
        <div>
          <div className="flex items-center gap-2 mb-10 px-1">
            <Scissors size={22} color={palette.panel} />
            <span className="hidden lg:inline font-display text-lg tracking-tight" style={{ color: palette.panel }}>
              Fil &amp; Aiguille
            </span>
          </div>
          <nav className="flex flex-col gap-1">
            {NAV_ITEMS.map(({ id, icon: Icon, label }) => {
              const active = view === id || (view === "fiche-client" && id === "clients");
              return (
                <button
                  key={id}
                  onClick={() => setView(id)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm"
                  style={{
                    background: active ? "rgba(251,249,244,0.12)" : "transparent",
                    color: active ? palette.panel : "rgba(251,249,244,0.6)",
                  }}
                >
                  <Icon size={18} />
                  <span className="hidden lg:inline">{label}</span>
                </button>
              );
            })}
          </nav>
        </div>
        <button
          onClick={() => setView("reglages")}
          className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm"
          style={{
            background: view === "reglages" ? "rgba(251,249,244,0.12)" : "transparent",
            color: view === "reglages" ? palette.panel : "rgba(251,249,244,0.6)",
          }}
        >
          <Settings size={18} />
          <span className="hidden lg:inline">Réglages</span>
        </button>
      </aside>

      {/* mobile nav */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 flex justify-around py-2 z-10"
        style={{ background: palette.navy }}
      >
        {NAV_ITEMS.map(({ id, icon: Icon }) => {
          const active = view === id || (view === "fiche-client" && id === "clients");
          return (
            <button key={id} onClick={() => setView(id)} className="p-2 rounded-md" style={{ color: active ? palette.panel : "rgba(251,249,244,0.5)" }}>
              <Icon size={20} />
            </button>
          );
        })}
        <button onClick={() => setView("reglages")} className="p-2 rounded-md" style={{ color: view === "reglages" ? palette.panel : "rgba(251,249,244,0.5)" }}>
          <Settings size={20} />
        </button>
      </nav>

      <main className="flex-1 min-w-0 overflow-y-auto pb-16 md:pb-0">{children}</main>
    </div>
  );
}

/* ---------- Dashboard view ---------- */

function DashboardView({ onFilterModele }) {
  const [period, setPeriod] = useState("jour");
  const kpis = {
    jour: { label: "Aujourd'hui", value: "610 €", delta: "+18%", up: true },
    hebdo: { label: "Cette semaine", value: "2 320 €", delta: "+6%", up: true },
    mois: { label: "Ce mois-ci", value: "4 320 €", delta: "-4%", up: false },
  };

  const modeleCounts = MODELES.map((modele) => ({
    modele,
    count: seedOrders.filter((o) => o.modele === modele).length,
  })).sort((a, b) => b.count - a.count);
  const maxModeleCount = Math.max(...modeleCounts.map((m) => m.count), 1);

  return (
    <div className="max-w-6xl mx-auto px-5 md:px-10 py-6">
      <div className="mb-6">
        <h1 className="font-display text-2xl md:text-[28px] leading-none" style={{ color: palette.ink }}>
          Tableau de bord
        </h1>
        <p className="text-sm mt-1" style={{ color: palette.inkSoft }}>
          Samedi 9 août 2026
        </p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="rounded-xl p-5" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
          <p className="text-[11px] uppercase tracking-wide mb-2 flex items-center gap-1.5" style={{ color: palette.inkSoft }}>
            <Users size={12} /> Clients au total
          </p>
          <p className="font-display text-3xl" style={{ color: palette.ink }}>87</p>
          <p className="text-xs mt-1.5 flex items-center gap-1" style={{ color: palette.sage }}>
            <TrendingUp size={12} /> +5 ce mois-ci
          </p>
        </div>

        {Object.entries(kpis).map(([key, k]) => (
          <button
            key={key}
            onClick={() => setPeriod(key)}
            className="rounded-xl p-5 text-left"
            style={{
              background: period === key ? palette.navy : palette.panel,
              border: `1px solid ${period === key ? palette.navy : palette.line}`,
            }}
          >
            <p className="text-[11px] uppercase tracking-wide mb-2" style={{ color: period === key ? "rgba(251,249,244,0.65)" : palette.inkSoft }}>
              CA · {k.label}
            </p>
            <p className="font-display text-3xl" style={{ color: period === key ? palette.panel : palette.ink }}>{k.value}</p>
            <p
              className="text-xs mt-1.5 flex items-center gap-1"
              style={{ color: k.up ? (period === key ? "#9CC29E" : palette.sage) : period === key ? "#E3A79B" : palette.thread }}
            >
              {k.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
              {k.delta} vs période précédente
            </p>
          </button>
        ))}
      </div>

      <div
        className="rounded-xl p-5 mb-6"
        style={{ background: palette.panel, border: `1px solid ${palette.line}` }}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg" style={{ color: palette.ink }}>Chiffre d'affaires — 7 derniers jours</h2>
          <span className="font-mono text-xs" style={{ color: palette.inkSoft }}>2 320 € total</span>
        </div>
        <div style={{ width: "100%", height: 220 }}>
          <ResponsiveContainer>
            <BarChart data={dailyData} barSize={28}>
              <CartesianGrid vertical={false} stroke={palette.line} />
              <XAxis dataKey="jour" tick={{ fill: palette.inkSoft, fontSize: 12, fontFamily: "Inter" }} axisLine={{ stroke: palette.line }} tickLine={false} />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(178,58,47,0.06)" }} />
              <Bar dataKey="ca" radius={[4, 4, 0, 0]} fill={palette.thread} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="rounded-xl p-5" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
          <h2 className="font-display text-lg mb-4" style={{ color: palette.ink }}>Tendance sur 6 mois</h2>
          <div style={{ width: "100%", height: 220 }}>
            <ResponsiveContainer>
              <LineChart data={monthlyTrend}>
                <CartesianGrid vertical={false} stroke={palette.line} />
                <XAxis dataKey="mois" tick={{ fill: palette.inkSoft, fontSize: 11, fontFamily: "Inter" }} axisLine={{ stroke: palette.line }} tickLine={false} />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="ca" stroke={palette.mustard} strokeWidth={2.5} dot={{ r: 3, fill: palette.mustard }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div
          className="rounded-xl p-5"
          style={{ background: palette.panel, border: `1px solid ${palette.line}` }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display text-lg" style={{ color: palette.ink }}>Modèles les plus demandés</h2>
            <span className="font-mono text-xs" style={{ color: palette.inkSoft }}>{seedOrders.length} commandes</span>
          </div>
          <div className="flex flex-col gap-3">
            {modeleCounts.map((m) => (
              <button
                key={m.modele}
                onClick={() => onFilterModele && onFilterModele(m.modele)}
                className="w-full text-left"
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span style={{ color: palette.ink }}>{m.modele}</span>
                  <span className="font-mono" style={{ color: palette.inkSoft }}>{m.count}</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: palette.canvas }}>
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${(m.count / maxModeleCount) * 100}%`, background: palette.thread, opacity: 0.75 }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-xl overflow-hidden" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
        <div className="px-5 py-4 border-b" style={{ borderColor: palette.line }}>
          <h2 className="font-display text-lg" style={{ color: palette.ink }}>Activité récente</h2>
        </div>
        {recentActivity.map((a, i) => (
          <div key={i} className="flex items-center justify-between px-5 py-3.5" style={{ borderTop: i === 0 ? "none" : `1px solid ${palette.line}` }}>
            <div className="flex items-center gap-3">
              <Clock size={14} color={palette.inkSoft} />
              <span className="text-sm" style={{ color: palette.ink }}>{a.label}</span>
            </div>
            <div className="flex items-center gap-4">
              <span className="font-mono text-xs" style={{ color: palette.inkSoft }}>{a.time}</span>
              <span className="font-mono text-sm w-16 text-right" style={{ color: a.amount.startsWith("+") ? palette.sage : palette.ink }}>{a.amount}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Commandes (kanban) view ---------- */

function CommandesView({ onOpenClient, initialModele }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [query, setQuery] = useState("");
  const [modeleFilter, setModeleFilter] = useState(initialModele || null);

  // Chargement initial depuis Supabase + écoute temps réel des changements
  // faits sur l'autre appareil (gérant ou assistante)
  useEffect(() => {
    let isMounted = true;

    async function loadOrders() {
      const { data, error } = await supabase
        .from("commandes")
        .select("*")
        .order("created_at", { ascending: true });
      if (!error && isMounted) setOrders(data || []);
      if (isMounted) setLoading(false);
    }
    loadOrders();

    const channel = supabase
      .channel("commandes-realtime")
      .on(
        "postgres_changes",
        { event: "*", schema: "public", table: "commandes" },
        (payload) => {
          setOrders((prev) => {
            if (payload.eventType === "INSERT") {
              return prev.some((o) => o.id === payload.new.id) ? prev : [...prev, payload.new];
            }
            if (payload.eventType === "UPDATE") {
              return prev.map((o) => (o.id === payload.new.id ? payload.new : o));
            }
            if (payload.eventType === "DELETE") {
              return prev.filter((o) => o.id !== payload.old.id);
            }
            return prev;
          });
        }
      )
      .subscribe();

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
  }, []);

  const markAsLivre = async (order) => {
    // Mise à jour optimiste locale, puis écriture dans Supabase
    setOrders((prev) => prev.map((o) => (o.id === order.id ? { ...o, stage: "livre" } : o)));
    setSelected((prev) => (prev ? { ...prev, stage: "livre" } : prev));
    const { error } = await supabase.from("commandes").update({ stage: "livre" }).eq("id", order.id);
    if (error) console.error("Erreur mise à jour commande :", error.message);
  };

  const filtered = orders.filter(
    (o) =>
      (o.client.toLowerCase().includes(query.toLowerCase()) || o.piece.toLowerCase().includes(query.toLowerCase())) &&
      (!modeleFilter || o.modele === modeleFilter)
  );

  return (
    <div className="flex h-full">
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="flex flex-col gap-3 px-5 md:px-8 py-5 border-b" style={{ borderColor: palette.line }}>
          <div className="flex items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl md:text-[28px] leading-none" style={{ color: palette.ink }}>Commandes en cours</h1>
              <p className="text-sm mt-1" style={{ color: palette.inkSoft }}>{filtered.length} pièce{filtered.length > 1 ? "s" : ""} sur le métier</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2 rounded-full px-3.5 py-2" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
                <Search size={15} color={palette.inkSoft} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Chercher une cliente, une pièce…"
                  className="bg-transparent outline-none text-sm w-44 lg:w-56"
                  style={{ color: palette.ink }}
                />
              </div>
              <button className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium" style={{ background: palette.thread, color: palette.panel }}>
                <Plus size={16} />
                <span className="hidden sm:inline">Nouvelle commande</span>
              </button>
            </div>
          </div>
          {modeleFilter && (
            <div className="flex items-center gap-2">
              <span className="text-xs" style={{ color: palette.inkSoft }}>Filtré par modèle :</span>
              <button
                onClick={() => setModeleFilter(null)}
                className="flex items-center gap-1.5 text-xs font-medium rounded-full px-3 py-1"
                style={{ background: palette.navy, color: palette.panel }}
              >
                {modeleFilter} ✕
              </button>
            </div>
          )}
        </header>

        <div className="flex-1 overflow-x-auto px-5 md:px-8 py-6">
          {loading && (
            <p className="text-sm mb-4" style={{ color: palette.inkSoft }}>Synchronisation des commandes…</p>
          )}
          <div className="flex gap-4 min-w-max lg:min-w-0 lg:grid lg:grid-cols-2 lg:max-w-2xl">
            {stages.map((stage) => {
              const stageOrders = filtered.filter((o) => o.stage === stage.id);
              return (
                <div key={stage.id} className="w-64 lg:w-auto shrink-0 flex flex-col">
                  <div className="mb-3">
                    <div className="flex items-baseline justify-between mb-1.5">
                      <span className="font-display text-[15px]" style={{ color: palette.ink }}>{stage.label}</span>
                      <span className="font-mono text-[11px]" style={{ color: palette.inkSoft }}>{stageOrders.length}</span>
                    </div>
                    <div className="relative h-2 rounded-full overflow-hidden" style={{ background: palette.line }}>
                      <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: stage.tape, maxWidth: "100%", background: palette.thread, opacity: 0.75 }} />
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    {stageOrders.map((order) => (
                      <button key={order.id} onClick={() => setSelected(order)} className="swatch-card text-left rounded-lg p-3.5 relative" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
                        <div className="absolute -top-1.5 left-4 w-3 h-3 rounded-full" style={{ background: palette.canvas, border: `1.5px solid ${palette.line}` }} />
                        <div className="flex items-start gap-3">
                          <div className="w-11 h-11 rounded-md flex items-center justify-center shrink-0" style={{ background: palette.canvas }}>
                            <GarmentIcon modele={order.modele} size={26} color={palette.thread} />
                          </div>
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <span className="font-mono text-[10px] tracking-wide" style={{ color: palette.inkSoft }}>{order.id}</span>
                              {order.urgent && (
                                <span className="text-[10px] font-medium px-1.5 py-0.5 rounded-full" style={{ background: "rgba(178,58,47,0.12)", color: palette.thread }}>Urgent</span>
                              )}
                            </div>
                            <p className="text-sm font-medium leading-snug mb-0.5 truncate" style={{ color: palette.ink }}>{order.modele}</p>
                            <p className="text-xs truncate" style={{ color: palette.inkSoft }}>{order.client}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between text-[11px] mt-2.5" style={{ color: palette.inkSoft }}>
                          <span className="flex items-center gap-1"><Clock size={11} />Déposé {order.depot}</span>
                          <ChevronRight size={13} />
                        </div>
                        <div className="text-[11px] mt-1 flex items-center gap-1" style={{ color: palette.thread }}>
                          <Truck size={11} />Livraison prévue {order.due}
                        </div>
                      </button>
                    ))}
                    {stageOrders.length === 0 && (
                      <div className="rounded-lg p-3.5 text-xs text-center" style={{ border: `1px dashed ${palette.line}`, color: palette.inkSoft }}>Aucune pièce ici</div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Order detail — now a modal/slide-over visible on ALL screen sizes, not just xl+ */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-end xl:items-stretch xl:justify-end"
          onClick={() => setSelected(null)}
        >
          <div className="absolute inset-0" style={{ background: "rgba(36,31,28,0.45)" }} />
          <aside
            onClick={(e) => e.stopPropagation()}
            className="relative w-full xl:w-80 shrink-0 xl:border-l px-6 py-6 max-h-[88vh] xl:max-h-none xl:h-full overflow-y-auto rounded-t-2xl xl:rounded-none"
            style={{ borderColor: palette.line, background: palette.panel }}
          >
            <div className="flex items-center justify-between mb-5">
              <span className="font-mono text-[11px]" style={{ color: palette.inkSoft }}>{selected.id}</span>
              <button onClick={() => setSelected(null)} className="flex items-center gap-1 text-xs" style={{ color: palette.inkSoft }}>
                <X size={14} /> Fermer
              </button>
            </div>
            <h2 className="font-display text-xl mb-1" style={{ color: palette.ink }}>{selected.piece}</h2>
            <button onClick={() => onOpenClient(selected.client)} className="text-sm mb-4 underline" style={{ color: palette.inkSoft }}>{selected.client}</button>

            <div className="rounded-lg flex flex-col items-center justify-center py-6 mb-5" style={{ background: palette.canvas }}>
              <GarmentIcon modele={selected.modele} size={100} color={palette.ink} />
              <span className="mt-3 text-xs font-medium px-2.5 py-1 rounded-full" style={{ background: palette.panel, color: palette.thread, border: `1px solid ${palette.line}` }}>
                {selected.modele}
              </span>
            </div>

            <div className="flex flex-col gap-4 text-sm">
              <div>
                <p className="text-[11px] uppercase tracking-wide mb-1" style={{ color: palette.inkSoft }}>Modèle</p>
                <select
                  defaultValue={selected.modele}
                  className="w-full text-sm rounded-md px-2.5 py-2"
                  style={{ background: palette.canvas, color: palette.ink, border: `1px solid ${palette.line}` }}
                >
                  {MODELES.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-wide mb-1" style={{ color: palette.inkSoft }}>Tissu</p>
                <p style={{ color: palette.ink }}>{selected.tissu}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wide mb-1" style={{ color: palette.inkSoft }}>Date de dépôt</p>
                  <p style={{ color: palette.ink }}>{selected.depot}</p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wide mb-1" style={{ color: palette.inkSoft }}>Livraison prévue</p>
                  <p style={{ color: palette.ink }}>{selected.due}</p>
                </div>
              </div>
            </div>

            {selected.stage === "recu" ? (
              <button
                onClick={() => markAsLivre(selected)}
                className="mt-6 w-full rounded-full py-2.5 text-sm font-medium"
                style={{ background: palette.sage, color: palette.panel }}
              >
                Marquer comme livré
              </button>
            ) : (
              <div className="mt-6 w-full rounded-full py-2.5 text-sm font-medium text-center flex items-center justify-center gap-1.5" style={{ background: "rgba(92,122,94,0.14)", color: palette.sage }}>
                <CheckCircle2 size={14} /> Livré
              </div>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

/* ---------- Fiche client view ---------- */

function FicheClientView({ onBack }) {
  const [tab, setTab] = useState("mensurations");
  const [editing, setEditing] = useState(false);
  const [values, setValues] = useState(measurements.map((m) => m.value));
  const [lastUpdate, setLastUpdate] = useState("3 août 2026");

  const handleSave = () => {
    setEditing(false);
    setLastUpdate("9 août 2026");
  };

  return (
    <div className="max-w-5xl mx-auto px-5 md:px-10 py-6">
      <button onClick={onBack} className="flex items-center gap-1.5 text-sm mb-5" style={{ color: palette.inkSoft }}>
        <ArrowLeft size={15} />
        Retour aux clients
      </button>

      <div className="rounded-xl p-5 md:p-6 flex flex-col sm:flex-row sm:items-center gap-5 mb-6" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
        <div className="w-16 h-16 rounded-full flex items-center justify-center font-display text-2xl shrink-0" style={{ background: palette.mustard, color: palette.panel }}>CN</div>
        <div className="flex-1 min-w-0">
          <h1 className="font-display text-2xl mb-0.5" style={{ color: palette.ink }}>Camille Nguyen</h1>
          <p className="text-sm mb-3" style={{ color: palette.inkSoft }}>Cliente depuis novembre 2025 · 4 commandes</p>
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm" style={{ color: palette.inkSoft }}>
            <span className="flex items-center gap-1.5"><Phone size={13} /> 06 42 18 73 05</span>
            <span className="flex items-center gap-1.5"><Mail size={13} /> camille.nguyen@mail.com</span>
            <span className="flex items-center gap-1.5"><MapPin size={13} /> Lyon 6e</span>
          </div>
        </div>
        <button className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium self-start sm:self-center" style={{ background: palette.thread, color: palette.panel }}>
          <Plus size={15} />
          Nouvelle commande
        </button>
      </div>

      <div className="flex gap-6 border-b mb-6" style={{ borderColor: palette.line }}>
        {[
          { id: "mensurations", label: "Mensurations" },
          { id: "historique", label: "Historique" },
          { id: "notes", label: "Notes & photos" },
        ].map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)} className="pb-3 text-sm font-medium" style={{ color: tab === t.id ? palette.ink : palette.inkSoft, borderBottom: tab === t.id ? `2px solid ${palette.thread}` : "2px solid transparent" }}>
            {t.label}
          </button>
        ))}
      </div>

      {tab === "mensurations" && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-xl p-5" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display text-lg" style={{ color: palette.ink }}>Carnet de mesures</h2>
              {editing ? (
                <div className="flex items-center gap-3">
                  <button onClick={() => { setEditing(false); setValues(measurements.map((m) => m.value)); }} className="text-xs" style={{ color: palette.inkSoft }}>
                    Annuler
                  </button>
                  <button onClick={handleSave} className="text-xs font-medium" style={{ color: palette.sage }}>
                    Enregistrer
                  </button>
                </div>
              ) : (
                <button onClick={() => setEditing(true)} className="flex items-center gap-1.5 text-xs" style={{ color: palette.thread }}>
                  <Pencil size={12} /> Modifier
                </button>
              )}
            </div>
            <div className="flex flex-col divide-y" style={{ borderColor: palette.line }}>
              {measurements.map((m, i) => (
                <div key={m.label} className="flex items-center justify-between py-2.5" style={{ borderColor: palette.line }}>
                  <span className="text-sm" style={{ color: palette.inkSoft }}>{m.label}</span>
                  {editing ? (
                    <div className="flex items-center gap-1.5">
                      <input
                        type="number"
                        value={values[i]}
                        onChange={(e) => {
                          const next = [...values];
                          next[i] = e.target.value;
                          setValues(next);
                        }}
                        className="w-16 text-right font-mono text-sm rounded px-2 py-1"
                        style={{ background: palette.canvas, border: `1px solid ${palette.line}`, color: palette.ink }}
                      />
                      <span className="font-mono text-xs" style={{ color: palette.inkSoft }}>{m.unit}</span>
                    </div>
                  ) : (
                    <span className="font-mono text-sm" style={{ color: palette.ink }}>{values[i]} {m.unit}</span>
                  )}
                </div>
              ))}
            </div>
            <p className="text-[11px] mt-4" style={{ color: palette.inkSoft }}>Dernière mise à jour : {lastUpdate}</p>
          </div>

          <div className="rounded-xl p-5 flex flex-col items-center justify-center" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
            <h2 className="font-display text-lg self-start mb-4" style={{ color: palette.ink }}>Schéma corporel</h2>
            <svg width="140" height="260" viewBox="0 0 140 260" fill="none">
              <circle cx="70" cy="30" r="20" stroke={palette.inkSoft} strokeWidth="1.5" />
              <line x1="70" y1="50" x2="70" y2="160" stroke={palette.inkSoft} strokeWidth="1.5" />
              <line x1="70" y1="70" x2="20" y2="140" stroke={palette.inkSoft} strokeWidth="1.5" />
              <line x1="70" y1="70" x2="120" y2="140" stroke={palette.inkSoft} strokeWidth="1.5" />
              <line x1="70" y1="160" x2="35" y2="250" stroke={palette.inkSoft} strokeWidth="1.5" />
              <line x1="70" y1="160" x2="105" y2="250" stroke={palette.inkSoft} strokeWidth="1.5" />
              <line x1="35" y1="75" x2="105" y2="75" stroke={palette.thread} strokeWidth="2" />
              <text x="110" y="79" fontSize="10" fill={palette.thread} fontFamily="IBM Plex Mono">92</text>
              <line x1="45" y1="105" x2="95" y2="105" stroke={palette.mustard} strokeWidth="2" />
              <text x="100" y="109" fontSize="10" fill={palette.mustard} fontFamily="IBM Plex Mono">74</text>
              <line x1="30" y1="140" x2="110" y2="140" stroke={palette.sage} strokeWidth="2" />
              <text x="115" y="144" fontSize="10" fill={palette.sage} fontFamily="IBM Plex Mono">98</text>
            </svg>
            <p className="text-[11px] mt-3 text-center" style={{ color: palette.inkSoft }}>Poitrine · Taille · Hanches</p>
          </div>
        </div>
      )}

      {tab === "historique" && (
        <div className="rounded-xl overflow-hidden" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
          {clientHistory.map((h, i) => (
            <div key={h.id} className="flex items-center justify-between px-5 py-4" style={{ borderTop: i === 0 ? "none" : `1px solid ${palette.line}` }}>
              <div className="flex items-center gap-4">
                <span className="font-mono text-[11px] w-14" style={{ color: palette.inkSoft }}>{h.id}</span>
                <div>
                  <p className="text-sm font-medium" style={{ color: palette.ink }}>{h.piece}</p>
                  <p className="text-xs" style={{ color: palette.inkSoft }}>{h.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-[11px] font-medium px-2 py-1 rounded-full" style={{ background: h.stage === "Livré" ? "rgba(92,122,94,0.14)" : "rgba(192,138,46,0.16)", color: h.stage === "Livré" ? palette.sage : palette.mustard }}>{h.stage}</span>
                <span className="font-mono text-sm" style={{ color: palette.ink }}>{h.amount}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "notes" && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-xl p-5" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
            <h2 className="font-display text-lg mb-3" style={{ color: palette.ink }}>Notes</h2>
            <p className="text-sm leading-relaxed" style={{ color: palette.inkSoft }}>
              Préfère les coupes ajustées à la taille. Sensible aux tissus synthétiques (privilégier matières naturelles). Essayages toujours en fin de journée, après 18h.
            </p>
          </div>
          <div className="rounded-xl p-5" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display text-lg" style={{ color: palette.ink }}>Book photo</h2>
              <button className="flex items-center gap-1.5 text-xs" style={{ color: palette.thread }}><Camera size={12} /> Ajouter</button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((n) => (
                <div key={n} className="aspect-square rounded-md flex items-center justify-center" style={{ background: palette.canvas, border: `1px dashed ${palette.line}` }}>
                  <Camera size={16} color={palette.inkSoft} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------- Livraisons view (notifications SMS / WhatsApp) ---------- */

function LivraisonsView() {
  const [items, setItems] = useState(deliveries);
  const [channel, setChannel] = useState("whatsapp");
  const [target, setTarget] = useState(null);

  const template = (client, piece) =>
    `Bonjour ${client.split(" ")[0]}, votre pièce "${piece}" est prête ! Vous pouvez venir la récupérer à l'atelier aux horaires habituels. À bientôt 🧵`;

  const statusMeta = {
    attente: { label: "En atelier", color: palette.inkSoft, bg: "transparent" },
    pret: { label: "Prêt à notifier", color: palette.mustard, bg: "rgba(192,138,46,0.14)" },
    notifie: { label: "Client notifié", color: palette.sage, bg: "rgba(92,122,94,0.14)" },
  };

  const sendNotification = (order) => {
    setItems((prev) => prev.map((o) => (o.id === order.id ? { ...o, status: "notifie" } : o)));
    setTarget(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-5 md:px-10 py-6">
      <div className="mb-6">
        <h1 className="font-display text-2xl md:text-[28px] leading-none" style={{ color: palette.ink }}>Livraisons</h1>
        <p className="text-sm mt-1" style={{ color: palette.inkSoft }}>
          Prévenez vos clientes par SMS ou WhatsApp dès qu'une pièce est prête
        </p>
      </div>

      {/* Channel toggle */}
      <div className="flex items-center gap-2 mb-5">
        <span className="text-xs mr-1" style={{ color: palette.inkSoft }}>Canal par défaut</span>
        {[
          { id: "whatsapp", label: "WhatsApp", icon: MessageCircle },
          { id: "sms", label: "SMS", icon: Send },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setChannel(id)}
            className="flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium"
            style={{
              background: channel === id ? palette.navy : palette.panel,
              color: channel === id ? palette.panel : palette.inkSoft,
              border: `1px solid ${channel === id ? palette.navy : palette.line}`,
            }}
          >
            <Icon size={13} />
            {label}
          </button>
        ))}
      </div>

      <div className="rounded-xl overflow-hidden" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
        {items.map((d, i) => {
          const meta = statusMeta[d.status];
          return (
            <div key={d.id} style={{ borderTop: i === 0 ? "none" : `1px solid ${palette.line}` }}>
              <div className="flex items-center justify-between px-5 py-4 gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: palette.canvas }}>
                    <Truck size={15} color={palette.inkSoft} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: palette.ink }}>{d.piece}</p>
                    <p className="text-xs truncate" style={{ color: palette.inkSoft }}>{d.client} · {d.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-[11px] font-medium px-2.5 py-1 rounded-full whitespace-nowrap" style={{ background: meta.bg, color: meta.color }}>
                    {meta.label}
                  </span>
                  {d.status === "pret" && (
                    <button
                      onClick={() => setTarget(target?.id === d.id ? null : d)}
                      className="flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium whitespace-nowrap"
                      style={{ background: palette.thread, color: palette.panel }}
                    >
                      <MessageCircle size={13} />
                      Notifier
                    </button>
                  )}
                  {d.status === "notifie" && <CheckCircle2 size={16} color={palette.sage} />}
                </div>
              </div>

              {/* inline preview / send panel */}
              {target?.id === d.id && (
                <div className="mx-5 mb-4 rounded-lg p-4" style={{ background: palette.canvas, border: `1px solid ${palette.line}` }}>
                  <p className="text-[11px] uppercase tracking-wide mb-2" style={{ color: palette.inkSoft }}>
                    Aperçu — {channel === "whatsapp" ? "WhatsApp" : "SMS"} vers {d.phone}
                  </p>
                  <div
                    className="rounded-lg px-3.5 py-2.5 text-sm mb-3 max-w-sm"
                    style={{ background: channel === "whatsapp" ? "#DCF3D6" : palette.panel, color: palette.ink, border: channel === "sms" ? `1px solid ${palette.line}` : "none" }}
                  >
                    {template(d.client, d.piece)}
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => sendNotification(d)}
                      className="flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium"
                      style={{ background: palette.sage, color: palette.panel }}
                    >
                      <Send size={12} />
                      Envoyer maintenant
                    </button>
                    <button onClick={() => setTarget(null)} className="rounded-full px-4 py-2 text-xs font-medium" style={{ color: palette.inkSoft }}>
                      Annuler
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <p className="text-[11px] mt-4" style={{ color: palette.inkSoft }}>
        Astuce : passez une commande en "Livré" dans le kanban pour l'ajouter automatiquement ici.
      </p>
    </div>
  );
}

/* ---------- Clients list view (entry point to fiche client) ---------- */

function ClientsListView({ onOpenClient }) {
  const clients = [
    { name: "Camille Nguyen", orders: 4, last: "480 €", initials: "CN" },
    { name: "Théo Marchand", orders: 2, last: "620 €", initials: "TM" },
    { name: "Inès Bouzid", orders: 1, last: "45 €", initials: "IB" },
    { name: "Paul Renaud", orders: 3, last: "210 €", initials: "PR" },
    { name: "Léa Fontaine", orders: 1, last: "1 200 €", initials: "LF" },
  ];
  return (
    <div className="max-w-4xl mx-auto px-5 md:px-10 py-6">
      <h1 className="font-display text-2xl mb-5" style={{ color: palette.ink }}>Clients</h1>
      <div className="rounded-xl overflow-hidden" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
        {clients.map((c, i) => (
          <button
            key={c.name}
            onClick={() => onOpenClient(c.name)}
            className="w-full flex items-center justify-between px-5 py-4 text-left"
            style={{ borderTop: i === 0 ? "none" : `1px solid ${palette.line}` }}
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full flex items-center justify-center font-display text-sm" style={{ background: palette.mustard, color: palette.panel }}>{c.initials}</div>
              <div>
                <p className="text-sm font-medium" style={{ color: palette.ink }}>{c.name}</p>
                <p className="text-xs" style={{ color: palette.inkSoft }}>{c.orders} commande{c.orders > 1 ? "s" : ""}</p>
              </div>
            </div>
            <ChevronRight size={16} color={palette.inkSoft} />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Réglages view (new — was previously an inactive button) ---------- */

const REGLAGES_FIELDS = [
  { key: "nom", label: "Nom de l'atelier", type: "text", value: "Fil & Aiguille" },
  { key: "adresse", label: "Adresse", type: "text", value: "12 rue des Tisserands, Lyon" },
  { key: "canal", label: "Canal de notification par défaut", type: "select", value: "WhatsApp", options: ["WhatsApp", "SMS"] },
  { key: "devise", label: "Devise", type: "select", value: "EUR (€)", options: ["EUR (€)", "USD ($)", "XOF (FCFA)"] },
  { key: "telephone", label: "Téléphone de l'atelier", type: "text", value: "06 00 00 00 00" },
  { key: "email", label: "Email de contact", type: "text", value: "contact@filaiguille.fr" },
];

function ReglagesView() {
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [values, setValues] = useState(
    Object.fromEntries(REGLAGES_FIELDS.map((f) => [f.key, f.value]))
  );
  const [draft, setDraft] = useState(values);
  const [savedAt, setSavedAt] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadReglages() {
      const { data, error } = await supabase.from("reglages").select("*").eq("id", 1).single();
      if (!error && data && isMounted) {
        setValues(data);
        setDraft(data);
      }
      if (isMounted) setLoading(false);
    }
    loadReglages();

    const channel = supabase
      .channel("reglages-realtime")
      .on(
        "postgres_changes",
        { event: "UPDATE", schema: "public", table: "reglages", filter: "id=eq.1" },
        (payload) => {
          setValues(payload.new);
          if (!editing) setDraft(payload.new);
        }
      )
      .subscribe();

    return () => {
      isMounted = false;
      supabase.removeChannel(channel);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const startEditing = () => {
    setDraft(values);
    setEditing(true);
  };

  const cancelEditing = () => {
    setDraft(values);
    setEditing(false);
  };

  const save = async () => {
    setValues(draft);
    setEditing(false);
    const { error } = await supabase.from("reglages").update(draft).eq("id", 1);
    if (error) {
      console.error("Erreur mise à jour réglages :", error.message);
      return;
    }
    setSavedAt(new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }));
  };

  return (
    <div className="max-w-3xl mx-auto px-5 md:px-10 py-6">
      <div className="flex items-center justify-between mb-1">
        <h1 className="font-display text-2xl" style={{ color: palette.ink }}>Réglages</h1>
        {editing ? (
          <div className="flex items-center gap-3">
            <button onClick={cancelEditing} className="text-xs" style={{ color: palette.inkSoft }}>
              Annuler
            </button>
            <button onClick={save} className="text-xs font-medium" style={{ color: palette.sage }}>
              Enregistrer
            </button>
          </div>
        ) : (
          <button onClick={startEditing} className="flex items-center gap-1.5 text-xs" style={{ color: palette.thread }}>
            <Pencil size={12} /> Modifier
          </button>
        )}
      </div>
      <p className="text-sm mb-6" style={{ color: palette.inkSoft }}>
        {loading ? "Synchronisation…" : "Informations générales de l'atelier"}
        {savedAt ? ` · enregistré à ${savedAt}` : ""}
      </p>
      <div className="rounded-xl overflow-hidden" style={{ background: palette.panel, border: `1px solid ${palette.line}` }}>
        {REGLAGES_FIELDS.map((f, i) => (
          <div key={f.key} className="flex items-center justify-between gap-4 px-5 py-4" style={{ borderTop: i === 0 ? "none" : `1px solid ${palette.line}` }}>
            <span className="text-sm shrink-0" style={{ color: palette.inkSoft }}>{f.label}</span>
            {editing ? (
              f.type === "select" ? (
                <select
                  value={draft[f.key]}
                  onChange={(e) => setDraft((prev) => ({ ...prev, [f.key]: e.target.value }))}
                  className="text-sm text-right rounded-md px-2.5 py-1.5"
                  style={{ background: palette.canvas, color: palette.ink, border: `1px solid ${palette.line}` }}
                >
                  {f.options.map((o) => (
                    <option key={o} value={o}>{o}</option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={draft[f.key]}
                  onChange={(e) => setDraft((prev) => ({ ...prev, [f.key]: e.target.value }))}
                  className="text-sm text-right rounded-md px-2.5 py-1.5 flex-1 max-w-[60%]"
                  style={{ background: palette.canvas, color: palette.ink, border: `1px solid ${palette.line}` }}
                />
              )
            ) : (
              <span className="text-sm font-medium text-right" style={{ color: palette.ink }}>{values[f.key]}</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- App root ---------- */

export default function App() {
  const [view, setView] = useState("dashboard");
  const [modeleFilter, setModeleFilter] = useState(null);

  return (
    <Shell view={view} setView={setView}>
      {view === "dashboard" && (
        <DashboardView
          onFilterModele={(modele) => {
            setModeleFilter(modele);
            setView("commandes");
          }}
        />
      )}
      {view === "commandes" && <CommandesView onOpenClient={() => setView("fiche-client")} initialModele={modeleFilter} />}
      {view === "clients" && <ClientsListView onOpenClient={() => setView("fiche-client")} />}
      {view === "fiche-client" && <FicheClientView onBack={() => setView("clients")} />}
      {view === "calendrier" && <LivraisonsView />}
      {view === "reglages" && <ReglagesView />}
    </Shell>
  );
}