import { FileText, Image as ImageIcon, X, FileType } from 'lucide-react';

export default function FileList({ files, onRemove }) {
    if (files.length === 0) return null;

    const totalSize = (files.reduce((acc, f) => acc + f.size, 0) / 1024 / 1024).toFixed(2);

    const getIcon = (file) => {
        if (file.type.startsWith('image/')) return <ImageIcon size={20} />;
        if (file.type === 'application/pdf' || file.name.endsWith('.pdf')) return <FileType size={20} />;
        return <FileText size={20} />;
    };

    return (
        <div className="glass-panel" style={{ animation: 'fadeInScale 0.4s ease-out' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1rem' }}>Arquivos Selecionados ({files.length})</h3>
                <span style={{ fontSize: '0.75rem', padding: '0.25rem 0.5rem', background: 'var(--surface-highlight)', borderRadius: '4px' }}>
                    {totalSize} MB
                </span>
            </div>

            <div className="file-list">
                {files.map((file, index) => (
                    <div key={`${file.name}-${index}`} className="file-item">
                        <div className="file-icon">
                            {getIcon(file)}
                        </div>

                        <div className="file-info">
                            <p className="file-name">{file.name}</p>
                            <p className="file-size">{(file.size / 1024).toFixed(1)} KB</p>
                        </div>

                        <button
                            onClick={() => onRemove(index)}
                            className="remove-btn"
                            title="Remover arquivo"
                        >
                            <X size={16} />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
