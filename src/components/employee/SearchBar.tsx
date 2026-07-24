import { useEffect, useRef, useState } from "react";
import { searchEmployeesRemote } from "../../api/employees";
import type { SearchSuggestion } from "../../api/employees";
import "./SearchBar.css";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  id: string;
  label: string;
}

export function SearchBar({ value, onChange, id, label }: SearchBarProps) {
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (value.trim().length === 0) {
      setSuggestions([]);
      return;
    }

    console.log(`Searching... "${value}"`);
    // No debounce: a fresh request fires for every keystroke. The previous
    // in-flight request is aborted purely so a slow response can't clobber
    // a newer one -- that's correctness, not throttling.
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    searchEmployeesRemote(value, controller.signal)
      .then(setSuggestions)
      .catch((err: unknown) => {
        if (err instanceof DOMException && err.name === "AbortError") return;
        console.error("Search request failed", err);
      });

    return () => controller.abort();
  }, [value]);

  return (
    <div className="search-bar">
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <input
        id={id}
        type="search"
        className="search-bar-input"
        placeholder={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        autoComplete="off"
      />
      {suggestions.length > 0 ? (
        <ul className="search-bar-suggestions" aria-label="Live search suggestions">
          {suggestions.map((suggestion) => (
            <li key={suggestion.id}>
              <span className="suggestion-name">{suggestion.fullName}</span>
              <span className="suggestion-department">{suggestion.department}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
