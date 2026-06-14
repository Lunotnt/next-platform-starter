'use client';

import { useState, useRef, useCallback } from 'react';

// ─── Element definitions ──────────────────────────────────────────────────────
const ELEMENT_TYPES = [
    { type: 'heading', label: 'Überschrift', icon: 'H1', defaultProps: { text: 'Meine Überschrift', level: 'h1', color: '#ffffff', fontSize: '2rem', align: 'left', fontWeight: 'bold' } },
    { type: 'paragraph', label: 'Absatz', icon: 'P', defaultProps: { text: 'Ihr Text hier...', color: '#e2e8f0', fontSize: '1rem', align: 'left', fontWeight: 'normal' } },
    { type: 'button', label: 'Button', icon: 'BTN', defaultProps: { text: 'Klick mich', bgColor: '#2bdcd2', color: '#171717', fontSize: '1rem', borderRadius: '6px', paddingX: '24px', paddingY: '12px', href: '#' } },
    { type: 'image', label: 'Bild', icon: 'IMG', defaultProps: { src: 'https://placehold.co/600x300/1e3a5f/2bdcd2?text=Bild', alt: 'Bild', width: '100%', borderRadius: '8px' } },
    { type: 'divider', label: 'Trennlinie', icon: '—', defaultProps: { color: '#2bdcd2', thickness: '2px', margin: '16px' } },
    { type: 'card', label: 'Karte', icon: '▭', defaultProps: { title: 'Kartentitel', text: 'Karteninhalt hier...', bgColor: '#1e3a5f', borderColor: '#2bdcd2', borderRadius: '12px', padding: '24px', titleColor: '#2bdcd2', textColor: '#e2e8f0' } },
    { type: 'columns', label: '2 Spalten', icon: '⊞', defaultProps: { col1: 'Spalte 1 Inhalt', col2: 'Spalte 2 Inhalt', gap: '16px', col1Color: '#e2e8f0', col2Color: '#e2e8f0' } },
    { type: 'hero', label: 'Hero-Bereich', icon: '★', defaultProps: { title: 'Willkommen!', subtitle: 'Erstellen Sie Ihre Website mit unserem Builder.', bgColor: '#0f2744', titleColor: '#2bdcd2', subtitleColor: '#e2e8f0', padding: '64px', align: 'center' } },
    { type: 'navbar', label: 'Navigation', icon: '≡', defaultProps: { brand: 'MeineSite', links: 'Start, Über uns, Kontakt', bgColor: '#0f2744', textColor: '#2bdcd2', padding: '16px' } },
    { type: 'footer', label: 'Footer', icon: '▬', defaultProps: { text: '© 2026 Meine Website. Alle Rechte vorbehalten.', bgColor: '#0a1628', textColor: '#94a3b8', padding: '24px', align: 'center' } },
];

// ─── Render a single element ──────────────────────────────────────────────────
function renderElement(el, selected, onClick, onDelete) {
    const baseStyle = {
        position: 'relative',
        cursor: 'pointer',
        outline: selected ? '2px solid #2bdcd2' : '2px solid transparent',
        outlineOffset: '2px',
        borderRadius: '4px',
        transition: 'outline 0.15s',
        marginBottom: '4px',
    };

    let content = null;

    switch (el.type) {
        case 'heading': {
            const Tag = el.props.level || 'h1';
            content = (
                <Tag style={{ color: el.props.color, fontSize: el.props.fontSize, textAlign: el.props.align, fontWeight: el.props.fontWeight, margin: 0 }}>
                    {el.props.text}
                </Tag>
            );
            break;
        }
        case 'paragraph':
            content = (
                <p style={{ color: el.props.color, fontSize: el.props.fontSize, textAlign: el.props.align, fontWeight: el.props.fontWeight, margin: 0, lineHeight: 1.7 }}>
                    {el.props.text}
                </p>
            );
            break;
        case 'button':
            content = (
                <div style={{ textAlign: 'left' }}>
                    <a href={el.props.href} style={{ display: 'inline-block', background: el.props.bgColor, color: el.props.color, fontSize: el.props.fontSize, borderRadius: el.props.borderRadius, padding: `${el.props.paddingY} ${el.props.paddingX}`, textDecoration: 'none', fontWeight: 'bold', cursor: 'pointer' }}>
                        {el.props.text}
                    </a>
                </div>
            );
            break;
        case 'image':
            content = (
                <img src={el.props.src} alt={el.props.alt} style={{ width: el.props.width, borderRadius: el.props.borderRadius, display: 'block' }} />
            );
            break;
        case 'divider':
            content = (
                <hr style={{ border: 'none', borderTop: `${el.props.thickness} solid ${el.props.color}`, margin: `${el.props.margin} 0` }} />
            );
            break;
        case 'card':
            content = (
                <div style={{ background: el.props.bgColor, border: `1px solid ${el.props.borderColor}`, borderRadius: el.props.borderRadius, padding: el.props.padding }}>
                    <h3 style={{ color: el.props.titleColor, margin: '0 0 8px 0' }}>{el.props.title}</h3>
                    <p style={{ color: el.props.textColor, margin: 0 }}>{el.props.text}</p>
                </div>
            );
            break;
        case 'columns':
            content = (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: el.props.gap }}>
                    <div style={{ background: '#1e3a5f', borderRadius: '8px', padding: '16px', color: el.props.col1Color }}>{el.props.col1}</div>
                    <div style={{ background: '#1e3a5f', borderRadius: '8px', padding: '16px', color: el.props.col2Color }}>{el.props.col2}</div>
                </div>
            );
            break;
        case 'hero':
            content = (
                <div style={{ background: el.props.bgColor, padding: el.props.padding, textAlign: el.props.align, borderRadius: '8px' }}>
                    <h1 style={{ color: el.props.titleColor, margin: '0 0 12px 0', fontSize: '2.5rem' }}>{el.props.title}</h1>
                    <p style={{ color: el.props.subtitleColor, margin: 0, fontSize: '1.1rem' }}>{el.props.subtitle}</p>
                </div>
            );
            break;
        case 'navbar':
            content = (
                <nav style={{ background: el.props.bgColor, padding: el.props.padding, display: 'flex', alignItems: 'center', gap: '24px', borderRadius: '8px' }}>
                    <span style={{ color: el.props.textColor, fontWeight: 'bold', fontSize: '1.2rem' }}>{el.props.brand}</span>
                    {el.props.links.split(',').map((link, i) => (
                        <a key={i} href="#" style={{ color: el.props.textColor, textDecoration: 'none', fontSize: '0.9rem' }}>{link.trim()}</a>
                    ))}
                </nav>
            );
            break;
        case 'footer':
            content = (
                <footer style={{ background: el.props.bgColor, padding: el.props.padding, textAlign: el.props.align, borderRadius: '8px' }}>
                    <p style={{ color: el.props.textColor, margin: 0, fontSize: '0.875rem' }}>{el.props.text}</p>
                </footer>
            );
            break;
        default:
            content = <div>Unbekanntes Element</div>;
    }

    return (
        <div key={el.id} style={baseStyle} onClick={(e) => { e.stopPropagation(); onClick(el.id); }}>
            {content}
            {selected && (
                <button
                    onClick={(e) => { e.stopPropagation(); onDelete(el.id); }}
                    style={{ position: 'absolute', top: '-10px', right: '-10px', background: '#ef4444', color: '#fff', border: 'none', borderRadius: '50%', width: '22px', height: '22px', cursor: 'pointer', fontSize: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10, lineHeight: 1 }}
                    title="Löschen"
                >✕</button>
            )}
        </div>
    );
}

// ─── Property editor ──────────────────────────────────────────────────────────
function PropEditor({ element, onChange }) {
    if (!element) return (
        <div style={{ color: '#94a3b8', fontSize: '0.875rem', textAlign: 'center', padding: '32px 16px' }}>
            <div style={{ fontSize: '2rem', marginBottom: '8px' }}>👆</div>
            Klicken Sie auf ein Element im Canvas, um es zu bearbeiten.
        </div>
    );

    const props = element.props;
    const update = (key, value) => onChange({ ...props, [key]: value });

    const field = (label, key, type = 'text', options = null) => (
        <div key={key} style={{ marginBottom: '12px' }}>
            <label style={{ display: 'block', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</label>
            {type === 'select' ? (
                <select value={props[key] || ''} onChange={e => update(key, e.target.value)} style={inputStyle}>
                    {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
            ) : type === 'color' ? (
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <input type="color" value={props[key] || '#ffffff'} onChange={e => update(key, e.target.value)} style={{ width: '36px', height: '36px', border: 'none', borderRadius: '6px', cursor: 'pointer', background: 'none' }} />
                    <input type="text" value={props[key] || ''} onChange={e => update(key, e.target.value)} style={{ ...inputStyle, flex: 1 }} />
                </div>
            ) : type === 'textarea' ? (
                <textarea value={props[key] || ''} onChange={e => update(key, e.target.value)} rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
            ) : (
                <input type={type} value={props[key] || ''} onChange={e => update(key, e.target.value)} style={inputStyle} />
            )}
        </div>
    );

    const fields = {
        heading: [
            field('Text', 'text', 'textarea'),
            field('Ebene', 'level', 'select', [{ value: 'h1', label: 'H1' }, { value: 'h2', label: 'H2' }, { value: 'h3', label: 'H3' }]),
            field('Farbe', 'color', 'color'),
            field('Schriftgröße', 'fontSize'),
            field('Ausrichtung', 'align', 'select', [{ value: 'left', label: 'Links' }, { value: 'center', label: 'Mitte' }, { value: 'right', label: 'Rechts' }]),
            field('Schriftstärke', 'fontWeight', 'select', [{ value: 'normal', label: 'Normal' }, { value: 'bold', label: 'Fett' }]),
        ],
        paragraph: [
            field('Text', 'text', 'textarea'),
            field('Farbe', 'color', 'color'),
            field('Schriftgröße', 'fontSize'),
            field('Ausrichtung', 'align', 'select', [{ value: 'left', label: 'Links' }, { value: 'center', label: 'Mitte' }, { value: 'right', label: 'Rechts' }]),
        ],
        button: [
            field('Beschriftung', 'text'),
            field('Link (href)', 'href'),
            field('Hintergrundfarbe', 'bgColor', 'color'),
            field('Textfarbe', 'color', 'color'),
            field('Schriftgröße', 'fontSize'),
            field('Eckenradius', 'borderRadius'),
            field('Innenabstand X', 'paddingX'),
            field('Innenabstand Y', 'paddingY'),
        ],
        image: [
            field('Bild-URL', 'src'),
            field('Alt-Text', 'alt'),
            field('Breite', 'width'),
            field('Eckenradius', 'borderRadius'),
        ],
        divider: [
            field('Farbe', 'color', 'color'),
            field('Dicke', 'thickness'),
            field('Abstand', 'margin'),
        ],
        card: [
            field('Titel', 'title'),
            field('Text', 'text', 'textarea'),
            field('Hintergrundfarbe', 'bgColor', 'color'),
            field('Rahmenfarbe', 'borderColor', 'color'),
            field('Eckenradius', 'borderRadius'),
            field('Innenabstand', 'padding'),
            field('Titelfarbe', 'titleColor', 'color'),
            field('Textfarbe', 'textColor', 'color'),
        ],
        columns: [
            field('Spalte 1 Text', 'col1', 'textarea'),
            field('Spalte 2 Text', 'col2', 'textarea'),
            field('Abstand', 'gap'),
            field('Spalte 1 Farbe', 'col1Color', 'color'),
            field('Spalte 2 Farbe', 'col2Color', 'color'),
        ],
        hero: [
            field('Titel', 'title'),
            field('Untertitel', 'subtitle', 'textarea'),
            field('Hintergrundfarbe', 'bgColor', 'color'),
            field('Titelfarbe', 'titleColor', 'color'),
            field('Untertitelfarbe', 'subtitleColor', 'color'),
            field('Innenabstand', 'padding'),
            field('Ausrichtung', 'align', 'select', [{ value: 'left', label: 'Links' }, { value: 'center', label: 'Mitte' }, { value: 'right', label: 'Rechts' }]),
        ],
        navbar: [
            field('Markenname', 'brand'),
            field('Links (kommagetrennt)', 'links'),
            field('Hintergrundfarbe', 'bgColor', 'color'),
            field('Textfarbe', 'textColor', 'color'),
            field('Innenabstand', 'padding'),
        ],
        footer: [
            field('Text', 'text', 'textarea'),
            field('Hintergrundfarbe', 'bgColor', 'color'),
            field('Textfarbe', 'textColor', 'color'),
            field('Innenabstand', 'padding'),
            field('Ausrichtung', 'align', 'select', [{ value: 'left', label: 'Links' }, { value: 'center', label: 'Mitte' }, { value: 'right', label: 'Rechts' }]),
        ],
    };

    return (
        <div>
            <div style={{ fontSize: '0.75rem', color: '#2bdcd2', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px', paddingBottom: '8px', borderBottom: '1px solid #1e3a5f' }}>
                {ELEMENT_TYPES.find(e => e.type === element.type)?.label || element.type}
            </div>
            {fields[element.type] || <p style={{ color: '#94a3b8', fontSize: '0.875rem' }}>Keine Eigenschaften verfügbar.</p>}
        </div>
    );
}

const inputStyle = {
    width: '100%',
    background: '#0f2744',
    border: '1px solid #1e3a5f',
    borderRadius: '6px',
    color: '#e2e8f0',
    padding: '8px 10px',
    fontSize: '0.875rem',
    boxSizing: 'border-box',
    outline: 'none',
};

// ─── HTML Export ──────────────────────────────────────────────────────────────
function generateHTML(elements, pageTitle, pageBg) {
    const renderHTMLElement = (el) => {
        switch (el.type) {
            case 'heading':
                return `<${el.props.level} style="color:${el.props.color};font-size:${el.props.fontSize};text-align:${el.props.align};font-weight:${el.props.fontWeight};margin:0 0 8px 0;">${el.props.text}</${el.props.level}>`;
            case 'paragraph':
                return `<p style="color:${el.props.color};font-size:${el.props.fontSize};text-align:${el.props.align};font-weight:${el.props.fontWeight};margin:0 0 8px 0;line-height:1.7;">${el.props.text}</p>`;
            case 'button':
                return `<a href="${el.props.href}" style="display:inline-block;background:${el.props.bgColor};color:${el.props.color};font-size:${el.props.fontSize};border-radius:${el.props.borderRadius};padding:${el.props.paddingY} ${el.props.paddingX};text-decoration:none;font-weight:bold;margin-bottom:8px;">${el.props.text}</a>`;
            case 'image':
                return `<img src="${el.props.src}" alt="${el.props.alt}" style="width:${el.props.width};border-radius:${el.props.borderRadius};display:block;margin-bottom:8px;" />`;
            case 'divider':
                return `<hr style="border:none;border-top:${el.props.thickness} solid ${el.props.color};margin:${el.props.margin} 0;" />`;
            case 'card':
                return `<div style="background:${el.props.bgColor};border:1px solid ${el.props.borderColor};border-radius:${el.props.borderRadius};padding:${el.props.padding};margin-bottom:8px;"><h3 style="color:${el.props.titleColor};margin:0 0 8px 0;">${el.props.title}</h3><p style="color:${el.props.textColor};margin:0;">${el.props.text}</p></div>`;
            case 'columns':
                return `<div style="display:grid;grid-template-columns:1fr 1fr;gap:${el.props.gap};margin-bottom:8px;"><div style="background:#1e3a5f;border-radius:8px;padding:16px;color:${el.props.col1Color};">${el.props.col1}</div><div style="background:#1e3a5f;border-radius:8px;padding:16px;color:${el.props.col2Color};">${el.props.col2}</div></div>`;
            case 'hero':
                return `<div style="background:${el.props.bgColor};padding:${el.props.padding};text-align:${el.props.align};border-radius:8px;margin-bottom:8px;"><h1 style="color:${el.props.titleColor};margin:0 0 12px 0;font-size:2.5rem;">${el.props.title}</h1><p style="color:${el.props.subtitleColor};margin:0;font-size:1.1rem;">${el.props.subtitle}</p></div>`;
            case 'navbar':
                return `<nav style="background:${el.props.bgColor};padding:${el.props.padding};display:flex;align-items:center;gap:24px;border-radius:8px;margin-bottom:8px;"><span style="color:${el.props.textColor};font-weight:bold;font-size:1.2rem;">${el.props.brand}</span>${el.props.links.split(',').map(l => `<a href="#" style="color:${el.props.textColor};text-decoration:none;font-size:0.9rem;">${l.trim()}</a>`).join('')}</nav>`;
            case 'footer':
                return `<footer style="background:${el.props.bgColor};padding:${el.props.padding};text-align:${el.props.align};border-radius:8px;margin-bottom:8px;"><p style="color:${el.props.textColor};margin:0;font-size:0.875rem;">${el.props.text}</p></footer>`;
            default:
                return '';
        }
    };

    return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${pageTitle}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
  <style>
    *, *::before, *::after { box-sizing: border-box; }
    body { margin: 0; font-family: 'Inter', sans-serif; background: ${pageBg}; }
    .container { max-width: 960px; margin: 0 auto; padding: 32px 24px; }
  </style>
</head>
<body>
  <div class="container">
${elements.map(el => '    ' + renderHTMLElement(el)).join('\n')}
  </div>
</body>
</html>`;
}

// ─── Main Builder Page ────────────────────────────────────────────────────────
export default function BuilderPage() {
    const [elements, setElements] = useState([]);
    const [selectedId, setSelectedId] = useState(null);
    const [pageTitle, setPageTitle] = useState('Meine Website');
    const [pageBg, setPageBg] = useState('#0a1628');
    const [dragOver, setDragOver] = useState(false);
    const [previewMode, setPreviewMode] = useState(false);
    const [exportSuccess, setExportSuccess] = useState(false);
    const [activeTab, setActiveTab] = useState('elements'); // 'elements' | 'page'
    const canvasRef = useRef(null);
    const dragTypeRef = useRef(null);
    const dragIdRef = useRef(null);

    const selectedElement = elements.find(e => e.id === selectedId) || null;

    const addElement = useCallback((type) => {
        const def = ELEMENT_TYPES.find(e => e.type === type);
        if (!def) return;
        const newEl = { id: Date.now().toString(), type, props: { ...def.defaultProps } };
        setElements(prev => [...prev, newEl]);
        setSelectedId(newEl.id);
    }, []);

    const updateProps = useCallback((newProps) => {
        setElements(prev => prev.map(el => el.id === selectedId ? { ...el, props: newProps } : el));
    }, [selectedId]);

    const deleteElement = useCallback((id) => {
        setElements(prev => prev.filter(el => el.id !== id));
        setSelectedId(null);
    }, []);

    const moveElement = useCallback((id, dir) => {
        setElements(prev => {
            const idx = prev.findIndex(e => e.id === id);
            if (idx === -1) return prev;
            const next = [...prev];
            const target = dir === 'up' ? idx - 1 : idx + 1;
            if (target < 0 || target >= next.length) return prev;
            [next[idx], next[target]] = [next[target], next[idx]];
            return next;
        });
    }, []);

    const handleExport = () => {
        const html = generateHTML(elements, pageTitle, pageBg);
        const blob = new Blob([html], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${pageTitle.replace(/\s+/g, '-').toLowerCase()}.html`;
        a.click();
        URL.revokeObjectURL(url);
        setExportSuccess(true);
        setTimeout(() => setExportSuccess(false), 3000);
    };

    const handleDragStart = (type) => { dragTypeRef.current = type; dragIdRef.current = null; };
    const handleCanvasDrop = (e) => {
        e.preventDefault();
        setDragOver(false);
        if (dragTypeRef.current) { addElement(dragTypeRef.current); dragTypeRef.current = null; }
    };

    const idx = elements.findIndex(e => e.id === selectedId);

    return (
        <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 120px)', minHeight: '600px', background: '#0a1628', borderRadius: '12px', overflow: 'hidden', border: '1px solid #1e3a5f' }}>
            {/* ── Top Bar ── */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 16px', background: '#0f2744', borderBottom: '1px solid #1e3a5f', flexShrink: 0 }}>
                <span style={{ color: '#2bdcd2', fontWeight: 'bold', fontSize: '1rem', marginRight: '8px' }}>🏗 Website Builder</span>
                <input
                    value={pageTitle}
                    onChange={e => setPageTitle(e.target.value)}
                    style={{ ...inputStyle, width: '200px', padding: '6px 10px' }}
                    placeholder="Seitentitel"
                />
                <div style={{ flex: 1 }} />
                <button onClick={() => setPreviewMode(p => !p)} style={{ ...btnStyle, background: previewMode ? '#2bdcd2' : '#1e3a5f', color: previewMode ? '#0a1628' : '#e2e8f0' }}>
                    {previewMode ? '✏ Bearbeiten' : '👁 Vorschau'}
                </button>
                <button onClick={handleExport} style={{ ...btnStyle, background: exportSuccess ? '#22c55e' : '#016968', color: '#fff' }}>
                    {exportSuccess ? '✓ Gespeichert!' : '⬇ HTML exportieren'}
                </button>
                <button onClick={() => { setElements([]); setSelectedId(null); }} style={{ ...btnStyle, background: '#7f1d1d', color: '#fca5a5' }}>
                    🗑 Leeren
                </button>
            </div>

            <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
                {/* ── Left Sidebar ── */}
                {!previewMode && (
                    <div style={{ width: '200px', background: '#0f2744', borderRight: '1px solid #1e3a5f', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
                        {/* Tabs */}
                        <div style={{ display: 'flex', borderBottom: '1px solid #1e3a5f' }}>
                            {['elements', 'page'].map(tab => (
                                <button key={tab} onClick={() => setActiveTab(tab)} style={{ flex: 1, padding: '10px 4px', background: activeTab === tab ? '#1e3a5f' : 'transparent', color: activeTab === tab ? '#2bdcd2' : '#94a3b8', border: 'none', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                    {tab === 'elements' ? 'Elemente' : 'Seite'}
                                </button>
                            ))}
                        </div>

                        <div style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
                            {activeTab === 'elements' ? (
                                <>
                                    <p style={{ color: '#64748b', fontSize: '0.7rem', margin: '0 0 10px 0', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Ziehen oder klicken</p>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                        {ELEMENT_TYPES.map(et => (
                                            <div
                                                key={et.type}
                                                draggable
                                                onDragStart={() => handleDragStart(et.type)}
                                                onClick={() => addElement(et.type)}
                                                style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 10px', background: '#1e3a5f', borderRadius: '8px', cursor: 'grab', border: '1px solid #2a4a7f', transition: 'background 0.15s', userSelect: 'none' }}
                                                onMouseEnter={e => e.currentTarget.style.background = '#2a4a7f'}
                                                onMouseLeave={e => e.currentTarget.style.background = '#1e3a5f'}
                                            >
                                                <span style={{ color: '#2bdcd2', fontWeight: 'bold', fontSize: '0.75rem', minWidth: '28px', textAlign: 'center' }}>{et.icon}</span>
                                                <span style={{ color: '#e2e8f0', fontSize: '0.8rem' }}>{et.label}</span>
                                            </div>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <>
                                    <p style={{ color: '#64748b', fontSize: '0.7rem', margin: '0 0 10px 0', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Seiteneinstellungen</p>
                                    <div style={{ marginBottom: '12px' }}>
                                        <label style={{ display: 'block', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>Hintergrundfarbe</label>
                                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                            <input type="color" value={pageBg} onChange={e => setPageBg(e.target.value)} style={{ width: '36px', height: '36px', border: 'none', borderRadius: '6px', cursor: 'pointer' }} />
                                            <input type="text" value={pageBg} onChange={e => setPageBg(e.target.value)} style={{ ...inputStyle, flex: 1 }} />
                                        </div>
                                    </div>
                                    <div style={{ marginBottom: '12px' }}>
                                        <label style={{ display: 'block', fontSize: '0.75rem', color: '#94a3b8', marginBottom: '4px' }}>Seitentitel</label>
                                        <input type="text" value={pageTitle} onChange={e => setPageTitle(e.target.value)} style={inputStyle} />
                                    </div>
                                    <div style={{ marginTop: '16px', padding: '12px', background: '#1e3a5f', borderRadius: '8px' }}>
                                        <p style={{ color: '#94a3b8', fontSize: '0.75rem', margin: 0 }}>
                                            <strong style={{ color: '#2bdcd2' }}>{elements.length}</strong> Element{elements.length !== 1 ? 'e' : ''} auf der Seite
                                        </p>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>
                )}

                {/* ── Canvas ── */}
                <div
                    ref={canvasRef}
                    onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleCanvasDrop}
                    onClick={() => setSelectedId(null)}
                    style={{ flex: 1, overflowY: 'auto', background: dragOver ? '#0f2744' : pageBg, transition: 'background 0.2s', padding: '24px', outline: dragOver ? '2px dashed #2bdcd2' : 'none', outlineOffset: '-4px' }}
                >
                    {elements.length === 0 ? (
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#334155', textAlign: 'center', pointerEvents: 'none' }}>
                            <div style={{ fontSize: '4rem', marginBottom: '16px' }}>🏗</div>
                            <p style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#475569', margin: '0 0 8px 0' }}>Ihr Canvas ist leer</p>
                            <p style={{ fontSize: '0.875rem', color: '#334155', margin: 0 }}>Ziehen Sie Elemente aus der linken Seitenleiste<br />oder klicken Sie darauf, um sie hinzuzufügen.</p>
                        </div>
                    ) : (
                        <div style={{ maxWidth: '860px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                            {elements.map(el => renderElement(el, el.id === selectedId, setSelectedId, deleteElement))}
                        </div>
                    )}
                </div>

                {/* ── Right Panel ── */}
                {!previewMode && (
                    <div style={{ width: '240px', background: '#0f2744', borderLeft: '1px solid #1e3a5f', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
                        {/* Move controls */}
                        {selectedId && (
                            <div style={{ display: 'flex', gap: '6px', padding: '10px 12px', borderBottom: '1px solid #1e3a5f' }}>
                                <button onClick={() => moveElement(selectedId, 'up')} disabled={idx <= 0} style={{ ...btnStyle, flex: 1, padding: '6px', fontSize: '0.8rem', background: '#1e3a5f', opacity: idx <= 0 ? 0.4 : 1 }}>▲ Hoch</button>
                                <button onClick={() => moveElement(selectedId, 'down')} disabled={idx >= elements.length - 1} style={{ ...btnStyle, flex: 1, padding: '6px', fontSize: '0.8rem', background: '#1e3a5f', opacity: idx >= elements.length - 1 ? 0.4 : 1 }}>▼ Runter</button>
                            </div>
                        )}
                        <div style={{ flex: 1, overflowY: 'auto', padding: '12px' }}>
                            <PropEditor element={selectedElement} onChange={updateProps} />
                        </div>
                    </div>
                )}
            </div>

            {/* ── Bottom Status Bar ── */}
            {!previewMode && (
                <div style={{ padding: '6px 16px', background: '#060e1a', borderTop: '1px solid #1e3a5f', display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0 }}>
                    <span style={{ color: '#475569', fontSize: '0.75rem' }}>
                        {elements.length} Element{elements.length !== 1 ? 'e' : ''}
                        {selectedElement ? ` · Ausgewählt: ${ELEMENT_TYPES.find(e => e.type === selectedElement.type)?.label}` : ''}
                    </span>
                    <div style={{ flex: 1 }} />
                    <span style={{ color: '#334155', fontSize: '0.7rem' }}>Klicken Sie auf „HTML exportieren", um Ihre Website herunterzuladen</span>
                </div>
            )}
        </div>
    );
}

const btnStyle = {
    padding: '7px 14px',
    borderRadius: '6px',
    border: 'none',
    cursor: 'pointer',
    fontSize: '0.8rem',
    fontWeight: '600',
    transition: 'opacity 0.15s',
    whiteSpace: 'nowrap',
};
