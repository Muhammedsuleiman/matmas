import { Package } from 'lucide-react';

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
}

export function EmptyState({ title = 'Nothing here yet', description = 'Content will appear here once available.', icon }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-16 h-16 rounded-2xl bg-warm-100 flex items-center justify-center mb-4">
        {icon || <Package size={28} className="text-bark-400" />}
      </div>
      <h3 className="text-lg font-semibold text-bark-700 mb-2 font-heading">{title}</h3>
      <p className="text-bark-500 max-w-sm">{description}</p>
    </div>
  );
}
