import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

export interface AIGestureResponse {
  gesture: string;
  confidence: number;
  detectedFeatures?: string[];
  processingTime?: number;
}

export interface AIServiceConfig {
  baseUrl: string;
  timeout: number;
  retries: number;
}

class AIService {
  private baseUrl: string;
  private timeout: number;
  private retries: number;
  private axiosInstance;

  constructor(config?: Partial<AIServiceConfig>) {
    this.baseUrl = config?.baseUrl || process.env.AI_SERVER_URL || "http://localhost:8000";
    this.timeout = config?.timeout || 30000; // 30 seconds
    this.retries = config?.retries || 3;

    this.axiosInstance = axios.create({
      baseURL: this.baseUrl,
      timeout: this.timeout,
      headers: {
        "Content-Type": "application/json",
      },
    });
  }

  /**
   * Send frame data to AI server for gesture recognition
   * @param frameData - Base64 encoded image or frame data
   * @param attempt - Current retry attempt
   * @returns AI gesture detection response
   */
  async detectGesture(frameData: string, attempt: number = 1): Promise<AIGestureResponse> {
    try {
      console.log(`[AIService] Sending frame for gesture detection (attempt ${attempt}/${this.retries})`);

      const response = await this.axiosInstance.post<AIGestureResponse>("/detect", {
        frameData,
        timestamp: new Date().toISOString(),
      });

      console.log(`[AIService] Gesture detected:`, response.data);
      return response.data;
    } catch (error) {
      const axiosError = error as any;
      const errorMessage = axiosError?.response?.data?.message || axiosError?.message || "Unknown error";

      console.error(`[AIService] Detection failed (attempt ${attempt}):`, errorMessage);

      // Retry logic
      if (attempt < this.retries) {
        console.log(`[AIService] Retrying in 1 second...`);
        await new Promise((resolve) => setTimeout(resolve, 1000));
        return this.detectGesture(frameData, attempt + 1);
      }

      throw new Error(`AI Service failed after ${this.retries} attempts: ${errorMessage}`);
    }
  }

  /**
   * Health check for AI service
   */
  async healthCheck(): Promise<boolean> {
    try {
      console.log("[AIService] Running health check...");
      const response = await this.axiosInstance.get("/health");
      console.log("[AIService] Health check passed:", response.data);
      return true;
    } catch (error) {
      console.error("[AIService] Health check failed:", error);
      return false;
    }
  }

  /**
   * Get AI service stats/info
   */
  async getServiceInfo(): Promise<any> {
    try {
      const response = await this.axiosInstance.get("/info");
      return response.data;
    } catch (error) {
      console.error("[AIService] Failed to get service info:", error);
      throw error;
    }
  }

  /**
   * Batch process multiple frames
   */
  async detectGesturesBatch(frameDataArray: string[]): Promise<AIGestureResponse[]> {
    try {
      console.log(`[AIService] Processing batch of ${frameDataArray.length} frames`);
      const response = await this.axiosInstance.post<AIGestureResponse[]>("/detect-batch", {
        frameDataArray,
      });
      return response.data;
    } catch (error) {
      console.error("[AIService] Batch processing failed:", error);
      throw error;
    }
  }
}

// Export singleton instance
export const aiService = new AIService();

export default aiService;
