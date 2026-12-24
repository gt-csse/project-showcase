/*eslint no-unused-vars: "off"*/

import { FilterButton } from "@/components/projects/filter-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from "@/components/ui/dropdown";
import { Input } from "@/components/ui/input";
import {
  getAllCategoriesFromProjects,
  getAllSourcesFromProjects,
  getAllTechnologiesFromProjects,
  getCategoryDisplayName
} from "@/lib/utils";
import { getTechnologyCategoryLabel } from "@/lib/technology-categories";
import { type Project } from "@/schema";
import { ArrowUpDown, Building2, Check, Filter, Search, X } from "lucide-react";
import { useState } from "react";

interface ProjectFiltersProps {
  activeFilter: string;
  setActiveFilter: (filter: string) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  selectedTechnologies: string[];
  setSelectedTechnologies: (technologies: string[]) => void;
  selectedSource: string | null;
  setSelectedSource: (source: string | null) => void;
  sortBy: string;
  setSortBy: (sort: string) => void;
  allProjects: Project[];
}

export default function ProjectFilters({
  activeFilter,
  setActiveFilter,
  searchTerm,
  setSearchTerm,
  selectedTechnologies,
  setSelectedTechnologies,
  selectedSource,
  setSelectedSource,
  sortBy,
  setSortBy,
  allProjects
}: ProjectFiltersProps) {
  const [techFilterOpen, setTechFilterOpen] = useState(false);
  const [sourceFilterOpen, setSourceFilterOpen] = useState(false);
  const sources = getAllSourcesFromProjects(allProjects);
  const [sortFilterOpen, setSortFilterOpen] = useState(false);
  const { categorizedTechnologies } = getAllTechnologiesFromProjects(allProjects);
  const projectCategories = getAllCategoriesFromProjects(allProjects);

  const toggleTechnology = (tech: string) => {
    console.log("Toggling technology:", tech);
    console.log("Current selected:", selectedTechnologies);

    const newSelected = selectedTechnologies.includes(tech)
      ? selectedTechnologies.filter((t) => t !== tech)
      : [...selectedTechnologies, tech];

    console.log("New selected:", newSelected);
    setSelectedTechnologies(newSelected);
  };

  const clearAllFilters = () => {
    setSelectedTechnologies([]);
    setSelectedSource(null);
  };

  return (
    <div className="mb-10">
      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-3 mb-6">
        <FilterButton
          filter="all"
          activeFilter={activeFilter}
          onClick={() => setActiveFilter("all")}>
          All Projects
        </FilterButton>
        <FilterButton
          filter="featured"
          activeFilter={activeFilter}
          onClick={() => setActiveFilter("featured")}>
          Featured
        </FilterButton>
        {projectCategories.map((category) => (
          <FilterButton
            key={category}
            filter={category}
            activeFilter={activeFilter}
            onClick={() => setActiveFilter(category)}>
            {getCategoryDisplayName(category)}
          </FilterButton>
        ))}
      </div>

      {/* Search, Sort, and Filter Row */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mb-6">
        {/* Search Input */}
        <div className="relative w-full max-w-md">
          <Input
            type="text"
            id="project-search"
            placeholder="Search projects..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full py-3 pl-4 pr-10 rounded-lg border focus:ring-[var(--gt-gold)]"
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
        </div>

        {/* Sort Dropdown */}
        <DropdownMenu open={sortFilterOpen} onOpenChange={setSortFilterOpen}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-full sm:w-auto min-w-[160px] justify-between">
              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4" />
                <span>
                  {sortBy === "newest"
                    ? "Newest First"
                    : sortBy === "oldest"
                    ? "Oldest First"
                    : sortBy === "alphabetical"
                    ? "A-Z"
                    : sortBy === "category"
                    ? "By Category"
                    : "Sort By"}
                </span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-[180px] p-2" align="start">
            <div className="space-y-1">
              {[
                { value: "newest", label: "Newest First" },
                { value: "oldest", label: "Oldest First" },
                { value: "alphabetical", label: "A-Z" },
                { value: "category", label: "By Category" }
              ].map((option) => (
                <div
                  key={option.value}
                  className={`flex items-center gap-2 p-2 rounded cursor-pointer hover:bg-gray-50 ${
                    sortBy === option.value ? "bg-gray-100" : ""
                  }`}
                  onClick={() => {
                    setSortBy(option.value);
                    setSortFilterOpen(false);
                  }}>
                  <div className="w-4 h-4 flex items-center justify-center">
                    {sortBy === option.value && <Check className="h-4 w-4 text-[var(--gt-info)]" />}
                  </div>
                  <span className="text-sm">{option.label}</span>
                </div>
              ))}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Technology Filter Dropdown */}
        <DropdownMenu open={techFilterOpen} onOpenChange={setTechFilterOpen}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-full sm:w-auto min-w-[200px] justify-between">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <span>
                  {selectedTechnologies.length === 0
                    ? "Filter by Technology"
                    : `${selectedTechnologies.length} selected`}
                </span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-[400px] p-4" align="start">
            <div className="max-h-[300px] overflow-y-auto">
              <div className="mb-3">
                <Input placeholder="Search technologies..." className="w-full" />
              </div>

              {Object.entries(categorizedTechnologies).map(([category, techs]) => (
                <div key={category} className="mb-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">
                    {getTechnologyCategoryLabel(category)}
                  </h4>
                  <div className="space-y-1">
                    {techs.map((tech) => (
                      <div
                        key={tech}
                        className="flex items-center gap-2 p-2 rounded cursor-pointer hover:bg-gray-50"
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          console.log("Clicking tech:", tech);
                          toggleTechnology(tech);
                        }}>
                        <div className="w-4 h-4 flex items-center justify-center">
                          {selectedTechnologies.includes(tech) && (
                            <Check className="h-4 w-4 text-[var(--gt-info)]" />
                          )}
                        </div>
                        <span className="flex-1 text-sm">{tech}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Source Filter Dropdown (single-select) */}
        <DropdownMenu open={sourceFilterOpen} onOpenChange={setSourceFilterOpen}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="w-full sm:w-auto min-w-[180px] justify-between">
              <div className="flex items-center gap-2">
                <Building2 className="h-4 w-4" />
                <span>{selectedSource ?? "Filter by Source"}</span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-[220px] p-2" align="start">
            <div className="space-y-1">
              {[
                { value: null, label: "All Sources" },
                ...sources.map((source) => ({ value: source, label: source }))
              ].map((option) => (
                <div
                  key={option.value ?? "__all__"}
                  className={`flex items-center gap-2 p-2 rounded cursor-pointer hover:bg-gray-50 ${
                    selectedSource === option.value ? "bg-gray-100" : ""
                  }`}
                  onClick={() => {
                    setSelectedSource(option.value);
                    setSourceFilterOpen(false);
                  }}>
                  <div className="w-4 h-4 flex items-center justify-center">
                    {selectedSource === option.value && (
                      <Check className="h-4 w-4 text-[var(--gt-info)]" />
                    )}
                  </div>
                  <span className="text-sm">{option.label}</span>
                </div>
              ))}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Selected Filter Pills */}
      {(selectedTechnologies.length > 0 || selectedSource) && (
        <div className="flex flex-wrap gap-2 justify-center mb-4">
          {selectedSource && (
            <Badge
              variant="secondary"
              className="bg-[var(--gt-navy)] text-white hover:bg-[var(--gt-navy)]/90 cursor-pointer"
              onClick={() => setSelectedSource(null)}>
              Source: {selectedSource}
              <X className="h-3 w-3 ml-1" />
            </Badge>
          )}
          {selectedTechnologies.map((tech) => (
            <Badge
              key={tech}
              variant="secondary"
              className="bg-[var(--gt-info)] text-white hover:bg-[var(--gt-info)]/90 cursor-pointer"
              onClick={() => toggleTechnology(tech)}>
              {tech}
              <X className="h-3 w-3 ml-1" />
            </Badge>
          ))}
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-gray-600 hover:text-gray-800">
            Clear all
          </Button>
        </div>
      )}
    </div>
  );
}
