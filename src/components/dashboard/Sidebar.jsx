import { LayoutDashboard, ListTodo, Settings } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Separator } from '@/components/ui/separator'

const navItems = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'plans', label: 'Plans', icon: ListTodo },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export function Sidebar({ activeId, onNavigate, className }) {
  return (
    <aside
      className={cn(
        'flex w-56 flex-col border-r border-border bg-card',
        className
      )}
    >
      <div className="flex h-14 items-center gap-2 border-b border-border px-4">
        <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <ListTodo className="size-4" />
        </div>
        <span className="font-semibold text-foreground">Planify</span>
      </div>
      <nav className="flex flex-1 flex-col gap-0.5 p-2">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = activeId === item.id
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={cn(
                'flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <Icon className="size-4 shrink-0" />
              {item.label}
            </button>
          )
        })}
      </nav>
      <Separator />
      <div className="p-3 text-xs text-muted-foreground">
        Dashboard · Planify v1
      </div>
    </aside>
  )
}
