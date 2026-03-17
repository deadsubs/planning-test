import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Sidebar } from '@/components/dashboard/Sidebar'
import { StatCard } from '@/components/dashboard/StatCard'
import {
  ListTodo,
  CheckCircle2,
  Circle,
  Calendar,
  Plus,
  X,
  Flag,
  Folder,
} from 'lucide-react'

const PRIORITY_LABELS = { high: 'High', medium: 'Medium', low: 'Low' }
const PRIORITY_VARIANT = { high: 'destructive', medium: 'secondary', low: 'outline' }
const CATEGORIES = ['Work', 'Personal', 'Learning', 'Other']

const defaultPlans = [
  { id: 1, text: 'Review project brief', done: false, priority: 'high', category: 'Work', dueDate: '2025-03-18' },
  { id: 2, text: 'Draft timeline', done: false, priority: 'medium', category: 'Work', dueDate: '2025-03-20' },
  { id: 3, text: 'Schedule kickoff', done: true, priority: 'medium', category: 'Work', dueDate: null },
  { id: 4, text: 'Read design system docs', done: false, priority: 'low', category: 'Learning', dueDate: null },
  { id: 5, text: 'Grocery run', done: false, priority: 'low', category: 'Personal', dueDate: '2025-03-17' },
]

function formatDueDate(iso) {
  if (!iso) return null
  const d = new Date(iso)
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  d.setHours(0, 0, 0, 0)
  const diff = Math.ceil((d - today) / (1000 * 60 * 60 * 24))
  if (diff === 0) return 'Today'
  if (diff === 1) return 'Tomorrow'
  if (diff === -1) return 'Yesterday'
  if (diff > 0 && diff <= 7) return `In ${diff} days`
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

function App() {
  const [activeNav, setActiveNav] = useState('overview')
  const [plans, setPlans] = useState(defaultPlans)
  const [input, setInput] = useState('')
  const [newCategory, setNewCategory] = useState('Work')
  const [newPriority, setNewPriority] = useState('medium')
  const [filterTab, setFilterTab] = useState('all')

  const addPlan = (e) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed) return
    setPlans((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: trimmed,
        done: false,
        priority: newPriority,
        category: newCategory,
        dueDate: null,
      },
    ])
    setInput('')
  }

  const togglePlan = (id) => {
    setPlans((prev) =>
      prev.map((p) => (p.id === id ? { ...p, done: !p.done } : p))
    )
  }

  const removePlan = (id) => {
    setPlans((prev) => prev.filter((p) => p.id !== id))
  }

  const total = plans.length
  const completed = plans.filter((p) => p.done).length
  const pending = total - completed

  const filteredPlans =
    filterTab === 'completed'
      ? plans.filter((p) => p.done)
      : filterTab === 'active'
        ? plans.filter((p) => !p.done)
        : plans

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar activeId={activeNav} onNavigate={setActiveNav} />

      <main className="flex-1 overflow-auto">
        <div className="border-b border-border bg-card/50 px-8 py-6">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            {activeNav === 'overview' ? 'Overview' : activeNav === 'plans' ? 'Plans' : 'Settings'}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {activeNav === 'overview' && 'Your planning dashboard at a glance'}
            {activeNav === 'plans' && 'Manage and track your plans'}
            {activeNav === 'settings' && 'Configure your preferences'}
          </p>
        </div>

        <div className="p-8">
          {activeNav === 'overview' && (
            <>
              <section className="mb-8">
                <h2 className="mb-4 text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  Summary
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  <StatCard
                    title="Total plans"
                    value={total}
                    subtitle="All time"
                    icon={ListTodo}
                  />
                  <StatCard
                    title="Completed"
                    value={completed}
                    subtitle={`${total ? Math.round((completed / total) * 100) : 0}% done`}
                    icon={CheckCircle2}
                  />
                  <StatCard
                    title="Pending"
                    value={pending}
                    subtitle="To do"
                    icon={Circle}
                  />
                  <StatCard
                    title="Due soon"
                    value={plans.filter((p) => p.dueDate && !p.done).length}
                    subtitle="With a due date"
                    icon={Calendar}
                  />
                </div>
              </section>

              <section>
                <h2 className="mb-4 text-sm font-medium text-muted-foreground uppercase tracking-wider">
                  Recent activity
                </h2>
                <Card>
                  <CardContent className="p-0">
                    <ul className="divide-y divide-border">
                      {plans.slice(0, 5).map((plan) => (
                        <li
                          key={plan.id}
                          className="flex items-center gap-4 px-4 py-3"
                        >
                          <Checkbox
                            checked={plan.done}
                            onCheckedChange={() => togglePlan(plan.id)}
                            aria-label={plan.text}
                          />
                          <span
                            className={
                              plan.done
                                ? 'flex-1 text-sm text-muted-foreground line-through'
                                : 'flex-1 text-sm text-foreground'
                            }
                          >
                            {plan.text}
                          </span>
                          <Badge variant={PRIORITY_VARIANT[plan.priority] || 'secondary'}>
                            {PRIORITY_LABELS[plan.priority] || plan.priority}
                          </Badge>
                          {plan.dueDate && (
                            <span className="text-xs text-muted-foreground">
                              {formatDueDate(plan.dueDate)}
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </section>
            </>
          )}

          {activeNav === 'plans' && (
            <>
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-base">Add plan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <form onSubmit={addPlan} className="flex flex-wrap items-end gap-3">
                    <div className="flex min-w-0 flex-1 basis-64 flex-col gap-1">
                      <label htmlFor="new-plan" className="text-xs font-medium text-muted-foreground">
                        What to do
                      </label>
                      <Input
                        id="new-plan"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="e.g. Ship feature by Friday"
                        aria-label="New plan"
                      />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-muted-foreground">Category</span>
                      <select
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm"
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-xs font-medium text-muted-foreground">Priority</span>
                      <select
                        value={newPriority}
                        onChange={(e) => setNewPriority(e.target.value)}
                        className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm"
                      >
                        {Object.entries(PRIORITY_LABELS).map(([k, v]) => (
                          <option key={k} value={k}>{v}</option>
                        ))}
                      </select>
                    </div>
                    <Button type="submit">
                      <Plus className="size-4" />
                      Add
                    </Button>
                  </form>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-4">
                  <CardTitle className="text-base">All plans</CardTitle>
                  <Tabs value={filterTab} onValueChange={setFilterTab}>
                    <TabsList className="h-8">
                      <TabsTrigger value="all">All</TabsTrigger>
                      <TabsTrigger value="active">Active</TabsTrigger>
                      <TabsTrigger value="completed">Completed</TabsTrigger>
                    </TabsList>
                  </Tabs>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {filteredPlans.map((plan) => (
                      <li key={plan.id}>
                        <Card
                          className={
                            plan.done ? 'opacity-90' : ''
                          }
                        >
                          <CardContent className="flex flex-row flex-wrap items-center gap-3 py-3">
                            <Checkbox
                              checked={plan.done}
                              onCheckedChange={() => togglePlan(plan.id)}
                              aria-label={
                                plan.done
                                  ? `Mark "${plan.text}" as incomplete`
                                  : `Mark "${plan.text}" as complete`
                              }
                            />
                            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
                              <span
                                className={
                                  plan.done
                                    ? 'text-sm text-muted-foreground line-through'
                                    : 'text-sm font-medium text-foreground'
                                }
                              >
                                {plan.text}
                              </span>
                              <div className="flex flex-wrap items-center gap-1.5">
                                <Badge variant={PRIORITY_VARIANT[plan.priority] || 'secondary'} className="gap-0.5">
                                  <Flag className="size-3" />
                                  {PRIORITY_LABELS[plan.priority] || plan.priority}
                                </Badge>
                                {plan.category && (
                                  <Badge variant="outline" className="gap-0.5">
                                    <Folder className="size-3" />
                                    {plan.category}
                                  </Badge>
                                )}
                                {plan.dueDate && (
                                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Calendar className="size-3" />
                                    {formatDueDate(plan.dueDate)}
                                  </span>
                                )}
                              </div>
                            </div>
                            <Button
                              type="button"
                              variant="ghost"
                              size="icon"
                              onClick={() => removePlan(plan.id)}
                              className="size-8 shrink-0 text-muted-foreground hover:text-destructive"
                              aria-label={`Remove "${plan.text}"`}
                            >
                              <X className="size-4" />
                            </Button>
                          </CardContent>
                        </Card>
                      </li>
                    ))}
                  </ul>
                  {filteredPlans.length === 0 && (
                    <p className="py-8 text-center text-sm text-muted-foreground">
                      {filterTab === 'all'
                        ? 'No plans yet. Add one above.'
                        : `No ${filterTab} plans.`}
                    </p>
                  )}
                </CardContent>
              </Card>
            </>
          )}

          {activeNav === 'settings' && (
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Settings</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                Dashboard settings and preferences can be configured here.
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  )
}

export default App
