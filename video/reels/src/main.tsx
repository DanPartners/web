import { createRoot } from 'react-dom/client'
import { REELS, type ReelId } from './data'
import { Reel, type Solo } from './Reel'
import './reel.css'

// ?reel=stall|takeaway|cafe|restaurant picks the Reel. ?solo=phone|dash shows
// one stage for the whole run (for rehearsal). ?guide draws Instagram's overlays.
const q = new URLSearchParams(location.search)
const id = (q.get('reel') ?? 'stall') as ReelId
const solo = (q.get('solo') as Solo) ?? null

if (!REELS[id]) throw new Error(`No Reel called ${id}`)
createRoot(document.getElementById('root')!).render(<Reel id={id} solo={solo === 'phone' || solo === 'dash' ? solo : null} guide={q.has('guide')} />)
