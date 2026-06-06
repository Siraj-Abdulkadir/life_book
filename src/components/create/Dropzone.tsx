import { useCallback, useRef, useState } from "react"
import { ArrowUpTrayIcon, XMarkIcon, PhotoIcon, FilmIcon } from "@heroicons/react/24/outline"
import { cn } from "@/lib/cn"

export interface DropzoneFile {
  id: string
  name: string
  url: string
  type: "image" | "video"
}

interface DropzoneProps {
  files: DropzoneFile[]
  onChange: (files: DropzoneFile[]) => void
}

export function Dropzone({ files, onChange }: DropzoneProps) {
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const addFiles = useCallback(
    (fileList: FileList | null) => {
      if (!fileList) return
      const next: DropzoneFile[] = Array.from(fileList).map((file) => ({
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        name: file.name,
        url: URL.createObjectURL(file),
        type: file.type.startsWith("video") ? "video" : "image",
      }))
      onChange([...files, ...next])
    },
    [files, onChange],
  )

  const remove = (id: string) => onChange(files.filter((f) => f.id !== id))

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setDragging(true)
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault()
          setDragging(false)
          addFiles(e.dataTransfer.files)
        }}
        onClick={() => inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && inputRef.current?.click()}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed px-6 py-10 text-center transition",
          dragging
            ? "border-gold bg-gold/10"
            : "border-teal bg-teal/10 hover:border-gold/60 hover:bg-teal/20",
        )}
      >
        <span className="grid h-14 w-14 place-items-center rounded-full bg-teal/40 ring-1 ring-gold/30">
          <ArrowUpTrayIcon className="h-6 w-6 text-gold" />
        </span>
        <div>
          <p className="font-medium text-alabaster">Drop your photos or short clips here</p>
          <p className="mt-1 text-sm text-alabaster-muted">or click to choose from your device</p>
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*,video/*"
          multiple
          className="hidden"
          onChange={(e) => addFiles(e.target.files)}
        />
      </div>

      {files.length > 0 && (
        <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
          {files.map((file) => (
            <li
              key={file.id}
              className="group relative aspect-square overflow-hidden rounded-xl bg-teal/30 ring-1 ring-teal/40"
            >
              {file.type === "image" ? (
                <img src={file.url || "/placeholder.svg"} alt={file.name} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-alabaster-muted">
                  <FilmIcon className="h-8 w-8" />
                  <span className="line-clamp-1 px-2 text-xs">{file.name}</span>
                </div>
              )}
              <button
                type="button"
                onClick={() => remove(file.id)}
                aria-label={`Remove ${file.name}`}
                className="absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-midnight/80 text-alabaster opacity-0 transition hover:bg-red-500/80 group-hover:opacity-100"
              >
                <XMarkIcon className="h-4 w-4" />
              </button>
              <span className="absolute bottom-1.5 left-1.5 grid h-6 w-6 place-items-center rounded-md bg-midnight/70">
                {file.type === "image" ? (
                  <PhotoIcon className="h-3.5 w-3.5 text-alabaster" />
                ) : (
                  <FilmIcon className="h-3.5 w-3.5 text-alabaster" />
                )}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
