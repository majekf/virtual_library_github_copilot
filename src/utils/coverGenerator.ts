import { CoverGenerationOptions } from '../types';

export class CoverGenerator {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  constructor() {
    this.canvas = document.createElement('canvas');
    this.canvas.width = 400;
    this.canvas.height = 600;
    this.ctx = this.canvas.getContext('2d')!;
  }

  generateCover(options: CoverGenerationOptions): Promise<string> {
    return new Promise((resolve) => {
      const { title, author, tags, colorPalette, style = 'modern' } = options;
      
      // Clear canvas
      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
      
      // Generate color palette based on style and tags
      const colors = this.generateColorPalette(colorPalette, tags, style);
      
      // Draw background
      this.drawBackground(colors, style);
      
      // Draw decorative elements based on tags
      this.drawDecorations(tags, colors, style);
      
      // Draw title
      this.drawTitle(title, colors);
      
      // Draw author
      this.drawAuthor(author, colors);
      
      // Convert to data URL
      const dataUrl = this.canvas.toDataURL('image/png', 0.9);
      resolve(dataUrl);
    });
  }

  private generateColorPalette(
    customPalette?: string[], 
    tags: string[] = [], 
    style: string = 'modern'
  ): string[] {
    if (customPalette && customPalette.length > 0) {
      return customPalette;
    }

    // Color palettes based on tags and style
    const palettes: Record<string, string[]> = {
      fiction: ['#2C3E50', '#E74C3C', '#F39C12'],
      'sci-fi': ['#1A1A2E', '#16213E', '#0F3460', '#533A7B'],
      fantasy: ['#2C1810', '#5D4037', '#8D6E63', '#BCAAA4'],
      romance: ['#FCE4EC', '#F8BBD9', '#F06292', '#E91E63'],
      mystery: ['#263238', '#37474F', '#546E7A', '#90A4AE'],
      horror: ['#1C1C1C', '#424242', '#D32F2F', '#F44336'],
      biography: ['#3E2723', '#5D4037', '#8D6E63', '#A1887F'],
      history: ['#1B5E20', '#388E3C', '#66BB6A', '#A5D6A7'],
      science: ['#0D47A1', '#1976D2', '#42A5F5', '#90CAF9'],
      philosophy: ['#4A148C', '#7B1FA2', '#AB47BC', '#CE93D8'],
      modern: ['#37474F', '#546E7A', '#78909C', '#B0BEC5'],
      classic: ['#3E2723', '#5D4037', '#8D6E63', '#BCAAA4'],
      minimal: ['#FAFAFA', '#F5F5F5', '#424242', '#212121'],
      vintage: ['#8D6E63', '#A1887F', '#BCAAA4', '#D7CCC8']
    };

    // Find matching palette based on tags
    for (const tag of tags) {
      if (palettes[tag.toLowerCase()]) {
        return palettes[tag.toLowerCase()];
      }
    }

    // Fallback to style-based palette
    return palettes[style] || palettes.modern;
  }

  private drawBackground(colors: string[], style: string): void {
    const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
    
    switch (style) {
      case 'minimal':
        gradient.addColorStop(0, colors[0]);
        gradient.addColorStop(1, colors[1]);
        break;
      case 'vintage':
        gradient.addColorStop(0, colors[0]);
        gradient.addColorStop(0.7, colors[1]);
        gradient.addColorStop(1, colors[2]);
        break;
      default:
        gradient.addColorStop(0, colors[0]);
        gradient.addColorStop(0.5, colors[1]);
        gradient.addColorStop(1, colors[2] || colors[0]);
    }

    this.ctx.fillStyle = gradient;
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

    // Add subtle texture
    this.ctx.globalAlpha = 0.1;
    this.ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * this.canvas.width;
      const y = Math.random() * this.canvas.height;
      const size = Math.random() * 2;
      this.ctx.fillRect(x, y, size, size);
    }
    this.ctx.globalAlpha = 1;
  }

  private drawDecorations(tags: string[], colors: string[], _style: string): void {
    this.ctx.save();
    
    // Simple geometric decorations based on genre
    const hasSciFi = tags.some(tag => tag.toLowerCase().includes('sci-fi') || tag.toLowerCase().includes('science'));
    const hasFantasy = tags.some(tag => tag.toLowerCase().includes('fantasy'));
    const hasMystery = tags.some(tag => tag.toLowerCase().includes('mystery'));

    if (hasSciFi) {
      this.drawCircuitPattern(colors[colors.length - 1]);
    } else if (hasFantasy) {
      this.drawFloralPattern(colors[colors.length - 1]);
    } else if (hasMystery) {
      this.drawShadowPattern(colors[colors.length - 1]);
    } else {
      this.drawGeometricPattern(colors[colors.length - 1]);
    }

    this.ctx.restore();
  }

  private drawCircuitPattern(color: string): void {
    this.ctx.strokeStyle = color;
    this.ctx.globalAlpha = 0.3;
    this.ctx.lineWidth = 1;

    // Draw simple circuit-like lines
    for (let i = 0; i < 5; i++) {
      this.ctx.beginPath();
      this.ctx.moveTo(20 + i * 40, 50);
      this.ctx.lineTo(380 - i * 40, 100 + i * 20);
      this.ctx.lineTo(20 + i * 60, 150 + i * 30);
      this.ctx.stroke();
    }
  }

  private drawFloralPattern(color: string): void {
    this.ctx.strokeStyle = color;
    this.ctx.globalAlpha = 0.2;
    this.ctx.lineWidth = 2;

    // Draw simple vine-like curves
    for (let i = 0; i < 3; i++) {
      this.ctx.beginPath();
      this.ctx.moveTo(50 + i * 100, 80);
      this.ctx.quadraticCurveTo(150 + i * 50, 120, 100 + i * 80, 180);
      this.ctx.quadraticCurveTo(200 + i * 30, 220, 150 + i * 50, 280);
      this.ctx.stroke();
    }
  }

  private drawShadowPattern(color: string): void {
    this.ctx.fillStyle = color;
    this.ctx.globalAlpha = 0.15;

    // Draw diagonal shadow strips
    for (let i = 0; i < 8; i++) {
      this.ctx.fillRect(i * 60 - 50, 0, 30, this.canvas.height);
    }
  }

  private drawGeometricPattern(color: string): void {
    this.ctx.strokeStyle = color;
    this.ctx.globalAlpha = 0.2;
    this.ctx.lineWidth = 1;

    // Draw simple geometric grid
    const gridSize = 40;
    for (let x = 0; x < this.canvas.width; x += gridSize) {
      for (let y = 0; y < this.canvas.height; y += gridSize) {
        this.ctx.strokeRect(x, y, gridSize, gridSize);
      }
    }
  }

  private drawTitle(title: string, colors: string[]): void {
    this.ctx.save();
    this.ctx.fillStyle = colors[colors.length - 1] || '#FFFFFF';
    this.ctx.textAlign = 'center';
    this.ctx.textBaseline = 'middle';

    // Calculate font size based on title length
    const maxWidth = this.canvas.width - 60;
    let fontSize = title.length > 30 ? 28 : title.length > 20 ? 32 : 36;
    
    this.ctx.font = `bold ${fontSize}px "Times New Roman", serif`;
    
    // Wrap text if needed
    const words = title.split(' ');
    const lines: string[] = [];
    let currentLine = '';

    for (const word of words) {
      const testLine = currentLine + (currentLine ? ' ' : '') + word;
      const metrics = this.ctx.measureText(testLine);
      
      if (metrics.width > maxWidth && currentLine) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    }
    lines.push(currentLine);

    // Draw lines
    const lineHeight = fontSize + 8;
    const startY = this.canvas.height * 0.35 - (lines.length - 1) * lineHeight / 2;

    lines.forEach((line, index) => {
      this.ctx.fillText(line, this.canvas.width / 2, startY + index * lineHeight);
    });

    this.ctx.restore();
  }

  private drawAuthor(author: string, colors: string[]): void {
    this.ctx.save();
    this.ctx.fillStyle = colors[colors.length - 1] || '#FFFFFF';
    this.ctx.globalAlpha = 0.8;
    this.ctx.font = 'italic 20px "Times New Roman", serif';
    this.ctx.textAlign = 'center';
    
    this.ctx.fillText(author, this.canvas.width / 2, this.canvas.height - 60);
    this.ctx.restore();
  }
}

// Singleton instance
export const coverGenerator = new CoverGenerator();