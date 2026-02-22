import React, { useState, useEffect, useRef } from 'react';
import { fileApi } from '../../services/api';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { UploadCloud, FileText, Download, Eye, Loader2, Info } from 'lucide-react';
import './FileManager.css';

export const FileManager = ({ onFilesChange }) => {
    const [files, setFiles] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isUploading, setIsUploading] = useState(false);
    const [error, setError] = useState(null);
    const fileInputRef = useRef(null);

    const fetchFiles = async () => {
        setIsLoading(true);
        setError(null);
        try {
            const res = await fileApi.get('/');
            setFiles(res.data);
            if (onFilesChange) onFilesChange(res.data);
        } catch (err) {
            console.error("Error fetching files:", err);
            setError("Failed to load files.");
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchFiles();
    }, []);

    const handleFileSelect = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setIsUploading(true);
        setError(null);

        const formData = new FormData();
        formData.append('file', file);

        try {
            await fileApi.post('/upload', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            // Refresh list
            fetchFiles();
        } catch (err) {
            console.error("Upload error:", err);
            setError("File upload failed.");
        } finally {
            setIsUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const handleView = (fileId) => {
        // If the backend returns a JSON object with the presigned URL: {"url": "https://..."}
        fileApi.get(`/${fileId}/show`)
            .then(res => {
                if (res.data && res.data.url) {
                    window.open(res.data.url, '_blank');
                } else if (res.request && res.request.responseURL) {
                    // Fallback if backend uses RedirectResponse
                    window.open(res.request.responseURL, '_blank');
                }
            })
            .catch(err => {
                console.error("View failed", err);
                alert("Failed to view file.");
            });
    };

    const handleDownload = (fileId, fileName) => {
        fileApi.get(`/${fileId}/download`, { responseType: 'blob' })
            .then(res => {
                // Creates object URL internally
                const url = window.URL.createObjectURL(new Blob([res.data]));
                const link = document.createElement('a');
                link.href = url;
                link.setAttribute('download', fileName);
                document.body.appendChild(link);
                link.click();
                link.parentNode.removeChild(link);
                window.URL.revokeObjectURL(url);
            })
            .catch(err => {
                console.error("Download failed", err);
                alert("Failed to download file.");
            });
    };

    const formatBytes = (bytes, decimals = 2) => {
        if (!+bytes) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
    };

    return (
        <div className="file-manager">
            {error && <div className="error-banner mb-4">{error}</div>}

            {/* Upload Area */}
            <Card className="upload-zone mb-6" onClick={() => fileInputRef.current?.click()}>
                <div className="upload-content">
                    {isUploading ? (
                        <Loader2 className="animate-spin text-primary mb-2" size={32} />
                    ) : (
                        <UploadCloud className="text-secondary mb-2" size={32} />
                    )}
                    <h3 className="text-h3 mb-1">
                        {isUploading ? "Uploading..." : "Click to upload a file"}
                    </h3>
                    <p className="text-sub">We support any file format</p>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileSelect}
                        style={{ display: 'none' }}
                    />
                </div>
            </Card>

            {/* File List */}
            <Card className="file-list-card p-0">
                <div className="file-list-header px-6 py-4 border-b">
                    <h3 className="text-h3">Your Files</h3>
                </div>

                {isLoading ? (
                    <div className="flex justify-center p-8">
                        <Loader2 className="animate-spin text-primary" size={32} />
                    </div>
                ) : files.length === 0 ? (
                    <div className="empty-state p-8 text-center text-sub">
                        <FileText size={48} className="mx-auto mb-3 opacity-20" />
                        <p>No files uploaded yet.</p>
                    </div>
                ) : (
                    <div className="file-grid">
                        {files.map(file => (
                            <div key={file.id} className="file-item">
                                <div className="file-icon-area">
                                    <FileText size={24} className="text-primary" />
                                </div>
                                <div className="file-info-area">
                                    <h4 className="file-name" title={file.original_filename}>
                                        {file.original_filename}
                                    </h4>
                                    <span className="file-meta">
                                        {formatBytes(file.size)} &bull; {new Date(file.created_at || Date.now()).toLocaleDateString()}
                                    </span>
                                </div>
                                <div className="file-actions">
                                    <button
                                        className="action-btn text-secondary"
                                        title="View"
                                        onClick={() => handleView(file.id)}
                                    >
                                        <Eye size={18} />
                                    </button>
                                    <button
                                        className="action-btn text-primary"
                                        title="Download"
                                        onClick={() => handleDownload(file.id, file.original_filename)}
                                    >
                                        <Download size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </Card>
        </div>
    );
};
