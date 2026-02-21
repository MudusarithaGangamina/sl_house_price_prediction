import { useState, useEffect, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Home,
  BedDouble,
  Bath,
  UtensilsCrossed,
  Car,
  Trees,
  Snowflake,
  Layers,
  CalendarDays,
  MapPin,
  Map,
  Droplets,
  Zap,
  Search,
} from "lucide-react";
import {
  defaultFormData,
  districtAreaMap,
  waterSupplyOptions,
  electricityOptions,
  type PropertyFormData,
} from "../data/mockData";
import { useToast } from "../hooks/use-toast";

interface Props {
  onPredict: (data: PropertyFormData) => void;
  isLoading: boolean;
}

interface ValidationErrors {
  [key: string]: string | undefined;
}

const PropertyForm = ({ onPredict, isLoading }: Props) => {
  const [form, setForm] = useState<PropertyFormData>(defaultFormData);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [areaSearch, setAreaSearch] = useState("");
  const [areaDropdownOpen, setAreaDropdownOpen] = useState(false);
  const { toast } = useToast();

  const availableAreas = useMemo(
    () => districtAreaMap[form.district] || [],
    [form.district],
  );

  const filteredAreas = useMemo(
    () =>
      availableAreas.filter((a) =>
        a.toLowerCase().includes(areaSearch.toLowerCase()),
      ),
    [availableAreas, areaSearch],
  );

  useEffect(() => {
    if (!availableAreas.includes(form.area)) {
      setForm((f) => ({ ...f, area: "" }));
      setAreaSearch("");
    }
  }, [form.district]);

  const validate = useCallback((data: PropertyFormData): ValidationErrors => {
    const e: ValidationErrors = {};
    if (data.perch <= 0) e.perch = "Must be greater than 0";
    if (data.bedrooms < 1 || data.bedrooms > 10) e.bedrooms = "1–10";
    if (data.bathrooms < 1 || data.bathrooms > 6) e.bathrooms = "1–6";
    if (data.kitchen_area_sqft <= 0) e.kitchen_area_sqft = "Must be > 0";
    if (data.parking_spots < 0 || data.parking_spots > 5)
      e.parking_spots = "0–5";
    if (data.floors < 1 || data.floors > 4) e.floors = "1–4";
    if (data.year_built < 1980 || data.year_built > 2026)
      e.year_built = "1980–2026";
    if (!data.district) e.district = "Required";
    if (!data.area) e.area = "Required";
    if (!data.water_supply) e.water_supply = "Required";
    if (!data.electricity) e.electricity = "Required";
    return e;
  }, []);

  useEffect(() => {
    setErrors(validate(form));
  }, [form, validate]);

  const isValid = Object.keys(errors).length === 0;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Please fix all form errors before predicting.",
      });
      return;
    }
    onPredict(form);
  };

  const setField = <K extends keyof PropertyFormData>(
    key: K,
    value: PropertyFormData[K],
  ) => setForm((f) => ({ ...f, [key]: value }));

  const numInput = (
    key: keyof PropertyFormData,
    label: string,
    icon: React.ReactNode,
    placeholder: string,
  ) => (
    <div>
      <label className="label-text flex items-center gap-1.5">
        {icon}
        {label}
      </label>
      <input
        type="number"
        className="input-glass w-full px-4 py-2.5"
        placeholder={placeholder}
        value={form[key] as number}
        onChange={(e) => setField(key, Number(e.target.value))}
      />
      {errors[key] && <span className="error-text">{errors[key]}</span>}
    </div>
  );

  const selectInput = (
    key: keyof PropertyFormData,
    label: string,
    icon: React.ReactNode,
    options: string[],
  ) => (
    <div>
      <label className="label-text flex items-center gap-1.5">
        {icon}
        {label}
      </label>
      <select
        className="input-glass w-full px-4 py-2.5 appearance-none cursor-pointer"
        value={form[key] as string}
        onChange={(e) => setField(key, e.target.value)}
      >
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      {errors[key] && <span className="error-text">{errors[key]}</span>}
    </div>
  );

  const toggleInput = (
    key: "has_garden" | "has_ac",
    label: string,
    icon: React.ReactNode,
  ) => (
    <div>
      <label className="label-text flex items-center gap-1.5">
        {icon}
        {label}
      </label>
      <button
        type="button"
        onClick={() => setField(key, !form[key])}
        className={`input-glass w-full px-4 py-2.5 text-left transition-colors ${
          form[key] ? "border-primary/60 bg-primary/10" : ""
        }`}
      >
        {form[key] ? "Yes" : "No"}
      </button>
    </div>
  );

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      onSubmit={handleSubmit}
      className="glass-card p-6 md:p-8"
    >
      <h2 className="section-title mb-6">
        <Home className="w-6 h-6 text-primary" />
        Property Details
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {numInput(
          "perch",
          "Land Size (perch)",
          <MapPin className="w-3.5 h-3.5" />,
          "e.g. 14",
        )}
        {numInput(
          "bedrooms",
          "Bedrooms",
          <BedDouble className="w-3.5 h-3.5" />,
          "1–10",
        )}
        {numInput(
          "bathrooms",
          "Bathrooms",
          <Bath className="w-3.5 h-3.5" />,
          "1–6",
        )}
        {numInput(
          "kitchen_area_sqft",
          "Kitchen Area (sqft)",
          <UtensilsCrossed className="w-3.5 h-3.5" />,
          "e.g. 112",
        )}
        {numInput(
          "parking_spots",
          "Parking Spots",
          <Car className="w-3.5 h-3.5" />,
          "0–5",
        )}
        {numInput(
          "floors",
          "Floors",
          <Layers className="w-3.5 h-3.5" />,
          "1–4",
        )}
        {numInput(
          "year_built",
          "Year Built",
          <CalendarDays className="w-3.5 h-3.5" />,
          "1980–2026",
        )}
        {toggleInput("has_garden", "Garden", <Trees className="w-3.5 h-3.5" />)}
        {toggleInput(
          "has_ac",
          "Air Conditioning",
          <Snowflake className="w-3.5 h-3.5" />,
        )}

        {/* District */}
        {selectInput(
          "district",
          "District",
          <Map className="w-3.5 h-3.5" />,
          Object.keys(districtAreaMap),
        )}

        {/* Area – searchable */}
        <div className="relative">
          <label className="label-text flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            Area
          </label>
          <div className="relative">
            <input
              type="text"
              className="input-glass w-full px-4 py-2.5 pr-9"
              placeholder={
                availableAreas.length ? "Search area…" : "Select district first"
              }
              disabled={!availableAreas.length}
              value={areaDropdownOpen ? areaSearch : form.area}
              onFocus={() => {
                setAreaDropdownOpen(true);
                setAreaSearch("");
              }}
              onChange={(e) => setAreaSearch(e.target.value)}
              onBlur={() => setTimeout(() => setAreaDropdownOpen(false), 150)}
            />
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          </div>
          {areaDropdownOpen && filteredAreas.length > 0 && (
            <ul className="absolute z-20 mt-1 w-full bg-card border border-glass-border rounded-xl shadow-xl max-h-48 overflow-y-auto">
              {filteredAreas.map((a) => (
                <li
                  key={a}
                  onMouseDown={() => {
                    setField("area", a);
                    setAreaSearch(a);
                    setAreaDropdownOpen(false);
                  }}
                  className="px-4 py-2 cursor-pointer hover:bg-primary/10 text-sm transition-colors"
                >
                  {a}
                </li>
              ))}
            </ul>
          )}
          {errors.area && <span className="error-text">{errors.area}</span>}
        </div>

        {selectInput(
          "water_supply",
          "Water Supply",
          <Droplets className="w-3.5 h-3.5" />,
          waterSupplyOptions,
        )}
        {selectInput(
          "electricity",
          "Electricity",
          <Zap className="w-3.5 h-3.5" />,
          electricityOptions,
        )}
      </div>

      <div className="mt-8 flex justify-end">
        <button
          type="submit"
          disabled={!isValid || isLoading}
          className="btn-predict px-8 py-3 text-lg"
        >
          {isLoading ? (
            <span className="flex items-center gap-2">
              <span className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
              Predicting…
            </span>
          ) : (
            "🏠 Predict Price"
          )}
        </button>
      </div>
    </motion.form>
  );
};

export default PropertyForm;
