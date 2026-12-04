"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2 } from "lucide-react";
import { prepareImage } from "@/lib/image-compress";

interface Props {
  onUploaded: (urls: string[]) => void;
  multiple?: boolean;
  label?: string;
}

async function uploadOne(file: File): Promise<string> {
  const prepared = await prepareImage(file);
  const body = new FormData();
  body.append("file", prepared);

  const res = await fetch("/api/admin/upload", { method: "POST", body });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Could not upload ${file.name}`);
  return data.url as string;
}

export function ImageUpload({
  onUploaded,
  multiple = false,
  label = "Upload image",
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    e.target.value = ""; // allow picking the same file again
    if (files.length === 0) return;

    setBusy(true);
    setError(null);

    // Sequential so gallery order matches the order files were picked
    const urls: string[] = [];
    let firstError: string | null = null;
    for (const file of files) {
      try {
        urls.push(await uploadOne(file));
      } catch (err) {
        firstError ??= err instanceof Error ? err.message : "Upload failed";
      }
    }

    if (urls.length > 0) onUploaded(urls);
    setError(firstError);
    setBusy(false);
  };

  return (
    <div className="shrink-0">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        multiple={multiple}
        onChange={onChange}
        className="hidden"
      />
      <button
        type="button"
        disabled={busy}
        onClick={() => inputRef.current?.click()}
        className="inline-flex items-center gap-2 px-3 py-2.5 bg-[#0d0d0d] border border-[#333333] hover:border-[#c9a84c] text-[#c9a84c] rounded-lg text-xs font-semibold transition disabled:opacity-50"
      >
        {busy ? (
          <Loader2 size={14} className="animate-spin" />
        ) : (
          <ImagePlus size={14} />
        )}
        {busy ? "Uploading..." : label}
      </button>
      {error && (
        <p role="alert" className="text-[10px] text-red-400 mt-1 max-w-[220px]">
          {error}
        </p>
      )}
    </div>
  );
}
