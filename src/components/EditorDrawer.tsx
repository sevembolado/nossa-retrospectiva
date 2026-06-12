import { useState } from "react";
import { LoveSettings, TimelineEvent, GalleryImage } from "../types";
import { 
  X, Settings, Save, RotateCcw, FileText, Image, Calendar, 
  Sparkles, Heart, Plus, Trash2, Copy, Check, Info, FileSpreadsheet, ListTodo
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Helper function to clean common wrong user image links (like Imgur galleries and Google Drive page links)
function cleanImageLink(url: string): string {
  if (!url) return "";
  let clean = url.trim();

  // Imgur gallery, album, or page URL resolver
  if (clean.includes("imgur.com")) {
    const hashIndex = clean.indexOf("#");
    if (hashIndex !== -1) {
      const hashPart = clean.substring(hashIndex + 1);
      if (/^[a-zA-Z0-9]+$/.test(hashPart)) {
        return `https://i.imgur.com/${hashPart}.jpg`;
      }
    }

    const galleryMatch = clean.match(/imgur\.com\/gallery\/([a-zA-Z0-9-]+)/);
    if (galleryMatch) {
      const idOrSlug = galleryMatch[1];
      const slugParts = idOrSlug.split("-");
      const realId = slugParts[slugParts.length - 1];
      return `https://i.imgur.com/${realId}.jpg`;
    }

    const albumMatch = clean.match(/imgur\.com\/a\/([a-zA-Z0-9]+)/);
    if (albumMatch) {
      return `https://i.imgur.com/${albumMatch[1]}.jpg`;
    }

    if (!clean.includes("i.imgur.com")) {
      const standardMatch = clean.match(/imgur\.com\/([a-zA-Z0-9]+)/);
      if (standardMatch) {
        return `https://i.imgur.com/${standardMatch[1]}.jpg`;
      }
    }
  }

  // Google Drive link resolver
  if (clean.includes("drive.google.com")) {
    const driveMatch = clean.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || clean.match(/[?&]id=([a-zA-Z0-9_-]+)/);
    if (driveMatch) {
      return `https://lh3.googleusercontent.com/d/${driveMatch[1]}`;
    }
  }

  return clean;
}

interface EditorDrawerProps {
  settings: LoveSettings;
  onSave: (newSettings: LoveSettings) => void;
  onReset: () => void;
}

type TabType = "general" | "photos" | "timeline" | "gallery" | "export";

export default function EditorDrawer({ settings, onSave, onReset }: EditorDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>("general");
  const [localSettings, setLocalSettings] = useState<LoveSettings>({ ...settings });
  const [copied, setCopied] = useState(false);

  // Sync state if settings change from outside
  useState(() => {
    setLocalSettings({ ...settings });
  });

  const handleChange = (key: keyof LoveSettings, value: any) => {
    let finalValue = value;
    if (key === "heroImageUrl" || key === "surpriseImageUrl") {
      finalValue = cleanImageLink(value);
    }
    setLocalSettings((prev) => ({
      ...prev,
      [key]: finalValue
    }));
  };

  const handleParagraphChange = (index: number, value: string) => {
    const updated = [...localSettings.letterParagraphs];
    updated[index] = value;
    handleChange("letterParagraphs", updated);
  };

  const addParagraph = () => {
    handleChange("letterParagraphs", [...localSettings.letterParagraphs, "Novo parágrafo de amor..."]);
  };

  const removeParagraph = (index: number) => {
    const updated = localSettings.letterParagraphs.filter((_, i) => i !== index);
    handleChange("letterParagraphs", updated);
  };

  const handleTimelineChange = (index: number, field: keyof TimelineEvent, value: string) => {
    let finalValue = value;
    if (field === "imageUrl") {
      finalValue = cleanImageLink(value);
    }
    const updated = [...localSettings.timelineEvents];
    updated[index] = { ...updated[index], [field]: finalValue };
    handleChange("timelineEvents", updated);
  };

  const addTimelineEvent = () => {
    const newEvent: TimelineEvent = {
      id: "t" + (localSettings.timelineEvents.length + 1) + "_" + Date.now(),
      title: "Novo Momento Especial",
      date: "Data do Momento",
      description: "Descrição rápida deste momento incrível.",
      imageUrl: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop"
    };
    handleChange("timelineEvents", [...localSettings.timelineEvents, newEvent]);
  };

  const removeTimelineEvent = (index: number) => {
    const updated = localSettings.timelineEvents.filter((_, i) => i !== index);
    handleChange("timelineEvents", updated);
  };

  const handleGalleryChange = (index: number, field: keyof GalleryImage, value: string) => {
    let finalValue = value;
    if (field === "url") {
      finalValue = cleanImageLink(value);
    }
    const updated = [...localSettings.galleryImages];
    updated[index] = { ...updated[index], [field]: finalValue };
    handleChange("galleryImages", updated);
  };

  const addGalleryImage = () => {
    const newImg: GalleryImage = {
      id: "g" + (localSettings.galleryImages.length + 1) + "_" + Date.now(),
      url: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?q=80&w=600",
      caption: "Nova foto linda do casal"
    };
    handleChange("galleryImages", [...localSettings.galleryImages, newImg]);
  };

  const removeGalleryImage = (index: number) => {
    const updated = localSettings.galleryImages.filter((_, i) => i !== index);
    handleChange("galleryImages", updated);
  };

  const handleSave = () => {
    onSave(localSettings);
    setIsOpen(false);
    alert("Configurações salvas e aplicadas na página com sucesso! ❤️");
  };

  const handleCopyJSON = () => {
    // Generate code directly pasting inside mockData.ts
    const codeToCopy = `export const DEFAULT_LOVE_SETTINGS = ${JSON.stringify(localSettings, null, 2)};`;
    navigator.clipboard.writeText(codeToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => {
          setLocalSettings({ ...settings });
          setIsOpen(true);
        }}
        className="fixed bottom-6 right-6 bg-[#5c0f18] text-[#e8c39e] border-2 border-[#c4a25c]/80 p-4 rounded-full shadow-2xl flex items-center justify-center cursor-pointer hover:scale-110 hover:bg-[#721520] active:scale-95 transition-all z-40 group"
        title="Painel de Edição"
        id="open-editor-btn"
      >
        <Settings className="w-6 h-6 animate-[spin_6s_infinite_linear] group-hover:text-white" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 font-sans text-xs font-bold uppercase tracking-wider text-[#e8c39e]">
          Painel do Cupido
        </span>
      </button>

      {/* Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Dark Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40"
            />

            {/* Sliding Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35 }}
              className="fixed top-0 right-0 h-full w-full sm:w-md md:w-xl bg-[#faf8f5] shadow-2xl z-50 border-l border-neutral-200 overflow-y-auto flex flex-col font-sans"
              id="cupid-editor-drawer"
            >
              {/* Header */}
              <div className="p-6 border-b border-rose-100 bg-[#5c0f18] text-[#e8c39e] flex items-center justify-between sticky top-0 z-10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-950/40 rounded-full border border-[#c4a25c]/50">
                    <Heart className="w-6 h-6 text-red-400 fill-current" />
                  </div>
                  <div>
                    <h2 className="text-lg font-serif font-black tracking-wide text-white flex items-center gap-1.5">
                      Painel do Cupido 
                    </h2>
                    <p className="text-[11px] font-sans text-rose-200 tracking-wider">
                      Personalize textos, fotos e faça seu deploy!
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 px-2.5 rounded-full hover:bg-white/10 text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5 inline" />
                </button>
              </div>

              {/* Warning Info */}
              <div className="bg-amber-50 border-b border-amber-200 p-4 px-6 text-neutral-700 text-xs flex items-start gap-2.5">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p className="leading-relaxed font-sans">
                  Suas alterações ficarão salvas no seu navegador. Quando terminar, vá na aba <strong>Exportar JSON</strong> para copiar o código final e substituir em seu arquivo <code>src/mockData.ts</code> de modo permanente para rodar na Hostinger!
                </p>
              </div>

              {/* Editor Tabs */}
              <div className="flex border-b border-neutral-200 bg-white sticky top-[108px] z-10 scrollbar-none overflow-x-auto text-xs shrink-0 select-none">
                <button
                  onClick={() => setActiveTab("general")}
                  className={`flex-1 py-3 px-3 border-b-2 font-bold transition-all text-center flex items-center justify-center gap-1 shrink-0 ${
                    activeTab === "general"
                      ? "border-[#5c0f18] text-[#5c0f18] bg-rose-50/20"
                      : "border-transparent text-neutral-500 hover:text-neutral-800"
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  Textos
                </button>
                <button
                  onClick={() => setActiveTab("photos")}
                  className={`flex-1 py-3 px-3 border-b-2 font-bold transition-all text-center flex items-center justify-center gap-1 shrink-0 ${
                    activeTab === "photos"
                      ? "border-[#5c0f18] text-[#5c0f18] bg-rose-50/20"
                      : "border-transparent text-neutral-500 hover:text-neutral-800"
                  }`}
                >
                  <Image className="w-3.5 h-3.5" />
                  Fotos
                </button>
                <button
                  onClick={() => setActiveTab("timeline")}
                  className={`flex-1 py-3 px-3 border-b-2 font-bold transition-all text-center flex items-center justify-center gap-1 shrink-0 ${
                    activeTab === "timeline"
                      ? "border-[#5c0f18] text-[#5c0f18] bg-rose-50/20"
                      : "border-transparent text-neutral-500 hover:text-neutral-800"
                  }`}
                >
                  <Calendar className="w-3.5 h-3.5" />
                  História
                </button>
                <button
                  onClick={() => setActiveTab("gallery")}
                  className={`flex-1 py-3 px-3 border-b-2 font-bold transition-all text-center flex items-center justify-center gap-1 shrink-0 ${
                    activeTab === "gallery"
                      ? "border-[#5c0f18] text-[#5c0f18] bg-rose-50/20"
                      : "border-transparent text-neutral-500 hover:text-neutral-800"
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Galeria
                </button>
                <button
                  onClick={() => setActiveTab("export")}
                  className={`flex-1 py-3 px-4 border-b-2 font-bold transition-all text-center flex items-center justify-center gap-1 shrink-0 text-amber-700 ${
                    activeTab === "export"
                      ? "border-amber-600 bg-amber-50/30 text-amber-900 font-extrabold"
                      : "border-transparent hover:text-amber-900"
                  }`}
                >
                  <FileSpreadsheet className="w-3.5 h-3.5 text-amber-600" />
                  Exportar
                </button>
              </div>

              {/* Scrollable Form Content */}
              <div className="flex-1 p-6 space-y-6 overflow-y-auto">
                {/* 1. Tab General (Text-based fields) */}
                {activeTab === "general" && (
                  <div className="space-y-5">
                    {/* Partner Name */}
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wide mb-1.5">
                        Nome da Pessoa Amada
                      </label>
                      <input
                        type="text"
                        value={localSettings.partnerName}
                        onChange={(e) => handleChange("partnerName", e.target.value)}
                        className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-200 text-sm bg-white"
                        placeholder="Ex: Minha Linda, Maria..."
                      />
                    </div>

                    {/* Anniversary Date */}
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wide mb-1.5 flex items-center gap-1">
                        Data de Aniversário de Namoro/Encontro
                      </label>
                      <input
                        type="datetime-local"
                        value={localSettings.anniversaryDate.substring(0, 16)}
                        onChange={(e) => handleChange("anniversaryDate", e.target.value ? `${e.target.value}:00` : "")}
                        className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-200 text-sm bg-white"
                      />
                      <span className="text-[10px] text-neutral-500 mt-1 block">
                        Usado para alimentar o contador regressivo de tempo real.
                      </span>
                    </div>

                    {/* Hero Typing phrase */}
                    <div>
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wide mb-1.5">
                        Frase de Efeito no Topo (Efeito Máquina de Escrever)
                      </label>
                      <textarea
                        rows={2}
                        value={localSettings.heroPhrase}
                        onChange={(e) => handleChange("heroPhrase", e.target.value)}
                        className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-200 text-sm bg-white resize-none"
                        placeholder="Escreva uma frase de amor especial..."
                      />
                    </div>

                    {/* Letter Title */}
                    <div className="border-t border-rose-100 pt-4">
                      <h3 className="text-sm font-serif font-bold text-[#5c0f18] mb-3">Carta Secreta no Envelope</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wide mb-1">
                            Título da Carta
                          </label>
                          <input
                            type="text"
                            value={localSettings.letterTitle}
                            onChange={(e) => handleChange("letterTitle", e.target.value)}
                            className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-200 text-sm bg-white"
                          />
                        </div>

                        {/* List of Letter Paragraphs */}
                        <div>
                          <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wide mb-1.5 flex justify-between items-center">
                            <span>Parágrafos da Carta ({localSettings.letterParagraphs.length})</span>
                            <button
                              type="button"
                              onClick={addParagraph}
                              className="text-xs text-[#5c0f18] hover:underline font-bold flex items-center gap-0.5"
                            >
                              <Plus className="w-3.5 h-3.5" /> Adicionar
                            </button>
                          </label>
                          <div className="space-y-3">
                            {localSettings.letterParagraphs.map((para, idx) => (
                              <div key={idx} className="relative group flex items-start gap-1.5">
                                <textarea
                                  rows={4}
                                  value={para}
                                  onChange={(e) => handleParagraphChange(idx, e.target.value)}
                                  className="w-full p-2.5 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-200 text-xs bg-white resize-y"
                                />
                                {localSettings.letterParagraphs.length > 1 && (
                                  <button
                                    onClick={() => removeParagraph(idx)}
                                    className="p-1 text-neutral-400 hover:text-red-600 transition-colors cursor-pointer self-start"
                                    title="Excluir parágrafo"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Popups Content */}
                    <div className="border-t border-rose-100 pt-4">
                      <h3 className="text-sm font-serif font-bold text-[#5c0f18] mb-3">Modal de Surpresa</h3>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wide mb-1">
                            Título da Surpresa
                          </label>
                          <input
                            type="text"
                            value={localSettings.surpriseTitle}
                            onChange={(e) => handleChange("surpriseTitle", e.target.value)}
                            className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-200 text-sm bg-white"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wide mb-1">
                            Mensagem Romântica Explosiva
                          </label>
                          <textarea
                            rows={3}
                            value={localSettings.surpriseMessage}
                            onChange={(e) => handleChange("surpriseMessage", e.target.value)}
                            className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-200 text-sm bg-white"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. Tab Photos (Hero + Surprise image settings) */}
                {activeTab === "photos" && (
                  <div className="space-y-5">
                    <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl text-xs text-rose-950 space-y-2">
                      <p className="font-bold flex items-center gap-1 text-[#5c0f18] text-sm">
                        <Sparkles className="w-4 h-4 text-amber-600 animate-pulse" /> Inteligência de Links Ativa:
                      </p>
                      <p className="leading-relaxed text-[11px]">
                        <strong>Colamos o link e corrigimos para você!</strong> Se você copiar um link geral do Imgur (como coleções do tipo <code>gallery</code>, <code>/a/</code> ou link com hashtag <code>#ID</code>) ou um link de visualização do <strong>Google Drive</strong>, o Painel irá autolocalizar a foto real correspondente em milissegundos para funcionar perfeitamente!
                      </p>
                      <p className="text-[10px] text-rose-800 leading-normal">
                        Você também pode usar Postimages, Discord ou qualquer site de imagens. Se o link terminar com <code>.jpg</code>, <code>.png</code> ou <code>.webp</code>, carregará direto.
                      </p>
                    </div>

                    {/* Hero Image */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wide">
                        Foto Principal de Capa (Círculo no Topo)
                      </label>
                      <input
                        type="text"
                        value={localSettings.heroImageUrl}
                        onChange={(e) => handleChange("heroImageUrl", e.target.value)}
                        className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-200 text-xs bg-white font-mono"
                      />
                      <div className="w-24 h-24 border border-rose-200 rounded-lg overflow-hidden bg-neutral-100 shadow-sm">
                        <img 
                          src={localSettings.heroImageUrl} 
                          alt="Previsualização" 
                          className="w-full h-full object-cover"
                          onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/100x100/fecdd3/5c0f18?text=Erro+no+link' }}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>

                    {/* Surprise Image */}
                    <div className="space-y-2 border-t border-rose-100 pt-4">
                      <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wide">
                        Foto do Cartaz do Presente Surpresa (Modal Pop-up)
                      </label>
                      <input
                        type="text"
                        value={localSettings.surpriseImageUrl}
                        onChange={(e) => handleChange("surpriseImageUrl", e.target.value)}
                        className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-200 text-xs bg-white font-mono"
                      />
                      <div className="w-24 h-24 border border-rose-200 rounded-lg overflow-hidden bg-neutral-100 shadow-sm">
                        <img 
                          src={localSettings.surpriseImageUrl} 
                          alt="Previsualização" 
                          className="w-full h-full object-cover"
                          onError={(e) => { (e.target as HTMLImageElement).src = 'https://placehold.co/100x100/fecdd3/5c0f18?text=Erro+no+link' }}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. Tab Timeline (Custom timeline events) */}
                {activeTab === "timeline" && (
                  <div className="space-y-5">
                    <div className="flex justify-between items-center bg-[#5c0f18]/5 p-3 px-4 rounded-xl border border-rose-100">
                      <div>
                        <h4 className="text-xs font-bold text-[#5c0f18]">Capítulos & Linha do Tempo</h4>
                        <p className="text-[10px] text-rose-800">Crie os episódios mais importantes de vocês</p>
                      </div>
                      <button
                        type="button"
                        onClick={addTimelineEvent}
                        className="p-1 px-3 bg-[#5c0f18] text-[#e8c39e] rounded-full hover:bg-neutral-800 transition-colors text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" /> Add Momento
                      </button>
                    </div>

                    <div className="space-y-4">
                      {localSettings.timelineEvents.map((element, idx) => (
                        <div key={element.id} className="p-4 bg-white border border-neutral-200 rounded-xl space-y-3 shadow-xs relative">
                          <div className="flex justify-between items-center">
                            <span className="text-xs font-bold text-neutral-400"># {idx + 1}</span>
                            <button
                              onClick={() => removeTimelineEvent(idx)}
                              className="text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
                              title="Remover momento"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="text-[10px] font-bold text-neutral-600 uppercase tracking-wider block mb-1">Data/Época</label>
                              <input
                                type="text"
                                value={element.date}
                                onChange={(e) => handleTimelineChange(idx, "date", e.target.value)}
                                className="w-full p-2 border border-neutral-300 rounded-lg text-xs"
                                placeholder="Ex: Dezembro de 2025"
                              />
                            </div>
                            <div>
                              <label className="text-[10px] font-bold text-neutral-600 uppercase tracking-wider block mb-1">Título do Evento</label>
                              <input
                                type="text"
                                value={element.title}
                                onChange={(e) => handleTimelineChange(idx, "title", e.target.value)}
                                className="w-full p-2 border border-neutral-300 rounded-lg text-xs"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="text-[10px] font-bold text-neutral-600 uppercase tracking-wider block mb-1">Descrição</label>
                            <textarea
                              rows={2}
                              value={element.description}
                              onChange={(e) => handleTimelineChange(idx, "description", e.target.value)}
                              className="w-full p-2 border border-neutral-300 rounded-lg text-xs resize-none"
                            />
                          </div>

                          <div>
                            <label className="text-[10px] font-bold text-neutral-600 uppercase tracking-wider block mb-1">URL da Foto</label>
                            <div className="flex gap-2">
                              <input
                                type="text"
                                value={element.imageUrl}
                                onChange={(e) => handleTimelineChange(idx, "imageUrl", e.target.value)}
                                className="flex-1 p-2 border border-neutral-300 rounded-lg text-xs font-mono"
                              />
                              <div className="w-10 h-10 border border-neutral-300 rounded-lg overflow-hidden bg-neutral-100 shrink-0">
                                <img 
                                  src={element.imageUrl} 
                                  alt="Thumb" 
                                  className="w-full h-full object-cover"
                                  referrerPolicy="no-referrer"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. Tab Gallery (Full album array control) */}
                {activeTab === "gallery" && (
                  <div className="space-y-5">
                    <div className="flex justify-between items-center bg-[#5c0f18]/5 p-3 px-4 rounded-xl border border-rose-100">
                      <div>
                        <h4 className="text-xs font-bold text-[#5c0f18]">Álbum de Fotos Coletivas</h4>
                        <p className="text-[10px] text-rose-800">Total de fotos: {localSettings.galleryImages.length}</p>
                      </div>
                      <button
                        type="button"
                        onClick={addGalleryImage}
                        className="p-1 px-3 bg-[#5c0f18] text-[#e8c39e] rounded-full hover:bg-neutral-800 transition-colors text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" /> Add Imagem
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                      {localSettings.galleryImages.map((elem, idx) => (
                        <div key={elem.id} className="p-3 bg-white border border-neutral-200 rounded-xl space-y-2 shadow-xs group flex items-center gap-3">
                          <div className="w-16 h-16 border border-neutral-300 rounded-xl overflow-hidden bg-neutral-100 shrink-0">
                            <img 
                              src={elem.url} 
                              alt="Galeria thumb" 
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <div className="flex-grow space-y-1.5 min-w-0">
                            <input
                              type="text"
                              value={elem.caption}
                              onChange={(e) => handleGalleryChange(idx, "caption", e.target.value)}
                              placeholder="Legenda da foto..."
                              className="w-full p-1.5 px-2.5 border border-neutral-300 rounded-lg text-xs"
                            />
                            <input
                              type="text"
                              value={elem.url}
                              onChange={(e) => handleGalleryChange(idx, "url", e.target.value)}
                              placeholder="Link (.jpg/.png/.webp)..."
                              className="w-full p-1.5 px-2.5 border border-neutral-300 rounded-lg text-[10px] font-mono text-neutral-500"
                            />
                          </div>
                          <button
                            onClick={() => removeGalleryImage(idx)}
                            className="p-1.5 text-neutral-400 hover:text-red-600 transition-colors cursor-pointer shrink-0"
                            title="Remover foto"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. Tab Hostinger Direct Code Exporter */}
                {activeTab === "export" && (
                  <div className="space-y-5">
                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-neutral-800 space-y-2">
                      <p className="font-extrabold text-[#5c0f18] text-sm flex items-center gap-1">
                        🚀 Exportar Código para Hostinger
                      </p>
                      <p className="leading-relaxed leading-5">
                        Como você planeja colocar no ar em sua hospedagem Hostinger, você não precisará ficar editando nada no HTML bruto do zero!
                      </p>
                      <p className="leading-relaxed leading-5">
                        Basta clicar no botão abaixo para copiar o bloco completo de dados customizados que você ajustou. Daí, abra o arquivo <strong><code>src/mockData.ts</code></strong> no editor de código, selecione tudo (Ctrl+A / Cmd+A) e substitua por esse bloco copiado!
                      </p>
                      <p className="font-bold text-amber-800">
                        Isso tornará suas alterações permanentes já na compilação estática do Vite!
                      </p>
                    </div>

                    <div className="space-y-2">
                      <button
                        onClick={handleCopyJSON}
                        className="w-full py-4 bg-[#5c0f18] hover:bg-[#7a1b26] text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-5 h-5 text-green-400" />
                            <span>Código Copiado! (Copie para o mockData.ts)</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-5 h-5 text-[#e8c39e]" />
                            <span>Clique para Copiar Bloco "DEFAULT_LOVE_SETTINGS"</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-neutral-600 uppercase tracking-widest block font-sans">
                        Preview do Código que vai substituir no arquivo mockData.ts:
                      </label>
                      <pre className="p-3.5 bg-neutral-900 text-green-400 font-mono text-[9px] leading-relaxed rounded-xl overflow-x-auto max-h-56 select-all border border-neutral-800">
{`export const DEFAULT_LOVE_SETTINGS = ${JSON.stringify(localSettings, null, 2)};`}
                      </pre>
                    </div>
                  </div>
                )}
              </div>

              {/* Sticky Footer */}
              <div className="p-4 px-6 border-t border-rose-100 bg-white flex items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onReset}
                  className="p-3 border border-neutral-300 hover:border-neutral-400 text-neutral-600 rounded-xl text-xs font-bold flex items-center gap-1 px-4 cursor-pointer hover:bg-neutral-50 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Redefinir Padrões
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="flex-1 p-3 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-xl font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-emerald-700/10 hover:brightness-110 active:scale-99 transition-all cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Salvar e Aplicar ❤️
                </button>
              </div>

            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
