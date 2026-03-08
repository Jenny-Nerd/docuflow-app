import { useState, useEffect, useRef, useCallback, useMemo } from "react";

// ============================================================
// CONSTANTS & CONFIG
// ============================================================
const BRAND = { name: "DocuFlow", accent: "#0A9B7A", accentHover: "#078A6B", accentLight: "#E6F7F3", dark: "#1A1D23", gray: "#6B7280", lightGray: "#F3F4F6", white: "#FFFFFF", border: "#E5E7EB", red: "#EF4444", blue: "#3B82F6" };
const MAX_FREE_DOWNLOADS = 5;
const COOLDOWN_MINUTES = 50;

const LANGUAGES = [
  { code: "en", name: "English", flag: "GB" }, { code: "es", name: "Español", flag: "ES" },
  { code: "fr", name: "Français", flag: "FR" }, { code: "de", name: "Deutsch", flag: "DE" },
  { code: "it", name: "Italiano", flag: "IT" }, { code: "pt", name: "Português", flag: "PT" },
  { code: "nl", name: "Nederlands", flag: "NL" }, { code: "ru", name: "Русский", flag: "RU" },
  { code: "zh", name: "中文", flag: "CN" }, { code: "ja", name: "日本語", flag: "JP" },
  { code: "ko", name: "한국어", flag: "KR" }, { code: "ar", name: "العربية", flag: "SA" },
  { code: "hi", name: "हिन्दी", flag: "IN" }, { code: "tr", name: "Türkçe", flag: "TR" },
  { code: "pl", name: "Polski", flag: "PL" }, { code: "sv", name: "Svenska", flag: "SE" },
  { code: "da", name: "Dansk", flag: "DK" }, { code: "fi", name: "Suomi", flag: "FI" },
  { code: "no", name: "Norsk", flag: "NO" }, { code: "th", name: "ไทย", flag: "TH" },
  { code: "vi", name: "Tiếng Việt", flag: "VN" }, { code: "id", name: "Bahasa Indonesia", flag: "ID" },
  { code: "ms", name: "Bahasa Melayu", flag: "MY" }, { code: "uk", name: "Українська", flag: "UA" },
];

const TRANSLATIONS = {
  en: { hero: "Online PDF Editor", sub: "Edit PDF files directly in your browser. Modify text, add images, sign documents.", upload: "Upload PDF File", blank: "or start with a blank document", privacy: "Files stay private. Automatically deleted after 2 hours.", free: "Free service for documents up to 200 pages or 50 MB.", terms: "Terms of Use", privacyPolicy: "Privacy Policy", tools: "Tools", pricing: "Pricing", login: "Log in", signup: "Sign Up", applyChanges: "Apply Changes", downloading: "Downloading...", download: "Download PDF", upgradeNow: "Upgrade Now", waitMsg: "You've reached the free download limit.", waitMsg2: "Please wait or upgrade for unlimited access.", text: "Text", links: "Links", forms: "Forms", images: "Images", sign: "Sign", whiteout: "Whiteout", annotate: "Annotate", shapes: "Shapes", undo: "Undo", addText: "Add Text", addImage: "Add Image", fontFamily: "Font", fontSize: "Size", fontColor: "Color", bold: "Bold", italic: "Italic", underline: "Underline", page: "Page", of: "of", zoomIn: "Zoom In", zoomOut: "Zoom Out", planFree: "Free", planPro: "Pro", planBiz: "Business", month: "/ month", popular: "Most Popular", pricingTitle: "Simple, transparent pricing", pricingSub: "Choose the plan that fits your needs", getStarted: "Get Started", tryFree: "Try Free", contactSales: "Contact Sales" },
  es: { hero: "Editor de PDF en línea", sub: "Edita archivos PDF directamente en tu navegador. Modifica texto, añade imágenes, firma documentos.", upload: "Subir archivo PDF", blank: "o comienza con un documento en blanco", privacy: "Los archivos son privados. Se eliminan automáticamente después de 2 horas.", free: "Servicio gratuito para documentos de hasta 200 páginas o 50 MB.", terms: "Términos de uso", privacyPolicy: "Política de privacidad", tools: "Herramientas", pricing: "Precios", login: "Iniciar sesión", signup: "Registrarse", applyChanges: "Aplicar cambios", downloading: "Descargando...", download: "Descargar PDF", upgradeNow: "Actualizar ahora", waitMsg: "Has alcanzado el límite de descargas gratuitas.", waitMsg2: "Espera o actualiza para acceso ilimitado.", text: "Texto", links: "Enlaces", forms: "Formularios", images: "Imágenes", sign: "Firma", whiteout: "Blanquear", annotate: "Anotar", shapes: "Formas", undo: "Deshacer", addText: "Añadir texto", addImage: "Añadir imagen", fontFamily: "Fuente", fontSize: "Tamaño", fontColor: "Color", bold: "Negrita", italic: "Cursiva", underline: "Subrayado", page: "Página", of: "de", zoomIn: "Acercar", zoomOut: "Alejar", planFree: "Gratis", planPro: "Pro", planBiz: "Empresa", month: "/ mes", popular: "Más Popular", pricingTitle: "Precios simples y transparentes", pricingSub: "Elige el plan que se ajuste a tus necesidades", getStarted: "Comenzar", tryFree: "Prueba gratis", contactSales: "Contactar ventas" },
  fr: { hero: "Éditeur PDF en ligne", sub: "Modifiez vos fichiers PDF directement dans votre navigateur. Modifiez le texte, ajoutez des images, signez des documents.", upload: "Télécharger un fichier PDF", blank: "ou commencez avec un document vierge", privacy: "Les fichiers restent privés. Supprimés automatiquement après 2 heures.", free: "Service gratuit pour les documents jusqu'à 200 pages ou 50 Mo.", terms: "Conditions d'utilisation", privacyPolicy: "Politique de confidentialité", tools: "Outils", pricing: "Tarifs", login: "Connexion", signup: "S'inscrire", applyChanges: "Appliquer les modifications", downloading: "Téléchargement...", download: "Télécharger PDF", upgradeNow: "Mettre à niveau", waitMsg: "Vous avez atteint la limite de téléchargements gratuits.", waitMsg2: "Veuillez patienter ou passer à la version supérieure.", text: "Texte", links: "Liens", forms: "Formulaires", images: "Images", sign: "Signer", whiteout: "Blanc", annotate: "Annoter", shapes: "Formes", undo: "Annuler", addText: "Ajouter du texte", addImage: "Ajouter une image", fontFamily: "Police", fontSize: "Taille", fontColor: "Couleur", bold: "Gras", italic: "Italique", underline: "Souligné", page: "Page", of: "de", zoomIn: "Zoom avant", zoomOut: "Zoom arrière", planFree: "Gratuit", planPro: "Pro", planBiz: "Entreprise", month: "/ mois", popular: "Le plus populaire", pricingTitle: "Tarification simple et transparente", pricingSub: "Choisissez le forfait qui vous convient", getStarted: "Commencer", tryFree: "Essai gratuit", contactSales: "Contacter les ventes" },
  de: { hero: "Online PDF-Editor", sub: "Bearbeiten Sie PDF-Dateien direkt in Ihrem Browser. Text ändern, Bilder hinzufügen, Dokumente unterschreiben.", upload: "PDF-Datei hochladen", blank: "oder mit einem leeren Dokument beginnen", privacy: "Dateien bleiben privat. Werden nach 2 Stunden automatisch gelöscht.", free: "Kostenloser Service für Dokumente bis 200 Seiten oder 50 MB.", terms: "Nutzungsbedingungen", privacyPolicy: "Datenschutzrichtlinie", tools: "Werkzeuge", pricing: "Preise", login: "Anmelden", signup: "Registrieren", applyChanges: "Änderungen anwenden", downloading: "Wird heruntergeladen...", download: "PDF herunterladen", upgradeNow: "Jetzt upgraden", waitMsg: "Sie haben das kostenlose Download-Limit erreicht.", waitMsg2: "Bitte warten oder upgraden für unbegrenzten Zugriff.", text: "Text", links: "Links", forms: "Formulare", images: "Bilder", sign: "Unterschrift", whiteout: "Weißen", annotate: "Kommentieren", shapes: "Formen", undo: "Rückgängig", addText: "Text hinzufügen", addImage: "Bild hinzufügen", fontFamily: "Schriftart", fontSize: "Größe", fontColor: "Farbe", bold: "Fett", italic: "Kursiv", underline: "Unterstrichen", page: "Seite", of: "von", zoomIn: "Vergrößern", zoomOut: "Verkleinern", planFree: "Kostenlos", planPro: "Pro", planBiz: "Business", month: "/ Monat", popular: "Am beliebtesten", pricingTitle: "Einfache, transparente Preise", pricingSub: "Wählen Sie den Plan, der zu Ihnen passt", getStarted: "Loslegen", tryFree: "Kostenlos testen", contactSales: "Vertrieb kontaktieren" },
};

const t = (lang, key) => (TRANSLATIONS[lang] || TRANSLATIONS.en)[key] || TRANSLATIONS.en[key] || key;

const FONTS = ["Helvetica", "Times New Roman", "Courier New", "Georgia", "Verdana", "Arial", "Palatino", "Garamond", "Trebuchet MS", "Bookman Old Style", "Cambria", "Didot", "Futura", "Optima", "Gill Sans"];
const FONT_SIZES = [8, 9, 10, 11, 12, 14, 16, 18, 20, 24, 28, 32, 36, 42, 48, 56, 64, 72];

// ============================================================
// ICONS (inline SVG components)
// ============================================================
const Icon = ({ d, size = 18, color = "currentColor", strokeWidth = 2 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round"><path d={d} /></svg>
);

const Icons = {
  upload: (p) => <Icon {...p} d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />,
  text: (p) => <svg width={p?.size||18} height={p?.size||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>,
  image: (p) => <Icon {...p} d="M5 3h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM3 15l4-4a2 2 0 0 1 2.8 0L15 16M14 14l1-1a2 2 0 0 1 2.8 0L21 16M8.5 10a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z" />,
  sign: (p) => <Icon {...p} d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" />,
  whiteout: (p) => <svg width={p?.size||18} height={p?.size||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="8" y1="12" x2="16" y2="12"/></svg>,
  undo: (p) => <Icon {...p} d="M3 10h10a5 5 0 0 1 0 10H9M3 10l4-4M3 10l4 4" />,
  redo: (p) => <Icon {...p} d="M21 10H11a5 5 0 0 0 0 10h4M21 10l-4-4M21 10l-4 4" />,
  bold: (p) => <svg width={p?.size||18} height={p?.size||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 4h8a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/><path d="M6 12h9a4 4 0 0 1 4 4 4 4 0 0 1-4 4H6z"/></svg>,
  italic: (p) => <svg width={p?.size||18} height={p?.size||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="19" y1="4" x2="10" y2="4"/><line x1="14" y1="20" x2="5" y2="20"/><line x1="15" y1="4" x2="9" y2="20"/></svg>,
  underline: (p) => <svg width={p?.size||18} height={p?.size||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 3v7a6 6 0 0 0 6 6 6 6 0 0 0 6-6V3"/><line x1="4" y1="21" x2="20" y2="21"/></svg>,
  download: (p) => <Icon {...p} d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />,
  zoomIn: (p) => <Icon {...p} d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35M11 8v6M8 11h6" />,
  zoomOut: (p) => <Icon {...p} d="M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.35-4.35M8 11h6" />,
  chevDown: (p) => <Icon {...p} d="M6 9l6 6 6-6" />,
  close: (p) => <Icon {...p} d="M18 6L6 18M6 6l12 12" />,
  check: (p) => <Icon {...p} d="M20 6L9 17l-5-5" />,
  link: (p) => <Icon {...p} d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />,
  forms: (p) => <svg width={p?.size||18} height={p?.size||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M9 9h6M9 13h6M9 17h4"/></svg>,
  annotate: (p) => <Icon {...p} d="M12 20h9M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />,
  shapes: (p) => <svg width={p?.size||18} height={p?.size||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="3"/><rect x="3" y="3" width="7" height="7" rx="1"/><polygon points="17 3 21 10 13 10"/></svg>,
  globe: (p) => <Icon {...p} d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10A15.3 15.3 0 0 1 12 2z" />,
  menu: (p) => <Icon {...p} d="M3 12h18M3 6h18M3 18h18" />,
  star: (p) => <svg width={p?.size||18} height={p?.size||18} viewBox="0 0 24 24" fill={p?.fill||"none"} stroke="currentColor" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  clock: (p) => <Icon {...p} d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10zM12 6v6l4 2" />,
  alignLeft: (p) => <svg width={p?.size||18} height={p?.size||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="17" y1="10" x2="3" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="17" y1="18" x2="3" y2="18"/></svg>,
  alignCenter: (p) => <svg width={p?.size||18} height={p?.size||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="10" x2="6" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="18" y1="18" x2="6" y2="18"/></svg>,
  alignRight: (p) => <svg width={p?.size||18} height={p?.size||18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="21" y1="10" x2="7" y2="10"/><line x1="21" y1="6" x2="3" y2="6"/><line x1="21" y1="14" x2="3" y2="14"/><line x1="21" y1="18" x2="7" y2="18"/></svg>,
  pdf: (p) => <svg width={p?.size||24} height={p?.size||24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M9 13h2a1 1 0 0 0 0-2H9v4m5-4h2a1 1 0 0 1 1 1v1a1 1 0 0 1-1 1h-2" strokeWidth="1.2"/></svg>,
  arrowRight: (p) => <Icon {...p} d="M5 12h14M12 5l7 7-7 7" />,
};

// ============================================================
// STYLES
// ============================================================
const globalStyles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,wght@0,400;0,500;0,600;0,700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  * { margin: 0; padding: 0; box-sizing: border-box; }
  
  :root {
    --accent: ${BRAND.accent};
    --accent-hover: ${BRAND.accentHover};
    --accent-light: ${BRAND.accentLight};
    --dark: ${BRAND.dark};
    --gray: ${BRAND.gray};
    --light-gray: ${BRAND.lightGray};
    --border: ${BRAND.border};
  }

  body {
    font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    color: var(--dark);
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
  }

  ::selection { background: var(--accent-light); color: var(--accent); }

  .fade-in { animation: fadeIn 0.3s ease-out; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  
  .slide-up { animation: slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
  @keyframes slideUp { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: translateY(0); } }

  .pulse-subtle { animation: pulseSub 2s ease-in-out infinite; }
  @keyframes pulseSub { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.02); } }

  .spin { animation: spin 1s linear infinite; }
  @keyframes spin { to { transform: rotate(360deg); } }

  .toolbar-btn {
    display: flex; align-items: center; gap: 6px; padding: 7px 14px; border: 1px solid var(--border);
    border-radius: 6px; background: white; cursor: pointer; font-size: 13px; font-weight: 500;
    color: var(--dark); transition: all 0.15s ease; white-space: nowrap; font-family: 'DM Sans', sans-serif;
  }
  .toolbar-btn:hover { background: var(--accent-light); border-color: var(--accent); color: var(--accent); }
  .toolbar-btn.active { background: var(--accent); color: white; border-color: var(--accent); }

  .text-layer { position: absolute; top: 0; left: 0; right: 0; bottom: 0; overflow: hidden; z-index: 2; }
  .text-layer span {
    position: absolute; cursor: text; white-space: pre; color: transparent;
    transform-origin: 0% 0%; line-height: 1;
  }
  .text-layer span:hover { background: rgba(10, 155, 122, 0.06); border-radius: 2px; }
  .text-layer span.editing {
    color: inherit; background: rgba(10, 155, 122, 0.04);
    outline: 2px dashed rgba(10, 155, 122, 0.5); outline-offset: 2px;
    border-radius: 2px; z-index: 10;
  }
  
  .page-wrapper {
    position: relative; display: inline-block; margin: 16px auto;
    box-shadow: 0 2px 20px rgba(0,0,0,0.1); background: white;
  }
  .page-wrapper canvas { display: block; }

  .whiteout-overlay {
    position: absolute; background: white; cursor: move; z-index: 5;
    border: 1px dashed rgba(10, 155, 122, 0.4);
  }
  .whiteout-overlay:hover { border-color: var(--accent); }

  .added-text {
    position: absolute; z-index: 5; cursor: move; padding: 2px 4px;
    border: 1px dashed transparent; border-radius: 2px; min-width: 20px;
    outline: none; white-space: pre;
  }
  .added-text:hover, .added-text:focus {
    border-color: rgba(10, 155, 122, 0.5); background: rgba(10, 155, 122, 0.03);
  }

  .added-image {
    position: absolute; z-index: 5; cursor: move;
    border: 1px dashed transparent; border-radius: 2px;
  }
  .added-image:hover { border-color: var(--accent); }
  .added-image img { width: 100%; height: 100%; object-fit: contain; pointer-events: none; }

  .signature-canvas { border: 2px dashed var(--border); border-radius: 8px; cursor: crosshair; background: white; }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 8px; height: 8px; }
  ::-webkit-scrollbar-track { background: #f1f1f1; }
  ::-webkit-scrollbar-thumb { background: #c1c1c1; border-radius: 4px; }
  ::-webkit-scrollbar-thumb:hover { background: #a1a1a1; }

  .tooltip { position: relative; }
  .tooltip::after {
    content: attr(data-tip); position: absolute; bottom: -32px; left: 50%; transform: translateX(-50%);
    background: var(--dark); color: white; padding: 4px 10px; border-radius: 4px; font-size: 11px;
    white-space: nowrap; opacity: 0; pointer-events: none; transition: opacity 0.15s;
  }
  .tooltip:hover::after { opacity: 1; }
`;

// ============================================================
// MAIN APP COMPONENT
// ============================================================
export default function App() {
  const [page, setPage] = useState("home"); // home | editor | pricing
  const [lang, setLang] = useState("en");
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [pdfPages, setPdfPages] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [scale, setScale] = useState(1.5);
  const [loading, setLoading] = useState(false);
  const [loadingMsg, setLoadingMsg] = useState("");
  const [downloadCount, setDownloadCount] = useState(0);
  const [cooldownEnd, setCooldownEnd] = useState(null);
  const [showLangPicker, setShowLangPicker] = useState(false);
  const [activeTool, setActiveTool] = useState("text");
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showSignModal, setShowSignModal] = useState(false);
  const [currentFont, setCurrentFont] = useState("Helvetica");
  const [currentFontSize, setCurrentFontSize] = useState(14);
  const [currentColor, setCurrentColor] = useState("#000000");
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);

  // Per-page overlays
  const [addedTexts, setAddedTexts] = useState({});
  const [addedImages, setAddedImages] = useState({});
  const [whiteouts, setWhiteouts] = useState({});
  const [signatures, setSignatures] = useState({});
  const [editHistory, setEditHistory] = useState([]);
  const [textEdits, setTextEdits] = useState({});

  const canvasRefs = useRef({});
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);
  const signCanvasRef = useRef(null);
  const signDrawing = useRef(false);
  const pdfjsLib = useRef(null);
  const pdfLibRef = useRef(null);
  const containerRef = useRef(null);

  // Load PDF.js and pdf-lib
  useEffect(() => {
    const loadScripts = async () => {
      // PDF.js
      if (!window.pdfjsLib) {
        await loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js");
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      }
      pdfjsLib.current = window.pdfjsLib;

      // pdf-lib
      if (!window.PDFLib) {
        await loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js");
      }
      pdfLibRef.current = window.PDFLib;
    };
    loadScripts();
  }, []);

  // Auto-detect language
  useEffect(() => {
    const saved = getSavedLang();
    if (saved) { setLang(saved); return; }
    const browserLang = navigator.language?.slice(0, 2);
    if (LANGUAGES.find(l => l.code === browserLang)) setLang(browserLang);
  }, []);

  const loadScript = (src) => new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src; s.onload = resolve; s.onerror = reject;
    document.head.appendChild(s);
  });

  const getSavedLang = () => {
    try { return window._docuflowLang; } catch { return null; }
  };
  const saveLang = (code) => { window._docuflowLang = code; };

  const changeLang = (code) => {
    setLang(code); saveLang(code); setShowLangPicker(false);
  };

  // ============================================================
  // PDF LOADING & RENDERING
  // ============================================================
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file || file.type !== "application/pdf") return;
    setPdfFile(file);
    setLoading(true);
    setLoadingMsg("Parsing PDF structure...");

    try {
      const arrayBuffer = await file.arrayBuffer();
      const doc = await pdfjsLib.current.getDocument({ data: arrayBuffer }).promise;
      setPdfDoc(doc);
      setTotalPages(doc.numPages);
      setCurrentPage(1);
      setPdfPages([]);
      setAddedTexts({});
      setAddedImages({});
      setWhiteouts({});
      setSignatures({});
      setTextEdits({});
      setEditHistory([]);
      setPage("editor");
      setLoading(false);
    } catch (err) {
      console.error("Error loading PDF:", err);
      setLoading(false);
      alert("Error loading PDF. Please try another file.");
    }
  };

  const renderPage = useCallback(async (pageNum, canvasEl) => {
    if (!pdfDoc || !canvasEl) return;
    const pdfPage = await pdfDoc.getPage(pageNum);
    const viewport = pdfPage.getViewport({ scale });
    canvasEl.width = viewport.width;
    canvasEl.height = viewport.height;
    const ctx = canvasEl.getContext("2d");
    await pdfPage.render({ canvasContext: ctx, viewport }).promise;

    // Get text content for text layer
    const textContent = await pdfPage.getTextContent();
    return { textContent, viewport, pdfPage };
  }, [pdfDoc, scale]);

  // ============================================================
  // TEXT EDITING
  // ============================================================
  const handleTextClick = (e, item, pageNum) => {
    if (activeTool !== "text") return;
    const span = e.target;
    if (span.contentEditable === "true") return;

    span.contentEditable = true;
    span.classList.add("editing");
    span.style.color = item.color || "#000000";
    span.focus();

    // Select all text
    const range = document.createRange();
    range.selectNodeContents(span);
    const sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);

    const handleBlur = () => {
      span.contentEditable = false;
      span.classList.remove("editing");
      const newText = span.textContent;
      if (newText !== item.str) {
        setTextEdits(prev => ({
          ...prev,
          [pageNum]: { ...(prev[pageNum] || {}), [item.idx]: newText }
        }));
        pushHistory({ type: "textEdit", page: pageNum, idx: item.idx, oldText: item.str, newText });
      }
      span.style.color = "transparent";
      span.removeEventListener("blur", handleBlur);
    };
    span.addEventListener("blur", handleBlur);
  };

  // ============================================================
  // TOOL ACTIONS
  // ============================================================
  const handleAddText = () => {
    const key = Date.now();
    setAddedTexts(prev => ({
      ...prev,
      [currentPage]: [...(prev[currentPage] || []), {
        id: key, x: 100, y: 100, text: "New text",
        font: currentFont, size: currentFontSize, color: currentColor,
        bold: isBold, italic: isItalic, underline: isUnderline
      }]
    }));
    pushHistory({ type: "addText", page: currentPage, id: key });
  };

  const handleAddImage = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const key = Date.now();
      setAddedImages(prev => ({
        ...prev,
        [currentPage]: [...(prev[currentPage] || []), {
          id: key, x: 100, y: 100, width: 150, height: 150, src: ev.target.result
        }]
      }));
      pushHistory({ type: "addImage", page: currentPage, id: key });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleWhiteout = (e, pageNum) => {
    if (activeTool !== "whiteout") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const key = Date.now();
    setWhiteouts(prev => ({
      ...prev,
      [pageNum]: [...(prev[pageNum] || []), { id: key, x: x - 40, y: y - 10, width: 80, height: 20 }]
    }));
    pushHistory({ type: "whiteout", page: pageNum, id: key });
  };

  const handleSignature = () => { setShowSignModal(true); };

  const applySignature = () => {
    const canvas = signCanvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL();
    const key = Date.now();
    setSignatures(prev => ({
      ...prev,
      [currentPage]: [...(prev[currentPage] || []), { id: key, x: 100, y: 200, width: 200, height: 80, src: dataUrl }]
    }));
    pushHistory({ type: "signature", page: currentPage, id: key });
    setShowSignModal(false);
  };

  const pushHistory = (action) => { setEditHistory(prev => [...prev, action]); };

  const handleUndo = () => {
    if (editHistory.length === 0) return;
    const last = editHistory[editHistory.length - 1];
    setEditHistory(prev => prev.slice(0, -1));
    switch (last.type) {
      case "addText":
        setAddedTexts(prev => ({ ...prev, [last.page]: (prev[last.page] || []).filter(t => t.id !== last.id) }));
        break;
      case "addImage":
        setAddedImages(prev => ({ ...prev, [last.page]: (prev[last.page] || []).filter(i => i.id !== last.id) }));
        break;
      case "whiteout":
        setWhiteouts(prev => ({ ...prev, [last.page]: (prev[last.page] || []).filter(w => w.id !== last.id) }));
        break;
      case "signature":
        setSignatures(prev => ({ ...prev, [last.page]: (prev[last.page] || []).filter(s => s.id !== last.id) }));
        break;
      case "textEdit":
        setTextEdits(prev => {
          const pg = { ...(prev[last.page] || {}) };
          delete pg[last.idx];
          return { ...prev, [last.page]: pg };
        });
        break;
    }
  };

  // ============================================================
  // DOWNLOAD / EXPORT
  // ============================================================
  const handleDownload = async () => {
    if (!pdfFile || !pdfLibRef.current) return;

    // Check usage limit
    if (downloadCount >= MAX_FREE_DOWNLOADS) {
      setCooldownEnd(Date.now() + COOLDOWN_MINUTES * 60 * 1000);
      return;
    }

    setLoading(true);
    setLoadingMsg("Reconstructing PDF...");

    try {
      const arrayBuffer = await pdfFile.arrayBuffer();
      const pdfDocLib = await pdfLibRef.current.PDFDocument.load(arrayBuffer, { ignoreEncryption: true });
      const pages = pdfDocLib.getPages();

      // Apply whiteouts
      for (const [pgStr, wList] of Object.entries(whiteouts)) {
        const pgIdx = parseInt(pgStr) - 1;
        if (pgIdx < pages.length) {
          const pg = pages[pgIdx];
          const { height } = pg.getSize();
          const scl = pg.getWidth() / (pg.getWidth()); // actual coords
          for (const w of wList) {
            pg.drawRectangle({
              x: w.x / scale, y: height - (w.y / scale) - (w.height / scale),
              width: w.width / scale, height: w.height / scale,
              color: pdfLibRef.current.rgb(1, 1, 1),
            });
          }
        }
      }

      // Apply added texts
      const helveticaFont = await pdfDocLib.embedFont(pdfLibRef.current.StandardFonts.Helvetica);
      const helveticaBold = await pdfDocLib.embedFont(pdfLibRef.current.StandardFonts.HelveticaBold);
      const timesBold = await pdfDocLib.embedFont(pdfLibRef.current.StandardFonts.TimesRomanBold);
      const timesFont = await pdfDocLib.embedFont(pdfLibRef.current.StandardFonts.TimesRoman);
      const courierFont = await pdfDocLib.embedFont(pdfLibRef.current.StandardFonts.Courier);

      const getFont = (name, bold) => {
        if (name?.toLowerCase().includes("times")) return bold ? timesBold : timesFont;
        if (name?.toLowerCase().includes("courier")) return courierFont;
        return bold ? helveticaBold : helveticaFont;
      };

      for (const [pgStr, texts] of Object.entries(addedTexts)) {
        const pgIdx = parseInt(pgStr) - 1;
        if (pgIdx < pages.length) {
          const pg = pages[pgIdx];
          const { height } = pg.getSize();
          for (const txt of texts) {
            const hexToRgb = (hex) => {
              const r = parseInt(hex.slice(1,3), 16) / 255;
              const g = parseInt(hex.slice(3,5), 16) / 255;
              const b = parseInt(hex.slice(5,7), 16) / 255;
              return pdfLibRef.current.rgb(r, g, b);
            };
            pg.drawText(txt.text, {
              x: txt.x / scale,
              y: height - (txt.y / scale) - (txt.size / scale),
              size: txt.size / scale,
              font: getFont(txt.font, txt.bold),
              color: hexToRgb(txt.color || "#000000"),
            });
          }
        }
      }

      // Apply signatures and added images
      for (const [pgStr, sigs] of Object.entries({ ...signatures, ...addedImages })) {
        const pgIdx = parseInt(pgStr) - 1;
        if (pgIdx < pages.length) {
          const pg = pages[pgIdx];
          const { height } = pg.getSize();
          for (const sig of (Array.isArray(sigs) ? sigs : [])) {
            if (sig.src) {
              try {
                const imgBytes = await fetch(sig.src).then(r => r.arrayBuffer());
                let img;
                if (sig.src.includes("png")) {
                  img = await pdfDocLib.embedPng(imgBytes);
                } else {
                  try { img = await pdfDocLib.embedPng(imgBytes); } catch { img = await pdfDocLib.embedJpg(imgBytes); }
                }
                pg.drawImage(img, {
                  x: sig.x / scale,
                  y: height - (sig.y / scale) - (sig.height / scale),
                  width: sig.width / scale,
                  height: sig.height / scale,
                });
              } catch (e) { console.warn("Could not embed image:", e); }
            }
          }
        }
      }

      const pdfBytes = await pdfDocLib.save();
      const blob = new Blob([pdfBytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = pdfFile.name.replace(".pdf", "_edited.pdf");
      a.click();
      URL.revokeObjectURL(url);

      setDownloadCount(prev => prev + 1);
    } catch (err) {
      console.error("Export error:", err);
      alert("Error exporting PDF. Please try again.");
    }
    setLoading(false);
  };

  // ============================================================
  // DRAGGING
  // ============================================================
  const makeDraggable = (setter, pageNum, id, type) => {
    let startX, startY, origX, origY;
    const onMouseDown = (e) => {
      e.preventDefault();
      e.stopPropagation();
      startX = e.clientX; startY = e.clientY;
      setter(prev => {
        const items = prev[pageNum] || [];
        const item = items.find(i => i.id === id);
        if (item) { origX = item.x; origY = item.y; }
        return prev;
      });
      const onMouseMove = (ev) => {
        const dx = ev.clientX - startX;
        const dy = ev.clientY - startY;
        setter(prev => ({
          ...prev,
          [pageNum]: (prev[pageNum] || []).map(i => i.id === id ? { ...i, x: origX + dx, y: origY + dy } : i)
        }));
      };
      const onMouseUp = () => {
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);
      };
      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
    };
    return onMouseDown;
  };

  // Resizable for whiteout
  const makeResizable = (setter, pageNum, id) => {
    let startX, startY, origW, origH;
    const onMouseDown = (e) => {
      e.preventDefault(); e.stopPropagation();
      startX = e.clientX; startY = e.clientY;
      setter(prev => {
        const item = (prev[pageNum] || []).find(i => i.id === id);
        if (item) { origW = item.width; origH = item.height; }
        return prev;
      });
      const onMove = (ev) => {
        setter(prev => ({
          ...prev,
          [pageNum]: (prev[pageNum] || []).map(i => i.id === id ? { ...i, width: Math.max(20, origW + ev.clientX - startX), height: Math.max(10, origH + ev.clientY - startY) } : i)
        }));
      };
      const onUp = () => { document.removeEventListener("mousemove", onMove); document.removeEventListener("mouseup", onUp); };
      document.addEventListener("mousemove", onMove);
      document.addEventListener("mouseup", onUp);
    };
    return onMouseDown;
  };

  // ============================================================
  // PAGE COMPONENT
  // ============================================================
  const PageRenderer = ({ pageNum }) => {
    const canvasRef = useRef(null);
    const textLayerRef = useRef(null);
    const [textItems, setTextItems] = useState([]);
    const [pageSize, setPageSize] = useState({ width: 0, height: 0 });

    useEffect(() => {
      const render = async () => {
        if (!canvasRef.current) return;
        const result = await renderPage(pageNum, canvasRef.current);
        if (result) {
          const { textContent, viewport } = result;
          setPageSize({ width: viewport.width, height: viewport.height });
          
          const items = textContent.items.map((item, idx) => {
            const tx = window.pdfjsLib.Util.transform(viewport.transform, item.transform);
            return {
              str: item.str,
              idx,
              x: tx[4],
              y: tx[5] - item.height,
              width: item.width * scale,
              height: item.height,
              fontName: item.fontName,
              color: "#000000",
              transform: item.transform,
            };
          }).filter(item => item.str.trim());
          setTextItems(items);
        }
      };
      render();
    }, [pageNum, scale]);

    const pageWhiteouts = whiteouts[pageNum] || [];
    const pageAddedTexts = addedTexts[pageNum] || [];
    const pageAddedImages = addedImages[pageNum] || [];
    const pageSignatures = signatures[pageNum] || [];
    const pageTextEdits = textEdits[pageNum] || {};

    return (
      <div className="page-wrapper" style={{ width: pageSize.width || "auto" }}
        onClick={(e) => { if (activeTool === "whiteout") handleWhiteout(e, pageNum); }}>
        <canvas ref={canvasRef} />
        <div className="text-layer" ref={textLayerRef}>
          {textItems.map((item, i) => {
            const displayText = pageTextEdits[item.idx] !== undefined ? pageTextEdits[item.idx] : item.str;
            const fontSize = Math.abs(item.transform[3]) * scale;
            return (
              <span
                key={i}
                style={{
                  left: item.x + "px",
                  top: item.y + "px",
                  fontSize: fontSize + "px",
                  fontFamily: item.fontName?.includes("Bold") ? "sans-serif" : "sans-serif",
                  fontWeight: item.fontName?.includes("Bold") ? 700 : 400,
                  letterSpacing: "0px",
                }}
                onClick={(e) => handleTextClick(e, item, pageNum)}
                suppressContentEditableWarning
              >
                {displayText}
              </span>
            );
          })}
        </div>

        {/* Whiteouts */}
        {pageWhiteouts.map(w => (
          <div key={w.id} className="whiteout-overlay" style={{ left: w.x, top: w.y, width: w.width, height: w.height }}
            onMouseDown={makeDraggable(setWhiteouts, pageNum, w.id)}>
            <div style={{ position: "absolute", right: -4, bottom: -4, width: 8, height: 8, background: BRAND.accent, cursor: "se-resize", borderRadius: 2 }}
              onMouseDown={makeResizable(setWhiteouts, pageNum, w.id)} />
          </div>
        ))}

        {/* Added texts */}
        {pageAddedTexts.map(txt => (
          <div key={txt.id} className="added-text"
            contentEditable suppressContentEditableWarning
            onMouseDown={makeDraggable(setAddedTexts, pageNum, txt.id)}
            style={{
              left: txt.x, top: txt.y, fontFamily: txt.font, fontSize: txt.size,
              color: txt.color, fontWeight: txt.bold ? 700 : 400,
              fontStyle: txt.italic ? "italic" : "normal",
              textDecoration: txt.underline ? "underline" : "none",
            }}
            onBlur={(e) => {
              setAddedTexts(prev => ({
                ...prev,
                [pageNum]: (prev[pageNum] || []).map(t => t.id === txt.id ? { ...t, text: e.target.textContent } : t)
              }));
            }}
          >
            {txt.text}
          </div>
        ))}

        {/* Added images */}
        {pageAddedImages.map(img => (
          <div key={img.id} className="added-image" style={{ left: img.x, top: img.y, width: img.width, height: img.height }}
            onMouseDown={makeDraggable(setAddedImages, pageNum, img.id)}>
            <img src={img.src} alt="" />
          </div>
        ))}

        {/* Signatures */}
        {pageSignatures.map(sig => (
          <div key={sig.id} className="added-image" style={{ left: sig.x, top: sig.y, width: sig.width, height: sig.height }}
            onMouseDown={makeDraggable(setSignatures, pageNum, sig.id)}>
            <img src={sig.src} alt="signature" />
          </div>
        ))}
      </div>
    );
  };

  // ============================================================
  // SIGNATURE MODAL
  // ============================================================
  const SignatureModal = () => {
    useEffect(() => {
      const canvas = signCanvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = "#1A1D23";
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
    }, []);

    const startDraw = (e) => {
      signDrawing.current = true;
      const canvas = signCanvasRef.current;
      const ctx = canvas.getContext("2d");
      const rect = canvas.getBoundingClientRect();
      ctx.beginPath();
      ctx.moveTo(e.clientX - rect.left, e.clientY - rect.top);
    };
    const draw = (e) => {
      if (!signDrawing.current) return;
      const canvas = signCanvasRef.current;
      const ctx = canvas.getContext("2d");
      const rect = canvas.getBoundingClientRect();
      ctx.lineTo(e.clientX - rect.left, e.clientY - rect.top);
      ctx.stroke();
    };
    const endDraw = () => { signDrawing.current = false; };
    const clearSign = () => {
      const canvas = signCanvasRef.current;
      const ctx = canvas.getContext("2d");
      ctx.fillStyle = "white";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    return (
      <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}
        onClick={(e) => { if (e.target === e.currentTarget) setShowSignModal(false); }}>
        <div className="fade-in" style={{ background: "white", borderRadius: 12, padding: 24, width: 480, maxWidth: "90vw" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
            <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700 }}>Draw your signature</h3>
            <button onClick={() => setShowSignModal(false)} style={{ background: "none", border: "none", cursor: "pointer" }}><Icons.close /></button>
          </div>
          <canvas ref={signCanvasRef} width={432} height={200} className="signature-canvas"
            onMouseDown={startDraw} onMouseMove={draw} onMouseUp={endDraw} onMouseLeave={endDraw} />
          <div style={{ display: "flex", gap: 12, marginTop: 16, justifyContent: "flex-end" }}>
            <button onClick={clearSign} className="toolbar-btn">Clear</button>
            <button onClick={applySignature} className="toolbar-btn active">Apply Signature</button>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================
  // COOLDOWN TIMER
  // ============================================================
  const CooldownOverlay = () => {
    const [remaining, setRemaining] = useState(0);
    useEffect(() => {
      const interval = setInterval(() => {
        const diff = Math.max(0, cooldownEnd - Date.now());
        setRemaining(diff);
        if (diff <= 0) { setCooldownEnd(null); setDownloadCount(0); }
      }, 1000);
      return () => clearInterval(interval);
    }, [cooldownEnd]);

    const mins = Math.floor(remaining / 60000);
    const secs = Math.floor((remaining % 60000) / 1000);

    return (
      <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div className="fade-in" style={{ background: "white", borderRadius: 16, padding: 40, textAlign: "center", maxWidth: 420 }}>
          <div style={{ width: 64, height: 64, borderRadius: "50%", background: BRAND.accentLight, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
            <Icons.clock size={28} color={BRAND.accent} />
          </div>
          <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, marginBottom: 8 }}>{t(lang, "waitMsg")}</h2>
          <p style={{ color: BRAND.gray, marginBottom: 24, fontSize: 14 }}>{t(lang, "waitMsg2")}</p>
          <div style={{ fontSize: 48, fontWeight: 800, fontFamily: "'Plus Jakarta Sans', sans-serif", color: BRAND.dark, marginBottom: 24, fontVariantNumeric: "tabular-nums" }}>
            {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
          </div>
          <button onClick={() => setPage("pricing")} style={{
            width: "100%", padding: "14px 24px", background: BRAND.accent, color: "white", border: "none",
            borderRadius: 8, fontSize: 16, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
          }}>
            {t(lang, "upgradeNow")}
          </button>
          <button onClick={() => setCooldownEnd(null)} style={{ marginTop: 12, background: "none", border: "none", color: BRAND.gray, cursor: "pointer", fontSize: 13 }}>
            Continue editing
          </button>
        </div>
      </div>
    );
  };

  // ============================================================
  // HEADER
  // ============================================================
  const Header = () => (
    <header style={{
      position: "sticky", top: 0, zIndex: 100, background: "rgba(255,255,255,0.95)", backdropFilter: "blur(12px)",
      borderBottom: "1px solid var(--border)", padding: "0 24px", height: 60, display: "flex", alignItems: "center", justifyContent: "space-between"
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
        <div onClick={() => { setPage("home"); setPdfDoc(null); setPdfFile(null); }}
          style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: BRAND.accent, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icons.pdf size={18} color="white" />
          </div>
          <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 18, color: BRAND.dark }}>{BRAND.name}</span>
        </div>
        <nav style={{ display: "flex", gap: 24, alignItems: "center" }} className="desktop-nav">
          {["tools", "pricing"].map(key => (
            <a key={key} onClick={() => key === "pricing" ? setPage("pricing") : null}
              style={{ fontSize: 14, fontWeight: 500, color: BRAND.gray, textDecoration: "none", cursor: "pointer", transition: "color 0.15s" }}
              onMouseEnter={e => e.target.style.color = BRAND.dark}
              onMouseLeave={e => e.target.style.color = BRAND.gray}>
              {t(lang, key)}
            </a>
          ))}
        </nav>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <a style={{ fontSize: 14, fontWeight: 500, color: BRAND.gray, cursor: "pointer" }}>{t(lang, "login")}</a>
        <button style={{
          padding: "8px 18px", background: BRAND.accent, color: "white", border: "none", borderRadius: 6,
          fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "'DM Sans', sans-serif"
        }}>{t(lang, "signup")}</button>
        <div style={{ position: "relative" }}>
          <button onClick={() => setShowLangPicker(!showLangPicker)} style={{
            display: "flex", alignItems: "center", gap: 4, background: "none", border: "1px solid var(--border)",
            borderRadius: 6, padding: "6px 10px", cursor: "pointer", fontSize: 13, color: BRAND.gray
          }}>
            <Icons.globe size={16} /> <Icons.chevDown size={14} />
          </button>
          {showLangPicker && <LangPickerDropdown />}
        </div>
      </div>
    </header>
  );

  const LangPickerDropdown = () => (
    <div className="fade-in" style={{
      position: "absolute", top: "calc(100% + 8px)", right: 0, background: "white", border: "1px solid var(--border)",
      borderRadius: 10, boxShadow: "0 12px 40px rgba(0,0,0,0.12)", padding: 8, width: 220, maxHeight: 320, overflowY: "auto", zIndex: 200
    }}>
      {LANGUAGES.map(l => (
        <button key={l.code} onClick={() => changeLang(l.code)}
          style={{
            display: "flex", alignItems: "center", gap: 10, width: "100%", padding: "8px 12px",
            border: "none", background: lang === l.code ? BRAND.accentLight : "transparent",
            borderRadius: 6, cursor: "pointer", fontSize: 13, fontWeight: lang === l.code ? 600 : 400,
            color: lang === l.code ? BRAND.accent : BRAND.dark, fontFamily: "'DM Sans', sans-serif",
          }}>
          <span style={{ fontSize: 15 }}>{l.flag}</span>
          <span>{l.name}</span>
          {lang === l.code && <Icons.check size={14} color={BRAND.accent} />}
        </button>
      ))}
    </div>
  );

  // ============================================================
  // FOOTER
  // ============================================================
  const Footer = () => (
    <footer style={{ background: "#FAFBFC", borderTop: "1px solid var(--border)", padding: "40px 24px 24px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: 32 }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
            <div style={{ width: 28, height: 28, borderRadius: 6, background: BRAND.accent, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icons.pdf size={14} color="white" />
            </div>
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 15 }}>{BRAND.name}</span>
          </div>
          <p style={{ color: BRAND.gray, fontSize: 13, maxWidth: 260, lineHeight: 1.5 }}>Professional PDF editing tools. Fast, secure, and easy to use.</p>
        </div>
        <div style={{ display: "flex", gap: 48, flexWrap: "wrap" }}>
          <div>
            <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, color: BRAND.dark }}>Product</h4>
            {["Edit PDF", "Merge PDF", "Compress PDF", "Sign PDF"].map(item => (
              <p key={item} style={{ fontSize: 13, color: BRAND.gray, marginBottom: 8, cursor: "pointer" }}>{item}</p>
            ))}
          </div>
          <div>
            <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, color: BRAND.dark }}>Company</h4>
            {["About", "Pricing", "Blog", "Contact"].map(item => (
              <p key={item} style={{ fontSize: 13, color: BRAND.gray, marginBottom: 8, cursor: "pointer" }}
                onClick={() => item === "Pricing" ? setPage("pricing") : null}>{item}</p>
            ))}
          </div>
          <div>
            <h4 style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, color: BRAND.dark }}>Legal</h4>
            {[t(lang, "terms"), t(lang, "privacyPolicy")].map(item => (
              <p key={item} style={{ fontSize: 13, color: BRAND.gray, marginBottom: 8, cursor: "pointer" }}>{item}</p>
            ))}
          </div>
        </div>
      </div>
      <div style={{ maxWidth: 1100, margin: "24px auto 0", paddingTop: 20, borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <p style={{ fontSize: 12, color: BRAND.gray }}>2025 {BRAND.name}. All rights reserved.</p>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ fontSize: 12, color: BRAND.gray }}>Language:</span>
          <select value={lang} onChange={(e) => changeLang(e.target.value)}
            style={{ fontSize: 12, padding: "4px 8px", border: "1px solid var(--border)", borderRadius: 4, background: "white", color: BRAND.dark, cursor: "pointer" }}>
            {LANGUAGES.map(l => <option key={l.code} value={l.code}>{l.name}</option>)}
          </select>
        </div>
      </div>
    </footer>
  );

  // ============================================================
  // HOME PAGE
  // ============================================================
  const HomePage = () => (
    <div>
      <div style={{ position: "relative", overflow: "hidden" }}>
        {/* Hero background */}
        <div style={{
          position: "absolute", inset: 0, background: "linear-gradient(135deg, #F8FFFE 0%, #E8F5F1 50%, #F0F7FF 100%)",
          zIndex: 0
        }} />
        <div style={{
          position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
          width: 800, height: 800, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(10,155,122,0.04) 0%, transparent 70%)",
          zIndex: 0
        }} />
        
        <div style={{ position: "relative", zIndex: 1, textAlign: "center", padding: "80px 24px 100px", maxWidth: 680, margin: "0 auto" }}>
          <div className="slide-up">
            <h1 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: "clamp(32px, 5vw, 52px)",
              lineHeight: 1.1, color: BRAND.dark, marginBottom: 16
            }}>
              {t(lang, "hero")}
            </h1>
            <p style={{ fontSize: "clamp(15px, 2vw, 18px)", color: BRAND.gray, lineHeight: 1.6, marginBottom: 40, maxWidth: 520, margin: "0 auto 40px" }}>
              {t(lang, "sub")}
            </p>

            <input type="file" ref={fileInputRef} accept=".pdf,application/pdf" onChange={handleFileUpload} style={{ display: "none" }} />
            
            <button onClick={() => fileInputRef.current?.click()} className="pulse-subtle" style={{
              display: "inline-flex", alignItems: "center", gap: 12, padding: "18px 48px",
              background: BRAND.accent, color: "white", border: "none", borderRadius: 12,
              fontSize: 18, fontWeight: 700, cursor: "pointer", fontFamily: "'DM Sans', sans-serif",
              boxShadow: `0 4px 24px rgba(10, 155, 122, 0.3)`,
              transition: "all 0.2s ease",
            }}
              onMouseEnter={e => { e.target.style.background = BRAND.accentHover; e.target.style.boxShadow = `0 6px 32px rgba(10, 155, 122, 0.4)`; }}
              onMouseLeave={e => { e.target.style.background = BRAND.accent; e.target.style.boxShadow = `0 4px 24px rgba(10, 155, 122, 0.3)`; }}>
              <Icons.pdf size={22} color="white" />
              {t(lang, "upload")}
              <Icons.chevDown size={16} color="rgba(255,255,255,0.7)" />
            </button>

            <p style={{ marginTop: 16, color: BRAND.accent, fontSize: 14, cursor: "pointer", fontWeight: 500 }}>
              {t(lang, "blank")}
            </p>
          </div>

          <div className="fade-in" style={{ marginTop: 48, color: BRAND.gray, fontSize: 13, lineHeight: 1.7 }}>
            <p>{t(lang, "privacy")}</p>
            <p>{t(lang, "free")}</p>
            <p style={{ marginTop: 12 }}>
              <a style={{ color: BRAND.accent, cursor: "pointer", textDecoration: "underline" }}>{t(lang, "terms")}</a>
              {" and "}
              <a style={{ color: BRAND.accent, cursor: "pointer", textDecoration: "underline" }}>{t(lang, "privacyPolicy")}</a>
            </p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "60px 24px 80px" }}>
        <h2 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 28, textAlign: "center", marginBottom: 48 }}>
          Everything you need to edit PDFs
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 24 }}>
          {[
            { icon: <Icons.text size={24} />, title: "Edit Text", desc: "Click any text in your PDF and modify it directly. Original formatting is preserved automatically." },
            { icon: <Icons.image size={24} />, title: "Add Images", desc: "Insert photos, logos, and graphics anywhere in your document with precise positioning." },
            { icon: <Icons.sign size={24} />, title: "Sign Documents", desc: "Draw or upload your signature and place it exactly where you need it." },
            { icon: <Icons.whiteout size={24} />, title: "Whiteout", desc: "Cover sensitive information with clean whiteout blocks. Resize and position freely." },
            { icon: <Icons.shapes size={24} />, title: "Shapes & Annotations", desc: "Add shapes, highlights, and annotations to mark up your documents." },
            { icon: <Icons.download size={24} />, title: "Download", desc: "Export your edited PDF preserving the original layout, fonts, and structure." },
          ].map((feat, i) => (
            <div key={i} style={{
              padding: 28, borderRadius: 12, border: "1px solid var(--border)", background: "white",
              transition: "all 0.2s ease", cursor: "default"
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = BRAND.accent; e.currentTarget.style.boxShadow = `0 4px 20px rgba(10,155,122,0.08)`; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "none"; }}>
              <div style={{ width: 44, height: 44, borderRadius: 10, background: BRAND.accentLight, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16, color: BRAND.accent }}>
                {feat.icon}
              </div>
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{feat.title}</h3>
              <p style={{ fontSize: 14, color: BRAND.gray, lineHeight: 1.6 }}>{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );

  // ============================================================
  // PRICING PAGE
  // ============================================================
  const PricingPage = () => {
    const plans = [
      {
        name: t(lang, "planFree"), price: "$0", period: "", features: [
          "5 PDF edits per session", "Max 50 pages per file", "Basic text editing",
          "Add images & signatures", "Standard export quality"
        ], cta: t(lang, "tryFree"), popular: false, ctaStyle: { background: "white", color: BRAND.dark, border: `1px solid var(--border)` }
      },
      {
        name: t(lang, "planPro"), price: "$9", period: t(lang, "month"), features: [
          "Unlimited PDF edits", "Max 500 pages per file", "Advanced text editing",
          "OCR for scanned PDFs", "Font detection & matching", "Priority processing", "No watermarks"
        ], cta: t(lang, "getStarted"), popular: true, ctaStyle: { background: BRAND.accent, color: "white", border: "none" }
      },
      {
        name: t(lang, "planBiz"), price: "$29", period: t(lang, "month"), features: [
          "Everything in Pro", "Unlimited pages", "Batch processing", "API access",
          "Team management", "Custom branding", "Priority support", "SSO integration"
        ], cta: t(lang, "contactSales"), popular: false, ctaStyle: { background: BRAND.dark, color: "white", border: "none" }
      }
    ];

    return (
      <div>
        <div style={{ textAlign: "center", padding: "60px 24px 20px" }}>
          <h1 className="slide-up" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 40, marginBottom: 12 }}>
            {t(lang, "pricingTitle")}
          </h1>
          <p style={{ fontSize: 17, color: BRAND.gray }}>{t(lang, "pricingSub")}</p>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 24, padding: "40px 24px 80px", maxWidth: 1100, margin: "0 auto" }}>
          {plans.map((plan, i) => (
            <div key={i} className="fade-in" style={{
              width: 320, padding: 32, borderRadius: 16,
              border: plan.popular ? `2px solid ${BRAND.accent}` : "1px solid var(--border)",
              background: "white", position: "relative",
              boxShadow: plan.popular ? `0 8px 40px rgba(10,155,122,0.12)` : "0 2px 12px rgba(0,0,0,0.04)",
              animationDelay: `${i * 0.1}s`
            }}>
              {plan.popular && (
                <div style={{
                  position: "absolute", top: -12, left: "50%", transform: "translateX(-50%)",
                  background: BRAND.accent, color: "white", padding: "4px 16px", borderRadius: 20,
                  fontSize: 12, fontWeight: 600
                }}>{t(lang, "popular")}</div>
              )}
              <h3 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 20, marginBottom: 8 }}>{plan.name}</h3>
              <div style={{ display: "flex", alignItems: "baseline", gap: 4, marginBottom: 24 }}>
                <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 44 }}>{plan.price}</span>
                {plan.period && <span style={{ color: BRAND.gray, fontSize: 14 }}>{plan.period}</span>}
              </div>
              <div style={{ marginBottom: 28 }}>
                {plan.features.map((f, j) => (
                  <div key={j} style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 10 }}>
                    <Icons.check size={16} color={BRAND.accent} />
                    <span style={{ fontSize: 14, color: "#4B5563" }}>{f}</span>
                  </div>
                ))}
              </div>
              <button style={{
                width: "100%", padding: "12px 20px", borderRadius: 8, fontSize: 15, fontWeight: 600,
                cursor: "pointer", fontFamily: "'DM Sans', sans-serif", ...plan.ctaStyle,
                transition: "all 0.15s"
              }}>{plan.cta}</button>
            </div>
          ))}
        </div>
        <Footer />
      </div>
    );
  };

  // ============================================================
  // EDITOR PAGE
  // ============================================================
  const EditorPage = () => {
    const toolbarItems = [
      { key: "text", icon: <Icons.text />, label: t(lang, "text"), hasDropdown: true },
      { key: "link", icon: <Icons.link />, label: t(lang, "links") },
      { key: "forms", icon: <Icons.forms />, label: t(lang, "forms") },
      { key: "image", icon: <Icons.image />, label: t(lang, "images"), hasDropdown: true },
      { key: "sign", icon: <Icons.sign />, label: t(lang, "sign"), hasDropdown: true },
      { key: "whiteout", icon: <Icons.whiteout />, label: t(lang, "whiteout") },
      { key: "annotate", icon: <Icons.annotate />, label: t(lang, "annotate"), hasDropdown: true },
      { key: "shapes", icon: <Icons.shapes />, label: t(lang, "shapes"), hasDropdown: true },
      { key: "undo", icon: <Icons.undo />, label: t(lang, "undo") },
    ];

    const handleToolClick = (key) => {
      if (key === "undo") { handleUndo(); return; }
      if (key === "sign") { handleSignature(); return; }
      if (key === "image") { imageInputRef.current?.click(); return; }
      setActiveTool(key);
    };

    return (
      <div style={{ display: "flex", flexDirection: "column", height: "calc(100vh - 60px)" }}>
        {/* Primary Toolbar */}
        <div style={{
          display: "flex", alignItems: "center", gap: 4, padding: "8px 12px", background: "white",
          borderBottom: "1px solid var(--border)", overflowX: "auto", flexShrink: 0
        }}>
          {toolbarItems.map(item => (
            <button key={item.key}
              className={`toolbar-btn ${activeTool === item.key ? "active" : ""}`}
              onClick={() => handleToolClick(item.key)}>
              {item.icon}
              <span>{item.label}</span>
              {item.hasDropdown && <Icons.chevDown size={12} />}
            </button>
          ))}
        </div>

        {/* Secondary Toolbar - Text formatting */}
        {(activeTool === "text") && (
          <div style={{
            display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", background: "#FAFBFC",
            borderBottom: "1px solid var(--border)", flexShrink: 0, flexWrap: "wrap"
          }}>
            <select value={currentFont} onChange={(e) => setCurrentFont(e.target.value)}
              style={{ padding: "5px 8px", border: "1px solid var(--border)", borderRadius: 4, fontSize: 13, fontFamily: currentFont, background: "white", minWidth: 140 }}>
              {FONTS.map(f => <option key={f} value={f} style={{ fontFamily: f }}>{f}</option>)}
            </select>
            <select value={currentFontSize} onChange={(e) => setCurrentFontSize(Number(e.target.value))}
              style={{ padding: "5px 8px", border: "1px solid var(--border)", borderRadius: 4, fontSize: 13, background: "white", width: 60 }}>
              {FONT_SIZES.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            <div style={{ width: 1, height: 24, background: "var(--border)" }} />
            <button className={`toolbar-btn ${isBold ? "active" : ""}`} onClick={() => setIsBold(!isBold)} style={{ padding: "5px 8px" }}><Icons.bold /></button>
            <button className={`toolbar-btn ${isItalic ? "active" : ""}`} onClick={() => setIsItalic(!isItalic)} style={{ padding: "5px 8px" }}><Icons.italic /></button>
            <button className={`toolbar-btn ${isUnderline ? "active" : ""}`} onClick={() => setIsUnderline(!isUnderline)} style={{ padding: "5px 8px" }}><Icons.underline /></button>
            <div style={{ width: 1, height: 24, background: "var(--border)" }} />
            <input type="color" value={currentColor} onChange={(e) => setCurrentColor(e.target.value)}
              style={{ width: 30, height: 30, border: "1px solid var(--border)", borderRadius: 4, cursor: "pointer", padding: 1 }} />
            <div style={{ width: 1, height: 24, background: "var(--border)" }} />
            <button className="toolbar-btn" onClick={handleAddText} style={{ padding: "5px 10px", fontSize: 12 }}>
              + {t(lang, "addText")}
            </button>
          </div>
        )}

        {/* Page Navigation + Zoom */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center", gap: 16, padding: "8px 12px",
          background: "#F7F8FA", borderBottom: "1px solid var(--border)", flexShrink: 0
        }}>
          <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage <= 1}
            style={{ padding: "4px 12px", border: "1px solid var(--border)", borderRadius: 4, background: "white", cursor: currentPage <= 1 ? "default" : "pointer", opacity: currentPage <= 1 ? 0.4 : 1, fontSize: 13 }}>
            Prev
          </button>
          <span style={{ fontSize: 13, fontWeight: 500, color: BRAND.gray }}>
            {t(lang, "page")} {currentPage} {t(lang, "of")} {totalPages}
          </span>
          <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage >= totalPages}
            style={{ padding: "4px 12px", border: "1px solid var(--border)", borderRadius: 4, background: "white", cursor: currentPage >= totalPages ? "default" : "pointer", opacity: currentPage >= totalPages ? 0.4 : 1, fontSize: 13 }}>
            Next
          </button>
          <div style={{ width: 1, height: 24, background: "var(--border)" }} />
          <button onClick={() => setScale(s => Math.max(0.5, s - 0.25))} className="toolbar-btn" style={{ padding: "4px 8px" }}>
            <Icons.zoomOut size={16} />
          </button>
          <span style={{ fontSize: 13, fontWeight: 500, width: 50, textAlign: "center" }}>{Math.round(scale * 100)}%</span>
          <button onClick={() => setScale(s => Math.min(3, s + 0.25))} className="toolbar-btn" style={{ padding: "4px 8px" }}>
            <Icons.zoomIn size={16} />
          </button>
        </div>

        {/* Canvas Area */}
        <div ref={containerRef} style={{
          flex: 1, overflow: "auto", background: "#E8EAED", display: "flex",
          flexDirection: "column", alignItems: "center", padding: "16px 0"
        }}>
          <PageRenderer pageNum={currentPage} />
        </div>

        {/* Bottom Action Bar */}
        <div style={{
          display: "flex", alignItems: "center", justifyContent: "center", padding: "12px 24px",
          background: "white", borderTop: "1px solid var(--border)", gap: 16, flexShrink: 0
        }}>
          <span style={{ fontSize: 12, color: BRAND.gray }}>
            {downloadCount}/{MAX_FREE_DOWNLOADS} free downloads used
          </span>
          <button onClick={handleDownload} disabled={loading} style={{
            display: "inline-flex", alignItems: "center", gap: 8, padding: "12px 32px",
            background: BRAND.accent, color: "white", border: "none", borderRadius: 8,
            fontSize: 16, fontWeight: 700, cursor: loading ? "wait" : "pointer",
            fontFamily: "'DM Sans', sans-serif", boxShadow: `0 2px 12px rgba(10,155,122,0.25)`,
            opacity: loading ? 0.7 : 1, transition: "all 0.15s"
          }}
            onMouseEnter={e => { if (!loading) e.target.style.background = BRAND.accentHover; }}
            onMouseLeave={e => e.target.style.background = BRAND.accent}>
            {loading ? (
              <><span className="spin" style={{ display: "inline-block", width: 16, height: 16, border: "2px solid rgba(255,255,255,0.3)", borderTopColor: "white", borderRadius: "50%" }} /> {t(lang, "downloading")}</>
            ) : (
              <>{t(lang, "applyChanges")} <Icons.arrowRight size={18} color="white" /></>
            )}
          </button>
        </div>

        <input type="file" ref={imageInputRef} accept="image/*" onChange={handleAddImage} style={{ display: "none" }} />
      </div>
    );
  };

  // ============================================================
  // LOADING OVERLAY
  // ============================================================
  const LoadingOverlay = () => (
    <div style={{ position: "fixed", inset: 0, background: "rgba(255,255,255,0.9)", zIndex: 999, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
      <div className="spin" style={{ width: 40, height: 40, border: `3px solid ${BRAND.accentLight}`, borderTopColor: BRAND.accent, borderRadius: "50%", marginBottom: 16 }} />
      <p style={{ fontWeight: 500, color: BRAND.dark }}>{loadingMsg}</p>
    </div>
  );

  // ============================================================
  // RENDER
  // ============================================================
  return (
    <div style={{ minHeight: "100vh", background: "white" }}>
      <style>{globalStyles}</style>
      <Header />
      {loading && page !== "editor" && <LoadingOverlay />}
      {page === "home" && <HomePage />}
      {page === "editor" && <EditorPage />}
      {page === "pricing" && <PricingPage />}
      {showSignModal && <SignatureModal />}
      {cooldownEnd && <CooldownOverlay />}
      {showLangPicker && <div style={{ position: "fixed", inset: 0, zIndex: 99 }} onClick={() => setShowLangPicker(false)} />}
    </div>
  );
}
