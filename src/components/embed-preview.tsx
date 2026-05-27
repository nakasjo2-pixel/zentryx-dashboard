"use client";

interface EmbedData {
  title?: string;
  description?: string;
  color?: string;
  footer?: string;
  thumbnail?: string;
  image?: string;
  author?: string;
  fields?: Array<{ name: string; value: string; inline?: boolean }>;
}

interface EmbedPreviewProps {
  data: EmbedData;
}

export function EmbedPreview({ data }: EmbedPreviewProps) {
  const hexColor = data.color || "#8b5cf6";

  return (
    <div className="rounded-xl border border-slate-700 bg-slate-900/50 p-6">
      <div className="mb-4">
        <h3 className="text-sm font-semibold text-slate-400 uppercase mb-2">
          Élő előnézet
        </h3>
      </div>

      <div className="flex gap-3">
        {/* Discord-style embed */}
        <div
          className="w-1 rounded-full flex-shrink-0"
          style={{ backgroundColor: hexColor }}
        />

        <div className="flex-1 space-y-2">
          {/* Author */}
          {data.author && (
            <div className="flex items-center gap-2 text-sm">
              <span className="font-semibold text-white">{data.author}</span>
            </div>
          )}

          {/* Title */}
          {data.title && (
            <div className="font-semibold text-white text-lg">{data.title}</div>
          )}

          {/* Description */}
          {data.description && (
            <div className="text-sm text-slate-300 whitespace-pre-wrap">
              {data.description}
            </div>
          )}

          {/* Fields */}
          {data.fields && data.fields.length > 0 && (
            <div className={`grid gap-3 ${data.fields.some(f => f.inline) ? 'grid-cols-2' : 'grid-cols-1'}`}>
              {data.fields.map((field, i) => (
                <div key={i} className={field.inline ? '' : 'col-span-full'}>
                  <div className="font-semibold text-white text-sm mb-1">
                    {field.name}
                  </div>
                  <div className="text-sm text-slate-300 whitespace-pre-wrap">
                    {field.value}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Image */}
          {data.image && (
            <div className="mt-3">
              <img
                src={data.image}
                alt="Embed"
                className="rounded max-w-md"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          )}

          {/* Thumbnail (shown on right side in real Discord) */}
          {data.thumbnail && !data.image && (
            <div className="mt-2">
              <img
                src={data.thumbnail}
                alt="Thumbnail"
                className="rounded w-20 h-20 object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
          )}

          {/* Footer */}
          {data.footer && (
            <div className="text-xs text-slate-400 mt-2">{data.footer}</div>
          )}
        </div>
      </div>
    </div>
  );
}
