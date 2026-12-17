import { useId, useState } from 'react'
import { ArrowDown, ArrowUp, ChevronDown, Plus, Trash2, X } from 'lucide-react'

export function Field({ label, hint, multiline, group, children, ...props }) {
  const id = useId()
  const attributes = { id, className: 'field', 'aria-describedby': hint ? id + '-hint' : undefined, ...props }
  return (
    <div className={group}>
      <label className="mb-1.5 block text-sm font-semibold text-slate-800" htmlFor={id}>{label}</label>
      {children ? <select {...attributes}>{children}</select> : multiline ? <textarea rows={4} {...attributes} /> : <input {...attributes} />}
      {hint && <p id={id + '-hint'} className="mt-1 text-xs text-slate-500">{hint}</p>}
    </div>
  )
}

export function Entries({ items, label, empty, add, setItems, getTitle, children, t }) {
  const [open, setOpen] = useState(null)
  function move(index, offset) {
    const next = [...items]
    const [item] = next.splice(index, 1)
    next.splice(index + offset, 0, item)
    setItems(next)
  }
  return (
    <div className="space-y-3">
      {items.length === 0 && <p className="rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-600">{empty}</p>}
      {items.map((item, index) => {
        const expanded = open === item.id
        return (
          <section key={item.id} className="rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center gap-1 p-3 sm:p-4">
              <button type="button" aria-expanded={expanded} onClick={() => setOpen(expanded ? null : item.id)} className="mr-auto flex min-w-0 items-center gap-2 text-left text-sm font-bold text-pine-900">
                <ChevronDown size={16} className={expanded ? 'rotate-180' : ''} /><span>{getTitle(item)}</span>
              </button>
              <button type="button" className="editor-icon" disabled={index === 0} aria-label={t('Monter', 'Move up')} onClick={() => move(index, -1)}><ArrowUp size={16} /></button>
              <button type="button" className="editor-icon" disabled={index === items.length - 1} aria-label={t('Descendre', 'Move down')} onClick={() => move(index, 1)}><ArrowDown size={16} /></button>
              <button type="button" className="editor-icon text-red-700" aria-label={t('Supprimer', 'Remove')} onClick={() => setItems(items.filter(row => row.id !== item.id))}><Trash2 size={16} /></button>
            </div>
            {expanded && (
              <div className="space-y-4 border-t border-slate-100 p-4">
                {children(item, (patch) => setItems(items.map(row => row.id === item.id ? { ...row, ...patch } : row)))}
                <button type="button" className="btn-ghost px-3 py-2" onClick={() => setOpen(null)}>{t('Terminé', 'Done')}</button>
              </div>
            )}
          </section>
        )
      })}
      <button type="button" className="btn-ghost" onClick={() => { const item = add(); setItems([...items, item]); setOpen(item.id) }}><Plus size={16} />{label}</button>
    </div>
  )
}

export function Tags({ label, placeholder, items, onChange, suggestions = [], t }) {
  const [input, setInput] = useState('')
  const add = (value) => {
    if (value.trim()) onChange([...new Set([...items, value.trim()])])
    setInput('')
  }
  return (
    <div className="space-y-3">
      <div className="flex items-end gap-2 [&>div]:flex-1">
        <Field label={label} value={input} placeholder={placeholder} onChange={event => setInput(event.target.value)}
          onKeyDown={event => { if (event.key === 'Enter') { event.preventDefault(); add(input) } }} />
        <button type="button" className="btn-ghost px-3" onClick={() => add(input)}><Plus size={16} />{t('Ajouter', 'Add')}</button>
      </div>
      <div className="flex flex-wrap gap-2">
        {items.map(item => (
          <span key={item} className="chip">
            {item}
            <button type="button" aria-label={t('Retirer ', 'Remove ') + item} onClick={() => onChange(items.filter(tag => tag !== item))}><X size={13} /></button>
          </span>
        ))}
      </div>
      {suggestions.some(item => !items.includes(item)) && (
        <div>
          <div className="mb-2 text-xs font-semibold text-slate-600">{t('Suggestions', 'Suggestions')}</div>
          <div className="flex flex-wrap gap-2">
            {suggestions.filter(item => !items.includes(item)).map(item => <button type="button" key={item} className="chip hover:bg-pine-100" onClick={() => add(item)}>+ {item}</button>)}
          </div>
        </div>
      )}
    </div>
  )
}

