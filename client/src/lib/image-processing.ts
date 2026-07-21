import { SoilAnalysis } from "@/types/soil";

export class SoilImageProcessor {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  constructor() {
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d')!;
  }

  async analyzeImage(imageData: string | File): Promise<SoilAnalysis> {
    try {
      const image = await this.loadImage(imageData);
      const rgbData = this.extractRGBData(image);
      const analysis = this.performAnalysis(rgbData);
      
      return analysis;
    } catch (error) {
      console.error('Image analysis failed:', error);
      throw new Error('Failed to analyze soil image');
    }
  }

  private async loadImage(imageData: string | File): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error('Failed to load image'));
      
      if (typeof imageData === 'string') {
        img.src = imageData;
      } else {
        const reader = new FileReader();
        reader.onload = (e) => {
          img.src = e.target?.result as string;
        };
        reader.readAsDataURL(imageData);
      }
    });
  }

  private extractRGBData(image: HTMLImageElement): ImageData {
    this.canvas.width = image.width;
    this.canvas.height = image.height;
    this.ctx.drawImage(image, 0, 0);
    
    return this.ctx.getImageData(0, 0, image.width, image.height);
  }

  private performAnalysis(imageData: ImageData): SoilAnalysis {
    const pixels = imageData.data;
    const totalPixels = pixels.length / 4;
    
    let totalR = 0, totalG = 0, totalB = 0;
    let darkPixels = 0;
    let colorVariance = 0;
    
    // Calculate average RGB and color distribution
    for (let i = 0; i < pixels.length; i += 4) {
      const r = pixels[i];
      const g = pixels[i + 1];
      const b = pixels[i + 2];
      
      totalR += r;
      totalG += g;
      totalB += b;
      
      // Count dark pixels (indicator of organic matter)
      const brightness = (r + g + b) / 3;
      if (brightness < 100) {
        darkPixels++;
      }
      
      // Calculate color variance (texture indicator)
      const variance = Math.abs(r - g) + Math.abs(g - b) + Math.abs(b - r);
      colorVariance += variance;
    }
    
    const avgR = totalR / totalPixels;
    const avgG = totalG / totalPixels;
    const avgB = totalB / totalPixels;
    const avgVariance = colorVariance / totalPixels;
    const darkRatio = darkPixels / totalPixels;
    
    // Analyze soil color (brown/dark colors indicate healthy soil)
    const colorScore = this.calculateColorScore(avgR, avgG, avgB);
    
    // Analyze texture based on color variance
    const textureScore = this.calculateTextureScore(avgVariance);
    
    // Analyze organic content based on darkness
    const organicScore = this.calculateOrganicScore(darkRatio, avgR, avgG, avgB);
    
    // Calculate overall score
    const overallScore = (colorScore + textureScore + organicScore) / 3;
    
    // Generate recommendations
    const recommendations = this.generateRecommendations(colorScore, textureScore, organicScore);
    
    return {
      colorScore: Math.round(colorScore * 10) / 10,
      textureScore: Math.round(textureScore * 10) / 10,
      organicScore: Math.round(organicScore * 10) / 10,
      overallScore: Math.round(overallScore * 10) / 10,
      recommendations
    };
  }

  private calculateColorScore(r: number, g: number, b: number): number {
    // Ideal soil colors are brown to dark brown
    // Brown RGB: R=139, G=69, B=19 (approximate)
    const idealR = 139;
    const idealG = 69;
    const idealB = 19;
    
    const colorDistance = Math.sqrt(
      Math.pow(r - idealR, 2) + 
      Math.pow(g - idealG, 2) + 
      Math.pow(b - idealB, 2)
    );
    
    // Normalize to 0-10 scale (closer to ideal = higher score)
    const maxDistance = Math.sqrt(255 * 255 * 3);
    const normalizedDistance = colorDistance / maxDistance;
    return Math.max(0, 10 - (normalizedDistance * 10));
  }

  private calculateTextureScore(variance: number): number {
    // Good soil should have moderate texture variation
    // Too smooth = clay, too rough = sandy
    const idealVariance = 50; // Adjust based on testing
    const varianceDiff = Math.abs(variance - idealVariance);
    
    // Normalize to 0-10 scale
    const maxDiff = 100;
    const normalizedDiff = Math.min(varianceDiff, maxDiff) / maxDiff;
    return Math.max(0, 10 - (normalizedDiff * 10));
  }

  private calculateOrganicScore(darkRatio: number, r: number, g: number, b: number): number {
    // Higher organic content = darker soil
    // But not too dark (could indicate waterlogging)
    const idealDarkRatio = 0.3; // 30% dark pixels is good
    const avgBrightness = (r + g + b) / 3;
    
    // Score based on dark pixel ratio
    const ratioScore = darkRatio > idealDarkRatio ? 
      Math.max(0, 10 - ((darkRatio - idealDarkRatio) * 20)) :
      (darkRatio / idealDarkRatio) * 10;
    
    // Bonus for brown coloration (indicates decomposed organic matter)
    const brownBonus = this.isBrownish(r, g, b) ? 2 : 0;
    
    return Math.min(10, ratioScore + brownBonus);
  }

  private isBrownish(r: number, g: number, b: number): boolean {
    // Brown has higher red and green compared to blue
    return r > b && g > b && r > 50;
  }

  private generateRecommendations(colorScore: number, textureScore: number, organicScore: number): string[] {
    const recommendations: string[] = [];
    
    if (colorScore < 6) {
      recommendations.push("Consider adding organic compost to improve soil color and nutrition");
    }
    
    if (textureScore < 6) {
      recommendations.push("Add perlite or sand to improve soil drainage and texture");
    }
    
    if (organicScore < 6) {
      recommendations.push("Increase organic matter with compost, aged manure, or leaf mold");
    }
    
    if (colorScore > 8 && textureScore > 8 && organicScore > 8) {
      recommendations.push("Excellent soil! Maintain current care practices");
    }
    
    if (recommendations.length === 0) {
      recommendations.push("Good soil quality - continue regular maintenance");
    }
    
    return recommendations;
  }

  // Convert RGB to HSV for additional analysis
  private rgbToHsv(r: number, g: number, b: number): [number, number, number] {
    r /= 255;
    g /= 255;
    b /= 255;
    
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const diff = max - min;
    
    let h = 0;
    if (diff !== 0) {
      if (max === r) {
        h = ((g - b) / diff) % 6;
      } else if (max === g) {
        h = (b - r) / diff + 2;
      } else {
        h = (r - g) / diff + 4;
      }
    }
    h *= 60;
    if (h < 0) h += 360;
    
    const s = max === 0 ? 0 : diff / max;
    const v = max;
    
    return [h, s * 100, v * 100];
  }
}

export const soilProcessor = new SoilImageProcessor();
