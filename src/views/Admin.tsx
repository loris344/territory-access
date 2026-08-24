"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { LogOut, Plus, Edit2, Trash2, Upload, Save, Image, X, Images, ChevronLeft, ChevronRight, Calendar, Download, Crosshair, MapPin, Eye, EyeOff } from "lucide-react";
import type { Tables } from "@/integrations/supabase/types";
import { downloadImage } from "@/lib/utils";
import FocalPointModal from "@/components/admin/FocalPointModal";
import ApplicationsPanel from "@/components/admin/ApplicationsPanel";
import WaitlistPanel from "@/components/admin/WaitlistPanel";
import InfoRequestsPanel from "@/components/admin/InfoRequestsPanel";
import LandingPagesPanel from "@/components/admin/LandingPagesPanel";
import { CATEGORIES } from "@/data/categories";


const DateRow = ({ dateRow, expId, onUpdate, onDelete, statusOptions }: {
  dateRow: any;
  expId: string;
  onUpdate: (id: string, field: string, value: any, expId: string) => void;
  onDelete: (id: string, expId: string) => void;
  statusOptions: string[];
}) => {
  const [local, setLocal] = useState({
    start_date: dateRow.start_date,
    end_date: dateRow.end_date,
    capacity_max: dateRow.capacity_max,
    spots_taken: dateRow.spots_taken,
  });

  useEffect(() => {
    setLocal({
      start_date: dateRow.start_date,
      end_date: dateRow.end_date,
      capacity_max: dateRow.capacity_max,
      spots_taken: dateRow.spots_taken,
    });
  }, [dateRow]);

  const handleBlur = (field: string, value: any) => {
    if (value !== dateRow[field]) {
      onUpdate(dateRow.id, field, field === "capacity_max" || field === "spots_taken" ? parseInt(value) : value, expId);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3 border border-border p-3 bg-background">
      <div className="flex items-center gap-2">
        <label className="font-heading text-[9px] tracking-wider uppercase text-muted-foreground">From</label>
        <input type="date" value={local.start_date} onChange={(e) => setLocal({ ...local, start_date: e.target.value })} onBlur={() => handleBlur("start_date", local.start_date)} className="px-2 py-1 bg-background border border-border text-foreground text-xs" />
      </div>
      <div className="flex items-center gap-2">
        <label className="font-heading text-[9px] tracking-wider uppercase text-muted-foreground">To</label>
        <input type="date" value={local.end_date} onChange={(e) => setLocal({ ...local, end_date: e.target.value })} onBlur={() => handleBlur("end_date", local.end_date)} className="px-2 py-1 bg-background border border-border text-foreground text-xs" />
      </div>
      <div className="flex items-center gap-2">
        <label className="font-heading text-[9px] tracking-wider uppercase text-muted-foreground">Spots</label>
        <input type="number" value={local.capacity_max} onChange={(e) => setLocal({ ...local, capacity_max: e.target.value })} onBlur={() => handleBlur("capacity_max", local.capacity_max)} className="w-16 px-2 py-1 bg-background border border-border text-foreground text-xs" />
      </div>
      <div className="flex items-center gap-2">
        <label className="font-heading text-[9px] tracking-wider uppercase text-muted-foreground">Booked</label>
        <input type="number" value={local.spots_taken} onChange={(e) => setLocal({ ...local, spots_taken: e.target.value })} onBlur={() => handleBlur("spots_taken", local.spots_taken)} className="w-16 px-2 py-1 bg-background border border-border text-foreground text-xs" />
      </div>
      <select value={dateRow.status} onChange={(e) => onUpdate(dateRow.id, "status", e.target.value, expId)} className="px-2 py-1 bg-background border border-border text-foreground text-xs">
        {statusOptions.map((s: string) => (<option key={s} value={s}>{s.toUpperCase()}</option>))}
      </select>
      <button onClick={() => onDelete(dateRow.id, expId)} className="p-1 border border-border hover:border-destructive hover:text-destructive transition-colors ml-auto">
        <X className="w-3 h-3" />
      </button>
    </div>
  );
};

const DayRow = ({ dayRow, expId, onUpdate, onDelete, onImageUpload }: {
  dayRow: any;
  expId: string;
  onUpdate: (id: string, field: string, value: any, expId: string) => void;
  onDelete: (id: string, expId: string) => void;
  onImageUpload: (dayId: string, file: File, expId: string) => void;
}) => {
  const [local, setLocal] = useState({
    day_number: dayRow.day_number,
    title: dayRow.title,
    description: dayRow.description,
    latitude: dayRow.latitude ?? "",
    longitude: dayRow.longitude ?? "",
  });
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    setLocal({
      day_number: dayRow.day_number,
      title: dayRow.title,
      description: dayRow.description,
      latitude: dayRow.latitude ?? "",
      longitude: dayRow.longitude ?? "",
    });
  }, [dayRow]);

  const handleBlur = (field: string, value: any) => {
    const parsed =
      field === "day_number" ? parseInt(value) || 0 : field === "latitude" || field === "longitude" ? (value === "" ? null : parseFloat(value)) : value;
    if (parsed !== dayRow[field]) {
      onUpdate(dayRow.id, field, parsed, expId);
    }
  };

  return (
    <div className="border border-border p-3 bg-background flex items-start gap-3">
      <div className="relative w-16 h-16 flex-shrink-0 bg-secondary border border-border overflow-hidden group">
        {dayRow.image_url ? (
          <img src={dayRow.image_url} alt="" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            <Image className="w-4 h-4" />
          </div>
        )}
        <label className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
          <Upload className="w-4 h-4 text-foreground" />
          <input
            type="file"
            accept="image/*"
            className="hidden"
            disabled={uploading}
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              setUploading(true);
              await onImageUpload(dayRow.id, file, expId);
              setUploading(false);
            }}
          />
        </label>
      </div>

      <div className="flex-1 min-w-0 space-y-2">
        <div className="flex gap-2">
          <input
            type="number"
            value={local.day_number}
            onChange={(e) => setLocal({ ...local, day_number: e.target.value })}
            onBlur={() => handleBlur("day_number", local.day_number)}
            title="Day #"
            className="w-14 px-2 py-1.5 bg-background border border-border text-foreground text-xs"
          />
          <input
            type="text"
            value={local.title}
            onChange={(e) => setLocal({ ...local, title: e.target.value })}
            onBlur={() => handleBlur("title", local.title)}
            placeholder="Title"
            className="flex-1 px-2 py-1.5 bg-background border border-border text-foreground text-xs"
          />
        </div>
        <textarea
          value={local.description}
          onChange={(e) => setLocal({ ...local, description: e.target.value })}
          onBlur={() => handleBlur("description", local.description)}
          placeholder="Description"
          rows={2}
          className="w-full px-2 py-1.5 bg-background border border-border text-foreground text-xs resize-none"
        />
        <div className="flex gap-2">
          <input
            type="number"
            step="any"
            value={local.latitude}
            onChange={(e) => setLocal({ ...local, latitude: e.target.value })}
            onBlur={() => handleBlur("latitude", local.latitude)}
            placeholder="Latitude"
            className="w-28 px-2 py-1.5 bg-background border border-border text-foreground text-xs"
          />
          <input
            type="number"
            step="any"
            value={local.longitude}
            onChange={(e) => setLocal({ ...local, longitude: e.target.value })}
            onBlur={() => handleBlur("longitude", local.longitude)}
            placeholder="Longitude"
            className="w-28 px-2 py-1.5 bg-background border border-border text-foreground text-xs"
          />
        </div>
      </div>

      <button onClick={() => onDelete(dayRow.id, expId)} className="p-1 border border-border hover:border-destructive hover:text-destructive transition-colors flex-shrink-0">
        <X className="w-3 h-3" />
      </button>
    </div>
  );
};

type Expedition = Tables<"expeditions"> & {
  country?: string;
  coordinates?: number[];
  capacity_max?: number;
  spots_taken?: number;
  price_usd?: number;
  intensity_type?: string;
  difficulty_level?: string;
  expedition_status?: string;
};

const Admin = () => {
  const router = useRouter();
  const [expeditions, setExpeditions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<string | null>(null);
  const [editData, setEditData] = useState<any>({});
  const [uploading, setUploading] = useState(false);
  const [heroImages, setHeroImages] = useState<any[]>([]);
  const [heroUploading, setHeroUploading] = useState(false);
  const [showHeroManager, setShowHeroManager] = useState(false);
  const [galleryImages, setGalleryImages] = useState<any[]>([]);
  const [galleryUploading, setGalleryUploading] = useState(false);
  const [expeditionDates, setExpeditionDates] = useState<any[]>([]);
  const [itineraryDays, setItineraryDays] = useState<any[]>([]);
  const [focalPointTarget, setFocalPointTarget] = useState<{ id: string; url: string; position: string } | null>(null);

  useEffect(() => {
    checkAuth();
    fetchExpeditions();
    fetchHeroImages();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      router.push("/admin/login");
      return;
    }
    const { data: roles } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .eq("role", "admin");
    if (!roles || roles.length === 0) {
      router.push("/admin/login");
    }
  };

  const fetchExpeditions = async () => {
    const { data, error } = await supabase
      .from("expeditions")
      .select("*")
      .order("start_date", { ascending: true });
    if (error) {
      toast.error("Failed to fetch expeditions");
      return;
    }
    setExpeditions(data || []);
    setLoading(false);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/admin/login");
  };

  const startEdit = (exp: any) => {
    setEditing(exp.id);
    setEditData({ ...exp });
    fetchGalleryImages(exp.id);
    fetchExpeditionDates(exp.id);
    fetchItineraryDays(exp.id);
  };

  const cancelEdit = () => {
    setEditing(null);
    setEditData({});
  };

  const saveEdit = async () => {
    const { id, created_at, ...updateData } = editData;
    const { error } = await supabase
      .from("expeditions")
      .update(updateData)
      .eq("id", editing!);
    if (error) {
      toast.error("Failed to save: " + error.message);
      return;
    }
    toast.success("Expedition updated!");
    setEditing(null);
    fetchExpeditions();
  };

  const handleImageUpload = async (expId: string, file: File) => {
    setUploading(true);
    const ext = file.name.split(".").pop();
    const path = `${expId}.${ext}`;

    // Delete old image if exists
    await supabase.storage.from("expedition-images").remove([path]);

    const { error: uploadError } = await supabase.storage
      .from("expedition-images")
      .upload(path, file, { upsert: true });

    if (uploadError) {
      toast.error("Upload failed: " + uploadError.message);
      setUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage
      .from("expedition-images")
      .getPublicUrl(path);

    // Add cache-busting param to force browsers to reload the new image
    const imageUrl = `${urlData.publicUrl}?t=${Date.now()}`;

    const { error: updateError } = await supabase
      .from("expeditions")
      .update({ hero_image_url: imageUrl })
      .eq("id", expId);

    if (updateError) {
      toast.error("Failed to update image URL");
    } else {
      toast.success("Image uploaded!");
      fetchExpeditions();
    }
    setUploading(false);
  };

  const saveHeroImagePosition = async (position: string) => {
    if (!focalPointTarget) return;
    const { error } = await supabase
      .from("expeditions")
      .update({ hero_image_position: position })
      .eq("id", focalPointTarget.id);
    if (error) {
      toast.error("Failed to save framing: " + error.message);
      return;
    }
    toast.success("Framing saved!");
    setFocalPointTarget(null);
    fetchExpeditions();
  };

  const deleteExpedition = async (id: string) => {
    if (!confirm("Delete this expedition? This cannot be undone.")) return;
    const { error } = await supabase.from("expeditions").delete().eq("id", id);
    if (error) {
      toast.error("Failed to delete: " + error.message);
      return;
    }
    toast.success("Expedition deleted");
    fetchExpeditions();
  };

  const toggleExpeditionHidden = async (id: string, currentlyHidden: boolean) => {
    const { error } = await supabase.from("expeditions").update({ is_hidden: !currentlyHidden }).eq("id", id);
    if (error) {
      toast.error("Failed to update: " + error.message);
      return;
    }
    toast.success(currentlyHidden ? "Expedition is visible again" : "Expedition hidden from the site");
    fetchExpeditions();
  };

  const createExpedition = async () => {
    const slug = `new-expedition-${Date.now()}`;
    const today = new Date().toISOString().split("T")[0];
    const { data, error } = await supabase
      .from("expeditions")
      .insert({
        name: "New Expedition",
        slug,
        location: "Location",
        country: "",
        intensity_level: "Medium",
        intensity_type: "mountain",
        difficulty_level: "medium",
        short_description: "Short description",
        long_description: "Full description",
        duration_days: 7,
        start_date: today,
        end_date: today,
        price_eur: 0,
        price_usd: 0,
        status: "closed",
      })
      .select()
      .single();

    if (error) {
      toast.error("Failed to create: " + error.message);
      return;
    }
    toast.success("Expedition created! Edit it below.");
    fetchExpeditions();
    if (data) {
      startEdit(data);
    }
  };

  const fetchHeroImages = async () => {
    const { data } = await supabase
      .from("hero_images")
      .select("*")
      .order("display_order", { ascending: true });
    setHeroImages(data || []);
  };

  const handleHeroImageUpload = async (file: File) => {
    setHeroUploading(true);
    const ext = file.name.split(".").pop();
    const path = `hero-${Date.now()}.${ext}`;

    const { error: uploadError } = await supabase.storage
      .from("expedition-images")
      .upload(path, file, { upsert: true });

    if (uploadError) {
      toast.error("Upload failed: " + uploadError.message);
      setHeroUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage
      .from("expedition-images")
      .getPublicUrl(path);

    const maxOrder = heroImages.reduce((max, h) => Math.max(max, h.display_order), -1);

    const { error } = await supabase
      .from("hero_images")
      .insert({ image_url: `${urlData.publicUrl}?t=${Date.now()}`, display_order: maxOrder + 1 });

    if (error) {
      toast.error("Failed to save: " + error.message);
    } else {
      toast.success("Hero image added!");
      fetchHeroImages();
    }
    setHeroUploading(false);
  };

  const deleteHeroImage = async (id: string) => {
    const { error } = await supabase.from("hero_images").delete().eq("id", id);
    if (error) {
      toast.error("Failed to delete");
    } else {
      toast.success("Image removed");
      fetchHeroImages();
    }
  };

  const toggleHeroImageActive = async (id: string, current: boolean) => {
    await supabase.from("hero_images").update({ is_active: !current }).eq("id", id);
    fetchHeroImages();
  };

  const fetchGalleryImages = async (expId: string) => {
    const { data } = await supabase
      .from("expedition_gallery")
      .select("*")
      .eq("expedition_id", expId)
      .order("display_order", { ascending: true });
    setGalleryImages(data || []);
  };

  const handleGalleryUpload = async (expId: string, files: FileList | File[]) => {
    setGalleryUploading(true);
    const fileArray = Array.from(files);
    let currentMax = galleryImages.reduce((max, g) => Math.max(max, g.display_order), -1);

    for (const file of fileArray) {
      const ext = file.name.split(".").pop();
      const path = `gallery-${expId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from("expedition-images")
        .upload(path, file, { upsert: true });

      if (uploadError) {
        toast.error(`Upload failed for ${file.name}: ${uploadError.message}`);
        continue;
      }

      const { data: urlData } = supabase.storage
        .from("expedition-images")
        .getPublicUrl(path);

      currentMax += 1;

      const { error } = await supabase
        .from("expedition_gallery")
        .insert({ expedition_id: expId, image_url: `${urlData.publicUrl}?t=${Date.now()}`, display_order: currentMax });

      if (error) {
        toast.error(`Failed to save ${file.name}: ${error.message}`);
      }
    }

    toast.success(`${fileArray.length} image(s) uploaded!`);
    fetchGalleryImages(expId);
    setGalleryUploading(false);
  };

  // Testimonial photos: uploaded to storage immediately (to get a URL), but
  // only written into editData's draft — actually persisted on Save, same
  // as every other field in the expedition edit form.
  const uploadTestimonialImage = async (file: File, index: number, slug: string) => {
    const ext = file.name.split(".").pop();
    const path = `testimonial-${slug}-${index}-${Date.now()}.${ext}`;
    const { error: uploadError } = await supabase.storage.from("expedition-images").upload(path, file, { upsert: true });
    if (uploadError) {
      toast.error("Upload failed: " + uploadError.message);
      return;
    }
    const { data: urlData } = supabase.storage.from("expedition-images").getPublicUrl(path);
    const imageUrl = `${urlData.publicUrl}?t=${Date.now()}`;
    setEditData((prev: any) => {
      const next = [...(prev.testimonials || [])];
      next[index] = { ...next[index], image_url: imageUrl };
      return { ...prev, testimonials: next };
    });
  };

  const moveGalleryImage = async (index: number, direction: "left" | "right", expId: string) => {
    const swapIndex = direction === "left" ? index - 1 : index + 1;
    if (swapIndex < 0 || swapIndex >= galleryImages.length) return;

    const a = galleryImages[index];
    const b = galleryImages[swapIndex];

    await Promise.all([
      supabase.from("expedition_gallery").update({ display_order: b.display_order }).eq("id", a.id),
      supabase.from("expedition_gallery").update({ display_order: a.display_order }).eq("id", b.id),
    ]);

    fetchGalleryImages(expId);
  };

  const deleteGalleryImage = async (id: string, expId: string) => {
    const { error } = await supabase.from("expedition_gallery").delete().eq("id", id);
    if (error) {
      toast.error("Failed to delete");
    } else {
      toast.success("Image removed");
      fetchGalleryImages(expId);
    }
  };

  const fetchExpeditionDates = async (expId: string) => {
    const { data } = await supabase
      .from("expedition_dates")
      .select("*")
      .eq("expedition_id", expId)
      .order("start_date", { ascending: true });
    setExpeditionDates(data || []);
  };

  const addExpeditionDate = async (expId: string) => {
    const today = new Date().toISOString().split("T")[0];
    const { error } = await supabase.from("expedition_dates").insert({
      expedition_id: expId,
      start_date: today,
      end_date: today,
      capacity_max: 12,
      spots_taken: 0,
      status: "open",
    });
    if (error) {
      toast.error("Failed to add date: " + error.message);
      return;
    }
    toast.success("Date added");
    fetchExpeditionDates(expId);
  };

  const updateExpeditionDate = async (dateId: string, field: string, value: any, expId: string) => {
    const { error } = await supabase.from("expedition_dates").update({ [field]: value } as any).eq("id", dateId);
    if (error) {
      toast.error("Failed to update: " + error.message);
      return;
    }
    fetchExpeditionDates(expId);
  };

  const deleteExpeditionDate = async (dateId: string, expId: string) => {
    if (!confirm("Delete this date?")) return;
    const { error } = await supabase.from("expedition_dates").delete().eq("id", dateId);
    if (error) {
      toast.error("Failed to delete: " + error.message);
      return;
    }
    toast.success("Date removed");
    fetchExpeditionDates(expId);
  };

  const fetchItineraryDays = async (expId: string) => {
    const { data } = await supabase
      .from("expedition_days_itinerary")
      .select("*")
      .eq("expedition_id", expId)
      .order("day_number", { ascending: true });
    setItineraryDays(data || []);
  };

  const addItineraryDay = async (expId: string) => {
    const nextDayNumber = itineraryDays.length > 0 ? Math.max(...itineraryDays.map((d) => d.day_number)) + 1 : 1;
    const { error } = await supabase.from("expedition_days_itinerary").insert({
      expedition_id: expId,
      day_number: nextDayNumber,
      title: "New day",
      description: "",
    });
    if (error) {
      toast.error("Failed to add day: " + error.message);
      return;
    }
    toast.success("Day added");
    fetchItineraryDays(expId);
  };

  const updateItineraryDay = async (dayId: string, field: string, value: any, expId: string) => {
    const { error } = await supabase.from("expedition_days_itinerary").update({ [field]: value } as any).eq("id", dayId);
    if (error) {
      toast.error("Failed to update: " + error.message);
      return;
    }
    fetchItineraryDays(expId);
  };

  const deleteItineraryDay = async (dayId: string, expId: string) => {
    if (!confirm("Delete this day?")) return;
    const { error } = await supabase.from("expedition_days_itinerary").delete().eq("id", dayId);
    if (error) {
      toast.error("Failed to delete: " + error.message);
      return;
    }
    toast.success("Day removed");
    fetchItineraryDays(expId);
  };

  const uploadItineraryDayImage = async (dayId: string, file: File, expId: string) => {
    const ext = file.name.split(".").pop();
    const path = `itinerary-${dayId}.${ext}`;
    await supabase.storage.from("expedition-images").remove([path]);
    const { error: uploadError } = await supabase.storage.from("expedition-images").upload(path, file, { upsert: true });
    if (uploadError) {
      toast.error("Upload failed: " + uploadError.message);
      return;
    }
    const { data: urlData } = supabase.storage.from("expedition-images").getPublicUrl(path);
    const imageUrl = `${urlData.publicUrl}?t=${Date.now()}`;
    const { error } = await supabase.from("expedition_days_itinerary").update({ image_url: imageUrl }).eq("id", dayId);
    if (error) {
      toast.error("Failed to save image: " + error.message);
      return;
    }
    toast.success("Day photo uploaded!");
    fetchItineraryDays(expId);
  };

  const statusOptions = ["open", "limited", "closed", "cancelled", "postponed"];
  const intensityLevelOptions = ["Easy", "Medium", "Hard", "Extreme"];
  const continentOptions = ["Europe", "Asia", "Africa", "Americas", "Oceania", "Middle East", "Central Asia", "Caucasus"];

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="font-heading text-sm tracking-wider uppercase text-muted-foreground">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="font-heading text-lg tracking-wider uppercase">Admin Panel</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 font-heading text-xs tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors"
          >
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Landing Pages */}
        <LandingPagesPanel />

        {/* Applications */}
        <ApplicationsPanel />

        {/* Waitlist */}
        <WaitlistPanel />

        {/* Tour info requests */}
        <InfoRequestsPanel />

        {/* Hero Images Manager */}
        <div className="mb-8 border border-border bg-card p-4 sm:p-6">
          <button
            onClick={() => setShowHeroManager(!showHeroManager)}
            className="flex items-center gap-2 font-heading text-sm tracking-wider uppercase w-full text-left"
          >
            <Image className="w-4 h-4" />
            Hero Background Images ({heroImages.length})
            <span className="text-muted-foreground text-xs ml-auto">{showHeroManager ? "▲" : "▼"}</span>
          </button>

          {showHeroManager && (
            <div className="mt-4 space-y-4">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {heroImages.map((img) => (
                  <div key={img.id} className="relative group border border-border overflow-hidden">
                    <img src={img.image_url} alt="" className={`w-full h-24 object-cover ${!img.is_active ? "opacity-40" : ""}`} />
                    <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <button
                        onClick={() => toggleHeroImageActive(img.id, img.is_active)}
                        className="p-1.5 bg-background border border-border text-[9px] font-heading tracking-wider uppercase"
                      >
                        {img.is_active ? "Disable" : "Enable"}
                      </button>
                      <button
                        onClick={() => downloadImage(img.image_url, `hero-${img.id}.jpg`).catch(() => toast.error("Download failed"))}
                        className="p-1.5 bg-background border border-border"
                        title="Download"
                      >
                        <Download className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => deleteHeroImage(img.id)}
                        className="p-1.5 bg-background border border-destructive text-destructive"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}

                {/* Upload button */}
                <label className="border border-dashed border-border h-24 flex flex-col items-center justify-center cursor-pointer hover:border-foreground transition-colors">
                  <Upload className="w-4 h-4 text-muted-foreground mb-1" />
                  <span className="font-heading text-[9px] tracking-wider uppercase text-muted-foreground">
                    {heroUploading ? "Uploading..." : "Add image"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={heroUploading}
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleHeroImageUpload(file);
                    }}
                  />
                </label>
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between mb-8">
          <h2 className="font-heading text-sm tracking-wider uppercase text-muted-foreground">
            {expeditions.length} Expeditions
          </h2>
          <button
            onClick={createExpedition}
            className="flex items-center gap-2 font-heading text-xs tracking-wider uppercase px-5 py-2.5 bg-accent text-accent-foreground hover:bg-accent/90 transition-all"
          >
            <Plus className="w-4 h-4" /> Add Expedition
          </button>
        </div>

        <div className="space-y-4">
          {expeditions.map((exp) => (
            <div key={exp.id} className="border border-border bg-card p-4 sm:p-6">
              {editing === exp.id ? (
                /* Edit mode */
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground block mb-1">Name</label>
                      <input
                        value={editData.name || ""}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        className="w-full px-3 py-2 bg-background border border-border text-foreground text-sm"
                      />
                    </div>
                    <div>
                      <label className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground block mb-1">Status</label>
                      <select
                        value={editData.status || "open"}
                        onChange={(e) => setEditData({ ...editData, status: e.target.value })}
                        className="w-full px-3 py-2 bg-background border border-border text-foreground text-sm"
                      >
                        {statusOptions.map((s) => (
                          <option key={s} value={s}>{s.toUpperCase()}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground block mb-1">Location</label>
                      <input
                        value={editData.location || ""}
                        onChange={(e) => setEditData({ ...editData, location: e.target.value })}
                        className="w-full px-3 py-2 bg-background border border-border text-foreground text-sm"
                      />
                    </div>
                    <div>
                      <label className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground block mb-1">Country</label>
                      <input
                        value={editData.country || ""}
                        onChange={(e) => setEditData({ ...editData, country: e.target.value })}
                        className="w-full px-3 py-2 bg-background border border-border text-foreground text-sm"
                      />
                    </div>
                    <div>
                      <label className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground block mb-1">Continent</label>
                      <select
                        value={editData.continent || ""}
                        onChange={(e) => setEditData({ ...editData, continent: e.target.value })}
                        className="w-full px-3 py-2 bg-background border border-border text-foreground text-sm"
                      >
                        <option value="">Select continent</option>
                        {continentOptions.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground block mb-1">Price (USD)</label>
                      <input
                        type="number"
                        value={editData.price_usd || 0}
                        onChange={(e) => setEditData({ ...editData, price_usd: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 bg-background border border-border text-foreground text-sm"
                      />
                    </div>
                    
                    <div>
                      <label className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground block mb-1">Duration (days)</label>
                      <input
                        type="number"
                        value={editData.duration_days || 0}
                        onChange={(e) => setEditData({ ...editData, duration_days: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 bg-background border border-border text-foreground text-sm"
                      />
                    </div>
                    <div>
                      <label className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground block mb-1">Travelers count (reassurance stat)</label>
                      <input
                        type="number"
                        value={editData.travelers_count || 0}
                        onChange={(e) => setEditData({ ...editData, travelers_count: parseInt(e.target.value) })}
                        className="w-full px-3 py-2 bg-background border border-border text-foreground text-sm"
                      />
                    </div>
                    <div className="flex items-end gap-3 pb-2">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={editData.deposit_required ?? true}
                          onChange={(e) => setEditData({ ...editData, deposit_required: e.target.checked })}
                          className="h-4 w-4 accent-accent"
                        />
                        <label className="text-xs text-muted-foreground">Require deposit</label>
                      </div>
                      {(editData.deposit_required ?? true) && (
                        <div className="flex items-center gap-2">
                          <span className="text-xs text-muted-foreground">$</span>
                          <input
                            type="number"
                            min={1}
                            value={editData.deposit_amount_usd ?? Math.round((editData.price_usd || 0) * 0.3)}
                            onChange={(e) => setEditData({ ...editData, deposit_amount_usd: parseInt(e.target.value) || 0 })}
                            className="w-20 px-2 py-2 bg-background border border-border text-foreground text-sm"
                          />
                          <span className="text-[10px] text-muted-foreground/60">(30% of price)</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground block mb-1">Intensity Level</label>
                      <select
                        value={editData.intensity_level || "Medium"}
                        onChange={(e) => setEditData({ ...editData, intensity_level: e.target.value })}
                        className="w-full px-3 py-2 bg-background border border-border text-foreground text-sm"
                      >
                        {intensityLevelOptions.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground block mb-1">Category (primary)</label>
                      <select
                        value={editData.category_primary || ""}
                        onChange={(e) => {
                          const val = e.target.value || undefined;
                          setEditData({
                            ...editData,
                            category_primary: val,
                            category_secondary: (editData.category_secondary || []).filter((k: string) => k !== val),
                          });
                        }}
                        className="w-full px-3 py-2 bg-background border border-border text-foreground text-sm"
                      >
                        <option value="">Uncategorized</option>
                        {CATEGORIES.map((c) => (
                          <option key={c.key} value={c.key}>{c.icon} {c.label}</option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground block mb-1">
                      Category (secondary, up to 2)
                    </label>
                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                      {CATEGORIES.filter((c) => c.key !== editData.category_primary).map((c) => {
                        const secondary: string[] = editData.category_secondary || [];
                        const selected = secondary.includes(c.key);
                        const atLimit = secondary.length >= 2;
                        return (
                          <label
                            key={c.key}
                            className={`flex items-center gap-1.5 text-xs text-muted-foreground ${!selected && atLimit ? "opacity-40" : ""}`}
                          >
                            <input
                              type="checkbox"
                              checked={selected}
                              disabled={!selected && atLimit}
                              onChange={(e) => {
                                const next = e.target.checked
                                  ? [...secondary, c.key]
                                  : secondary.filter((k) => k !== c.key);
                                setEditData({ ...editData, category_secondary: next });
                              }}
                              className="h-3.5 w-3.5 accent-accent"
                            />
                            {c.icon} {c.label}
                          </label>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <label className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground block mb-1">Tags</label>
                    {editData.category_primary ? (
                      <div className="flex flex-wrap gap-x-4 gap-y-2">
                        {CATEGORIES
                          .filter((c) => [editData.category_primary, ...(editData.category_secondary || [])].includes(c.key))
                          .flatMap((c) => c.tags)
                          .filter((tag, i, arr) => arr.indexOf(tag) === i)
                          .map((tag) => {
                            const tags: string[] = editData.tags || [];
                            const selected = tags.includes(tag);
                            return (
                              <label key={tag} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                                <input
                                  type="checkbox"
                                  checked={selected}
                                  onChange={(e) => {
                                    const next = e.target.checked ? [...tags, tag] : tags.filter((t) => t !== tag);
                                    setEditData({ ...editData, tags: next });
                                  }}
                                  className="h-3.5 w-3.5 accent-accent"
                                />
                                {tag}
                              </label>
                            );
                          })}
                      </div>
                    ) : (
                      <p className="text-[10px] text-muted-foreground">Select a primary category first.</p>
                    )}
                  </div>
                  <div>
                    <label className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground block mb-1">Short Description</label>
                    <textarea
                      value={editData.short_description || ""}
                      onChange={(e) => setEditData({ ...editData, short_description: e.target.value })}
                      rows={2}
                      className="w-full px-3 py-2 bg-background border border-border text-foreground text-sm"
                    />
                  </div>
                  <div>
                    <label className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground block mb-1">Long Description</label>
                    <textarea
                      value={editData.long_description || ""}
                      onChange={(e) => setEditData({ ...editData, long_description: e.target.value })}
                      rows={4}
                      className="w-full px-3 py-2 bg-background border border-border text-foreground text-sm"
                    />
                  </div>
                   {(editData.status === "cancelled" || editData.status === "postponed") && (
                     <div>
                       <label className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground block mb-1">
                         {editData.status === "cancelled" ? "Cancellation Reason" : "Postponement Reason"}
                       </label>
                       <textarea
                         value={editData.cancellation_reason || ""}
                         onChange={(e) => setEditData({ ...editData, cancellation_reason: e.target.value })}
                         rows={2}
                         placeholder={`Why is this expedition ${editData.status}?`}
                         className="w-full px-3 py-2 bg-background border border-border text-foreground text-sm"
                       />
                     </div>
                   )}
                   <div>
                     <label className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground block mb-1">Storytelling</label>
                    <p className="text-[10px] text-muted-foreground mb-1">Narrative text shown on the detail page. Use double line breaks to separate paragraphs.</p>
                    <textarea
                      value={editData.storytelling || ""}
                      onChange={(e) => setEditData({ ...editData, storytelling: e.target.value })}
                      rows={8}
                      placeholder="Tell the story of this expedition... Why this place? What makes it unique? What will participants experience?"
                      className="w-full px-3 py-2 bg-background border border-border text-foreground text-sm"
                    />
                  </div>
                  {/* Gallery Images */}
                  <div className="border border-border p-4">
                    <h4 className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground mb-3 flex items-center gap-2">
                      <Images className="w-3.5 h-3.5" /> Gallery Images ({galleryImages.length})
                    </h4>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {galleryImages.map((img, idx) => (
                        <div key={img.id} className="relative group border border-border overflow-hidden">
                          <img src={img.image_url} alt="" className="w-full h-20 object-cover" />
                          <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                            {idx > 0 && (
                              <button
                                onClick={() => moveGalleryImage(idx, "left", editData.id)}
                                className="p-1 bg-background/80 border border-border"
                              >
                                <ChevronLeft className="w-3 h-3" />
                              </button>
                            )}
                            <button
                              onClick={() => downloadImage(img.image_url, `gallery-${img.id}.jpg`).catch(() => toast.error("Download failed"))}
                              className="p-1 bg-background/80 border border-border"
                              title="Download"
                            >
                              <Download className="w-3 h-3" />
                            </button>
                            <button
                              onClick={() => deleteGalleryImage(img.id, editData.id)}
                              className="p-1 bg-background/80 border border-destructive text-destructive"
                            >
                              <X className="w-3 h-3" />
                            </button>
                            {idx < galleryImages.length - 1 && (
                              <button
                                onClick={() => moveGalleryImage(idx, "right", editData.id)}
                                className="p-1 bg-background/80 border border-border"
                              >
                                <ChevronRight className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                      <label className="border border-dashed border-border h-20 flex flex-col items-center justify-center cursor-pointer hover:border-foreground transition-colors">
                        <Upload className="w-4 h-4 text-muted-foreground mb-1" />
                        <span className="font-heading text-[9px] tracking-wider uppercase text-muted-foreground">
                          {galleryUploading ? "Uploading..." : "Add"}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          className="hidden"
                          disabled={galleryUploading}
                          onChange={(e) => {
                            const files = e.target.files;
                            if (files && files.length > 0) handleGalleryUpload(editData.id, files);
                          }}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Departure Dates */}
                  <div className="border border-border p-4">
                    <h4 className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground mb-3 flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5" /> Departure Dates ({expeditionDates.length})
                    </h4>
                    <div className="space-y-3">
                      {expeditionDates.map((d) => (
                        <DateRow key={d.id} dateRow={d} expId={editData.id} onUpdate={updateExpeditionDate} onDelete={deleteExpeditionDate} statusOptions={statusOptions} />
                      ))}
                      <button
                        onClick={() => addExpeditionDate(editData.id)}
                        className="flex items-center gap-2 font-heading text-[10px] tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors border border-dashed border-border px-4 py-2"
                      >
                        <Plus className="w-3 h-3" /> Add date
                      </button>
                    </div>
                  </div>

                  {/* Itinerary Days */}
                  <div className="border border-border p-4">
                    <h4 className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground mb-3 flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5" /> Itinerary Days ({itineraryDays.length})
                    </h4>
                    <div className="space-y-3">
                      {itineraryDays.map((d) => (
                        <DayRow key={d.id} dayRow={d} expId={editData.id} onUpdate={updateItineraryDay} onDelete={deleteItineraryDay} onImageUpload={uploadItineraryDayImage} />
                      ))}
                      <button
                        onClick={() => addItineraryDay(editData.id)}
                        className="flex items-center gap-2 font-heading text-[10px] tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors border border-dashed border-border px-4 py-2"
                      >
                        <Plus className="w-3 h-3" /> Add day
                      </button>
                    </div>
                  </div>

                  {/* Testimonials */}
                  <div className="border border-border p-4">
                    <h4 className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground mb-3">
                      Testimonials ({(editData.testimonials || []).length}) — at least 7 recommended
                    </h4>
                    <div className="space-y-3">
                      {(editData.testimonials || []).map((t: any, i: number) => (
                        <div key={i} className="border border-border/60 p-3 space-y-2">
                          <div className="flex items-start gap-3">
                            <div className="relative w-14 h-14 flex-shrink-0 bg-secondary border border-border overflow-hidden group">
                              {t.image_url ? (
                                <img src={t.image_url} alt="" className="w-full h-full object-cover" />
                              ) : (
                                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                                  <Image className="w-3.5 h-3.5" />
                                </div>
                              )}
                              <label className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                                <Upload className="w-3.5 h-3.5 text-foreground" />
                                <input
                                  type="file"
                                  accept="image/*"
                                  className="hidden"
                                  onChange={(e) => {
                                    const file = e.target.files?.[0];
                                    if (file) uploadTestimonialImage(file, i, editData.slug);
                                  }}
                                />
                              </label>
                            </div>
                            <div className="flex-1 min-w-0 space-y-2">
                              <div className="flex flex-wrap items-center gap-2">
                                <input
                                  value={t.name}
                                  placeholder="Name"
                                  onChange={(e) => {
                                    const next = [...editData.testimonials];
                                    next[i] = { ...t, name: e.target.value };
                                    setEditData({ ...editData, testimonials: next });
                                  }}
                                  className="px-2 py-1.5 bg-background border border-border text-foreground text-xs w-32"
                                />
                                <input
                                  value={t.detail}
                                  placeholder="Detail (e.g. UK - Expedition 2025)"
                                  onChange={(e) => {
                                    const next = [...editData.testimonials];
                                    next[i] = { ...t, detail: e.target.value };
                                    setEditData({ ...editData, testimonials: next });
                                  }}
                                  className="px-2 py-1.5 bg-background border border-border text-foreground text-xs flex-1 min-w-[160px]"
                                />
                                <button
                                  onClick={() => setEditData({ ...editData, testimonials: editData.testimonials.filter((_: any, j: number) => j !== i) })}
                                  className="p-1.5 border border-border hover:border-destructive hover:text-destructive"
                                >
                                  <X className="w-3 h-3" />
                                </button>
                              </div>
                              <textarea
                                value={t.quote}
                                placeholder="Quote"
                                rows={2}
                                onChange={(e) => {
                                  const next = [...editData.testimonials];
                                  next[i] = { ...t, quote: e.target.value };
                                  setEditData({ ...editData, testimonials: next });
                                }}
                                className="w-full px-2 py-1.5 bg-background border border-border text-foreground text-xs resize-none"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                      <button
                        onClick={() => setEditData({ ...editData, testimonials: [...(editData.testimonials || []), { name: "", detail: "", quote: "", image_url: "" }] })}
                        className="flex items-center gap-2 font-heading text-[10px] tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors border border-dashed border-border px-4 py-2"
                      >
                        <Plus className="w-3 h-3" /> Add testimonial
                      </button>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-heading text-[10px] tracking-wider uppercase text-muted-foreground mb-3">
                      FAQ ({(editData.faqs || []).length})
                    </h4>
                    <div className="space-y-3">
                      {(editData.faqs || []).map((f: any, i: number) => (
                        <div key={i} className="border border-border/60 p-3 space-y-2">
                          <div className="flex items-center gap-2">
                            <input
                              value={f.question}
                              placeholder="Question"
                              onChange={(e) => {
                                const next = [...editData.faqs];
                                next[i] = { ...f, question: e.target.value };
                                setEditData({ ...editData, faqs: next });
                              }}
                              className="flex-1 px-2 py-1.5 bg-background border border-border text-foreground text-xs"
                            />
                            <button
                              onClick={() => setEditData({ ...editData, faqs: editData.faqs.filter((_: any, j: number) => j !== i) })}
                              className="p-1.5 border border-border hover:border-destructive hover:text-destructive"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                          <textarea
                            value={f.answer}
                            placeholder="Answer"
                            rows={2}
                            onChange={(e) => {
                              const next = [...editData.faqs];
                              next[i] = { ...f, answer: e.target.value };
                              setEditData({ ...editData, faqs: next });
                            }}
                            className="w-full px-2 py-1.5 bg-background border border-border text-foreground text-xs resize-none"
                          />
                        </div>
                      ))}
                      <button
                        onClick={() => setEditData({ ...editData, faqs: [...(editData.faqs || []), { question: "", answer: "" }] })}
                        className="flex items-center gap-2 font-heading text-[10px] tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors border border-dashed border-border px-4 py-2"
                      >
                        <Plus className="w-3 h-3" /> Add FAQ
                      </button>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <button onClick={saveEdit} className="flex items-center gap-2 font-heading text-xs tracking-wider uppercase px-6 py-3 bg-accent text-accent-foreground hover:bg-accent/90 transition-all">
                      <Save className="w-3.5 h-3.5" /> Save
                    </button>
                    <button onClick={cancelEdit} className="font-heading text-xs tracking-wider uppercase px-6 py-3 border border-border text-muted-foreground hover:text-foreground transition-colors">
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                /* View mode */
                <div className="flex flex-col sm:flex-row gap-4">
                  {/* Thumbnail */}
                  <div className="w-full sm:w-32 h-20 bg-secondary flex-shrink-0 overflow-hidden relative group">
                    {exp.hero_image_url ? (
                      <img src={exp.hero_image_url} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                        <span className="font-heading text-[9px] tracking-wider uppercase">No image</span>
                      </div>
                    )}
                    <label className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
                      <Upload className="w-4 h-4 text-foreground" />
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleImageUpload(exp.id, file);
                        }}
                      />
                    </label>
                    {exp.hero_image_url && (
                      <div className="absolute top-1 right-1 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            e.preventDefault();
                            setFocalPointTarget({ id: exp.id, url: exp.hero_image_url!, position: exp.hero_image_position || "50% 50%" });
                          }}
                          className="p-1 bg-background/80 border border-border"
                          title="Adjust framing"
                        >
                          <Crosshair className="w-3 h-3 text-foreground" />
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            e.preventDefault();
                            downloadImage(exp.hero_image_url!, `${exp.slug}-hero.jpg`).catch(() => toast.error("Download failed"));
                          }}
                          className="p-1 bg-background/80 border border-border"
                          title="Download"
                        >
                          <Download className="w-3 h-3 text-foreground" />
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-heading text-sm tracking-wider">{exp.name}</h3>
                        <p className="text-xs text-muted-foreground mt-1">
                          {exp.continent && <span className="text-accent">{exp.continent}</span>}{exp.continent && " · "}{exp.country} · {exp.location} · {exp.duration_days} days
                        </p>
                      </div>
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {exp.is_hidden && (
                          <span className="font-heading text-[10px] tracking-wider uppercase px-2 py-0.5 bg-destructive/10 text-destructive">
                            Hidden
                          </span>
                        )}
                        <span className={`font-heading text-[10px] tracking-wider uppercase px-2 py-0.5 ${
                          exp.status === "open" ? "bg-foreground/10 text-foreground" :
                          exp.status === "limited" ? "bg-accent/10 text-accent" :
                          "bg-muted text-muted-foreground"
                        }`}>
                          {exp.status}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground mt-2 line-clamp-1">{exp.short_description}</p>
                  </div>

                  {/* Actions */}
                  <div className="flex sm:flex-col gap-2 flex-shrink-0">
                    <button
                      onClick={() => startEdit(exp)}
                      className="p-2 border border-border hover:border-foreground transition-colors"
                      title="Edit"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => toggleExpeditionHidden(exp.id, exp.is_hidden)}
                      className="p-2 border border-border hover:border-foreground transition-colors"
                      title={exp.is_hidden ? "Show on site" : "Hide from site"}
                    >
                      {exp.is_hidden ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      onClick={() => deleteExpedition(exp.id)}
                      className="p-2 border border-border hover:border-destructive hover:text-destructive transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {focalPointTarget && (
        <FocalPointModal
          imageUrl={focalPointTarget.url}
          position={focalPointTarget.position}
          onSave={saveHeroImagePosition}
          onClose={() => setFocalPointTarget(null)}
        />
      )}
    </div>
  );
};

export default Admin;
