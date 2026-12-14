interface UiShellProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  /** Right-aligned controls rendered inside the fake browser titlebar */
  toolbar?: React.ReactNode;
}

/**
 * Fake application window chrome used by every Minchi Business UI illustration,
 * so all product mockups read as parts of one app.
 */
export default function UiShell({ title = 'Minchi Business', children, className = '', toolbar }: UiShellProps) {
  return (
    <div className={`ui-shell text-left h-full ${className}`}>
      <div className="ui-titlebar">
        <span className="ui-dot" />
        <span className="ui-dot" />
        <span className="ui-dot" />
        <span className="ml-3 truncate text-[11px] font-medium text-navy-400">{title}</span>
        {toolbar && <div className="ml-auto flex items-center gap-2">{toolbar}</div>}
      </div>
      <div className="flex">
        {/* Consistent Minchi sidebar */}
        <div className="hidden w-36 shrink-0 flex-col gap-1 border-r border-navy-100 bg-navy-50/60 p-3 sm:flex">
          <div className="mb-2 flex items-center gap-1.5 px-2">
            <span className="h-4 w-4 rounded gradient-brand" aria-hidden />
            <span className="text-[11px] font-bold tracking-tight text-navy-800">Minchi</span>
          </div>
          {['Home', 'Records', 'Match', 'Accounts', 'Reports', 'Docs'].map((item, i) => (
            <div
              key={item}
              className={`flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[11px] font-medium ${
                i === 0 ? 'bg-navy-800 text-white' : 'text-navy-400'
              }`}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${i === 0 ? 'bg-brand-orange' : 'bg-navy-200'}`} aria-hidden />
              {item}
            </div>
          ))}
        </div>
        <div className="min-w-0 flex-1">{children}</div>
      </div>
    </div>
  );
}
