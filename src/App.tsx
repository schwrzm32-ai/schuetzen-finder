import React, { useState, useMemo, useRef, useEffect, Component, ReactNode } from 'react';
import { Search, Target, Shield, Info, Filter, ChevronRight, Table as TableIcon, LayoutGrid, ChevronDown, X, Crosshair, ExternalLink, Scale, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SHOOTING_DATA, Discipline, WEAPON_CATALOG, Weapon, CALIBER_DATA, CaliberInfo } from './data';

// Error Boundary Component
interface ErrorProps {
  children: ReactNode;
}

interface ErrorState {
  hasError: boolean;
}

class ErrorBoundary extends Component<ErrorProps, ErrorState> {
  public state: ErrorState = { hasError: false };
  public props: ErrorProps;

  constructor(props: ErrorProps) {
    super(props);
    this.props = props;
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: any, errorInfo: any) {
    console.error("ErrorBoundary caught an error", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F5F5F0] flex items-center justify-center p-4 text-center">
          <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md">
            <h2 className="text-2xl font-serif font-bold mb-4">Hoppla!</h2>
            <p className="text-[#5A5A40] mb-6">Etwas ist schiefgelaufen. Bitte lade die Seite neu.</p>
            <button 
              onClick={() => window.location.reload()}
              className="px-6 py-2 bg-[#5A5A40] text-white rounded-full font-medium"
            >
              Neu laden
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedWeapon, setSelectedWeapon] = useState<Weapon | null>(null);
  const [selectedDiscipline, setSelectedDiscipline] = useState<Discipline | null>(null);
  const [selectedType, setSelectedType] = useState<'All' | 'Kurzwaffe' | 'Langwaffe' | 'Kaliber'>('All');
  const [viewMode, setViewMode] = useState<'Grid' | 'Table'>('Grid');
  const [isCatalogOpen, setIsCatalogOpen] = useState(false);
  const [catalogSearch, setCatalogSearch] = useState('');
  
  const catalogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (catalogRef.current && !catalogRef.current.contains(event.target as Node)) {
        setIsCatalogOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredData = useMemo(() => {
    return SHOOTING_DATA.filter(item => {
      const matchesType = selectedType === 'All' || item.type === selectedType;
      if (!matchesType) return false;

      if (selectedWeapon) {
        // 1. Check explicit mapping
        if (selectedWeapon.suitableDisciplines?.includes(item.id)) return true;

        // 2. Heuristic fallback
        const caliberMatch = item.calibers.some(c => 
          selectedWeapon.caliber.toLowerCase().includes(c.toLowerCase()) || 
          c.toLowerCase().includes(selectedWeapon.caliber.toLowerCase()) ||
          (c === 'bis 8mm' && !selectedWeapon.caliber.includes('12ga')) // Generic rifle caliber match
        );
        
        const modelMatch = item.allowedModels.some(m => 
          selectedWeapon.model.toLowerCase().includes(m.toLowerCase()) ||
          selectedWeapon.manufacturer.toLowerCase().includes(m.toLowerCase()) ||
          selectedWeapon.category.toLowerCase().includes(m.toLowerCase()) ||
          m.toLowerCase().includes(selectedWeapon.model.toLowerCase()) ||
          m.toLowerCase().includes(selectedWeapon.category.toLowerCase())
        );

        return caliberMatch && modelMatch;
      }

      const searchLower = searchTerm.toLowerCase();
      const matchesSearch = 
        item.name.toLowerCase().includes(searchLower) ||
        item.allowedModels.some(m => m.toLowerCase().includes(searchLower)) ||
        item.calibers.some(c => c.toLowerCase().includes(searchLower)) ||
        item.association.toLowerCase().includes(searchLower);
      
      return matchesSearch;
    });
  }, [searchTerm, selectedType, selectedWeapon]);

  const filteredCalibers = useMemo(() => {
    if (selectedType !== 'Kaliber') return [];
    const searchLower = searchTerm.toLowerCase();
    return CALIBER_DATA.filter(c => 
      c.name.toLowerCase().includes(searchLower) ||
      c.description.toLowerCase().includes(searchLower) ||
      c.typicalUsage.toLowerCase().includes(searchLower)
    );
  }, [searchTerm, selectedType]);

  const groupedCatalog = useMemo(() => {
    const filtered = WEAPON_CATALOG.filter(w => 
      w.manufacturer.toLowerCase().includes(catalogSearch.toLowerCase()) ||
      w.model.toLowerCase().includes(catalogSearch.toLowerCase())
    );

    const groups: { [key: string]: Weapon[] } = {};
    filtered.forEach(w => {
      if (!groups[w.manufacturer]) groups[w.manufacturer] = [];
      groups[w.manufacturer].push(w);
    });
    return groups;
  }, [catalogSearch]);

  const selectWeapon = (weapon: Weapon) => {
    setSelectedWeapon(weapon);
    setSearchTerm(weapon.model);
    setSelectedType('All'); // Reset type filter to show results for the weapon
    setIsCatalogOpen(false);
    setCatalogSearch('');
  };

  const clearSearch = () => {
    setSearchTerm('');
    setSelectedWeapon(null);
  };

  const associations = ['DSB', 'BDMP', 'BDS'] as const;

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#1A1A1A] font-sans selection:bg-[#5A5A40] selection:text-white">
      {/* Header */}
      <header className="bg-white border-b border-[#1A1A1A]/10 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 md:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-[#5A5A40] rounded-full flex items-center justify-center text-white shadow-lg shrink-0">
              <Target size={24} className="md:hidden" />
              <Target size={28} className="hidden md:block" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-serif font-bold tracking-tight">Schützen-Disziplin-Finder</h1>
              <p className="text-[10px] md:text-xs text-[#5A5A40] uppercase tracking-widest font-medium">DSB • BDMP • BDS Vergleich</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 md:gap-3">
            {/* Weapon Catalog Trigger */}
            <div className="relative" ref={catalogRef}>
              <button
                onClick={() => setIsCatalogOpen(!isCatalogOpen)}
                className="flex items-center gap-2 px-3 md:px-4 py-2 bg-white border border-[#5A5A40]/20 rounded-full text-xs md:text-sm font-medium text-[#5A5A40] hover:border-[#5A5A40] transition-all h-10"
              >
                <Crosshair size={14} className="md:hidden" />
                <Crosshair size={16} className="hidden md:block" />
                <span>Katalog</span>
                <ChevronDown size={14} className={`transition-transform ${isCatalogOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isCatalogOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 md:right-0 mt-2 w-[calc(100vw-2rem)] sm:w-80 max-h-[70vh] md:max-h-[500px] bg-white rounded-2xl md:rounded-3xl shadow-2xl border border-[#1A1A1A]/10 overflow-hidden flex flex-col z-[60]"
                  >
                    <div className="p-4 border-b border-[#1A1A1A]/5 bg-[#F5F5F0]/30">
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5A5A40]/50" size={14} />
                        <input
                          type="text"
                          placeholder="Hersteller oder Modell..."
                          className="w-full pl-9 pr-4 py-2 bg-white border-none rounded-xl focus:ring-2 focus:ring-[#5A5A40] transition-all outline-none text-xs"
                          value={catalogSearch}
                          onChange={(e) => setCatalogSearch(e.target.value)}
                          autoFocus
                        />
                      </div>
                    </div>
                    <div className="overflow-y-auto p-2">
                      {Object.keys(groupedCatalog).length > 0 ? (
                        Object.entries(groupedCatalog).map(([manufacturer, weapons]) => (
                          <div key={manufacturer} className="mb-4">
                            <h4 className="px-3 py-1 text-[10px] uppercase tracking-widest font-bold text-[#5A5A40] opacity-50">
                              {manufacturer}
                            </h4>
                            <div className="space-y-1">
                              {(weapons as Weapon[]).map(w => (
                                <button
                                  key={w.model}
                                  onClick={() => selectWeapon(w)}
                                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#F5F5F0] transition-colors flex justify-between items-center group"
                                >
                                  <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                      <p className="text-sm font-medium group-hover:text-[#5A5A40]">{w.model}</p>
                                      {w.legalInfo && (
                                        <span className={`text-[8px] font-bold px-1.5 py-0.5 rounded uppercase tracking-tighter ${
                                          w.legalInfo.wbk === 'Gelb' ? 'bg-yellow-100 text-yellow-700' : 
                                          w.legalInfo.wbk === 'Grün' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                        }`}>
                                          WBK {w.legalInfo.wbk}
                                        </span>
                                      )}
                                    </div>
                                    <p className="text-[10px] opacity-50">{w.caliber}</p>
                                    {w.legalInfo?.magLimit && (
                                      <p className="text-[9px] text-[#5A5A40] opacity-70 mt-0.5">Magazin: max. {w.legalInfo.magLimit} Schuss</p>
                                    )}
                                    {w.suitableDisciplines && (
                                      <div className="flex flex-wrap gap-1 mt-1">
                                        {w.suitableDisciplines.slice(0, 3).map(id => {
                                          const d = SHOOTING_DATA.find(sd => sd.id === id);
                                          return d ? (
                                            <span key={id} className="text-[8px] bg-[#5A5A40]/10 text-[#5A5A40] px-1 rounded">
                                              {d.name.split(' ')[0]}
                                            </span>
                                          ) : null;
                                        })}
                                        {w.suitableDisciplines.length > 3 && <span className="text-[8px] opacity-40">+{w.suitableDisciplines.length - 3}</span>}
                                      </div>
                                    )}
                                  </div>
                                  <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity text-[#5A5A40]" />
                                </button>
                              ))}
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="p-8 text-center text-xs text-[#5A5A40]/50">Keine Waffen gefunden</div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative flex-1 min-w-[150px] md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[#5A5A40]/50" size={16} />
              <input
                type="text"
                placeholder="Suche..."
                className="w-full pl-9 pr-10 py-2 bg-[#F5F5F0] border-none rounded-full focus:ring-2 focus:ring-[#5A5A40] transition-all outline-none text-sm h-10"
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setSelectedWeapon(null); // Reset specific weapon selection on manual type
                }}
              />
              {searchTerm && (
                <button 
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#5A5A40]/30 hover:text-[#5A5A40]"
                >
                  <X size={16} />
                </button>
              )}
            </div>
            <button 
              onClick={() => setViewMode(viewMode === 'Grid' ? 'Table' : 'Grid')}
              className="p-2 hover:bg-[#F5F5F0] rounded-full transition-colors text-[#5A5A40] h-10 w-10 flex items-center justify-center shrink-0"
              title="Ansicht wechseln"
            >
              {viewMode === 'Grid' ? <TableIcon size={18} /> : <LayoutGrid size={18} />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-6 md:py-8">
        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6 md:mb-8">
          {['All', 'Kurzwaffe', 'Langwaffe', 'Kaliber'].map((type) => (
            <button
              key={type}
              onClick={() => setSelectedType(type as any)}
              className={`px-4 md:px-6 py-2 rounded-full text-xs md:text-sm font-medium transition-all h-9 md:h-10 ${
                selectedType === type 
                  ? 'bg-[#5A5A40] text-white shadow-md' 
                  : 'bg-white text-[#5A5A40] border border-[#5A5A40]/20 hover:border-[#5A5A40]'
              }`}
            >
              {type === 'All' ? 'Alle Disziplinen' : type}
            </button>
          ))}
        </div>

        {/* Results */}
        <div className="space-y-12">
          {selectedType === 'Kaliber' ? (
            <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center gap-4 mb-6 md:mb-8">
                <h2 className="text-2xl md:text-3xl font-serif font-bold">Kaliber-Lexikon</h2>
                <div className="h-px flex-1 bg-[#1A1A1A]/10"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {filteredCalibers.map((caliber) => (
                  <motion.div
                    key={caliber.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white rounded-2xl md:rounded-[32px] p-6 md:p-8 shadow-sm border border-[#1A1A1A]/5 hover:shadow-xl transition-all"
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div className="bg-[#5A5A40]/10 text-[#5A5A40] px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">
                        {caliber.type}
                      </div>
                      <div className="text-[10px] font-mono text-[#1A1A1A]/40 uppercase tracking-widest">
                        Ø {caliber.bulletDiameter}
                      </div>
                    </div>
                    <h3 className="text-xl font-serif font-bold mb-3">{caliber.name}</h3>
                    <p className="text-sm text-[#1A1A1A]/60 leading-relaxed mb-6 font-serif italic">
                      {caliber.description}
                    </p>
                    <div className="space-y-4 pt-6 border-t border-[#1A1A1A]/5">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-[#5A5A40] mb-1">Typische Verwendung</p>
                        <p className="text-xs text-[#1A1A1A]/80">{caliber.typicalUsage}</p>
                      </div>
                      {caliber.velocityRange && (
                        <div>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-[#5A5A40] mb-1">Geschwindigkeit (v0)</p>
                          <p className="text-xs text-[#1A1A1A]/80 font-mono">{caliber.velocityRange}</p>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>
          ) : (
            associations.map((assoc) => {
            const assocData = filteredData.filter(d => d.association === assoc);
            if (assocData.length === 0 && searchTerm) return null;

            return (
              <section key={assoc} id={`section-${assoc}`} className="scroll-mt-24">
                <div className="flex items-center gap-4 mb-4 md:mb-6">
                  <h2 className="text-2xl md:text-3xl font-serif font-bold">{assoc}</h2>
                  <div className="h-px flex-1 bg-[#1A1A1A]/10"></div>
                  <span className="text-[10px] md:text-xs font-mono text-[#5A5A40] bg-white px-2 md:px-3 py-1 rounded-full border border-[#5A5A40]/10">
                    {assocData.length} Treffer
                  </span>
                </div>

                {viewMode === 'Grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                    <AnimatePresence mode="popLayout">
                      {assocData.map((discipline) => (
                        <motion.div
                          layout
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, scale: 0.95 }}
                          key={discipline.id}
                          onClick={() => setSelectedDiscipline(discipline)}
                          className="bg-white rounded-2xl md:rounded-3xl p-5 md:p-6 shadow-sm border border-[#1A1A1A]/5 hover:shadow-xl transition-all group cursor-pointer"
                        >
                          <div className="flex justify-between items-start mb-4">
                            <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded ${
                              discipline.type === 'Kurzwaffe' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'
                            }`}>
                              {discipline.type}
                            </span>
                            <Shield size={16} className="text-[#5A5A40]/20 group-hover:text-[#5A5A40] transition-colors" />
                          </div>
                          
                          <h3 className="text-xl font-serif font-bold mb-2 group-hover:text-[#5A5A40] transition-colors">
                            {discipline.name}
                          </h3>
                          
                          <div className="space-y-4">
                            <div>
                              <p className="text-[10px] text-[#5A5A40] uppercase font-bold mb-1">Kaliber</p>
                              <div className="flex flex-wrap gap-1">
                                {discipline.calibers.map(c => (
                                  <span key={c} className="text-xs bg-[#F5F5F0] px-2 py-0.5 rounded-full border border-[#1A1A1A]/5">
                                    {c}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <div>
                              <p className="text-[10px] text-[#5A5A40] uppercase font-bold mb-1">Beispiele / Modelle</p>
                              <p className="text-sm text-[#1A1A1A]/80 leading-relaxed">
                                {discipline.allowedModels.join(', ')}
                              </p>
                            </div>

                            <div className="pt-4 border-t border-[#1A1A1A]/5">
                              <div className="flex items-start gap-2">
                                <Info size={14} className="mt-1 text-[#5A5A40]" />
                                <p className="text-xs italic text-[#5A5A40] leading-snug">
                                  {discipline.rules}
                                </p>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                ) : (
                  <div className="overflow-x-auto bg-white rounded-3xl shadow-sm border border-[#1A1A1A]/5">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#F5F5F0]/50 border-bottom border-[#1A1A1A]/10">
                          <th className="px-6 py-4 text-[10px] uppercase tracking-widest font-bold text-[#5A5A40]">Disziplin</th>
                          <th className="px-6 py-4 text-[10px] uppercase tracking-widest font-bold text-[#5A5A40]">Typ</th>
                          <th className="px-6 py-4 text-[10px] uppercase tracking-widest font-bold text-[#5A5A40]">Kaliber</th>
                          <th className="px-6 py-4 text-[10px] uppercase tracking-widest font-bold text-[#5A5A40]">Regeln</th>
                        </tr>
                      </thead>
                      <tbody>
                        {assocData.map((discipline) => (
                          <tr 
                            key={discipline.id} 
                            onClick={() => setSelectedDiscipline(discipline)}
                            className="border-b border-[#1A1A1A]/5 hover:bg-[#F5F5F0]/30 transition-colors cursor-pointer group"
                          >
                            <td className="px-6 py-4 font-serif font-bold">{discipline.name}</td>
                            <td className="px-6 py-4">
                              <span className="text-xs">{discipline.type}</span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex flex-wrap gap-1">
                                {discipline.calibers.map(c => (
                                  <span key={c} className="text-[10px] bg-[#F5F5F0] px-2 py-0.5 rounded-full border border-[#1A1A1A]/5">
                                    {c}
                                  </span>
                                ))}
                              </div>
                            </td>
                            <td className="px-6 py-4 text-xs text-[#5A5A40] italic max-w-xs">{discipline.rules}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            );
          })
        )}
      </div>

        {/* Empty State */}
        {((selectedType !== 'Kaliber' && filteredData.length === 0) || (selectedType === 'Kaliber' && filteredCalibers.length === 0)) && (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white rounded-full mb-4 shadow-sm">
              {selectedWeapon ? <Shield size={32} className="text-red-400" /> : <Filter size={32} className="text-[#5A5A40]/20" />}
            </div>
            <h3 className="text-xl font-serif font-bold mb-2">
              {selectedWeapon ? 'Waffe nicht zugelassen' : 'Keine Treffer gefunden'}
            </h3>
            <p className="text-[#5A5A40] max-w-md mx-auto">
              {selectedWeapon 
                ? `Die ${selectedWeapon.manufacturer} ${selectedWeapon.model} ist für keine der hinterlegten Disziplinen zugelassen oder es fehlen spezifische Zuordnungen für dieses Modell.`
                : 'Versuche es mit einem anderen Modell oder Kaliber.'}
            </p>
            {selectedWeapon && (
              <button 
                onClick={clearSearch}
                className="mt-6 text-sm font-bold text-[#5A5A40] underline underline-offset-4 hover:text-[#1A1A1A] transition-colors"
              >
                Suche zurücksetzen
              </button>
            )}
          </div>
        )}

        {/* Discipline Detail Modal */}
        <AnimatePresence>
          {selectedDiscipline && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedDiscipline(null)}
                className="absolute inset-0 bg-[#1A1A1A]/40 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-4xl bg-[#F5F5F0] rounded-3xl md:rounded-[2.5rem] shadow-2xl overflow-hidden border border-[#1A1A1A]/10"
              >
                <div className="flex flex-col h-[90vh] md:h-[85vh] max-h-[800px]">
                  {/* Modal Header */}
                  <div className="p-5 md:p-8 bg-white border-b border-[#1A1A1A]/10 flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <span className="px-3 py-1 bg-[#5A5A40] text-white rounded-full text-[10px] font-bold uppercase tracking-wider">
                          {selectedDiscipline.association}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[#5A5A40] opacity-60">
                          {selectedDiscipline.type}
                        </span>
                      </div>
                      <h2 className="text-xl md:text-3xl font-serif font-bold text-[#1A1A1A]">
                        {selectedDiscipline.name}
                      </h2>
                    </div>
                    <button 
                      onClick={() => setSelectedDiscipline(null)}
                      className="p-2 md:p-3 hover:bg-[#F5F5F0] rounded-full transition-colors group"
                    >
                      <X size={20} className="md:size-6 text-[#1A1A1A]/40 group-hover:text-[#1A1A1A]" />
                    </button>
                  </div>

                  {/* Modal Content */}
                  <div className="flex-1 overflow-y-auto p-5 md:p-8">
                    <div className="mb-8 md:mb-10 pb-8 md:pb-10 border-b border-[#1A1A1A]/5">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#5A5A40] mb-4">Über diese Disziplin</h4>
                      <p className="text-base md:text-lg font-serif leading-relaxed text-[#1A1A1A]/80">
                        {selectedDiscipline.longDescription}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12">
                      <div className="lg:col-span-1 space-y-8">
                        <div>
                          <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#5A5A40] mb-4 flex items-center gap-2">
                            <Scale size={12} /> Rechtlicher Hinweis
                          </h4>
                          <div className="bg-white/50 rounded-2xl p-4 border border-[#1A1A1A]/5">
                            <p className="text-[10px] leading-relaxed text-[#1A1A1A]/70 italic">
                              In Deutschland unterliegen Magazine für Langwaffen (Zentralfeuer) einer Grenze von 10 Schuss, für Kurzwaffen 20 Schuss. Der Erwerb auf Gelbe WBK ist für Sportschützen bei bestimmten Repetierwaffen und Einzelladern möglich.
                            </p>
                          </div>
                        </div>
                        <div>
                          <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#5A5A40] mb-4">Allgemeine Regeln</h4>
                          <p className="text-sm text-[#1A1A1A]/70 font-serif italic leading-relaxed">
                            {selectedDiscipline.rules}
                          </p>
                        </div>
                        <div>
                          <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#5A5A40] mb-4">Zugelassene Kaliber & Equipment</h4>
                          <div className="flex flex-wrap gap-2 mb-4">
                            {selectedDiscipline.calibers.map(c => (
                              <span key={c} className="px-3 py-1 bg-white border border-[#1A1A1A]/10 rounded-full text-xs font-mono">
                                {c}
                              </span>
                            ))}
                          </div>
                          <div className="bg-white/50 rounded-2xl p-4 border border-[#1A1A1A]/5">
                            <p className="text-[10px] font-bold uppercase tracking-widest text-[#5A5A40] mb-2 opacity-50">Technische Details</p>
                            <p className="text-xs leading-relaxed text-[#1A1A1A]/70">
                              {selectedDiscipline.equipmentDetails}
                            </p>
                          </div>
                        </div>
                        <div>
                          <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#5A5A40] mb-4">Empfohlene Waffenmodelle</h4>
                          <div className="flex flex-wrap gap-2">
                            {WEAPON_CATALOG.filter(w => w.suitableDisciplines?.includes(selectedDiscipline.id)).map(w => (
                              <div key={`${w.manufacturer}-${w.model}`} className="px-3 py-2 bg-white border border-[#1A1A1A]/10 rounded-xl text-[10px] flex flex-col">
                                <span className="font-bold">{w.manufacturer}</span>
                                <span className="opacity-70">{w.model}</span>
                              </div>
                            ))}
                            {selectedDiscipline.allowedModels.map(m => (
                              <span key={m} className="px-3 py-1 bg-[#5A5A40]/5 text-[#5A5A40] rounded-full text-[10px] font-bold uppercase tracking-wider h-fit">
                                {m}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="lg:col-span-2">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#5A5A40] mb-6">Unterdisziplinen & Details</h4>
                        <div className="space-y-4">
                          {selectedDiscipline.subDisciplines?.map((sub, idx) => (
                            <div key={idx} className="bg-white border border-[#1A1A1A]/5 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
                              <div className="flex items-center justify-between mb-3">
                                <h5 className="font-serif font-bold text-lg text-[#1A1A1A]">{sub.name}</h5>
                                <div className="flex items-center gap-4">
                                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-[#5A5A40] uppercase tracking-wider bg-[#5A5A40]/5 px-2 py-1 rounded">
                                    <Target size={12} />
                                    {sub.distance}
                                  </div>
                                </div>
                              </div>
                              <p className="text-sm text-[#1A1A1A]/60 mb-4 leading-relaxed">
                                {sub.description}
                              </p>
                              <div className="flex items-center gap-2 text-[10px] font-bold text-[#1A1A1A]/40 uppercase tracking-widest">
                                <span>Scheibe:</span>
                                <span className="text-[#1A1A1A]">{sub.target}</span>
                              </div>
                            </div>
                          )) || (
                            <div className="text-center py-12 border-2 border-dashed border-[#1A1A1A]/5 rounded-3xl">
                              <p className="text-sm text-[#1A1A1A]/40 italic">Keine detaillierten Unterdisziplinen hinterlegt.</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Comparison Table / Heatmap Vibe */}
        <section className="mt-12 md:mt-20 bg-[#1A1A1A] text-white rounded-3xl md:rounded-[40px] p-6 md:p-12 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#5A5A40] blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/2"></div>
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-8">Verbands-Vergleich</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-4">
                <h4 className="text-[#5A5A40] uppercase tracking-widest text-[10px] font-bold">DSB</h4>
                <p className="text-sm opacity-80 leading-relaxed">
                  Fokus auf Präzision und olympische Disziplinen. Eher statisch, oft Kleinkaliber-dominant. Sehr strenge Regeln für Sportgeräte.
                </p>
                <ul className="text-xs space-y-2 opacity-60">
                  <li className="flex items-center gap-2"><ChevronRight size={12} /> Statische Präzision</li>
                  <li className="flex items-center gap-2"><ChevronRight size={12} /> Fokus auf Technik</li>
                  <li className="flex items-center gap-2"><ChevronRight size={12} /> Traditionell</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-[#5A5A40] uppercase tracking-widest text-[10px] font-bold">BDMP</h4>
                <p className="text-sm opacity-80 leading-relaxed">
                  Praktisch-dienstlich orientiert. Viele dynamische Disziplinen mit Holster-Einsatz. Große Kaliber-Vielfalt bis hin zu Super Magnum.
                </p>
                <ul className="text-xs space-y-2 opacity-60">
                  <li className="flex items-center gap-2"><ChevronRight size={12} /> Dienstwaffen-Fokus</li>
                  <li className="flex items-center gap-2"><ChevronRight size={12} /> Dynamische Abläufe</li>
                  <li className="flex items-center gap-2"><ChevronRight size={12} /> Holster-Disziplinen</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h4 className="text-[#5A5A40] uppercase tracking-widest text-[10px] font-bold">BDS</h4>
                <p className="text-sm opacity-80 leading-relaxed">
                  Sehr breit aufgestellt. Bekannt für Fallscheiben, Speed und IPSC-ähnliche Formate. Hohe Flexibilität bei Waffentypen und Optiken.
                </p>
                <ul className="text-xs space-y-2 opacity-60">
                  <li className="flex items-center gap-2"><ChevronRight size={12} /> Fallscheiben & Speed</li>
                  <li className="flex items-center gap-2"><ChevronRight size={12} /> Große Freiheit bei Optik</li>
                  <li className="flex items-center gap-2"><ChevronRight size={12} /> Sehr modern & sportlich</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="max-w-7xl mx-auto px-4 py-12 border-t border-[#1A1A1A]/5 text-center">
        <p className="text-[10px] text-[#5A5A40] uppercase tracking-widest font-bold">
          SCHÜTZEN-DISZIPLIN-FINDER © 2026
        </p>
        <p className="text-xs text-[#5A5A40]/60 mt-2">
          Alle Angaben ohne Gewähr. Bitte die aktuellen Sportordnungen der Verbände beachten.
        </p>
      </footer>
    </div>
  );
}

export function AppWithErrorBoundary() {
  return (
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  );
}
