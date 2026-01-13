import { Layers, FileStack, Scissors } from 'lucide-react';

export default function OptionSelector({ mode, onSelect }) {
    return (
        <div className="glass-panel">
            <h3 style={{ marginBottom: '1rem', size: '1rem' }}>Opções de Saída</h3>

            <div className="options-grid">
                <button
                    onClick={() => onSelect('single')}
                    className={`option-card ${mode === 'single' ? 'active' : ''}`}
                >
                    <div className="option-icon">
                        <Layers size={24} />
                    </div>
                    <div>
                        <div style={{ fontWeight: 600 }}>Juntar PDF</div>
                        <div style={{ fontSize: '0.8rem', opacity: 0.7, marginTop: '0.25rem' }}>Combina tudo em um único arquivo</div>
                    </div>
                </button>

                <button
                    onClick={() => onSelect('separate')}
                    className={`option-card ${mode === 'separate' ? 'active' : ''}`}
                >
                    <div className="option-icon">
                        <FileStack size={24} />
                    </div>
                    <div>
                        <div style={{ fontWeight: 600 }}>Por Arquivo</div>
                        <div style={{ fontSize: '0.8rem', opacity: 0.7, marginTop: '0.25rem' }}>Um PDF para cada arquivo enviado</div>
                    </div>
                </button>

                <button
                    onClick={() => onSelect('split-pages')}
                    className={`option-card ${mode === 'split-pages' ? 'active' : ''}`}
                >
                    <div className="option-icon">
                        <Scissors size={24} />
                    </div>
                    <div>
                        <div style={{ fontWeight: 600 }}>Separar Páginas</div>
                        <div style={{ fontSize: '0.8rem', opacity: 0.7, marginTop: '0.25rem' }}>Extrai cada página para um arquivo</div>
                    </div>
                </button>
            </div>
        </div>
    );
}
