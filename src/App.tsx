import React, { useState, useMemo } from "react";
import { 
  Search, 
  Filter, 
  Activity, 
  Calendar, 
  CheckCircle2, 
  Award, 
  AlertCircle, 
  Layers, 
  Dna, 
  Plus, 
  Minus, 
  Heart, 
  Sparkles, 
  Compass, 
  Check, 
  SlidersHorizontal, 
  Scale, 
  X, 
  Info,
  ChevronDown,
  ChevronUp,
  FileText,
  Printer
} from "lucide-react";
import { longevityTechniques, LongevityTechnique } from "./data/longevityTechniques";

export default function App() {
  // State for search and filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedType, setSelectedType] = useState<string>("All");
  const [selectedEvidence, setSelectedEvidence] = useState<string>("All");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"rank" | "alphabetical" | "difficulty">("rank");

  // State for routine builder
  const [myRoutineIds, setMyRoutineIds] = useState<number[]>([1, 2, 4, 6, 7, 8]); // Default preselected healthy habits

  // State for expanded details
  const [expandedCardId, setExpandedCardId] = useState<number | null>(null);

  // State for comparison
  const [comparisonIds, setComparisonIds] = useState<number[]>([]);
  const [showComparisonModal, setShowComparisonModal] = useState(false);
  const [compareNotice, setCompareNotice] = useState<string | null>(null);

  const levelACount = useMemo(
    () => longevityTechniques.filter(t => t.evidence.startsWith("Level A")).length,
    []
  );

  // Category counts
  const categories = useMemo(() => {
    const list = longevityTechniques.map(t => t.category);
    return ["All", ...Array.from(new Set(list))];
  }, []);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: longevityTechniques.length };
    longevityTechniques.forEach(t => {
      counts[t.category] = (counts[t.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Filtered and sorted longevity techniques
  const filteredTechniques = useMemo(() => {
    let result = [...longevityTechniques];

    // Search query filter (matches name, description, biomarkers, or protocols)
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(t => 
        t.name.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query) ||
        t.biomarker.toLowerCase().includes(query) ||
        t.protocol.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== "All") {
      result = result.filter(t => t.category === selectedCategory);
    }

    // Type filter (Medical / Non-Medical)
    if (selectedType !== "All") {
      result = result.filter(t => t.type === selectedType);
    }

    // Evidence level filter
    if (selectedEvidence !== "All") {
      result = result.filter(t => t.evidence.startsWith(selectedEvidence));
    }

    // Difficulty filter
    if (selectedDifficulty !== "All") {
      result = result.filter(t => t.difficulty === selectedDifficulty);
    }

    // Sorting
    if (sortBy === "alphabetical") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "difficulty") {
      const difficultyMap = { Easy: 1, Medium: 2, Hard: 3 };
      result.sort((a, b) => difficultyMap[a.difficulty] - difficultyMap[b.difficulty]);
    } else {
      // Sort by rank
      result.sort((a, b) => a.rank - b.rank);
    }

    return result;
  }, [searchQuery, selectedCategory, selectedType, selectedEvidence, selectedDifficulty, sortBy]);

  // Selected routine objects
  const selectedRoutineObjects = useMemo(() => {
    return longevityTechniques.filter(t => myRoutineIds.includes(t.rank));
  }, [myRoutineIds]);

  // Aggregated indicators for the custom routine
  const routineStats = useMemo(() => {
    const totalSelected = selectedRoutineObjects.length;
    
    // Calculate targeted distinct pillars (categories)
    const activePillars = new Set(selectedRoutineObjects.map(r => r.category));
    
    // Calculate targeted distinct biomarkers
    const uniqueBiomarkers = new Set();
    selectedRoutineObjects.forEach(r => {
      r.biomarker.split(", ").forEach(b => uniqueBiomarkers.add(b));
    });

    // Score computation representing cumulative scientific impact
    let synergyScore = 0;
    selectedRoutineObjects.forEach(r => {
      if (r.impact.includes("Critical")) synergyScore += 10;
      else if (r.impact.includes("High")) synergyScore += 8;
      else if (r.impact.includes("Moderate")) synergyScore += 5;
      else synergyScore += 4;
    });

    return {
      count: totalSelected,
      pillarsCount: activePillars.size,
      biomarkersCount: uniqueBiomarkers.size,
      biomarkersList: Array.from(uniqueBiomarkers) as string[],
      score: synergyScore,
    };
  }, [selectedRoutineObjects]);

  // Handle adding/removing from routine
  const toggleRoutine = (rank: number) => {
    setMyRoutineIds(prev => 
      prev.includes(rank) ? prev.filter(id => id !== rank) : [...prev, rank]
    );
  };

  // Handle adding/removing from comparison
  const toggleComparison = (rank: number) => {
    setComparisonIds(prev => {
      if (prev.includes(rank)) {
        setCompareNotice(null);
        return prev.filter(id => id !== rank);
      }
      if (prev.length >= 3) {
        setCompareNotice("You can compare up to 3 concepts side-by-side.");
        return prev;
      }
      setCompareNotice(null);
      return [...prev, rank];
    });
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedType("All");
    setSelectedEvidence("All");
    setSelectedDifficulty("All");
    setSortBy("rank");
  };

  const printRoutine = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col antialiased">
      {/* Top Professional Clinical Ribbon */}
      <div className="bg-slate-900 text-slate-400 py-1.5 px-4 text-xs font-mono flex items-center justify-between border-b border-slate-800 shrink-0">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>PUBLIC LONGEVITY & HEALTHSPAN DIRECTORY</span>
        </div>
        <div className="hidden sm:flex items-center gap-4">
          <span>UPDATED DEC 2026</span>
          <span>•</span>
          <span>NOT MEDICAL ADVICE</span>
        </div>
      </div>

      {/* Main Beautiful Header */}
      <header className="bg-slate-950 border-b border-slate-850 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="p-2 bg-slate-900 text-emerald-400 rounded-xl border border-slate-800">
                <Dna className="w-6 h-6 text-emerald-400" />
              </div>
              <h1 className="text-2xl sm:text-3xl font-display font-black text-white tracking-tighter uppercase">
                LONGEVITY<span className="text-emerald-500">.RANKER</span>
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 max-w-2xl font-sans leading-relaxed">
              Analyze 50 popular longevity and healthspan concepts across exercise, nutrition, sleep, and lifestyle. Customize your educational routine list. This platform is strictly for educational purposes and does not provide medical advice.
            </p>
          </div>

          {/* Core App Level Stats */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-4 bg-slate-900 p-3 rounded-2xl border border-slate-800 max-w-md w-full shrink-0">
            <div className="text-center border-r border-slate-800">
              <span className="block text-xl sm:text-2xl font-bold font-mono text-emerald-400">50</span>
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Concepts Listed</span>
            </div>
            <div className="text-center border-r border-slate-800">
              <span className="block text-xl sm:text-2xl font-bold font-mono text-white">{levelACount}</span>
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Level A Items</span>
            </div>
            <div className="text-center">
              <span className="block text-xl sm:text-2xl font-bold font-mono text-blue-400">{routineStats.count}</span>
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">In Routine</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* LEFT COLUMN: Controls & 50 Techniques (8 Columns) */}
        <section className="lg:col-span-8 flex flex-col gap-6">
          
          {/* CONTROL DECK: Searches, Filter dropdowns, and Horizontal Categories */}
          <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 shadow-xl backdrop-blur-xs flex flex-col gap-4">
            
            {/* Search and Sorting */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search techniques, biological pathways (mTOR, AMPK) or targeted biomarkers..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-300"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              
              <div className="flex items-center gap-2 shrink-0">
                <span className="text-xs text-slate-400 font-medium whitespace-nowrap">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e: any) => setSortBy(e.target.value)}
                  className="bg-slate-950 border border-slate-800 text-slate-300 rounded-xl px-3 py-2 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  <option value="rank">Clinical Rank (1-50)</option>
                  <option value="alphabetical">A-Z Name</option>
                  <option value="difficulty">Difficulty Level</option>
                </select>
              </div>
            </div>

            {/* Expanded Filters */}
            <div className="grid grid-cols-3 gap-3 border-t border-slate-800 pt-3">
              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-1 font-mono">Intervention Type</label>
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                >
                  <option value="All">All Types</option>
                  <option value="Medical">Medical (Drugs, Diagnostics)</option>
                  <option value="Non-Medical">Non-Medical (Exercise, Lifestyle)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-1 font-mono">Evidence Grade</label>
                <select
                  value={selectedEvidence}
                  onChange={(e) => setSelectedEvidence(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                >
                  <option value="All">All Evidence Grades</option>
                  <option value="Level A">Level A (RCTs & Meta-Analyses)</option>
                  <option value="Level B">Level B (Large Longitudinal Cohorts)</option>
                  <option value="Level C">Level C (Emerging Human / Preclinical)</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-1 font-mono">Adherence Difficulty</label>
                <select
                  value={selectedDifficulty}
                  onChange={(e) => setSelectedDifficulty(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-2 py-1.5 text-xs text-slate-300 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500"
                >
                  <option value="All">All Difficulties</option>
                  <option value="Easy">Easy (Supplements, Scheduling)</option>
                  <option value="Medium">Medium (Sauna, Resistance, Scans)</option>
                  <option value="Hard">Hard (HIIT, Fasting, Smoking cessation)</option>
                </select>
              </div>
            </div>

            {/* Horizontal Pillar selection tabs */}
            <div className="border-t border-slate-800 pt-3">
              <span className="block text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-2 font-mono">Geroscience Pillar Categories</span>
              <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-thin">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition shrink-0 ${
                      selectedCategory === cat
                        ? "bg-emerald-500 text-slate-950 font-bold shadow-md"
                        : "bg-slate-950/50 text-slate-400 border border-slate-850 hover:bg-slate-800 hover:text-slate-200"
                    }`}
                  >
                    {cat} <span className={`text-[9px] ml-1 px-1.5 py-0.5 rounded-full ${selectedCategory === cat ? "bg-emerald-600/30 text-slate-950 font-extrabold" : "bg-slate-800 text-slate-500"}`}>{categoryCounts[cat]}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Filter Reset Indicator */}
            {(selectedCategory !== "All" || selectedType !== "All" || selectedEvidence !== "All" || selectedDifficulty !== "All" || searchQuery) && (
              <div className="flex items-center justify-between bg-emerald-500/5 border border-emerald-500/20 p-2 rounded-xl">
                <span className="text-xs text-emerald-400 font-medium">
                  Showing {filteredTechniques.length} of {longevityTechniques.length} longevity interventions.
                </span>
                <button
                  onClick={clearFilters}
                  className="text-xs text-emerald-500 hover:text-emerald-400 font-bold font-mono hover:underline transition"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>

          {/* LIST OF 50 PROVEN TECHNIQUES */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-sm uppercase font-bold tracking-wider text-slate-400 font-display">
                Interventions Index
              </h2>
              <span className="text-xs text-slate-500">
                Showing {filteredTechniques.length} ranked techniques
              </span>
            </div>

            {filteredTechniques.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 p-12 text-center rounded-2xl">
                <Info className="w-8 h-8 text-slate-600 mx-auto mb-3" />
                <h3 className="text-white font-bold font-display text-sm">No interventions matched your criteria</h3>
                <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto">
                  Try adjusting your search keywords, or selecting "All" under categories, types, or evidence grades.
                </p>
                <button
                  onClick={clearFilters}
                  className="mt-4 bg-emerald-500 text-slate-950 px-4 py-2 rounded-xl text-xs font-bold hover:bg-emerald-400 transition"
                >
                  Reset filters
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {filteredTechniques.map((technique) => {
                  const isExpanded = expandedCardId === technique.rank;
                  const isAdded = myRoutineIds.includes(technique.rank);
                  const isCompared = comparisonIds.includes(technique.rank);

                  // Bento Theme badge color scheme based on category
                  const categoryColor = 
                    technique.category.toLowerCase().includes("exercise") || technique.category.toLowerCase().includes("cardio") || technique.category.toLowerCase().includes("lifestyle")
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      : technique.category.toLowerCase().includes("medical") || technique.category.toLowerCase().includes("pharma") || technique.category.toLowerCase().includes("diagnostics")
                      ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                      : "bg-blue-500/10 text-blue-400 border border-blue-500/20";

                  const typeColor = 
                    technique.type === "Medical"
                      ? "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                      : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20";

                  const difficultyColor = 
                    technique.difficulty === "Easy"
                      ? "bg-slate-950 text-slate-400 border border-slate-850"
                      : technique.difficulty === "Medium"
                      ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                      : "bg-red-500/10 text-red-400 border border-red-500/20";

                  return (
                    <article 
                      key={technique.rank}
                      id={`tech-${technique.rank}`}
                      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                        isExpanded 
                          ? "bg-slate-900 border-emerald-500/50 shadow-md ring-1 ring-emerald-500/10" 
                          : "bg-slate-900/60 border-slate-800/80 shadow-lg hover:border-slate-700 hover:bg-slate-900"
                      }`}
                    >
                      {/* Card Header Body */}
                      <div className="p-4 sm:p-5 flex gap-4 items-start">
                        {/* Clinical Scientific Rank Badge */}
                        <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex flex-col items-center justify-center font-display font-bold shrink-0 border ${
                          technique.rank <= 3 
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" 
                            : technique.rank <= 10 
                            ? "bg-blue-500/10 text-blue-400 border-blue-500/30" 
                            : "bg-slate-950 text-slate-400 border-slate-850"
                        }`}>
                          <span className="text-[9px] uppercase font-bold tracking-tighter leading-none text-slate-500">Rank</span>
                          <span className="text-base sm:text-lg tracking-tight mt-0.5 font-mono">{technique.rank}</span>
                        </div>

                        {/* Middle Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${categoryColor}`}>
                              {technique.category}
                            </span>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${typeColor}`}>
                              {technique.type}
                            </span>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase tracking-wider ${difficultyColor}`}>
                              {technique.difficulty} difficulty
                            </span>
                          </div>

                          <h3 className="text-sm sm:text-base font-bold font-display text-white leading-snug group-hover:text-emerald-400 transition">
                            {technique.name}
                          </h3>

                          <p className="text-xs text-slate-400 line-clamp-2 mt-1 font-sans leading-relaxed">
                            {technique.description}
                          </p>

                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-3 pt-3 border-t border-slate-800/60 text-[11px] font-medium text-slate-500">
                            <span className="flex items-center gap-1">
                              <Heart className="w-3.5 h-3.5 text-red-500 shrink-0" />
                              <strong className="text-slate-400">Benefit:</strong> <span className="text-slate-300">{technique.impact}</span>
                            </span>
                            <span className="flex items-center gap-1">
                              <Dna className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                              <strong className="text-slate-400">Target Biomarkers:</strong> <span className="text-blue-400 font-mono bg-blue-500/10 border border-blue-500/20 px-1.5 py-0.5 rounded">{technique.biomarker}</span>
                            </span>
                          </div>
                        </div>

                        {/* Interactive Buttons Stack */}
                        <div className="flex flex-col sm:items-end gap-2 shrink-0">
                          {/* Add to Routine Toggle Button */}
                          <button
                            onClick={() => toggleRoutine(technique.rank)}
                            className={`w-full sm:w-auto px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1 border ${
                              isAdded 
                                ? "bg-emerald-500 text-slate-950 border-emerald-400 hover:bg-emerald-400 shadow-md font-extrabold" 
                                : "bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-850 hover:text-white"
                            }`}
                          >
                            {isAdded ? (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5 text-slate-950 stroke-[3px]" />
                                <span className="hidden sm:inline">In Routine</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3.5 h-3.5" />
                                <span>Add Routine</span>
                              </>
                            )}
                          </button>

                          {/* Quick details toggle */}
                          <button
                            onClick={() => setExpandedCardId(isExpanded ? null : technique.rank)}
                            className="w-full sm:w-auto text-center px-3 py-1 text-xs font-semibold text-slate-400 hover:text-white border border-slate-800 rounded-xl hover:bg-slate-850 transition flex items-center justify-center gap-1"
                          >
                            <span>Protocol</span>
                            {isExpanded ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                          </button>

                          {/* Compare toggle */}
                          <button
                            onClick={() => toggleComparison(technique.rank)}
                            className={`text-[10px] uppercase font-bold tracking-wider font-mono ${
                              isCompared 
                                ? "text-amber-400 hover:text-amber-300" 
                                : "text-slate-500 hover:text-slate-300"
                            }`}
                          >
                            {isCompared ? "✓ Compared" : "+ Compare"}
                          </button>
                        </div>
                      </div>

                      {/* Expanded Section */}
                      {isExpanded && (
                        <div className="bg-slate-950/80 border-t border-slate-850 p-4 sm:p-5 flex flex-col gap-4 font-sans text-xs">
                          <div>
                            <div className="flex items-center gap-1.5 mb-2">
                              <Award className="w-4 h-4 text-amber-400" />
                              <h4 className="font-bold text-slate-400 uppercase tracking-widest text-[9px] font-mono">Clinical Trial Evidence Profile</h4>
                            </div>
                            <div className="bg-slate-900 p-3.5 rounded-xl border border-slate-850">
                              <span className="inline-block px-2.5 py-0.5 rounded font-mono font-bold text-[9px] text-blue-400 bg-blue-500/10 border border-blue-500/20 mb-2 uppercase tracking-wide">
                                {technique.evidence}
                              </span>
                              <p className="text-slate-300 leading-relaxed">
                                {technique.evidenceDetails}
                              </p>
                            </div>
                          </div>

                          <div>
                            <div className="flex items-center gap-1.5 mb-2">
                              <Compass className="w-4 h-4 text-emerald-400" />
                              <h4 className="font-bold text-slate-400 uppercase tracking-widest text-[9px] font-mono">Clinical Action Plan & Target Protocol</h4>
                            </div>
                            <div className="bg-slate-900/50 text-slate-300 p-3.5 rounded-xl border border-slate-850 font-sans leading-relaxed">
                              <strong className="text-emerald-400">Clinical Guideline:</strong> {technique.protocol}
                            </div>
                          </div>

                          {technique.type === "Medical" && (
                            <div className="p-3 bg-amber-950/20 border border-amber-900/30 rounded-xl flex gap-2 text-amber-400 leading-relaxed text-[11px]">
                              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                              <span>
                                <strong>Important Educational Disclaimer:</strong> This represents academic literature observations. As a medical subject, this concept should only be discussed and evaluated with your personal primary physician or a qualified healthcare provider.
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* RIGHT COLUMN: Routine Dashboard & Legal Disclaimer (4 Columns) */}
        <aside className="lg:col-span-4 lg:sticky lg:top-4 flex flex-col gap-6">
          
          {/* STATIC ROUTINE SYNERGY BUILDER */}
          <div className="bg-slate-900/60 rounded-2xl border border-slate-800 p-5 shadow-xl backdrop-blur-xs flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-display font-bold text-white text-sm uppercase tracking-wider">My Longevity Routine</h3>
                <p className="text-[10px] text-slate-500">Personal healthspan directory tracker</p>
              </div>
              <div className="flex gap-1.5">
                <button 
                  onClick={printRoutine}
                  title="Export Longevity Plan"
                  className="p-1.5 border border-slate-800 rounded-lg hover:bg-slate-850 text-slate-400 hover:text-white transition"
                >
                  <Printer className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setMyRoutineIds([])}
                  className="text-[9px] text-slate-500 hover:text-red-400 font-bold uppercase tracking-wider font-mono transition"
                >
                  Reset All
                </button>
              </div>
            </div>

            {selectedRoutineObjects.length === 0 ? (
              <div className="text-center py-10 px-4 bg-slate-950 border border-dashed border-slate-850 rounded-xl">
                <Heart className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                <p className="text-xs text-slate-300 font-semibold">Your routine is empty</p>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  Select concepts from the directory on the left to add them to your custom educational list.
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-5">
                {/* Synergy Metrics Summary Card */}
                <div className="bg-gradient-to-br from-slate-900 to-slate-950 text-white rounded-xl p-4 flex flex-col gap-3 border border-emerald-500/30 shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] uppercase tracking-wider font-bold text-slate-400 font-mono">Aggregate Concept Score</span>
                    <span className="font-mono text-lg font-bold text-emerald-400">{routineStats.score} pts</span>
                  </div>

                  <div className="w-full bg-slate-900 border border-slate-800 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-1.5 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min(100, (routineStats.score / 150) * 100)}%` }}
                    ></div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-center text-xs mt-1 border-t border-slate-800 pt-2.5">
                    <div>
                      <span className="block font-bold text-white text-sm">{routineStats.pillarsCount} / {categories.length - 1}</span>
                      <span className="text-[9px] text-slate-500 font-mono uppercase tracking-wider">Active Pillars</span>
                    </div>
                    <div>
                      <span className="block font-bold text-white text-sm">{routineStats.biomarkersCount}</span>
                      <span className="text-[9px] text-slate-500 font-mono uppercase tracking-wider">Target Biomarkers</span>
                    </div>
                  </div>
                </div>

                {/* Active Habits Scroll area */}
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-2 font-mono">Selected Concepts</h4>
                  <div className="space-y-1.5 max-h-[180px] overflow-y-auto pr-1">
                    {selectedRoutineObjects.map((item) => (
                      <div 
                        key={item.rank}
                        className="group flex items-center justify-between p-2 rounded-xl bg-slate-950/60 border border-slate-850 hover:border-slate-750 transition"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-[10px] font-mono font-bold bg-slate-900 text-slate-400 border border-slate-850 px-1.5 py-0.5 rounded shrink-0">
                            #{item.rank}
                          </span>
                          <span 
                            onClick={() => {
                              const el = document.getElementById(`tech-${item.rank}`);
                              el?.scrollIntoView({ behavior: "smooth", block: "center" });
                              setExpandedCardId(item.rank);
                            }}
                            className="text-xs text-slate-300 font-semibold truncate hover:text-emerald-400 cursor-pointer hover:underline"
                          >
                            {item.name}
                          </span>
                        </div>
                        <button
                          onClick={() => toggleRoutine(item.rank)}
                          className="p-1 rounded-md text-slate-500 hover:text-red-400 hover:bg-red-950/20 transition"
                          title="Remove from routine"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Biomarkers coverage */}
                <div>
                  <h4 className="text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-2 font-mono">My Targeted Bio-targets</h4>
                  <div className="flex flex-wrap gap-1">
                    {routineStats.biomarkersList.map((biomarker, index) => (
                      <span 
                        key={index}
                        className="bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-md text-[10px] font-medium font-mono"
                      >
                        {biomarker}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* LIABILITY DISCLAIMER BLOCK */}
          <div className="bg-amber-950/15 border border-amber-900/30 p-4 rounded-2xl flex flex-col gap-2.5">
            <div className="flex items-center gap-2 text-amber-400 font-bold uppercase tracking-wider text-[11px] font-mono">
              <AlertCircle className="w-4 h-4 text-amber-500 shrink-0" />
              <span>Strict Legal Disclaimer</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-400 font-sans">
              This application and index are created strictly for <strong>educational and informational purposes only</strong>. The content is gathered from public scientific studies and does not constitute medical advice, diagnosis, treatment, or professional counseling.
            </p>
            <p className="text-[11px] leading-relaxed text-slate-400 font-sans">
              This site has <strong>not</strong> been built, reviewed, or endorsed by an accredited doctor, licensed physician, or clinical medical practitioner. Always consult with a qualified primary care physician or certified healthcare provider before implementing any supplement, pharmaceutical agent, dietary change, or exercise routine. Use this directory at your own risk.
            </p>
          </div>

        </aside>

      </main>

      {/* COMPARISON BAR: Slides up when items are chosen */}
      {comparisonIds.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 bg-slate-950/95 text-white py-3.5 px-4 sm:px-6 lg:px-8 border-t border-slate-850 shadow-2xl backdrop-blur-md flex items-center justify-between z-40 transition-all duration-300 animate-slide-up">
          <div className="max-w-7xl w-full mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-1.5 bg-slate-900 rounded-lg text-emerald-400 border border-slate-800">
                <Scale className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-bold font-display uppercase tracking-wider text-emerald-400">Side-by-Side Concept Comparison</h4>
                <p className="text-[11px] text-slate-400 font-sans">
                  {compareNotice ? (
                    <span className="text-amber-400 font-medium">{compareNotice}</span>
                  ) : (
                    `${comparisonIds.length} of 3 items selected for informational concept comparison.`
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 justify-end">
              <div className="flex items-center gap-1.5">
                {comparisonIds.map((rank) => {
                  const tech = longevityTechniques.find(t => t.rank === rank);
                  return (
                    <div key={rank} className="bg-slate-900 px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center gap-1.5 border border-slate-800 text-slate-300">
                      <span className="text-emerald-400 font-mono">#{rank}</span>
                      <span className="truncate max-w-[80px]">{tech?.name}</span>
                      <button 
                        onClick={() => toggleComparison(rank)}
                        className="text-slate-500 hover:text-white"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}
              </div>

              <button
                onClick={() => setShowComparisonModal(true)}
                disabled={comparisonIds.length < 2}
                className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-4 py-1.5 rounded-xl text-xs font-bold transition disabled:opacity-40"
              >
                Compare side-by-side
              </button>
            </div>
          </div>
        </div>
      )}

      {/* COMPARISON MODAL */}
      {showComparisonModal && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-5xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="p-4 bg-slate-950 text-white flex items-center justify-between border-b border-slate-850">
              <div className="flex items-center gap-2">
                <Scale className="w-5 h-5 text-emerald-400" />
                <h3 className="font-display font-bold text-sm tracking-wide uppercase">Educational Concept Comparison Matrix</h3>
              </div>
              <button 
                onClick={() => setShowComparisonModal(false)}
                className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Matrix Body */}
            <div className="flex-1 overflow-auto p-4 sm:p-6 bg-slate-950/40">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {comparisonIds.map((rank) => {
                  const tech = longevityTechniques.find(t => t.rank === rank);
                  if (!tech) return null;

                  return (
                    <div key={rank} className="bg-slate-950 border border-slate-850 rounded-xl p-4 flex flex-col gap-4 text-slate-300">
                      {/* Name / Rank */}
                      <div>
                        <span className="text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-md uppercase border border-emerald-500/20">
                          Scientific Rank #{tech.rank}
                        </span>
                        <h4 className="text-sm font-bold font-display text-white mt-2 leading-snug">{tech.name}</h4>
                        <span className="text-[9px] font-mono text-slate-500 font-semibold uppercase tracking-wider block mt-1">{tech.category} | {tech.type}</span>
                      </div>

                      {/* Evidence */}
                      <div className="border-t border-slate-850 pt-3">
                        <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 font-mono">Human Evidence level</span>
                        <div className="mt-1 text-xs text-slate-300 bg-slate-900 p-2.5 rounded-lg border border-slate-850 leading-relaxed font-sans">
                          <strong className="block text-blue-400 font-bold mb-1 text-[10px] uppercase font-mono tracking-wide">{tech.evidence}</strong>
                          {tech.evidenceDetails}
                        </div>
                      </div>

                      {/* Targeted Biomarkers */}
                      <div className="border-t border-slate-850 pt-3">
                        <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 font-mono">Target Biomarkers</span>
                        <div className="mt-1 text-xs font-mono font-semibold text-blue-400 bg-blue-500/10 px-2.5 py-1 rounded-md border border-blue-500/20">
                          {tech.biomarker}
                        </div>
                      </div>

                      {/* Clinical Protocol */}
                      <div className="border-t border-slate-850 pt-3">
                        <span className="text-[9px] uppercase font-bold tracking-widest text-slate-500 font-mono">Actionable Protocol</span>
                        <div className="mt-1 text-xs text-slate-300 bg-slate-900/50 p-2.5 rounded-lg border border-slate-850 leading-relaxed font-sans">
                          {tech.protocol}
                        </div>
                      </div>

                      {/* Difficulty / Effort */}
                      <div className="border-t border-slate-850 pt-3 flex justify-between text-xs font-medium font-sans">
                        <span className="text-slate-500 text-[9px] uppercase font-mono font-bold tracking-wider">Adherence Strain:</span>
                        <span className="text-slate-300 font-bold font-mono">{tech.difficulty}</span>
                      </div>

                      {/* Action */}
                      <div className="mt-auto border-t border-slate-850 pt-3">
                        <button
                          onClick={() => toggleRoutine(tech.rank)}
                          className={`w-full py-2 rounded-xl text-xs font-bold transition border ${
                            myRoutineIds.includes(tech.rank)
                              ? "bg-emerald-500 text-slate-950 border-emerald-400 hover:bg-emerald-400 font-extrabold"
                              : "bg-slate-900 text-slate-300 hover:bg-slate-850 hover:text-white border-slate-800"
                          }`}
                        >
                          {myRoutineIds.includes(tech.rank) ? "✓ In Active Routine" : "Add to Routine"}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-950 border-t border-slate-850 flex justify-end gap-3">
              <button
                onClick={() => setComparisonIds([])}
                className="px-4 py-2 text-xs font-semibold text-slate-500 hover:text-white transition uppercase font-mono tracking-wider"
              >
                Clear all compared
              </button>
              <button
                onClick={() => setShowComparisonModal(false)}
                className="bg-emerald-500 text-slate-950 px-5 py-2 rounded-xl text-xs font-bold hover:bg-emerald-400 transition"
              >
                Close Matrix
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-slate-950 border-t border-slate-900 py-6 text-center text-xs text-slate-500 mt-auto px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Longevity Science Ranker Index. Literature reviewed December 2026 for informational and educational purposes.</p>
          <p className="font-mono text-[10px] text-slate-600">VER: 1.1.0 // UPDATED: 2026-12</p>
        </div>
      </footer>
    </div>
  );
}
