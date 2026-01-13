import { Type, Settings2 } from 'lucide-react';

export default function TextOptions({ fontSize, setFontSize, fontFamily, setFontFamily, files }) {
    // Only show if there are text files
    const hasTextFiles = files.some(f => f.type === 'text/plain' || f.name.endsWith('.txt'));

    if (!hasTextFiles) return null;

    return (
        <div className="glass-panel text-options" style={{ animation: 'fadeInScale 0.4s ease-out' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <Settings2 size={20} className="text-primary" />
                <h3 style={{ fontSize: '1rem', fontWeight: 600 }}>Configurações de Texto</h3>
            </div>

            <div className="grid-layout" style={{ gap: '1rem', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))' }}>
                {/* Font Family */}
                <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.5rem', opacity: 0.8 }}>Estilo da Fonte</label>
                    <select
                        value={fontFamily}
                        onChange={(e) => setFontFamily(e.target.value)}
                        style={{
                            width: '100%',
                            padding: '0.5rem',
                            borderRadius: '0.5rem',
                            border: '1px solid var(--border)',
                            background: 'var(--surface)',
                            color: 'var(--text-main)',
                            cursor: 'pointer'
                        }}
                    >
                        <option value="Helvetica">Padrão (Sem Serifa)</option>
                        <option value="Times-Roman">Clássica (Com Serifa)</option>
                        <option value="Courier">Código / Máquina (Monospace)</option>
                    </select>
                </div>

                {/* Font Size */}
                <div>
                    <label style={{ display: 'block', fontSize: '0.8rem', marginBottom: '0.5rem', opacity: 0.8 }}>
                        Tamanho: <strong>{fontSize}pt</strong>
                    </label>
                    <input
                        type="range"
                        min="8"
                        max="20"
                        value={fontSize}
                        onChange={(e) => setFontSize(parseInt(e.target.value))}
                        style={{ width: '100%', accentColor: 'var(--primary)', cursor: 'pointer' }}
                    />
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', opacity: 0.5, marginTop: '2px' }}>
                        <span>8pt</span>
                        <span>20pt</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
