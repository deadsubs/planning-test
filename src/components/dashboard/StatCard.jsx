import { Card, CardContent } from '@/components/ui/card'
import { cn } from '@/lib/utils'

export function StatCard({ title, value, subtitle, icon: Icon, trend, className }) {
  return (
    <Card className={className}>
      <CardContent className="flex flex-row items-start justify-between p-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums text-foreground">
            {value}
          </p>
          {subtitle && (
            <p className="mt-0.5 text-xs text-muted-foreground">{subtitle}</p>
          )}
          {trend != null && (
            <p
              className={cn(
                'mt-1 text-xs font-medium',
                trend > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-muted-foreground'
              )}
            >
              {trend > 0 ? '+' : ''}{trend} from last week
            </p>
          )}
        </div>
        {Icon && (
          <div className="rounded-lg bg-muted p-2">
            <Icon className="size-5 text-muted-foreground" />
          </div>
        )}
      </CardContent>
    </Card>
  )
}
