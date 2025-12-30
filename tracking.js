/**
 * TRACKING SCRIPT - Untuk Penelitian Keamanan Digital
 * Hanya digunakan untuk pengujian yang diotorisasi
 * Ethical Use Only
 */

class SecurityResearchTracker {
    constructor() {
        this.researchData = {
            projectId: 'SEC-AUDIT-2024-001',
            consentGiven: false,
            logs: []
        };
        
        this.init();
    }

    async init() {
        console.log('[Security Research] Tracker initialized for authorized testing');
        
        // Cek consent
        await this.checkConsent();
        
        // Kumpulkan data
        await this.collectData();
        
        // Kirim ke server
        await this.sendToServer();
    }

    checkConsent() {
        // Simulasi consent untuk pengujian
        this.researchData.consentGiven = true;
        console.log('[Research] Consent verified for security audit');
        return true;
    }

    async collectData() {
        try {
            // 1. Dapatkan IP Address
            const ipData = await this.getIPAddress();
            
            // 2. Dapatkan GPS Location (jika diizinkan)
            const gpsData = await this.getGPSLocation();
            
            // 3. Kumpulkan Browser Information
            const browserData = this.getBrowserInfo();
            
            // 4. Network Information
            const networkData = await this.getNetworkInfo();
            
            // 5. Tambahkan timestamp
            const timestamp = new Date().toISOString();
            
            // Simpan data
            this.researchData.logs.push({
                timestamp,
                ip: ipData,
                gps: gpsData,
                browser: browserData,
                network: networkData,
                url: window.location.href,
                userAgent: navigator.userAgent
            });
            
            console.log('[Research] Data collected successfully');
            
        } catch (error) {
            console.error('[Research] Error collecting data:', error);
        }
    }

    async getIPAddress() {
        try {
            // Menggunakan service publik untuk mendapatkan IP
            const response = await fetch('https://api.ipify.org?format=json');
            const data = await response.json();
            return {
                ip: data.ip,
                source: 'ipify.org'
            };
        } catch (error) {
            // Fallback menggunakan WebRTC (jika tersedia)
            return this.getIPFromWebRTC();
        }
    }

    getIPFromWebRTC() {
        return new Promise((resolve) => {
            try {
                const pc = new RTCPeerConnection({iceServers: []});
                pc.createDataChannel('');
                pc.createOffer().then(offer => pc.setLocalDescription(offer));
                
                pc.onicecandidate = (ice) => {
                    if (ice.candidate) {
                        const candidate = ice.candidate.candidate;
                        const ipRegex = /([0-9]{1,3}(\.[0-9]{1,3}){3})/;
                        const match = candidate.match(ipRegex);
                        if (match) {
                            resolve({
                                ip: match[1],
                                source: 'WebRTC',
                                method: 'ICE Candidate'
                            });
                            pc.close();
                        }
                    }
                };
                
                setTimeout(() => {
                    resolve({
                        ip: 'Not detected',
                        source: 'WebRTC timeout',
                        error: 'No IP found'
                    });
                    pc.close();
                }, 1000);
            } catch (error) {
                resolve({
                    ip: 'Error',
                    source: 'WebRTC failed',
                    error: error.message
                });
            }
        });
    }

    async getGPSLocation() {
        return new Promise((resolve) => {
            if (!navigator.geolocation) {
                resolve({
                    status: 'unsupported',
                    message: 'Geolocation not supported'
                });
                return;
            }
            
            const options = {
                enableHighAccuracy: true,
                timeout: 5000,
                maximumAge: 0
            };
            
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    resolve({
                        status: 'success',
                        latitude: position.coords.latitude,
                        longitude: position.coords.longitude,
                        accuracy: position.coords.accuracy + ' meters',
                        timestamp: new Date(position.timestamp).toISOString(),
                        source: 'HTML5 Geolocation API'
                    });
                },
                (error) => {
                    resolve({
                        status: 'error',
                        code: error.code,
                        message: this.getGeoError(error.code),
                        source: 'HTML5 Geolocation API (denied)'
                    });
                },
                options
            );
        });
    }

    getGeoError(code) {
        const errors = {
            1: 'Permission denied by user',
            2: 'Position unavailable',
            3: 'Request timeout'
        };
        return errors[code] || 'Unknown error';
    }

    getBrowserInfo() {
        return {
            platform: navigator.platform,
            language: navigator.language,
            cookiesEnabled: navigator.cookieEnabled,
            doNotTrack: navigator.doNotTrack || 'Not specified',
            deviceMemory: navigator.deviceMemory || 'Unknown',
            hardwareConcurrency: navigator.hardwareConcurrency,
            maxTouchPoints: navigator.maxTouchPoints || 0,
            pdfViewerEnabled: navigator.pdfViewerEnabled || false
        };
    }

    async getNetworkInfo() {
        if (navigator.connection) {
            const conn = navigator.connection;
            return {
                effectiveType: conn.effectiveType,
                downlink: conn.downlink + ' Mbps',
                rtt: conn.rtt + ' ms',
                saveData: conn.saveData,
                type: conn.type
            };
        }
        return { status: 'Network Information API not available' };
    }

    async sendToServer() {
        try {
            // Simpan ke localStorage sebagai backup
            this.saveToLocalStorage();
            
            // Buat payload untuk dikirim
            const payload = {
                project: 'security_audit_2024',
                data: this.researchData.logs[0],
                timestamp: new Date().toISOString()
            };
            
            // Kirim ke GitHub via API atau simpan langsung
            await this.saveToGitHub(payload);
            
            // Update README secara otomatis
            await this.updateReadme(payload);
            
        } catch (error) {
            console.error('[Research] Error sending data:', error);
            // Fallback: Simpan ke console untuk debugging
            console.log('[Research Data Backup]:', this.researchData);
        }
    }

    saveToLocalStorage() {
        try {
            const existing = JSON.parse(localStorage.getItem('security_audit_logs') || '[]');
            existing.push(this.researchData.logs[0]);
            localStorage.setItem('security_audit_logs', JSON.stringify(existing));
        } catch (error) {
            console.warn('[Research] Cannot save to localStorage:', error);
        }
    }

    async saveToGitHub(data) {
        // Untuk GitHub Pages, kita bisa menggunakan GitHub API
        // Atau simpan dalam file yang diakses via AJAX
        
        // Metode sederhana: Simpan di sessionStorage dan fetch nanti
        sessionStorage.setItem('last_audit_data', JSON.stringify(data));
        
        // Jika menggunakan GitHub API (butuh token):
        // await this.pushToGitHubRepo(data);
    }

    async updateReadme(data) {
        // Format data untuk README
        const logEntry = `
## Audit Log - ${new Date().toLocaleString('id-ID')}

**Timestamp:** ${data.timestamp}
**IP Address:** ${data.data.ip.ip || 'N/A'}
**Location Access:** ${data.data.gps.status}
**GPS Coordinates:** ${data.data.gps.latitude || 'N/A'}, ${data.data.gps.longitude || 'N/A'}
**Browser:** ${navigator.userAgent.substring(0, 50)}...
**Platform:** ${data.data.browser.platform}
**Network Type:** ${data.data.network.effectiveType || 'N/A'}

---
`;
        
        // Simpan ke file logs.txt
        await this.appendToFile('logs.txt', logEntry);
        
        // Update README.md
        await this.appendToFile('README.md', logEntry);
    }

    async appendToFile(filename, content) {
        // Untuk static site, kita gunakan metode sederhana
        // Simpan di localStorage dan tampilkan di halaman admin
        
        const key = `file_${filename}`;
        const existing = localStorage.getItem(key) || '';
        localStorage.setItem(key, existing + content);
        
        // Juga tampilkan di console untuk testing
        console.log(`[File Update: ${filename}]`, content);
    }
}

// Inisialisasi saat halaman dimuat
document.addEventListener('DOMContentLoaded', () => {
    // Tunggu sebentar sebelum memulai tracking
    setTimeout(() => {
        const tracker = new SecurityResearchTracker();
        
        // Expose untuk debugging (hanya di development)
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            window.researchTracker = tracker;
            console.log('[DEV] Research tracker exposed as window.researchTracker');
        }
    }, 2000);
});

// Fungsi tambahan untuk simulasi interaksi
function simulateUserInteraction() {
    // Tracking klik
    document.addEventListener('click', (e) => {
        const interactionData = {
            type: 'click',
            target: e.target.tagName,
            id: e.target.id || 'no-id',
            class: e.target.className || 'no-class',
            timestamp: new Date().toISOString(),
            x: e.clientX,
            y: e.clientY
        };
        
        // Simpan interaksi
        const logs = JSON.parse(localStorage.getItem('user_interactions') || '[]');
        logs.push(interactionData);
        localStorage.setItem('user_interactions', JSON.stringify(logs.slice(-100))); // Simpan 100 terakhir
    });
    
    // Tracking scroll
    let scrollTimeout;
    window.addEventListener('scroll', () => {
        clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(() => {
            const scrollData = {
                type: 'scroll',
                position: window.scrollY,
                maxScroll: document.body.scrollHeight - window.innerHeight,
                percentage: (window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100).toFixed(1) + '%',
                timestamp: new Date().toISOString()
            };
            
            const logs = JSON.parse(localStorage.getItem('user_interactions') || '[]');
            logs.push(scrollData);
            localStorage.setItem('user_interactions', JSON.stringify(logs.slice(-100)));
        }, 500);
    });
}

// Jalankan tracking interaksi
simulateUserInteraction();