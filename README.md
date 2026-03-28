# CropCare - AI-Powered Crop Disease Detection 🌱

An advanced, **offline-first** mobile web application that uses AI to detect plant diseases and provide agricultural guidance. Perfect for farmers and agricultural professionals who need reliable crop health analysis without internet connectivity.

## 🚀 Key Features

### 🔬 Advanced AI Analysis
- **Plant vs Non-Plant Detection**: Accurately distinguishes plants from other objects
- **Plant Type Identification**: Recognizes 40+ crop types including cereals, legumes, vegetables, and cash crops
- **Disease Classification**: Detects 20+ common plant diseases including fungal, bacterial, viral, and nutrient deficiencies
- **Multi-Stage Analysis**: Comprehensive 3-stage analysis pipeline with confidence scoring

### 📱 Mobile-First Design
- **Offline Functionality**: Works completely offline after initial model download
- **PWA Support**: Install as a native app on mobile devices
- **Camera Integration**: Direct camera capture with optimized image processing
- **Touch-Friendly UI**: Designed specifically for mobile interaction

### 🌍 Multilingual Support
- **Ethiopian Languages**: Amharic, Tigrinya, Oromo, and more
- **International**: English and other major languages
- **Localized Recommendations**: Region-specific agricultural advice

### 🎯 Accurate Detection System

#### Plant Detection
- Filters out non-plant images (people, vehicles, buildings, etc.)
- Accepts various plant parts (leaves, stems, fruits)
- Confidence-based decision making

#### Plant Identification
Supports major crop categories:
- **Cereals**: Corn/Maize, Wheat, Rice, Barley, Sorghum, Millet, Teff
- **Legumes**: Beans, Peas, Chickpeas, Lentils, Soybeans, Groundnuts
- **Vegetables**: Tomato, Potato, Pepper, Cabbage, Cucumber, Onion
- **Cash Crops**: Coffee, Tea, Cotton, Sugarcane
- **Fruits**: Banana, Citrus, Apple, Grape

#### Disease Classification
Detects common diseases:
- **Fungal**: Northern Leaf Blight, Rust, Powdery Mildew, Early/Late Blight
- **Bacterial**: Bacterial Spot, Bacterial Wilt, Bacterial Blight
- **Viral**: Mosaic Virus, Leaf Curl Virus, Leaf Roll Virus
- **Pests**: Insect damage, Aphid damage, Caterpillar damage
- **Nutritional**: Nitrogen deficiency, Iron chlorosis

## 🛠 Technical Architecture

### AI System
- **Model**: SigLIP (Xenova/siglip-base-patch16-224) for zero-shot image classification
- **Processing**: Client-side inference using Transformers.js
- **Optimization**: Quantized models for mobile performance
- **Offline**: Complete offline functionality after initial download

### Frontend Stack
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui components
- **Build Tool**: Vite with PWA plugin
- **State Management**: React Context API
- **Database**: Dexie (IndexedDB) for offline storage

### Performance Optimizations
- **Image Processing**: Automatic resizing and compression
- **Model Caching**: Persistent model storage in browser
- **Progressive Loading**: Staged model initialization
- **Memory Management**: Efficient resource cleanup

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- Modern web browser with WebGL support
- 2GB+ available storage for AI models

### Installation

1. **Clone the repository**
   ```bash
   git clone <YOUR_GIT_URL>
   cd <YOUR_PROJECT_NAME>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

### First Run Setup
1. Open the application in your browser
2. Allow camera permissions for photo capture
3. Wait for AI model to download (one-time, ~50MB)
4. The app will work offline after initial setup

## 📱 Usage Guide

### Taking Photos for Analysis
1. **Good Lighting**: Use natural daylight when possible
2. **Focus on Leaves**: Capture affected plant parts clearly
3. **Fill the Frame**: Make the plant the main subject
4. **Avoid Blur**: Keep the camera steady
5. **Multiple Angles**: Take several photos of different areas

### Understanding Results
- **Confidence Score**: Higher percentages indicate more reliable results
- **Severity Levels**: None → Low → Medium → High → Critical
- **Recommendations**: Tailored advice based on detected issues
- **Plant Family**: Helps understand related care requirements

### Best Practices
- **Regular Monitoring**: Check plants weekly during growing season
- **Early Detection**: Photograph symptoms as soon as noticed
- **Professional Consultation**: Use results as guidance, consult experts for critical decisions
- **Record Keeping**: Save analysis history for tracking trends

## 🔧 Development

### Project Structure
```
src/
├── lib/ai/                 # AI analysis modules
│   ├── plantDetection.ts   # Plant vs non-plant classification
│   ├── plantTypeIdentification.ts  # Crop type identification
│   ├── diseaseClassification.ts    # Disease detection
│   └── analysisEngine.ts   # Main analysis orchestrator
├── workers/                # Web Workers
│   └── ai.worker.ts        # AI model worker
├── components/             # React components
├── pages/                  # Application pages
├── contexts/               # React contexts
└── hooks/                  # Custom React hooks
```

### Key Components
- **AI Worker**: Handles model loading and inference
- **Analysis Engine**: Orchestrates multi-stage analysis
- **Plant Database**: Comprehensive crop information
- **Disease Database**: Symptoms and treatment info

### Adding New Plant Types
1. Update `plantDatabase` in `plantTypeIdentification.ts`
2. Add aliases and characteristics
3. Update candidate labels in `ai.worker.ts`
4. Test with sample images

### Adding New Diseases
1. Update `diseaseInfo` in `diseaseClassification.ts`
2. Add symptoms and severity information
3. Update disease patterns in classification logic
4. Add candidate labels for detection

## 🧪 Testing

### Manual Testing
1. Open `test-ai-system.html` in browser
2. Upload test images
3. Verify plant detection accuracy
4. Check disease classification results

### Test Cases
- **Healthy Plants**: Various crop types in good condition
- **Diseased Plants**: Different disease symptoms
- **Non-Plants**: People, objects, buildings
- **Edge Cases**: Blurry images, poor lighting

## 📊 Performance Metrics

### Accuracy Targets
- **Plant Detection**: >95% accuracy
- **Plant Type ID**: >80% for common crops
- **Disease Detection**: >75% for major diseases
- **False Positives**: <5% for non-plant rejection

### Performance Benchmarks
- **Model Load Time**: <30 seconds on 4G
- **Analysis Time**: <5 seconds per image
- **Memory Usage**: <500MB peak
- **Storage**: ~100MB total app size

## 🌍 Localization

### Supported Languages
- **Amharic** (አማርኛ)
- **Tigrinya** (ትግርኛ)
- **Oromo** (Afaan Oromoo)
- **English**

### Adding New Languages
1. Update translation files in `src/lib/i18n/`
2. Add language option to `LanguageContext`
3. Test with native speakers
4. Verify text rendering and layout

## 🚀 Deployment

### Production Build
```bash
npm run build
npm run preview  # Test production build
```

### PWA Features
- **Offline Support**: Full functionality without internet
- **Install Prompt**: Add to home screen
- **Background Sync**: Queue analyses when offline
- **Push Notifications**: Disease alerts (optional)

### Hosting Options
- **Static Hosting**: Netlify, Vercel, GitHub Pages
- **CDN**: CloudFlare, AWS CloudFront
- **Self-Hosted**: Nginx, Apache

## 🤝 Contributing

### Development Workflow
1. Fork the repository
2. Create feature branch
3. Make changes with tests
4. Submit pull request
5. Code review and merge

### Areas for Contribution
- **New Plant Types**: Add support for regional crops
- **Disease Database**: Expand disease information
- **Translations**: Add new languages
- **UI/UX**: Improve mobile experience
- **Performance**: Optimize AI inference

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- **Hugging Face**: For Transformers.js and model hosting
- **SigLIP**: For the base vision-language model
- **Agricultural Experts**: For disease information and validation
- **Ethiopian Farmers**: For feedback and testing

## 📞 Support

For support, feature requests, or bug reports:
- Create an issue on GitHub
- Contact the development team
- Join our community discussions

---

**Made with ❤️ for farmers worldwide** 🌾
