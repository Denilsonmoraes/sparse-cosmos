import { Upload } from 'lucide-react';
import { useState } from 'react';

export default function FileUpload({ onFilesSelected }) {
    const [isDragging, setIsDragging] = useState(false);

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            processFiles(e.dataTransfer.files);
        }
    };

    const handleFileInput = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            processFiles(e.target.files);
        }
    };

    const processFiles = (fileList) => {
        // Added application/pdf to validation
        const validFiles = Array.from(fileList).filter(file =>
            file.type.startsWith('image/') ||
            file.type === 'text/plain' ||
            file.name.endsWith('.txt') ||
            file.type === 'application/pdf' ||
            file.name.endsWith('.pdf')
        );
        onFilesSelected(validFiles);
    };

    return (
        <div
            className={`upload-zone ${isDragging ? 'drag-active' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
        >
            <div className="upload-icon">
                <Upload size={32} />
            </div>
            <div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Arraste e Solte Arquivos Aqui</h3>
                <p style={{ color: 'var(--text-muted)' }}>Imagens, Textos e PDFs</p>
            </div>

            <label className="btn btn-primary" style={{ width: 'auto', padding: '0.75rem 2rem' }}>
                <input
                    type="file"
                    multiple
                    accept="image/*,.txt,.pdf"
                    style={{ display: 'none' }}
                    onChange={handleFileInput}
                />
                Selecionar Arquivos
            </label>
        </div>
    );
}
