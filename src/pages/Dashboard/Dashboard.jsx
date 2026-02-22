import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/common/Card';
import { FileManager } from './FileManager';
import { HardDrive, Clock, File } from 'lucide-react';
import './Dashboard.css';

export const Dashboard = () => {
    const { user } = useAuth();
    const [fileStats, setFileStats] = useState({ totalFiles: 0, totalSize: '0 Bytes' });

    const formatBytes = (bytes, decimals = 2) => {
        if (!+bytes) return '0 Bytes';
        const k = 1024;
        const dm = decimals < 0 ? 0 : decimals;
        const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
    };

    const handleFilesChange = (files) => {
        const totalSize = files.reduce((sum, file) => sum + (file.size || 0), 0);
        setFileStats({
            totalFiles: files.length,
            totalSize: formatBytes(totalSize)
        });
    };

    return (
        <div className="dashboard-page container py-8">
            <header className="dashboard-header mb-8">
                <div>
                    <h1 className="text-h1 mb-2">My Cloud Files</h1>
                    <p className="text-sub">Welcome back, {user?.email}!</p>
                </div>
            </header>

            <div className="dashboard-grid">
                {/* Statistics Sidebar */}
                <aside className="dashboard-sidebar">
                    <Card className="stat-card">
                        <div className="stat-icon-wrapper bg-primary/10 text-primary">
                            <HardDrive size={24} style={{ color: "var(--color-primary)" }} />
                        </div>
                        <div className="stat-content">
                            <p className="stat-label">Storage Used</p>
                            <p className="stat-value">{fileStats.totalSize}</p>
                        </div>
                    </Card>

                    <Card className="stat-card mt-4">
                        <div className="stat-icon-wrapper bg-secondary/10 text-secondary">
                            <File size={24} style={{ color: "var(--color-secondary)" }} />
                        </div>
                        <div className="stat-content">
                            <p className="stat-label">Total Files</p>
                            <p className="stat-value">{fileStats.totalFiles}</p>
                        </div>
                    </Card>
                </aside>

                {/* Main Content Area */}
                <main className="dashboard-main">
                    <FileManager onFilesChange={handleFilesChange} />
                </main>
            </div>
        </div>
    );
};
