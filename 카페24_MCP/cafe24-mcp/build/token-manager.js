import axios from 'axios';
import * as fs from 'fs';
import * as path from 'path';
export class TokenManager {
    mallId;
    clientId;
    clientSecret;
    accessToken;
    refreshToken;
    envPath;
    constructor(mallId, clientId, clientSecret, accessToken, refreshToken) {
        this.mallId = mallId;
        this.clientId = clientId;
        this.clientSecret = clientSecret;
        this.accessToken = accessToken;
        this.refreshToken = refreshToken;
        this.envPath = path.resolve(__dirname, '../.env');
    }
    /**
     * Refresh the access token using the refresh token
     */
    async refreshAccessToken() {
        try {
            const auth = Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64');
            const response = await axios.post(`https://${this.mallId}.cafe24api.com/api/v2/oauth/token`, new URLSearchParams({
                grant_type: 'refresh_token',
                refresh_token: this.refreshToken,
            }).toString(), {
                headers: {
                    'Authorization': `Basic ${auth}`,
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
            });
            const { access_token, refresh_token } = response.data;
            // Update tokens in memory
            this.accessToken = access_token;
            this.refreshToken = refresh_token;
            // Update .env file
            this.updateEnvFile(access_token, refresh_token);
            console.log('✅ Access token refreshed successfully');
            return access_token;
        }
        catch (error) {
            console.error('❌ Failed to refresh access token:', error);
            throw error;
        }
    }
    /**
     * Update the .env file with new tokens
     */
    updateEnvFile(accessToken, refreshToken) {
        try {
            let envContent = fs.readFileSync(this.envPath, 'utf-8');
            // Update ACCESS_TOKEN
            envContent = envContent.replace(/CAFE24_ACCESS_TOKEN=.*/, `CAFE24_ACCESS_TOKEN=${accessToken}`);
            // Update REFRESH_TOKEN
            envContent = envContent.replace(/CAFE24_REFRESH_TOKEN=.*/, `CAFE24_REFRESH_TOKEN=${refreshToken}`);
            fs.writeFileSync(this.envPath, envContent, 'utf-8');
            console.log('✅ .env file updated with new tokens');
        }
        catch (error) {
            console.error('❌ Failed to update .env file:', error);
        }
    }
    /**
     * Get the current access token
     */
    getAccessToken() {
        return this.accessToken;
    }
    /**
     * Get the current refresh token
     */
    getRefreshToken() {
        return this.refreshToken;
    }
}
